import "server-only";

import { and, asc, eq, isNull, or, sql } from "drizzle-orm";
import { db } from "next-vibe/database";
import { z } from "zod";

import type { LedgerTransaction } from "@/chart-of-accounts/shared/ledger-write";

import { paymentTransactions, paymentWebhooks } from "../db";
import { PaymentProvider } from "../enum";
import { paymentEnv } from "../env";
import type { WebhookEvent } from "../providers/types";
import { getWhopCredentials } from "../providers/whop/config";
import { paymentAccountingEvidence, paymentAccountingPostings } from "./db";
import {
  type AccountingEvidence,
  merchantCredentialId,
  readVerifiedAccountingEvidence,
  readVerifiedWhopDisputeScope,
  readVerifiedWhopRefundScope,
  readVerifiedWhopSaleScope,
  type WhopMerchantEvidence,
} from "./evidence";
import { readStripeInvoiceLink } from "./stripe-links";

export async function captureVerifiedAccountingEvidence(
  provider: typeof paymentAccountingEvidence.$inferInsert.provider,
  body: string,
  event: WebhookEvent,
  whopMerchantEvidence?: WhopMerchantEvidence,
): Promise<string | undefined> {
  if (provider === PaymentProvider.WHOP) {
    if (
      ![
        "checkout.session.completed",
        "invoice.paid",
        "charge.refunded",
        "charge.dispute.closed",
      ].includes(event.type)
    ) {
      return undefined;
    }
    const { environment, accountId } = getWhopCredentials();
    const [evidence, ...fees] = await readWhopAccountingEvidence(
      body,
      environment,
      accountId,
      whopMerchantEvidence,
    );
    if (!evidence) {
      return undefined;
    }
    const id = await persistVerifiedAccountingEvidence(evidence);
    if (id) {
      for (const fee of fees) {
        await persistVerifiedAccountingEvidence(fee);
      }
    }
    return id;
  }
  const credential =
    provider === PaymentProvider.STRIPE
      ? paymentEnv.STRIPE_WEBHOOK_SECRET
      : paymentEnv.NOWPAYMENTS_IPN_SECRET;
  if (!credential) {
    return undefined;
  }
  const credentialId = merchantCredentialId(credential);
  const [delivery] =
    provider === PaymentProvider.NOWPAYMENTS
      ? await db
          .select({ createdAt: paymentWebhooks.createdAt })
          .from(paymentWebhooks)
          .where(
            and(
              eq(paymentWebhooks.providerEventId, event.id),
              eq(paymentWebhooks.processed, true),
            ),
          )
      : [];
  const productId = event.data.metadata?.productId;
  const interval = event.data.metadata?.billingInterval;
  const offerId =
    productId &&
    (interval === "YEARLY" ||
      interval === "year" ||
      interval?.endsWith(".yearly"))
      ? `${productId}-yearly`
      : productId;
  let evidence = readVerifiedAccountingEvidence(
    body,
    provider,
    credentialId,
    offerId,
    undefined,
    delivery?.createdAt,
    provider === PaymentProvider.NOWPAYMENTS
      ? event.data.metadata?.invoiceId
      : undefined,
  );
  if (!evidence && provider === PaymentProvider.STRIPE) {
    if (
      event.type === "checkout.session.completed" ||
      event.type === "checkout.session.async_payment_succeeded" ||
      event.type === "invoice_payment.paid"
    ) {
      try {
        const payload = z.json().safeParse(JSON.parse(body));
        const link =
          payload.success &&
          readStripeInvoiceLink(payload.data, event.id, credentialId);
        if (!link) {
          return undefined;
        }
        const [invoiceSale] = await db
          .select({ id: paymentAccountingEvidence.id })
          .from(paymentAccountingEvidence)
          .where(
            and(
              eq(paymentAccountingEvidence.provider, PaymentProvider.STRIPE),
              eq(paymentAccountingEvidence.merchantId, link.merchantId),
              eq(paymentAccountingEvidence.sourceKind, "sale"),
              eq(paymentAccountingEvidence.externalId, link.invoiceId),
              eq(paymentAccountingEvidence.currency, link.currency),
              eq(paymentAccountingEvidence.grossMinor, link.grossMinor),
            ),
          );
        return invoiceSale?.id;
      } catch {
        return undefined;
      }
    }
    const { readStripeProcessorFeeEvidence } = await import("./stripe-fee");
    evidence = await readStripeProcessorFeeEvidence(body, credentialId);
  }
  return evidence && persistVerifiedAccountingEvidence(evidence);
}

/**
 * Read signed Whop evidence plus corroborating account activity, without writing.
 * Use only after signature verification or on a processed webhook body.
 */
