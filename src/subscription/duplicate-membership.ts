/**
 * A second concurrent Whop membership for one account.
 *
 * Whop checkout links are reusable and every buyer gets a fresh Whop
 * account, so one checkout (or two open checkouts) can start two paid
 * memberships for the same user. 2026-12-06: one Plus checkout took 8 card
 * attempts in 30 s, two of them paid, and the second membership replaced the
 * first on the user's plan row, leaving the first one untracked.
 *
 * Policy (applied by SubscriptionRepository / PaymentRepository):
 * - The plan row keeps the first membership. The extra one is recorded on its
 *   own payment row (metadata.subscriptionId + duplicateOfSubscriptionId), so
 *   refunds, renewals and cancellations map to it.
 * - Money arrived, so its period is granted, keyed by the extra membership
 *   (renewal_<membership>_<periodEnd>): never twice for one payment.
 * - Its renewal is switched off at once (cancel at period end; the paid
 *   period stays). Refunding it stays a human decision.
 * - Ops get one mail (hi@ + thea@) per extra payment.
 */

import "server-only";

import { and, desc, eq, gte, isNotNull, sql } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { EndpointLogger } from "next-vibe/logger/types";

import { paymentTransactions } from "../payment/db";
import { PaymentProvider, PaymentStatus } from "../payment/enum";
import { minorToDecimal } from "../payment/money";
import {
  CANCELLATION_ALERT_RECIPIENTS,
  cancellationAlertConfig,
} from "./cancellation";

/** Why a membership counts as a second one. */
export const DuplicateMembershipReason = {
  /** Same Whop checkout link paid more than once */
  SAME_CHECKOUT: "sameCheckout",
  /** Another checkout paid while the account already had a live plan */
  ACTIVE_PLAN: "activePlan",
  /** A membership no plan row tracks renewed (charged again) */
  UNTRACKED_RENEWAL: "untrackedRenewal",
} as const;
export type DuplicateMembershipReasonValue =
  (typeof DuplicateMembershipReason)[keyof typeof DuplicateMembershipReason];

export interface PaymentAnomalyAlert {
  subject: string;
  body: string;
}

/** Ops mail (production only, like churn alerts); always logged. */
export async function sendPaymentAnomalyAlert(
  alert: PaymentAnomalyAlert,
  logger: EndpointLogger,
): Promise<void> {
  logger.warn("Payment anomaly alert", { subject: alert.subject });
  if (!cancellationAlertConfig.mailEnabled()) {
    return;
  }
  try {
    const { EmailSendingRepository } =
      await import("@/messenger/providers/email/smtp-client/email-sending/repository");
    const { CampaignType } = await import("@/messenger/accounts/enum");
    const { CancellationAlertMail } = await import("./cancellation-alert-mail");
    for (const to of CANCELLATION_ALERT_RECIPIENTS) {
      const result = await EmailSendingRepository.sendEmail(
        {
          jsx: CancellationAlertMail(alert),
          subject: alert.subject,
          text: alert.body,
          toEmail: to,
          toName: to,
          locale: defaultLocale,
          campaignType: CampaignType.SYSTEM,
          skipRateLimitCheck: true,
        },
        logger,
        defaultLocale,
      );
      if (!result.success) {
        logger.error("Payment anomaly alert mail failed", {
          to,
          subject: alert.subject,
          error: result.message,
        });
      }
    }
  } catch (error) {
    logger.error("Payment anomaly alert failed", {
      error: parseError(error),
      subject: alert.subject,
    });
  }
}

/** Checkouts of this account that failed in the last 72 h (fraud signal). */
async function recentFailedCheckouts(userId: string): Promise<number> {
  const [row] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(paymentTransactions)
    .where(
      and(
        eq(paymentTransactions.userId, userId),
        eq(paymentTransactions.status, PaymentStatus.FAILED),
        gte(
          paymentTransactions.createdAt,
          new Date(Date.now() - 72 * 60 * 60 * 1000),
        ),
      ),
    );
  return row?.count ?? 0;
}

