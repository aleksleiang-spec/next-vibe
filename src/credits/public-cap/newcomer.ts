/**
 * Newcomer reserve for the shared free-tier pool (pure, unit tested).
 *
 * Max 2026-12-06: once NEWCOMER_ONLY_START_SHARE of the daily pool is spent,
 * the rest only serves people within their first NEWCOMER_FREE_CREDITS free
 * credits (counted over the whole pool history, related accounts included).
 * New visitors always get their first answers; everyone else waits for the
 * next day's pool or uses paid credits.
 *
 * The end-of-day taper (./taper) still applies on top: past the same share a
 * single newcomer request may cost at most 1% of what is left, so one
 * expensive model cannot spend the credits that would serve many newcomers.
 */

import { FREE_CREDIT_ALLOWANCE } from "../../products/constants";

/** From this share of the daily pool on, only newcomers are served. */
export const NEWCOMER_ONLY_START_SHARE = 0.8;

/** Free credits a pool may have used in total and still count as new. */
export const NEWCOMER_FREE_CREDITS = FREE_CREDIT_ALLOWANCE.guest;

/** True once the pool is spent far enough that only newcomers are served. */
export function newcomerOnlyActive(
  capAmount: number,
  spendToday: number,
): boolean {
  return capAmount > 0 && spendToday >= capAmount * NEWCOMER_ONLY_START_SHARE;
}

/**
 * Free credits this pool may still use as a newcomer. `usedFreeCredits` is
 * every free credit the pool has spent so far plus what its live requests hold.
 */
export function newcomerCreditsLeft(usedFreeCredits: number): number {
  return Math.max(0, NEWCOMER_FREE_CREDITS - Math.max(0, usedFreeCredits));
}
