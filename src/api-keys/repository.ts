/**
 * API Keys Repository - create / list / revoke the caller's own keys.
 * Every query is scoped by userId: one user can never see or revoke another's key.
 */

import "server-only";

import { and, count, desc, eq, isNull, sql } from "drizzle-orm";
import type { UiActionEvaluation } from "next-vibe/core/definition/ui-action-result";
import { coreClientEnv } from "next-vibe/core/env-client";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import {
  actionEvaluation,
  actionQuoteUuid,
  actionScope,
  matchesActionQuote,
} from "next-vibe/unified-ui/templates/action/quote";
import type { ActionReviewRequest } from "next-vibe/unified-ui/templates/action/quote-schema";
import type { z } from "zod";

import type {
  ApiKeyDeleteResponseOutput,
  ApiKeyPatchResponseOutput,
} from "./[id]/definition";
import { buildApiUnlockUrl, getApiAccessPrices } from "./access";
import {
  apiKeyCreateReviewSchema,
  type apiKeyEvaluateInputSchema,
  apiKeyRevokeAction,
  keyRecords,
} from "./action";
import {
  API_KEY_MAX_ACTIVE,
  API_KEY_PROVIDER_POLICIES_VERSION,
} from "./constants";
import { userApiKeys } from "./db";
import type {
  ApiKeysGetResponseOutput,
  ApiKeysPostResponseOutput,
} from "./definition";
import { apiKeysEnv } from "./env";
import type { ApiKeysT } from "./i18n";
import { effectiveBurstLimit, generateApiKey, resetRateLimit } from "./keys";
import { isPaidUser } from "./paid";
import type { ApiKeyEvaluationOutput } from "./review/definition";
import {
  bindKeyCreation,
  bindKeyRevocation,
  keyActionReceipt,
} from "./review/quote";
import { spendPeriodResetsAt, spentThisPeriod } from "./spend";
import { getApiUnlockStatus } from "./unlock/status";

/** Public base URL of the OpenAI-compatible API, derived from the request. */
export function buildApiBaseUrl(
  request: Request | undefined,
  locale: CountryLanguage,
): string {
  return `${buildPublicOrigin(request)}/api/${locale}/v1`;
}

/** Public origin the caller reached us on (proxy-aware), app URL without one. */
export function buildPublicOrigin(request: Request | undefined): string {
  const forwardedHost = request?.headers.get("x-forwarded-host");
  const forwardedProto = request?.headers.get("x-forwarded-proto") ?? "https";
  return forwardedHost
    ? `${forwardedProto}://${forwardedHost}`
    : request
      ? new URL(request.url).origin
      : // CLI / MCP / in-process calls have no request: use the public app URL
        // so printed snippets stay copy-pasteable.
        coreClientEnv.NEXT_PUBLIC_APP_URL.replace(/\/+$/, "");
}

