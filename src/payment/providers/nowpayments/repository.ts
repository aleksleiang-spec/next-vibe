/**
 * NOWPayments Provider Implementation
 * Production-ready crypto payment provider with Stripe-compatible interface
 * Supports both one-time payments and recurring subscriptions
 */

import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";

import { and, eq, sql } from "drizzle-orm";
import { coreEnv } from "next-vibe/core/env";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import { users } from "next-vibe/identity/user/db";
import { httpCallerForLogger } from "next-vibe/logger/security-event";
import type { EndpointLogger } from "next-vibe/logger/types";
import { z } from "zod";

import { type Product, productsRepository } from "@/products/repository-client";

import { ensureCheckoutTransaction } from "../../checkout/transaction";
import { paymentInvoices, paymentTransactions } from "../../db";
import {
  CheckoutMode,
  InvoiceStatus,
  PaymentProvider as PaymentProviderEnum,
} from "../../enum";
import { paymentEnv } from "../../env";
import type {
  CheckoutSessionParams,
  CheckoutSessionResult,
  CustomerResult,
  PaymentProvider,
  WebhookEvent,
} from "../types";
import { scopedTranslation } from "./i18n";
import { checkCryptoAmount } from "./min-amounts";

/**
 * NOWPayments API Response Types
 */

// One-time payment invoice
interface NOWPaymentsInvoiceResponse {
  id: string;
  token_id: string;
  order_id: string;
  order_description: string;
  price_amount: string;
  price_currency: string;
  pay_currency?: string;
  ipn_callback_url?: string;
  invoice_url: string;
  success_url?: string;
  cancel_url?: string;
  partially_paid_url?: string;
  created_at: string;
  updated_at: string;
  is_fixed_rate?: boolean;
  is_fee_paid_by_user?: boolean;
}

// Subscription plan
interface NOWPaymentsSubscriptionPlan {
  id: number;
  title: string;
  interval_day: number; // Billing interval in days
  amount: number;
  currency: string;
  ipn_callback_url?: string;
  success_url?: string;
  cancel_url?: string;
  partially_paid_url?: string;
  created_at: string;
  updated_at: string;
}

// Email subscription (recurring payment)
interface NOWPaymentsSubscription {
  id: number;
  subscription_plan_id: number;
  email: string;
  status: "ACTIVE" | "INACTIVE" | "PAID" | "UNPAID" | "CANCELLED";
  is_active: boolean;
  created_at: string;
  updated_at: string;
  next_payment_date?: string;
}

interface NOWPaymentsPaymentStatus {
  payment_id: string;
  payment_status:
    | "waiting"
    | "confirming"
    | "confirmed"
    | "sending"
    | "partially_paid"
    | "finished"
    | "failed"
    | "refunded"
    | "expired";
  pay_address: string;
  price_amount: number;
  price_currency: string;
  pay_amount: number;
  pay_currency: string;
  order_id?: string;
  order_description?: string;
  ipn_callback_url?: string;
  created_at: string;
  updated_at: string;
  purchase_id: string;
  invoice_id?: string;
  outcome_amount?: number;
  outcome_currency?: string;
}

const webhookPayloadSchema = z.object({
  payment_id: z.union([z.string().min(1), z.number()]),
  invoice_id: z.union([z.string(), z.number()]).nullish(),
  subscription_id: z.number().nullish(),
  subscription_plan_id: z.number().nullish(),
  payment_status: z.string().min(1),
  order_id: z.string(),
  price_currency: z.string(),
  price_amount: z.number(),
  pay_currency: z.string().nullish(),
  pay_amount: z.union([z.string(), z.number()]).nullish(),
  actually_paid: z.union([z.string(), z.number()]).nullish(),
});

type NOWPaymentsWebhookPayload = z.infer<typeof webhookPayloadSchema>;

export class NOWPaymentsProvider implements PaymentProvider {
  private static readonly webhookJson = z.json();

  name = PaymentProviderEnum.NOWPAYMENTS;
  private apiUrl: string;

  constructor() {
    this.apiUrl = paymentEnv.NOWPAYMENTS_API_URL;
  }

  private isConfigured(): boolean {
    return !!(
      paymentEnv.NOWPAYMENTS_API_KEY && paymentEnv.NOWPAYMENTS_IPN_SECRET
    );
  }

