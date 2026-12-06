import "server-only";

import { and, eq, gte, isNull, lt, sql } from "drizzle-orm";
import { db } from "next-vibe/database";
import { z } from "zod";

import {
  accountNodes,
  journalEntries,
  journalEntryLines,
} from "@/chart-of-accounts/db";
import {
  AccountSubtype,
  JournalEntryStatus,
  JournalSourceType,
  LineType,
} from "@/chart-of-accounts/enum";
import { paymentBills } from "@/payment/db";

import type { VatReportRow } from "./sk-dph";

const snapshotSchema = z.object({
  inputVatDeductible: z.boolean().optional(),
  reverseCharge: z.object({
    base: z.number(),
    amount: z.number(),
    ratePercent: z.number(),
    eurBase: z.number().optional(),
    eurAmount: z.number().optional(),
    taxDate: z.iso.date().optional(),
    scope: z.enum(["eu", "thirdCountry"]).nullish(),
  }),
});

export async function loadGermanReverseCharge(
  companyId: string,
  start: Date,
  end: Date,
): Promise<{ rows: VatReportRow[]; bookedExpense: number }> {
  const snapshot = sql`${paymentBills.metadata}->'reverseCharge'`;
  const bookedDay = sql<string>`${journalEntries.date}::date::text`;
  const filingDay = sql<string>`coalesce(${snapshot}->>'taxDate', ${bookedDay})`;
  const from = start.toISOString().slice(0, 10);
  const until = end.toISOString().slice(0, 10);
  const bills = await db
    .select({
      metadata: paymentBills.metadata,
      currency: paymentBills.currency,
      bookedDay,
      filingDay,
    })
    .from(paymentBills)
    .innerJoin(
      journalEntries,
      eq(journalEntries.id, paymentBills.journalEntryId),
    )
    .where(
      and(
        eq(paymentBills.companyId, companyId),
        eq(journalEntries.companyId, companyId),
        eq(journalEntries.sourceType, JournalSourceType.AP_BILL),
        eq(journalEntries.sourceId, paymentBills.id),
        eq(journalEntries.status, JournalEntryStatus.POSTED),
        sql`jsonb_typeof(${snapshot}) = 'object'`,
        sql`((${filingDay} >= ${from} and ${filingDay} < ${until})
        or (${bookedDay} >= ${from} and ${bookedDay} < ${until}))`,
      ),
    );

  const rows: VatReportRow[] = [];
  let bookedExpense = 0;
  for (const bill of bills) {
    const parsed = snapshotSchema.safeParse(bill.metadata).data;
    if (!parsed) {
      continue;
    }
    const charge = parsed.reverseCharge;
    const eurBase =
      charge.eurBase ?? (bill.currency === "EUR" ? charge.base : null);
    const eurAmount =
      charge.eurAmount ?? (bill.currency === "EUR" ? charge.amount : null);
    if (
      bill.bookedDay >= from &&
      bill.bookedDay < until &&
      eurAmount !== null
    ) {
      bookedExpense += eurAmount;
    }
    if (bill.filingDay >= from && bill.filingDay < until) {
      rows.push({
        direction: "reverseCharge",
        reverseChargeScope:
          eurAmount === null || eurBase === null
            ? null
            : (charge.scope ?? null),
        reverseChargeDeductible: parsed.inputVatDeductible === true,
        rate: charge.ratePercent / 100,
        taxableAmount: eurBase ?? 0,
        taxAmount: eurAmount ?? 0,
      });
    }
  }
  return { rows, bookedExpense };
}

/** The cash EÜR recognises VAT when a VAT liability is settled from bank or cash. */
export async function loadGermanVatPayments(
  companyId: string,
  start: Date,
  end: Date,
): Promise<{ paid: number; refunded: number }> {
  const vat = AccountSubtype.VAT_PAYABLE;
  const bank = AccountSubtype.BANK;
  const cash = AccountSubtype.CASH;
  const amount = sql`coalesce(${journalEntryLines.functionalAmount}, ${journalEntryLines.amount})`;
  const payments = await db
    .select({
      netPaid: sql<number>`sum(case when ${accountNodes.subtype} = ${vat}
        then case when ${journalEntryLines.type} = ${LineType.DEBIT}
          then ${amount} else -${amount} end else 0 end)`.mapWith(Number),
    })
    .from(journalEntries)
    .innerJoin(
      journalEntryLines,
      eq(journalEntryLines.journalEntryId, journalEntries.id),
    )
    .innerJoin(accountNodes, eq(accountNodes.id, journalEntryLines.accountId))
    .where(
      and(
        eq(journalEntries.companyId, companyId),
        eq(accountNodes.companyId, companyId),
        eq(journalEntries.sourceType, JournalSourceType.MANUAL),
        eq(journalEntries.status, JournalEntryStatus.POSTED),
        isNull(journalEntries.reversalOfId),
        gte(journalEntries.date, start),
        lt(journalEntries.date, end),
      ),
    )
    .groupBy(journalEntries.id)
    .having(sql`bool_and(${accountNodes.subtype} in (${vat}, ${bank}, ${cash}))
      and bool_or(${accountNodes.subtype} = ${vat})
      and bool_or(${accountNodes.subtype} in (${bank}, ${cash}))
      and bool_and(coalesce(${journalEntryLines.functionalCurrency}, ${journalEntryLines.currency}) = 'EUR')`);
  return payments.reduce(
    (totals, payment) => ({
      paid: totals.paid + Math.max(payment.netPaid, 0),
      refunded: totals.refunded + Math.max(-payment.netPaid, 0),
    }),
    { paid: 0, refunded: 0 },
  );
}
