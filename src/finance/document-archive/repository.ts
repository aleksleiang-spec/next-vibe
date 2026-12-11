import "server-only";

import {
  and,
  asc,
  desc,
  eq,
  gt,
  ilike,
  inArray,
  lt,
  lte,
  or,
  type SQL,
  sql,
} from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  type ErrorResponseType,
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { db } from "next-vibe/database";
import type { EndpointLogger } from "next-vibe/logger/types";

import { journalEntries } from "@/chart-of-accounts/db";
import {
  JournalEntryStatus,
  JournalSourceType,
} from "@/chart-of-accounts/enum";
import { companies, companyMembers } from "@/companies/db";
import { CompanyMemberRole } from "@/companies/enum";
import { CompanyAuthRepository } from "@/companies/repository";
import { getDocumentAccess } from "@/finance/document-company-scope";
import { paymentBills } from "@/payment/db";

import { readOriginal, sha256 } from "./bytes";
import {
  accountingOriginalHoldEvents,
  accountingOriginals,
  archiveColumns,
} from "./db";
import type archive from "./definition";
import type annualExport from "./export/definition";
import type hold from "./hold/definition";
import { scopedTranslation } from "./i18n";
import { ARCHIVE_PAGE_SIZE, EXPORT_VOLUME_SIZE } from "./limits";
import type original from "./original/definition";
import type { AuthorizedEvidenceReference } from "./reference";
import { archiveRetention } from "./retention";
import { archiveZip } from "./zip";

type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];
interface Context {
  actor: string;
  platform: string;
  locale: CountryLanguage;
  logger: EndpointLogger;
}

function failure(
  ctx: Context,
  type:
    | "forbidden"
    | "missing"
    | "invalid"
    | "conflict"
    | "integrity"
    | "server",
): ErrorResponseType {
  const { t } = scopedTranslation.scopedT(ctx.locale);
  const codes = {
    forbidden: ErrorResponseTypes.FORBIDDEN,
    missing: ErrorResponseTypes.NOT_FOUND,
    invalid: ErrorResponseTypes.VALIDATION_ERROR,
    conflict: ErrorResponseTypes.CONFLICT,
    integrity: ErrorResponseTypes.INTERNAL_ERROR,
    server: ErrorResponseTypes.INTERNAL_ERROR,
  };
  return fail({ message: t(`errors.${type}`), errorType: codes[type] });
}

async function transaction<T>(
  ctx: Context,
  work: (tx: Transaction) => Promise<ResponseType<T>>,
): Promise<ResponseType<T>> {
  try {
    return await db.transaction(work);
  } catch {
    // Upload contents, original filenames and hold reasons are confidential.
    ctx.logger.error("Accounting archive transaction failed");
    return failure(ctx, "server");
  }
}

function billScope(companyId: string, billId: string): SQL | undefined {
  return and(
    eq(paymentBills.id, billId),
    eq(paymentBills.companyId, companyId),
  );
}

function visibleOriginal(
  companyId: string,
  billId: string,
  id: string,
): SQL | undefined {
  return and(
    eq(accountingOriginals.id, id),
    eq(accountingOriginals.companyId, companyId),
    eq(accountingOriginals.billId, billId),
  );
}

const matchingBill = and(
  eq(paymentBills.id, accountingOriginals.billId),
  eq(paymentBills.companyId, accountingOriginals.companyId),
);

function metadata<T extends { recordedAt: Date }>({
  recordedAt,
  ...row
}: T): Omit<T, "recordedAt"> & { recordedAt: string } {
  return { ...row, recordedAt: recordedAt.toISOString() };
}

const holdColumns = {
  sequence: accountingOriginalHoldEvents.sequence,
  active: accountingOriginalHoldEvents.active,
  reason: accountingOriginalHoldEvents.reason,
  recordedBy: accountingOriginalHoldEvents.recordedBy,
  recordedAt: accountingOriginalHoldEvents.recordedAt,
  platform: accountingOriginalHoldEvents.platform,
};

type HoldEvent = Pick<
  typeof accountingOriginalHoldEvents.$inferSelect,
  keyof typeof holdColumns
>;

