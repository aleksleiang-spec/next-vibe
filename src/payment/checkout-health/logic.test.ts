/**
 * Checkout health detection: started-but-unpaid and 24 h payment silence.
 */

import { describe, expect, it } from "bun:test";

import { AlertSeverity, FinanceAlertType } from "@/finance/enum";

import {
  CHECKOUT_STALL_DEDUP_KEY,
  detectCheckoutStall,
  hoursSince,
} from "./logic";

const now = new Date("2026-12-04T13:00:00.000Z");
const hoursAgo = (h: number): Date => new Date(now.getTime() - h * 3_600_000);

describe("detectCheckoutStall", () => {
  it("is critical when 5 checkouts start in 12 h and none is paid", () => {
    const alert = detectCheckoutStall({
      now,
      checkoutsStarted: 7,
      checkoutsPaid: 0,
      lastPaidAt: hoursAgo(14.5),
    });
    expect(alert).toMatchObject({
      type: FinanceAlertType.CHECKOUT_STALL,
      severity: AlertSeverity.CRITICAL,
      dedupKey: CHECKOUT_STALL_DEDUP_KEY,
      metadata: { rule: "started-none-paid", checkoutsStarted: 7 },
    });
    expect(alert?.message).toContain("7 checkouts started");
    expect(alert?.message).toContain("14.5 h ago");
  });

  it("stays quiet below 5 unpaid checkouts while a payment is recent", () => {
    expect(
      detectCheckoutStall({
        now,
        checkoutsStarted: 4,
        checkoutsPaid: 0,
        lastPaidAt: hoursAgo(13),
      }),
    ).toBeNull();
  });

  it("stays quiet when one checkout in the window got paid", () => {
    expect(
      detectCheckoutStall({
        now,
        checkoutsStarted: 30,
        checkoutsPaid: 1,
        lastPaidAt: hoursAgo(2),
      }),
    ).toBeNull();
  });

  it("warns when no checkout was paid for 24 h, even with few checkouts", () => {
    const alert = detectCheckoutStall({
      now,
      checkoutsStarted: 1,
      checkoutsPaid: 0,
      lastPaidAt: hoursAgo(24),
    });
    expect(alert).toMatchObject({
      severity: AlertSeverity.WARNING,
      dedupKey: CHECKOUT_STALL_DEDUP_KEY,
      metadata: { rule: "no-payment-24h", hoursSinceLastPaid: 24 },
    });
  });

  it("never alerts on an instance that never sold and has no checkouts", () => {
    expect(
      detectCheckoutStall({
        now,
        checkoutsStarted: 0,
        checkoutsPaid: 0,
        lastPaidAt: null,
      }),
    ).toBeNull();
  });

  it("rounds hours since the last payment to one decimal", () => {
    expect(hoursSince(hoursAgo(1.26), now)).toBe(1.3);
    expect(hoursSince(null, now)).toBeNull();
  });
});
