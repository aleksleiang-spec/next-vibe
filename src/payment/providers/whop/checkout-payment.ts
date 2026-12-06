/**
 * Whop checkout links take more than one payment.
 *
 * A checkout configuration stays payable until it is deleted, and every
 * buyer gets a fresh Whop account, so one link can be paid again (a second
 * card, a double click, a card-testing script: 2026-12-06 one Plus link took
 * 8 attempts from 8 Whop accounts in 30 s and paid twice). Our checkout row
 * is keyed by the link, so:
 *
 * - The first paid payment claims the row (providerPaymentIntentId).
 * - Every further payment on the link gets its own row, keyed by its payment
 *   id, so its grant, refund and renewal map to it and never to the first.
 * - Once paid, the link is deleted at Whop, and for a plan every other open
 *   plan link of the account too: no second membership from a second tab.
 */

import "server-only";

import { and, eq, gte, inArray, isNull, ne, or } from "drizzle-orm";
import { db } from "next-vibe/database";
import type { EndpointLogger } from "next-vibe/logger/types";

import { paymentTransactions } from "../../db";
import { CheckoutMode, PaymentProvider, PaymentStatus } from "../../enum";
import { deleteWhopCheckoutConfiguration } from "./api";

type PaymentRow = typeof paymentTransactions.$inferSelect;

export interface WhopCheckoutPaymentClaim {
  /** The row this payment settles: the checkout row or its own extra row */
  transaction: PaymentRow;
  /** Paid a link another payment already paid */
  secondPayment: boolean;
  /** The extra row was created now (first delivery of this payment) */
  recordedNow: boolean;
  /** Payment that claimed the checkout row first */
  firstPaymentId: string | null;
}

/**
 * Claim the checkout row for this payment, or record the payment on its own
 * row when another payment already claimed it. Safe on webhook retries.
 */
export async function claimWhopCheckoutPayment(params: {
  transaction: PaymentRow;
  checkoutId: string;
  paymentId: string;
  amount: string;
  currency: PaymentRow["currency"];
  metadata: Record<string, string>;
}): Promise<WhopCheckoutPaymentClaim> {
  const { transaction, paymentId } = params;
  const [claimed] = await db
    .update(paymentTransactions)
    .set({ providerPaymentIntentId: paymentId, updatedAt: new Date() })
    .where(
      and(
        eq(paymentTransactions.id, transaction.id),
        or(
          isNull(paymentTransactions.providerPaymentIntentId),
          eq(paymentTransactions.providerPaymentIntentId, paymentId),
        ),
      ),
    )
    .returning();
  if (claimed) {
    return {
      transaction: claimed,
      secondPayment: false,
      recordedNow: false,
      firstPaymentId: null,
    };
  }

  // Serialize on the checkout row: concurrent deliveries of one payment
  // create its extra row once.
  return db.transaction(async (tx) => {
    const [current] = await tx
      .select({ firstPaymentId: paymentTransactions.providerPaymentIntentId })
      .from(paymentTransactions)
      .where(eq(paymentTransactions.id, transaction.id))
      .for("update")
      .limit(1);
    const firstPaymentId = current?.firstPaymentId ?? null;
    const [existing] = await tx
      .select()
      .from(paymentTransactions)
      .where(
        and(
          eq(paymentTransactions.provider, PaymentProvider.WHOP),
          eq(paymentTransactions.providerSessionId, paymentId),
        ),
      )
      .limit(1);
    if (existing) {
      return {
        transaction: existing,
        secondPayment: true,
        recordedNow: false,
        firstPaymentId,
      };
    }
    const [inserted] = await tx
      .insert(paymentTransactions)
      .values({
        userId: transaction.userId,
        provider: PaymentProvider.WHOP,
        providerSessionId: paymentId,
        providerPaymentIntentId: paymentId,
        amount: params.amount,
        currency: params.currency,
        mode: transaction.mode,
        status: PaymentStatus.PENDING,
        metadata: {
          ...params.metadata,
          checkoutSessionId: params.checkoutId,
          secondPaymentOfTransactionId: transaction.id,
          ...(firstPaymentId && { firstPaymentId }),
        },
      })
      .returning();
    return {
      transaction: inserted,
      secondPayment: true,
      recordedNow: true,
      firstPaymentId,
    };
  });
}

/**
 * Delete the paid link at Whop and, after a plan payment, the account's
 * other open plan links (last 7 days). Never fails the caller.
 */
export async function closeWhopCheckouts(
  params: {
    userId: string;
    paidCheckoutId: string;
    subscription: boolean;
  },
  logger: EndpointLogger,
): Promise<void> {
  const ids = new Set<string>([params.paidCheckoutId]);
  if (params.subscription) {
    const open = await db
      .select({ id: paymentTransactions.providerSessionId })
      .from(paymentTransactions)
      .where(
        and(
          eq(paymentTransactions.userId, params.userId),
          eq(paymentTransactions.provider, PaymentProvider.WHOP),
          eq(paymentTransactions.mode, CheckoutMode.SUBSCRIPTION),
          inArray(paymentTransactions.status, [
            PaymentStatus.PENDING,
            PaymentStatus.PROCESSING,
            PaymentStatus.FAILED,
          ]),
          ne(paymentTransactions.providerSessionId, params.paidCheckoutId),
          gte(
            paymentTransactions.createdAt,
            new Date(Date.now() - 7 * 86_400_000),
          ),
        ),
      );
    for (const row of open) {
      if (row.id?.startsWith("ch_")) {
        ids.add(row.id);
      }
    }
  }
  for (const id of ids) {
    const deleted = await deleteWhopCheckoutConfiguration(id);
    if (!deleted.ok) {
      logger.warn("Whop checkout link could not be closed", {
        checkoutId: id,
        status: deleted.status,
        error: deleted.message,
      });
      continue;
    }
    if (id !== params.paidCheckoutId) {
      await db
        .update(paymentTransactions)
        .set({ status: PaymentStatus.EXPIRED, updatedAt: new Date() })
        .where(
          and(
            eq(paymentTransactions.provider, PaymentProvider.WHOP),
            eq(paymentTransactions.providerSessionId, id),
            inArray(paymentTransactions.status, [
              PaymentStatus.PENDING,
              PaymentStatus.PROCESSING,
            ]),
          ),
        );
    }
  }
}
