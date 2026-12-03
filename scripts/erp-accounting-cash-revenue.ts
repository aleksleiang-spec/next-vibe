import { createHash } from "node:crypto";

import { and, asc, eq, inArray, or, sql } from "drizzle-orm";
import { db } from "next-vibe/database";
import type { EndpointLogger } from "next-vibe/logger/types";

import {
  accountNodes,
  journalEntries,
  type JournalEntry,
  type JournalEntryLine,
  journalEntryLines,
} from "@/chart-of-accounts/db";
import {
  AccountSubtype,
  AccountType,
  JournalEntryStatus,
  JournalSourceType,
  ledgerEntryStatuses,
  LineType,
} from "@/chart-of-accounts/enum";
import { postJournalEntry } from "@/chart-of-accounts/shared/auto-post";
import { journalAmountUnits } from "@/chart-of-accounts/shared/journal-validation";
import { writeJournalReversal } from "@/chart-of-accounts/shared/ledger-reversal";
import {
  findOpenPeriod,
  lockLedgerCompany,
} from "@/chart-of-accounts/shared/ledger-write";
import { companies } from "@/companies/db";
import { hasMatchedBankJournalEntry } from "@/finance/bank/reversal-guard";
import { germanSmallBusinessRevenueCode } from "@/payment/accounting/constants";
import {
  paymentAccountingEvidence,
  paymentAccountingOffers,
  paymentAccountingPostings,
  paymentAccountingRecognitionPolicies,
  paymentAccountingRecognitions,
  paymentAccountingServiceRecognitions,
} from "@/payment/accounting/db";
import { paymentInvoices, paymentTransactions } from "@/payment/db";
import { InvoiceStatus, PaymentProvider, PaymentStatus } from "@/payment/enum";
import { decimalToMinor, minorToDecimal } from "@/payment/money";
import { catalogProducts } from "@/products/db";
import { companyTaxRegimes } from "@/tax/regime/db";
import { CompanyTaxRegime } from "@/tax/regime/enum";

import { verifiedBackupPrimary } from "./erp-accounting-primary";

type Posting = typeof paymentAccountingPostings.$inferSelect;
type Account = typeof accountNodes.$inferSelect;

interface Correction {
  posting: Posting;
  original: JournalEntry;
  lines: JournalEntryLine[];
  counterpart: Account;
  revenueUnits: bigint;
}

function stop(reason: string): number {
  process.stderr.write(`Cash revenue correction blocked: ${reason}\n`);
  return 2;
}

function sameDate(first: Date | null | undefined, second: Date): boolean {
  return first?.getTime() === second.getTime();
}

function hasReceiptAmount(
  line: JournalEntryLine | undefined,
  posting: Posting,
): line is JournalEntryLine & {
  functionalAmount: number;
  exchangeRate: number;
} {
  return (
    !!line &&
    line.currency === posting.currency &&
    journalAmountUnits(line.amount) === BigInt(posting.grossMinor) * 100n &&
    line.functionalCurrency === "EUR" &&
    line.functionalAmount !== null &&
    journalAmountUnits(line.functionalAmount) !== null &&
    line.functionalAmount > 0 &&
    line.exchangeRate !== null &&
    line.exchangeRate > 0 &&
    (line.currency !== "EUR" ||
      (line.amount === line.functionalAmount && line.exchangeRate === 1))
  );
}

