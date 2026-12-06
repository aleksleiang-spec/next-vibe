/**
 * Second Whop memberships for one account, replayed from the 2026-12-06
 * incident (payloads recorded from production, personal data and Whop ids
 * replaced): one Plus checkout link was paid by two fresh Whop accounts
 * 12 s apart, after a declined attempt on the same link.
 *
 * Expected: the plan row keeps the first membership; the second gets its own
 * payment row and its own period credits (the money arrived), its renewal is
 * switched off at Whop, the link is closed, every ledger row records what
 * was paid, and refunds / renewals of the second membership map to it.
 *
 * Real DB through PaymentRepository.handleWebhook; Whop's API is stubbed.
 */

import { and, eq, sql } from "drizzle-orm";
import { db } from "next-vibe/database";
import { pgliteReady } from "next-vibe/database/client";
import { createEndpointLogger } from "next-vibe/logger/server";
import {
  createTestUser,
  deleteTestUser,
} from "next-vibe/tooling/testing/testing-suite/test-users";
import { afterEach, expect, it, vi } from "vitest";

import { creditPacks, creditTransactions } from "@/credits/db";
import { getTierCredits, ProductIds } from "@/products/repository-client";

import { subscriptions } from "../../../subscription/db";
import {
  BillingInterval,
  SubscriptionPlan,
  SubscriptionStatus,
} from "../../../subscription/enum";
import { subscriptionRenewalSessionKey } from "../../../subscription/renewal-key";
import { paymentTransactions } from "../../db";
import { CheckoutMode, PaymentProvider, PaymentStatus } from "../../enum";
import { PaymentRepository } from "../../repository";
import { getWhopCredentials } from "./config";
import { encodeWhopSignatureHeaders, signWhopPayload } from "./signature";

const logger = createEndpointLogger(false, "en-US");
const secret = getWhopCredentials().webhookSecret;
const DAY = 86_400_000;
const PLUS_CREDITS = getTierCredits(ProductIds.SUBSCRIPTION_PLUS);

afterEach(() => {
  vi.restoreAllMocks();
});

type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json };
type JsonObject = { [key: string]: Json };

const eur = (amount: string): JsonObject => ({
  currency: "eur",
  amount,
  decimals: 2,
  display_decimals: 2,
});
const usd = (amount: string): JsonObject => ({
  currency: "usd",
  amount,
  decimals: 2,
  display_decimals: 2,
});

/** payment.succeeded as Whop sent it (redacted), first of a plan. */
function recordedPlanPayment(params: {
  paymentId: string;
  membershipId: string;
  checkoutId: string;
  paidAt: Date;
  metadata: JsonObject;
}): JsonObject {
  return {
    id: params.paymentId,
    status: "paid",
    substatus: "succeeded",
    billing_reason: "subscription_create",
    refundable: true,
    retryable: false,
    voidable: false,
    membership_id: params.membershipId,
    checkout_configuration_id: params.checkoutId,
    currency: "eur",
    total: eur("18.47"),
    subtotal: eur("18.47"),
    tax_amount: eur("0.00"),
    refunded_amount: eur("0.00"),
    tax_refunded_amount: eur("0.00"),
    auto_refunded: false,
    amount_charged: usd("20.00"),
    surcharge: null,
    amount_after_fees: eur("18.47"),
    usd_total: usd("20.00"),
    payment_method_type: "card",
    payments_failed: 0,
    failure_message: null,
    decline_code: null,
    three_ds_verified: false,
    risk_score: 37,
    checkout_surface: "hosted_checkout",
    checkout_origin: "https://whop.com",
    metadata: params.metadata,
    created_at: new Date(params.paidAt.getTime() - 900).toISOString(),
    updated_at: new Date(params.paidAt.getTime() + 6300).toISOString(),
    paid_at: params.paidAt.toISOString(),
    last_payment_attempt_at: params.paidAt.toISOString(),
    refunded_at: null,
    dispute_alerted_at: null,
  };
}

