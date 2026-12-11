/**
 * NOWPayments Reconcile - Repository
 * Server-only.
 */

import "server-only";

import { and, desc, eq, gt, inArray, isNotNull } from "drizzle-orm";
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

import { paymentTransactions } from "../../../db";
import { PaymentProvider, PaymentStatus } from "../../../enum";
import { PaymentRepository } from "../../../repository";
import { NOWPaymentsProvider } from "../repository";
import type {
  NowPaymentsReconcileRequestOutput,
  NowPaymentsReconcileResponseOutput,
} from "./definition";
import type { NowPaymentsReconcileT } from "./i18n";

const DAY_MS = 24 * 60 * 60 * 1000;

/** Unsettled states a late or missed payment can still complete. */
const OPEN_STATUSES = [
  PaymentStatus.PENDING,
  PaymentStatus.PROCESSING,
  PaymentStatus.EXPIRED,
  PaymentStatus.FAILED,
];

export class NowPaymentsReconcileRepository {
  static async reconcile(
    data: NowPaymentsReconcileRequestOutput,
    logger: EndpointLogger,
    locale: CountryLanguage,
    t: NowPaymentsReconcileT,
    now: Date = new Date(),
  ): Promise<ResponseType<NowPaymentsReconcileResponseOutput>> {
    try {
      const rows = await db
        .select({
          id: paymentTransactions.id,
          status: paymentTransactions.status,
          invoiceId: paymentTransactions.providerSessionId,
          paymentId: paymentTransactions.providerPaymentIntentId,
        })
        .from(paymentTransactions)
        .where(
          and(
            eq(paymentTransactions.provider, PaymentProvider.NOWPAYMENTS),
            inArray(paymentTransactions.status, OPEN_STATUSES),
            isNotNull(paymentTransactions.providerSessionId),
            isNotNull(paymentTransactions.providerPaymentIntentId),
            gt(
              paymentTransactions.createdAt,
              new Date(now.getTime() - data.lookbackDays * DAY_MS),
            ),
          ),
        )
        .orderBy(desc(paymentTransactions.createdAt))
        .limit(data.limit);

      if (data.dryRun) {
        return success({
          checkedCount: rows.length,
          updatedCount: 0,
          failedCount: 0,
          dryRunApplied: true,
        });
      }

      const provider = new NOWPaymentsProvider();
      let updatedCount = 0;
      let failedCount = 0;
      for (const row of rows) {
        if (!row.invoiceId || !row.paymentId) {
          continue;
        }
        const fetched = await provider.fetchPaymentEvent(
          row.paymentId,
          row.invoiceId,
          logger,
          locale,
        );
        if (!fetched.success) {
          failedCount += 1;
          continue;
        }
        const processed = await PaymentRepository.processVerifiedEvent(
          fetched.data.event,
          fetched.data.body,
          locale,
          logger,
          PaymentProvider.NOWPAYMENTS,
        );
        if (!processed.success) {
          failedCount += 1;
          continue;
        }
        const [after] = await db
          .select({ status: paymentTransactions.status })
          .from(paymentTransactions)
          .where(eq(paymentTransactions.id, row.id))
          .limit(1);
        if (after && after.status !== row.status) {
          updatedCount += 1;
          logger.info("NOWPayments checkout reconciled", {
            transactionId: row.id,
            from: row.status,
            to: after.status,
          });
        }
      }
      return success({
        checkedCount: rows.length,
        updatedCount,
        failedCount,
        dryRunApplied: false,
      });
    } catch (error) {
      logger.error(
        "Failed to reconcile NOWPayments payments",
        parseError(error),
      );
      return fail({
        message: t("post.errors.server.description"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
