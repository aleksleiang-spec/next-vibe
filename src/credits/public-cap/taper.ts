/**
 * End-of-day taper for the shared free-tier pool (pure, unit tested).
 *
 * Prod 2026-11-28..12-04: the pool ran dry on 3 of 7 days around 20:00 UTC
 * and stayed shut until the reset: 318 refusals hit 112 visitors, and for 40
 * guests it was their very first message. Expensive models drained the last credits: one
 * UncensoredLM or Opus turn costs as much as 20-35 flash-model turns.
 *
 * Once TAPER_START_SHARE of the pool is spent, one free request may cost at
 * most TAPER_REQUEST_SHARE of what is left (never below
 * TAPER_MIN_REQUEST_CREDITS). Expensive models step out one by one while the
 * cheap ones keep answering until the pool is empty, so the same daily budget
 * serves more people for longer. The refusal names the cost and what fits, and
 * the chat offers the strongest model that still fits.
 */

/** The taper starts once this share of the daily pool is spent. */
export const TAPER_START_SHARE = 0.8;

/** Past the start, one request may cost at most this share of what is left. */
export const TAPER_REQUEST_SHARE = 0.01;

/** The ceiling never drops below this: flash models run until the pool is gone. */
export const TAPER_MIN_REQUEST_CREDITS = 0.5;

/**
 * Most one free request may cost right now, or null while the pool is below
 * the taper start (only the hard "cost > what is left" clamp applies then).
 */
export function taperRequestCeiling(
  capAmount: number,
  spendToday: number,
): number | null {
  if (!(capAmount > 0) || spendToday < capAmount * TAPER_START_SHARE) {
    return null;
  }
  const poolLeft = Math.max(0, capAmount - spendToday);
  return Math.max(TAPER_MIN_REQUEST_CREDITS, poolLeft * TAPER_REQUEST_SHARE);
}
