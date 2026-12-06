/**
 * Checkout health - pure detection.
 * Checkouts that open but never get paid are the first sign of a broken card
 * provider (12-03/04: 0 of 7 Whop checkouts paid for 14 h, nobody noticed).
 * Renewals are left out: a renewal still arriving says nothing about new
 * buyers getting through checkout.
 */

import { AlertSeverity, FinanceAlertType } from "@/finance/enum";
import type { AlertCandidate } from "@/finance/logic";

export const CHECKOUT_HEALTH = {
  /** Window for the "checkouts start, none succeed" rule. */
  windowHours: 12,
  /** Checkouts in the window before "none succeeded" means something. */
  minCheckouts: 5,
  /** No paid checkout for this long is an alert on its own. */
  silenceHours: 24,
} as const;

/** One dedup key for both rules: at most one mail per dedup window (12 h). */
export const CHECKOUT_STALL_DEDUP_KEY = `${FinanceAlertType.CHECKOUT_STALL}:payments`;

const HOUR_MS = 60 * 60 * 1000;

export interface CheckoutHealthSnapshot {
  now: Date;
  /** Checkouts opened in the last `windowHours` (renewals excluded). */
  checkoutsStarted: number;
  /** Checkouts that succeeded in the last `windowHours`. */
  checkoutsPaid: number;
  /** Last time any checkout succeeded; null on an instance that never sold. */
  lastPaidAt: Date | null;
}

export function hoursSince(at: Date | null, now: Date): number | null {
  return at === null
    ? null
    : Math.round(((now.getTime() - at.getTime()) / HOUR_MS) * 10) / 10;
}

export function detectCheckoutStall(
  snapshot: CheckoutHealthSnapshot,
): AlertCandidate | null {
  const { now, checkoutsStarted, checkoutsPaid, lastPaidAt } = snapshot;
  const { windowHours, minCheckouts, silenceHours } = CHECKOUT_HEALTH;
  const silent = hoursSince(lastPaidAt, now);
  const metadata = {
    windowHours,
    checkoutsStarted,
    checkoutsPaid,
    lastPaidAt: lastPaidAt?.toISOString() ?? null,
    hoursSinceLastPaid: silent,
  };
  const lastPaid =
    lastPaidAt === null
      ? "No checkout was ever paid."
      : `Last paid checkout: ${lastPaidAt.toISOString()} (${String(silent)} h ago).`;

  if (checkoutsPaid === 0 && checkoutsStarted >= minCheckouts) {
    return {
      type: FinanceAlertType.CHECKOUT_STALL,
      severity: AlertSeverity.CRITICAL,
      subject: "payments",
      dedupKey: CHECKOUT_STALL_DEDUP_KEY,
      message: `${String(checkoutsStarted)} checkouts started in the last ${String(windowHours)} h and none was paid. ${lastPaid} Check the card provider checkout and webhooks now (payment_transactions statuses, failure_code).`,
      metadata: { ...metadata, rule: "started-none-paid" },
    };
  }
  if (silent !== null && silent >= silenceHours) {
    return {
      type: FinanceAlertType.CHECKOUT_STALL,
      severity: AlertSeverity.WARNING,
      subject: "payments",
      dedupKey: CHECKOUT_STALL_DEDUP_KEY,
      message: `No checkout was paid in the last ${String(silenceHours)} h. ${lastPaid} ${String(checkoutsStarted)} checkouts started in the last ${String(windowHours)} h. Check the card provider checkout and webhooks.`,
      metadata: { ...metadata, rule: "no-payment-24h" },
    };
  }
  return null;
}