async function holdOn(
  tx: Transaction,
  evidenceId: string,
): Promise<HoldEvent[]> {
  return tx
    .select(holdColumns)
    .from(accountingOriginalHoldEvents)
    .where(eq(accountingOriginalHoldEvents.evidenceId, evidenceId))
    .orderBy(desc(accountingOriginalHoldEvents.sequence))
    .limit(1);
}

// Use the same lock order as membership mutations and recheck under the
// membership lock. A new original cannot commit below a captured high-water mark.
async function lockCompany(
  tx: Transaction,
  companyId: string,
  actor: string,
): Promise<
  Pick<typeof companies.$inferSelect, "country" | "fiscalYearStart">[]
> {
  return tx
    .select({
      country: companies.country,
      fiscalYearStart: companies.fiscalYearStart,
    })
    .from(companies)
    .innerJoin(companyMembers, eq(companyMembers.companyId, companies.id))
    .where(
      and(
        eq(companies.id, companyId),
        eq(companies.isActive, true),
        eq(companyMembers.userId, actor),
        eq(companyMembers.isActive, true),
        inArray(companyMembers.role, [
          CompanyMemberRole.OWNER,
          CompanyMemberRole.ADMIN,
          CompanyMemberRole.ACCOUNTANT,
        ]),
      ),
    )
    .for("no key update", { of: companies });
}

export class ArchiveRepository {
  static list(
    data: typeof archive.GET.types.RequestOutput,
    ctx: Context,
  ): Promise<ResponseType<typeof archive.GET.types.ResponseOutput>> {
    return transaction(ctx, async (tx) => {
      const companyId = data.companyId;
      if (!(await getDocumentAccess(ctx.actor, { companyId }, tx))?.canManage) {
        return failure(ctx, "forbidden");
      }
      const [bill] = data.billId
        ? await tx
            .select({ number: paymentBills.billNumber })
            .from(paymentBills)
            .where(billScope(companyId, data.billId))
            .limit(1)
        : [];
      if (data.billId && !bill) {
        return failure(ctx, "missing");
      }
      const search =
        data.search && `%${data.search.replace(/[\\%_]/gu, "\\$&")}%`;
      const rows = await tx
        .select({
          ...archiveColumns,
          held: sql<boolean>`coalesce((
            select ${accountingOriginalHoldEvents.active}
            from ${accountingOriginalHoldEvents}
            where ${accountingOriginalHoldEvents.evidenceId} = ${accountingOriginals.id}
            order by ${accountingOriginalHoldEvents.sequence} desc
            limit 1
          ), false)`,
        })
        .from(accountingOriginals)
        .innerJoin(paymentBills, matchingBill)
        .where(
          and(
            eq(accountingOriginals.companyId, companyId),
            data.billId
              ? eq(accountingOriginals.billId, data.billId)
              : undefined,
            data.year
              ? eq(accountingOriginals.documentYear, data.year)
              : undefined,
            data.before
              ? lt(accountingOriginals.sequence, data.before)
              : undefined,
            search
              ? or(
                  ilike(accountingOriginals.supplier, search),
                  ilike(accountingOriginals.billNumber, search),
                  ilike(accountingOriginals.filename, search),
                  ilike(accountingOriginals.amount, search),
                  ilike(sql`${accountingOriginals.documentDate}::text`, search),
                )
              : undefined,
          ),
        )
        .orderBy(desc(accountingOriginals.sequence))
        .limit(ARCHIVE_PAGE_SIZE + 1);
      const page = rows.slice(0, ARCHIVE_PAGE_SIZE);
      return success({
        selectedCompanyId: companyId,
        selectedBillId: data.billId ?? null,
        billNumber: bill?.number ?? null,
        selectedYear: data.year ?? null,
        selectedSearch: data.search ?? null,
        next:
          rows.length > ARCHIVE_PAGE_SIZE
            ? (page.at(-1)?.sequence ?? null)
            : null,
        originals: page.map(metadata),
      });
    });
  }

