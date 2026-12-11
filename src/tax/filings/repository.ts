import "server-only";

import { and, count, desc, eq, inArray, isNull, or } from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  type ErrorResponseType,
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import { isAgentPlatform, type Platform } from "next-vibe/platforms/platforms";

import { companies } from "@/companies/db";
import { CompanyMemberRole } from "@/companies/enum";
import { CompanyAuthRepository } from "@/companies/repository";

import { normalizeIdentifier } from "../compliance/identifiers";
import { getCountryProfile } from "../compliance/profiles";
import { CompanyTaxRegime } from "../regime/enum";
import { getCompanyTaxRegime } from "../regime/policy";
import { VatXmlValidation } from "../vat-return/enum";
import { parseVatPeriod } from "../vat-return/period";
import { VatReturnRepository } from "../vat-return/repository";
import { prepareVatXmlExport } from "../vat-return/xml-validation";
import { manualFilingAdapter, sandboxFilingAdapter } from "./adapters";
import { filingHistoryColumns, statutoryFilings } from "./db";
import type {
  FilingActionInput,
  FilingActionOutput,
  FilingDraftInput,
  FilingDraftOutput,
  FilingsReadInput,
  FilingsReadOutput,
} from "./definition";
import {
  FilingAction,
  FilingKind,
  FilingRelation,
  FilingSource,
  FilingStatus,
} from "./enum";
import {
  readControlStatementIdentity,
  readFilingOriginal,
  readFilingXmlRoot,
} from "./files";
import { type FilingT,scopedTranslation } from "./i18n";
import { FILING_PAGE_SIZE } from "./limits";
import type {
  FilingOriginalInput,
  FilingOriginalOutput,
} from "./original/definition";
import { filingProfile } from "./profile";