  /**
   * Get authentication headers for NOWPayments API
   */
  private getAuthHeaders(): Record<string, string> {
    return {
      "x-api-key": paymentEnv.NOWPAYMENTS_API_KEY ?? "",
    };
  }

  /**
   * Ensures customer exists in the system
   * NOWPayments doesn't have a customer concept, so we use userId
   */
  async ensureCustomer(
    userId: string,
    email: string,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- Required by PaymentProvider interface
    _name: string | null,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<CustomerResult>> {
    const { t } = scopedTranslation.scopedT(locale);
    if (!this.isConfigured()) {
      return fail({
        message: t("errors.notConfigured.title"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
    try {
      const [user] = await db
        .select({ id: users.id })
        .from(users)
        .where(eq(users.id, userId))
        .limit(1);

      if (!user) {
        return fail({
          message: t("errors.userNotFound.detail", { userId }),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }

      logger.debug("NOWPayments: Using userId as customer identifier", {
        userId,
        email,
      });

      return success<CustomerResult>({
        customerId: userId,
      });
    } catch (error) {
      logger.error("Failed to ensure NOWPayments customer", {
        error: parseError(error),
        userId,
      });
      return fail({
        message: t("errors.customerCreationFailed.detail", {
          error: parseError(error).message,
          userId,
        }),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
  }

  /**
   * Creates a checkout session for crypto payment or subscription
   * Compatible with Stripe's interface but uses NOWPayments invoices/subscriptions
   */
  async createCheckoutSession(
    params: CheckoutSessionParams,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- Required by PaymentProvider interface
    _customerId: string,
    logger: EndpointLogger,
    callbackToken: string,
    locale: CountryLanguage,
  ): Promise<ResponseType<CheckoutSessionResult>> {
    const { t } = scopedTranslation.scopedT(locale);
    if (!this.isConfigured()) {
      return fail({
        message: t("errors.notConfigured.title"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
    try {
      logger.debug("Creating NOWPayments checkout session", {
        productId: params.productId,
        interval: params.interval,
        country: params.country,
        userId: params.userId,
      });

      // Get product pricing
      const product = productsRepository.getProduct(
        params.productId,
        params.locale,
        params.interval,
      );

      if (!product) {
        return fail({
          message: t("errors.productNotFound.detail", {
            productId: params.productId,
          }),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }

      // NOWPayments does not support recurring subscriptions API.
      // All intervals (month, year, one_time) are processed as one-time invoices.
      // The interval is encoded in metadata so the webhook can set the correct
      // currentPeriodEnd (30 days for month, 365 days for year).
      return this.createOneTimeCheckout(params, product, logger, callbackToken);
    } catch (error) {
      logger.error("Failed to create NOWPayments checkout session", {
        error: parseError(error),
        userId: params.userId,
      });
      return fail({
        message: t("errors.checkoutCreationFailed.detail", {
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
  }

  /**
   * Creates a one-time payment invoice
   */
  private async createOneTimeCheckout(
    params: CheckoutSessionParams,
    product: Product,
    logger: EndpointLogger,
    callbackToken: string,
  ): Promise<ResponseType<CheckoutSessionResult>> {
    const { t } = scopedTranslation.scopedT(params.locale);
    // Get quantity from metadata (defaults to 1 if not provided)
    const quantity = parseInt(params.metadata.quantity || "1", 10);
    const totalAmount = product.price * quantity;
    const totalCredits = product.credits * quantity;

    // The buyer picks the coin on the NOWPayments page. Refuse only amounts
    // below what every coin accepts (the page would offer nothing usable).
    const amountCheck = await checkCryptoAmount(
      { productId: params.productId, interval: params.interval, quantity },
      params.locale,
      logger,
    );
    if (!amountCheck.success) {
      return amountCheck;
    }

    // NOWPayments does not substitute {CHECKOUT_SESSION_ID} like Stripe does.
    // Strip the Stripe-specific placeholder - NOWPayments appends its own
    // NP_id query param to the success URL automatically.
    const successUrlWithoutPlaceholder = params.successUrl.replace(
      /[?&]session_id=\{CHECKOUT_SESSION_ID\}/,
      "",
    );

    const callbackDomain = paymentEnv.NOWPAYMENTS_CALLBACK_DOMAIN;
    const webhookBase = callbackDomain
      ? callbackDomain.replace(/\/$/, "")
      : coreEnv.NEXT_PUBLIC_APP_URL;

    const invoiceData = {
      price_amount: totalAmount,
      price_currency: product.currency.toLowerCase(),
      order_id: `${params.userId}_${Date.now()}`,
      order_description: `${params.productId} - ${totalCredits} credits`,
      ipn_callback_url: `${webhookBase}/api/${params.locale}/payment/providers/nowpayments/webhook`,
      success_url: successUrlWithoutPlaceholder,
      cancel_url: params.cancelUrl,
      is_fee_paid_by_user: true,
    };

    logger.info("Creating NOWPayments invoice with data", {
      invoiceData,
      apiUrl: this.apiUrl,
    });

    // oxlint-disable-next-line restricted/no-raw-fetch -- external API
    const response = await fetch(`${this.apiUrl}/invoice`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...this.getAuthHeaders(),
      },
      body: JSON.stringify(invoiceData),
    });

    if (!response.ok) {
      const errorText = await response.text();

      // Parse error response
      let errorDetails: { code?: string; message?: string } = {};
      try {
        errorDetails = JSON.parse(errorText);
      } catch {
        // If parsing fails, use raw error text
        errorDetails = { message: errorText };
      }

      logger.error("NOWPayments API error", {
        status: response.status,
        statusText: response.statusText,
        error: errorText,
        errorCode: errorDetails.code,
        errorMessage: errorDetails.message,
      });

      // Provide specific error messages for common issues
      if (errorDetails.code === "INVALID_API_KEY" || response.status === 403) {
        return fail({
          message: t("errors.invalidApiKey.detail"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }
      return fail({
        message: t("errors.invoiceCreationFailed.detail", { error: errorText }),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }

    const invoice: NOWPaymentsInvoiceResponse = await response.json();
    const checkoutMetadata = {
      ...params.metadata,
      nowpaymentsOrderId: invoiceData.order_id,
    };

    logger.debug("Created NOWPayments invoice - FULL RESPONSE");

    // Store invoice in database with callback token
    if (callbackToken) {
      try {
        await db.insert(paymentInvoices).values({
          userId: params.userId,
          providerInvoiceId: invoice.id,
          amount: totalAmount.toFixed(2),
          currency: product.currency,
          status: InvoiceStatus.DRAFT,
          invoiceUrl: invoice.invoice_url,
          callbackToken,
          metadata: checkoutMetadata,
        });

        logger.debug("Stored invoice in database", {
          invoiceId: invoice.id,
          userId: params.userId,
          callbackToken: callbackToken.slice(0, 8),
        });
      } catch (dbError) {
        logger.error("Failed to store invoice in database", {
          error: parseError(dbError),
          invoiceId: invoice.id,
        });
        // Continue anyway - webhook can still process the payment
      }
    }

    // Create payment transaction record for tracking and referral payouts
    try {
      await ensureCheckoutTransaction({
        userId: params.userId,
        providerSessionId: invoice.id,
        amount: totalAmount.toFixed(2),
        currency: product.currency,
        provider: PaymentProviderEnum.NOWPAYMENTS,
        mode: CheckoutMode.PAYMENT,
        metadata: checkoutMetadata,
      });

      logger.debug("Created payment transaction for NowPayments", {
        invoiceId: invoice.id,
        userId: params.userId,
      });
    } catch (txError) {
      logger.error("Failed to create payment transaction", {
        error: parseError(txError),
        invoiceId: invoice.id,
      });
      return fail({
        message: t("errors.checkoutCreationFailed.detail", {
          error: parseError(txError).message,
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }

    return success<CheckoutSessionResult>({
      sessionId: invoice.id,
      checkoutUrl: invoice.invoice_url,
      providerPriceId: invoice.price_amount,
      providerProductId: params.productId,
    });
  }

  /**
   * Verifies webhook signature using HMAC-SHA512
   * NOWPayments uses x-nowpayments-sig header for signature verification
   */
  async verifyWebhook(
    body: string,
    signature: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<WebhookEvent>> {
    const { t } = scopedTranslation.scopedT(locale);
    if (!this.isConfigured()) {
      return fail({
        message: t("errors.notConfigured.title"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
    try {
      logger.debug("Verifying NOWPayments webhook signature");

      const signatureBytes = /^[a-f0-9]{128}$/i.test(signature)
        ? Buffer.from(signature, "hex")
        : null;
      const parsed = signatureBytes
        ? NOWPaymentsProvider.readWebhookJson(body)
        : undefined;
      const calculatedSignature =
        parsed === undefined
          ? null
          : createHmac("sha512", paymentEnv.NOWPAYMENTS_IPN_SECRET ?? "")
              .update(
                JSON.stringify(NOWPaymentsProvider.sortWebhookJson(parsed)),
              )
              .digest();
      if (
        !signatureBytes ||
        !calculatedSignature ||
        !timingSafeEqual(signatureBytes, calculatedSignature)
      ) {
        const caller = httpCallerForLogger(logger);
        logger.error("NOWPayments webhook signature verification failed", {
          signatureShape: signatureBytes ? "sha512-hex" : "malformed",
          verificationFailure: !signatureBytes
            ? "malformed-signature"
            : parsed === undefined
              ? "invalid-json"
              : "signature-mismatch",
          ...(caller?.ipSource === "ha-edge" && {
            httpCaller: { ip: caller.ip, ipSource: caller.ipSource },
          }),
        });
        return fail({
          message: t("errors.webhookVerificationFailed.invalidSignature"),
          errorType: ErrorResponseTypes.BAD_REQUEST,
        });
      }

      const validated = webhookPayloadSchema.safeParse(parsed);
      if (!validated.success) {
        logger.error("NOWPayments verified webhook payload invalid", {
          fields: validated.error.issues.map((issue) => ({
            path: issue.path.join("."),
            code: issue.code,
          })),
        });
        return fail({
          message: t("errors.webhookVerificationFailed.detail", {
            error: "Unexpected NOWPayments IPN fields",
          }),
          errorType: ErrorResponseTypes.BAD_REQUEST,
        });
      }
      return success<WebhookEvent>(
        await this.buildWebhookEvent(validated.data, undefined, logger),
      );
    } catch (error) {
      logger.error("Failed to verify NOWPayments webhook", {
        error: parseError(error),
      });
      return fail({
        message: t("errors.webhookVerificationFailed.detail", {
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.BAD_REQUEST,
      });
    }
  }

  /**
   * Retrieves subscription information from NOWPayments
   */
  async retrieveSubscription(
    subscriptionId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<
    ResponseType<{
      userId: string;
      currentPeriodStart?: number;
      currentPeriodEnd?: number;
    }>
  > {
    const { t } = scopedTranslation.scopedT(locale);
    if (!this.isConfigured()) {
      return fail({
        message: t("errors.notConfigured.title"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
    try {
      // oxlint-disable-next-line restricted/no-raw-fetch -- external API
      const response = await fetch(
        `${this.apiUrl}/subscriptions/${subscriptionId}`,
        {
          method: "GET",
          headers: {
            ...this.getAuthHeaders(),
          },
        },
      );

      if (!response.ok) {
        const errorText = await response.text();
        logger.error("NOWPayments subscription retrieval error", {
          status: response.status,
          error: errorText,
          subscriptionId,
        });
        return fail({
          message: t("errors.subscriptionRetrievalFailed.detail", {
            error: errorText,
          }),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }

      const subscription: NOWPaymentsSubscription = await response.json();

      // Get the subscription plan to determine billing interval
      // oxlint-disable-next-line restricted/no-raw-fetch -- external API
      const planResponse = await fetch(
        `${this.apiUrl}/subscriptions/plans/${subscription.subscription_plan_id}`,
        {
          method: "GET",
          headers: {
            ...this.getAuthHeaders(),
          },
        },
      );

      if (!planResponse.ok) {
        logger.warn("Could not retrieve subscription plan", {
          planId: subscription.subscription_plan_id,
        });
      }

      const plan: NOWPaymentsSubscriptionPlan | null = planResponse.ok
        ? await planResponse.json()
        : null;

      // Calculate period dates
      const createdAt = new Date(subscription.created_at).getTime();
      const intervalMs = plan
        ? plan.interval_day * 24 * 60 * 60 * 1000
        : 30 * 24 * 60 * 60 * 1000;
      const currentPeriodStart = createdAt;
      const currentPeriodEnd = subscription.next_payment_date
        ? new Date(subscription.next_payment_date).getTime()
        : createdAt + intervalMs;

      logger.debug("Retrieved NOWPayments subscription", {
        subscriptionId,
        status: subscription.status,
        isActive: subscription.is_active,
        currentPeriodStart,
        currentPeriodEnd,
      });

      // Extract userId from email or metadata (depends on implementation)
      // For now, we'll need to look up in our database
      const userId = ""; // This needs to be populated from DB lookup

      return success({
        userId,
        currentPeriodStart,
        currentPeriodEnd,
      });
    } catch (error) {
      logger.error("Failed to retrieve NOWPayments subscription", {
        error: parseError(error),
        subscriptionId,
      });
      return fail({
        message: t("errors.subscriptionRetrievalFailed.detail", {
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
  }

  /**
   * Cancels a NOWPayments subscription (deletes recurring payment)
   */
  async cancelSubscription(
    subscriptionId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
    // NOWPayments email subscriptions only know "delete"; plans bought as
    // one-off invoices simply run out at their period end.
    // oxlint-disable-next-line no-unused-vars
    _atPeriodEnd: boolean,
  ): Promise<ResponseType<void>> {
    const { t } = scopedTranslation.scopedT(locale);
    if (!this.isConfigured()) {
      return fail({
        message: t("errors.notConfigured.title"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
    try {
      // oxlint-disable-next-line restricted/no-raw-fetch -- external API
      const response = await fetch(
        `${this.apiUrl}/subscriptions/${subscriptionId}`,
        {
          method: "DELETE",
          headers: {
            ...this.getAuthHeaders(),
          },
        },
      );

      if (!response.ok) {
        const errorText = await response.text();
        logger.error("NOWPayments subscription cancellation error", {
          status: response.status,
          error: errorText,
          subscriptionId,
        });
        return fail({
          message: t("errors.subscriptionCancellationFailed.detail", {
            error: errorText,
          }),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }

      logger.info("Canceled NOWPayments subscription", { subscriptionId });

      return success();
    } catch (error) {
      logger.error("Failed to cancel NOWPayments subscription", {
        error: parseError(error),
        subscriptionId,
      });
      return fail({
        message: t("errors.subscriptionCancellationFailed.detail", {
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
  }

  private static readWebhookJson(
    body: string,
  ): z.output<typeof NOWPaymentsProvider.webhookJson> | undefined {
    try {
      const parsed = NOWPaymentsProvider.webhookJson.safeParse(
        JSON.parse(body),
      );
      return parsed.success ? parsed.data : undefined;
    } catch {
      return undefined;
    }
  }

  /** NOWPayments signs compact JSON with alphabetically ordered keys. */
  private static sortWebhookJson(
    value: z.output<typeof NOWPaymentsProvider.webhookJson>,
  ): z.output<typeof NOWPaymentsProvider.webhookJson> {
    if (Array.isArray(value)) {
      return value.map(NOWPaymentsProvider.sortWebhookJson);
    }
    if (value === null || typeof value !== "object") {
      return value;
    }
    return Object.fromEntries(
      Object.keys(value)
        .toSorted()
        .map((key) => [
          key,
          NOWPaymentsProvider.sortWebhookJson(value[key] ?? null),
        ]),
    );
  }

  /**
   * One event shape for a signed IPN and for a payment fetched from the API,
   * so reconciliation runs through the exact same handlers (same event id,
   * so the shared idempotency row also dedupes an IPN against a reconcile).
   * `fallbackInvoiceId`: the invoice we already know for a fetched payment.
   */
  private async buildWebhookEvent(
    payload: NOWPaymentsWebhookPayload,
    fallbackInvoiceId: string | undefined,
    logger: EndpointLogger,
  ): Promise<WebhookEvent> {
    const paymentId = payload.payment_id.toString();
    let invoiceId = payload.invoice_id
      ? payload.invoice_id.toString()
      : fallbackInvoiceId;
    if (!invoiceId) {
      const [checkout] = await db
        .select({ invoiceId: paymentTransactions.providerSessionId })
        .from(paymentTransactions)
        .where(
          and(
            eq(paymentTransactions.provider, PaymentProviderEnum.NOWPAYMENTS),
            sql`${paymentTransactions.metadata}->>'nowpaymentsOrderId' = ${payload.order_id}`,
          ),
        )
        .limit(1);
      invoiceId = checkout?.invoiceId ?? undefined;
    }

    logger.debug("NOWPayments webhook verified", {
      paymentId,
      paymentStatus: payload.payment_status,
      orderId: payload.order_id,
      subscriptionId: payload.subscription_id,
    });

    // Map NOWPayments status to generic event type
    const eventType = this.mapPaymentStatusToEventType(
      payload.payment_status,
      !!payload.subscription_id,
    );

    // Determine payment type from metadata or subscription presence
    const paymentType = payload.subscription_id
      ? "subscription"
      : "credit_pack";

    // Retrieve stored invoice metadata from database
    let storedMetadata: Record<string, string> = {};
    if (invoiceId) {
      try {
        const [invoice] = await db
          .select()
          .from(paymentInvoices)
          .where(eq(paymentInvoices.providerInvoiceId, invoiceId))
          .limit(1);

        if (invoice?.metadata && typeof invoice.metadata === "object") {
          storedMetadata = Object.fromEntries(
            Object.entries(invoice.metadata).map(([k, v]) => [k, String(v)]),
          );
          logger.debug("Retrieved stored invoice metadata", {
            invoiceId,
            metadata: storedMetadata,
          });
        }
      } catch (dbError) {
        logger.error("Failed to retrieve invoice metadata", {
          error: parseError(dbError),
          invoiceId,
        });
        // Continue without stored metadata
      }
    }

    // Merge webhook payload metadata with stored metadata.
    // Stored metadata takes precedence for `type` - e.g. subscription purchases
    // use one-time invoices so payload.subscription_id is absent, but the stored
    // metadata already has type:"subscription" set at checkout creation time.
    const mergedMetadata = {
      userId: payload.order_id.split("_")[0], // Extract userId from order_id
      orderId: payload.order_id,
      paymentId,
      // Persisted on the checkout row by the shared webhook handler so a
      // payment can be reconciled later (GET /v1/payment/{paymentId}).
      invoiceId,
      paymentStatus: payload.payment_status,
      payCurrency: payload.pay_currency ?? undefined,
      payAmount: payload.pay_amount?.toString(),
      actuallyPaid: payload.actually_paid?.toString(),
      subscriptionId: payload.subscription_id?.toString(),
      subscriptionPlanId: payload.subscription_plan_id?.toString(),
      type: paymentType,
      ...storedMetadata, // Stored metadata wins (preserves type, planId, billingInterval, etc.)
    };

    // Return standardized webhook event
    return {
      // One IPN per status change shares the same payment_id — key the
      // idempotency row on id+status, or a later "refunded" (or "finished"
      // after "waiting") would be skipped as already processed.
      id: `${paymentId}_${payload.payment_status}`,
      type: eventType,
      data: {
        id: invoiceId ?? paymentId,
        // Lets failed payments find the checkout row by provider session.
        checkoutSessionId: invoiceId,
        metadata: mergedMetadata,
        customer: payload.order_id.split("_")[0],
        currency: payload.price_currency,
        amount_total: Math.round(payload.price_amount * 100), // Convert to cents
      },
    };
  }

  /**
   * Fetch one payment from the NOWPayments API (our key only authenticates
   * GET /v1/payment/{id}) and shape it exactly like a signed IPN, so the
   * caller can feed it to the same webhook handlers. The invoice the API
   * reports must match the checkout row we reconcile.
   */
  async fetchPaymentEvent(
    paymentId: string,
    expectedInvoiceId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<{ event: WebhookEvent; body: string }>> {
    const { t } = scopedTranslation.scopedT(locale);
    const fetched = await this.getPaymentStatus(
      paymentId,
      logger,
      locale,
      expectedInvoiceId,
    );
    if (!fetched.success) {
      return fail({
        message: fetched.message,
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        cause: fetched,
      });
    }
    const parsed = webhookPayloadSchema.safeParse(fetched.data);
    if (!parsed.success) {
      logger.error("Unexpected NOWPayments payment fields", {
        paymentId,
        expectedInvoiceId,
        issues: parsed.error.issues.map(({ code, path }) => ({
          code,
          path: path.map(String).join("."),
        })),
      });
      return fail({
        message: t("errors.paymentStatusFailed.detail", {
          error: "Unexpected NOWPayments payment fields",
        }),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
    const payload = parsed.data;
    if (
      payload.payment_id.toString() !== paymentId ||
      (payload.invoice_id !== null &&
        payload.invoice_id !== undefined &&
        payload.invoice_id.toString() !== expectedInvoiceId)
    ) {
      logger.error("NOWPayments payment does not belong to this checkout", {
        paymentId,
        expectedInvoiceId,
      });
      return fail({
        message: t("errors.paymentStatusFailed.detail", {
          error: "Payment does not match the checkout",
        }),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
    const event = await this.buildWebhookEvent(
      payload,
      expectedInvoiceId,
      logger,
    );
    return success({ event, body: JSON.stringify(fetched.data) });
  }

  /**
   * Maps NOWPayments payment status to generic event types
   */
  private mapPaymentStatusToEventType(
    status: string,
    isSubscription: boolean,
  ): string {
    const statusMap: Record<string, string> = {
      waiting: "payment_intent.created",
      confirming: "payment_intent.processing",
      confirmed: "payment_intent.processing",
      sending: "payment_intent.processing",
      finished: isSubscription
        ? "invoice.payment_succeeded"
        : "checkout.session.completed",
      partially_paid: "payment_intent.processing",
      failed: "payment_intent.payment_failed",
      refunded: "charge.refunded",
      expired: "payment_intent.canceled",
    };

    return statusMap[status] || "payment_intent.created";
  }

  /**
   * Get payment status from NOWPayments API
   * Useful for manual status checks
   */
  async getPaymentStatus(
    paymentId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
    expectedInvoiceId?: string,
  ): Promise<ResponseType<NOWPaymentsPaymentStatus>> {
    const { t } = scopedTranslation.scopedT(locale);
    const context = { paymentId, expectedInvoiceId, apiUrl: this.apiUrl };
    try {
      // oxlint-disable-next-line restricted/no-raw-fetch -- external API
      const response = await fetch(`${this.apiUrl}/payment/${paymentId}`, {
        method: "GET",
        headers: {
          ...this.getAuthHeaders(),
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        logger.error("NOWPayments payment status request failed", {
          ...context,
          status: response.status,
          error: errorText,
        });
        return fail({
          message: t("errors.paymentStatusFailed.detail", { error: errorText }),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }

      const paymentStatus: NOWPaymentsPaymentStatus = await response.json();

      logger.debug("Retrieved NOWPayments payment status", {
        paymentId,
        status: paymentStatus.payment_status,
      });

      return success(paymentStatus);
    } catch (error) {
      logger.error("Failed to get NOWPayments payment status", {
        ...context,
        error: parseError(error),
      });
      return fail({
        message: t("errors.paymentStatusFailed.detail", {
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
  }

  /**
   * Lists all subscriptions (recurring payments) for monitoring
   */
  async listSubscriptions(
    filters: {
      status?: "PAID" | "UNPAID" | "ACTIVE" | "INACTIVE" | "CANCELLED";
      subscription_plan_id?: number;
      is_active?: boolean;
      limit?: number;
      offset?: number;
    },
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<NOWPaymentsSubscription[]>> {
    const { t } = scopedTranslation.scopedT(locale);
    try {
      const queryParams = new URLSearchParams();
      if (filters.status) {
        queryParams.append("status", filters.status);
      }
      if (filters.subscription_plan_id) {
        queryParams.append(
          "subscription_plan_id",
          filters.subscription_plan_id.toString(),
        );
      }
      if (filters.is_active !== undefined) {
        queryParams.append("is_active", filters.is_active.toString());
      }
      if (filters.limit) {
        queryParams.append("limit", filters.limit.toString());
      }
      if (filters.offset) {
        queryParams.append("offset", filters.offset.toString());
      }

      // oxlint-disable-next-line restricted/no-raw-fetch -- external API
      const response = await fetch(
        `${this.apiUrl}/subscriptions?${queryParams.toString()}`,
        {
          method: "GET",
          headers: {
            ...this.getAuthHeaders(),
          },
        },
      );

      if (!response.ok) {
        const errorText = await response.text();
        logger.error("NOWPayments subscriptions list error", {
          status: response.status,
          error: errorText,
        });
        return fail({
          message: t("errors.subscriptionListFailed.detail", {
            error: errorText,
          }),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }

      const subscriptions: NOWPaymentsSubscription[] = await response.json();

      logger.debug("Listed NOWPayments subscriptions", {
        count: subscriptions.length,
        filters,
      });

      return success(subscriptions);
    } catch (error) {
      logger.error("Failed to list NOWPayments subscriptions", {
        error: parseError(error),
      });
      return fail({
        message: t("errors.subscriptionListFailed.detail", {
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
  }
}
