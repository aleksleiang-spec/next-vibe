/**
 * Checkout Health - Repository
 * Reads payment_transactions and raises a finance alert (hi@ + thea@ on
 * production, deduplicated per finance alertDedupHours = 12 h) when checkouts
 * stop getting paid. Server-only.
 */

import "server-only";

import { and, eq, gte, lte, or, sql } from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { EndpointLogger } from "next-vibe/logger/types";

import { FinanceRepository } from "@/finance/repository";

import { paymentTransactions } from "../db";
import { PaymentStatus } from "../enum";
import type {
  PaymentCheckoutHealthRequestOutput,
  PaymentCheckoutHealthResponseOutput,
} from "./definition";
import type { PaymentCheckoutHealthT } from "./i18n";
import { CHECKOUT_HEALTH, detectCheckoutStall, hoursSince } from "./logic";

const HOUR_MS = 60 * 60 * 1000;

/** Renewal rows are written by the renewal webhook, not by a checkout. */
const isCheckout = sql`coalesce(${paymentTransactions.metadata}->>'type', '') <> 'subscription_renewal'`;

export class PaymentCheckoutHealthRepository {
  static async check(
    data: PaymentCheckoutHealthRequestOutput,
    logger: EndpointLogger,
    locale: CountryLanguage,
    t: PaymentCheckoutHealthT,
    now: Date = new Date(),
  ): Promise<ResponseType<PaymentCheckoutHealthResponseOutput>> {
    const cutoff = new Date(
      now.getTime() - CHECKOUT_HEALTH.windowHours * HOUR_MS,
    );
    try {
      const [started] = await db
        .select({ value: sql<number>`count(*)::int` })
        .from(paymentTransactions)
        .where(
          and(
            isCheckout,
            gte(paymentTransactions.createdAt, cutoff),
            lte(paymentTransactions.createdAt, now),
          ),
        );
      // A paid checkout moves to SUCCEEDED (stamping updated_at) and may later
      // be REFUNDED (which overwrites updated_at at refund time). Count both as
      // paid, using created_at for refunded rows so refunding an older checkout
      // never masks a real checkout stall today.
      const paidInWindow = or(
        and(
          eq(paymentTransactions.status, PaymentStatus.SUCCEEDED),
          gte(paymentTransactions.updatedAt, cutoff),
        ),
        and(
          eq(paymentTransactions.status, PaymentStatus.REFUNDED),
          gte(paymentTransactions.createdAt, cutoff),
        ),
      );
      const paidBeforeNow = or(
        and(
          eq(paymentTransactions.status, PaymentStatus.SUCCEEDED),
          lte(paymentTransactions.updatedAt, now),
        ),
        and(
          eq(paymentTransactions.status, PaymentStatus.REFUNDED),
          lte(paymentTransactions.createdAt, now),
        ),
      );
      const paidAt = sql`case when ${paymentTransactions.status} = ${PaymentStatus.SUCCEEDED} then ${paymentTransactions.updatedAt} else ${paymentTransactions.createdAt} end`;
      const [paid] = await db
        .select({
          inWindow: sql<number>`(count(*) filter (where ${paidInWindow}))::int`,
          lastPaidAt: sql<Date | null>`max(${paidAt})`.mapWith(
            paymentTransactions.updatedAt,
          ),
        })
        .from(paymentTransactions)
        .where(and(isCheckout, paidBeforeNow));

      const snapshot = {
        now,
        checkoutsStarted: Number(started?.value ?? 0),
        checkoutsPaid: Number(paid?.inWindow ?? 0),
        lastPaidAt: paid?.lastPaidAt ?? null,
      };
      const candidate = detectCheckoutStall(snapshot);
      let alertDelivery = "none";
      if (candidate) {
        const thresholds = await FinanceRepository.loadThresholds();
        const [report] = await FinanceRepository.raiseAlerts(
          [candidate],
          thresholds,
          data.dryRun,
          now,
          undefined,
          logger,
          locale,
        );
        alertDelivery = report?.delivery ?? "none";
      }
      return success({
        checkoutsStarted: snapshot.checkoutsStarted,
        checkoutsPaid: snapshot.checkoutsPaid,
        hoursSinceLastPaid: hoursSince(snapshot.lastPaidAt, now),
        alertDelivery,
      });
    } catch (error) {
      logger.error("Checkout health check failed", parseError(error));
      return fail({
        message: t("post.errors.server.description"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
