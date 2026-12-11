import "server-only";

import { and, eq, or, type SQL,sql } from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  type ErrorResponseType,
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { db } from "next-vibe/database";
import { identityEnv } from "next-vibe/identity/env";
import type { EndpointLogger } from "next-vibe/logger/types";

import { CompanyMemberRole } from "@/companies/enum";
import {
  CompaniesRepository,
  CompanyAuthRepository,
} from "@/companies/repository";
import { BillCreateRepository } from "@/payment/bill/create/repository";
import { paymentBills } from "@/payment/db";
import { purchasingVendors } from "@/purchasing/db";
import { getCountryProfile } from "@/tax/compliance/profiles";

import { accountingImportApplications as applications } from "./db";
import type { PreviewInput } from "./definition";
import { scopedTranslation } from "./i18n";
import {
  draftInput,
  type ImportCompany,
  type ImportVendor,
  matchesSourceCompany,
  matchSupplier,
  normalizeRegistration,
  sourceKeys,
} from "./mapping";
import type {
  BillReceipt,
  ImportDocument,
  ImportReview,
  RecordProvenance,
  ReviewRow,
} from "./model";
import { parsePohoda, sumAmounts } from "./pohoda";
import { documentFingerprint, readReview, signReview } from "./review-token";

export class AccountingImportRepository {
  private static async company(
    companyId: string,
    userId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<ImportCompany>> {
    const membership = await CompanyAuthRepository.requireMember(
      userId,
      companyId,
      CompanyMemberRole.ACCOUNTANT,
      logger,
      locale,
    );
    return membership.success
      ? await CompaniesRepository.getCompanyById(
          companyId,
          userId,
          logger,
          locale,
        )
      : membership;
  }

  private static normalizedIdentifier(
    column: typeof purchasingVendors.vatNumber | typeof purchasingVendors.taxId,
  ): SQL {
    return sql`upper(regexp_replace(${column}, '[[:space:]]', '', 'g'))`;
  }

  private static async vendors(
    companyId: string,
    documents: readonly ImportDocument[],
  ): Promise<ImportVendor[]> {
    const identifiers = new Set(
      documents.flatMap(({ supplier }) =>
        [supplier.vatId, supplier.taxId].flatMap((value) =>
          value ? [value.replace(/\s+/gu, "").toUpperCase()] : [],
        ),
      ),
    );
    if (identifiers.size === 0) {
      return [];
    }
    const list = sql.join(
      [...identifiers].map((id) => sql`${id}`),
      sql`, `,
    );
    return await db
      .select({
        id: purchasingVendors.id,
        name: purchasingVendors.name,
        vatNumber: purchasingVendors.vatNumber,
        taxId: purchasingVendors.taxId,
        country: purchasingVendors.country,
      })
      .from(purchasingVendors)
      .where(
        and(
          eq(purchasingVendors.companyId, companyId),
          eq(purchasingVendors.isActive, true),
          or(
            sql`${this.normalizedIdentifier(purchasingVendors.vatNumber)} in (${list})`,
            sql`${this.normalizedIdentifier(purchasingVendors.taxId)} in (${list})`,
          ),
        ),
      );
  }

  private static async findApplication(
    companyId: string,
    invoice: ImportDocument,
    provenance: RecordProvenance,
    sourceUnit: string,
  ): Promise<(typeof applications.$inferSelect)[]> {
    const keys = sourceKeys(invoice);
    return await db
      .select()
      .from(applications)
      .where(
        and(
          eq(applications.companyId, companyId),
          eq(applications.format, provenance.format),
          eq(applications.sourceUnit, sourceUnit),
          or(
            eq(applications.sourceBookNumber, keys.sourceBookNumber),
            keys.sourceId
              ? eq(applications.sourceId, keys.sourceId)
              : undefined,
            keys.sourceExternalId
              ? eq(applications.sourceExternalId, keys.sourceExternalId)
              : undefined,
          ),
        ),
      )
      .limit(2);
  }

  private static async conflictingBill(
    companyId: string,
    vendorId: string,
    vendorName: string,
    invoice: ImportDocument,
  ): Promise<
    Pick<
      typeof paymentBills.$inferSelect,
      "id" | "notes" | "subtotal" | "taxAmount" | "total" | "currency"
    >[]
  > {
    return await db
      .select({
        id: paymentBills.id,
        notes: paymentBills.notes,
        subtotal: paymentBills.subtotal,
        taxAmount: paymentBills.taxAmount,
        total: paymentBills.total,
        currency: paymentBills.currency,
      })
      .from(paymentBills)
      .where(
        and(
          eq(paymentBills.companyId, companyId),
          sql`upper(btrim(${paymentBills.billNumber})) = upper(${invoice.supplierNumber})`,
          or(
            sql`${paymentBills.metadata}->>'vendorId' = ${vendorId}`,
            sql`(${paymentBills.metadata}->>'vendorId' is null and upper(btrim(${paymentBills.supplierName})) = upper(btrim(${vendorName})))`,
          ),
        ),
      )
      .limit(2);
  }

  static async preview(
    data: PreviewInput,
    userId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<{ review: ImportReview }>> {
    const { t } = scopedTranslation.scopedT(locale);
    try {
      const company = await this.company(
        data.companyId,
        userId,
        logger,
        locale,
      );
      if (!company.success) {
        return company;
      }
      const parsed = parsePohoda(
        data.source,
        data.sourceCurrency,
        getCountryProfile(company.data.country),
      );
      if (!parsed) {
        return fail({
          message: t("errors.format"),
          errorType: ErrorResponseTypes.VALIDATION_ERROR,
        });
      }
      const sourceUnit = normalizeRegistration(
        parsed.provenance.sourceUnit,
        company.data.country,
      );
      if (
        !sourceUnit ||
        !matchesSourceCompany(company.data, parsed.provenance, null)
      ) {
        return fail({
          message: t("errors.company"),
          errorType: ErrorResponseTypes.VALIDATION_ERROR,
        });
      }
      const documents = parsed.rows.flatMap(({ document: invoice }) =>
        invoice ? [invoice] : [],
      );
      const vendors = await this.vendors(data.companyId, documents);
      const rows: ReviewRow[] = [];
      const counts = new Map<string, number>();
      const keysFor = (invoice: ImportDocument): string[] => {
        const keys = sourceKeys(invoice);
        const vendor = matchSupplier(invoice.supplier, vendors);
        return [
          `book:${keys.sourceBookNumber}`,
          ...(keys.sourceId ? [`id:${keys.sourceId}`] : []),
          ...(keys.sourceExternalId ? [`ext:${keys.sourceExternalId}`] : []),
          ...(vendor
            ? [`bill:${vendor.id}:${invoice.supplierNumber.toUpperCase()}`]
            : []),
        ];
      };
      for (const invoice of documents) {
        for (const key of keysFor(invoice)) {
          counts.set(key, (counts.get(key) ?? 0) + 1);
        }
      }
      for (const [index, source] of parsed.rows.entries()) {
        const row: ReviewRow = {
          ...source,
          row: index + 1,
          vendorName: null,
          token: null,
          billId: null,
        };
        rows.push(row);
        const { document: invoice } = source;
        if (!invoice || row.issue) {
          continue;
        }
        if (keysFor(invoice).some((key) => (counts.get(key) ?? 0) > 1)) {
          row.issue = "duplicate";
          continue;
        }
        if (
          !matchesSourceCompany(company.data, parsed.provenance, invoice.buyer)
        ) {
          row.issue = "fields";
          continue;
        }
        const vendor = matchSupplier(invoice.supplier, vendors);
        if (!vendor) {
          row.issue = "vendor";
          continue;
        }
        row.vendorName = vendor.name;
        const provenance = {
          ...parsed.provenance,
          itemId: source.sourceItemId,
        };
        const prior = await this.findApplication(
          data.companyId,
          invoice,
          provenance,
          sourceUnit,
        );
        const [claim] = prior;
        if (
          claim &&
          (prior.length !== 1 ||
            claim.fingerprint !== documentFingerprint(invoice) ||
            claim.vendorId !== vendor.id)
        ) {
          row.issue = "conflict";
          continue;
        }
        if (claim?.billId) {
          row.billId = claim.billId;
          continue;
        }
        const draft = draftInput(invoice);
        if (
          "issue" in draft ||
          invoice.currency !== company.data.currency?.trim().toUpperCase()
        ) {
          row.issue = "issue" in draft ? draft.issue : "currency";
          continue;
        }
        if (
          !claim &&
          (
            await this.conflictingBill(
              data.companyId,
              vendor.id,
              vendor.name,
              invoice,
            )
          ).length > 0
        ) {
          row.issue = "conflict";
          continue;
        }
        row.token = signReview(
          {
            companyId: data.companyId,
            userId,
            vendorId: vendor.id,
            vendorName: vendor.name,
            document: invoice,
            provenance,
          },
          identityEnv.JWT_SECRET_KEY,
        );
      }
      return success({
        review: {
          companyId: data.companyId,
          companyName: company.data.name,
          currency: data.sourceCurrency,
          provenance: parsed.provenance,
          rows,
          sourceCount: rows.length,
          reconciledCount: documents.length,
          readyCount: rows.filter(({ token }) => token).length,
          appliedCount: rows.filter(({ billId }) => billId).length,
          reconciledTotals: sumAmounts(documents.map(({ totals }) => totals)),
        },
      });
    } catch {
      // Database failures can include the confidential source or supplier data.
      logger.error("Accounting import review failed", {
        companyId: data.companyId,
      });
      return fail({
        message: t("errors.server"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  static async apply(
    token: string,
    confirmed: boolean,
    userId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<{ receipt: BillReceipt }>> {
    const { t } = scopedTranslation.scopedT(locale);
    const invalid = (): ErrorResponseType =>
      fail({
        message: t("errors.review"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    const conflict = (): ErrorResponseType =>
      fail({
        message: t("errors.conflict"),
        errorType: ErrorResponseTypes.CONFLICT,
      });
    const review = confirmed
      ? readReview(token, identityEnv.JWT_SECRET_KEY)
      : null;
    if (!review || review.userId !== userId) {
      return invalid();
    }
    const { companyId, document: invoice, provenance } = review;
    try {
      const company = await this.company(companyId, userId, logger, locale);
      if (!company.success) {
        return company;
      }
      const draft = draftInput(invoice);
      const sourceUnit = normalizeRegistration(
        provenance.sourceUnit,
        company.data.country,
      );
      if (
        !sourceUnit ||
        "issue" in draft ||
        invoice.currency !== company.data.currency?.trim().toUpperCase() ||
        !matchesSourceCompany(company.data, provenance, invoice.buyer)
      ) {
        return invalid();
      }
      const vendor = matchSupplier(
        invoice.supplier,
        await this.vendors(companyId, [invoice]),
      );
      if (
        !vendor ||
        vendor.id !== review.vendorId ||
        vendor.name !== review.vendorName
      ) {
        return invalid();
      }
      const fingerprint = documentFingerprint(invoice);
      const receipt = (
        billId: string,
        alreadyApplied: boolean,
      ): ResponseType<{ receipt: BillReceipt }> =>
        success({
          receipt: {
            billId,
            alreadyApplied,
            bookNumber: invoice.bookNumber,
            supplierNumber: invoice.supplierNumber,
            currency: invoice.currency,
            totals: invoice.totals,
          },
        });
      const current = await this.findApplication(
        companyId,
        invoice,
        provenance,
        sourceUnit,
      );
      if (!current.length) {
        if (
          (
            await this.conflictingBill(
              companyId,
              vendor.id,
              vendor.name,
              invoice,
            )
          ).length > 0
        ) {
          // A concurrent request may have finished between the two reads. Recheck
          // below instead of attributing the draft to this import by amount alone.
          if (
            !(
              await this.findApplication(
                companyId,
                invoice,
                provenance,
                sourceUnit,
              )
            ).length
          ) {
            return conflict();
          }
        } else {
          await db
            .insert(applications)
            .values({
              companyId,
              appliedBy: userId,
              format: provenance.format,
              sourceUnit,
              ...sourceKeys(invoice),
              fingerprint,
              vendorId: vendor.id,
              document: invoice,
              provenance,
            })
            .onConflictDoNothing();
        }
      }
      const matches = await this.findApplication(
        companyId,
        invoice,
        provenance,
        sourceUnit,
      );
      const [claim] = matches;
      if (
        !claim ||
        matches.length !== 1 ||
        claim.fingerprint !== fingerprint ||
        claim.vendorId !== vendor.id
      ) {
        return conflict();
      }
      if (claim.billId) {
        return receipt(claim.billId, true);
      }

      // The bill API serializes vendor/number duplicates under its company lock.
      // The immutable claim ID lets a retry identify the specific draft if the
      // process stopped between bill creation and saving its link.
      const notes = [`[${provenance.format}/${claim.id}]`, invoice.note]
        .filter(Boolean)
        .join("\n");
      const finish = async (
        billId: string,
        alreadyApplied: boolean,
      ): Promise<ResponseType<{ receipt: BillReceipt }>> => {
        await db
          .update(applications)
          .set({ billId })
          .where(
            and(
              eq(applications.id, claim.id),
              eq(applications.companyId, companyId),
            ),
          );
        return receipt(billId, alreadyApplied);
      };
      const recover = async (): Promise<ResponseType<{
        receipt: BillReceipt;
      }> | null> => {
        const bills = await this.conflictingBill(
          companyId,
          vendor.id,
          vendor.name,
          invoice,
        );
        const [bill] = bills;
        if (!bill) {
          return null;
        }
        return bills.length === 1 &&
          bill.notes === notes &&
          bill.currency === invoice.currency &&
          bill.subtotal === invoice.totals.net &&
          bill.taxAmount === invoice.totals.tax &&
          bill.total === invoice.totals.gross
          ? await finish(bill.id, true)
          : conflict();
      };
      const recovered = await recover();
      if (recovered) {
        return recovered;
      }
      const created = await BillCreateRepository.createBill(
        userId,
        {
          ...draft.input,
          companyId,
          vendorId: vendor.id,
          notes,
          supplierName: undefined,
        },
        logger,
        locale,
      );
      if (!created.success) {
        return created.errorType === ErrorResponseTypes.CONFLICT
          ? ((await recover()) ?? created)
          : created;
      }
      if (
        created.data.subtotal !== invoice.totals.net ||
        created.data.taxAmount !== invoice.totals.tax ||
        created.data.total !== invoice.totals.gross ||
        created.data.currencyResponse !== invoice.currency
      ) {
        logger.error("Accounting import draft totals differ from the review", {
          billId: created.data.id,
          companyId,
        });
        return fail({
          message: t("errors.server"),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }
      return await finish(created.data.id, false);
    } catch {
      logger.error("Accounting import application failed", { companyId });
      return fail({
        message: t("errors.server"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
