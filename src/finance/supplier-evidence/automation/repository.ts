import "server-only";

import { and, count, eq, gt, gte, inArray, lt, sql } from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { db } from "next-vibe/database";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import { z } from "zod";

import { accountNodes, journalEntries } from "@/chart-of-accounts/db";
import {
  AccountSubtype,
  AccountType,
  JournalEntryStatus,
  JournalSourceType,
} from "@/chart-of-accounts/enum";
import { lookupExchangeRate } from "@/chart-of-accounts/exchange-rates/ecb";
import {
  accountingDay,
  nextAccountingDay,
} from "@/chart-of-accounts/shared/journal-validation";
import { findOpenPeriod } from "@/chart-of-accounts/shared/ledger-write";
import { companies } from "@/companies/db";
import { hasSupplierBillCandidate } from "@/finance/bank/followup/bill-provenance";
import { getDocumentAccess } from "@/finance/document-company-scope";
import { BillMailboxRepository } from "@/messenger/system-mailbox/bills/repository";
import { paymentAccountingEvidence } from "@/payment/accounting/db";
import { getBillReverseChargeSupplier } from "@/payment/bill/reverse-charge";
import { BillApproveRepository } from "@/payment/bill/[billId]/approve/repository";
import { paymentBillLines, paymentBills } from "@/payment/db";
import { BillStatus, PaymentProvider } from "@/payment/enum";
import { purchasingVendors } from "@/purchasing/db";
import { CompanyTaxRegime } from "@/tax/regime/enum";
import { getCompanyTaxRegime } from "@/tax/regime/policy";
import { reverseChargeDecision } from "@/tax/regime/reverse-charge";

import { financeProviderSnapshots } from "../../db";
import { supplierEvidenceRecords, supplierProviderBindings } from "../db";
import {
  hasDirectProcessorFeePosting,
  processorFeeOwners,
} from "../processor-fee-ownership";
import { SupplierEvidenceRepository } from "../repository";
import { evidenceDay, parseEvidenceAmount } from "../rules";
import { mailboxTaxPending } from "../tax-pending";
import {
  type AutomationInput,
  type AutomationOutput,
  type ReviewedBill,
  reviewedBillsSchema,
} from "./definition";
import { scopedTranslation } from "./i18n";

