import "server-only";

import { and, eq } from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { permissionsRegistry } from "next-vibe/core/permissions/registry";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import { isAgentPlatform, Platform } from "next-vibe/platforms/platforms";

import { companies } from "@/companies/db";
import { CompanyMemberRole, CompanyType } from "@/companies/enum";
import { CompanyAuthRepository } from "@/companies/repository";
import { getCountryProfile } from "@/tax/compliance/profiles";

import { aggregateBook, bookedUnits } from "./aggregate";
import definition, {
  type ExportInput,
  type ExportOutput,
  type ScopeInput,
  type SizeChoice,
  type WorksheetOutput,
} from "./definition";
import { scopedTranslation } from "./i18n";
import {
  type BookLine,
  fiscalPeriods,
  type FiscalRange,
  fiscalRange,
  ledgerLimit,
  readStatementBook,
  type StatementBook,
} from "./ledger";
import type { BlockerCode } from "./model";
import { proveSlovakOpenings } from "./opening";
import {
  type FormCode,
  type StatementForm,
  statementForm,
  type StatementSize,
} from "./profile";
import { prepareWorksheet } from "./worksheet";
import {
  type FilingIdentity,
  sha256,
  statementXml,
  validateStatementXml,
} from "./xml";

const companyFields = {
  id: companies.id,
  type: companies.type,
  name: companies.name,
  country: companies.country,
  currency: companies.currency,
  fiscalYearStart: companies.fiscalYearStart,
  city: companies.city,
  postalCode: companies.postalCode,
  taxId: companies.taxId,
  registrationNumber: companies.registrationNumber,
};

type Company = Pick<typeof companies.$inferSelect, keyof typeof companyFields>;

type StatementFigures = Pick<
  WorksheetOutput,
  "accounts" | "rows" | "checks" | "ledgerTotals"
>;

interface StatementScope {
  country: string | null;
  currency: string | null;
  size: StatementSize | undefined;
  slovak: boolean;
  current: FiscalRange | null;
  previous: FiscalRange | null;
  form: StatementForm | null;
  mapped: FormCode | null;
  add: (code: BlockerCode, reference?: string) => void;
}

interface WorksheetEvidence extends StatementFigures {
  source: string;
  companyId: string;
  companyName: string;
  country: string | null;
  currency: string | null;
  current: FiscalRange | null;
  previous: FiscalRange | null;
  size: StatementSize | null;
  form: StatementForm | null;
  blockers: WorksheetOutput["blockers"];
  accountingPeriods: StatementBook["periods"];
  annualClosings: StatementBook["closings"];
  drafts: StatementBook["drafts"];
  ledgerUnitScale: number;
  journalLines: (BookLine & { bookedUnits: string | null })[];
}

interface StatementSnapshot {
  company: Company;
  scope: StatementScope;
  report: WorksheetOutput;
  evidence: WorksheetEvidence;
}

function sizeClass(choice: SizeChoice | undefined): StatementSize | undefined {
  switch (choice) {
    case "size.micro":
      return "micro";
    case "size.small":
      return "small";
    case "size.large":
      return "large";
    default:
      return undefined;
  }
}

function artifact(name: string, value: string): WorksheetOutput["worksheet"] {
  return { name, content: value, sha256: sha256(value) };
}

function identity(
  company: Company,
  input: ExportInput,
  close: string,
): FilingIdentity | null {
  const { nace, street, buildingNumber, registrationReference } = input;
  const taxId = company.taxId?.trim();
  const registrationNumber = company.registrationNumber?.trim();
  const city = company.city?.trim();
  const postalCode = company.postalCode?.trim().replaceAll(" ", "");
  const preparedOn = input.preparedOn?.toISOString().slice(0, 10);
  const approvedOn = input.approvedOn?.toISOString().slice(0, 10);
  const today = new Date().toISOString().slice(0, 10);
  if (
    !company.name.trim() ||
    !taxId ||
    !/^\d{10}$/u.test(taxId) ||
    !registrationNumber ||
    !/^\d{8}$/u.test(registrationNumber) ||
    !city ||
    !postalCode ||
    !/^\d{5}$/u.test(postalCode) ||
    !nace ||
    !street ||
    !buildingNumber ||
    !registrationReference ||
    !preparedOn ||
    preparedOn < close ||
    preparedOn > today ||
    (approvedOn && (approvedOn < preparedOn || approvedOn > today))
  ) {
    return null;
  }
  return {
    name: company.name.trim(),
    taxId,
    registrationNumber,
    city,
    postalCode,
    street,
    buildingNumber,
    registrationReference,
    nace,
    preparedOn,
    approvedOn: approvedOn ?? "",
  };
}

