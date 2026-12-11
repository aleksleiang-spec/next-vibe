import "next-vibe/platforms/cli/runtime/cli-widget-plugin";

import { createHash } from "node:crypto";

import { and, asc, eq, or, sql } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { closeDatabase, db } from "next-vibe/database";
import type { EndpointLogger } from "next-vibe/logger/types";
import { z } from "zod";

import { accountNodes } from "@/chart-of-accounts/db";
import {
  type LedgerTransaction,
  lockLedgerCompany,
} from "@/chart-of-accounts/shared/ledger-write";
import { getDocumentAccess } from "@/finance/document-company-scope";
import { scopedTranslation } from "@/finance/i18n";
import {
  supplierEvidenceRecords,
  supplierProviderBindings,
} from "@/finance/supplier-evidence/db";
import type { SupplierEvidenceInput } from "@/finance/supplier-evidence/definition";
import { SupplierEvidenceRepository } from "@/finance/supplier-evidence/repository";
import {
  evidenceCurrencies,
  evidenceProvider,
} from "@/finance/supplier-evidence/rules";
import { mailboxTaxPending } from "@/finance/supplier-evidence/tax-pending";
import { paymentBillLines, paymentBills } from "@/payment/db";
import { BillStatus } from "@/payment/enum";
import { purchasingVendors } from "@/purchasing/db";

const sha256 = z.string().regex(/^[a-f0-9]{64}$/u);
const fingerprintPattern = /^[a-f0-9]{32}$/u;
const argsSchema = z.tuple([
  z.enum(["--preview", "--apply"]),
  z.uuid(),
  z.iso.date(),
  z.iso.date(),
  z.uuid(),
  sha256.optional(),
]);
const originalSchema = z.strictObject({
  archiveRef: z.uuid(),
  sha256,
  kind: z.enum(["invoice", "receipt"]),
  channel: z.enum([
    "mailbox-attachment",
    "provider-portal",
    "provider-support",
    "provider-api-document",
  ]),
});
const amount = z.string().regex(/^\d{1,8}(?:\.\d{1,4})?$/u);
const documentsSchema = z
  .array(
    z.strictObject({
      provider: evidenceProvider,
      vendorId: z.uuid(),
      operation: z.enum(["bill", "fundBill"]),
      debitAccountId: z.uuid(),
      reference: z.string().trim().min(1).max(150),
      date: z.iso.date(),
      servicePeriod: z
        .strictObject({ from: z.iso.date(), through: z.iso.date() })
        .optional(),
      currency: evidenceCurrencies,
      grossAmount: amount,
      taxAmount: amount,
      bankDraftBillId: z.uuid().optional(),
      original: originalSchema,
    }),
  )
  .min(1)
  .max(25);
type Document = z.output<typeof documentsSchema>[number];

const auditSchema = originalSchema.extend({ provider: evidenceProvider });
const billMetadata = z.object({
  supplierEvidenceId: z.uuid().nullish(),
  reviewedSupplierDocument: auditSchema.optional(),
});
interface SupplierImportDecision {
  status: string;
  plan?: {
    input: SupplierEvidenceInput & { invoiceReference: string };
    audit: z.output<typeof auditSchema>;
    billId: string | null;
    evidenceId: string | null;
    state: string;
  };
}

const { t } = scopedTranslation.scopedT(defaultLocale);
// Repository diagnostics can include private record details. This operator
// command reports bounded statuses and never prints database error payloads.
const logger: EndpointLogger = {
  isDebugEnabled: false,
  info() {
    // Suppress repository payloads in the operator command.
  },
  error() {
    // Suppress repository payloads in the operator command.
  },
  warn() {
    // Suppress repository payloads in the operator command.
  },
  vibe() {
    // Suppress repository payloads in the operator command.
  },
  debug() {
    // Suppress repository payloads in the operator command.
  },
};