/** payment.failed of a declined card on the same link (redacted). */
function recordedDecline(checkoutId: string, metadata: JsonObject): JsonObject {
  return {
    id: `pay_declined_${crypto.randomUUID().slice(0, 8)}`,
    status: "open",
    substatus: "failed",
    billing_reason: "subscription_create",
    membership_id: `mem_declined_${crypto.randomUUID().slice(0, 8)}`,
    checkout_configuration_id: checkoutId,
    currency: "eur",
    total: eur("18.47"),
    subtotal: eur("18.47"),
    payments_failed: 1,
    failure_message:
      "This card or the associated account is invalid. Please use a different card.",
    decline_code: "invalid_account",
    three_ds_verified: false,
    risk_score: 39,
    metadata,
    paid_at: null,
  };
}

function deliver(
  type: string,
  data: JsonObject,
): ReturnType<typeof PaymentRepository.handleWebhook> {
  const id = `msg_${crypto.randomUUID().replaceAll("-", "")}`;
  const timestamp = String(Math.floor(Date.now() / 1000));
  const body = JSON.stringify({
    id,
    type,
    api_version: "v1",
    api_version_date: "2026-11-25",
    timestamp: new Date().toISOString(),
    account_id: "biz_fixture",
    data,
  });
  const signature = signWhopPayload({
    secret: secret ?? "",
    id,
    timestamp,
    body,
  });
  return PaymentRepository.handleWebhook(
    body,
    encodeWhopSignatureHeaders({ id, timestamp, signature }),
    "en-US",
    logger,
    PaymentProvider.WHOP,
  );
}

interface WhopCall {
  method: string;
  path: string;
  body: string | null;
}

/**
 * Whop API stub: memberships (period + status per id), cancel, checkout
 * delete and payment lookups. Records every call.
 */
function stubWhop(state: {
  memberships: Map<
    string,
    { start: Date; end: Date; status: string; metadata: JsonObject }
  >;
  refundedPayments?: Map<string, Date>;
}): WhopCall[] {
  const calls: WhopCall[] = [];
  vi.spyOn(globalThis, "fetch").mockImplementation(async (input, init) => {
    const url = new URL(
      typeof input === "string"
        ? input
        : input instanceof URL
          ? input.href
          : input.url,
    );
    const method = init?.method ?? "GET";
    const path = url.pathname.replace(/^.*\/api\/v1/u, "");
    calls.push({
      method,
      path,
      body: typeof init?.body === "string" ? init.body : null,
    });
    const checkout = /^\/checkout_configurations\/([^/]+)$/u.exec(path);
    if (checkout && method === "DELETE") {
      return Response.json({ id: checkout[1], deleted: true });
    }
    const membership = /^\/memberships\/([^/]+)(\/cancel)?$/u.exec(path);
    if (membership?.[1]) {
      const known = state.memberships.get(membership[1]);
      if (!known) {
        return Response.json({ error: "not found" }, { status: 404 });
      }
      return Response.json({
        id: membership[1],
        status: known.status,
        cancel_at_period_end: Boolean(membership[2]),
        current_period_start: known.start.toISOString(),
        current_period_end: known.end.toISOString(),
        metadata: known.metadata,
      });
    }
    const payment = /^\/payments\/([^/]+)$/u.exec(path);
    if (payment?.[1]) {
      const paidAt = state.refundedPayments?.get(payment[1]) ?? new Date();
      return Response.json({
        id: payment[1],
        status: "paid",
        currency: "eur",
        total: eur("18.47"),
        refunded_amount: eur("18.47"),
        created_at: paidAt.toISOString(),
      });
    }
    return Response.json({ error: "unexpected" }, { status: 500 });
  });
  return calls;
}

async function packsFor(sessionId: string): Promise<number[]> {
  const rows = await db
    .select({ remaining: creditPacks.remaining })
    .from(creditPacks)
    .where(sql`${creditPacks.metadata}->>'sessionId' = ${sessionId}`);
  return rows.map((row) => row.remaining);
}