export async function correctCashRevenue(
  companyId: string,
  fromDay: string,
  throughDay: string,
  approvedDigest: string | undefined,
  logger: EndpointLogger,
): Promise<number> {
  const policies = paymentAccountingRecognitionPolicies;
  const offers = paymentAccountingOffers;
  const postings = paymentAccountingPostings;
  return db.transaction(async (tx) => {
    if (approvedDigest) {
      await lockLedgerCompany(tx, companyId);
      if (!(await verifiedBackupPrimary(tx, companyId))) {
        return stop("apply requires a verified backup of the same primary");
      }
    } else {
      await tx.execute(
        sql`set transaction isolation level repeatable read read only`,
      );
    }

    const [company] = await tx
      .select({
        country: companies.country,
        currency: companies.currency,
        owner: companies.ownerUserId,
        active: companies.isActive,
      })
      .from(companies)
      .where(eq(companies.id, companyId));
    if (
      !company?.active ||
      !company.owner ||
      company.country !== "DE" ||
      company.currency !== "EUR"
    ) {
      return stop("an active German EUR company and owner are required");
    }
    const regimes = await tx
      .select()
      .from(companyTaxRegimes)
      .where(eq(companyTaxRegimes.companyId, companyId))
      .orderBy(asc(companyTaxRegimes.effectiveFrom));
    const election = regimes.findLast(
      ({ effectiveFrom }) => effectiveFrom <= fromDay,
    );
    if (
      election?.regime !== CompanyTaxRegime.DE_SMALL_BUSINESS ||
      regimes.some(
        ({ effectiveFrom, regime }) =>
          effectiveFrom > fromDay &&
          regime !== CompanyTaxRegime.DE_SMALL_BUSINESS,
      )
    ) {
      return stop(
        "the German small-business election must cover the window and remain in effect",
      );
    }

    const codes = [
      "1400",
      "1360",
      "1710",
      "1740",
      "7700",
      germanSmallBusinessRevenueCode,
    ];
    const accounts = await tx
      .select()
      .from(accountNodes)
      .where(
        and(
          eq(accountNodes.companyId, companyId),
          eq(accountNodes.isActive, true),
          eq(accountNodes.isPostable, true),
          inArray(accountNodes.code, codes),
        ),
      )
      .orderBy(asc(accountNodes.code));
    const byCode = new Map(accounts.map((account) => [account.code, account]));
    const receivable = byCode.get("1400");
    const clearing = byCode.get("1360");
    const liability = byCode.get("1710");
    const vat = byCode.get("1740");
    const fee = byCode.get("7700");
    const revenue = byCode.get(germanSmallBusinessRevenueCode);
    if (
      receivable?.subtype !== AccountSubtype.ACCOUNTS_RECEIVABLE ||
      clearing?.subtype !== AccountSubtype.CURRENT_ASSET ||
      liability?.type !== AccountType.LIABILITY ||
      liability.subtype !== AccountSubtype.ACCRUED_LIABILITY ||
      vat?.subtype !== AccountSubtype.VAT_PAYABLE ||
      fee?.type !== AccountType.EXPENSE ||
      revenue?.type !== AccountType.REVENUE
    ) {
      return stop("the legacy and replacement accounts could not be verified");
    }

    const liabilityOffers = await tx
      .select()
      .from(offers)
      .where(
        and(
          eq(offers.companyId, companyId),
          eq(offers.considerationAccountId, liability.id),
        ),
      )
      .orderBy(asc(offers.id));
    const mappings = liabilityOffers.filter(
      (offer) =>
        offer.active &&
        offer.recognition === "deferred" &&
        offer.receivableAccountId === receivable.id &&
        offer.clearingAccountId === clearing.id &&
        offer.vatAccountId === vat.id &&
        offer.expenseAccountId === fee.id,
    );
    if (mappings.length !== liabilityOffers.length) {
      return stop("another offer uses the legacy liability account");
    }
    const productIds = [...new Set(mappings.map(({ productId }) => productId))];
    const products = await tx
      .select({
        id: catalogProducts.id,
        sku: catalogProducts.sku,
        active: catalogProducts.isActive,
        tax: catalogProducts.defaultTaxRate,
      })
      .from(catalogProducts)
      .where(
        and(
          eq(catalogProducts.companyId, companyId),
          inArray(catalogProducts.id, productIds),
        ),
      )
      .orderBy(asc(catalogProducts.id));
    if (
      products.length !== productIds.length ||
      products.some(({ sku, active, tax }) => !sku || !active || tax !== 0)
    ) {
      return stop(
        "a selected offer no longer maps to an active zero-tax product",
      );
    }
    const mappingIds = mappings.map(({ id }) => id);
    const policyRows = await tx
      .select()
      .from(policies)
      .where(inArray(policies.mappingId, mappingIds))
      .orderBy(asc(policies.mappingId), asc(policies.effectiveFrom));
    const policyByMapping = new Map(
      policyRows.map((row) => [row.mappingId, row]),
    );
    if (
      policyRows.length !== mappings.length ||
      mappings.some(({ id, provider }) => {
        const policy = policyByMapping.get(id);
        return (
          !policy ||
          policy.revenueAccountId !== revenue.id ||
          policy.effectiveFrom > throughDay ||
          policy.recognizeExpiry ||
          policy.recognizeServicePeriods !==
            (provider === PaymentProvider.STRIPE)
        );
      })
    ) {
      return stop(
        "the selected mappings no longer match their legacy recognition policy",
      );
    }

    const sources = await tx
      .select({
        posting: postings,
        evidence: {
          id: paymentAccountingEvidence.id,
          grossMinor: paymentAccountingEvidence.grossMinor,
          currency: paymentAccountingEvidence.currency,
          sourceDate: paymentAccountingEvidence.sourceDate,
        },
      })
      .from(postings)
      .leftJoin(
        paymentAccountingEvidence,
        and(
          eq(paymentAccountingEvidence.provider, postings.provider),
          eq(paymentAccountingEvidence.merchantId, postings.merchantId),
          eq(paymentAccountingEvidence.sourceKind, postings.sourceKind),
          eq(paymentAccountingEvidence.externalId, postings.externalId),
        ),
      )
      .where(
        and(
          inArray(postings.mappingId, mappingIds),
          inArray(postings.sourceKind, ["sale", "refund", "chargeback"]),
        ),
      )
      .orderBy(asc(postings.sourceDate), asc(postings.id));
    const postingIds = sources.map(({ posting }) => posting.id);
    const policyIds = policyRows.map(({ id }) => id);
    if (mappings.length) {
      const liabilityEntries = await tx
        .selectDistinct({ id: journalEntries.id })
        .from(journalEntries)
        .innerJoin(
          journalEntryLines,
          eq(journalEntryLines.journalEntryId, journalEntries.id),
        )
        .where(
          and(
            eq(journalEntries.companyId, companyId),
            inArray(journalEntries.status, ledgerEntryStatuses),
            eq(journalEntryLines.accountId, liability.id),
          ),
        );
      const expected = new Set(
        sources.map(({ posting }) => posting.journalEntryId),
      );
      if (
        liabilityEntries.length !== expected.size ||
        liabilityEntries.some(({ id }) => !expected.has(id))
      ) {
        return stop(
          "the liability account contains postings outside the correction",
        );
      }
    }
    for (const table of [
      paymentAccountingRecognitions,
      paymentAccountingServiceRecognitions,
    ]) {
      const [release] = await tx
        .select({ id: table.id })
        .from(table)
        .where(
          or(
            inArray(table.postingId, postingIds),
            inArray(table.policyId, policyIds),
          ),
        )
        .limit(1);
      if (release) {
        return stop("a selected sale already has a scheduled or usage release");
      }
    }

    const transactionIds = sources.flatMap(({ posting }) =>
      posting.transactionId ? [posting.transactionId] : [],
    );
    const txQuery = tx
      .select({
        id: paymentTransactions.id,
        status: paymentTransactions.status,
        amount: paymentTransactions.amount,
        currency: paymentTransactions.currency,
        provider: paymentTransactions.provider,
      })
      .from(paymentTransactions)
      .where(inArray(paymentTransactions.id, transactionIds))
      .orderBy(asc(paymentTransactions.id));
    const captured = approvedDigest
      ? await txQuery.for("share")
      : await txQuery;
    const capturedById = new Map(captured.map((row) => [row.id, row]));
    const invoiceIds = sources.flatMap(({ posting }) =>
      posting.invoiceId ? [posting.invoiceId] : [],
    );
    const invoiceQuery = tx
      .select({
        id: paymentInvoices.id,
        companyId: paymentInvoices.companyId,
        status: paymentInvoices.status,
        amount: paymentInvoices.amount,
        paidAt: paymentInvoices.paidAt,
        journalEntryId: paymentInvoices.journalEntryId,
      })
      .from(paymentInvoices)
      .where(inArray(paymentInvoices.id, invoiceIds))
      .orderBy(asc(paymentInvoices.id));
    const invoices = approvedDigest
      ? await invoiceQuery.for("update")
      : await invoiceQuery;
    const invoiceById = new Map(invoices.map((row) => [row.id, row]));
    const journalIds = sources.flatMap(({ posting }) =>
      posting.receiptEntryId
        ? [posting.journalEntryId, posting.receiptEntryId]
        : [posting.journalEntryId],
    );
    const [existingReversal] = await tx
      .select({ id: journalEntries.id })
      .from(journalEntries)
      .where(inArray(journalEntries.reversalOfId, journalIds))
      .limit(1);
    if (existingReversal) {
      return stop("an affected entry already has a reversal");
    }
    const entries = await tx
      .select()
      .from(journalEntries)
      .where(inArray(journalEntries.id, journalIds))
      .orderBy(asc(journalEntries.id));
    const journalById = new Map(entries.map((entry) => [entry.id, entry]));
    const lines = await tx
      .select()
      .from(journalEntryLines)
      .where(inArray(journalEntryLines.journalEntryId, journalIds))
      .orderBy(
        asc(journalEntryLines.journalEntryId),
        asc(journalEntryLines.sortOrder),
        asc(journalEntryLines.id),
      );
    const linesByEntry = Map.groupBy(lines, (line) => line.journalEntryId);
    const originalSales = new Map(
      sources
        .filter(({ posting }) => posting.sourceKind === "sale")
        .map(({ posting }) => [posting.transactionId, posting]),
    );

    const corrections: Correction[] = [];
    const refunded = new Map<string, number>();
    const totals = new Map<
      string,
      { sales: number; refunds: number; units: bigint }
    >();
    for (const { posting, evidence } of sources) {
      const day = posting.sourceDate.toISOString().slice(0, 10);
      const isSale = posting.sourceKind === "sale";
      const isWhop = posting.provider === PaymentProvider.WHOP;
      const counterpart = isSale && !isWhop ? receivable : clearing;
      const originalSale = originalSales.get(posting.transactionId);
      const capturedPayment = capturedById.get(posting.transactionId ?? "");
      const invoice = invoiceById.get(posting.invoiceId ?? "");
      if (
        posting.companyId !== companyId ||
        day < fromDay ||
        day > throughDay ||
        day < (policyByMapping.get(posting.mappingId)?.effectiveFrom ?? "") ||
        (posting.sourceKind !== "sale" && posting.sourceKind !== "refund") ||
        !capturedPayment ||
        capturedPayment.provider !== posting.provider ||
        capturedPayment.currency !== posting.currency ||
        (capturedPayment.status !== PaymentStatus.SUCCEEDED &&
          capturedPayment.status !== PaymentStatus.REFUNDED) ||
        !Number.isSafeInteger(posting.grossMinor) ||
        posting.grossMinor <= 0 ||
        posting.grossMinor !== posting.netMinor ||
        posting.taxMinor !== 0 ||
        !evidence ||
        evidence.grossMinor !== posting.grossMinor ||
        evidence.currency !== posting.currency ||
        !sameDate(evidence.sourceDate, posting.sourceDate) ||
        (isSale &&
          decimalToMinor(capturedPayment.amount) !== posting.grossMinor) ||
        !originalSale ||
        originalSale.mappingId !== posting.mappingId ||
        originalSale.sourceDate > posting.sourceDate
      ) {
        return stop(
          `source outside the reviewed cash window or inconsistent: ${posting.id}`,
        );
      }
      if (!isSale) {
        const total = (refunded.get(originalSale.id) ?? 0) + posting.grossMinor;
        if (total > originalSale.grossMinor) {
          return stop(`refunds exceed the original receipt: ${posting.id}`);
        }
        refunded.set(originalSale.id, total);
      }

      const original = journalById.get(posting.journalEntryId);
      const originalLines = linesByEntry.get(posting.journalEntryId) ?? [];
      const consideration = originalLines.find(
        ({ accountId }) => accountId === liability.id,
      );
      const other = originalLines.find(
        ({ accountId }) => accountId === counterpart.id,
      );
      const period = await findOpenPeriod(tx, companyId, posting.sourceDate);
      if (
        !original ||
        original.companyId !== companyId ||
        original.status !== JournalEntryStatus.POSTED ||
        original.reversalOfId ||
        original.reversedById ||
        original.periodId !== period?.id ||
        !sameDate(original.date, posting.sourceDate) ||
        original.sourceType !==
          (isWhop
            ? JournalSourceType.AR_PAYMENT
            : JournalSourceType.AR_INVOICE) ||
        original.sourceId !== (isWhop ? evidence.id : invoice?.id) ||
        (isWhop
          ? posting.invoiceId !== null || posting.receiptEntryId !== null
          : invoice?.companyId !== companyId ||
            invoice.journalEntryId !== original.id ||
            invoice.amount !==
              minorToDecimal(
                isSale ? posting.grossMinor : -posting.grossMinor,
              ) ||
            (!isSale && invoice.status !== InvoiceStatus.OPEN) ||
            (isSale &&
              (invoice.status !== InvoiceStatus.PAID ||
                !sameDate(invoice.paidAt, posting.sourceDate)))) ||
        originalLines.length !== 2 ||
        !hasReceiptAmount(consideration, posting) ||
        !hasReceiptAmount(other, posting) ||
        consideration.type !== (isSale ? LineType.CREDIT : LineType.DEBIT) ||
        other.type === consideration.type ||
        other.functionalAmount !== consideration.functionalAmount ||
        other.exchangeRate !== consideration.exchangeRate
      ) {
        return stop(
          `original posting or open period could not be verified: ${posting.id}`,
        );
      }
      if (await hasMatchedBankJournalEntry(tx, companyId, original.id)) {
        return stop(`the original journal is bank matched: ${posting.id}`);
      }
      if (isSale && !isWhop) {
        const receipt = journalById.get(posting.receiptEntryId ?? "");
        const receiptLines = linesByEntry.get(receipt?.id ?? "") ?? [];
        const debit = receiptLines.find(
          ({ accountId }) => accountId === clearing.id,
        );
        const credit = receiptLines.find(
          ({ accountId }) => accountId === receivable.id,
        );
        if (
          receipt?.companyId !== companyId ||
          receipt.status !== JournalEntryStatus.POSTED ||
          receipt.reversalOfId ||
          receipt.reversedById ||
          receipt.sourceType !== JournalSourceType.AR_PAYMENT ||
          receipt.sourceId !== original.sourceId ||
          receipt.periodId !== original.periodId ||
          !sameDate(receipt.date, posting.sourceDate) ||
          receiptLines.length !== 2 ||
          !hasReceiptAmount(debit, posting) ||
          !hasReceiptAmount(credit, posting) ||
          debit.type !== LineType.DEBIT ||
          credit.type !== LineType.CREDIT ||
          debit.functionalAmount !== consideration.functionalAmount ||
          credit.functionalAmount !== consideration.functionalAmount ||
          debit.exchangeRate !== consideration.exchangeRate ||
          credit.exchangeRate !== consideration.exchangeRate
        ) {
          return stop(`cash receipt could not be verified: ${posting.id}`);
        }
      } else if (posting.receiptEntryId) {
        return stop(`unexpected receipt link: ${posting.id}`);
      }

      const units = journalAmountUnits(consideration.functionalAmount);
      if (units === null) {
        return stop(`invalid booked EUR value: ${posting.id}`);
      }
      const revenueUnits = isSale ? units : -units;
      corrections.push({
        posting,
        original,
        lines: originalLines,
        counterpart,
        revenueUnits,
      });
      const key = `${day.slice(0, 7)}:${posting.provider}`;
      const total = totals.get(key) ?? { sales: 0, refunds: 0, units: 0n };
      total.sales += Number(isSale);
      total.refunds += Number(!isSale);
      total.units += revenueUnits;
      totals.set(key, total);
    }

    const digest = createHash("sha256")
      .update(
        JSON.stringify([
          "cash-revenue-v1",
          companyId,
          fromDay,
          throughDay,
          company,
          regimes,
          accounts,
          mappings,
          products,
          policyRows,
          sources,
          captured,
          invoices,
          entries,
          lines,
        ]),
      )
      .digest("hex");
    const net = corrections.reduce(
      (sum, { revenueUnits }) => sum + revenueUnits,
      0n,
    );
    process.stdout.write(
      `${JSON.stringify(
        {
          companyId,
          fromDay,
          throughDay,
          digest,
          mappings: mappings.length,
          reversals: corrections.length,
          replacementPostings: corrections.length,
          netEur: (Number(net) / 10_000).toFixed(4),
          periods: [...totals].map(([period, { sales, refunds, units }]) => ({
            period,
            sales,
            refunds,
            netEur: (Number(units) / 10_000).toFixed(4),
          })),
        },
        null,
        2,
      )  }\n`,
    );
    if (!approvedDigest || approvedDigest !== digest || !mappings.length) {
      return approvedDigest
        ? stop("the reviewed plan changed or there is nothing to apply")
        : 0;
    }

    for (const {
      posting,
      original,
      lines: originalLines,
      counterpart,
    } of corrections) {
      const reversal = await writeJournalReversal(tx, original, originalLines, {
        periodId: original.periodId,
        date: original.date,
        userId: company.owner,
        memo: `Cash revenue correction ${digest}`,
      });
      if (!reversal || !original.sourceId) {
        return tx.rollback();
      }
      const newId = await postJournalEntry(
        {
          companyId,
          date: original.date,
          description: original.description,
          sourceType: original.sourceType,
          sourceId: original.sourceId,
          postedByUserId: company.owner,
          logger,
          lines: originalLines.map((line) => {
            const account =
              line.accountId === liability.id ? revenue : counterpart;
            return {
              accountNodeId: account.id,
              subtype: account.subtype,
              amount: line.amount,
              currency: line.currency,
              type: line.type,
              functionalAmount: line.functionalAmount ?? undefined,
              functionalCurrency: line.functionalCurrency ?? undefined,
              exchangeRate: line.exchangeRate ?? undefined,
              description: line.description ?? undefined,
            };
          }),
        },
        tx,
      );
      if (!newId) {
        return tx.rollback();
      }
      await tx
        .update(journalEntries)
        .set({
          memo: `Cash revenue correction ${digest}. Replaces ${original.entryNumber} after ${reversal.entryNumber}.`,
        })
        .where(eq(journalEntries.id, newId));
      if (posting.invoiceId) {
        const [invoice] = await tx
          .update(paymentInvoices)
          .set({ journalEntryId: newId })
          .where(
            and(
              eq(paymentInvoices.id, posting.invoiceId),
              eq(paymentInvoices.journalEntryId, original.id),
            ),
          )
          .returning({ id: paymentInvoices.id });
        if (!invoice) {
          return tx.rollback();
        }
      }
      const [updated] = await tx
        .update(postings)
        .set({ journalEntryId: newId })
        .where(
          and(
            eq(postings.id, posting.id),
            eq(postings.journalEntryId, original.id),
          ),
        )
        .returning({ id: postings.id });
      if (!updated) {
        return tx.rollback();
      }
    }
    await tx.delete(policies).where(inArray(policies.id, policyIds));
    await tx
      .update(offers)
      .set({ recognition: "immediate", considerationAccountId: revenue.id })
      .where(inArray(offers.id, mappingIds));
    return 0;
  });
}