  static register(
    data: typeof archive.POST.types.RequestOutput,
    ctx: Context,
  ): Promise<ResponseType<typeof archive.POST.types.ResponseOutput>> {
    return transaction<typeof archive.POST.types.ResponseOutput>(
      ctx,
      async (tx) => {
        const [company] = await lockCompany(tx, data.companyId, ctx.actor);
        if (
          !company ||
          !(
            await getDocumentAccess(
              ctx.actor,
              { companyId: data.companyId },
              tx,
            )
          )?.canManage
        ) {
          return failure(ctx, "forbidden");
        }
        const [bill] = await tx
          .select({
            id: paymentBills.id,
            documentDate: paymentBills.billDate,
            billNumber: paymentBills.billNumber,
            supplier: paymentBills.supplierName,
            amount: paymentBills.total,
            currency: paymentBills.currency,
            journalEntryId: paymentBills.journalEntryId,
          })
          .from(paymentBills)
          .where(billScope(data.companyId, data.billId))
          .for("share");
        if (!bill) {
          return failure(ctx, "missing");
        }
        if (!bill.billNumber?.trim()) {
          return failure(ctx, "invalid");
        }
        const upload = readOriginal(data.file, data.filename);
        if (!upload) {
          return failure(ctx, "invalid");
        }
        const documentDate = bill.documentDate.toISOString().slice(0, 10);
        const documentYear = bill.documentDate.getUTCFullYear();
        if (documentYear < 1900 || documentYear > 9999) {
          return failure(ctx, "invalid");
        }
        const [posting] =
          data.accountingDocument && bill.journalEntryId
            ? await tx
                .select({ date: journalEntries.date })
                .from(journalEntries)
                .where(
                  and(
                    eq(journalEntries.id, bill.journalEntryId),
                    eq(journalEntries.companyId, data.companyId),
                    eq(journalEntries.sourceId, bill.id),
                    eq(journalEntries.sourceType, JournalSourceType.AP_BILL),
                    eq(journalEntries.status, JournalEntryStatus.POSTED),
                  ),
                )
                .limit(1)
            : [];
        const accountingYear = posting?.date.getUTCFullYear();
        const country = company.country?.trim().toUpperCase() ?? null;
        const retention = archiveRetention({
          country,
          documentDate,
          accountingYear: documentYear,
          accountingDocument:
            company.fiscalYearStart === 1 && accountingYear === documentYear,
        });
        const [inserted] = await tx
          .insert(accountingOriginals)
          .values({
            ...retention,
            companyId: data.companyId,
            billId: bill.id,
            documentDate,
            documentYear,
            billNumber: bill.billNumber.slice(0, 200),
            supplier: bill.supplier.slice(0, 250),
            amount: String(bill.amount),
            currency: bill.currency,
            country,
            filename: upload.filename,
            mimeType: upload.mimeType,
            extension: upload.extension,
            length: upload.bytes.length,
            contents: upload.bytes,
            sha256: upload.sha256,
            recordedBy: ctx.actor,
            platform: ctx.platform,
          })
          .onConflictDoNothing({
            target: [
              accountingOriginals.companyId,
              accountingOriginals.billId,
              accountingOriginals.sha256,
            ],
          })
          .returning({ id: accountingOriginals.id });
        if (inserted) {
          return success({ id: inserted.id, reused: false });
        }
        const [existing] = await tx
          .select({
            id: accountingOriginals.id,
            contents: accountingOriginals.contents,
          })
          .from(accountingOriginals)
          .where(
            and(
              eq(accountingOriginals.companyId, data.companyId),
              eq(accountingOriginals.billId, bill.id),
              eq(accountingOriginals.sha256, upload.sha256),
            ),
          )
          .limit(1);
        return existing?.contents.equals(upload.bytes)
          ? success({ id: existing.id, reused: true })
          : failure(ctx, "integrity");
      },
    );
  }