function statementScope(
  company: Company,
  input: ScopeInput,
  blockers: WorksheetOutput["blockers"],
): StatementScope {
  const country = company.country?.trim().toUpperCase() || null;
  const configuredCurrency = company.currency?.trim().toUpperCase() ?? "";
  const currency = /^[A-Z]{3}$/u.test(configuredCurrency)
    ? configuredCurrency
    : null;
  const start = company.fiscalYearStart;
  const size = sizeClass(input.size);
  const profile = getCountryProfile(country);
  const slovak = profile.country === "SK";
  const corporate =
    company.type === CompanyType.B2B || company.type === CompanyType.B2C;
  const add = (code: BlockerCode, reference = ""): void => {
    if (
      !blockers.some(
        (item) => item.code === code && item.reference === reference,
      )
    ) {
      blockers.push({ code, reference });
    }
  };
  if (!slovak) {
    add("country", country ?? "");
  } else if (!corporate) {
    add("entity");
  } else if (!size) {
    add("classification");
  }
  if (!currency || (slovak && currency !== "EUR")) {
    add("currency", currency ?? "");
  }
  const validFiscalStart =
    start !== null && Number.isInteger(start) && start >= 1 && start <= 12;
  if (!validFiscalStart) {
    add("fiscal");
  }
  const current = validFiscalStart ? fiscalRange(input.year, start) : null;
  const previous = validFiscalStart ? fiscalRange(input.year - 1, start) : null;
  const form =
    current && corporate ? statementForm(country, size, current.through) : null;
  const mapped =
    form &&
    current &&
    previous &&
    current.through >= form.mappedFrom &&
    current.through <= form.mappedThrough &&
    previous.from >= "2024-01-01"
      ? form.code
      : null;
  if (current && current.through >= new Date().toISOString().slice(0, 10)) {
    add("fiscal", current.through);
  }
  if (slovak && corporate && size && !mapped) {
    add("effective", current?.through ?? "");
  }
  return {
    country,
    currency,
    size,
    slovak,
    current,
    previous,
    form,
    mapped,
    add,
  };
}