/** Stop the extra membership from renewing; its paid period stays. */
async function stopDuplicateRenewal(
  membershipId: string,
  logger: EndpointLogger,
): Promise<boolean> {
  const { WhopProvider } = await import("../payment/providers/whop/repository");
  const result = await new WhopProvider().cancelSubscription(
    membershipId,
    logger,
    defaultLocale,
    true,
    { note: "Second membership for one unbottled.ai account" },
  );
  return result.success;
}

export interface DuplicateMembershipInput {
  userId: string;
  reason: DuplicateMembershipReasonValue;
  /** The membership the plan row tracks (null: none yet) */
  primarySubscriptionId: string | null;
  duplicateSubscriptionId: string;
  paymentId: string | null;
  checkoutSessionId: string | null;
  amountMinor: number | null;
  currency: string | null;
  creditsGranted: number;
}

/**
 * Record side of a second membership: switch its renewal off, mail ops.
 * Call once per extra payment (after its credits were newly granted).
 */
export async function handleDuplicateWhopMembership(
  input: DuplicateMembershipInput,
  logger: EndpointLogger,
): Promise<void> {
  try {
    const renewalStopped =
      input.reason === DuplicateMembershipReason.UNTRACKED_RENEWAL
        ? false
        : await stopDuplicateRenewal(input.duplicateSubscriptionId, logger);
    const failedCheckouts = await recentFailedCheckouts(input.userId);
    const amount =
      input.amountMinor !== null
        ? `${minorToDecimal(input.amountMinor)} ${(input.currency ?? "").toUpperCase()}`
        : "unknown";
    const headline =
      input.reason === DuplicateMembershipReason.SAME_CHECKOUT
        ? "One Whop checkout link was paid again and started a second membership."
        : input.reason === DuplicateMembershipReason.ACTIVE_PLAN
          ? "A second Whop membership was paid while the account already had a live plan."
          : "A Whop membership that no plan row tracks was charged again.";
    const body = [
      headline,
      "",
      `User id:              ${input.userId}`,
      `Plan row membership:  ${input.primarySubscriptionId ?? "-"}`,
      `Extra membership:     ${input.duplicateSubscriptionId}`,
      `Payment:              ${input.paymentId ?? "-"} (${amount})`,
      `Checkout:             ${input.checkoutSessionId ?? "-"}`,
      `Credits granted:      ${String(input.creditsGranted)} (money arrived, keyed by the extra membership)`,
      `Renewal switched off: ${
        input.reason === DuplicateMembershipReason.UNTRACKED_RENEWAL
          ? "no (decide in Whop)"
          : renewalStopped
            ? "yes (cancel at period end)"
            : "FAILED, cancel it in Whop"
      }`,
      `Failed checkouts 72h: ${String(failedCheckouts)}${
        failedCheckouts >= 2
          ? " (card testing risk: check before keeping the money)"
          : ""
      }`,
      "",
      "Decide in Whop: refund the extra payment (the refund webhook revokes its credits) or keep it.",
    ].join("\n");
    await sendPaymentAnomalyAlert(
      {
        subject: `[unbottled payments] Second Whop membership for one account (${amount})`,
        body,
      },
      logger,
    );
  } catch (error) {
    logger.error("Duplicate membership handling failed", {
      error: parseError(error),
      userId: input.userId,
      duplicateSubscriptionId: input.duplicateSubscriptionId,
    });
  }
}

export interface ExtraMembershipOwner {
  userId: string;
  planId: string | null;
}

/**
 * Owner of a Whop membership that no plan row tracks, from the payment rows
 * that carry it (first payment, second payment on a checkout, renewals).
 */
export async function extraWhopMembershipOwner(
  membershipId: string,
): Promise<ExtraMembershipOwner | null> {
  const [row] = await db
    .select({
      userId: paymentTransactions.userId,
      planId: sql<string | null>`${paymentTransactions.metadata}->>'planId'`,
    })
    .from(paymentTransactions)
    .where(
      and(
        eq(paymentTransactions.provider, PaymentProvider.WHOP),
        isNotNull(paymentTransactions.userId),
        sql`${paymentTransactions.metadata}->>'subscriptionId' = ${membershipId}`,
      ),
    )
    .orderBy(
      sql`(${paymentTransactions.metadata}->>'planId') IS NULL`,
      desc(paymentTransactions.createdAt),
    )
    .limit(1);
  return row?.userId ? { userId: row.userId, planId: row.planId } : null;
}
