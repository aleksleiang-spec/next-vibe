import "server-only";

import { z } from "zod";

import type {
  WhopDisputeScope,
  WhopMerchantEvidence,
  WhopRefundScope,
  WhopSaleScope,
} from "../../accounting/evidence";
import { whopRequest } from "./api";

const ledgerReference = z.object({ id: z.string() }).nullish();
const ledgerCurrency = z.object({
  code: z.string(),
  precision: z.string().regex(/^1[0]{2,15}$/u),
});
const ledgerMovement = z.object({
  id: z.string().min(1).max(255),
  amount: z.string().regex(/^-?[1-9]\d{0,19}$/u),
  currency: ledgerCurrency,
  payment_id: z.string(),
  posted_at: z.iso.datetime({ offset: true }),
});
const saleFeeTypes = [
  "payment_processing_fixed_fee",
  "payment_processing_percentage_fee",
  "whop_processing_fee",
  "fraud_prevention_fee",
  "fx_percentage_fee",
  "billing_percentage_fee",
  "orchestration_percentage_fee",
  "cross_border_percentage_fee",
  "sales_tax_fee",
  "three_ds_fixed_fee",
] as const;
const saleLedger = z.object({
  data: z
    .array(
      ledgerMovement.extend({
        line_type: z.enum([
          "payment_gross",
          "sales_tax_remittance",
          ...saleFeeTypes,
          "payment_refund",
          "payment_refund_reversal",
          "payment_dispute",
          "payment_dispute_reversal",
          "payment_dispute_fee",
        ]),
        resource: ledgerReference,
        source: ledgerReference,
      }),
    )
    .max(25),
  page_info: z.object({ has_next_page: z.literal(false) }),
});

function ledgerMinor(line: z.infer<typeof ledgerMovement>): number | undefined {
  const scaled = BigInt(line.amount) * BigInt(100);
  const precision = BigInt(line.currency.precision);
  const minor = Number(scaled / precision);
  return scaled % precision === BigInt(0) && Math.abs(minor) <= 9_999_999_999
    ? minor
    : undefined;
}

/** Confirm the Whop account lost the stated amount and never received a reversal. */
export async function verifyWhopDisputeDebit(
  dispute: WhopDisputeScope,
): Promise<boolean> {
  const result = await whopRequest({
    method: "GET",
    path: "/financial_activity",
    schema: saleLedger,
    query: {
      account_id: dispute.accountId,
      payment_id: dispute.paymentId,
      balance_type: "total",
      include_resource: "true",
      limit: "25",
    },
  });
  if (!result.ok) {
    return false;
  }
  const lines = result.data.data.filter(
    (line) =>
      line.payment_id === dispute.paymentId &&
      (line.source?.id === dispute.disputeId ||
        line.resource?.id === dispute.disputeId),
  );
  const debits = lines.filter(
    ({ line_type }) => line_type === "payment_dispute",
  );
  const [debit] = debits;
  return (
    !!debit &&
    debits.length === 1 &&
    !lines.some(({ line_type }) => line_type === "payment_dispute_reversal") &&
    debit.currency.code.toUpperCase() === dispute.currency &&
    ledgerMinor(debit) === -dispute.grossMinor &&
    new Date(debit.posted_at) <= dispute.closedAt
  );
}

/** Reconcile sale-time credits and debits in a complete account snapshot. */
export async function readWhopSaleCredit(sale: WhopSaleScope): Promise<
  | {
      merchant: WhopMerchantEvidence;
      fees: { id: string; minor: number; sourceDate: Date }[];
    }
  | undefined
