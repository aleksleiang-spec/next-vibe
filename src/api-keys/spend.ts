/**
 * Per-key monthly spend caps for the /v1 API.
 *
 * Every billable /v1 call adds its credit cost to the key that made it. A key
 * with a monthly cap answers 402 `key_spend_limit_reached` once the current
 * UTC month's spend reaches the cap, until the month rolls over or the owner
 * raises the cap. The cap is also passed into the output-token bound, so one
 * long reply cannot run far past it.
 *
 * Pure helpers (period math, remaining budget) are exported for tests; the DB
 * writes are fire-and-forget safe: a failed spend write never fails the call
 * that already ran and was billed.
 */

import "server-only";

import { eq, sql } from "drizzle-orm";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { EndpointLogger } from "next-vibe/logger/types";

import { ApiKeyAuth } from "./auth";
import { type UserApiKey, userApiKeys } from "./db";

/** Fields of a key the budget math needs. */
export type KeySpendState = Pick<
  UserApiKey,
  "monthlySpendLimit" | "spendPeriod" | "spendInPeriod"
>;

/** UTC calendar month of `now` as "YYYY-MM". */
export function spendPeriodOf(now: Date = new Date()): string {
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  return `${now.getUTCFullYear()}-${month}`;
}

/** UTC calendar day of `now` as "YYYY-MM-DD". */
export function spendDayOf(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

/** First instant of the next UTC day: when a daily cap resets. */
export function spendDayResetsAt(now: Date = new Date()): Date {
  return new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1),
  );
}

/** First instant of the next UTC month: when a monthly cap resets. */
export function spendPeriodResetsAt(now: Date = new Date()): Date {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
}

/** Credits billed through the key in the current UTC month. */
export function spentThisPeriod(
  key: Pick<KeySpendState, "spendPeriod" | "spendInPeriod">,
  now: Date = new Date(),
): number {
  return key.spendPeriod === spendPeriodOf(now) ? key.spendInPeriod : 0;
}

/**
 * Credits the key may still spend this month. null = no cap. Never negative:
 * a call already running when the cap was hit can overshoot it by its own
 * cost, which shows up as 0 remaining, not a negative budget.
 */
export function remainingKeyBudget(
  key: KeySpendState,
  now: Date = new Date(),
): number | null {
  if (key.monthlySpendLimit === null) {
    return null;
  }
  return Math.max(0, key.monthlySpendLimit - spentThisPeriod(key, now));
}

/** True when the key has a cap and this month's spend has reached it. */
export function isKeyBudgetExhausted(
  key: KeySpendState,
  now: Date = new Date(),
): boolean {
  const remaining = remainingKeyBudget(key, now);
  return remaining !== null && remaining <= 0;
}

/**
 * Adds `credits` to the key's spend. One atomic UPDATE: a new month restarts
 * the monthly counter and a new UTC day the daily one, so concurrent calls
 * never lose increments.
 */
export async function recordKeySpend(
  keyId: string,
  credits: number,
  logger: EndpointLogger,
  now: Date = new Date(),
): Promise<void> {
  if (!(credits > 0) || !Number.isFinite(credits)) {
    return;
  }
  const period = spendPeriodOf(now);
  const day = spendDayOf(now);
  try {
    await db
      .update(userApiKeys)
      .set({
        spendInPeriod: sql`CASE WHEN ${userApiKeys.spendPeriod} = ${period} THEN ${userApiKeys.spendInPeriod} + ${credits} ELSE ${credits} END`,
        spendPeriod: period,
        spendInDay: sql`CASE WHEN ${userApiKeys.spendDay} = ${day} THEN ${userApiKeys.spendInDay} + ${credits} ELSE ${credits} END`,
        spendDay: day,
        spentTotal: sql`${userApiKeys.spentTotal} + ${credits}`,
      })
      .where(eq(userApiKeys.id, keyId));
  } catch (error) {
    // The call ran and the account was billed; only the per-key counter is
    // behind. Log with enough context to reconcile from the credit ledger.
    logger.error("API key spend update failed", {
      keyId,
      credits,
      period,
      ...parseError(error),
    });
  }
}

/**
 * Records spend for the key that authenticated `request` (resolved once per
 * request by ApiKeyAuth). No-op for requests without a resolved key, e.g.
 * in-process calls.
 */
export async function recordRequestKeySpend(
  request: Request | undefined,
  credits: number,
  logger: EndpointLogger,
): Promise<void> {
  if (!request || !(credits > 0)) {
    return;
  }
  const resolution = await ApiKeyAuth.keyForRequest(request, logger);
  if (resolution.status !== "ok") {
    return;
  }
  await recordKeySpend(resolution.key.id, credits, logger);
}