  static original(
    data: typeof original.POST.types.RequestOutput,
    ctx: Context,
  ): Promise<ResponseType<typeof original.POST.types.ResponseOutput>> {
    return transaction(ctx, async (tx) => {
      if (
        !(await getDocumentAccess(ctx.actor, { companyId: data.companyId }, tx))
          ?.canManage
      ) {
        return failure(ctx, "forbidden");
      }
      const [row] = await tx
        .select({ ...archiveColumns, bytes: accountingOriginals.contents })
        .from(accountingOriginals)
        .innerJoin(paymentBills, matchingBill)
        .where(visibleOriginal(data.companyId, data.billId, data.id))
        // Hold transitions lock the same original. Read state and history together.
        .limit(1)
        .for("share", { of: accountingOriginals });
      if (!row) {
        return failure(ctx, "missing");
      }
      const { bytes, ...info } = row;
      if (bytes.length !== info.length || sha256(bytes) !== info.sha256) {
        ctx.logger.error("Stored accounting original failed verification", {
          evidenceId: row.id,
        });
        return failure(ctx, "integrity");
      }
      const [event] = await holdOn(tx, row.id);
      const eventRows = await tx
        .select(holdColumns)
        .from(accountingOriginalHoldEvents)
        .where(
          and(
            eq(accountingOriginalHoldEvents.evidenceId, row.id),
            data.before
              ? lt(accountingOriginalHoldEvents.sequence, data.before)
              : undefined,
          ),
        )
        .orderBy(desc(accountingOriginalHoldEvents.sequence))
        .limit(ARCHIVE_PAGE_SIZE + 1);
      const events = eventRows.slice(0, ARCHIVE_PAGE_SIZE);
      const originalInfo = { ...metadata(info), held: event?.active ?? false };
      return success(
        {
          original: originalInfo satisfies AuthorizedEvidenceReference,
          canRelease: (
            await CompanyAuthRepository.requireMember(
              ctx.actor,
              data.companyId,
              CompanyMemberRole.ADMIN,
              ctx.logger,
              ctx.locale,
              tx,
            )
          ).success,
          currentHold: event?.sequence ?? 0,
          events: events.map(metadata),
          next:
            eventRows.length > ARCHIVE_PAGE_SIZE
              ? (events.at(-1)?.sequence ?? null)
              : null,
          contents: bytes.toString("base64"),
        },
        { headers: { "Cache-Control": "private, no-store" } },
      );
    });
  }

  static hold(
    data: typeof hold.POST.types.RequestOutput,
    ctx: Context,
  ): Promise<ResponseType<typeof hold.POST.types.ResponseOutput>> {
    return transaction(ctx, async (tx) => {
      if (
        !(await getDocumentAccess(ctx.actor, { companyId: data.companyId }, tx))
          ?.canManage
      ) {
        return failure(ctx, "forbidden");
      }
      // Only company owners/admins can release. Accountants can place holds.
      if (
        !data.active &&
        !(
          await CompanyAuthRepository.requireMember(
            ctx.actor,
            data.companyId,
            CompanyMemberRole.ADMIN,
            ctx.logger,
            ctx.locale,
            tx,
          )
        ).success
      ) {
        return failure(ctx, "forbidden");
      }
      const [row] = await tx
        .select({ id: accountingOriginals.id })
        .from(accountingOriginals)
        .innerJoin(paymentBills, matchingBill)
        .where(visibleOriginal(data.companyId, data.billId, data.id))
        .for("update", { of: accountingOriginals });
      if (!row) {
        return failure(ctx, "missing");
      }
      const [applied] = await tx
        .select(holdColumns)
        .from(accountingOriginalHoldEvents)
        .where(
          and(
            eq(accountingOriginalHoldEvents.evidenceId, row.id),
            eq(
              accountingOriginalHoldEvents.previousSequence,
              data.previousSequence,
            ),
          ),
        )
        .limit(1);
      if (applied) {
        return applied.active === data.active &&
          applied.reason === data.reason &&
          applied.recordedBy === ctx.actor
          ? success({ sequence: applied.sequence })
          : failure(ctx, "conflict");
      }
      const [previous] = await holdOn(tx, row.id);
      if (
        (previous?.sequence ?? 0) !== data.previousSequence ||
        (previous?.active ?? false) === data.active
      ) {
        return failure(ctx, "conflict");
      }
      const [event] = await tx
        .insert(accountingOriginalHoldEvents)
        .values({
          evidenceId: row.id,
          previousSequence: data.previousSequence,
          active: data.active,
          reason: data.reason,
          recordedBy: ctx.actor,
          platform: ctx.platform,
        })
        .returning({ sequence: accountingOriginalHoldEvents.sequence });
      return event ? success(event) : failure(ctx, "server");
    });
  }