export async function readWhopAccountingEvidence(
  body: string,
  environment: string,
  configuredAccountId: string | undefined,
  reviewedMerchantEvidence?: WhopMerchantEvidence,
): Promise<AccountingEvidence[]> {
  const provider = PaymentProvider.WHOP;
  const direct = readVerifiedAccountingEvidence(
    body,
    provider,
    environment,
    undefined,
    reviewedMerchantEvidence,
  );
  if (direct) {
    return !configuredAccountId ||
      direct.merchantId === `${environment}:${configuredAccountId}`
      ? [direct]
      : [];
  }
  if (
    reviewedMerchantEvidence ||
    environment !== getWhopCredentials().environment
  ) {
    return [];
  }
  const sale = readVerifiedWhopSaleScope(body);
  if (
    sale &&
    (!configuredAccountId || sale.accountId === configuredAccountId)
  ) {
    const { readWhopSaleCredit } = await import("../providers/whop/accounting");
    const verified = await readWhopSaleCredit(sale);
    if (!verified) {
      return [];
    }
    const evidence = readVerifiedAccountingEvidence(
      body,
      provider,
      environment,
      undefined,
      verified.merchant,
    );
    if (!evidence) {
      return [];
    }
    return [
      evidence,
      ...verified.fees.map((fee): AccountingEvidence => ({
        provider,
        merchantId: evidence.merchantId,
        sourceKind: "fee",
        externalId: fee.id,
        paymentIntentId: sale.paymentId,
        currency: evidence.currency,
        grossMinor: evidence.grossMinor,
        feeMinor: fee.minor,
        sourceDate: fee.sourceDate,
      })),
    ];
  }
  const dispute = readVerifiedWhopDisputeScope(body);
  if (
    dispute &&
    (!configuredAccountId || dispute.accountId === configuredAccountId)
  ) {
    const { verifyWhopDisputeDebit } =
      await import("../providers/whop/accounting");
    if (await verifyWhopDisputeDebit(dispute)) {
      return [
        {
          provider,
          merchantId: `${environment}:${dispute.accountId}`,
          sourceKind: "chargeback",
          externalId: dispute.disputeId,
          paymentIntentId: dispute.paymentId,
          currency: dispute.currency,
          grossMinor: dispute.grossMinor,
          sourceDate: dispute.closedAt,
        },
      ];
    }
    return [];
  }
  const verified = await verifyWhopRefundDebit(
    body,
    environment,
    configuredAccountId,
  );
  const evidence =
    verified &&
    readVerifiedAccountingEvidence(
      body,
      provider,
      environment,
      undefined,
      verified,
    );
  return evidence ? [evidence] : [];
}

export async function verifyWhopRefundDebit(
  body: string,
  environment: string,
  configuredAccountId: string | undefined,
): Promise<WhopMerchantEvidence | undefined> {
  if (environment !== getWhopCredentials().environment) {
    return undefined;
  }
  const refund = readVerifiedWhopRefundScope(body);
  if (
    !refund ||
    (configuredAccountId && refund.accountId !== configuredAccountId)
  ) {
    return undefined;
  }
  const [original] = await db
    .select({ body: paymentWebhooks.data })
    .from(paymentWebhooks)
    .where(
      and(
        eq(paymentWebhooks.providerEventId, `whop_payment_${refund.paymentId}`),
        eq(paymentWebhooks.processed, true),
      ),
    );
  if (!original) {
    return undefined;
  }
  const sale = readVerifiedWhopSaleScope(
    typeof original.body === "string"
      ? original.body
      : JSON.stringify(original.body),
  );
  if (
    !sale ||
    sale.paymentId !== refund.paymentId ||
    sale.accountId !== refund.accountId ||
    sale.currency !== refund.currency ||
    sale.totalMinor < refund.refundedMinor
  ) {
    return undefined;
  }
  const { readWhopRefundDebit } = await import("../providers/whop/accounting");
  return readWhopRefundDebit(refund);
}