export class StatementsRepository {
  private static async snapshot(
    input: ScopeInput,
    actorId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<StatementSnapshot>> {
    const { t } = scopedTranslation.scopedT(locale);
    return await db.transaction<ResponseType<StatementSnapshot>>(
      async (tx) => {
        const membership = await CompanyAuthRepository.requireMember(
          actorId,
          input.companyId,
          CompanyMemberRole.ACCOUNTANT,
          logger,
          locale,
          tx,
        );
        if (!membership.success) {
          return membership;
        }
        const [company] = await tx
          .select(companyFields)
          .from(companies)
          .where(
            and(
              eq(companies.id, input.companyId),
              eq(companies.isActive, true),
            ),
          )
          .limit(1);
        if (!company) {
          return fail({
            message: t("errors.missing"),
            errorType: ErrorResponseTypes.NOT_FOUND,
          });
        }

        const blockers: WorksheetOutput["blockers"] = [];
        const scope = statementScope(company, input, blockers);
        const {
          country,
          currency,
          current,
          previous,
          form,
          mapped,
          slovak,
          add,
        } = scope;
        const book =
          current && previous
            ? await readStatementBook(tx, company.id, current, previous, slovak)
            : null;
        let worksheetFigures: StatementFigures = {
          accounts: [],
          rows: [],
          checks: [],
          ledgerTotals: [],
        };
        if (current && previous && book) {
          if (
            book.entries.length > ledgerLimit ||
            book.drafts.length > ledgerLimit
          ) {
            add("limit", String(ledgerLimit));
          } else {
            const thisPeriods = fiscalPeriods(current, book.periods);
            const lastPeriods = fiscalPeriods(previous, book.periods);
            if (!thisPeriods.complete) {
              add("periods", current.through);
            }
            if (!lastPeriods.complete) {
              add("comparative", previous.through);
            }
            const proof = slovak
              ? proveSlovakOpenings(book, currency, add)
              : { complete: true, openingIds: new Set<string>() };
            const now = aggregateBook(
              book,
              current,
              thisPeriods,
              "currentWindow",
              proof,
              currency,
              slovak,
              add,
            );
            const before = aggregateBook(
              book,
              previous,
              lastPeriods,
              "previousWindow",
              proof,
              currency,
              slovak,
              add,
            );
            worksheetFigures = prepareWorksheet(
              { range: current, book: now },
              { range: previous, book: before },
              mapped,
              slovak,
              add,
            );
          }
        }
        const preparedAt = new Date().toISOString();
        const evidence: WorksheetEvidence = {
          source: "posted-ledger",
          companyId: company.id,
          companyName: company.name,
          country,
          currency,
          current,
          previous,
          size: scope.size ?? null,
          form,
          blockers,
          ...worksheetFigures,
          accountingPeriods: book?.periods ?? [],
          annualClosings: book?.closings ?? [],
          drafts: book && book.drafts.length <= ledgerLimit ? book.drafts : [],
          ledgerUnitScale: 10000,
          journalLines:
            book && book.entries.length <= ledgerLimit
              ? book.entries.map((line) => ({
                  ...line,
                  bookedUnits: bookedUnits(line, currency)?.toString() ?? null,
                }))
              : [],
        };
        const token =
          blockers.length === 0 && form
            ? sha256(JSON.stringify([company, actorId, evidence]))
            : null;
        const report: WorksheetOutput = {
          reportCompany: company.id,
          companyName: company.name,
          reportYear: input.year,
          reportSize: input.size ?? null,
          country,
          currency,
          current,
          previous,
          form,
          ...worksheetFigures,
          blockers,
          reviewToken: token,
          preparedAt,
          worksheet: artifact(
            `statements-${company.id}-${input.year}.worksheet.json`,
            JSON.stringify(
              { ...evidence, preparedAt, preparedBy: actorId },
              null,
              2,
            ),
          ),
        };
        return success({ company, scope, evidence, report });
      },
      { isolationLevel: "repeatable read", accessMode: "read only" },
    );
  }

  static async prepare(
    input: ScopeInput,
    user: JwtPayloadType,
    platform: Platform,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<WorksheetOutput>> {
    const { t } = scopedTranslation.scopedT(locale);
    if (
      user.isPublic ||
      !permissionsRegistry.validateEndpointAccess(
        definition.GET,
        user,
        platform,
      ).allowed
    ) {
      return fail({
        message: t("errors.forbidden"),
        errorType: ErrorResponseTypes.FORBIDDEN,
      });
    }
    try {
      const snapshot = await this.snapshot(input, user.id, logger, locale);
      return snapshot.success ? success(snapshot.data.report) : snapshot;
    } catch (error) {
      logger.error(
        "Could not read the statutory statement ledger",
        parseError(error),
      );
      return fail({
        message: t("errors.server"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  static async export(
    input: ExportInput,
    user: JwtPayloadType,
    platform: Platform,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<ExportOutput>> {
    const { t } = scopedTranslation.scopedT(locale);
    if (
      user.isPublic ||
      isAgentPlatform(platform) ||
      platform === Platform.REMOTE_SKILL ||
      !permissionsRegistry.validateEndpointAccess(
        definition.POST,
        user,
        platform,
      ).allowed
    ) {
      return fail({
        message: t("errors.forbidden"),
        errorType: ErrorResponseTypes.FORBIDDEN,
      });
    }
    try {
      const snapshot = await this.snapshot(input, user.id, logger, locale);
      if (!snapshot.success) {
        return snapshot;
      }
      const { company, scope, report, evidence } = snapshot.data;
      const { current, previous, form, size } = scope;
      const output: ExportOutput = {
        reportCompany: company.id,
        current,
        form,
        blockers: [...report.blockers],
        xml: null,
        worksheet: null,
      };
      if (
        !current ||
        !previous ||
        !form ||
        !size ||
        output.blockers.length > 0
      ) {
        return success(output);
      }
      if (report.reviewToken !== input.token) {
        output.blockers.push({ code: "changed", reference: "" });
      }
      if (!input.reviewed || !input.review) {
        output.blockers.push({ code: "review", reference: "" });
      }
      if (!input.notes) {
        output.blockers.push({ code: "notes", reference: "" });
      }
      // MF/23377/2014-74, Annex 1 Arts IX–X: the large-entity notes include
      // changes in equity and cash flows. These schedules are prepared separately.
      if (size === "large" && !input.largeSchedules) {
        output.blockers.push({ code: "largeSchedules", reference: "" });
      }
      const header = identity(company, input, current.through);
      if (!header) {
        output.blockers.push({ code: "identity", reference: "" });
      }
      if (output.blockers.length > 0 || !header) {
        return success(output);
      }

      const xml = statementXml(
        form,
        size,
        current,
        previous,
        header,
        report.rows,
      );
      if (!(await validateStatementXml(xml, form))) {
        logger.warn("Statutory statement XML validation failed", {
          form: form.code,
          through: current.through,
        });
        output.blockers.push({ code: "validator", reference: form.code });
        return success(output);
      }
      output.xml = artifact(`${form.code}_${current.through}.xml`, xml);
      output.worksheet = artifact(
        report.worksheet.name,
        JSON.stringify(
          {
            ...evidence,
            reviewedAt: report.preparedAt,
            reviewedBy: user.id,
            evidence: {
              accountingReview: input.review,
              statutoryNotes: input.notes,
              largeEntitySchedules:
                size === "large" ? input.largeSchedules : undefined,
            },
            xml: { fileName: output.xml.name, sha256: output.xml.sha256 },
            statementPreparedOn: header.preparedOn,
            statementApprovedOn: header.approvedOn || null,
          },
          null,
          2,
        ),
      );
      logger.info("Prepared XSD-validated statutory statement XML", {
        companyId: company.id,
        preparedBy: user.id,
        preparedAt: report.preparedAt,
        form: form.code,
        formUrl: form.formUrl,
        schemaSha256: form.schemaSha256,
        through: current.through,
        artifactSha256: output.xml.sha256,
      });
      return success(output);
    } catch (error) {
      logger.error(
        "Could not export the statutory statements",
        parseError(error),
      );
      return fail({
        message: t("errors.server"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
