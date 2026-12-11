/**
 * Builds the journal lines of a supplier credit note:
 *   Dr payables (total) / Cr each line's account (net) / Cr input VAT (tax).
 * A line with no account credits what the original bill line debited (its
 * expense account). When the bill line cleared GRNI for received goods, the
 * credit is a later price change of those goods and follows average cost:
 * the share still on hand credits Inventory and lowers the average unit
 * cost, the share already sold credits COGS. GRNI is never credited here, so
 * it stays 0 on a fully received and billed line.
 * A credited reverse-charge bill gets its reverse-charge booking inverted
 * pro rata. Foreign notes translate at the bill's rate (else the issue-date
 * rate); payables take the rounding so the entry balances.
 */

import "server-only";

import { and, eq, inArray, isNotNull, isNull } from "drizzle-orm";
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
import {
  convertToFunctional,
  lookupExchangeRate,
} from "@/chart-of-accounts/exchange-rates/ecb";
import type { AutoPostLine } from "@/chart-of-accounts/shared/auto-post";
import type { LedgerTransaction } from "@/chart-of-accounts/shared/ledger-write";
import {
  type OnHandLevel,
  splitAmount,
  splitCostAdjustment,
} from "@/inventory/stock/cost-adjustment";
import { decimalToUnits } from "@/payment/settlement";
import {
  purchaseOrderLines,
  purchaseReceiptLines,
  purchaseReceipts,
} from "@/purchasing/db";
import { revalueStock } from "@/purchasing/order/three-way-match";
import { getCompanyTaxRegime } from "@/tax/regime/policy";

import { paymentBillLines } from "../db";
import type { VendorCreditNote, VendorCreditNoteLine } from "./db";
import type { VendorCreditTranslationKey } from "./i18n";
import type { Bill } from "./shared";

const billSnapshot = z.object({
  inputVatDeductible: z.boolean().optional(),
  grniCleared: z
    .array(z.object({ poLineId: z.string(), quantity: z.number().optional() }))
    .optional(),
  reverseCharge: z
    .object({
      base: z.number(),
      amount: z.number(),
      ratePercent: z.number(),
      eurBase: z.number().optional(),
      eurAmount: z.number().optional(),
      scope: z.enum(["eu", "thirdCountry"]).nullish(),
      taxDate: z.string().optional(),
    })
    .nullish(),
});

export interface ReverseChargeSnapshot {
  base: number;
  amount: number;
  ratePercent: number;
  eurBase: number;
  eurAmount: number;
  scope: "eu" | "thirdCountry" | null;
  taxDate: string;
}

export interface CreditNotePosting {
  lines: AutoPostLine[];
  inputVatDeductible: boolean;
  reverseCharge: ReverseChargeSnapshot | null;
  /** Average-cost changes to apply to stock levels once the entry posted. */
  revaluations: StockRevaluation[];
}

export interface StockRevaluation {
  stock: OnHandLevel[];
  /** Functional currency; negative lowers the value on hand. */
  amount: number;
}

type PostingLine = Awaited<ReturnType<typeof readBillPosting>>[number];

const round2 = (value: number): number => Math.round(value * 100) / 100;
const round4 = (value: number): number => Math.round(value * 10_000) / 10_000;

/** Posted, unreversed AP_BILL lines of a bill with their account subtype. */
async function readBillPosting(
  tx: LedgerTransaction,
  bill: Bill,
): Promise<
  {
    accountId: string;
    subtype: string;
    type: string;
    amount: number;
    currency: string;
    exchangeRate: number | null;
    functionalAmount: number | null;
    description: string | null;
  }[]
> {
  if (!bill.journalEntryId) {
    return [];
  }
  return await tx
    .select({
      accountId: journalEntryLines.accountId,
      subtype: accountNodes.subtype,
      type: journalEntryLines.type,
      amount: journalEntryLines.amount,
      currency: journalEntryLines.currency,
      exchangeRate: journalEntryLines.exchangeRate,
      functionalAmount: journalEntryLines.functionalAmount,
      description: journalEntryLines.description,
    })
    .from(journalEntryLines)
    .innerJoin(
      journalEntries,
      eq(journalEntries.id, journalEntryLines.journalEntryId),
    )
    .innerJoin(accountNodes, eq(accountNodes.id, journalEntryLines.accountId))
    .where(
      and(
        eq(journalEntries.id, bill.journalEntryId),
        eq(journalEntries.companyId, bill.companyId),
        eq(journalEntries.sourceType, JournalSourceType.AP_BILL),
        eq(journalEntries.sourceId, bill.id),
        eq(journalEntries.status, JournalEntryStatus.POSTED),
        isNull(journalEntries.reversedById),
        eq(accountNodes.companyId, bill.companyId),
      ),
    )
    .orderBy(journalEntryLines.sortOrder);
}