async function ledgerPaid(
  sessionId: string,
): Promise<{ totalPaid: string | null; currency: string | null }[]> {
  return db
    .select({
      totalPaid: sql<string | null>`${creditTransactions.metadata}->>'totalPaid'`,
      currency: sql<string | null>`${creditTransactions.metadata}->>'currency'`,
    })
    .from(creditTransactions)
    .where(
      and(
        sql`${creditTransactions.amount} > 0`,
        sql`${creditTransactions.metadata}->>'sessionId' = ${sessionId}`,
      ),
    );
}

const fixtureId = (prefix: string): string =>
  `${prefix}_${crypto.randomUUID().replaceAll("-", "").slice(0, 16)}`;

function planMetadata(userId: string): JsonObject {
  return {
    type: "subscription",
    planId: SubscriptionPlan.PLUS,
    interval: "month",
    provider: PaymentProvider.WHOP,
    productId: ProductIds.SUBSCRIPTION_PLUS,
    billingInterval: BillingInterval.MONTHLY,
    userId,
  };
}

async function openCheckout(
  userId: string,
  checkoutId: string,
  metadata: JsonObject,
  mode: typeof CheckoutMode.SUBSCRIPTION | typeof CheckoutMode.PAYMENT,
  amount: string,
): Promise<void> {
  await db.insert(paymentTransactions).values({
    userId,
    providerSessionId: checkoutId,
    amount,
    currency: "USD",
    provider: PaymentProvider.WHOP,
    mode,
    metadata,
  });
}

async function cleanup(userId: string): Promise<void> {
  await db.delete(subscriptions).where(eq(subscriptions.userId, userId));
  await db
    .delete(paymentTransactions)
    .where(eq(paymentTransactions.userId, userId));
  await deleteTestUser(userId);
}

