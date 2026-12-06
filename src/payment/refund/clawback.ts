/**
 * Payment Clawback
 * Revokes the credits (and, proportionally, the referral earnings) granted by
 * a payment that was refunded or charged back. Single entry point for Stripe `charge.refunded`,
 * `charge.dispute.*`, NOWPayments `refunded` and the admin refund endpoint.
 *
 * Rules:
 * - Only the credits granted BY THAT PAYMENT are revoked (its own pack), never
 *   other packs, and a wallet never goes below zero.
 * - Credits already spent cannot be taken back: the shortfall is recorded as
 *   `unrecoveredCredits` on the REFUND credit transaction and logged at error
 *   level so an admin can review it (flag, not debt).
 * - Cumulative + idempotent: the target is `granted × reversedFraction`; what
 *   was already revoked for the same payment is subtracted, so webhook retries,
 *   partial refunds and the admin path never double-revoke.
 */

import "server-only";

import { and, desc, eq, gte, inArray, lte, or, sql } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import type { ResponseType } from "next-vibe/core/route/response.schema";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import { users } from "next-vibe/identity/user/db";
import type { EndpointLogger } from "next-vibe/logger/types";

import { creditPacks, creditTransactions, creditWallets } from "@/credits/db";
import { CreditPackType, CreditTransactionType } from "@/credits/enum";
import { revokeFromPacksInTx, roundCredits } from "@/credits/pack-revocation";
import { ReferralRepository } from "@/referral/repository";
import { subscriptions } from "@/subscription/db";
import {
  nowPaymentsInvoiceGrantId,
  subscriptionRenewalSessionKeyPrefix,
} from "@/subscription/renewal-key";

import { withTransaction } from "../../vibe/database/utils/repository-helpers";
import { paymentTransactions } from "../db";
import { CheckoutMode, PaymentProvider, PaymentStatus } from "../enum";
import { scopedTranslation } from "../i18n";

/** How far a subscription pack may be from an unmapped charge to be matched */
const UNMAPPED_SUBSCRIPTION_MATCH_MS = 3 * 24 * 60 * 60 * 1000;

/** Ledger receipt of a paid subscription invoice (CreditRepository.addUserCredits) */
const PAID_INVOICE_GRANT_PREFIX = "subscription-invoice:";
const paidInvoiceGrantKey = (invoiceId: string): string =>
  `${PAID_INVOICE_GRANT_PREFIX}${invoiceId}`;

export type ReversalKind = "refund" | "dispute";

export interface ChargeReversal {
  kind: ReversalKind;
  /** Stripe payment intent of the charge (null for NOWPayments) */
  paymentIntentId: string | null;
  /** Provider session / invoice id (NOWPayments invoice id) */
  providerSessionId: string | null;
  /** Provider customer id — fallback owner lookup for unmapped charges */
  customerId: string | null;
  /** When the charge was created — fallback subscription-pack match */
  chargeCreatedAt: Date | null;
  /** Cumulative share of the payment reversed so far, 0..1 */
  reversedFraction: number;
  /** Charge / refund / dispute id — logs only */
  sourceRef: string;
}

export interface ChargeReversalResult {
  /** False when the charge could not be tied to any user/payment (logged) */
  mapped: boolean;
  transactionId: string | null;
  userId: string | null;
  revokedCredits: number;
  recoveredCredits: number;
  unrecoveredCredits: number;
  referralCanceledPending: number;
  referralReversedConfirmed: number;
}

interface ReversalTarget {
  userId: string;
  walletId: string;
  /** Idempotency key: payment transaction id, or pack id for unmapped charges */
  key: string;
  transactionId: string | null;
  packIds: string[];
  grantedCredits: number;
}