export class ApiKeysRepository {
  static async list(
    user: JwtPrivatePayloadType,
    locale: CountryLanguage,
    logger: EndpointLogger,
    request: Request | undefined,
    t: ApiKeysT,
  ): Promise<ResponseType<ApiKeysGetResponseOutput>> {
    try {
      const rows = await db
        .select({
          id: userApiKeys.id,
          name: userApiKeys.name,
          keyPrefix: userApiKeys.keyPrefix,
          lastUsedAt: userApiKeys.lastUsedAt,
          createdAt: userApiKeys.createdAt,
          revokedAt: userApiKeys.revokedAt,
          rateLimitPerMinute: userApiKeys.rateLimitPerMinute,
          monthlySpendLimit: userApiKeys.monthlySpendLimit,
          spendPeriod: userApiKeys.spendPeriod,
          spendInPeriod: userApiKeys.spendInPeriod,
          spentTotal: userApiKeys.spentTotal,
        })
        .from(userApiKeys)
        .where(
          and(eq(userApiKeys.userId, user.id), isNull(userApiKeys.revokedAt)),
        )
        .orderBy(desc(userApiKeys.createdAt));
      const now = new Date();
      return success({
        baseUrl: buildApiBaseUrl(request, locale),
        isPaid: await isPaidUser(user.id),
        spendResetsAt: spendPeriodResetsAt(now),
        apiUnlock: await getApiUnlockStatus(user, now),
        keys: rows.map(({ spendPeriod, spendInPeriod, ...row }) => ({
          ...row,
          rateLimitPerMinute: effectiveBurstLimit(row.rateLimitPerMinute),
          spentThisMonth: spentThisPeriod({ spendPeriod, spendInPeriod }, now),
        })),
      });
    } catch (error) {
      logger.error("Failed to list API keys", parseError(error));
      return fail({
        message: t("errors.server.detail", {
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  static async evaluate(
    user: JwtPrivatePayloadType,
    data: z.infer<typeof apiKeyEvaluateInputSchema>,
    logger: EndpointLogger,
    t: ApiKeysT,
  ): Promise<ResponseType<ApiKeyEvaluationOutput>> {
    try {
      if (data.kind === "revoke") {
        const [row] = await db
          .select({
            id: userApiKeys.id,
            name: userApiKeys.name,
            keyPrefix: userApiKeys.keyPrefix,
            revokedAt: userApiKeys.revokedAt,
          })
          .from(userApiKeys)
          .where(
            and(eq(userApiKeys.userId, user.id), eq(userApiKeys.id, data.id)),
          );
        if (!row) {
          return success({
            evaluation: actionEvaluation(
              {
                action: apiKeyRevokeAction,
                selection: {
                  scope: actionScope(user.id),
                  requestRevision: data.requestRevision,
                  records: keyRecords(data.id),
                },
              },
              { status: "ineligible", reason: "keyUnavailable" },
            ),
          });
        }
        const { revokedAt, ...key } = row;
        const review = bindKeyRevocation(user.id, data.requestRevision, key);
        const { binding, quoteId } = review;
        const matches = matchesActionQuote(data, quoteId);
        const outcome: UiActionEvaluation["outcome"] =
          (data.quoteId && !matches) || (revokedAt && !matches)
            ? { status: "ineligible", reason: "keyUnavailable" }
            : revokedAt
              ? {
                  status: "consumed",
                  result: keyActionReceipt(
                    review,
                    key.id,
                    "updated",
                    "already-committed",
                  ),
                }
              : { status: "eligible", quoteId, effects: [] };
        return success({ key, evaluation: actionEvaluation(binding, outcome) });
      }

      const review = bindKeyCreation(
        user.id,
        data.requestRevision,
        data.name,
        data.monthlySpendLimit ?? null,
      );
      const { binding, quoteId, effects } = review;
      if (data.quoteId && !matchesActionQuote(data, quoteId)) {
        return success({
          evaluation: actionEvaluation(binding, {
            status: "ineligible",
            reason: "invalidSelection",
          }),
        });
      }
      const paid = await isPaidUser(user.id);
      const outcome = await db.transaction(
        async (tx): Promise<UiActionEvaluation["outcome"]> => {
          await tx.execute(
            sql`SELECT pg_advisory_xact_lock(hashtext(${`api-key-create:${user.id}`}))`,
          );
          const id = actionQuoteUuid(quoteId);
          const [prior] = await tx
            .select({ id: userApiKeys.id })
            .from(userApiKeys)
            .where(
              and(eq(userApiKeys.id, id), eq(userApiKeys.userId, user.id)),
            );
          if (prior) {
            return data.quoteId
              ? {
                  status: "consumed",
                  result: keyActionReceipt(
                    review,
                    prior.id,
                    "created",
                    "already-committed",
                    effects,
                  ),
                }
              : { status: "ineligible", reason: "invalidSelection" };
          }
          if (!paid) {
            return { status: "ineligible", reason: "keyIneligible" };
          }
          const [active] = await tx
            .select({ n: count() })
            .from(userApiKeys)
            .where(
              and(
                eq(userApiKeys.userId, user.id),
                isNull(userApiKeys.revokedAt),
              ),
            );
          return (active?.n ?? 0) >= API_KEY_MAX_ACTIVE
            ? { status: "ineligible", reason: "keyActiveLimit" }
            : { status: "eligible", quoteId, effects };
        },
      );
      return success({ evaluation: actionEvaluation(binding, outcome) });
    } catch (error) {
      logger.error("Failed to evaluate API key action", parseError(error));
      return fail({
        message: t("errors.server.detail", { error: "review" }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /** Creates a key. Only the transaction that creates its row returns plaintext. */
  static async create(
    user: JwtPrivatePayloadType,
    name: string,
    monthlySpendLimit: number | null,
    acceptProviderPolicies: boolean,
    locale: CountryLanguage,
    logger: EndpointLogger,
    request: Request | undefined,
    t: ApiKeysT,
    confirmation?: Required<ActionReviewRequest>,
  ): Promise<ResponseType<ApiKeysPostResponseOutput>> {
    // The schema already refuses false; this guards every other caller.
    if (!acceptProviderPolicies) {
      return fail({
        message: t("create.form.acceptProviderPoliciesRequired"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }
    try {
      const review = confirmation
        ? bindKeyCreation(
            user.id,
            confirmation.requestRevision,
            name,
            monthlySpendLimit,
          )
        : undefined;
      if (
        confirmation &&
        review &&
        (!matchesActionQuote(confirmation, review.quoteId) ||
          !apiKeyCreateReviewSchema.safeParse({
            ...confirmation,
            kind: "create",
            name,
            monthlySpendLimit: monthlySpendLimit ?? undefined,
          }).success)
      ) {
        return fail({
          message: t("errors.conflict.title"),
          errorType: ErrorResponseTypes.CONFLICT,
        });
      }

      const paid = await isPaidUser(user.id);
      return await db.transaction(
        async (tx): Promise<ResponseType<ApiKeysPostResponseOutput>> => {
          await tx.execute(
            sql`SELECT pg_advisory_xact_lock(hashtext(${`api-key-create:${user.id}`}))`,
          );
          const id = review ? actionQuoteUuid(review.quoteId) : undefined;
          if (id && review) {
            const [prior] = await tx
              .select({ id: userApiKeys.id, keyPrefix: userApiKeys.keyPrefix })
              .from(userApiKeys)
              .where(
                and(eq(userApiKeys.id, id), eq(userApiKeys.userId, user.id)),
              );
            if (prior) {
              return success(
                {
                  ...prior,
                  key: "",
                  actionResult: keyActionReceipt(
                    review,
                    prior.id,
                    "created",
                    "already-committed",
                    review.effects,
                  ),
                },
                { headers: { "Cache-Control": "no-store" } },
              );
            }
          }
          if (!paid) {
            return fail({
              message: t("create.errors.paidRequired", {
                subPrice: getApiAccessPrices(locale).subPrice,
                url: buildApiUnlockUrl(buildPublicOrigin(request), locale),
              }),
              errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
            });
          }
          const [active] = await tx
            .select({ n: count() })
            .from(userApiKeys)
            .where(
              and(
                eq(userApiKeys.userId, user.id),
                isNull(userApiKeys.revokedAt),
              ),
            );
          if ((active?.n ?? 0) >= API_KEY_MAX_ACTIVE) {
            return fail({
              message: t("create.errors.limit", { max: API_KEY_MAX_ACTIVE }),
              errorType: ErrorResponseTypes.CONFLICT,
            });
          }
          const generated = generateApiKey();
          const [row] = await tx
            .insert(userApiKeys)
            .values({
              ...(id && { id }),
              userId: user.id,
              name,
              keyPrefix: generated.keyPrefix,
              hashedKey: generated.hashedKey,
              rateLimitPerMinute: apiKeysEnv.API_KEY_BURST_LIMIT_PER_MINUTE,
              monthlySpendLimit,
              providerPoliciesAcceptedAt: new Date(),
              providerPoliciesVersion: API_KEY_PROVIDER_POLICIES_VERSION,
            })
            .returning({ id: userApiKeys.id });
          if (!row) {
            return fail({
              message: t("errors.server.detail", { error: "insert" }),
              errorType: ErrorResponseTypes.INTERNAL_ERROR,
            });
          }
          logger.info("API key created", {
            userId: user.id,
            keyId: row.id,
            monthlySpendLimit,
          });
          return success(
            {
              key: generated.plaintext,
              id: row.id,
              keyPrefix: generated.keyPrefix,
              ...(review && {
                actionResult: keyActionReceipt(
                  review,
                  row.id,
                  "created",
                  "committed",
                  review.effects,
                ),
              }),
            },
            { headers: { "Cache-Control": "no-store" } },
          );
        },
      );
    } catch {
      // Driver error details can contain the inserted key material.
      logger.error("Failed to create API key", { userId: user.id });
      return fail({
        message: t("errors.server.detail", { error: "insert" }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Sets (or with null, removes) a key's monthly spend cap. Only the owner
   * can; unknown, foreign or revoked ids are 404. Takes effect on the next
   * call: the gate reads the key row on every request.
   */
  static async setSpendLimit(
    user: JwtPrivatePayloadType,
    keyId: string,
    monthlySpendLimit: number | null,
    logger: EndpointLogger,
    t: ApiKeysT,
  ): Promise<ResponseType<ApiKeyPatchResponseOutput>> {
    try {
      const updated = await db
        .update(userApiKeys)
        .set({ monthlySpendLimit })
        .where(
          and(
            eq(userApiKeys.id, keyId),
            eq(userApiKeys.userId, user.id),
            isNull(userApiKeys.revokedAt),
          ),
        )
        .returning({ id: userApiKeys.id });
      if (updated.length === 0) {
        return fail({
          message: t("limit.errors.notFound.detail"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }
      logger.info("API key spend cap set", {
        userId: user.id,
        keyId,
        monthlySpendLimit,
      });
      return success({
        message:
          monthlySpendLimit === null
            ? t("limit.response.cleared")
            : t("limit.response.set"),
      });
    } catch (error) {
      logger.error("Failed to set API key spend cap", parseError(error));
      return fail({
        message: t("errors.server.detail", {
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /** Revokes (soft) a key. Only the owner can; unknown/foreign ids are 404. */
  static async revoke(
    user: JwtPrivatePayloadType,
    keyId: string,
    logger: EndpointLogger,
    t: ApiKeysT,
    confirmation?: Required<ActionReviewRequest>,
  ): Promise<ResponseType<ApiKeyDeleteResponseOutput>> {
    try {
      const [key] = confirmation
        ? await db
            .select({
              id: userApiKeys.id,
              name: userApiKeys.name,
              keyPrefix: userApiKeys.keyPrefix,
            })
            .from(userApiKeys)
            .where(
              and(eq(userApiKeys.id, keyId), eq(userApiKeys.userId, user.id)),
            )
        : [];
      const review =
        key && confirmation
          ? bindKeyRevocation(user.id, confirmation.requestRevision, key)
          : undefined;
      if (
        confirmation &&
        (!review || !matchesActionQuote(confirmation, review.quoteId))
      ) {
        return fail({
          message: t("revoke.errors.notFound.detail"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }
      const revoked = await db
        .update(userApiKeys)
        .set({ revokedAt: new Date() })
        .where(
          and(
            eq(userApiKeys.id, keyId),
            eq(userApiKeys.userId, user.id),
            isNull(userApiKeys.revokedAt),
          ),
        )
        .returning({ id: userApiKeys.id });
      if (revoked.length === 0) {
        if (review) {
          return success({
            message: t("revoke.response.message"),
            actionResult: keyActionReceipt(
              review,
              keyId,
              "updated",
              "already-committed",
            ),
          });
        }
        return fail({
          message: t("revoke.errors.notFound.detail"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }
      resetRateLimit(keyId);
      logger.info("API key revoked", { userId: user.id, keyId });
      return success({
        message: t("revoke.response.message"),
        ...(review && {
          actionResult: keyActionReceipt(review, keyId, "updated", "committed"),
        }),
      });
    } catch (error) {
      logger.error("Failed to revoke API key", parseError(error));
      return fail({
        message: t("errors.server.detail", {
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