it.skipIf(!secret)(
  "keeps the first membership when one checkout link is paid twice (2026-12-06 replay)",
  async () => {
    await pgliteReady;
    const created = await createTestUser(
      `whop-dup-same-${crypto.randomUUID()}@example.test`,
    );
    expect(created.success).toBe(true);
    if (!created.success) {
      return;
    }
    const userId = created.data.user.id;
    const checkoutId = fixtureId("ch");
    const firstMembership = fixtureId("mem");
    const secondMembership = fixtureId("mem");
    const firstPayment = fixtureId("pay");
    const secondPayment = fixtureId("pay");
    const metadata = planMetadata(userId);
    const now = new Date(Math.floor(Date.now() / 1000) * 1000);
    const firstEnd = new Date(now.getTime() + 30 * DAY);
    const secondStart = new Date(now.getTime() + 13_000);
    const secondEnd = new Date(secondStart.getTime() + 30 * DAY);
    const memberships = new Map([
      [
        firstMembership,
        { start: now, end: firstEnd, status: "active", metadata },
      ],
      [
        secondMembership,
        { start: secondStart, end: secondEnd, status: "active", metadata },
      ],
    ]);
    try {
      await openCheckout(
        userId,
        checkoutId,
        metadata,
        CheckoutMode.SUBSCRIPTION,
        "20.00",
      );
      const calls = stubWhop({
        memberships,
        refundedPayments: new Map([[secondPayment, secondStart]]),
      });

      const declined = await deliver(
        "payment.failed",
        recordedDecline(checkoutId, metadata),
      );
      expect(declined.success, JSON.stringify(declined)).toBe(true);

      const first = await deliver(
        "payment.succeeded",
        recordedPlanPayment({
          paymentId: firstPayment,
          membershipId: firstMembership,
          checkoutId,
          paidAt: now,
          metadata,
        }),
      );
      expect(first.success, JSON.stringify(first)).toBe(true);
      const secondPayload = recordedPlanPayment({
        paymentId: secondPayment,
        membershipId: secondMembership,
        checkoutId,
        paidAt: secondStart,
        metadata,
      });
      const second = await deliver("payment.succeeded", secondPayload);
      expect(second.success, JSON.stringify(second)).toBe(true);
      // Whop retries the same payment: nothing is granted twice.
      const retry = await deliver("payment.succeeded", secondPayload);
      expect(retry.success, JSON.stringify(retry)).toBe(true);

      const [row] = await db
        .select()
        .from(subscriptions)
        .where(eq(subscriptions.userId, userId));
      expect(row?.providerSubscriptionId).toBe(firstMembership);
      expect(row?.currentPeriodEnd?.getTime()).toBe(firstEnd.getTime());

      const firstKey = subscriptionRenewalSessionKey(
        firstMembership,
        firstEnd.getTime(),
      );
      const secondKey = subscriptionRenewalSessionKey(
        secondMembership,
        secondEnd.getTime(),
      );
      expect(await packsFor(firstKey)).toEqual([PLUS_CREDITS]);
      expect(await packsFor(secondKey)).toEqual([PLUS_CREDITS]);
      // Every grant records what was actually paid.
      expect(await ledgerPaid(firstKey)).toEqual([
        { totalPaid: "18.47", currency: "EUR" },
      ]);
      expect(await ledgerPaid(secondKey)).toEqual([
        { totalPaid: "18.47", currency: "EUR" },
      ]);

      const rows = await db
        .select()
        .from(paymentTransactions)
        .where(eq(paymentTransactions.userId, userId));
      const checkoutRow = rows.find(
        (candidate) => candidate.providerSessionId === checkoutId,
      );
      const extraRow = rows.find(
        (candidate) => candidate.providerSessionId === secondPayment,
      );
      expect(rows).toHaveLength(2);
      expect(checkoutRow).toMatchObject({
        status: PaymentStatus.SUCCEEDED,
        providerPaymentIntentId: firstPayment,
        amount: "18.47",
        currency: "EUR",
        metadata: { subscriptionId: firstMembership },
      });
      expect(extraRow).toMatchObject({
        status: PaymentStatus.SUCCEEDED,
        providerPaymentIntentId: secondPayment,
        amount: "18.47",
        currency: "EUR",
        mode: CheckoutMode.SUBSCRIPTION,
        metadata: {
          subscriptionId: secondMembership,
          duplicateMembership: true,
          checkoutSessionId: checkoutId,
          firstPaymentId: firstPayment,
        },
      });

      // The second membership stops renewing, the link is closed.
      const cancels = calls.filter(
        (call) => call.method === "POST" && call.path.endsWith("/cancel"),
      );
      expect(cancels.map((call) => call.path)).toEqual([
        `/memberships/${secondMembership}/cancel`,
      ]);
      expect(cancels[0]?.body).toContain('"cancel_at_period_end":true');
      expect(
        calls.some(
          (call) =>
            call.method === "DELETE" &&
            call.path === `/checkout_configurations/${checkoutId}`,
        ),
      ).toBe(true);

      // A refund of the second payment revokes only its credits.
      const refund = await deliver("refund.created", {
        id: fixtureId("rf"),
        status: "succeeded",
        payment_id: secondPayment,
        amount: eur("18.47"),
      });
      expect(refund.success, JSON.stringify(refund)).toBe(true);
      expect(await packsFor(secondKey)).toEqual([0]);
      expect(await packsFor(firstKey)).toEqual([PLUS_CREDITS]);

      // If it renews anyway (cancel undone in Whop), the money is granted
      // to its owner and the plan row stays on the first membership.
      const nextEnd = new Date(secondEnd.getTime() + 30 * DAY);
      memberships.set(secondMembership, {
        start: secondEnd,
        end: nextEnd,
        status: "active",
        metadata,
      });
      const renewal = await deliver("payment.succeeded", {
        ...recordedPlanPayment({
          paymentId: fixtureId("pay"),
          membershipId: secondMembership,
          checkoutId,
          paidAt: new Date(secondEnd.getTime() + 1000),
          metadata,
        }),
        billing_reason: "subscription_cycle",
        checkout_configuration_id: null,
      });
      expect(renewal.success, JSON.stringify(renewal)).toBe(true);
      const renewalKey = subscriptionRenewalSessionKey(
        secondMembership,
        nextEnd.getTime(),
      );
      expect(await packsFor(renewalKey)).toEqual([PLUS_CREDITS]);
      expect(await ledgerPaid(renewalKey)).toEqual([
        { totalPaid: "18.47", currency: "EUR" },
      ]);
      const [still] = await db
        .select()
        .from(subscriptions)
        .where(eq(subscriptions.userId, userId));
      expect(still?.providerSubscriptionId).toBe(firstMembership);
    } finally {
      await cleanup(userId);
    }
  },
);