export class FilingsRepository {
  static async list(
    data: FilingsReadInput,
    user: JwtPayloadType,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<FilingsReadOutput>> {
    const { t } = scopedTranslation.scopedT(locale);
    if (user.isPublic) {
      return this.forbidden(t);
    }
    const auth = await CompanyAuthRepository.requireMember(
      user.id,
      data.companyId,
      null,
      logger,
      locale,
    );
    if (!auth.success) {
      return auth;
    }
    try {
      const period = data.period ? parseVatPeriod(data.period) : null;
      if (data.period && !period) {
        return fail({
          message: t("errors.period"),
          errorType: ErrorResponseTypes.VALIDATION_ERROR,
        });
      }
      const scope = and(
        eq(statutoryFilings.companyId, data.companyId),
        period
          ? or(
              eq(statutoryFilings.period, data.period ?? ""),
              and(
                eq(
                  statutoryFilings.periodFrom,
                  period.start.toISOString().slice(0, 10),
                ),
                eq(
                  statutoryFilings.periodTo,
                  new Date(period.end.getTime() - 86_400_000)
                    .toISOString()
                    .slice(0, 10),
                ),
              ),
            )
          : undefined,
      );
      const [[company], [total], rows] = await Promise.all([
        db
          .select({ country: companies.country })
          .from(companies)
          .where(eq(companies.id, data.companyId))
          .limit(1),
        db.select({ value: count() }).from(statutoryFilings).where(scope),
        db
          .select(filingHistoryColumns)
          .from(statutoryFilings)
          .where(scope)
          .orderBy(desc(statutoryFilings.createdAt), desc(statutoryFilings.id))
          .limit(FILING_PAGE_SIZE)
          .offset((data.page - 1) * FILING_PAGE_SIZE),
      ]);
      if (!company) {
        return this.missing(t);
      }
      const successors =
        rows.length > 0
          ? await db
              .select({
                id: statutoryFilings.id,
                previousId: statutoryFilings.previousId,
              })
              .from(statutoryFilings)
              .where(
                and(
                  eq(statutoryFilings.companyId, data.companyId),
                  inArray(
                    statutoryFilings.previousId,
                    rows.map((row) => row.id),
                  ),
                ),
              )
          : [];
      const successorById = new Map(
        successors.map((row) => [row.previousId, row.id]),
      );
      return success({
        selectedCompanyId: data.companyId,
        selectedPeriod: data.period ?? null,
        supportsControl:
          getCountryProfile(company.country).vatFilingXmlVersions.length > 0,
        canOperate:
          auth.data.role === CompanyMemberRole.OWNER ||
          auth.data.role === CompanyMemberRole.ADMIN ||
          auth.data.role === CompanyMemberRole.ACCOUNTANT,
        pageApplied: data.page,
        pageSize: FILING_PAGE_SIZE,
        total: total?.value ?? 0,
        filings: rows.map((row) => ({
          ...row,
          createdAt: row.createdAt.toISOString(),
          downloadedAt: row.downloadedAt?.toISOString() ?? null,
          resolvedAt: row.resolvedAt?.toISOString() ?? null,
          successorId: successorById.get(row.id) ?? null,
        })),
      });
    } catch (error) {
      return this.failed(logger, t, error);
    }
  }

  static async draft(
    data: FilingDraftInput,
    user: JwtPayloadType,
    platform: Platform,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<FilingDraftOutput>> {
    const { t } = scopedTranslation.scopedT(locale);
    if (user.isPublic || isAgentPlatform(platform)) {
      return this.forbidden(t);
    }
    const userId = user.id;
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
    const control = data.kind === FilingKind.CONTROL;
    const statements = data.kind === FilingKind.STATEMENTS;
    const period = data.period ? parseVatPeriod(data.period) : null;
    const from = statements
      ? data.periodFrom
      : period?.start.toISOString().slice(0, 10);
    const to = statements
      ? data.periodTo
      : period &&
        new Date(period.end.getTime() - 86_400_000).toISOString().slice(0, 10);
    if (
      !from ||
      !to ||
      from > to ||
      (statements ? data.period : data.periodFrom || data.periodTo) ||
      (control && period?.annual)
    ) {
      return fail({
        message: t("errors.period"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }
    if (Boolean(data.previousId) !== Boolean(data.relation)) {
      return fail({
        message: t("errors.previous"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }
    const supplied = data.artifact
      ? readFilingOriginal(data.artifact, `filing-${to}`)
      : null;
    if (
      (data.artifact && !supplied) ||
      (!control && (!supplied || !data.formCode)) ||
      (control && data.formCode)
    ) {
      return fail({
        message: t("errors.artifact"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }
    if (
      !control &&
      supplied?.mimeType === "application/xml" &&
      data.formCode?.toUpperCase().startsWith("KVDPH")
    ) {
      return fail({
        message: t("errors.control"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }
    try {
      // Preparing the report can make separate DB queries, so it runs before the
      // locked write. Authorization, profile, period and XML identity are rechecked inside it.
      const prepared =
        control && !supplied && data.period
          ? await VatReturnRepository.prepare(
              { companyId: data.companyId, period: data.period },
              userId,
              logger,
              locale,
            )
          : null;
      return await CompanyAuthRepository.withMemberMutation<FilingDraftOutput>(
        userId,
        data.companyId,
        CompanyMemberRole.ACCOUNTANT,
        logger,
        locale,
        async (tx) => {
          const [company] = await tx
            .select({
              country: companies.country,
              vatNumber: companies.vatNumber,
            })
            .from(companies)
            .where(eq(companies.id, data.companyId))
            .limit(1);
          if (!company) {
            return this.missing(t);
          }
          const profile = getCountryProfile(company.country);
          const country =
            company.country?.trim().toUpperCase() || profile.country;
          const official = filingProfile(profile, data.kind, from, to);
          const formCode = control
            ? official.version?.id
            : data.formCode?.toUpperCase();
          if (!formCode) {
            return fail({
              message: t("errors.control"),
              errorType: ErrorResponseTypes.VALIDATION_ERROR,
            });
          }
          const [existing] = await tx
            .select(filingHistoryColumns)
            .from(statutoryFilings)
            .where(
              and(
                eq(statutoryFilings.companyId, data.companyId),
                data.previousId
                  ? eq(statutoryFilings.previousId, data.previousId)
                  : and(
                      isNull(statutoryFilings.previousId),
                      eq(statutoryFilings.country, country),
                      eq(statutoryFilings.kind, data.kind),
                      eq(statutoryFilings.mode, data.mode),
                      eq(statutoryFilings.formCode, formCode),
                      eq(statutoryFilings.periodFrom, from),
                      eq(statutoryFilings.periodTo, to),
                    ),
              ),
            )
            .limit(1);
          const source = supplied ? FilingSource.OPERATOR : FilingSource.REPORT;
          if (existing) {
            return existing.country === country &&
              existing.kind === data.kind &&
              existing.mode === data.mode &&
              existing.periodFrom === from &&
              existing.periodTo === to &&
              existing.formCode === formCode &&
              existing.relation === (data.relation ?? null) &&
              existing.source === source &&
              (!supplied || existing.artifactSha256 === supplied.sha256)
              ? success({ filingId: existing.id, state: existing.status })
              : this.conflict(t);
          }
          let authorityVariant = "R";
          let previousArtifactSha256: string | null = null;
          if (data.previousId) {
            const [previous] = await tx
              .select(filingHistoryColumns)
              .from(statutoryFilings)
              .where(
                and(
                  eq(statutoryFilings.companyId, data.companyId),
                  eq(statutoryFilings.id, data.previousId),
                ),
              )
              .limit(1);
            if (
              !previous ||
              previous.country !== country ||
              previous.kind !== data.kind ||
              previous.mode !== data.mode ||
              previous.periodFrom !== from ||
              previous.periodTo !== to ||
              previous.formCode !== formCode ||
              (data.relation === FilingRelation.CORRECTION &&
                previous.status !== FilingStatus.CONFIRMED)
            ) {
              return fail({
                message: t("errors.previous"),
                errorType: ErrorResponseTypes.CONFLICT,
              });
            }
            authorityVariant =
              data.relation === FilingRelation.CORRECTION
                ? "D"
                : previous.status === FilingStatus.CONFIRMED
                  ? "O"
                  : (previous.formVariant ?? "R");
            previousArtifactSha256 = previous.artifactSha256;
          }
          const generated =
            prepared?.success &&
            prepared.data.xmlValidation === VatXmlValidation.VALID &&
            prepared.data.xmlSchemaVersion === formCode &&
            prepared.data.returnCompanyId === data.companyId &&
            prepared.data.periodFrom === from &&
            prepared.data.periodTo === to
              ? readFilingOriginal(
                  Buffer.from(prepared.data.kvXml, "utf8").toString("base64"),
                  `KVDPH_${data.period}`,
                )
              : null;
          const original = supplied ?? generated;
          if (!original) {
            return fail({
              message: t("errors.control"),
              errorType: ErrorResponseTypes.VALIDATION_ERROR,
            });
          }
          if (original.sha256 === previousArtifactSha256) {
            return this.conflict(t);
          }
          if (!control && original.mimeType === "application/xml") {
            const root = await readFilingXmlRoot(original);
            if (!root || root.toUpperCase().startsWith("KVDPH")) {
              return fail({
                message: t("errors.artifact"),
                errorType: ErrorResponseTypes.VALIDATION_ERROR,
              });
            }
          }
          if (control) {
            const regime = await getCompanyTaxRegime(
              tx,
              data.companyId,
              new Date(to),
            );
            const xml = Buffer.from(original.contents, "base64").toString(
              "utf8",
            );
            const validated =
              supplied && original.mimeType === "application/xml"
                ? await prepareVatXmlExport(profile, from, to, () => ({
                    xml,
                    fileName: original.filename,
                  }))
                : null;
            const vatId = normalizeIdentifier(company.vatNumber);
            const expected = [
              vatId,
              authorityVariant,
              period?.kv.year,
              period?.kv.month,
              period?.kv.quarter,
            ].join("|");
            if (
              regime.code !== CompanyTaxRegime.STANDARD ||
              !vatId ||
              (supplied &&
                validated?.xmlValidation !== VatXmlValidation.VALID) ||
              (await readControlStatementIdentity(xml)) !== expected
            ) {
              return fail({
                message: t("errors.control"),
                errorType: ErrorResponseTypes.VALIDATION_ERROR,
              });
            }
          }
          const [inserted] = await tx
            .insert(statutoryFilings)
            .values({
              companyId: data.companyId,
              country,
              kind: data.kind,
              mode: data.mode,
              status: FilingStatus.DRAFT,
              source,
              period: statements ? null : data.period,
              periodFrom: from,
              periodTo: to,
              formCode,
              formVariant: control ? authorityVariant : null,
              formValidFrom: official.version?.validFrom,
              formValidTo: official.version?.validTo,
              formUrl: official.formUrl,
              portalName: official.portal?.name,
              portalUrl: official.portal?.url,
              portalGuide: official.portalGuide,
              previousId: data.previousId,
              relation: data.relation,
              artifactName: original.filename,
              artifactMime: original.mimeType,
              artifactSha256: original.sha256,
              artifactContents: original.contents,
              createdBy: userId,
              createdPlatform: platform,
            })
            .returning({ id: statutoryFilings.id });
          return inserted
            ? success({ filingId: inserted.id, state: FilingStatus.DRAFT })
            : this.missing(t);
        },
      );
    } catch (error) {
      return this.failed(logger, t, error);
    }
  }

  static async act(
    data: FilingActionInput,
    user: JwtPayloadType,
    platform: Platform,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<FilingActionOutput>> {
    const { t } = scopedTranslation.scopedT(locale);
    if (user.isPublic || isAgentPlatform(platform)) {
      return this.forbidden(t);
    }
    const userId = user.id;
    try {
      return await CompanyAuthRepository.withMemberMutation<FilingActionOutput>(
        userId,
        data.companyId,
        CompanyMemberRole.ACCOUNTANT,
        logger,
        locale,
        async (tx) => {
          const scope = and(
            eq(statutoryFilings.companyId, data.companyId),
            eq(statutoryFilings.id, data.filingId),
          );
          const [filing] = await tx
            .select(filingHistoryColumns)
            .from(statutoryFilings)
            .where(scope)
            .limit(1);
          if (!filing) {
            return this.missing(t);
          }
          if (
            data.artifactSha256 &&
            data.artifactSha256 !== filing.artifactSha256
          ) {
            return this.conflict(t);
          }
          const [successor] = await tx
            .select({ id: statutoryFilings.id })
            .from(statutoryFilings)
            .where(
              and(
                eq(statutoryFilings.companyId, data.companyId),
                eq(statutoryFilings.previousId, filing.id),
              ),
            )
            .limit(1);
          const now = new Date();
          if (data.action === FilingAction.SIMULATE) {
            if (
              filing.mode !== sandboxFilingAdapter.mode ||
              (filing.status !== FilingStatus.DRAFT &&
                filing.status !== FilingStatus.SIMULATED)
            ) {
              return this.conflict(t);
            }
            if (filing.status === FilingStatus.SIMULATED) {
              return success({
                state: filing.status,
                sandboxReference: filing.sandboxReference,
              });
            }
            if (successor) {
              return this.conflict(t);
            }
            const [original] = await tx
              .select({ contents: statutoryFilings.artifactContents })
              .from(statutoryFilings)
              .where(scope)
              .limit(1);
            if (
              !original ||
              readFilingOriginal(original.contents, "filing")?.sha256 !==
                filing.artifactSha256
            ) {
              return this.missing(t);
            }
            const { reference } = sandboxFilingAdapter.simulate({
              companyId: data.companyId,
              filingId: filing.id,
              artifactSha256: filing.artifactSha256,
            });
            await tx
              .update(statutoryFilings)
              .set({
                status: FilingStatus.SIMULATED,
                sandboxReference: reference,
                resolvedAt: now,
                resolvedBy: userId,
                resolvedPlatform: platform,
              })
              .where(scope);
            return success({
              state: FilingStatus.SIMULATED,
              sandboxReference: reference,
            });
          }
          if (filing.mode !== manualFilingAdapter.mode) {
            return this.conflict(t);
          }
          if (data.action === FilingAction.EXPORT) {
            if (filing.status === FilingStatus.DRAFT && successor) {
              return this.conflict(t);
            }
            const [original] = await tx
              .select({
                contents: statutoryFilings.artifactContents,
                mimeType: statutoryFilings.artifactMime,
                filename: statutoryFilings.artifactName,
              })
              .from(statutoryFilings)
              .where(scope)
              .limit(1);
            if (
              !original ||
              readFilingOriginal(original.contents, "filing")?.sha256 !==
                filing.artifactSha256
            ) {
              return this.missing(t);
            }
            if (filing.status === FilingStatus.DRAFT) {
              await tx
                .update(statutoryFilings)
                .set({
                  status: FilingStatus.DOWNLOADED,
                  downloadedAt: now,
                  downloadedBy: userId,
                  downloadedPlatform: platform,
                })
                .where(scope);
            }
            return success({
              state:
                filing.status === FilingStatus.DRAFT
                  ? FilingStatus.DOWNLOADED
                  : filing.status,
              sandboxReference: null,
              original: {
                ...manualFilingAdapter.exportOriginal(original),
                sha256: filing.artifactSha256,
              },
            });
          }
          const receipt = data.receipt
            ? readFilingOriginal(data.receipt, `authority-receipt-${filing.id}`)
            : null;
          const referenceKey = data.receiptReference
            ?.normalize("NFKC")
            .trim()
            .toLowerCase();
          if (
            !receipt ||
            !data.positiveReceipt ||
            !data.artifactSha256 ||
            !data.receiptIssuer ||
            !data.receiptReference ||
            !referenceKey ||
            referenceKey.startsWith("sandbox-") ||
            !data.submittedOn ||
            !data.acknowledgedOn ||
            data.submittedOn > data.acknowledgedOn ||
            data.acknowledgedOn >
              new Date(now.getTime() + 86_400_000).toISOString().slice(0, 10)
          ) {
            return fail({
              message: t("errors.receipt"),
              errorType: ErrorResponseTypes.VALIDATION_ERROR,
            });
          }
          if (
            receipt.mimeType === "application/xml" &&
            !(await readFilingXmlRoot(receipt))
          ) {
            return fail({
              message: t("errors.receipt"),
              errorType: ErrorResponseTypes.VALIDATION_ERROR,
            });
          }
          if (filing.status === FilingStatus.CONFIRMED) {
            return filing.receiptSha256 === receipt.sha256 &&
              filing.receiptIssuer === data.receiptIssuer &&
              filing.receiptReference === data.receiptReference &&
              filing.submittedOn === data.submittedOn &&
              filing.acknowledgedOn === data.acknowledgedOn
              ? success({
                  state: FilingStatus.CONFIRMED,
                  sandboxReference: null,
                })
              : this.conflict(t);
          }
          if (filing.status !== FilingStatus.DOWNLOADED || successor) {
            return this.conflict(t);
          }
          const [duplicate] = await tx
            .select({ id: statutoryFilings.id })
            .from(statutoryFilings)
            .where(
              and(
                eq(statutoryFilings.companyId, data.companyId),
                or(
                  eq(statutoryFilings.artifactSha256, receipt.sha256),
                  eq(statutoryFilings.receiptSha256, receipt.sha256),
                  and(
                    eq(statutoryFilings.country, filing.country),
                    eq(statutoryFilings.receiptReferenceKey, referenceKey),
                  ),
                ),
              ),
            )
            .limit(1);
          if (duplicate) {
            return this.conflict(t);
          }
          await tx
            .update(statutoryFilings)
            .set({
              status: FilingStatus.CONFIRMED,
              resolvedAt: now,
              resolvedBy: userId,
              resolvedPlatform: platform,
              receiptReference: data.receiptReference,
              receiptReferenceKey: referenceKey,
              receiptIssuer: data.receiptIssuer,
              submittedOn: data.submittedOn,
              acknowledgedOn: data.acknowledgedOn,
              receiptName: receipt.filename,
              receiptMime: receipt.mimeType,
              receiptSha256: receipt.sha256,
              receiptContents: receipt.contents,
            })
            .where(scope);
          return success({
            state: FilingStatus.CONFIRMED,
            sandboxReference: null,
          });
        },
      );
    } catch (error) {
      return this.failed(logger, t, error);
    }
  }

  static async original(
    data: FilingOriginalInput,
    user: JwtPayloadType,
    platform: Platform,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<FilingOriginalOutput>> {
    const { t } = scopedTranslation.scopedT(locale);
    if (user.isPublic || isAgentPlatform(platform)) {
      return this.forbidden(t);
    }
    try {
      return await CompanyAuthRepository.withMemberMutation(
        user.id,
        data.companyId,
        CompanyMemberRole.ACCOUNTANT,
        logger,
        locale,
        async (tx) => {
          const [receipt] = await tx
            .select({
              contents: statutoryFilings.receiptContents,
              mimeType: statutoryFilings.receiptMime,
              filename: statutoryFilings.receiptName,
              sha256: statutoryFilings.receiptSha256,
            })
            .from(statutoryFilings)
            .where(
              and(
                eq(statutoryFilings.companyId, data.companyId),
                eq(statutoryFilings.id, data.filingId),
                eq(statutoryFilings.status, FilingStatus.CONFIRMED),
              ),
            )
            .limit(1);
          if (
            !receipt?.contents ||
            !receipt.filename ||
            !receipt.mimeType ||
            !receipt.sha256 ||
            readFilingOriginal(receipt.contents, "receipt")?.sha256 !==
              receipt.sha256
          ) {
            return this.missing(t);
          }
          return success({
            filename: receipt.filename,
            mimeType: receipt.mimeType,
            sha256: receipt.sha256,
            contents: receipt.contents,
          });
        },
      );
    } catch (error) {
      return this.failed(logger, t, error);
    }
  }

  private static forbidden(t: FilingT): ErrorResponseType {
    return fail({
      message: t("errors.forbidden"),
      errorType: ErrorResponseTypes.FORBIDDEN,
    });
  }

  private static missing(t: FilingT): ErrorResponseType {
    return fail({
      message: t("errors.missing"),
      errorType: ErrorResponseTypes.NOT_FOUND,
    });
  }

  private static conflict(t: FilingT): ErrorResponseType {
    return fail({
      message: t("errors.conflict"),
      errorType: ErrorResponseTypes.CONFLICT,
    });
  }

  private static failed(
    logger: EndpointLogger,
    t: FilingT,
    error: Parameters<typeof parseError>[0],
  ): ErrorResponseType {
    const parsed = parseError(error);
    // DB error text can contain statement parameters, including file bytes.
    logger.error("Statutory filing operation failed", {
      errorName: parsed.name,
      causeName: parsed.cause instanceof Error ? parsed.cause.name : undefined,
    });
    return fail({
      message: t("errors.server"),
      errorType: ErrorResponseTypes.INTERNAL_ERROR,
    });
  }
}