> {
  const response = await whopRequest({
    method: "GET",
    path: "/financial_activity",
    schema: saleLedger,
    query: {
      account_id: sale.accountId,
      payment_id: sale.paymentId,
      balance_type: "total",
      include_resource: "true",
      limit: "25",
    },
  });
  if (!response.ok) {
    return undefined;
  }
  const lines = response.data.data;
  if (new Set(lines.map(({ id }) => id)).size !== lines.length) {
    return undefined;
  }
  let total = 0;
  let taxRemittance = 0;
  const fees: { id: string; minor: number; sourceDate: Date }[] = [];
  for (const line of lines) {
    if (
      line.payment_id !== sale.paymentId ||
      line.currency.code.toUpperCase() !== sale.currency
    ) {
      return undefined;
    }
    const minor = ledgerMinor(line);
    if (
      line.line_type === "payment_refund" ||
      line.line_type === "payment_refund_reversal" ||
      line.line_type === "payment_dispute" ||
      line.line_type === "payment_dispute_reversal" ||
      line.line_type === "payment_dispute_fee"
    ) {
      const refund =
        line.line_type === "payment_refund" ||
        line.line_type === "payment_refund_reversal";
      const prefix = refund ? /^rf_[a-zA-Z0-9_]+$/u : /^dspt_[a-zA-Z0-9_]+$/u;
      const references = new Set(
        [line.source?.id, line.resource?.id].filter(
          (id) => id && prefix.test(id),
        ),
      );
      const reversal =
        line.line_type === "payment_refund_reversal" ||
        line.line_type === "payment_dispute_reversal";
      if (
        references.size !== 1 ||
        new Date(line.posted_at) <= sale.paidAt ||
        minor === undefined ||
        (reversal ? minor <= 0 : minor >= 0)
      ) {
        return undefined;
      }
      continue;
    }
    if (line.line_type === "payment_gross") {
      if (total || minor !== sale.totalMinor) {
        return undefined;
      }
      total = minor;
    } else if (line.line_type === "sales_tax_remittance") {
      if (
        taxRemittance ||
        minor !== sale.subtotalMinor - sale.totalMinor ||
        minor >= 0
      ) {
        return undefined;
      }
      taxRemittance = -minor;
    } else {
      if (minor === undefined || minor >= 0) {
        return undefined;
      }
      fees.push({
        id: line.id,
        minor: -minor,
        sourceDate: new Date(line.posted_at),
      });
    }
  }
  if (
    !total ||
    total - taxRemittance !== sale.subtotalMinor ||
    sale.subtotalMinor - fees.reduce((sum, fee) => sum + fee.minor, 0) !==
      sale.proceedsMinor
  ) {
    return undefined;
  }
  return {
    merchant: {
      accountId: sale.accountId,
      paymentId: sale.paymentId,
      currency: sale.currency,
      considerationMinor: sale.subtotalMinor,
      sourceDate: sale.paidAt,
    },
    fees,
  };
}

/** Match the debit in the complete payment ledger by the signed refund id. */
export async function readWhopRefundDebit(
  refund: WhopRefundScope,
): Promise<WhopMerchantEvidence | undefined> {
  const result = await whopRequest({
    method: "GET",
    path: "/financial_activity",
    schema: saleLedger,
    query: {
      account_id: refund.accountId,
      payment_id: refund.paymentId,
      balance_type: "total",
      include_resource: "true",
      limit: "25",
    },
  });
  if (!result.ok) {
    return undefined;
  }
  const movements = result.data.data.filter(
    (line) =>
      line.payment_id === refund.paymentId &&
      (line.source?.id === refund.refundId ||
        line.resource?.id === refund.refundId),
  );
  const debits = movements.filter(
    ({ line_type }) => line_type === "payment_refund",
  );
  const [line] = debits;
  const debit = line && ledgerMinor(line);
  if (
    !line ||
    debits.length !== 1 ||
    movements.some(
      ({ line_type }) => line_type === "payment_refund_reversal",
    ) ||
    line.currency.code.toUpperCase() !== refund.currency ||
    debit === undefined ||
    debit >= 0 ||
    debit < -refund.refundedMinor
  ) {
    return undefined;
  }
  return {
    accountId: refund.accountId,
    paymentId: refund.paymentId,
    refundId: refund.refundId,
    considerationMinor: -debit,
    currency: refund.currency,
    sourceDate: new Date(line.posted_at),
  };
}
