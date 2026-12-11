import "server-only";

import { and, asc, count, desc, eq, gte, lt, sum } from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { EndpointLogger } from "next-vibe/logger/types";

import { companies, companyMembers } from "@/companies/db";
import { CompanyMemberRole, CompanyMemberRoleDB } from "@/companies/enum";

import { taxRecordEntries, taxRecordMethods } from "./db";
import type {
  TaxRecordRequest,
  TaxRecordResponse,
  TaxRecordsRequest,
  TaxRecordsResponse,
} from "./definition";
import { RecordClass, type RecordClassValue, RecordMethod } from "./enum";
import { scopedTranslation } from "./i18n";
import type { MethodRequest, MethodResponse } from "./method/definition";
import {
  cashPeriod,
  formatRecordUnits,
  recordYearSchema,
  toRecordUnits,
} from "./period";
import {
  type CashAmounts,
  flatRateEstimate,
  getTaxRecordsProfile,
  permitsClassification,
} from "./profile";

const pageSize = 25;
type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];

const recordSelection = {
  id: taxRecordEntries.id,
  cashDate: taxRecordEntries.cashDate,
  classification: taxRecordEntries.classification,
  amount: taxRecordEntries.amount,
  currency: taxRecordEntries.currency,
  reference: taxRecordEntries.reference,
};

interface CompanyAccess {
  id: string;
  name: string;
  country: string | null;
  role: (typeof CompanyMemberRoleDB)[number];
}

async function companyAccess(
  tx: Transaction,
  companyId: string,
  userId: string,
  access: "read" | "write",
): Promise<CompanyAccess | undefined> {
  const query = tx
    .select({
      id: companies.id,
      name: companies.name,
      country: companies.country,
      role: companyMembers.role,
    })
    .from(companyMembers)
    .innerJoin(companies, eq(companies.id, companyMembers.companyId))
    .where(
      and(
        eq(companyMembers.companyId, companyId),
        eq(companyMembers.userId, userId),
        eq(companyMembers.isActive, true),
        eq(companies.isActive, true),
      ),
    )
    .limit(1);
  const [company] = await (access === "write" ? query.for("share") : query);
  return company;
}

function canChooseMethod(company: CompanyAccess | undefined): boolean {
  return (
    company?.role === CompanyMemberRole.OWNER ||
    company?.role === CompanyMemberRole.ADMIN
  );
}

function canAddRecord(company: CompanyAccess | undefined): boolean {
  return (
    canChooseMethod(company) || company?.role === CompanyMemberRole.ACCOUNTANT
  );
}

async function readMethod(
  tx: Transaction,
  companyId: string,
  year: number,
): Promise<typeof taxRecordMethods.$inferSelect | undefined> {
  const [method] = await tx
    .select()
    .from(taxRecordMethods)
    .where(
      and(
        eq(taxRecordMethods.companyId, companyId),
        eq(taxRecordMethods.year, year),
      ),
    )
    .limit(1);
  return method;
}

function summarize(
  rows: readonly {
    currency: string;
    classification: typeof RecordClassValue;
    amount: string | null;
  }[],
): CashAmounts[] {
  const groups = new Map<string, Map<typeof RecordClassValue, bigint>>();
  for (const row of rows) {
    const group =
      groups.get(row.currency) ?? new Map<typeof RecordClassValue, bigint>();
    group.set(row.classification, toRecordUnits(row.amount ?? "0"));
    groups.set(row.currency, group);
  }
  return Array.from(groups, ([currency, group]) => {
    const taxableIncome = group.get(RecordClass.TAXABLE_INCOME) ?? BigInt(0);
    return {
      currency,
      income: formatRecordUnits(
        taxableIncome + (group.get(RecordClass.OTHER_INCOME) ?? BigInt(0)),
      ),
      taxableIncome: formatRecordUnits(taxableIncome),
      deductible: formatRecordUnits(
        group.get(RecordClass.DEDUCTIBLE) ?? BigInt(0),
      ),
      nonDeductible: formatRecordUnits(
        group.get(RecordClass.NON_DEDUCTIBLE) ?? BigInt(0),
      ),
      contributions: formatRecordUnits(
        group.get(RecordClass.PAID_CONTRIBUTION) ?? BigInt(0),
      ),
    };
  });
}

