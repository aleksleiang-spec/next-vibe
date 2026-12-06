/**
 * Which open payout requests still hold earned credits on the wallet.
 *
 * Approval deducts a crypto payout's earned credits (the transfer goes out
 * after approval, so the credits must already be gone: usage spends EARNED
 * packs and would otherwise consume credits that are also paid out). A
 * request is therefore only "reserved" (subtracted from the payable balance)
 * until its REFERRAL_PAYOUT ledger row exists. Payouts approved before this
 * rule have no ledger row yet and deduct at completion.
 */

import "server-only";

import { and, eq, type SQL, sql } from "drizzle-orm";

import { creditTransactions } from "@/credits/db";
import { CreditTransactionType } from "@/credits/enum";

import { payoutRequests } from "./db";

/** Ledger rows that deducted the earned credits of one payout request. */
export function payoutDeductionOf(requestId: string | SQL): SQL {
  return (
    and(
      eq(creditTransactions.type, CreditTransactionType.REFERRAL_PAYOUT),
      sql`${creditTransactions.metadata}->>'payoutRequestId' = ${requestId}`,
    ) ?? sql`FALSE`
  );
}

/**
 * Condition on `payout_requests`: its earned credits are not deducted yet,
 * so they still count against the payable balance.
 */
export function payoutStillReserved(): SQL {
  return sql`NOT EXISTS (SELECT 1 FROM ${creditTransactions} WHERE ${payoutDeductionOf(sql`${payoutRequests.id}::text`)})`;
}
