/**
 * Crypto payout approval vs. usage spending — integration tests (real DB).
 *
 * Earned (referral) credits are spendable on usage AND payable as BTC/USDC.
 * The admin sends the transfer after approving, so approval must take the
 * earned credits off the wallet: credits spent between request and approval
 * make the approval fail, and nothing spent after approval can touch the
 * credits that are being paid out.
 */

import "server-only";

import { eq } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { createEndpointLogger } from "next-vibe/logger/server";
import {
  createTestUser,
  deleteTestUser,
  type TestUser,
} from "next-vibe/tooling/testing/testing-suite/test-users";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { creditTransactions } from "@/credits/db";
import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";
import { CreditRepository } from "@/credits/repository";
import { paymentTransactions } from "@/payment/db";
import { PaymentStatus } from "@/payment/enum";

import { REFERRAL_CONFIG } from "../config";
import { payoutRequests, referralCodes, userReferrals } from "../db";
import { PayoutCurrency, PayoutStatus } from "../enum";
import { payoutDeductionOf } from "../payout-reservation";
import { ReferralRepository } from "../repository";

const logger = createEndpointLogger(false, defaultLocale);
const creditsT = creditsScopedTranslation.scopedT(defaultLocale).t;
const stamp = Date.now();
const DAY_MS = 24 * 60 * 60 * 1000;
const WALLET = "bc1qapprovaltestwalletaddress";

let buyer: TestUser;
let referrer: TestUser;
let admin: TestUser;

async function earn(revenueUsdCents: number, tag: string): Promise<void> {
  const [tx] = await db
    .insert(paymentTransactions)
    .values({
      userId: buyer.user.id,
      providerSessionId: `cs_test_payout_approval_${tag}_${stamp}`,
      amount: (revenueUsdCents / 100).toFixed(2),
      currency: "USD",
      status: PaymentStatus.SUCCEEDED,
    })
    .returning({ id: paymentTransactions.id });
  const applied = await ReferralRepository.applyReferralPayoutOnPayment(
    tx.id,
    buyer.user.id,
    revenueUsdCents,
    logger,
    defaultLocale,
  );
  expect(applied.success).toBe(true);
  const confirmed = await ReferralRepository.confirmMaturedEarnings(
    logger,
    creditsT,
    new Date(Date.now() + (REFERRAL_CONFIG.EARNING_HOLD_DAYS + 1) * DAY_MS),
  );
  expect(confirmed.success).toBe(true);
}

/** Spend everything the referrer can spend except `keep` credits. */
async function spendAllBut(keep: number): Promise<void> {
  const balance = await CreditRepository.getCreditBalanceForUser(
    referrer.user,
    defaultLocale,
    logger,
    creditsT,
  );
  expect(balance.success).toBe(true);
  if (!balance.success) {
    return;
  }
  const spend = balance.data.total - keep;
  expect(spend).toBeGreaterThan(0);
  const charged = await CreditRepository.deductCreditsForFeature(
    referrer.user,
    spend,
    "payout-approval-test",
    logger,
    creditsT,
    defaultLocale,
  );
  expect(charged.success).toBe(true);
}

async function requestBtcPayout(): Promise<string> {
  const requested = await ReferralRepository.requestPayout(
    referrer.user.id,
    REFERRAL_CONFIG.MIN_PAYOUT_CENTS,
    PayoutCurrency.BTC,
    WALLET,
    logger,
    creditsT,
    defaultLocale,
  );
  expect(requested.success).toBe(true);
  return requested.success ? requested.data.payoutRequestId : "";
}

async function payoutDeductions(requestId: string): Promise<number> {
  const rows = await db
    .select({ id: creditTransactions.id })
    .from(creditTransactions)
    .where(payoutDeductionOf(requestId));
  return rows.length;
}