it.skipIf(!secret)(
  "treats a second checkout paid during a live Whop plan as a second membership",
  async () => {
    await pgliteReady;
    const created = await createTestUser(
      `whop-dup-tabs-${crypto.randomUUID()}@example.test`,
    );
    expect(created.success).toBe(true);
    if (!created.success) {
      return;
    }
    const userId = created.data.user.id;
    const metadata = planMetadata(userId);
    const now = new Date(Math.floor(Date.now() / 1000) * 1000);
    const end = new Date(now.getTime() + 30 * DAY);
    const firstCheckout = fixtureId("ch");
    const secondCheckout = fixtureId("ch");
    const firstMembership = fixtureId("mem");
    const secondMembership = fixtureId("mem");
    const memberships = new Map([
      [firstMembership, { start: now, end, status: "active", metadata }],
      [secondMembership, { start: now, end, status: "active", metadata }],
    ]);
    try {
      await openCheckout(
        userId,
        firstCheckout,
        metadata,
        CheckoutMode.SUBSCRIPTION,
        "20.00",
      );
      await openCheckout(
        userId,
        secondCheckout,
        metadata,
        CheckoutMode.SUBSCRIPTION,
        "20.00",
      );
      const calls = stubWhop({ memberships });
      const first = await deliver(
        "payment.succeeded",
        recordedPlanPayment({
          paymentId: fixtureId("pay"),
          membershipId: firstMembership,
          checkoutId: firstCheckout,
          paidAt: now,
          metadata,
        }),
      );
      expect(first.success, JSON.stringify(first)).toBe(true);
      // The first payment closed the account's other open plan link.
      expect(
        calls.some(
          (call) =>
            call.method === "DELETE" &&
            call.path === `/checkout_configurations/${secondCheckout}`,
        ),
      ).toBe(true);

      // Paid anyway (Whop accepted it before the link closed).
      const second = await deliver(
        "payment.succeeded",
        recordedPlanPayment({
          paymentId: fixtureId("pay"),
          membershipId: secondMembership,
          checkoutId: secondCheckout,
          paidAt: now,
          metadata,
        }),
      );
      expect(second.success, JSON.stringify(second)).toBe(true);

      const [row] = await db
        .select()
        .from(subscriptions)
        .where(eq(subscriptions.userId, userId));
      expect(row?.providerSubscriptionId).toBe(firstMembership);
      expect(
        await packsFor(
          subscriptionRenewalSessionKey(secondMembership, end.getTime()),
        ),
      ).toEqual([PLUS_CREDITS]);
      expect(
        calls
          .filter((call) => call.path.endsWith("/cancel"))
          .map((call) => call.path),
      ).toEqual([`/memberships/${secondMembership}/cancel`]);
      const [secondRow] = await db
        .select({ metadata: paymentTransactions.metadata })
        .from(paymentTransactions)
        .where(eq(paymentTransactions.providerSessionId, secondCheckout));
      expect(secondRow?.metadata).toMatchObject({
        subscriptionId: secondMembership,
        duplicateMembership: true,
      });
    } finally {
      await cleanup(userId);
    }
  },
);

