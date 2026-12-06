/**
 * Payment Repository
 * Handles webhook routing, transaction management, and Stripe-specific admin tools
 */

import "server-only";

import { and, desc, eq, inArray, ne, or, sql } from "drizzle-orm";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import type Stripe from "stripe";

/** Extracted from Stripe.Checkout.SessionCreateParams - TS6 can't resolve merged class/namespace */
type StripeCheckoutSessionCreateParams = NonNullable<
  Parameters<Stripe["checkout"]["sessions"]["create"]>[0]
>;
type StripeCheckoutPaymentMethodType = NonNullable<
  StripeCheckoutSessionCreateParams["allowed_payment_method_types"]
>[number];
type StripeCheckoutMode = NonNullable<
  StripeCheckoutSessionCreateParams["mode"]
>;

/**
 * Map our CheckoutMode enum values to Stripe's mode parameter.
 * Our enums use i18n key patterns like "enums.checkoutMode.payment".
 */
const CHECKOUT_MODE_TO_STRIPE: Record<
  typeof CheckoutModeValue,
  StripeCheckoutMode
> = {
  [CheckoutMode.PAYMENT]: "payment",
  [CheckoutMode.SUBSCRIPTION]: "subscription",
  [CheckoutMode.SETUP]: "setup",
};

/**
 * Map our PaymentMethodType enum values to Stripe's allowed_payment_method_types parameter.
 * Our enums use i18n key patterns like "enums.paymentMethodType.card".
 */
const PAYMENT_METHOD_TO_STRIPE: Record<
  typeof PaymentMethodTypeValue,
  StripeCheckoutPaymentMethodType
> = {
  [PaymentMethodType.CARD]: "card",
  [PaymentMethodType.BANK_TRANSFER]: "customer_balance",
  [PaymentMethodType.PAYPAL]: "paypal",
  [PaymentMethodType.APPLE_PAY]: "card",
  [PaymentMethodType.GOOGLE_PAY]: "card",
  [PaymentMethodType.SEPA_DEBIT]: "sepa_debit",
};

import { coreEnv } from "next-vibe/core/env";
import {
  type CountryLanguage,
  CurrenciesArr,
} from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { VibeMode } from "next-vibe/env/env-util";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { users } from "next-vibe/identity/user/db";
import type { EndpointLogger } from "next-vibe/logger/types";

import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";

import { subscriptions } from "../subscription/db";
import { ensureCheckoutTransaction } from "./checkout/transaction";
import { paymentTransactions, paymentWebhooks } from "./db";
import type {
  PaymentGetResponseOutput,
  PaymentPostRequestOutput,
  PaymentPostResponseOutput,
} from "./definition";
import {
  CheckoutMode,
  type CheckoutModeValue,
  PaymentMethodType,
  type PaymentMethodTypeValue,
  PaymentProvider,
  type PaymentProviderValue,
  PaymentStatus,
} from "./enum";
import type { PaymentT } from "./i18n";
import { scopedTranslation } from "./i18n";
import type {
  PaymentInvoiceRequestOutput,
  PaymentInvoiceResponseOutput,
} from "./invoice/definition";
import { minorToDecimal } from "./money";
import type {
  PaymentPortalRequestOutput,
  PaymentPortalResponseOutput,
} from "./portal/definition";
import { stripeAdminTools } from "./providers/stripe/admin";
import { StripeProvider } from "./providers/stripe/repository";
import type {
  CreditPackCheckoutSession,
  WebhookData,
  WebhookEvent,
} from "./providers/types";
import { PROVIDER_SUBSCRIPTION_STATE_EVENT } from "./providers/whop/events";
import type {
  PaymentRefundRequestOutput,
  PaymentRefundResponseOutput,
} from "./refund/definition";

/** Provider metadata without unset keys (what a payment row stores). */
function definedMetadata(
  metadata: WebhookData["metadata"] | undefined,
): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(metadata ?? {})) {
    if (value !== undefined) {
      result[key] = value;
    }
  }
  return result;
}