describe("Crypto payout approval takes the earned credits", () => {
  beforeAll(async () => {
    const b = await createTestUser(`payout-approval-buyer-${stamp}@example.com`);
    const r = await createTestUser(
      `payout-approval-referrer-${stamp}@example.com`,
    );
    const a = await createTestUser(`payout-approval-admin-${stamp}@example.com`);
    expect(b.success && r.success && a.success).toBe(true);
    if (!b.success || !r.success || !a.success) {
      return;
    }
    buyer = b.data;
    referrer = r.data;
    admin = a.data;
    const [code] = await db
      .insert(referralCodes)
      .values({ code: `PAYAPPR${stamp}`, ownerUserId: referrer.user.id })
      .returning({ id: referralCodes.id });
    await db.insert(userReferrals).values({
      referrerUserId: referrer.user.id,
      referredUserId: buyer.user.id,
      referralCodeId: code.id,
    });
  });

  afterAll(async () => {
    await db
      .delete(payoutRequests)
      .where(eq(payoutRequests.userId, referrer.user.id));
    await deleteTestUser(buyer.user.id);
    await deleteTestUser(referrer.user.id);
    await deleteTestUser(admin.user.id);
  });

  it("refuses to approve a payout whose earned credits were spent on usage", async () => {
    await earn(50_000, "spent"); // 10% direct = 5000 earned credits
    const requestId = await requestBtcPayout();

    // The partner keeps chatting: usage walks EARNED packs too.
    await spendAllBut(100);

    const approved = await ReferralRepository.approvePayoutRequest(
      requestId,
      admin.user.id,
      null,
      logger,
      creditsT,
      defaultLocale,
    );
    expect(approved.success).toBe(false);

    const [row] = await db
      .select({ status: payoutRequests.status })
      .from(payoutRequests)
      .where(eq(payoutRequests.id, requestId));
    expect(row?.status).toBe(PayoutStatus.PENDING);
    expect(await payoutDeductions(requestId)).toBe(0);

    const rejected = await ReferralRepository.rejectPayoutRequest(
      requestId,
      admin.user.id,
      "credits spent",
      logger,
      defaultLocale,
    );
    expect(rejected.success).toBe(true);
  });

  it("approval deducts once; later usage cannot spend the paid-out credits", async () => {
    await earn(50_000, "approved");
    const requestId = await requestBtcPayout();

    const before = await CreditRepository.getEarnedCreditsBalance(
      referrer.user.id,
      logger,
      creditsT,
    );
    expect(before.success).toBe(true);
    if (!before.success) {
      return;
    }
    expect(before.data.locked).toBe(REFERRAL_CONFIG.MIN_PAYOUT_CENTS);

    const approved = await ReferralRepository.approvePayoutRequest(
      requestId,
      admin.user.id,
      null,
      logger,
      creditsT,
      defaultLocale,
    );
    expect(approved.success).toBe(true);
    expect(await payoutDeductions(requestId)).toBe(1);

    // Approved credits are gone from the packs and no longer double-locked.
    const afterApprove = await CreditRepository.getEarnedCreditsBalance(
      referrer.user.id,
      logger,
      creditsT,
    );
    expect(afterApprove.success).toBe(true);
    if (!afterApprove.success) {
      return;
    }
    expect(afterApprove.data.locked).toBe(0);
    expect(afterApprove.data.total).toBe(
      before.data.total - REFERRAL_CONFIG.MIN_PAYOUT_CENTS,
    );
    expect(afterApprove.data.available).toBe(before.data.available);

    // Spending everything left cannot undo the payout.
    await spendAllBut(0);

    const completed = await ReferralRepository.completePayoutRequest(
      requestId,
      admin.user.id,
      null,
      logger,
      creditsT,
      defaultLocale,
    );
    expect(completed.success).toBe(true);
    const [row] = await db
      .select({ status: payoutRequests.status })
      .from(payoutRequests)
      .where(eq(payoutRequests.id, requestId));
    expect(row?.status).toBe(PayoutStatus.COMPLETED);
    expect(await payoutDeductions(requestId)).toBe(1);
  });
});