it.skipIf(!secret)(
  "lets a new membership replace a row whose Whop membership already ended",
  async () => {
    await pgliteReady;
    const created = await createTestUser(
      `whop-dup-stale-${crypto.randomUUID()}@example.test`,
    );
    expect(created.success).toBe(true);
    if (!created.success) {
      return;
    }
    const userId = created.data.user.id;
    const metadata = planMetadata(userId);
    const now = new Date(Math.floor(Date.now() / 1000) * 1000);
    const end = new Date(now.getTime() + 30 * DAY);
    const staleMembership = fixtureId("mem");
    const newMembership = fixtureId("mem");
    const checkoutId = fixtureId("ch");
    try {
      await db.insert(subscriptions).values({
        userId,
        planId: SubscriptionPlan.PLUS,
        billingInterval: BillingInterval.MONTHLY,
        productId: ProductIds.SUBSCRIPTION_PLUS,
        status: SubscriptionStatus.ACTIVE,
        provider: PaymentProvider.WHOP,
        providerSubscriptionId: staleMembership,
        currentPeriodStart: new Date(now.getTime() - 20 * DAY),
        currentPeriodEnd: new Date(now.getTime() + 10 * DAY),
      });
      await openCheckout(
        userId,
        checkoutId,
        metadata,
        CheckoutMode.SUBSCRIPTION,
        "20.00",
      );
      const calls = stubWhop({
        memberships: new Map([
          [
            staleMembership,
            { start: now, end: now, status: "canceled", metadata },
          ],
          [newMembership, { start: now, end, status: "active", metadata }],
        ]),
      });
      const paid = await deliver(
        "payment.succeeded",
        recordedPlanPayment({
          paymentId: fixtureId("pay"),
          membershipId: newMembership,
          checkoutId,
          paidAt: now,
          metadata,
        }),
      );
      expect(paid.success, JSON.stringify(paid)).toBe(true);
      const [row] = await db
        .select()
        .from(subscriptions)
        .where(eq(subscriptions.userId, userId));
      expect(row?.providerSubscriptionId).toBe(newMembership);
      expect(calls.filter((call) => call.path.endsWith("/cancel"))).toEqual(
        [],
      );
    } finally {
      await cleanup(userId);
    }
  },
);

it.skipIf(!secret)(
  "grants a credit pack checkout paid twice once per payment",
  async () => {
    await pgliteReady;
    const created = await createTestUser(
      `whop-dup-pack-${crypto.randomUUID()}@example.test`,
    );
    expect(created.success).toBe(true);
    if (!created.success) {
      return;
    }
    const userId = created.data.user.id;
    const checkoutId = fixtureId("ch");
    const firstPayment = fixtureId("pay");
    const secondPayment = fixtureId("pay");
    const metadata: JsonObject = {
      userId,
      type: "credit_pack",
      productId: "credit_pack",
      quantity: "1",
      totalAmount: "5",
      totalCredits: "500",
      provider: PaymentProvider.WHOP,
    };
    const pack = (paymentId: string): JsonObject => ({
      id: paymentId,
      status: "paid",
      substatus: "succeeded",
      billing_reason: "one_time",
      currency: "usd",
      total: usd("5.00"),
      subtotal: usd("5.00"),
      paid_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
      membership_id: null,
      checkout_configuration_id: checkoutId,
      metadata,
    });
    try {
      await openCheckout(
        userId,
        checkoutId,
        metadata,
        CheckoutMode.PAYMENT,
        "5.00",
      );
      stubWhop({ memberships: new Map() });
      const first = await deliver("payment.succeeded", pack(firstPayment));
      expect(first.success, JSON.stringify(first)).toBe(true);
      const second = await deliver("payment.succeeded", pack(secondPayment));
      expect(second.success, JSON.stringify(second)).toBe(true);
      const again = await deliver("payment.succeeded", pack(secondPayment));
      expect(again.success, JSON.stringify(again)).toBe(true);

      expect(await packsFor(checkoutId)).toEqual([500]);
      expect(await packsFor(secondPayment)).toEqual([500]);
      expect(await ledgerPaid(secondPayment)).toEqual([
        { totalPaid: "5", currency: "USD" },
      ]);
    } finally {
      await cleanup(userId);
    }
  },
);