export class SupplierCostAutomationRepository {
  static async run(
    input: AutomationInput,
    user: JwtPrivatePayloadType,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<ResponseType<AutomationOutput>> {
    const { t } = scopedTranslation.scopedT(locale);
    const { companyId, dryRun, from, through } = input;
    const reviewedBills = SupplierCostAutomationRepository.readReviewedBills(
      input.reviewedBills,
    );
    const historical = from !== undefined || through !== undefined;
    const today = accountingDay(new Date());
    const before = through ? evidenceDay(through) : null;
    const since = from
      ? evidenceDay(from)
      : new Date(today.getTime() - 29 * 86_400_000);
    const until = before ? nextAccountingDay(before) : nextAccountingDay(today);
    if (
      !companyId ||
      !reviewedBills ||
      !since ||
      (historical &&
        (!from ||
          !before ||
          (!dryRun && (input.scanMailbox || reviewedBills.length === 0)))) ||
      since >= until ||
      new Set(reviewedBills.map(({ billId }) => billId)).size !==
        reviewedBills.length
    ) {
      return fail({
        message: t("errors.fields"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }

    try {
      const [company] = await db
        .select({ currency: companies.currency })
        .from(companies)
        .where(
          and(
            eq(companies.id, companyId),
            eq(companies.isActive, true),
            eq(companies.ownerUserId, user.id),
          ),
        );
      if (
        !company ||
        !(await getDocumentAccess(user.id, { companyId }))?.canManage
      ) {
        return fail({
          message: t("errors.forbidden"),
          errorType: ErrorResponseTypes.FORBIDDEN,
        });
      }

      const bindings = await db
        .select({
          provider: supplierProviderBindings.provider,
          vendorId: supplierProviderBindings.vendorId,
        })
        .from(supplierProviderBindings)
        .innerJoin(
          purchasingVendors,
          and(
            eq(purchasingVendors.id, supplierProviderBindings.vendorId),
            eq(purchasingVendors.companyId, companyId),
            eq(purchasingVendors.isActive, true),
          ),
        )
        .where(eq(supplierProviderBindings.companyId, companyId));

      const vendorIds = [...new Set(bindings.map(({ vendorId }) => vendorId))];
      const mailbox = await SupplierCostAutomationRepository.scanMailbox(
        input,
        companyId,
        new Set(vendorIds),
        historical ? { since, before: until } : undefined,
        user.id,
        locale,
        logger,
      );
      const [providers, fees] = await Promise.all([
        SupplierCostAutomationRepository.providerCounts(
          companyId,
          bindings.map(({ provider }) => provider),
          vendorIds,
          since,
          until,
        ),
        SupplierCostAutomationRepository.feeCounts(companyId, since, until),
      ]);

      const approvals = { eligible: 0, posted: 0, replayed: 0, blocked: 0 };
      for (const reviewed of reviewedBills) {
        const inspect = (): Promise<"eligible" | "replayed" | "blocked"> =>
          SupplierCostAutomationRepository.inspectApproval(
            companyId,
            company.currency ?? "EUR",
            vendorIds,
            reviewed,
            historical ? { since, until } : undefined,
          );
        const state = await inspect();
        if (state !== "eligible" || dryRun) {
          approvals[state]++;
          continue;
        }
        const result = await BillApproveRepository.approveBill(
          user.id,
          { billId: reviewed.billId },
          logger,
          locale,
          reviewed.reverseCharge
            ? {
                reverseChargeBase: reviewed.reverseCharge.base,
                reverseChargeRatePercent: reviewed.reverseCharge.ratePercent,
                reverseChargeEurBase: reviewed.reverseCharge.eurBase,
                reverseChargeTaxDate: reviewed.reverseCharge.taxDate
                  ? new Date(reviewed.reverseCharge.taxDate)
                  : undefined,
              }
            : {},
        );
        if (result.success && result.data.journalEntryId) {
          approvals.posted++;
        } else if ((await inspect()) === "replayed") {
          approvals.replayed++;
        } else {
          approvals.blocked++;
        }
      }

      return success({
        summary: {
          dryRun,
          providerBindings: bindings.length,
          ...providers,
          ...fees,
          mailbox,
          approvals,
        },
      });
    } catch {
      logger.error("Supplier cost automation could not finish");
      return fail({
        message: t("errors.read"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  private static readReviewedBills(value?: string): ReviewedBill[] | null {
    if (!value?.trim()) {
      return [];
    }
    try {
      const parsed = reviewedBillsSchema.safeParse(JSON.parse(value));
      return parsed.success ? parsed.data : null;
    } catch {
      return null;
    }
  }

  private static async scanMailbox(
    input: AutomationInput,
    companyId: string,
    supplierVendorIds: ReadonlySet<string>,
    receivedRange: { since: Date; before: Date } | undefined,
    userId: string,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<AutomationOutput["summary"]["mailbox"]> {
    const summary: AutomationOutput["summary"]["mailbox"] = {
      status: input.scanMailbox ? "blocked" : "disabled",
      preview: input.dryRun,
      scanned: 0,
      newDrafts: 0,
      existing: 0,
      review: 0,
      skipped: 0,
      limitReached: false,
    };
    if (!input.scanMailbox) {
      return summary;
    }
    const result = await BillMailboxRepository.sync(
      input.dryRun,
      input.limit,
      userId,
      locale,
      logger,
      true,
      { companyId, supplierVendorIds, receivedRange },
    );
    if (!result.success) {
      return summary;
    }
    return {
      status: "scanned",
      preview: result.data.dryRun,
      scanned: result.data.scanned,
      newDrafts: result.data.ready - result.data.existing,
      existing: result.data.existing,
      review: result.data.review,
      skipped: result.data.skipped,
      limitReached: result.data.scanned === input.limit,
    };
  }

  private static async providerCounts(
    companyId: string,
    providers: (typeof supplierProviderBindings.$inferSelect.provider)[],
    vendorIds: string[],
    since: Date,
    until: Date,
  ): Promise<
    Pick<
      AutomationOutput["summary"],
      "monitoringReadings" | "providerDocuments" | "prepaidFunding"
    >
  > {
    if (!providers.length) {
      return { monitoringReadings: 0, providerDocuments: 0, prepaidFunding: 0 };
    }
    const [[readings], [documents]] = await Promise.all([
      db
        .select({ total: count() })
        .from(financeProviderSnapshots)
        .where(
          and(
            inArray(financeProviderSnapshots.provider, providers),
            gte(financeProviderSnapshots.bucketAt, since),
            lt(financeProviderSnapshots.bucketAt, until),
          ),
        ),
      db
        .select({
          total: count(),
          funding: sql<number>`count(*) filter (where ${supplierEvidenceRecords.kind} in ('fund', 'fundBill'))::integer`,
        })
        .from(supplierEvidenceRecords)
        .where(
          and(
            eq(supplierEvidenceRecords.companyId, companyId),
            inArray(supplierEvidenceRecords.vendorId, vendorIds),
            inArray(supplierEvidenceRecords.kind, [
              "bill",
              "fund",
              "fundBill",
              "consume",
              "paid",
            ]),
            gte(supplierEvidenceRecords.date, since),
            lt(supplierEvidenceRecords.date, until),
          ),
        ),
    ]);
    return {
      monitoringReadings: readings?.total ?? 0,
      providerDocuments: documents?.total ?? 0,
      prepaidFunding: documents?.funding ?? 0,
    };
  }

  private static async feeCounts(
    companyId: string,
    since: Date,
    until: Date,
  ): Promise<
    Pick<
      AutomationOutput["summary"],
      | "processorFeeSources"
      | "processorFeesWithoutBill"
      | "processorFeesWithAmbiguousOwner"
    >
  > {
    const owners = processorFeeOwners();
    const forCompany = sql`exists (select 1 from (${owners}) owner where owner.company_id = ${companyId}::uuid)`;
    const competingCompany = sql`exists (select 1 from (${owners}) owner where owner.company_id <> ${companyId}::uuid)`;

    const [fees] = await db
      .select({
        total: count(),
        missing: sql<number>`count(*) filter (
          where ${supplierEvidenceRecords.billId} is null
          and not (${competingCompany})
          and not (${hasDirectProcessorFeePosting()})
        )::integer`,
        ambiguous: sql<number>`count(*) filter (where ${competingCompany})::integer`,
      })
      .from(paymentAccountingEvidence)
      .leftJoin(
        supplierEvidenceRecords,
        and(
          eq(supplierEvidenceRecords.companyId, companyId),
          eq(supplierEvidenceRecords.sourceScope, "processor-fee"),
          sql`${supplierEvidenceRecords.externalReference} = ${paymentAccountingEvidence.id}::text`,
          eq(
            supplierEvidenceRecords.currency,
            paymentAccountingEvidence.currency,
          ),
        ),
      )
      .where(
        and(
          inArray(paymentAccountingEvidence.provider, [
            PaymentProvider.STRIPE,
            PaymentProvider.WHOP,
          ]),
          eq(paymentAccountingEvidence.sourceKind, "fee"),
          gt(paymentAccountingEvidence.feeMinor, 0),
          gte(paymentAccountingEvidence.sourceDate, since),
          lt(paymentAccountingEvidence.sourceDate, until),
          forCompany,
        ),
      );
    return {
      processorFeeSources: fees?.total ?? 0,
      processorFeesWithoutBill: fees?.missing ?? 0,
      processorFeesWithAmbiguousOwner: fees?.ambiguous ?? 0,
    };
  }

  // Received standalone AP bills have immutable lines. The normal approval
  // transaction repeats the posting validation and serializes the ledger write.
  private static async inspectApproval(
    companyId: string,
    functionalCurrency: string,
    providerVendorIds: string[],
    reviewed: ReviewedBill,
    dateRange?: { since: Date; until: Date },
  ): Promise<"eligible" | "replayed" | "blocked"> {
    return await db.transaction(async (tx) => {
      const [candidate] = await tx
        .select({
          bill: paymentBills,
          evidence: supplierEvidenceRecords,
          accountType: accountNodes.type,
          accountSubtype: accountNodes.subtype,
          journalStatus: journalEntries.status,
        })
        .from(paymentBills)
        .innerJoin(
          supplierEvidenceRecords,
          and(
            eq(supplierEvidenceRecords.companyId, companyId),
            eq(supplierEvidenceRecords.billId, paymentBills.id),
            eq(supplierEvidenceRecords.id, reviewed.evidenceId),
          ),
        )
        .innerJoin(
          accountNodes,
          and(
            eq(accountNodes.id, supplierEvidenceRecords.debitAccountId),
            eq(accountNodes.companyId, companyId),
            eq(accountNodes.isActive, true),
            eq(accountNodes.isPostable, true),
          ),
        )
        .leftJoin(
          journalEntries,
          and(
            eq(journalEntries.id, paymentBills.journalEntryId),
            eq(journalEntries.companyId, companyId),
            eq(journalEntries.sourceType, JournalSourceType.AP_BILL),
            eq(journalEntries.sourceId, paymentBills.id),
          ),
        )
        .where(
          and(
            eq(paymentBills.id, reviewed.billId),
            eq(paymentBills.companyId, companyId),
            dateRange ? gte(paymentBills.billDate, dateRange.since) : undefined,
            dateRange ? lt(paymentBills.billDate, dateRange.until) : undefined,
          ),
        );

      if (!candidate) {
        return "blocked";
      }

      const { bill, evidence, accountType, accountSubtype, journalStatus } =
        candidate;
      const metadata = z
        .object({
          supplierEvidenceId: z.uuid(),
          vendorId: z.uuid(),
          bankStatementLineId: z.string().nullish(),
          reverseCharge: z
            .object({
              base: z.number(),
              ratePercent: z.number(),
              eurBase: z.number().optional(),
              taxDate: z.iso.date().optional(),
            })
            .nullish(),
        })
        .safeParse(bill.metadata);
      const prepaid = evidence.kind === "fundBill";
      const providerBill =
        (evidence.kind === "bill" || prepaid) &&
        providerVendorIds.includes(evidence.vendorId);
      const feeBill =
        evidence.kind === "processorFee" &&
        evidence.sourceScope === "processor-fee";
      const verifiedFee = feeBill
        ? await SupplierEvidenceRepository.getVerifiedProcessorFee(
            tx,
            companyId,
            evidence.externalReference,
          )
        : null;
      const reverseCharge = reverseChargeDecision(
        reviewed.reverseCharge?.base,
        reviewed.reverseCharge?.ratePercent,
        bill.total,
      );
      const expectedEurBase = reverseCharge
        ? bill.currency === "EUR"
          ? reverseCharge.base
          : reviewed.reverseCharge?.eurBase
        : undefined;
      const expectedTaxDate = reverseCharge
        ? (reviewed.reverseCharge?.taxDate ??
          bill.billDate.toISOString().slice(0, 10))
        : undefined;
      const validEurBase =
        !reverseCharge ||
        (expectedEurBase !== undefined &&
          Boolean(
            reverseChargeDecision(
              expectedEurBase,
              reverseCharge.ratePercent,
              expectedEurBase,
            ),
          ) &&
          (bill.currency !== "EUR" ||
            reviewed.reverseCharge?.eurBase === undefined ||
            reviewed.reverseCharge.eurBase === expectedEurBase));
      if (
        !(providerBill || feeBill) ||
        (feeBill &&
          (!verifiedFee ||
            verifiedFee.currency !== evidence.currency ||
            parseEvidenceAmount(verifiedFee.grossAmount) !==
              parseEvidenceAmount(evidence.grossAmount))) ||
        !metadata.success ||
        metadata.data.supplierEvidenceId !== evidence.id ||
        metadata.data.vendorId !== evidence.vendorId ||
        metadata.data.bankStatementLineId ||
        mailboxTaxPending(bill.metadata) ||
        !evidence.invoiceReference ||
        bill.billNumber?.trim().toUpperCase() !== evidence.invoiceReference ||
        bill.billDate.getTime() !== evidence.date.getTime() ||
        bill.currency !== evidence.currency ||
        Math.round(bill.total * 10_000) !==
          parseEvidenceAmount(evidence.grossAmount) ||
        Math.round(bill.taxAmount * 10_000) !==
          parseEvidenceAmount(evidence.taxAmount) ||
        (prepaid
          ? accountType !== AccountType.ASSET ||
            accountSubtype !== AccountSubtype.PREPAID
          : accountType !== AccountType.EXPENSE) ||
        reverseCharge === false ||
        !validEurBase
      ) {
        return "blocked";
      }

      if (bill.journalEntryId) {
        const posted = metadata.data.reverseCharge;
        const postedEurBase =
          posted?.eurBase ??
          (bill.currency === "EUR" ? posted?.base : undefined);
        const postedTaxDate = posted
          ? (posted.taxDate ?? bill.billDate.toISOString().slice(0, 10))
          : undefined;
        return journalStatus === JournalEntryStatus.POSTED &&
          (bill.status === BillStatus.APPROVED ||
            bill.status === BillStatus.PAID) &&
          posted?.base === reviewed.reverseCharge?.base &&
          posted?.ratePercent === reviewed.reverseCharge?.ratePercent &&
          postedEurBase === expectedEurBase &&
          postedTaxDate === expectedTaxDate
          ? "replayed"
          : "blocked";
      }
      if (bill.status !== BillStatus.RECEIVED) {
        return "blocked";
      }
      const supplier = await getBillReverseChargeSupplier(tx, bill);
      const usesGermanSmallBusiness =
        (await getCompanyTaxRegime(tx, companyId, bill.billDate)).code ===
        CompanyTaxRegime.DE_SMALL_BUSINESS;
      if (
        (supplier.automatic && usesGermanSmallBusiness && !reverseCharge) ||
        (reverseCharge && !supplier.scope)
      ) {
        return "blocked";
      }
      const [line, extraLine] = await tx
        .select()
        .from(paymentBillLines)
        .where(eq(paymentBillLines.billId, bill.id))
        .limit(2);
      if (
        !line ||
        extraLine ||
        line.expenseAccountId !== evidence.debitAccountId ||
        line.lineTotal !== bill.total ||
        line.taxAmount !== bill.taxAmount ||
        !(await findOpenPeriod(tx, companyId, bill.billDate)) ||
        (bill.currency !== functionalCurrency &&
          !(await lookupExchangeRate(
            tx,
            bill.currency,
            functionalCurrency,
            bill.billDate,
          ))) ||
        (reverseCharge && !usesGermanSmallBusiness) ||
        (await hasSupplierBillCandidate(
          tx,
          {
            companyId,
            vendorId: evidence.vendorId,
            supplierName: bill.supplierName,
            currency: bill.currency,
            total: bill.total,
            date: bill.billDate,
            excludedBillId: bill.id,
          },
          "bank-pending",
        ))
      ) {
        return "blocked";
      }
      return "eligible";
    });
  }
}