function digest(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function report(value: z.output<ReturnType<typeof z.json>>): void {
  process.stdout.write(`${JSON.stringify(value, null, 2)  }\n`);
}

function distinct(values: readonly string[]): boolean {
  return new Set(values).size === values.length;
}

function auditFor({
  provider,
  original,
}: Document): z.output<typeof auditSchema> {
  return { ...original, provider };
}

async function previewDocument(
  tx: LedgerTransaction,
  companyId: string,
  userId: string,
  doc: Document,
): Promise<SupplierImportDecision> {
  const [binding] = await tx
    .select({ vendor: purchasingVendors, binding: supplierProviderBindings })
    .from(supplierProviderBindings)
    .innerJoin(
      purchasingVendors,
      and(
        eq(purchasingVendors.companyId, companyId),
        eq(purchasingVendors.id, doc.vendorId),
        eq(purchasingVendors.isActive, true),
      ),
    )
    .where(
      and(
        eq(supplierProviderBindings.companyId, companyId),
        eq(supplierProviderBindings.provider, doc.provider),
        eq(supplierProviderBindings.vendorId, doc.vendorId),
      ),
    )
    .for("share");
  if (!binding) {
    return { status: "provider-binding-required" };
  }

  const reference = doc.reference.toUpperCase();
  const [existing, conflictingEvidence] = await tx
    .select()
    .from(supplierEvidenceRecords)
    .where(
      and(
        eq(supplierEvidenceRecords.companyId, companyId),
        eq(supplierEvidenceRecords.vendorId, doc.vendorId),
        eq(supplierEvidenceRecords.invoiceReference, reference),
      ),
    )
    .orderBy(asc(supplierEvidenceRecords.id))
    .limit(2)
    .for("share");
  if (
    conflictingEvidence ||
    (existing &&
      (existing.kind !== doc.operation ||
        existing.debitAccountId !== doc.debitAccountId ||
        (existing.provider !== null && existing.provider !== doc.provider) ||
        (existing.servicePeriodStart?.toISOString().slice(0, 10) ??
          undefined) !== doc.servicePeriod?.from ||
        (existing.servicePeriodEnd?.toISOString().slice(0, 10) ?? undefined) !==
          doc.servicePeriod?.through))
  ) {
    return { status: "existing-evidence-mismatch" };
  }

  const input = {
    companyId,
    vendorId: doc.vendorId,
    operation: doc.operation,
    provider: existing ? (existing.provider ?? undefined) : doc.provider,
    externalReference: existing?.externalReference ?? reference,
    invoiceReference: doc.reference,
    bankDraftBillId: doc.bankDraftBillId,
    servicePeriodStart: doc.servicePeriod?.from,
    servicePeriodEnd: doc.servicePeriod?.through,
    date: doc.date,
    grossAmount: doc.grossAmount,
    taxAmount: doc.taxAmount,
    currency: doc.currency,
    description: reference,
    debitAccountId: doc.debitAccountId,
    dryRun: true,
  } satisfies SupplierEvidenceInput;
  const preview = await SupplierEvidenceRepository.recordInTransaction(
    tx,
    input,
    userId,
    t,
    logger,
    input.provider,
  );
  if (!preview.success) {
    return { status: preview.errorType };
  }
  const { billId, outcome } = preview.data;
  if (outcome !== "preview" && (outcome !== "replayed" || !billId)) {
    return { status: "document-review-required" };
  }

  const [account] = await tx
    .select()
    .from(accountNodes)
    .where(
      and(
        eq(accountNodes.companyId, companyId),
        eq(accountNodes.id, doc.debitAccountId),
        eq(accountNodes.isActive, true),
        eq(accountNodes.isPostable, true),
      ),
    )
    .for("share");
  if (!account) {
    return { status: "debit-account-required" };
  }

  const candidates = await tx
    .select()
    .from(paymentBills)
    .where(
      and(
        eq(paymentBills.companyId, companyId),
        or(
          billId ? eq(paymentBills.id, billId) : undefined,
          sql`${paymentBills.metadata}->'reviewedSupplierDocument'->>'sha256' = ${doc.original.sha256}`,
          sql`${paymentBills.metadata}->'reviewedSupplierDocument'->>'archiveRef' = ${doc.original.archiveRef}`,
        ),
      ),
    )
    .limit(2)
    .for("update");
  const [bill] = candidates;
  if (candidates.length > 1 || bill?.id !== (billId ?? undefined)) {
    return { status: "document-already-assigned" };
  }

  const metadata = billMetadata.safeParse(bill?.metadata ?? {});
  const audit = auditFor(doc);
  if (
    !metadata.success ||
    (metadata.data.supplierEvidenceId &&
      metadata.data.supplierEvidenceId !== existing?.id) ||
    (metadata.data.reviewedSupplierDocument &&
      (!existing ||
        JSON.stringify(metadata.data.reviewedSupplierDocument) !==
          JSON.stringify(audit)))
  ) {
    return { status: "bill-provenance-mismatch" };
  }

  const lines = billId
    ? await tx
        .select()
        .from(paymentBillLines)
        .where(eq(paymentBillLines.billId, billId))
        .orderBy(asc(paymentBillLines.id))
        .for("share")
    : [];
  if (
    bill &&
    (bill.status === BillStatus.DISPUTED ||
      (outcome === "preview" &&
        (bill.journalEntryId ||
          bill.status === BillStatus.APPROVED ||
          bill.status === BillStatus.PAID)) ||
      (outcome === "replayed" &&
        !mailboxTaxPending(bill.metadata) &&
        (lines.length !== 1 ||
          lines[0]?.expenseAccountId !== doc.debitAccountId ||
          lines[0].lineTotal !== bill.total ||
          lines[0].taxAmount !== bill.taxAmount)))
  ) {
    return { status: "existing-bill-review-required" };
  }

  return {
    status: metadata.data.reviewedSupplierDocument
      ? "existing"
      : outcome === "replayed"
        ? "attach"
        : billId
          ? "link-bank"
          : "create",
    plan: {
      input,
      audit,
      billId,
      evidenceId: existing?.id ?? null,
      state: digest(JSON.stringify([binding, account, existing, bill, lines])),
    },
  };
}

async function run(): Promise<number> {
  const args = argsSchema.safeParse(Bun.argv.slice(2));
  if (!args.success) {
    process.stderr.write(
      "Usage: bun scripts/erp-accounting-supplier-import.ts --preview COMPANY FROM THROUGH ACTOR < documents.json\n" +
        "       bun scripts/erp-accounting-supplier-import.ts --apply COMPANY FROM THROUGH ACTOR REVIEWED_SHA256 < documents.json\n",
    );
    return 2;
  }

  const [mode, companyId, from, through, userId, approvedDigest] = args.data;
  const applying = mode === "--apply";
  const backupFingerprint = process.env.ERP_SUPPLIER_BACKUP_FINGERPRINT;
  if (
    from > through ||
    applying !== Boolean(approvedDigest) ||
    (applying && !fingerprintPattern.test(backupFingerprint ?? ""))
  ) {
    process.stderr.write(
      "Use a valid date range and a verified backup and plan for apply.\n",
    );
    return 2;
  }
  const parsed = documentsSchema.safeParse(JSON.parse(await Bun.stdin.text()));
  if (!parsed.success) {
    process.stderr.write("Invalid supplier document manifest.\n");
    return 2;
  }
  const documents = parsed.data;
  if (
    documents.some((doc) => doc.date < from || doc.date > through) ||
    !distinct(
      documents.map((doc) =>
        JSON.stringify([doc.vendorId, doc.reference.toUpperCase()]),
      ),
    ) ||
    !distinct(documents.map((doc) => doc.original.sha256)) ||
    !distinct(documents.map((doc) => doc.original.archiveRef)) ||
    !distinct(
      documents.flatMap((doc) =>
        doc.bankDraftBillId ? [doc.bankDraftBillId] : [],
      ),
    )
  ) {
    process.stderr.write(
      "Manifest contains repeated identities or dates outside the review range.\n",
    );
    return 2;
  }

  return await db
    .transaction(async (tx) => {
      const { rows } = await tx.execute<{ fingerprint: string }>(sql`
      select md5(current_database() || '|' || extract(epoch from pg_postmaster_start_time())::text || '|' || ${companyId}::uuid::text) as fingerprint
      where not pg_is_in_recovery()
    `);
      const primary = rows[0]?.fingerprint;
      if (
        !primary ||
        (applying && primary !== backupFingerprint) ||
        !(await lockLedgerCompany(tx, companyId)) ||
        !(await getDocumentAccess(userId, { companyId }, tx))?.canManage
      ) {
        process.stderr.write(
          "Primary database, company or operator verification failed.\n",
        );
        return 2;
      }

      const decisions = [];
      for (const doc of documents) {
        decisions.push(await previewDocument(tx, companyId, userId, doc));
      }
      const plans = decisions.flatMap(({ plan }) => (plan ? [plan] : []));
      const review = decisions.map(({ status, plan }, index) => ({
        row: index + 1,
        status,
        billId: plan?.billId ?? null,
        evidenceId: plan?.evidenceId ?? null,
      }));
      if (
        plans.length !== documents.length ||
        !distinct(plans.flatMap(({ billId }) => (billId ? [billId] : [])))
      ) {
        report({ review, reviewDigest: null });
        return 2;
      }

      const reviewDigest = digest(
        JSON.stringify([
          primary,
          companyId,
          userId,
          from,
          through,
          documents,
          decisions,
        ]),
      );
      if (!applying) {
        report({ review, reviewDigest });
        return 0;
      }
      if (reviewDigest !== approvedDigest) {
        process.stderr.write(
          "Supplier manifest or database state changed. Review a new preview.\n",
        );
        return 2;
      }
      const applied = [];
      for (const [index, plan] of plans.entries()) {
        if (review[index]?.status === "existing") {
          applied.push({
            row: index + 1,
            status: "existing",
            billId: plan.billId,
            evidenceId: plan.evidenceId,
          });
          continue;
        }
        const record = await SupplierEvidenceRepository.recordInTransaction(
          tx,
          { ...plan.input, dryRun: false },
          userId,
          t,
          logger,
          plan.input.provider,
        );
        if (!record.success || !record.data.billId) {
          return tx.rollback();
        }
        const { billId } = record.data;
        // Confirming a mailbox draft or adopting an exact AP bill can return the
        // existing bill without the ID of its newly recorded supplier evidence.
        const [evidence, competingEvidence] = await tx
          .select({ id: supplierEvidenceRecords.id })
          .from(supplierEvidenceRecords)
          .where(
            and(
              eq(supplierEvidenceRecords.companyId, companyId),
              eq(supplierEvidenceRecords.billId, billId),
              eq(supplierEvidenceRecords.vendorId, plan.input.vendorId),
              eq(
                supplierEvidenceRecords.invoiceReference,
                plan.input.invoiceReference.toUpperCase(),
              ),
            ),
          )
          .orderBy(asc(supplierEvidenceRecords.id))
          .limit(2);
        if (
          !evidence ||
          competingEvidence ||
          (plan.billId && plan.billId !== billId)
        ) {
          return tx.rollback();
        }
        await tx
          .update(paymentBills)
          .set({
            metadata: sql`coalesce(${paymentBills.metadata}, '{}'::jsonb) || ${JSON.stringify(
              {
                supplierEvidenceId: evidence.id,
                reviewedSupplierDocument: plan.audit,
                supplierDocumentReviewedBy: userId,
                supplierDocumentReviewedAt: new Date().toISOString(),
              },
            )}::jsonb`,
            updatedAt: new Date(),
          })
          .where(
            and(
              eq(paymentBills.companyId, companyId),
              eq(paymentBills.id, billId),
            ),
          );
        applied.push({
          row: index + 1,
          status: record.data.outcome,
          billId,
          evidenceId: evidence.id,
        });
      }
      return applied;
    })
    .then((result) => {
      if (typeof result === "number") {
        return result;
      }
      report({ applied: result });
      return 0;
    });
}

try {
  process.exitCode = await run();
} catch {
  process.stderr.write(
    "Supplier import failed. Review the manifest and run a fresh preview.\n",
  );
  process.exitCode = 1;
} finally {
  await closeDatabase(logger);
}