export class TaxRecordsRepository {
  static async list(
    data: TaxRecordsRequest,
    userId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<TaxRecordsResponse>> {
    const { t } = scopedTranslation.scopedT(locale);
    try {
      return await db.transaction(
        async (tx) => {
          const company = await companyAccess(
            tx,
            data.companyId,
            userId,
            "read",
          );
          if (!company || !CompanyMemberRoleDB.includes(company.role)) {
            return fail({
              message: t("errors.forbidden"),
              errorType: ErrorResponseTypes.FORBIDDEN,
            });
          }
          const election = await readMethod(tx, data.companyId, data.year);
          const profile = getTaxRecordsProfile(company.country, data.year);
          const flatRate = profile.flatRate;
          const period = {
            year: data.year,
            month: data.month ?? null,
            ...cashPeriod(data.year, data.month),
          };
          const selection = and(
            eq(taxRecordEntries.companyId, data.companyId),
            eq(taxRecordEntries.year, data.year),
            gte(taxRecordEntries.cashDate, period.from),
            lt(taxRecordEntries.cashDate, period.until),
          );
          const [result] = await tx
            .select({ total: count() })
            .from(taxRecordEntries)
            .where(selection);
          const total = result?.total ?? 0;
          const pageApplied = Math.min(
            data.page,
            Math.max(1, Math.ceil(total / pageSize)),
          );
          const entries = await tx
            .select(recordSelection)
            .from(taxRecordEntries)
            .where(selection)
            .orderBy(desc(taxRecordEntries.cashDate), asc(taxRecordEntries.id))
            .limit(pageSize)
            .offset((pageApplied - 1) * pageSize);
          const totals = summarize(
            await tx
              .select({
                currency: taxRecordEntries.currency,
                classification: taxRecordEntries.classification,
                amount: sum(taxRecordEntries.amount),
              })
              .from(taxRecordEntries)
              .where(selection)
              .groupBy(
                taxRecordEntries.currency,
                taxRecordEntries.classification,
              )
              .orderBy(
                asc(taxRecordEntries.currency),
                asc(taxRecordEntries.classification),
              ),
          );
          const wantsEstimate =
            data.month === undefined &&
            election?.method === RecordMethod.FLAT_RATE;
          const estimate =
            wantsEstimate &&
            flatRate &&
            election.profileCountry === profile.country &&
            election.eligibilityReference
              ? flatRateEstimate(flatRate, totals)
              : null;
          return success({
            company: { id: company.id, name: company.name },
            period,
            pageApplied,
            pageSize,
            total,
            workspaceMethod: election?.method ?? null,
            canChooseMethod: !election && canChooseMethod(company),
            canAddRecord:
              Boolean(election) &&
              canAddRecord(company) &&
              (election?.method !== RecordMethod.FLAT_RATE ||
                Boolean(
                  flatRate &&
                  election.profileCountry === profile.country &&
                  election.eligibilityReference,
                )),
            ledgerIntegration: false,
            flatRateSources: [...(flatRate?.sources ?? [])],
            estimate: estimate ?? undefined,
            estimateBlocked: wantsEstimate && estimate === null,
            entries,
            totals,
          });
        },
        { isolationLevel: "repeatable read", accessMode: "read only" },
      );
    } catch (error) {
      logger.error("Could not read the company tax records", parseError(error));
      return fail({
        message: t("errors.server"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  static async chooseMethod(
    data: MethodRequest,
    userId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<MethodResponse>> {
    const { t } = scopedTranslation.scopedT(locale);
    try {
      return await db.transaction(async (tx) => {
        const company = await companyAccess(
          tx,
          data.companyId,
          userId,
          "write",
        );
        if (!company || !canChooseMethod(company)) {
          return fail({
            message: t("errors.forbidden"),
            errorType: ErrorResponseTypes.FORBIDDEN,
          });
        }
        const profile = getTaxRecordsProfile(company.country, data.year);
        const eligibilityReference =
          data.method === RecordMethod.FLAT_RATE
            ? data.eligibilityReference || null
            : null;
        if (data.method === RecordMethod.FLAT_RATE && !profile.flatRate) {
          const saved = await readMethod(tx, data.companyId, data.year);
          if (saved && saved.profileCountry !== profile.country) {
            return fail({
              message: t("errors.methodConflict"),
              errorType: ErrorResponseTypes.CONFLICT,
            });
          }
          return fail({
            message: t("errors.profile"),
            errorType: ErrorResponseTypes.VALIDATION_ERROR,
          });
        }
        if (
          data.method === RecordMethod.FLAT_RATE &&
          (!data.eligibilityConfirmed || !eligibilityReference)
        ) {
          return fail({
            message: t("errors.eligibility"),
            errorType: ErrorResponseTypes.VALIDATION_ERROR,
          });
        }
        await tx
          .insert(taxRecordMethods)
          .values({
            companyId: data.companyId,
            year: data.year,
            method: data.method,
            profileCountry: profile.country,
            eligibilityReference,
            recordedBy: userId,
          })
          .onConflictDoNothing();
        const saved = await readMethod(tx, data.companyId, data.year);
        if (
          !saved ||
          saved.profileCountry !== profile.country ||
          saved.method !== data.method ||
          saved.eligibilityReference !== eligibilityReference
        ) {
          return fail({
            message: t("errors.methodConflict"),
            errorType: ErrorResponseTypes.CONFLICT,
          });
        }
        return success({
          workspaceMethod: saved.method,
          yearApplied: saved.year,
        });
      });
    } catch (error) {
      logger.error(
        "Could not select the company tax-record method",
        parseError(error),
      );
      return fail({
        message: t("errors.server"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  static async add(
    data: TaxRecordRequest,
    userId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<TaxRecordResponse>> {
    const { t } = scopedTranslation.scopedT(locale);
    try {
      return await db.transaction(async (tx) => {
        const company = await companyAccess(
          tx,
          data.companyId,
          userId,
          "write",
        );
        if (!company || !canAddRecord(company)) {
          return fail({
            message: t("errors.forbidden"),
            errorType: ErrorResponseTypes.FORBIDDEN,
          });
        }
        const cashDate = data.cashDate.toISOString().slice(0, 10);
        const year = recordYearSchema.safeParse(cashDate.slice(0, 4));
        if (!year.success) {
          return fail({
            message: t("errors.invalid"),
            errorType: ErrorResponseTypes.VALIDATION_ERROR,
          });
        }
        const election = await readMethod(tx, data.companyId, year.data);
        if (!election) {
          return fail({
            message: t("errors.methodRequired"),
            errorType: ErrorResponseTypes.NOT_FOUND,
          });
        }
        if (!permitsClassification(election.method, data.classification)) {
          return fail({
            message: t("errors.classification"),
            errorType: ErrorResponseTypes.VALIDATION_ERROR,
          });
        }
        const profile = getTaxRecordsProfile(company.country, year.data);
        if (
          election.method === RecordMethod.FLAT_RATE &&
          (!profile.flatRate ||
            profile.country !== election.profileCountry ||
            !election.eligibilityReference)
        ) {
          return fail({
            message: t("errors.profile"),
            errorType: ErrorResponseTypes.VALIDATION_ERROR,
          });
        }
        if (
          election.method === RecordMethod.FLAT_RATE &&
          data.currency === profile.flatRate?.currency &&
          data.classification !== RecordClass.OTHER_INCOME &&
          toRecordUnits(data.amount) % BigInt(100) !== BigInt(0)
        ) {
          return fail({
            message: t("errors.centPrecision"),
            errorType: ErrorResponseTypes.VALIDATION_ERROR,
          });
        }
        const values = {
          companyId: data.companyId,
          year: year.data,
          cashDate,
          classification: data.classification,
          amount: data.amount,
          currency: data.currency,
          reference: data.reference,
          recordedBy: userId,
        };
        const [inserted] = await tx
          .insert(taxRecordEntries)
          .values(values)
          .onConflictDoNothing({
            target: [
              taxRecordEntries.companyId,
              taxRecordEntries.year,
              taxRecordEntries.cashDate,
              taxRecordEntries.classification,
              taxRecordEntries.reference,
              taxRecordEntries.currency,
              taxRecordEntries.amount,
            ],
          })
          .returning(recordSelection);
        if (inserted) {
          return success({ savedEntry: inserted });
        }
        const [existing] = await tx
          .select(recordSelection)
          .from(taxRecordEntries)
          .where(
            and(
              eq(taxRecordEntries.companyId, values.companyId),
              eq(taxRecordEntries.year, values.year),
              eq(taxRecordEntries.cashDate, values.cashDate),
              eq(taxRecordEntries.classification, values.classification),
              eq(taxRecordEntries.reference, values.reference),
              eq(taxRecordEntries.currency, values.currency),
              eq(taxRecordEntries.amount, values.amount),
            ),
          );
        return existing
          ? success({ savedEntry: existing })
          : fail({
              message: t("errors.server"),
              errorType: ErrorResponseTypes.INTERNAL_ERROR,
            });
      });
    } catch (error) {
      logger.error("Could not save the company tax record", parseError(error));
      return fail({
        message: t("errors.server"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