  static export(
    data: typeof annualExport.POST.types.RequestOutput,
    ctx: Context,
  ): Promise<ResponseType<typeof annualExport.POST.types.ResponseOutput>> {
    return transaction(ctx, async (tx) => {
      const locked =
        data.until === undefined
          ? await lockCompany(tx, data.companyId, ctx.actor)
          : undefined;
      if (
        locked?.length === 0 ||
        !(await getDocumentAccess(ctx.actor, { companyId: data.companyId }, tx))
          ?.canManage
      ) {
        return failure(ctx, "forbidden");
      }
      const yearScope = and(
        eq(accountingOriginals.companyId, data.companyId),
        eq(accountingOriginals.documentYear, data.year),
      );
      const after = data.after ?? 0;
      let until = data.until;
      if (until === undefined) {
        if (after) {
          return failure(ctx, "invalid");
        }
        const [last] = await tx
          .select({ sequence: accountingOriginals.sequence })
          .from(accountingOriginals)
          .where(yearScope)
          .orderBy(desc(accountingOriginals.sequence))
          .limit(1);
        until = last?.sequence ?? 0;
      }
      if (data.until !== undefined) {
        if (after === 0 || after >= until) {
          return failure(ctx, "invalid");
        }
        const boundaries = await tx
          .select({ sequence: accountingOriginals.sequence })
          .from(accountingOriginals)
          .where(
            and(
              yearScope,
              inArray(accountingOriginals.sequence, [after, until]),
            ),
          );
        if (boundaries.length !== 2) {
          return failure(ctx, "invalid");
        }
      }
      const selection = and(
        yearScope,
        gt(accountingOriginals.sequence, after),
        lte(accountingOriginals.sequence, until),
      );
      // Keep at most one bounded volume of blobs in memory.
      const rows = await tx
        .select({
          ...archiveColumns,
          bytes: accountingOriginals.contents,
          extension: accountingOriginals.extension,
        })
        .from(accountingOriginals)
        .innerJoin(paymentBills, matchingBill)
        .where(selection)
        .orderBy(asc(accountingOriginals.sequence))
        .limit(EXPORT_VOLUME_SIZE);
      const latestHolds =
        rows.length > 0
          ? await tx
              .selectDistinctOn([accountingOriginalHoldEvents.evidenceId], {
                ...holdColumns,
                evidenceId: accountingOriginalHoldEvents.evidenceId,
              })
              .from(accountingOriginalHoldEvents)
              .where(
                inArray(
                  accountingOriginalHoldEvents.evidenceId,
                  rows.map(({ id }) => id),
                ),
              )
              .orderBy(
                accountingOriginalHoldEvents.evidenceId,
                desc(accountingOriginalHoldEvents.sequence),
              )
          : [];
      const holdByOriginal = new Map(
        latestHolds.map(({ evidenceId, ...event }) => [evidenceId, event]),
      );
      const index = [];
      const entries = [];
      for (const { bytes, extension, ...row } of rows) {
        if (bytes.length !== row.length || sha256(bytes) !== row.sha256) {
          ctx.logger.error("Accounting archive export failed verification", {
            evidenceId: row.id,
          });
          return failure(ctx, "integrity");
        }
        const path = `originals/${row.id}.${extension}`;
        const event = holdByOriginal.get(row.id);
        index.push({
          ...metadata(row),
          path,
          legalHold: event ? metadata(event) : null,
        });
        entries.push({ path, bytes });
      }
      const last = rows.at(-1)?.sequence ?? after;
      const [remaining] = await tx
        .select({ id: accountingOriginals.id })
        .from(accountingOriginals)
        .innerJoin(paymentBills, matchingBill)
        .where(and(selection, gt(accountingOriginals.sequence, last)))
        .limit(1);
      const next = remaining ? last : null;
      const manifest = {
        version: 1,
        companyId: data.companyId,
        year: data.year,
        after,
        until,
        next,
        algorithm: "SHA-256",
        timestampType: "database",
        entries: index,
      };
      const manifestBytes = Buffer.from(JSON.stringify(manifest, null, 2));
      entries.push({ path: "index.json", bytes: manifestBytes });
      entries.push({
        path: "SHA256SUMS",
        bytes: Buffer.from(
          [
            `${sha256(manifestBytes)}  index.json\n`,
            ...index.map((row) => `${row.sha256}  ${row.path}\n`),
          ].join(""),
        ),
      });
      return success(
        {
          filename: `originals-${data.year}-through-${until}-after-${after}.zip`,
          contents: archiveZip(entries).toString("base64"),
          count: index.length,
          selectedCompanyId: data.companyId,
          selectedYear: data.year,
          snapshot: until,
          next,
        },
        { headers: { "Cache-Control": "private, no-store" } },
      );
    });
  }
}