export class PaymentClawbackRepository {
  static async reverseCharge(
    reversal: ChargeReversal,
    logger: EndpointLogger,
  ): Promise<ResponseType<ChargeReversalResult>> {
    const empty: ChargeReversalResult = {
      mapped: false,
      transactionId: null,
      userId: null,
      revokedCredits: 0,
      recoveredCredits: 0,
      unrecoveredCredits: 0,
      referralCanceledPending: 0,
      referralReversedConfirmed: 0,
    };
    try {
      const fraction = Math.min(1, Math.max(0, reversal.reversedFraction));
      const target = await PaymentClawbackRepository.resolveTarget(reversal);
      if (!target) {
        logger.error(
          "Payment reversal could not be mapped to a payment: revoke the credits manually with revoke-credits (Credits > Revoke credits)",
          {
            kind: reversal.kind,
            sourceRef: reversal.sourceRef,
            paymentIntentId: reversal.paymentIntentId,
            providerSessionId: reversal.providerSessionId,
            customerId: reversal.customerId,
            reversedFraction: fraction,
          },
        );
        return success(empty);
      }

      const credit = await withTransaction(logger, async (tx) => {
        // Wallet lock serializes every revoke for this user: the "already
        // revoked" read below can't race a concurrent webhook delivery.
        const [wallet] = await tx
          .select()
          .from(creditWallets)
          .where(eq(creditWallets.id, target.walletId))
          .for("update")
          .limit(1);
        if (!wallet) {
          return { revoked: 0, recovered: 0, receiptId: null };
        }

        const [already] = await tx
          .select({
            total: sql<string>`COALESCE(SUM((${creditTransactions.metadata}->>'revokedCredits')::numeric), 0)`,
          })
          .from(creditTransactions)
          .where(
            and(
              eq(creditTransactions.walletId, wallet.id),
              eq(creditTransactions.type, CreditTransactionType.REFUND),
              sql`${creditTransactions.metadata}->>'originalTransactionId' = ${target.key}`,
            ),
          );
        const alreadyRevoked = Number(already?.total ?? 0);
        const revoke = roundCredits(
          target.grantedCredits * fraction - alreadyRevoked,
        );
        if (revoke <= 0) {
          return { revoked: 0, recovered: 0, receiptId: null };
        }

        const revocation = await revokeFromPacksInTx(
          tx,
          wallet.id,
          target.packIds,
          revoke,
        );
        const { recovered, unrecovered: toRecover } = revocation;

        const [receipt] = await tx
          .insert(creditTransactions)
          .values({
            walletId: wallet.id,
            amount: -recovered,
            balanceAfter: revocation.balanceAfter,
            type: CreditTransactionType.REFUND,
            packId: revocation.takes[0]?.packId ?? null,
            freePeriodId: wallet.freePeriodId,
            metadata: {
              reason: `payment_${reversal.kind}`,
              originalTransactionId: target.key,
              revokedCredits: revoke,
              unrecoveredCredits: toRecover,
            },
          })
          .returning({ id: creditTransactions.id });
        return { revoked: revoke, recovered, receiptId: receipt?.id ?? null };
      });

      if (target.transactionId && fraction >= 1) {
        await db
          .update(paymentTransactions)
          .set({ status: PaymentStatus.REFUNDED, updatedAt: new Date() })
          .where(eq(paymentTransactions.id, target.transactionId));
      }

      // Commission on reversed money is not earned: reduce the payment's
      // referral earnings by the same share of the payment that was reversed.
      let referralCanceledPending = 0;
      let referralReversedConfirmed = 0;
      if (target.transactionId) {
        const referral = await ReferralRepository.reverseEarningsForTransaction(
          target.transactionId,
          reversal.kind,
          logger,
          fraction,
        );
        if (!referral.success) {
          return referral;
        }
        referralCanceledPending = referral.data.canceledPending;
        referralReversedConfirmed = referral.data.reversedConfirmed;
      }

      const unrecovered = roundCredits(credit.revoked - credit.recovered);
      if (unrecovered > 0) {
        logger.error(
          "Payment reversal: credits already spent — unrecovered, review manually",
          {
            kind: reversal.kind,
            sourceRef: reversal.sourceRef,
            userId: target.userId,
            transactionId: target.transactionId,
            revokedCredits: credit.revoked,
            unrecoveredCredits: unrecovered,
            refusalDetail: {
              ledgerReceiptId: credit.receiptId,
              recoveredCredits: credit.recovered,
              grantedCredits: target.grantedCredits,
              reversedFraction: fraction,
              matchedPackCount: target.packIds.length,
              paymentTransactionMatched: target.transactionId !== null,
            },
          },
        );
      }
      logger.info("Payment reversal applied", {
        kind: reversal.kind,
        sourceRef: reversal.sourceRef,
        userId: target.userId,
        transactionId: target.transactionId,
        reversedFraction: fraction,
        revokedCredits: credit.revoked,
        recoveredCredits: credit.recovered,
        referralCanceledPending,
        referralReversedConfirmed,
      });

      return success({
        mapped: true,
        transactionId: target.transactionId,
        userId: target.userId,
        revokedCredits: credit.revoked,
        recoveredCredits: credit.recovered,
        unrecoveredCredits: unrecovered,
        referralCanceledPending,
        referralReversedConfirmed,
      });
    } catch (error) {
      logger.error("Payment reversal failed", parseError(error), {
        kind: reversal.kind,
        sourceRef: reversal.sourceRef,
      });
      const { t } = scopedTranslation.scopedT(defaultLocale);
      return fail({
        message: t("errors.server.detail", {
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Restore credits revoked by a dispute the merchant won. Idempotent: the
   * restore pack is keyed on the dispute id. Referral earnings stay canceled.
   */
  static async restoreWonDispute(
    reversal: Omit<ChargeReversal, "kind" | "reversedFraction">,
    disputeId: string,
    logger: EndpointLogger,
  ): Promise<ResponseType<{ restoredCredits: number }>> {
    try {
      const target = await PaymentClawbackRepository.resolveTarget({
        ...reversal,
        kind: "dispute",
        reversedFraction: 1,
      });
      if (!target) {
        return success({ restoredCredits: 0 });
      }
      const restoreSessionId = `dispute-won:${disputeId}`;

      const restored = await withTransaction(logger, async (tx) => {
        const [wallet] = await tx
          .select()
          .from(creditWallets)
          .where(eq(creditWallets.id, target.walletId))
          .for("update")
          .limit(1);
        if (!wallet) {
          return 0;
        }
        const [existing] = await tx
          .select({ id: creditPacks.id })
          .from(creditPacks)
          .where(
            sql`${creditPacks.metadata}->>'sessionId' = ${restoreSessionId}`,
          )
          .limit(1);
        if (existing) {
          return 0;
        }
        const [revoked] = await tx
          .select({
            recovered: sql<string>`COALESCE(SUM(-${creditTransactions.amount}), 0)`,
          })
          .from(creditTransactions)
          .where(
            and(
              eq(creditTransactions.walletId, wallet.id),
              eq(creditTransactions.type, CreditTransactionType.REFUND),
              sql`${creditTransactions.metadata}->>'originalTransactionId' = ${target.key}`,
              sql`${creditTransactions.metadata}->>'reason' = 'payment_dispute'`,
            ),
          );
        const amount = roundCredits(Number(revoked?.recovered ?? 0));
        if (amount <= 0) {
          return 0;
        }
        const [pack] = await tx
          .insert(creditPacks)
          .values({
            walletId: wallet.id,
            originalAmount: amount,
            remaining: amount,
            type: CreditPackType.PERMANENT,
            expiresAt: null,
            source: "dispute_won_restore",
            metadata: { sessionId: restoreSessionId, reason: "dispute_won" },
          })
          .returning({ id: creditPacks.id });
        const [updated] = await tx
          .update(creditWallets)
          .set({
            balance: sql`${creditWallets.balance} + ${amount}`,
            updatedAt: new Date(),
          })
          .where(eq(creditWallets.id, wallet.id))
          .returning({ balance: creditWallets.balance });
        await tx.insert(creditTransactions).values({
          walletId: wallet.id,
          amount,
          balanceAfter: updated.balance,
          type: CreditTransactionType.PURCHASE,
          packId: pack.id,
          freePeriodId: wallet.freePeriodId,
          metadata: { sessionId: restoreSessionId },
        });
        return amount;
      });

      if (restored > 0) {
        logger.info("Dispute won — revoked credits restored", {
          disputeId,
          userId: target.userId,
          restoredCredits: restored,
        });
      }
      return success({ restoredCredits: restored });
    } catch (error) {
      logger.error("Dispute restore failed", parseError(error), { disputeId });
      const { t } = scopedTranslation.scopedT(defaultLocale);
      return fail({
        message: t("errors.server.detail", {
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Map a reversed charge to the user, wallet and packs its payment granted.
   * 1. Payment transaction by payment intent / provider session → the
   *    credits it granted (resolveTransactionGrant: session key, paid-invoice
   *    receipt, or the subscription period grant for first payments whose
   *    checkout id is not the period key, e.g. Whop `ch_` vs
   *    `renewal_mem_<membership>_<periodEnd>`).
   * 2. Unmapped Stripe charge (e.g. a renewal paid before renewals were
   *    recorded):
   *    owner by customer id → the subscription pack granted closest to the
   *    charge time (within UNMAPPED_SUBSCRIPTION_MATCH_MS).
   */
  private static async resolveTarget(
    reversal: ChargeReversal,
  ): Promise<ReversalTarget | null> {
    const transaction = reversal.paymentIntentId
      ? (
          await db
            .select()
            .from(paymentTransactions)
            .where(
              eq(
                paymentTransactions.providerPaymentIntentId,
                reversal.paymentIntentId,
              ),
            )
            .limit(1)
        )[0]
      : reversal.providerSessionId
        ? (
            await db
              .select()
              .from(paymentTransactions)
              .where(
                eq(
                  paymentTransactions.providerSessionId,
                  reversal.providerSessionId,
                ),
              )
              .limit(1)
          )[0]
        : undefined;

    let userId = transaction?.userId ?? null;
    if (!userId && reversal.customerId) {
      const [owner] = await db
        .select({ id: users.id })
        .from(users)
        .where(eq(users.stripeCustomerId, reversal.customerId))
        .limit(1);
      userId = owner?.id ?? null;
    }
    if (!userId) {
      return null;
    }

    const [wallet] = await db
      .select({ id: creditWallets.id })
      .from(creditWallets)
      .where(eq(creditWallets.userId, userId))
      .limit(1);
    if (!wallet) {
      return null;
    }

    // Grants are read from the immutable credit-transaction log: usage
    // deletes fully consumed packs, so packs alone would under-report what a
    // payment granted. Packs that still exist are what can be recovered.
    if (transaction) {
      const grant = await PaymentClawbackRepository.resolveTransactionGrant(
        transaction,
        wallet.id,
        reversal.chargeCreatedAt ?? transaction.createdAt,
      );
      // A payment that granted nothing (e.g. grant failed) still reverses its
      // referral earnings.
      return {
        userId,
        walletId: wallet.id,
        key: transaction.id,
        transactionId: transaction.id,
        packIds: grant?.packIds ?? [],
        grantedCredits: grant?.grantedCredits ?? 0,
      };
    }

    if (!reversal.chargeCreatedAt) {
      return null;
    }
    const grant = await PaymentClawbackRepository.nearestSubscriptionGrant(
      wallet.id,
      reversal.chargeCreatedAt,
    );
    if (!grant) {
      return null;
    }
    return {
      userId,
      walletId: wallet.id,
      key: grant.id,
      transactionId: null,
      packIds: grant.packId ? [grant.packId] : [],
      grantedCredits: grant.amount,
    };
  }

  /**
   * The credits a payment transaction granted, in order of certainty:
   * 1. Its session id is the grant key (credit packs, renewals recorded with
   *    their period key).
   * 2. Its invoice id is the grant's paid-invoice receipt
   *    (`subscription-invoice:<id>`, every renewal grant carries it).
   * 3. Subscription payment whose grant is keyed by the provider
   *    subscription period (`renewal_<subscription>_<periodEnd>`): the first
   *    payment of a Whop / Stripe plan is stored under its checkout id, so
   *    the key never matches. The period grant of THAT subscription nearest
   *    to the charge, that no other payment owns, is what it bought.
   * 3b. NOWPayments plan period: invoice id == session id == subscription
   *    id; receipt `nowpayments-<invoice>` or the `renewal_<invoice>_` grant.
   * 4. Legacy invoice-keyed payment of an unknown subscription: the nearest
   *    subscription grant (previous behavior).
   */
  private static async resolveTransactionGrant(
    transaction: typeof paymentTransactions.$inferSelect,
    walletId: string,
    at: Date,
  ): Promise<{ packIds: string[]; grantedCredits: number } | null> {
    if (transaction.providerSessionId) {
      const bySession = await PaymentClawbackRepository.sessionGrant(
        walletId,
        transaction.providerSessionId,
      );
      if (bySession) {
        return bySession;
      }
    }

    if (transaction.providerInvoiceId) {
      const receipt = await PaymentClawbackRepository.receiptGrant(
        walletId,
        transaction.providerInvoiceId,
      );
      if (receipt) {
        return PaymentClawbackRepository.ledgerGrant(walletId, receipt);
      }
    }

    // NOWPayments: the invoice id IS the payment's session id and the
    // subscription id, so a plan period is keyed `renewal_<invoice>_<end>`
    // (or carries the `nowpayments-<invoice>` receipt) while the payment is
    // a plain `payment`-mode row without invoice column.
    if (
      transaction.provider === PaymentProvider.NOWPAYMENTS &&
      transaction.providerSessionId
    ) {
      const receipt = await PaymentClawbackRepository.receiptGrant(
        walletId,
        nowPaymentsInvoiceGrantId(transaction.providerSessionId),
      );
      const period =
        receipt ??
        (await PaymentClawbackRepository.nearestPeriodGrant(
          walletId,
          transaction.id,
          [transaction.providerSessionId],
          at,
        ));
      if (period) {
        return PaymentClawbackRepository.ledgerGrant(walletId, period);
      }
    }

    if (
      transaction.mode !== CheckoutMode.SUBSCRIPTION &&
      !transaction.providerInvoiceId
    ) {
      return null;
    }
    const subscriptionIds =
      await PaymentClawbackRepository.paymentSubscriptionIds(transaction);
    if (subscriptionIds.length > 0) {
      const period = await PaymentClawbackRepository.nearestPeriodGrant(
        walletId,
        transaction.id,
        subscriptionIds,
        at,
      );
      return period
        ? PaymentClawbackRepository.ledgerGrant(walletId, period)
        : null;
    }
    if (!transaction.providerInvoiceId) {
      return null;
    }
    const nearest = await PaymentClawbackRepository.nearestSubscriptionGrant(
      walletId,
      at,
    );
    return nearest
      ? {
          packIds: nearest.packId ? [nearest.packId] : [],
          grantedCredits: nearest.amount,
        }
      : null;
  }

  /** The subscription grant carrying the paid-invoice receipt of `invoiceId`. */
  private static async receiptGrant(
    walletId: string,
    invoiceId: string,
  ): Promise<{
    amount: number;
    packId: string | null;
    sessionId: string | null;
  } | null> {
    const [receipt] = await db
      .select({
        amount: creditTransactions.amount,
        packId: creditTransactions.packId,
        sessionId: sql<
          string | null
        >`${creditTransactions.metadata}->>'sessionId'`,
      })
      .from(creditTransactions)
      .where(
        and(
          eq(creditTransactions.walletId, walletId),
          eq(creditTransactions.type, CreditTransactionType.SUBSCRIPTION),
          sql`${creditTransactions.metadata}->>'grantKey' = ${paidInvoiceGrantKey(invoiceId)}`,
        ),
      )
      .limit(1);
    return receipt ?? null;
  }

  /** Total granted under one grant key and the packs that still hold it. */
  private static async sessionGrant(
    walletId: string,
    sessionId: string,
  ): Promise<{ packIds: string[]; grantedCredits: number } | null> {
    const [granted] = await db
      .select({
        total: sql<string>`COALESCE(SUM(${creditTransactions.amount}), 0)`,
      })
      .from(creditTransactions)
      .where(
        and(
          eq(creditTransactions.walletId, walletId),
          inArray(creditTransactions.type, [
            CreditTransactionType.PURCHASE,
            CreditTransactionType.SUBSCRIPTION,
          ]),
          sql`${creditTransactions.metadata}->>'sessionId' = ${sessionId}`,
        ),
      );
    const grantedCredits = Number(granted?.total ?? 0);
    if (grantedCredits <= 0) {
      return null;
    }
    const packs = await db
      .select({ id: creditPacks.id })
      .from(creditPacks)
      .where(
        and(
          eq(creditPacks.walletId, walletId),
          sql`${creditPacks.metadata}->>'sessionId' = ${sessionId}`,
        ),
      );
    return { packIds: packs.map((p) => p.id), grantedCredits };
  }

  /** A grant row found by receipt / period: everything under its key. */
  private static async ledgerGrant(
    walletId: string,
    row: { amount: number; packId: string | null; sessionId: string | null },
  ): Promise<{ packIds: string[]; grantedCredits: number }> {
    const bySession = row.sessionId
      ? await PaymentClawbackRepository.sessionGrant(walletId, row.sessionId)
      : null;
    return (
      bySession ?? {
        packIds: row.packId ? [row.packId] : [],
        grantedCredits: row.amount,
      }
    );
  }

  /**
   * Provider subscription(s) a subscription payment belongs to: stored on
   * the payment (renewals, checkouts since the fix), else the owner's
   * subscription of the same provider (legacy first payments).
   */
  private static async paymentSubscriptionIds(
    transaction: typeof paymentTransactions.$inferSelect,
  ): Promise<string[]> {
    const [stored] = await db
      .select({
        subscriptionId: sql<
          string | null
        >`${paymentTransactions.metadata}->>'subscriptionId'`,
      })
      .from(paymentTransactions)
      .where(eq(paymentTransactions.id, transaction.id))
      .limit(1);
    if (stored?.subscriptionId) {
      return [stored.subscriptionId];
    }
    const owned = await db
      .select({ id: subscriptions.providerSubscriptionId })
      .from(subscriptions)
      .where(
        and(
          transaction.userId === null
            ? sql`false`
            : eq(subscriptions.userId, transaction.userId),
          eq(subscriptions.provider, transaction.provider),
        ),
      );
    return owned.flatMap((row) => (row.id ? [row.id] : []));
  }

  /**
   * The period grant of one of `subscriptionIds` closest to `at` (within
   * UNMAPPED_SUBSCRIPTION_MATCH_MS) that no other payment transaction owns
   * by session key or paid-invoice receipt.
   */
  private static async nearestPeriodGrant(
    walletId: string,
    transactionId: string,
    subscriptionIds: string[],
    at: Date,
  ): Promise<{
    amount: number;
    packId: string | null;
    sessionId: string | null;
  } | null> {
    const atMs = at.getTime();
    const sessionKey = sql`${creditTransactions.metadata}->>'sessionId'`;
    const [grant] = await db
      .select({
        amount: creditTransactions.amount,
        packId: creditTransactions.packId,
        sessionId: sql<string | null>`${sessionKey}`,
      })
      .from(creditTransactions)
      .where(
        and(
          eq(creditTransactions.walletId, walletId),
          eq(creditTransactions.type, CreditTransactionType.SUBSCRIPTION),
          or(
            ...subscriptionIds.map(
              (id) =>
                sql`starts_with(${sessionKey}, ${subscriptionRenewalSessionKeyPrefix(id)})`,
            ),
          ),
          gte(
            creditTransactions.createdAt,
            new Date(atMs - UNMAPPED_SUBSCRIPTION_MATCH_MS),
          ),
          lte(
            creditTransactions.createdAt,
            new Date(atMs + UNMAPPED_SUBSCRIPTION_MATCH_MS),
          ),
          sql`NOT EXISTS (SELECT 1 FROM ${paymentTransactions} WHERE ${paymentTransactions.id} <> ${transactionId} AND (${paymentTransactions.providerSessionId} = ${sessionKey} OR ${paymentTransactions.providerInvoiceId} = substring(${creditTransactions.metadata}->>'grantKey' FROM ${PAID_INVOICE_GRANT_PREFIX.length + 1})))`,
        ),
      )
      .orderBy(
        desc(
          sql`-ABS(EXTRACT(EPOCH FROM ${creditTransactions.createdAt}) - ${atMs / 1000})`,
        ),
      )
      .limit(1);
    return grant ?? null;
  }

  /**
   * The subscription credit grant closest to `at` (within
   * UNMAPPED_SUBSCRIPTION_MATCH_MS).
   */
  private static async nearestSubscriptionGrant(
    walletId: string,
    at: Date,
  ): Promise<{ id: string; amount: number; packId: string | null } | null> {
    const atMs = at.getTime();
    const [grant] = await db
      .select({
        id: creditTransactions.id,
        amount: creditTransactions.amount,
        packId: creditTransactions.packId,
      })
      .from(creditTransactions)
      .where(
        and(
          eq(creditTransactions.walletId, walletId),
          eq(creditTransactions.type, CreditTransactionType.SUBSCRIPTION),
          gte(
            creditTransactions.createdAt,
            new Date(atMs - UNMAPPED_SUBSCRIPTION_MATCH_MS),
          ),
          lte(
            creditTransactions.createdAt,
            new Date(atMs + UNMAPPED_SUBSCRIPTION_MATCH_MS),
          ),
        ),
      )
      .orderBy(
        desc(
          sql`-ABS(EXTRACT(EPOCH FROM ${creditTransactions.createdAt}) - ${atMs / 1000})`,
        ),
      )
      .limit(1);
    return grant ?? null;
  }
}
