/**
 * AP Bill List Repository
 */

import "server-only";

import { and, count, desc, eq, ilike, inArray, or, sql } from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import type { ResponseType } from "next-vibe/core/route/response.schema";
import { ErrorResponseTypes, fail, success } from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { EndpointLogger } from "next-vibe/logger/types";
import {
  COLLECTION_EXPORT_LIMIT,
  collectionExport,
} from "next-vibe/unified-ui/templates/collection/model";

import { CompanyAuthRepository } from "@/companies/repository";
import { getDocumentCompanies } from "@/finance/document-company-scope";
import { documentPage, documentSearchPattern } from "@/finance/document-list";

import { paymentBills } from "../../db";
import { BillStatus } from "../../enum";
import { billCollectionColumns, billCollectionRow, billCollectionScope } from "./collection";
import type { BillListRequestOutput, BillListResponseOutput } from "./definition";
import { scopedTranslation } from "./i18n";

export class BillListRepository {
  static async listBills(
    userId: string,
    data: BillListRequestOutput,
    logger: EndpointLogger,
    locale: CountryLanguage = defaultLocale,
  ): Promise<ResponseType<BillListResponseOutput>> {
    const { t } = scopedTranslation.scopedT(locale);

    try {
      if (data.companyId) {
        const authResult = await CompanyAuthRepository.requireMember(
          userId,
          data.companyId,
          null,
          logger,
          locale,
        );
        if (!authResult.success) {
          return authResult;
        }
      }

      const selectedCompanies = await getDocumentCompanies(userId, data.companyId);
      const companyNames = new Map(selectedCompanies.map((company) => [company.id, company.name]));
      const hasFilters = Boolean(
        data.companyId || data.status || data.search || data.dueInSevenDays,
      );
      const collectionScope = billCollectionScope(data);
      const collectionCompanyIds = [...companyNames.keys()].toSorted();
      const pageSize = data.pageSize;
      if (companyNames.size === 0) {
        if (data.companyId) {
          return fail({
            message: t("get.errors.forbidden.title"),
            errorType: ErrorResponseTypes.FORBIDDEN,
          });
        }
        return success({
          totalCount: 0,
          collectionScope,
          collectionCompanyIds,
          collectionTotals: [],
          collectionExport: data.collection?.export
            ? collectionExport([], billCollectionColumns, data.collection, {
                source: "payment-bill-list",
                scope: "companies",
                companyIds: "[]",
                timezone: "UTC",
                currency: "per-row",
                filters: collectionScope,
              })
            : undefined,
          bills: [],
          ...documentPage(0, data.page, pageSize),
          hasFilters,
          selectedCompanyId: null,
          selectedCompanyName: null,
        });
      }

      const pattern = data.search ? documentSearchPattern(data.search) : undefined;
      const today = new Date();
      today.setUTCHours(0, 0, 0, 0);
      const weekEnd = new Date(today);
      weekEnd.setUTCDate(weekEnd.getUTCDate() + 7);
      const dueFrom = today.toISOString().slice(0, 10);
      const dueToExclusive = weekEnd.toISOString().slice(0, 10);
      const where = and(
        inArray(paymentBills.companyId, [...companyNames.keys()]),
        data.status ? eq(paymentBills.status, data.status) : undefined,
        data.dueInSevenDays
          ? and(
              inArray(paymentBills.status, [BillStatus.RECEIVED, BillStatus.APPROVED]),
              sql`${paymentBills.dueDate} >= ${dueFrom}::date and ${paymentBills.dueDate} < ${dueToExclusive}::date`,
            )
          : undefined,
        pattern
          ? or(
              ilike(paymentBills.billNumber, pattern),
              ilike(paymentBills.supplierName, pattern),
              ilike(sql`${paymentBills.id}::text`, pattern),
            )
          : undefined,
      );
      const currencyRows = await db
        .select({
          count: count(),
          currency: paymentBills.currency,
          amount: sql<string>`sum(${paymentBills.total})::text`,
        })
        .from(paymentBills)
        .where(where)
        .groupBy(paymentBills.currency)
        .orderBy(paymentBills.currency);
      const total = currencyRows.reduce((sum, row) => sum + row.count, 0);
      const pagination = documentPage(total, data.page, pageSize);
      const offset = (pagination.currentPage - 1) * pageSize;

      const sortColumns = {
        reference: paymentBills.billNumber,
        supplier: paymentBills.supplierName,
        billed: paymentBills.billDate,
        due: paymentBills.dueDate,
        status: paymentBills.status,
        amount: paymentBills.total,
        currency: paymentBills.currency,
        id: paymentBills.id,
      };
      const sort = data.collection?.sort;
      const column = Object.entries(sortColumns).find(([id]) => id === sort?.column)?.[1];
      const primary = column
        ? sort?.direction === "asc"
          ? sql`${column} asc nulls last`
          : sql`${column} desc nulls last`
        : desc(paymentBills.billDate);
      // oxlint-disable-next-line typescript/explicit-function-return-type -- inferred Drizzle selection preserves the projected column types
      const billRows = () =>
        db
          .select({
            id: paymentBills.id,
            companyId: paymentBills.companyId,
            supplierName: paymentBills.supplierName,
            billNumber: paymentBills.billNumber,
            billDate: paymentBills.billDate,
            dueDate: paymentBills.dueDate,
            currency: paymentBills.currency,
            totalExact: sql<string>`${paymentBills.total}::text`,
            status: paymentBills.status,
            createdAt: paymentBills.createdAt,
          })
          .from(paymentBills)
          .where(where)
          .orderBy(primary, paymentBills.id);
      const collection = data.collection;
      const [rows, exportRows] = await Promise.all([
        billRows().limit(pageSize).offset(offset),
        collection?.export ? billRows().limit(COLLECTION_EXPORT_LIMIT + 1) : undefined,
      ]);
      const selectedCompanyId =
        data.companyId ?? (selectedCompanies.length === 1 ? selectedCompanies[0]?.id : undefined);
      return success({
        totalCount: total,
        collectionScope,
        collectionCompanyIds,
        collectionTotals: currencyRows.map(({ currency, amount }) => ({ currency, amount })),
        collectionExport:
          exportRows && collection
            ? collectionExport(
                exportRows.map((row) =>
                  billCollectionRow({
                    ...row,
                    billTotal: row.totalExact,
                    companyName: companyNames.get(row.companyId) ?? null,
                  }),
                ),
                billCollectionColumns,
                collection,
                {
                  source: "payment-bill-list",
                  scope: selectedCompanyId ? "company" : "companies",
                  companyIds: JSON.stringify(collectionCompanyIds),
                  currency: "per-row",
                  timezone: "UTC",
                  filters: collectionScope,
                  ...(data.dueInSevenDays && { from: dueFrom, toExclusive: dueToExclusive }),
                },
              )
            : undefined,
        ...pagination,
        hasFilters,
        selectedCompanyId: selectedCompanyId ?? null,
        selectedCompanyName: selectedCompanyId
          ? (companyNames.get(selectedCompanyId) ?? null)
          : null,
        bills: rows.map(({ totalExact, ...row }) => ({
          ...row,
          billTotal: Number(totalExact),
          companyName: companyNames.get(row.companyId) ?? null,
          isOverdue:
            (row.status === BillStatus.RECEIVED || row.status === BillStatus.APPROVED) &&
            row.dueDate !== null &&
            row.dueDate < today,
        })),
      });
    } catch (error) {
      logger.error("Failed to list AP bills", parseError(error));
      return fail({
        message: t("get.errors.server.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
