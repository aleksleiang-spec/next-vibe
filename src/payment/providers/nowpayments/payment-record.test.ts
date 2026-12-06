/**
 * A verified NOWPayments IPN stores its payment id on the checkout row
 * (isolated DB): any status, idempotent, only the matching NOWPayments invoice.
 */

import { afterAll, beforeAll, describe, expect, it, mock } from "bun:test";
import { eq } from "drizzle-orm";

import { paymentTransactions } from "../../db";
import { CheckoutMode, PaymentProvider, PaymentStatus } from "../../enum";
import type { WebhookEvent } from "../types";
import { createNowPaymentsTestDatabase } from "./test-database";

const database = createNowPaymentsTestDatabase();
const { db } = database;
void mock.module("next-vibe/database", () => ({ db }));

function ipnEvent(
  invoiceId: string,
  paymentId: string,
  status: string,
  extra: Record<string, string> = {},
): WebhookEvent {
  return {
    id: `${paymentId}_${status}`,
    type: "payment_intent.processing",
    data: {
      id: invoiceId,
      metadata: { invoiceId, paymentId, paymentStatus: status, ...extra },
    },
  };
}

describe("NOWPayments payment id persistence", () => {
  const invoice = "8001";
  const stripeSession = "cs_fixture";

  beforeAll(async () => {
    await database.setup();
    const userId = crypto.randomUUID();
    const rows = [
      [PaymentProvider.NOWPAYMENTS, invoice],
      [PaymentProvider.STRIPE, stripeSession],
    ] as const;
    await db.insert(paymentTransactions).values(
      rows.map<typeof paymentTransactions.$inferInsert>(
        ([provider, session]) => ({
          userId,
          providerSessionId: session,
          amount: "8.00",
          currency: "USD",
          provider,
          mode: CheckoutMode.PAYMENT,
          status: PaymentStatus.PENDING,
          metadata: { keep: "me" },
        }),
      ),
    );
  });

  afterAll(database.close);

  it("reads nothing from events without invoice, payment or status", async () => {
    const { nowPaymentsRecordFromEvent } = await import("./payment-record");
    expect(
      nowPaymentsRecordFromEvent({
        id: "x",
        type: "t",
        data: { id: "7", metadata: { paymentId: "7" } },
      }),
    ).toBeNull();
  });

  it("stores payment id, status and amounts, keeps other metadata, and is idempotent", async () => {
    const { nowPaymentsRecordFromEvent, recordNowPaymentsPayment } =
      await import("./payment-record");
    const record = nowPaymentsRecordFromEvent(
      ipnEvent(invoice, "5551", "partially_paid", {
        payCurrency: "btc",
        actuallyPaid: "0.0004",
      }),
    );
    if (!record) {
      throw new Error("record expected");
    }
    expect(await recordNowPaymentsPayment(record)).toBe(true);
    const read = async (): Promise<typeof paymentTransactions.$inferSelect> =>
      (
        await db
          .select()
          .from(paymentTransactions)
          .where(eq(paymentTransactions.providerSessionId, invoice))
      )[0];
    const first = await read();
    expect(first.providerPaymentIntentId).toBe("5551");
    expect(first.status).toBe(PaymentStatus.PENDING);
    expect(first.metadata).toEqual({
      keep: "me",
      nowpayments: {
        payments: {
          "5551": {
            status: "partially_paid",
            payCurrency: "btc",
            actuallyPaid: "0.0004",
          },
        },
      },
    });

    expect(await recordNowPaymentsPayment(record)).toBe(true);
    expect((await read()).updatedAt.getTime()).toBe(first.updatedAt.getTime());

    // a second payment on the same invoice keeps both, newest id wins
    const next = nowPaymentsRecordFromEvent(
      ipnEvent(invoice, "5552", "expired"),
    );
    if (!next) {
      throw new Error("record expected");
    }
    await recordNowPaymentsPayment(next);
    const after = await read();
    expect(after.providerPaymentIntentId).toBe("5552");
    expect(
      Object.keys(
        JSON.parse(JSON.stringify(after.metadata)).nowpayments.payments,
      ),
    ).toEqual(["5551", "5552"]);
  });

  it("ignores unknown invoices and other providers' rows", async () => {
    const { recordNowPaymentsPayment } = await import("./payment-record");
    expect(
      await recordNowPaymentsPayment({
        invoiceId: "inv_missing",
        paymentId: "1",
        status: "failed",
      }),
    ).toBe(false);
    expect(
      await recordNowPaymentsPayment({
        invoiceId: stripeSession,
        paymentId: "2",
        status: "finished",
      }),
    ).toBe(false);
    const [stripeRow] = await db
      .select()
      .from(paymentTransactions)
      .where(eq(paymentTransactions.providerSessionId, stripeSession));
    expect(stripeRow.providerPaymentIntentId).toBeNull();
  });
});