/** Persist normalized evidence from a verified provider source, including replay. */
export async function persistVerifiedAccountingEvidence(
  evidence: AccountingEvidence,
  verify?: (tx: LedgerTransaction) => Promise<boolean>,
): Promise<string | undefined> {
  if (evidence.grossMinor <= 0) {
    return undefined;
  }
  return db.transaction(async (tx) => {
    if (verify && !(await verify(tx))) {
      return undefined;
    }
    if (
      evidence.sourceKind === "refund" &&
      (evidence.paymentIntentId || evidence.invoiceReference)
    ) {
      const source = paymentAccountingEvidence;
      const posting = paymentAccountingPostings;
      // Serialize a signed refund with a concurrent release of its original deferred sale.
      await tx
        .select({ id: source.id })
        .from(source)
        .innerJoin(
          posting,
          and(
            eq(source.provider, posting.provider),
            eq(source.merchantId, posting.merchantId),
            eq(source.externalId, posting.externalId),
            eq(source.sourceKind, posting.sourceKind),
          ),
        )
        .innerJoin(
          paymentTransactions,
          eq(paymentTransactions.id, posting.transactionId),
        )
        .where(
          and(
            eq(source.provider, evidence.provider),
            eq(source.merchantId, evidence.merchantId),
            eq(source.sourceKind, "sale"),
            or(
              evidence.paymentIntentId
                ? eq(
                    paymentTransactions.providerPaymentIntentId,
                    evidence.paymentIntentId,
                  )
                : undefined,
              evidence.invoiceReference
                ? eq(source.invoiceReference, evidence.invoiceReference)
                : undefined,
            ),
          ),
        )
        .orderBy(asc(source.id))
        .for("update", { of: source });
    }
    const [created] = await tx
      .insert(paymentAccountingEvidence)
      .values(evidence)
      .onConflictDoNothing()
      .returning({ id: paymentAccountingEvidence.id });
    if (created) {
      return created.id;
    }
    const [existing] = await tx
      .select()
      .from(paymentAccountingEvidence)
      .where(
        and(
          eq(paymentAccountingEvidence.provider, evidence.provider),
          eq(paymentAccountingEvidence.merchantId, evidence.merchantId),
          eq(paymentAccountingEvidence.sourceKind, evidence.sourceKind),
          eq(paymentAccountingEvidence.externalId, evidence.externalId),
        ),
      )
      .for("update");
    if (!existing) {
      return undefined;
    }
    const servicePresent = Boolean(
      evidence.servicePeriodStart && evidence.servicePeriodEnd,
    );
    const serviceRecorded = Boolean(
      existing.servicePeriodStart && existing.servicePeriodEnd,
    );
    if (existing.servicePeriodConflict) {
      return undefined;
    }
    if (
      existing.currency !== evidence.currency ||
      existing.grossMinor !== evidence.grossMinor ||
      existing.feeMinor !== (evidence.feeMinor ?? null) ||
      existing.offerId !== (evidence.offerId ?? null) ||
      existing.paymentIntentId !== (evidence.paymentIntentId ?? null) ||
      existing.checkoutId !== (evidence.checkoutId ?? null) ||
      (evidence.provider === PaymentProvider.WHOP &&
        existing.sourceDate.getTime() !== evidence.sourceDate.getTime()) ||
      (existing.invoiceReference !== (evidence.invoiceReference ?? null) &&
        !(
          evidence.sourceKind === "refund" &&
          (!existing.invoiceReference || !evidence.invoiceReference)
        ))
    ) {
      if (servicePresent || serviceRecorded) {
        await tx
          .update(paymentAccountingEvidence)
          .set({ servicePeriodConflict: true })
          .where(eq(paymentAccountingEvidence.id, existing.id));
      }
      return undefined;
    }
    if (evidence.sourceKind === "sale" && (servicePresent || serviceRecorded)) {
      const taxConflicts = existing.taxMinor !== (evidence.taxMinor ?? null);
      const periodConflicts =
        servicePresent &&
        serviceRecorded &&
        (existing.servicePeriodStart?.getTime() !==
          evidence.servicePeriodStart?.getTime() ||
          existing.servicePeriodEnd?.getTime() !==
            evidence.servicePeriodEnd?.getTime() ||
          existing.serviceNetMinor !== evidence.serviceNetMinor);
      if (
        taxConflicts ||
        periodConflicts ||
        existing.sourceDate.getTime() !== evidence.sourceDate.getTime()
      ) {
        await tx
          .update(paymentAccountingEvidence)
          .set({ servicePeriodConflict: true })
          .where(eq(paymentAccountingEvidence.id, existing.id));
        return undefined;
      }
      if (servicePresent && !serviceRecorded) {
        await tx
          .update(paymentAccountingEvidence)
          .set({
            servicePeriodStart: evidence.servicePeriodStart,
            servicePeriodEnd: evidence.servicePeriodEnd,
            serviceNetMinor: evidence.serviceNetMinor,
          })
          .where(eq(paymentAccountingEvidence.id, existing.id));
      }
      return existing.id;
    }
    if (existing.taxMinor === (evidence.taxMinor ?? null)) {
      return existing.id;
    }
    if (evidence.sourceKind !== "refund") {
      return undefined;
    }
    if (evidence.taxMinor === null || evidence.taxMinor === undefined) {
      return existing.id;
    }
    if (existing.taxMinor !== null || !evidence.invoiceReference) {
      return undefined;
    }

    const source = paymentAccountingEvidence;
    const posting = paymentAccountingPostings;
    const [enriched] = await tx
      .update(source)
      .set({
        taxMinor: evidence.taxMinor,
        invoiceReference: evidence.invoiceReference,
      })
      .where(
        and(
          eq(source.id, existing.id),
          isNull(source.taxMinor),
          sql`not exists (select 1 from ${posting}
        where ${posting.provider} = ${evidence.provider}
          and ${posting.merchantId} = ${evidence.merchantId}
          and ${posting.sourceKind} = 'refund'
          and ${posting.externalId} = ${evidence.externalId})`,
        ),
      )
      .returning({ id: source.id });
    return enriched?.id;
  });
}
