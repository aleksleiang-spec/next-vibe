/**
 * Reconcile re-reads unsettled NOWPayments checkouts by stored payment id
 * (mocked API) and runs them through the shared webhook handlers (isolated DB).
 */

import {
  afterAll,
  beforeAll,
  describe,
  expect,
  it,
  mock,
  spyOn,
} from "bun:test";
import { eq } from "drizzle-orm";
import { createEndpointLogger } from "next-vibe/logger/server";

import { paymentTransactions, paymentWebhooks } from "../../../db";
import { CheckoutMode, PaymentProvider, PaymentStatus } from "../../../enum";
import { createNowPaymentsTestDatabase } from "../test-database";
import { scopedTranslation } from "./i18n";

const logger = createEndpointLogger(false, "en-US");
const { t } = scopedTranslation.scopedT("en-US");
const database = createNowPaymentsTestDatabase();
const { db } = database;
void mock.module("next-vibe/database", () => ({ db }));
void mock.module("../../stripe/admin", () => ({ stripeAdminTools: {} }));
void mock.module("../../stripe/repository", () => ({
  StripeProvider: class {},
}));
void mock.module("../../../accounting/env", () => ({
  paymentAccountingEnv: { PAYMENT_ACCOUNTING_WEBHOOK_CAPTURE: "false" },
}));

describe("NOWPayments reconcile", () => {
  const userId = crypto.randomUUID();
  const failingPaymentId = "7001";
  const failingInvoiceId = "8001";
  const paidInvoiceId = "8003";

  beforeAll(async () => {
    await database.setup();
    const rows = [
      [failingInvoiceId, failingPaymentId, PaymentStatus.PENDING],
      ["8002", null, PaymentStatus.PENDING],
      [paidInvoiceId, "7003", PaymentStatus.SUCCEEDED],
    ] as const;
    await db.insert(paymentTransactions).values(
      rows.map<typeof paymentTransactions.$inferInsert>(
        ([session, paymentId, status]) => ({
          userId,
          providerSessionId: session,
          providerPaymentIntentId: paymentId,
          amount: "8.00",
          currency: "USD",
          provider: PaymentProvider.NOWPAYMENTS,
          mode: CheckoutMode.PAYMENT,
          status,
        }),
      ),
    );
  });

  afterAll(database.close);

  it("dry run only counts rows that have a payment id and are unsettled", async () => {
    const { NowPaymentsReconcileRepository } = await import("./repository");
    const result = await NowPaymentsReconcileRepository.reconcile(
      { lookbackDays: 1, limit: 10, dryRun: true },
      logger,
      "en-US",
      t,
    );
    expect(result.success && result.data.dryRunApplied).toBe(true);
    expect(result.success && result.data.checkedCount).toBe(1);
  });

  it("marks a payment NOWPayments reports as failed, through the IPN path", async () => {
    const { NowPaymentsReconcileRepository } = await import("./repository");
    const fetchMock = spyOn(globalThis, "fetch").mockResolvedValue(
      Response.json({
        payment_id: failingPaymentId,
        invoice_id: failingInvoiceId,
        payment_status: "failed",
        order_id: `${userId}_order`,
        price_currency: "usd",
        price_amount: 8,
      }),
    );
    try {
      const result = await NowPaymentsReconcileRepository.reconcile(
        { lookbackDays: 1, limit: 10, dryRun: false },
        logger,
        "en-US",
        t,
      );
      expect(result).toMatchObject({
        success: true,
        data: { checkedCount: 1, updatedCount: 1, failedCount: 0 },
      });
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(fetchMock.mock.calls[0]?.[0]).toEndWith(
        `/payment/${failingPaymentId}`,
      );
    } finally {
      fetchMock.mockRestore();
    }
    const [row] = await db
      .select()
      .from(paymentTransactions)
      .where(eq(paymentTransactions.providerSessionId, failingInvoiceId));
    expect(row.status).toBe(PaymentStatus.FAILED);
    const [untouched] = await db
      .select()
      .from(paymentTransactions)
      .where(eq(paymentTransactions.providerSessionId, paidInvoiceId));
    expect(untouched.status).toBe(PaymentStatus.SUCCEEDED);
    const [webhook] = await db.select().from(paymentWebhooks);
    expect(webhook).toMatchObject({
      providerEventId: `${failingPaymentId}_failed`,
      processed: true,
    });
  });
});
