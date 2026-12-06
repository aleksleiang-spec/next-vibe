/**
 * /v1 reliability report: aggregates v1_request_outcomes over a window.
 * Success rate = ok / (requests - client errors): a bad request, missing key
 * or empty wallet is the caller's problem, not an outage.
 */

import "server-only";

import { and, desc, eq, gte, sql } from "drizzle-orm";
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

import { userApiKeys } from "@/api-keys/db";
import { v1RequestOutcomes } from "@/v1/request-outcomes/db";

import type {
  V1RequestOutcomesGetRequest,
  V1RequestOutcomesGetResponse,
} from "./definition";
import { scopedTranslation } from "./i18n";

const HOUR_MS = 60 * 60 * 1000;
/** Rows per per-model / per-key table. */
const MAX_GROUP_ROWS = 50;
const MAX_ERROR_ROWS = 50;

const t = v1RequestOutcomes;
const okCount = sql<number>`count(*) filter (where ${t.status} = 'ok')::int`;
const clientErrors = sql<number>`count(*) filter (where ${t.status} = 'client_error')::int`;
const okP50 = sql<
  number | null
>`percentile_cont(0.5) within group (order by ${t.totalMs}) filter (where ${t.status} = 'ok')`;
const okP95 = sql<
  number | null
>`percentile_cont(0.95) within group (order by ${t.totalMs}) filter (where ${t.status} = 'ok')`;
const ttftP50 = sql<
  number | null
>`percentile_cont(0.5) within group (order by ${t.firstTokenMs}) filter (where ${t.firstTokenMs} is not null)`;
const ttftP95 = sql<
  number | null
>`percentile_cont(0.95) within group (order by ${t.firstTokenMs}) filter (where ${t.firstTokenMs} is not null)`;
const creditsSum = sql<number>`coalesce(sum(${t.creditsBilled}), 0)`;
/** Most frequent failure class in the group (null when all succeeded). */
const topErrorClass = sql<
  string | null
>`mode() within group (order by ${t.errorClass}) filter (where ${t.status} <> 'ok' and ${t.errorClass} is not null)`;

function ms(value: number | string | null): number | null {
  return value === null ? null : Math.round(Number(value));
}

function rate(ok: number, requests: number, clientErr: number): number | null {
  const counted = requests - clientErr;
  return counted > 0 ? ok / counted : null;
}

export class ApiReliabilityRepository {
  static async report(
    data: V1RequestOutcomesGetRequest,
    locale: CountryLanguage,
    logger: EndpointLogger,
    now: Date = new Date(),
  ): Promise<ResponseType<V1RequestOutcomesGetResponse>> {
    const { t: translate } = scopedTranslation.scopedT(locale);
    try {
      const since = new Date(now.getTime() - data.hours * HOUR_MS);
      const inWindow = gte(t.createdAt, since);
      const requests = sql<number>`count(*)::int`;

      const [totals] = await db
        .select({
          requests,
          ok: okCount,
          clientErrors,
          p50: okP50,
          p95: okP95,
          ttftP50,
          ttftP95,
          credits: creditsSum,
        })
        .from(t)
        .where(inWindow);

      const modelRows = await db
        .select({
          model: sql<string>`coalesce(${t.model}, '')`,
          provider: t.apiProvider,
          requests,
          ok: okCount,
          clientErrors,
          p50: okP50,
          p95: okP95,
          ttftP50,
          ttftP95,
          retries: sql<number>`coalesce(sum(${t.retries}), 0)::int`,
          topErrorClass,
          credits: creditsSum,
        })
        .from(t)
        .where(inWindow)
        .groupBy(t.model, t.apiProvider)
        .orderBy(desc(requests))
        .limit(MAX_GROUP_ROWS);

      const keyRows = await db
        .select({
          apiKeyId: t.apiKeyId,
          keyName: userApiKeys.name,
          keyPrefix: userApiKeys.keyPrefix,
          userId: t.userId,
          requests,
          ok: okCount,
          clientErrors,
          p50: okP50,
          p95: okP95,
          topErrorClass,
          credits: creditsSum,
        })
        .from(t)
        .leftJoin(userApiKeys, eq(userApiKeys.id, t.apiKeyId))
        .where(inWindow)
        .groupBy(t.apiKeyId, t.userId, userApiKeys.name, userApiKeys.keyPrefix)
        .orderBy(desc(requests))
        .limit(MAX_GROUP_ROWS);

      const errorRows = await db
        .select({
          status: t.status,
          errorClass: t.errorClass,
          errorCode: t.errorCode,
          count: requests,
        })
        .from(t)
        .where(and(inWindow, sql`${t.status} <> 'ok'`))
        .groupBy(t.status, t.errorClass, t.errorCode)
        .orderBy(desc(requests))
        .limit(MAX_ERROR_ROWS);

      const totalRequests = totals?.requests ?? 0;
      const totalOk = totals?.ok ?? 0;
      return success({
        since: since.toISOString(),
        requests: totalRequests,
        ok: totalOk,
        successRate: rate(totalOk, totalRequests, totals?.clientErrors ?? 0),
        p50Ms: ms(totals?.p50 ?? null),
        p95Ms: ms(totals?.p95 ?? null),
        ttftP50Ms: ms(totals?.ttftP50 ?? null),
        ttftP95Ms: ms(totals?.ttftP95 ?? null),
        credits: Number(totals?.credits ?? 0),
        models: modelRows.map((row) => ({
          model: row.model,
          provider: row.provider,
          requests: row.requests,
          successRate: rate(row.ok, row.requests, row.clientErrors),
          p50Ms: ms(row.p50),
          p95Ms: ms(row.p95),
          ttftP50Ms: ms(row.ttftP50),
          ttftP95Ms: ms(row.ttftP95),
          retries: row.retries,
          topErrorClass: row.topErrorClass,
          credits: Number(row.credits),
        })),
        keys: keyRows.map((row) => ({
          apiKeyId: row.apiKeyId,
          keyLabel:
            row.keyName !== null && row.keyPrefix !== null
              ? `${row.keyName} (${row.keyPrefix})`
              : null,
          userId: row.userId,
          requests: row.requests,
          successRate: rate(row.ok, row.requests, row.clientErrors),
          p50Ms: ms(row.p50),
          p95Ms: ms(row.p95),
          topErrorClass: row.topErrorClass,
          credits: Number(row.credits),
        })),
        errors: errorRows,
      });
    } catch (error) {
      logger.error("Failed to load /v1 reliability report", parseError(error));
      return fail({
        message: translate("errors.server.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
