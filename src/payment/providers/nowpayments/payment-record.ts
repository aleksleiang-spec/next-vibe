/**
 * Remember the NOWPayments payment behind a checkout.
 *
 * Checkout rows only know the invoice id (providerSessionId). Our API key
 * can only read GET /v1/payment/{payment_id}, so without the payment id a
 * pending, partial or expired crypto payment can never be checked again.
 * Every VERIFIED IPN (any status) stores it here: the latest payment id in
 * providerPaymentIntentId, every payment of the invoice with its status,
 * pay currency and amounts under metadata.nowpayments.payments.
 * Idempotent: replaying an IPN writes nothing new.
 */

import "server-only";

import { and, eq } from "drizzle-orm";
import { db } from "next-vibe/database";
import { z } from "zod";

import { paymentTransactions } from "../../db";
import { PaymentProvider } from "../../enum";
import type { WebhookEvent } from "../types";

type JsonValue = (typeof paymentTransactions.$inferSelect)["metadata"];

type RecordedPayment = z.infer<typeof recordedPaymentSchema>;

export interface NowPaymentsPaymentRecord extends RecordedPayment {
  invoiceId: string;
  paymentId: string;
}

/** Reads the fields buildWebhookEvent put on a verified event. */
export function nowPaymentsRecordFromEvent(
  event: WebhookEvent,
): NowPaymentsPaymentRecord | null {
  const meta = event.data.metadata;
  const invoiceId = meta?.invoiceId;
  const paymentId = meta?.paymentId;
  const status = meta?.paymentStatus;
  if (!invoiceId || !paymentId || !status) {
    return null;
  }
  return {
    invoiceId,
    paymentId,
    status,
    ...(meta.payCurrency ? { payCurrency: meta.payCurrency } : {}),
    ...(meta.payAmount ? { payAmount: meta.payAmount } : {}),
    ...(meta.actuallyPaid ? { actuallyPaid: meta.actuallyPaid } : {}),
  };
}

const recordedPaymentSchema = z.object({
  status: z.string(),
  payCurrency: z.string().optional(),
  payAmount: z.string().optional(),
  actuallyPaid: z.string().optional(),
});

const storedPaymentsSchema = z.object({
  nowpayments: z.object({
    payments: z.record(z.string(), recordedPaymentSchema),
  }),
});

function readPayments(metadata: JsonValue): Record<string, RecordedPayment> {
  const parsed = storedPaymentsSchema.safeParse(metadata);
  return parsed.success ? parsed.data.nowpayments.payments : {};
}

/** True when a checkout row was found for the invoice (written or already current). */
export async function recordNowPaymentsPayment(
  record: NowPaymentsPaymentRecord,
): Promise<boolean> {
  return db.transaction(async (tx) => {
    const [row] = await tx
      .select({
        id: paymentTransactions.id,
        providerPaymentIntentId: paymentTransactions.providerPaymentIntentId,
        metadata: paymentTransactions.metadata,
      })
      .from(paymentTransactions)
      .where(
        and(
          eq(paymentTransactions.provider, PaymentProvider.NOWPAYMENTS),
          eq(paymentTransactions.providerSessionId, record.invoiceId),
        ),
      )
      .limit(1)
      .for("update");
    if (!row) {
      return false;
    }
    const { paymentId, status, payCurrency, payAmount, actuallyPaid } = record;
    const entry: RecordedPayment = {
      status,
      ...(payCurrency ? { payCurrency } : {}),
      ...(payAmount ? { payAmount } : {}),
      ...(actuallyPaid ? { actuallyPaid } : {}),
    };
    const payments = readPayments(row.metadata);
    const known = payments[paymentId];
    const unchanged =
      row.providerPaymentIntentId === paymentId &&
      known !== undefined &&
      JSON.stringify(known) === JSON.stringify(entry);
    if (unchanged) {
      return true;
    }
    const base =
      typeof row.metadata === "object" &&
      row.metadata !== null &&
      !Array.isArray(row.metadata)
        ? row.metadata
        : {};
    await tx
      .update(paymentTransactions)
      .set({
        providerPaymentIntentId: paymentId,
        metadata: {
          ...base,
          nowpayments: { payments: { ...payments, [paymentId]: entry } },
        },
        updatedAt: new Date(),
      })
      .where(eq(paymentTransactions.id, row.id));
    return true;
  });
}