export class PaymentRepository {
  static async createPaymentSession(
    data: PaymentPostRequestOutput,
    user: JwtPayloadType,
    t: PaymentT,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<PaymentPostResponseOutput>> {
    if (coreEnv.NEXT_PUBLIC_VIBE_MODE === VibeMode.AGENT) {
      logger.info("Payment disabled in agent mode");
      return fail({
        message: t("errors.localMode"),
        errorType: ErrorResponseTypes.FORBIDDEN,
      });
    }

    try {
      // Payment endpoints require authenticated users with ID
      if (user.isPublic) {
        logger.error("payment.create.error.publicUserNotAllowed");
        return fail({
          message: t("errors.unauthorized.signInRequired"),
          errorType: ErrorResponseTypes.UNAUTHORIZED,
        });
      }

      logger.debug("Creating payment session", {
        userId: user.id,
        priceId: data.priceId,
        mode: data.mode,
      });

      // Get user information
      const [userRecord] = await db
        .select()
        .from(users)
        .where(eq(users.id, user.id))
        .limit(1);

      if (!userRecord) {
        logger.error("payment.create.error.userNotFound", { userId: user.id });
        return fail({
          message: t("create.errors.notFound.detail", { userId: user.id }),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }

      // Get or create Stripe customer (handles invalid test IDs)
      const { getPaymentProvider } = await import("./providers/index");
      const paymentProvider = getPaymentProvider(PaymentProvider.STRIPE);

      const customerResult = await paymentProvider.ensureCustomer(
        user.id,
        userRecord.email,
        userRecord.publicName,
        logger,
        locale,
      );

      if (!customerResult.success) {
        return customerResult;
      }

      const stripeCustomerId = customerResult.data.customerId;

      // Create Stripe checkout session
      const stripe = StripeProvider.getStripe();
      if (!stripe) {
        return fail({
          message: t("create.errors.server.stripeNotConfigured"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }
      // Map our enum values to Stripe API values via typed lookup tables
      const paymentMethodTypes = data.paymentMethodTypes?.map(
        (type) => PAYMENT_METHOD_TO_STRIPE[type],
      ) ?? ["card"];

      const modeValue = CHECKOUT_MODE_TO_STRIPE[data.mode];

      const sessionConfig: StripeCheckoutSessionCreateParams = {
        customer: stripeCustomerId,
        allowed_payment_method_types: paymentMethodTypes,
        mode: modeValue,
        success_url:
          data.successUrl || `${coreEnv.NEXT_PUBLIC_APP_URL}/payment/success`,
        cancel_url:
          data.cancelUrl || `${coreEnv.NEXT_PUBLIC_APP_URL}/payment/cancel`,
        line_items: [
          {
            price: data.priceId,
            quantity: 1,
          },
        ],
        metadata: {
          userId: user.id,
        },
        allow_promotion_codes: true,
        billing_address_collection: "auto",
        customer_update: {
          address: "auto",
        },
      };

      const session = await stripe.checkout.sessions.create(sessionConfig);

      // Store transaction in database
      let transaction;
      try {
        transaction = await ensureCheckoutTransaction({
          userId: user.id,
          providerSessionId: session.id,
          amount: "0", // Will be updated via webhook
          currency: "USD", // Will be updated via webhook
          provider: PaymentProvider.STRIPE,
          mode: data.mode,
          metadata: null,
        });
      } catch (dbError) {
        // If DB insert fails, expire the Stripe session
        logger.error("Failed to store transaction, expiring Stripe session", {
          sessionId: session.id,
          error: parseError(dbError),
        });
        await stripe.checkout.sessions.expire(session.id).catch(() => {
          // Ignore expiration errors
        });
        return fail({
          message: t("create.errors.server.detail", {
            error: parseError(dbError).message,
          }),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }

      logger.debug("Payment session created successfully", {
        sessionId: session.id,
        transactionId: transaction.id,
        priceId: data.priceId,
        mode: data.mode,
      });

      return success({
        priceId: data.priceId,
        mode: data.mode,
        sessionUrl: session.url || "",
        sessionId: session.id,
        message: t("success.sessionCreated"),
      });
    } catch (error) {
      const parsedError = parseError(error);
      logger.error("payment.create.error.failed", {
        error: parsedError.message,
        userId: user.id,
        priceId: data.priceId,
      });

      return fail({
        message: t("create.errors.server.detail", {
          error: parsedError.message,
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  static async getPaymentInfo(
    user: JwtPayloadType,
    t: PaymentT,
    logger: EndpointLogger,
  ): Promise<ResponseType<PaymentGetResponseOutput>> {
    if (user.isPublic) {
      return fail({
        message: t("errors.unauthorized.signInRequired"),
        errorType: ErrorResponseTypes.UNAUTHORIZED,
      });
    }

    try {
      const transactions = await db
        .select({
          id: paymentTransactions.id,
          amount: paymentTransactions.amount,
          currency: paymentTransactions.currency,
          status: paymentTransactions.status,
          provider: paymentTransactions.provider,
          mode: paymentTransactions.mode,
          createdAt: paymentTransactions.createdAt,
        })
        .from(paymentTransactions)
        .where(eq(paymentTransactions.userId, user.id))
        .orderBy(
          desc(paymentTransactions.createdAt),
          desc(paymentTransactions.id),
        )
        .limit(10);

      return success({
        mode: transactions[0]?.mode,
        transactions: transactions.map((transaction) => {
          // The admin checkout can start at 0 USD until the provider confirms.
          const unconfirmedAmount =
            Number(transaction.amount) === 0 &&
            transaction.status !== PaymentStatus.SUCCEEDED &&
            transaction.status !== PaymentStatus.REFUNDED;
          return {
            ...transaction,
            amount: unconfirmedAmount ? null : transaction.amount,
            currency: unconfirmedAmount ? null : transaction.currency,
            createdAt: transaction.createdAt.toISOString(),
          };
        }),
        message: t("success.infoRetrieved"),
      });
    } catch (error) {
      logger.error("payment.get.error.failed", {
        error: parseError(error).message,
      });
      return fail({
        message: t("get.summary.error"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  static async createInvoice(
    userId: string,
    data: PaymentInvoiceRequestOutput,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<ResponseType<PaymentInvoiceResponseOutput>> {
    return stripeAdminTools.createInvoice(userId, data, locale, logger);
  }

  static async createCustomerPortal(
    userId: string,
    data: PaymentPortalRequestOutput,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<ResponseType<PaymentPortalResponseOutput>> {
    const { t } = scopedTranslation.scopedT(locale);
    // Get user's subscription to determine provider
    const subscription = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, userId))
      .orderBy(desc(subscriptions.createdAt))
      .limit(1);

    if (!subscription[0]) {
      logger.error("No subscription found for user", { userId });
      return fail({
        message: t("errors.notFound.title"),
        errorType: ErrorResponseTypes.NOT_FOUND,
      });
    }

    // Route to correct provider
    if (subscription[0].provider === PaymentProvider.NOWPAYMENTS) {
      // For NOWPayments, return info that they manage via email
      return success({
        success: true,
        customerPortalUrl: null,
        message:
          "NOWPayments subscriptions are managed via email. Please check your inbox for payment links and subscription details.",
      });
    }

    if (subscription[0].provider === PaymentProvider.WHOP) {
      // Whop hosts card updates, receipts and cancellation per membership.
      const { WhopProvider, WHOP_ORDERS_URL } =
        await import("./providers/whop/repository");
      const membershipId = subscription[0].providerSubscriptionId;
      return success({
        success: true,
        customerPortalUrl: membershipId
          ? await new WhopProvider().getManageUrl(membershipId)
          : WHOP_ORDERS_URL,
        message: null,
      });
    }

    // Default to Stripe portal
    return stripeAdminTools.createCustomerPortal(userId, data, locale, logger);
  }

  static async createRefund(
    userId: string,
    data: PaymentRefundRequestOutput,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<ResponseType<PaymentRefundResponseOutput>> {
    return stripeAdminTools.createRefund(userId, data, locale, logger);
  }

  static async handleWebhook(
    body: string,
    signature: string,
    locale: CountryLanguage,
    logger: EndpointLogger,
    provider: typeof PaymentProviderValue = PaymentProvider.STRIPE,
  ): Promise<ResponseType<{ received: boolean }>> {
    const { t } = scopedTranslation.scopedT(locale);
    try {
      logger.debug("Processing webhook", {
        provider,
      });

      // Import the appropriate payment provider
      const { getPaymentProvider } = await import("./providers/index");
      const paymentProvider = getPaymentProvider(provider);

      // Verify webhook signature using provider
      const verificationResult = await paymentProvider.verifyWebhook(
        body,
        signature,
        logger,
        locale,
      );

      if (!verificationResult.success) {
        logger.error("Webhook verification failed", {
          provider,
          errorKey: verificationResult.errorType.errorKey,
        });
        return fail({
          message: t("errors.webhookVerificationFailed", {
            error: verificationResult.message,
          }),
          errorType: ErrorResponseTypes.BAD_REQUEST,
        });
      }

      return await this.processVerifiedEvent(
        verificationResult.data,
        body,
        locale,
        logger,
        provider,
      );
    } catch (error) {
      const parsedError = parseError(error);
      logger.error("payment.webhook.error.processingFailed", {
        error: parsedError.message,
      });

      return fail({
        message: t("errors.server.detail", { error: parsedError.message }),
        errorType: ErrorResponseTypes.BAD_REQUEST,
      });
    }
  }

  /**
   * Runs one VERIFIED provider event through the handlers. Signed webhooks
   * come in via handleWebhook; NOWPayments reconciliation feeds payments it
   * fetched itself with the provider API key through here too, so both paths
   * grant credits and book finance events identically (same event id, same
   * idempotency row).
   */
  static async processVerifiedEvent(
    event: WebhookEvent,
    body: string,
    locale: CountryLanguage,
    logger: EndpointLogger,
    provider: typeof PaymentProviderValue,
  ): Promise<ResponseType<{ received: boolean }>> {
    const { t } = scopedTranslation.scopedT(locale);
    try {
      if (provider === PaymentProvider.NOWPAYMENTS) {
        // Keep the payment id (every status) so the payment can be checked
        // against the provider API later. Never blocks fulfilment.
        try {
          const { nowPaymentsRecordFromEvent, recordNowPaymentsPayment } =
            await import("./providers/nowpayments/payment-record");
          const record = nowPaymentsRecordFromEvent(event);
          if (record) {
            const recorded = await recordNowPaymentsPayment(record);
            if (!recorded) {
              logger.warn("NOWPayments payment has no checkout row", {
                invoiceId: record.invoiceId,
                paymentId: record.paymentId,
              });
            }
          }
        } catch (recordError) {
          logger.error("NOWPayments payment id could not be stored", {
            error: parseError(recordError),
            eventId: event.id,
          });
        }
      }

      const withheld =
        provider === PaymentProvider.NOWPAYMENTS &&
        (await (
          await import("./providers/nowpayments/checkout-policy")
        ).withholdNowPaymentsEvent(event, logger));

      logger.debug("Webhook verified", {
        eventType: event.type,
        eventId: event.id,
        provider,
      });

      // Atomic idempotency: insert-or-update in one operation.
      // - New event: inserts with processed=false, returns row → process it.
      // - Already processed (processed=true): conflict, WHERE excludes it → no row → skip.
      // - Previously failed (processed=false): conflict, WHERE matches → updates data, returns row → retry.
      // This allows Stripe retriggers to reprocess webhooks that failed on previous attempts.
      const [webhookRow] = await db
        .insert(paymentWebhooks)
        .values({
          providerEventId: event.id,
          eventType: event.type,
          processed: false,
          data: body,
        })
        .onConflictDoUpdate({
          target: paymentWebhooks.providerEventId,
          set: { data: body },
          where: eq(paymentWebhooks.processed, false),
        })
        .returning({ id: paymentWebhooks.id });

      if (!webhookRow) {
        // Either already processed or being processed by another request
        logger.debug("Webhook already recorded, skipping", {
          eventId: event.id,
        });
        await this.captureAndPostAccounting(
          provider,
          body,
          event,
          withheld,
          logger,
          locale,
        );
        return success({ received: true });
      }

      // Handle different event types
      // Provider already extracted the data object (e.g., Stripe's event.data.object)
      const eventData = event.data;

      switch (withheld ? "nowpayments.withheld" : event.type) {
        case "nowpayments.withheld":
          break;
        case "checkout.session.completed":
        case "checkout.session.async_payment_succeeded": {
          if (
            event.type === "checkout.session.completed" &&
            eventData.payment_status === "unpaid"
          ) {
            logger.info("Checkout completed, payment still settling", {
              sessionId: eventData.id,
            });
            break;
          }
          const { isErpInvoiceWebhook, settleErpInvoiceFromStripeWebhook } =
            await import("./invoice/stripe-checkout");
          if (isErpInvoiceWebhook(eventData)) {
            const settled = await settleErpInvoiceFromStripeWebhook(
              eventData,
              logger,
            );
            if (!settled.success) {
              return settled;
            }
            break;
          }
          const checkout = await this.handleCheckoutSessionCompleted(
            eventData,
            logger,
            locale,
            provider,
          );
          if (!checkout.success) {
            return checkout;
          }
          break;
        }
        case "checkout.session.async_payment_failed":
          await this.handleCheckoutSessionExpired(
            eventData,
            logger,
            PaymentStatus.FAILED,
          );
          break;
        case "payment_intent.succeeded":
          await this.handlePaymentSucceeded(eventData, logger);
          break;
        case "payment_intent.payment_failed":
          await this.handlePaymentFailed(eventData, logger, provider);
          break;
        case "invoice.payment_succeeded":
        case "invoice.paid": {
          // Stripe sends both events for every paid invoice, often within
          // milliseconds: the renewal record is keyed by invoice id, so the
          // pair (and any retry) books the payment and its commission once.
          // On failure the event stays unprocessed and Stripe retries.
          const renewal = await this.handleInvoicePaymentSucceeded(
            eventData,
            logger,
            locale,
            provider,
          );
          if (!renewal.success) {
            return fail({
              message: t("errors.server.detail", { error: renewal.message }),
              errorType: ErrorResponseTypes.INTERNAL_ERROR,
              cause: renewal,
            });
          }
          break;
        }
        case "invoice_payment.paid":
          // Carries the payment intent the invoice itself no longer has:
          // link it so a later refund/dispute maps to the payment.
          if (eventData.invoice && eventData.payment_intent) {
            const { PaymentRenewalRepository } =
              await import("./renewal/renewal");
            await PaymentRenewalRepository.linkInvoicePaymentIntent(
              eventData.invoice,
              eventData.payment_intent,
              logger,
            );
          }
          break;
        case "invoice.payment_failed":
          await this.handleInvoicePaymentFailed(eventData, logger, locale);
          break;
        case "invoice.voided":
          await this.handleInvoiceVoided(eventData, logger, locale);
          break;
        case "customer.subscription.deleted":
          await this.handleSubscriptionDeleted(eventData, logger, locale);
          break;
        case "customer.subscription.updated":
          await this.handleSubscriptionUpdated(eventData, logger);
          break;
        case "checkout.session.expired":
          await this.handleCheckoutSessionExpired(
            eventData,
            logger,
            PaymentStatus.EXPIRED,
          );
          break;
        case "charge.refunded":
        case "charge.dispute.created":
        case "charge.dispute.funds_withdrawn":
        case "charge.dispute.closed": {
          // Money left (or came back) — revoke/restore what the payment granted.
          // On failure the event is NOT marked processed, so the provider
          // retries; the clawback itself is cumulative + idempotent.
          const reversal = await this.handleChargeReversal(
            event.type,
            eventData,
            provider,
            logger,
          );
          if (!reversal.success) {
            return fail({
              message: t("errors.server.detail", { error: reversal.message }),
              errorType: ErrorResponseTypes.INTERNAL_ERROR,
              cause: reversal,
            });
          }
          break;
        }
        case PROVIDER_SUBSCRIPTION_STATE_EVENT: {
          // Whop membership changes (activated, cancel at period end
          // flipped, deactivated): the payload is the full state.
          const { SubscriptionRepository } =
            await import("../subscription/repository");
          await SubscriptionRepository.handleProviderSubscriptionState(
            eventData,
            logger,
            locale,
          );
          break;
        }
        default:
          logger.debug("Unhandled webhook event type", {
            eventType: event.type,
          });
      }

      // Mark webhook as processed
      await db
        .update(paymentWebhooks)
        .set({ processed: true, processedAt: new Date() })
        .where(eq(paymentWebhooks.providerEventId, event.id));

      await this.captureAndPostAccounting(
        provider,
        body,
        event,
        withheld,
        logger,
        locale,
      );
      return success({ received: true });
    } catch (error) {
      const parsedError = parseError(error);
      logger.error("payment.webhook.error.processingFailed", {
        error: parsedError.message,
      });

      return fail({
        message: t("errors.server.detail", { error: parsedError.message }),
        errorType: ErrorResponseTypes.BAD_REQUEST,
      });
    }
  }

  private static async captureAndPostAccounting(
    provider: typeof PaymentProviderValue,
    body: string,
    event: WebhookEvent,
    withheld: boolean,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<void> {
    try {
      const { paymentAccountingEnv } = await import("./accounting/env");
      if (
        withheld ||
        paymentAccountingEnv.PAYMENT_ACCOUNTING_WEBHOOK_CAPTURE !== "true"
      ) {
        return;
      }
      const { captureVerifiedAccountingEvidence } =
        await import("./accounting/capture");
      const evidenceId = await captureVerifiedAccountingEvidence(
        provider,
        body,
        event,
      );
      if (evidenceId) {
        await this.postAccountingEvidence(evidenceId, logger, locale);
      } else if (
        provider === PaymentProvider.WHOP &&
        [
          "checkout.session.completed",
          "invoice.paid",
          "charge.refunded",
          "charge.dispute.closed",
        ].includes(event.type)
      ) {
        logger.warn(
          "Whop accounting capture skipped without verified merchant evidence",
          {
            eventType: event.type,
            eventId: event.id,
          },
        );
      }
    } catch (error) {
      logger.error("Verified payment accounting evidence could not be saved", {
        provider,
        eventType: event.type,
        eventId: event.id,
        error: parseError(error),
      });
    }
  }

  private static async postAccountingEvidence(
    evidenceId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<void> {
    try {
      const { SalesAccountingRepository } =
        await import("./accounting/repository");
      const { status } = await SalesAccountingRepository.postConfigured(
        evidenceId,
        logger,
        locale,
      );
      if (
        status !== "posted" &&
        status !== "alreadyPosted" &&
        status !== "feeNeedsBill"
      ) {
        logger.warn(
          "Verified accounting evidence is waiting for reconciliation",
          {
            evidenceId,
            status,
          },
        );
      }
    } catch (error) {
      logger.error("Verified accounting evidence could not be posted", {
        evidenceId,
        error: parseError(error),
      });
    }
  }

  /**
   * charge.refunded / charge.dispute.* (Stripe) and NOWPayments "refunded".
   * - refund: revoke the refunded share (amount_refunded / amount, cumulative)
   * - dispute created / funds withdrawn: revoke everything the payment granted
   * - dispute closed as won: restore what the dispute revoked
   */
  private static async handleChargeReversal(
    eventType: string,
    data: WebhookData,
    provider: typeof PaymentProviderValue,
    logger: EndpointLogger,
  ): Promise<ResponseType<void>> {
    const { PaymentClawbackRepository } = await import("./refund/clawback");
    const isNowPayments = provider === PaymentProvider.NOWPAYMENTS;
    const base = {
      paymentIntentId: isNowPayments ? null : (data.payment_intent ?? null),
      // NOWPayments: data.id is the invoice id = paymentTransactions.providerSessionId
      providerSessionId: isNowPayments ? data.id : null,
      // Only Stripe has a customer id column to fall back on.
      customerId:
        provider === PaymentProvider.STRIPE ? (data.customer ?? null) : null,
      chargeCreatedAt: data.created ? new Date(data.created * 1000) : null,
      sourceRef: data.id,
    };

    if (eventType === "charge.dispute.closed") {
      if (data.status !== "won") {
        logger.info("Dispute closed — credits stay revoked", {
          disputeId: data.id,
          status: data.status,
        });
        return success();
      }
      const restore = await PaymentClawbackRepository.restoreWonDispute(
        base,
        data.id,
        logger,
      );
      return restore.success ? success() : restore;
    }

    const isDispute = eventType.startsWith("charge.dispute.");
    const reversedFraction =
      isDispute || isNowPayments
        ? 1
        : data.amount && data.amount > 0
          ? (data.amount_refunded ?? data.amount) / data.amount
          : 1;

    const result = await PaymentClawbackRepository.reverseCharge(
      { ...base, kind: isDispute ? "dispute" : "refund", reversedFraction },
      logger,
    );
    return result.success ? success() : result;
  }

  private static async handlePaymentSucceeded(
    data: WebhookData,
    logger: EndpointLogger,
  ): Promise<void> {
    try {
      const paymentIntentId = data.id;

      // Update transaction status
      await db
        .update(paymentTransactions)
        .set({
          status: PaymentStatus.SUCCEEDED,
          updatedAt: new Date(),
        })
        .where(
          and(
            eq(paymentTransactions.providerPaymentIntentId, paymentIntentId),
            ne(paymentTransactions.status, PaymentStatus.REFUNDED),
          ),
        );

      logger.debug("Payment succeeded processed", {
        paymentIntentId,
      });
    } catch (error) {
      logger.error("Failed to process payment succeeded", {
        error: parseError(error),
      });
    }
  }

  /**
   * A charge attempt failed (card declined, bank refused, Radar block). Marks
   * the checkout row failed and keeps the provider's decline code + reason,
   * so the funnel can tell "declined" from "never paid". Whop keys the row by
   * checkout session (the payment id is only stored once paid); Stripe by
   * payment intent. A later successful retry on the same checkout still
   * completes it (checkout completion ignores the failed status).
   */
  private static async handlePaymentFailed(
    data: WebhookData,
    logger: EndpointLogger,
    provider: typeof PaymentProviderValue,
  ): Promise<void> {
    try {
      const paymentIntentId = data.id;
      const rowMatch = data.checkoutSessionId
        ? or(
            eq(paymentTransactions.providerPaymentIntentId, paymentIntentId),
            and(
              eq(paymentTransactions.provider, provider),
              eq(paymentTransactions.providerSessionId, data.checkoutSessionId),
            ),
          )
        : eq(paymentTransactions.providerPaymentIntentId, paymentIntentId);

      const updated = await db
        .update(paymentTransactions)
        .set({
          status: PaymentStatus.FAILED,
          failureCode: data.failureCode?.slice(0, 100) ?? null,
          failureMessage: data.failureMessage?.slice(0, 500) ?? null,
          updatedAt: new Date(),
        })
        .where(
          and(
            rowMatch,
            inArray(paymentTransactions.status, [
              PaymentStatus.PENDING,
              PaymentStatus.PROCESSING,
              PaymentStatus.EXPIRED,
              // A second declined attempt on the same checkout updates the reason.
              PaymentStatus.FAILED,
            ]),
          ),
        )
        .returning({ id: paymentTransactions.id });

      logger.info("Payment failed processed", {
        paymentIntentId,
        checkoutSessionId: data.checkoutSessionId ?? null,
        failureCode: data.failureCode ?? null,
        rowsUpdated: updated.length,
      });
    } catch (error) {
      logger.error("Failed to process payment failed", {
        error: parseError(error),
      });
    }
  }

  /**
   * Extract subscription ID from invoice webhook data.
   * Handles both direct `subscription` field and `parent.subscription_details` (Stripe API 2025-03-31+).
   */
  private static extractSubscriptionIdFromInvoice(
    data: WebhookData,
    logger: EndpointLogger,
  ): string | undefined {
    const invoiceId = data.id;

    // Try direct subscription field first
    if ("subscription" in data && data.subscription) {
      logger.info("Found subscription ID at root level", {
        invoiceId,
        subscriptionId: data.subscription,
      });
      return data.subscription;
    }

    // Try parent.subscription_details (Stripe API 2025-03-31+)
    if ("parent" in data && data.parent && typeof data.parent === "object") {
      logger.info("Parent object found in invoice", {
        invoiceId,
        parentKeys: Object.keys(data.parent),
      });

      if (
        "subscription_details" in data.parent &&
        data.parent.subscription_details &&
        typeof data.parent.subscription_details === "object"
      ) {
        const subDetails = data.parent.subscription_details;
        if (
          typeof subDetails === "object" &&
          subDetails !== null &&
          "subscription" in subDetails &&
          typeof subDetails.subscription === "string" &&
          subDetails.subscription.length > 0
        ) {
          logger.info("Found subscription ID in parent.subscription_details", {
            invoiceId,
            subscriptionId: subDetails.subscription,
          });
          return subDetails.subscription;
        }
      }
    }

    logger.warn(
      "No subscription ID found in invoice - skipping subscription processing",
      {
        invoiceId,
        dataKeys: Object.keys(data),
      },
    );
    return undefined;
  }

  private static async handleInvoicePaymentSucceeded(
    data: WebhookData,
    logger: EndpointLogger,
    locale: CountryLanguage,
    provider: typeof PaymentProviderValue,
  ): Promise<ResponseType<void>> {
    logger.info("Invoice payment succeeded - extracting subscription ID", {
      invoiceId: data.id,
      hasRootSubscription: "subscription" in data,
      hasParent: "parent" in data,
    });

    const subscriptionId = this.extractSubscriptionIdFromInvoice(data, logger);
    if (!subscriptionId) {
      return success();
    }

    if (data.status !== "paid") {
      return success();
    }
    const { PaymentRenewalRepository } = await import("./renewal/renewal");
    const recorded = await PaymentRenewalRepository.recordPaidRenewal(
      {
        invoiceId: data.id,
        paidAt: data.invoicePaidAt
          ? new Date(data.invoicePaidAt * 1000)
          : undefined,
        periodStart: data.billingPeriod
          ? new Date(data.billingPeriod.start * 1000)
          : undefined,
        periodEnd: data.billingPeriod
          ? new Date(data.billingPeriod.end * 1000)
          : undefined,
        subscriptionId,
        billingReason: data.billing_reason ?? null,
        amountPaidMinor: data.amount_paid ?? null,
        currency: data.currency ?? null,
        customerId: data.customer ?? null,
        paymentIntentId: data.payment_intent ?? null,
        // Whop renewals carry our checkout metadata: a membership no plan
        // row tracks (second membership) still finds its owner.
        providerOwner:
          provider === PaymentProvider.WHOP && data.metadata?.userId
            ? { userId: data.metadata.userId, provider }
            : null,
      },
      logger,
      locale,
    );
    if (!recorded.success || !recorded.data.transactionId) {
      return recorded.success ? success() : recorded;
    }
    const { SubscriptionRepository } =
      await import("../subscription/repository");
    return SubscriptionRepository.handleInvoicePaymentSucceeded(
      data,
      subscriptionId,
      logger,
      locale,
    );
  }

  private static async handleInvoicePaymentFailed(
    data: WebhookData,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<void> {
    try {
      const invoiceId = data.id;

      logger.info("Invoice payment failed - extracting subscription ID", {
        invoiceId,
        hasRootSubscription: "subscription" in data,
        hasParent: "parent" in data,
      });

      const subscriptionId = this.extractSubscriptionIdFromInvoice(
        data,
        logger,
      );

      if (!subscriptionId) {
        return;
      }

      // Subscription module handles its own business logic
      const { SubscriptionRepository } =
        await import("../subscription/repository");
      await SubscriptionRepository.handleInvoicePaymentFailed(
        data,
        subscriptionId,
        logger,
        locale,
      );
    } catch (error) {
      logger.error("Failed to process invoice payment failed", {
        error: parseError(error),
        invoiceId: data.id,
      });
    }
  }

  /**
   * Handle invoice.voided - revoke pre-granted credits if invoice is voided.
   * This can happen if Stripe voids an invoice (e.g., subscription changed before payment).
   */
  private static async handleInvoiceVoided(
    data: WebhookData,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<void> {
    try {
      const invoiceId = data.id;

      logger.info(
        "Invoice voided - checking for pre-granted credits to revoke",
        {
          invoiceId,
        },
      );

      const subscriptionId = this.extractSubscriptionIdFromInvoice(
        data,
        logger,
      );

      if (!subscriptionId) {
        return;
      }

      // Look up any credit pack that was pre-granted for this invoice's period
      // The renewalSessionKey is based on subscription ID + period end
      const { getPaymentProvider } = await import("./providers");

      const provider = getPaymentProvider(PaymentProvider.STRIPE);
      const subResult = await provider.retrieveSubscription(
        subscriptionId,
        logger,
        locale,
      );

      if (!subResult.success || !subResult.data.currentPeriodEnd) {
        logger.warn("Could not retrieve subscription for voided invoice", {
          invoiceId,
          subscriptionId,
        });
        return;
      }

      // Find and revoke the pre-granted credit pack
      const {
        creditPacks,
        creditWallets,
        creditTransactions: creditTxTable,
      } = await import("../credits/db");
      const { CreditTransactionType } = await import("../credits/enum");
      const { withTransaction } =
        await import("../vibe/database/utils/repository-helpers");

      const periodEndMs = subResult.data.currentPeriodEnd;
      const renewalKey = `renewal_${subscriptionId}_${periodEndMs}`;

      const [packToRevoke] = await db
        .select()
        .from(creditPacks)
        .where(sql`${creditPacks.metadata}->>'sessionId' = ${renewalKey}`)
        .limit(1);

      if (!packToRevoke || packToRevoke.remaining <= 0) {
        logger.info("No pre-granted credits to revoke for voided invoice", {
          invoiceId,
          renewalKey,
        });
        return;
      }

      await withTransaction(logger, async (tx) => {
        const [lockedPack] = await tx
          .select()
          .from(creditPacks)
          .where(eq(creditPacks.id, packToRevoke.id))
          .for("update")
          .limit(1);

        if (!lockedPack || lockedPack.remaining <= 0) {
          return;
        }

        const [wallet] = await tx
          .select()
          .from(creditWallets)
          .where(eq(creditWallets.id, lockedPack.walletId))
          .for("update")
          .limit(1);

        if (wallet) {
          await tx
            .update(creditWallets)
            .set({
              balance: sql`GREATEST(0, ${creditWallets.balance} - ${lockedPack.remaining})`,
              updatedAt: new Date(),
            })
            .where(eq(creditWallets.id, wallet.id));

          const [updated] = await tx
            .select({ balance: creditWallets.balance })
            .from(creditWallets)
            .where(eq(creditWallets.id, wallet.id));

          await tx.insert(creditTxTable).values({
            walletId: wallet.id,
            amount: -lockedPack.remaining,
            balanceAfter: updated?.balance ?? 0,
            type: CreditTransactionType.EXPIRY,
            packId: lockedPack.id,
            freePeriodId: wallet.freePeriodId,
            metadata: {
              expiredPackId: lockedPack.id,
              expiredAmount: lockedPack.remaining,
              originalAmount: lockedPack.originalAmount,
              packType: "subscription",
              expiredAt: new Date().toISOString(),
            },
          });
        }

        await tx.delete(creditPacks).where(eq(creditPacks.id, lockedPack.id));
      });

      logger.info("Revoked pre-granted credits for voided invoice", {
        invoiceId,
        subscriptionId,
        creditsRevoked: packToRevoke.remaining,
      });
    } catch (error) {
      logger.error("Failed to process voided invoice", {
        error: parseError(error),
        invoiceId: data.id,
      });
    }
  }

  /**
   * checkout.session.expired (never paid: EXPIRED) and
   * async_payment_failed (a delayed method failed: FAILED) close a still
   * open checkout row.
   */
  private static async handleCheckoutSessionExpired(
    data: WebhookData,
    logger: EndpointLogger,
    status: typeof PaymentStatus.EXPIRED | typeof PaymentStatus.FAILED,
  ): Promise<void> {
    try {
      const sessionId = data.id;

      await db
        .update(paymentTransactions)
        .set({
          status,
          updatedAt: new Date(),
        })
        .where(
          and(
            eq(paymentTransactions.providerSessionId, sessionId),
            inArray(paymentTransactions.status, [
              PaymentStatus.PENDING,
              PaymentStatus.PROCESSING,
            ]),
          ),
        );

      logger.info("Checkout session closed without payment", {
        sessionId,
        status,
      });
    } catch (error) {
      logger.error("Failed to process expired checkout session", {
        error: parseError(error),
        sessionId: data.id,
      });
    }
  }

  private static async handleCheckoutSessionCompleted(
    data: WebhookData,
    logger: EndpointLogger,
    locale: CountryLanguage,
    provider: typeof PaymentProviderValue,
  ): Promise<ResponseType<void>> {
    const { t } = scopedTranslation.scopedT(locale);
    try {
      const sessionId = data.id;
      const metadata =
        "metadata" in data && data.metadata && typeof data.metadata === "object"
          ? data.metadata
          : undefined;
      const type =
        metadata && typeof metadata === "object" && "type" in metadata
          ? String(metadata.type)
          : undefined;

      logger.debug(
        "Checkout session completed - routing to appropriate module",
        {
          sessionId,
          type,
        },
      );

      // Find transaction by session ID first - it holds the authoritative userId
      let [transaction] = await db
        .select()
        .from(paymentTransactions)
        .where(
          and(
            eq(paymentTransactions.provider, provider),
            eq(paymentTransactions.providerSessionId, sessionId),
          ),
        )
        .limit(1);

      const settledCurrency = CurrenciesArr.find(
        (code) => code === data.currency?.toUpperCase(),
      );
      const paid =
        settledCurrency &&
        typeof data.amount_total === "number" &&
        Number.isSafeInteger(data.amount_total)
          ? { amountMinor: data.amount_total, currency: settledCurrency }
          : undefined;
      if (!transaction && data.customer && paid) {
        const [owner] = await db
          .select({ id: users.id })
          .from(users)
          .where(
            provider === PaymentProvider.STRIPE
              ? eq(users.stripeCustomerId, data.customer)
              : eq(users.id, data.customer),
          )
          .limit(1);
        if (owner && (!metadata?.userId || owner.id === metadata.userId)) {
          transaction = await ensureCheckoutTransaction({
            userId: owner.id,
            provider,
            providerSessionId: sessionId,
            amount: minorToDecimal(paid.amountMinor),
            currency: paid.currency,
            mode:
              provider !== PaymentProvider.NOWPAYMENTS &&
              (data.subscription || type === "subscription")
                ? CheckoutMode.SUBSCRIPTION
                : CheckoutMode.PAYMENT,
            metadata: metadata ?? null,
          });
        }
      }
      if (!transaction) {
        logger.warn("No transaction found for checkout session", {
          sessionId,
        });
        return fail({
          message: t("errors.server.detail", {
            error: `Missing checkout transaction for ${sessionId}`,
          }),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }

      // Look up user's locale from DB - the transaction userId is the source of truth.
      // Null once the account was deleted (the row is kept for tax records).
      const transactionUserId = transaction.userId;
      const [userRecord] = transactionUserId
        ? await db
            .select({ locale: users.locale })
            .from(users)
            .where(eq(users.id, transactionUserId))
            .limit(1)
        : [];

      if (!userRecord || !transactionUserId) {
        logger.warn(
          "User not found for transaction - cannot process checkout",
          {
            sessionId,
            userId: transaction.userId,
          },
        );
        return fail({
          message: t("errors.server.detail", {
            error: `Missing checkout owner for ${sessionId}`,
          }),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }

      // A Whop checkout link can be paid more than once: each further
      // payment settles its own row (./providers/whop/checkout-payment.ts).
      let secondCheckoutPayment: {
        firstPaymentId: string | null;
        recordedNow: boolean;
      } | null = null;
      if (
        transaction.provider === PaymentProvider.WHOP &&
        data.payment_intent
      ) {
        const { claimWhopCheckoutPayment } =
          await import("./providers/whop/checkout-payment");
        const claim = await claimWhopCheckoutPayment({
          transaction,
          checkoutId: sessionId,
          paymentId: data.payment_intent,
          amount: paid ? minorToDecimal(paid.amountMinor) : transaction.amount,
          currency: paid?.currency ?? transaction.currency,
          metadata: definedMetadata(metadata),
        });
        transaction = claim.transaction;
        if (claim.secondPayment) {
          secondCheckoutPayment = {
            firstPaymentId: claim.firstPaymentId,
            recordedNow: claim.recordedNow,
          };
          logger.warn("Whop checkout paid more than once", {
            checkoutId: sessionId,
            paymentId: data.payment_intent,
            firstPaymentId: claim.firstPaymentId,
            transactionId: transaction.id,
            type,
          });
        }
      }

      const userLocale = userRecord.locale;
      const { t: creditsT } = creditsScopedTranslation.scopedT(userLocale);

      // Stripe's settled total includes discounts and local currency pricing.
      // NOWPayments checkouts store their fiat price when the invoice is opened.
      // Whop reports its merchant-currency subtotal. Keep the checkout price
      // when the webhook provides no amount in a supported currency.
      let settlement;
      if (transaction.provider === PaymentProvider.WHOP && paid) {
        settlement = {
          amount: minorToDecimal(paid.amountMinor),
          currency: paid.currency,
        };
      } else if (
        transaction.provider === PaymentProvider.STRIPE &&
        transaction.mode !== CheckoutMode.SETUP
      ) {
        if (!paid) {
          return fail({
            message: t("errors.server.detail", {
              error: `Missing or unsupported settlement amount/currency for ${sessionId}`,
            }),
            errorType: ErrorResponseTypes.INTERNAL_ERROR,
          });
        }
        settlement = {
          amount: minorToDecimal(paid.amountMinor),
          currency: paid.currency,
        };
      }

      let creditGrantPeriod: { startMs: number; endMs: number } | undefined;
      let duplicateMembership = false;
      // Route to appropriate module based on purchase type
      if (type === "credit_pack") {
        const { CreditRepository } = await import("../credits/repository");
        // Convert to provider-agnostic format
        const creditPackSession: CreditPackCheckoutSession = {
          // A second payment on the link is its own pack (money arrived twice).
          id: transaction.providerSessionId ?? sessionId,
          paid: settlement ? paid : undefined,
          metadata:
            metadata && typeof metadata === "object"
              ? Object.fromEntries(
                  Object.entries(metadata).map(([k, v]) => [k, String(v)]),
                )
              : undefined,
        };
        await CreditRepository.handleCreditPackPurchase(
          creditPackSession,
          logger,
          creditsT,
        );
      } else if (type === "subscription") {
        const { SubscriptionRepository } =
          await import("../subscription/repository");
        const granted = await SubscriptionRepository.handleSubscriptionCheckout(
          data,
          logger,
          userLocale,
          { sameCheckoutDuplicate: secondCheckoutPayment !== null },
        );
        duplicateMembership = granted?.duplicate === true;
        if (
          granted &&
          transaction.provider === PaymentProvider.WHOP &&
          metadata?.userId === transactionUserId
        ) {
          creditGrantPeriod = {
            startMs: granted.startMs,
            endMs: granted.endMs,
          };
        }
      } else {
        logger.debug("Unhandled checkout session type", {
          sessionId,
          type,
        });
      }

      // Update transaction status to SUCCEEDED. Store the payment intent so a
      // later charge.refunded / charge.dispute.* can be mapped back to it, and
      // the provider subscription: the first period's credits are keyed by it
      // (renewal_<subscription>_<periodEnd>), not by the checkout session.
      await db
        .update(paymentTransactions)
        .set({
          ...settlement,
          ...(data.subscription && {
            metadata: sql`COALESCE(${paymentTransactions.metadata}, '{}'::jsonb) || ${JSON.stringify(
              {
                subscriptionId: data.subscription,
                ...(creditGrantPeriod && { creditGrantPeriod }),
                ...(duplicateMembership && { duplicateMembership: true }),
              },
            )}::jsonb`,
          }),
          status: PaymentStatus.SUCCEEDED,
          providerPaymentIntentId: data.payment_intent,
          updatedAt: new Date(),
        })
        .where(
          and(
            eq(paymentTransactions.id, transaction.id),
            ne(paymentTransactions.status, PaymentStatus.REFUNDED),
          ),
        );

      logger.debug("Transaction status updated to succeeded", {
        transactionId: transaction.id,
        sessionId,
      });

      if (transaction.provider === PaymentProvider.WHOP) {
        const { closeWhopCheckouts } =
          await import("./providers/whop/checkout-payment");
        await closeWhopCheckouts(
          {
            userId: transactionUserId,
            paidCheckoutId: sessionId,
            subscription: type === "subscription",
          },
          logger,
        );
        // Plans alert from the subscription flow; a pack paid twice here.
        if (secondCheckoutPayment?.recordedNow && type !== "subscription") {
          const { sendPaymentAnomalyAlert } =
            await import("../subscription/duplicate-membership");
          await sendPaymentAnomalyAlert(
            {
              subject: `[unbottled payments] One Whop checkout paid twice (${transaction.amount} ${transaction.currency})`,
              body: [
                "A Whop checkout link was paid again. The second payment got its own credits (money arrived twice).",
                "",
                `User id:        ${transactionUserId}`,
                `Checkout:       ${sessionId}`,
                `First payment:  ${secondCheckoutPayment.firstPaymentId ?? "-"}`,
                `Second payment: ${data.payment_intent ?? "-"} (${transaction.amount} ${transaction.currency})`,
                "",
                "Decide in Whop: refund the second payment (the refund webhook revokes its credits) or keep it.",
              ].join("\n"),
            },
            logger,
          );
        }
      }

      // Subscription checkouts carry no payment intent, only the first
      // invoice: key the payment by it so invoice_payment.paid links the
      // intent and a refund of the first payment maps back to it.
      if (data.invoice) {
        const { PaymentRenewalRepository } = await import("./renewal/renewal");
        await PaymentRenewalRepository.linkCheckoutInvoice(
          transaction.id,
          data.invoice,
          logger,
        );
      }

      // Growth funnel: first payment (write-once on the user's journey)
      if (type === "subscription" || type === "credit_pack") {
        const { GrowthJourneyRepository } =
          await import("@/leads/growth/repository");
        const { FunnelStep, PaidKind } = await import("@/leads/growth/enum");
        await GrowthJourneyRepository.markStep(
          { userId: transactionUserId },
          FunnelStep.PAID,
          logger,
          type === "subscription" ? PaidKind.SUBSCRIPTION : PaidKind.PACK,
        );
      }

      // Referral commission is a share of the revenue this payment actually
      // brought in, not of the credits it granted (an annual plan grants one
      // month of credits but pays for twelve). Stripe reports what was charged
      // (after promotion codes) in amount_total; NOWPayments invoices are fixed
      // fiat amounts, stored on the transaction at checkout.
      const {
        productsRepository,
        ProductIds,
        getTierCredits,
        getTierProductForPlan,
      } = await import("../products/repository-client");
      const { checkoutRevenueUsdCents } =
        await import("../referral/commission");

      let grantedCredits = 0;
      if (type === "subscription") {
        const metaPlanId =
          metadata && typeof metadata === "object" && "planId" in metadata
            ? String(metadata.planId)
            : "";
        grantedCredits = getTierCredits(
          getTierProductForPlan(metaPlanId) ?? ProductIds.SUBSCRIPTION,
        );
      } else if (type === "credit_pack") {
        const metaTotalCredits =
          metadata && typeof metadata === "object" && "totalCredits" in metadata
            ? Number(metadata.totalCredits) || 0
            : 0;
        const quantity =
          metadata && typeof metadata === "object" && "quantity" in metadata
            ? Number(metadata.quantity) || 1
            : 1;
        grantedCredits =
          metaTotalCredits > 0
            ? metaTotalCredits
            : quantity *
              productsRepository.getProduct(ProductIds.CREDIT_PACK, userLocale)
                .credits;
      }

      if (type === "subscription" || type === "credit_pack") {
        const revenueUsdCents = checkoutRevenueUsdCents({
          amountTotalMinor: data.amount_total,
          amountTotalCurrency: data.currency,
          transactionAmount: transaction.amount,
          transactionCurrency: transaction.currency,
        });

        if (revenueUsdCents === null) {
          logger.error(
            "Referral payout skipped: payment currency has no USD rate - review manually",
            {
              transactionId: transaction.id,
              amountTotal: data.amount_total,
              sessionCurrency: data.currency,
              transactionAmount: transaction.amount,
              transactionCurrency: transaction.currency,
            },
          );
        } else {
          const { ReferralRepository } = await import("../referral/repository");
          await ReferralRepository.applyReferralPayoutOnPayment(
            transaction.id,
            transactionUserId,
            revenueUsdCents,
            logger,
            userLocale,
            grantedCredits > 0 ? grantedCredits : null,
          );
        }
      }
      return success();
    } catch (error) {
      logger.error("Failed to process checkout session completed", {
        error: parseError(error),
        sessionId: data.id,
      });
      return fail({
        message: t("errors.server.detail", {
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  private static async handleSubscriptionDeleted(
    data: WebhookData,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<void> {
    try {
      const subscriptionId = data.id;

      logger.debug("Subscription deleted - delegating to subscription module", {
        subscriptionId,
      });

      const { SubscriptionRepository } =
        await import("../subscription/repository");
      await SubscriptionRepository.handleSubscriptionCanceled(
        subscriptionId,
        logger,
        locale,
        data.cancellation,
      );
    } catch (error) {
      if (typeof error === "object" && error && "id" in error) {
        logger.error("Failed to process subscription deleted", {
          error: parseError(error),
          subscriptionId: String(error.id),
        });
      } else {
        logger.error("Failed to process subscription deleted", {
          error: parseError(error),
        });
      }
    }
  }

  private static async handleSubscriptionUpdated(
    data: WebhookData,
    logger: EndpointLogger,
  ): Promise<void> {
    try {
      logger.debug("Subscription updated - delegating to subscription module", {
        subscriptionId: data.id,
      });

      const { SubscriptionRepository } =
        await import("../subscription/repository");
      await SubscriptionRepository.handleSubscriptionUpdated(data.id, logger);
    } catch (error) {
      if (typeof error === "object" && error && "id" in error) {
        logger.error("Failed to process subscription updated", {
          error: parseError(error),
          subscriptionId: String(error.id),
        });
      } else {
        logger.error("Failed to process subscription updated", {
          error: parseError(error),
        });
      }
    }
  }
}
