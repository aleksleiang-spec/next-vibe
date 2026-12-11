import "server-only";

import { and, asc, count, eq, inArray, sql } from "drizzle-orm";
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
import { z } from "zod";

import { companies } from "@/companies/db";
import { CompanyMemberRole } from "@/companies/enum";
import { CompanyAuthRepository } from "@/companies/repository";

import { accountNodes } from "../../db";
import {
  journalLineType,
  validateJournalLines,
} from "../../shared/journal-validation";
import { haveCompanyAccounts } from "../../shared/ledger-write";
import { templateAccountLabel } from "../../templates/labels";
import { lockJournalWriteCompany } from "../create/authorization";
import type { JournalTemplateDetailResult } from "./[templateId]/definition";
import { canWriteJournal, journalTemplateReadRole } from "./access";
import { journalTemplates } from "./db";
import type {
  JournalTemplateSaveInput,
  JournalTemplateSaveResult,
  JournalTemplatesListInput,
  JournalTemplatesListResult,
} from "./definition";
import { scopedTranslation } from "./i18n";
import { templateLineSchema, templateNameSchema } from "./model";

const storedLinesSchema = z.array(templateLineSchema).min(2).max(200);

export class JournalTemplatesRepository {
  static async list(
    data: JournalTemplatesListInput,
    userId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<JournalTemplatesListResult>> {
    try {
      const auth = await CompanyAuthRepository.requireMember(
        userId,
        data.companyId,
        journalTemplateReadRole,
        logger,
        locale,
      );
      if (!auth.success) {
        return auth;
      }
      const [company] = await db
        .select({ id: companies.id })
        .from(companies)
        .where(
          and(eq(companies.id, data.companyId), eq(companies.isActive, true)),
        );
      if (!company) {
        return fail({
          message: scopedTranslation.scopedT(locale).t("errors.forbidden"),
          errorType: ErrorResponseTypes.FORBIDDEN,
        });
      }
      const page = data.page ?? 1;
      const pageSize = data.pageSize ?? 25;
      const scope = eq(journalTemplates.companyId, data.companyId);
      const [total, templates] = await Promise.all([
        db.select({ count: count() }).from(journalTemplates).where(scope),
        db
          .select({
            id: journalTemplates.id,
            companyId: journalTemplates.companyId,
            name: journalTemplates.name,
            description: journalTemplates.description,
          })
          .from(journalTemplates)
          .where(scope)
          .orderBy(
            asc(sql`lower(${journalTemplates.name})`),
            asc(journalTemplates.id),
          )
          .limit(pageSize)
          .offset((page - 1) * pageSize),
      ]);
      return success({
        scopeCompanyId: data.companyId,
        total: total[0]?.count ?? 0,
        templates,
      });
    } catch (error) {
      logger.error("Error listing journal templates", parseError(error));
      return this.serverError(locale);
    }
  }

  static async save(
    data: JournalTemplateSaveInput,
    userId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<JournalTemplateSaveResult>> {
    const { t } = scopedTranslation.scopedT(locale);
    try {
      const auth = await CompanyAuthRepository.requireMember(
        userId,
        data.companyId,
        CompanyMemberRole.ACCOUNTANT,
        logger,
        locale,
      );
      if (!auth.success) {
        return auth;
      }
      return await db.transaction(
        async (tx): Promise<ResponseType<JournalTemplateSaveResult>> => {
          const company = await lockJournalWriteCompany(
            tx,
            data.companyId,
            userId,
          );
          if (!company) {
            return fail({
              message: t("errors.forbidden"),
              errorType: ErrorResponseTypes.FORBIDDEN,
            });
          }
          const name = templateNameSchema.safeParse(data.name);
          if (!name.success) {
            return fail({
              message: t("errors.validation"),
              errorType: ErrorResponseTypes.VALIDATION_ERROR,
            });
          }
          const currency = (company.currency ?? "EUR").toUpperCase();
          if (
            !/^[A-Z]{3}$/u.test(currency) ||
            data.lines.some(
              (line) => (line.currency ?? currency).toUpperCase() !== currency,
            )
          ) {
            return fail({
              message: t("currencyMismatch"),
              errorType: ErrorResponseTypes.VALIDATION_ERROR,
            });
          }
          const normalized = storedLinesSchema.safeParse(
            data.lines.map(({ accountId, type, amount, description }) => ({
              accountId,
              type: journalLineType(type),
              amount,
              description,
            })),
          );
          if (
            !normalized.success ||
            validateJournalLines(
              normalized.data.map((line) => ({ ...line, currency })),
              currency,
            )
          ) {
            return fail({
              message: t("invalidDefaults"),
              errorType: ErrorResponseTypes.VALIDATION_ERROR,
            });
          }
          if (
            !(await haveCompanyAccounts(
              tx,
              data.companyId,
              normalized.data.map((line) => line.accountId),
            ))
          ) {
            return fail({
              message: t("unavailable"),
              errorType: ErrorResponseTypes.VALIDATION_ERROR,
            });
          }
          const [saved] = await tx
            .insert(journalTemplates)
            .values({
              companyId: data.companyId,
              name: name.data,
              country: company.country,
              currency,
              description: data.description,
              memo: data.memo,
              lines: normalized.data,
            })
            .onConflictDoNothing()
            .returning({
              id: journalTemplates.id,
              savedName: journalTemplates.name,
            });
          if (!saved) {
            return fail({
              message: t("duplicate"),
              errorType: ErrorResponseTypes.CONFLICT,
            });
          }
          return success(saved);
        },
      );
    } catch (error) {
      logger.error("Error saving journal template", parseError(error));
      return this.serverError(locale);
    }
  }

  static async get(
    companyId: string,
    templateId: string,
    userId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<JournalTemplateDetailResult>> {
    const { t } = scopedTranslation.scopedT(locale);
    try {
      const auth = await CompanyAuthRepository.requireMember(
        userId,
        companyId,
        journalTemplateReadRole,
        logger,
        locale,
      );
      if (!auth.success) {
        return auth;
      }
      return await db.transaction(
        async (tx): Promise<ResponseType<JournalTemplateDetailResult>> => {
          const [row] = await tx
            .select({
              template: journalTemplates,
              country: companies.country,
              currency: companies.currency,
            })
            .from(journalTemplates)
            .innerJoin(companies, eq(companies.id, journalTemplates.companyId))
            .where(
              and(
                eq(journalTemplates.id, templateId),
                eq(journalTemplates.companyId, companyId),
                eq(companies.isActive, true),
              ),
            )
            .for("share");
          if (!row) {
            return fail({
              message: t("notFound"),
              errorType: ErrorResponseTypes.NOT_FOUND,
            });
          }
          const { template } = row;
          if (
            template.country !== row.country ||
            template.currency !== (row.currency ?? "EUR").toUpperCase()
          ) {
            return fail({
              message: t("scopeChanged"),
              errorType: ErrorResponseTypes.CONFLICT,
            });
          }
          const parsed = storedLinesSchema.safeParse(template.lines);
          if (
            !parsed.success ||
            validateJournalLines(
              parsed.data.map((line) => ({
                ...line,
                currency: template.currency,
              })),
              template.currency,
            )
          ) {
            return fail({
              message: t("invalidDefaults"),
              errorType: ErrorResponseTypes.CONFLICT,
            });
          }
          const accountIds = parsed.data.map((line) => line.accountId);
          if (!(await haveCompanyAccounts(tx, companyId, accountIds))) {
            return fail({
              message: t("unavailable"),
              errorType: ErrorResponseTypes.CONFLICT,
            });
          }
          const accounts = await tx
            .select({
              id: accountNodes.id,
              code: accountNodes.code,
              name: accountNodes.name,
            })
            .from(accountNodes)
            .where(
              and(
                eq(accountNodes.companyId, companyId),
                inArray(accountNodes.id, accountIds),
              ),
            );
          const labels = new Map(
            accounts.map(({ id, code, name }) => [
              id,
              `${code} ${templateAccountLabel(row.country, code, name, locale)}`,
            ]),
          );
          return success({
            id: template.id,
            scopeCompanyId: companyId,
            name: template.name,
            description: template.description,
            memo: template.memo ?? undefined,
            currency: template.currency,
            canApply: canWriteJournal(auth.data.role),
            lines: parsed.data.map((line, position) => ({
              ...line,
              position,
              accountLabel: labels.get(line.accountId) ?? line.accountId,
            })),
          });
        },
      );
    } catch (error) {
      logger.error("Error reading journal template", parseError(error));
      return this.serverError(locale);
    }
  }

  private static serverError(locale: CountryLanguage): ResponseType<never> {
    return fail({
      message: scopedTranslation.scopedT(locale).t("errors.server"),
      errorType: ErrorResponseTypes.INTERNAL_ERROR,
    });
  }
}