/** Valued (booked) receipts per PO line: product, quantity, warehouses. */
async function readGoodsReceipts(
  tx: LedgerTransaction,
  poLineIds: string[],
): Promise<
  Map<string, { productId: string; quantity: number; warehouseIds: string[] }>
> {
  const result = new Map<
    string,
    { productId: string; quantity: number; warehouseIds: string[] }
  >();
  if (poLineIds.length === 0) {
    return result;
  }
  const rows = await tx
    .select({
      poLineId: purchaseReceiptLines.poLineId,
      productId: purchaseOrderLines.productId,
      quantity: purchaseReceiptLines.quantityReceived,
      warehouseId: purchaseReceipts.warehouseId,
    })
    .from(purchaseReceiptLines)
    .innerJoin(
      purchaseReceipts,
      eq(purchaseReceipts.id, purchaseReceiptLines.receiptId),
    )
    .innerJoin(
      purchaseOrderLines,
      eq(purchaseOrderLines.id, purchaseReceiptLines.poLineId),
    )
    .where(
      and(
        inArray(purchaseReceiptLines.poLineId, poLineIds),
        isNotNull(purchaseReceipts.journalEntryId),
        isNotNull(purchaseReceiptLines.unitCost),
      ),
    );
  for (const row of rows) {
    if (!row.productId) {
      continue;
    }
    const entry = result.get(row.poLineId) ?? {
      productId: row.productId,
      quantity: 0,
      warehouseIds: [],
    };
    entry.quantity = round4(entry.quantity + row.quantity);
    if (row.warehouseId && !entry.warehouseIds.includes(row.warehouseId)) {
      entry.warehouseIds.push(row.warehouseId);
    }
    result.set(row.poLineId, entry);
  }
  return result;
}

const NON_COST_SUBTYPES: readonly string[] = [
  AccountSubtype.ACCOUNTS_PAYABLE,
  AccountSubtype.VAT_RECEIVABLE,
  AccountSubtype.VAT_PAYABLE,
  AccountSubtype.GOODS_RECEIVED_NOT_INVOICED,
  AccountSubtype.INVENTORY,
  AccountSubtype.COGS,
];

export async function buildCreditNotePosting(
  tx: LedgerTransaction,
  note: VendorCreditNote,
  noteLines: readonly VendorCreditNoteLine[],
  bill: Bill | null,
  functionalCurrency: string,
  labels: { reverseCharge: string; vat: string },
): Promise<CreditNotePosting | { error: VendorCreditTranslationKey }> {
  const currency = note.currency.toUpperCase();
  let posting: PostingLine[] = [];
  let snapshot: z.infer<typeof billSnapshot> | undefined;
  let rate: number | null = null;

  if (bill) {
    posting = await readBillPosting(tx, bill);
    const payable = posting.filter(
      (line) =>
        line.type === LineType.CREDIT &&
        line.subtype === AccountSubtype.ACCOUNTS_PAYABLE &&
        line.currency.toUpperCase() === bill.currency.toUpperCase(),
    );
    if (payable.length !== 1 || payable[0]?.amount !== bill.total) {
      return { error: "errors.originalPosting" };
    }
    snapshot = billSnapshot.safeParse(bill.metadata).data;
    const historical = payable[0];
    if (currency !== functionalCurrency && historical) {
      rate =
        historical.exchangeRate ??
        (historical.functionalAmount && historical.amount > 0
          ? historical.functionalAmount / historical.amount
          : null);
    }
  }
  if (currency !== functionalCurrency && rate === null) {
    rate =
      (
        await lookupExchangeRate(
          tx,
          currency,
          functionalCurrency,
          note.issueDate,
        )
      )?.rate ?? null;
    if (!rate || !Number.isFinite(rate) || rate <= 0) {
      return { error: "errors.missingRate" };
    }
  }

  const inputVatDeductible = bill
    ? snapshot?.inputVatDeductible !== false
    : !(await getCompanyTaxRegime(tx, note.companyId, note.issueDate)).exempt;

  // Resolve the credited account of each bill line from the bill posting.
  const billLineIds = noteLines.flatMap(({ originalBillLineId }) =>
    originalBillLineId ? [originalBillLineId] : [],
  );
  const billLines =
    bill && billLineIds.length
      ? await tx
          .select()
          .from(paymentBillLines)
          .where(eq(paymentBillLines.billId, bill.id))
      : [];
  // Quantity each PO line cleared from GRNI on this bill.
  const grniClearedQty = new Map<string, number>();
  for (const entry of snapshot?.grniCleared ?? []) {
    grniClearedQty.set(
      entry.poLineId,
      round4(
        (grniClearedQty.get(entry.poLineId) ?? 0) +
          (entry.quantity ?? Number.POSITIVE_INFINITY),
      ),
    );
  }
  const goods = await readGoodsReceipts(tx, [...grniClearedQty.keys()]);
  const toFunctional = (amount: number): number =>
    currency === functionalCurrency || rate === null
      ? amount
      : convertToFunctional(amount, rate);
  const revaluations: StockRevaluation[] = [];

  const accountFor = (line: VendorCreditNoteLine): AutoPostLine | null => {
    if (line.accountId) {
      return {
        subtype: AccountSubtype.OPEX,
        accountNodeId: line.accountId,
        type: LineType.CREDIT,
        amount: 0,
        currency,
      };
    }
    const billLine = billLines.find(({ id }) => id === line.originalBillLineId);
    if (!billLine) {
      return null;
    }
    if (billLine.expenseAccountId) {
      return {
        subtype: AccountSubtype.OPEX,
        accountNodeId: billLine.expenseAccountId,
        type: LineType.CREDIT,
        amount: 0,
        currency,
      };
    }
    const cost = posting.find(
      (p) =>
        p.type === LineType.DEBIT &&
        !NON_COST_SUBTYPES.includes(p.subtype) &&
        p.description === billLine.description &&
        p.currency.toUpperCase() === bill?.currency.toUpperCase(),
    );
    return cost
      ? {
          subtype: AccountSubtype.OPEX,
          accountNodeId: cost.accountId,
          type: LineType.CREDIT,
          amount: 0,
          currency,
        }
      : null;
  };

  /**
   * Credit lines for a note line. On a PO line whose bill cleared GRNI the
   * goods share is a later cost change of received goods: average cost puts
   * the on-hand share on Inventory (and the unit cost) and the sold share on
   * COGS. GRNI stays untouched: it only holds units received and not billed.
   * The rest of the line credits what the bill debited as expense.
   */
  const creditsFor = async (
    line: VendorCreditNoteLine,
    net: number,
  ): Promise<AutoPostLine[] | null> => {
    const billLine = line.accountId
      ? undefined
      : billLines.find(({ id }) => id === line.originalBillLineId);
    const poLineId = billLine?.purchaseOrderLineId;
    const cleared = poLineId ? grniClearedQty.get(poLineId) : undefined;
    const receipt = poLineId ? goods.get(poLineId) : undefined;
    if (!billLine || !poLineId || cleared === undefined) {
      const target = accountFor(line);
      return target
        ? [{ ...target, amount: net, description: line.description }]
        : null;
    }
    const billedQty = billLines
      .filter((other) => other.purchaseOrderLineId === poLineId)
      .reduce((sum, other) => round4(sum + other.quantity), 0);
    const goodsShare = billedQty > 0 ? Math.min(1, cleared / billedQty) : 1;
    const goodsNet = round4(net * goodsShare);
    const expenseNet = round4(net - goodsNet);
    const credits: AutoPostLine[] = [];
    if (expenseNet > 0) {
      credits.push({
        subtype: AccountSubtype.OPEX,
        accountNodeId: billLine.expenseAccountId ?? undefined,
        type: LineType.CREDIT,
        amount: expenseNet,
        currency,
        description: line.description,
      });
    }
    const split = receipt
      ? await splitCostAdjustment(tx, {
          productId: receipt.productId,
          warehouseIds: receipt.warehouseIds,
          basisQuantity: receipt.quantity,
        })
      : { inventoryShare: 0, stock: [] };
    const { inventory, cogs } = splitAmount(
      toFunctional(goodsNet),
      split.inventoryShare,
    );
    for (const [subtype, amount] of [
      [AccountSubtype.INVENTORY, inventory],
      [AccountSubtype.COGS, cogs],
    ] as const) {
      if (amount > 0) {
        credits.push({
          subtype,
          type: LineType.CREDIT,
          amount,
          currency: functionalCurrency,
          description: line.description,
        });
      }
    }
    if (inventory > 0) {
      revaluations.push({ stock: split.stock, amount: -inventory });
    }
    return credits;
  };

  const lines: AutoPostLine[] = [
    {
      subtype: AccountSubtype.ACCOUNTS_PAYABLE,
      accountNodeId: posting.find(
        (p) =>
          p.type === LineType.CREDIT &&
          p.subtype === AccountSubtype.ACCOUNTS_PAYABLE,
      )?.accountId,
      type: LineType.DEBIT,
      amount: note.total,
      currency,
      description: note.supplierName,
    },
  ];
  let taxUnits = 0;
  for (const line of noteLines) {
    const net = inputVatDeductible
      ? round4(line.lineTotal - line.taxAmount)
      : line.lineTotal;
    const credits = await creditsFor(line, net);
    if (!credits) {
      return { error: "errors.originalPosting" };
    }
    taxUnits += inputVatDeductible ? decimalToUnits(line.taxAmount) : 0;
    if (net > 0) {
      lines.push(...credits);
    }
  }
  if (taxUnits > 0) {
    const vat = posting.find(
      (p) =>
        p.type === LineType.DEBIT &&
        p.subtype === AccountSubtype.VAT_RECEIVABLE,
    );
    lines.push({
      subtype: AccountSubtype.VAT_RECEIVABLE,
      accountNodeId: vat?.accountId,
      type: LineType.CREDIT,
      amount: taxUnits / 10_000,
      currency,
      description: labels.vat,
    });
  }

  // Reverse charge: invert the bill's Dr cost / Cr VAT payable pro rata.
  let reverseCharge: ReverseChargeSnapshot | null = null;
  const charge = snapshot?.reverseCharge;
  if (
    bill &&
    charge &&
    charge.eurAmount !== undefined &&
    charge.eurBase !== undefined
  ) {
    const share =
      bill.subtotal > 0 ? Math.min(1, note.subtotal / bill.subtotal) : 0;
    const eurAmount = round2(charge.eurAmount * share);
    if (eurAmount > 0) {
      const vatPayable = posting.find(
        (p) =>
          p.type === LineType.CREDIT &&
          p.subtype === AccountSubtype.VAT_PAYABLE &&
          p.currency.toUpperCase() === "EUR",
      );
      const cost = posting.find(
        (p) =>
          p.type === LineType.DEBIT &&
          p.currency.toUpperCase() === "EUR" &&
          vatPayable !== undefined &&
          p.amount === vatPayable.amount &&
          !NON_COST_SUBTYPES.includes(p.subtype),
      );
      lines.push(
        {
          subtype: AccountSubtype.VAT_PAYABLE,
          accountNodeId: vatPayable?.accountId,
          type: LineType.DEBIT,
          amount: eurAmount,
          currency: "EUR",
          description: labels.reverseCharge,
        },
        {
          subtype: AccountSubtype.OPEX,
          accountNodeId: cost?.accountId,
          type: LineType.CREDIT,
          amount: eurAmount,
          currency: "EUR",
          description: labels.reverseCharge,
        },
      );
      reverseCharge = {
        base: round2(charge.base * share),
        amount: round2(charge.amount * share),
        ratePercent: charge.ratePercent,
        eurBase: round2(charge.eurBase * share),
        eurAmount,
        scope: charge.scope ?? null,
        taxDate: note.issueDate.toISOString().slice(0, 10),
      };
    }
  }

  // Explicit translation whenever any line is foreign; payables balance it.
  if (
    lines.some((line) => line.currency.toUpperCase() !== functionalCurrency)
  ) {
    if (rate === null) {
      return { error: "errors.missingRate" };
    }
    const fxRate = rate;
    let balanceUnits = 0;
    for (const line of lines.slice(1)) {
      const native = line.currency.toUpperCase() === functionalCurrency;
      const functionalAmount = native
        ? line.amount
        : convertToFunctional(line.amount, fxRate);
      line.functionalAmount = functionalAmount;
      line.functionalCurrency = functionalCurrency;
      line.exchangeRate = native ? 1 : fxRate;
      balanceUnits +=
        (line.type === LineType.CREDIT ? 1 : -1) *
        Math.round(functionalAmount * 10_000);
    }
    const payable = lines[0];
    if (payable) {
      payable.functionalAmount = balanceUnits / 10_000;
      payable.functionalCurrency = functionalCurrency;
      payable.exchangeRate = currency === functionalCurrency ? 1 : fxRate;
    }
  }

  return { lines, inputVatDeductible, reverseCharge, revaluations };
}

const stockRevaluationsSnapshot = z.object({
  stockRevaluations: z
    .array(
      z.object({
        amount: z.number(),
        levels: z.array(
          z.object({ warehouseId: z.string(), productId: z.string() }),
        ),
      }),
    )
    .optional(),
});

/**
 * Undo the average-cost changes of a posted note when it is voided: the
 * reversing entry puts the value back on Inventory, so the same amount goes
 * back onto the levels still holding stock. A level sold out since then
 * cannot take it back (its share already reached COGS through later issues).
 */
export async function undoStockRevaluations(
  tx: LedgerTransaction,
  metadata: VendorCreditNote["metadata"],
): Promise<void> {
  const revaluations =
    stockRevaluationsSnapshot.safeParse(metadata).data?.stockRevaluations ?? [];
  for (const revaluation of revaluations) {
    const first = revaluation.levels[0];
    if (!first || revaluation.amount === 0) {
      continue;
    }
    const split = await splitCostAdjustment(tx, {
      productId: first.productId,
      warehouseIds: revaluation.levels.map(({ warehouseId }) => warehouseId),
      basisQuantity: 1,
    });
    await revalueStock(tx, split.stock, -revaluation.amount);
  }
}
