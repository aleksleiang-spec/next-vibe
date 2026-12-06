/**
 * What a buyer paid for a credit grant, as stored on the ledger row
 * (PurchaseMetadata.totalPaid + currency). Shared by checkout, renewal and
 * credit pack grants so every paid grant records the real amount.
 */

import { minorToDecimal } from "@/payment/money";

/** Money behind a paid grant: major units ("18.47" EUR = 18.47) + ISO code. */
export interface CreditGrantPayment {
  amount: number;
  currency: string;
}

/** Minor units + currency as the provider reported them; undefined if unknown. */
export function creditGrantPayment(
  amountMinor: number | null | undefined,
  currency: string | null | undefined,
): CreditGrantPayment | undefined {
  if (
    typeof amountMinor !== "number" ||
    !Number.isSafeInteger(amountMinor) ||
    amountMinor < 0 ||
    !currency
  ) {
    return undefined;
  }
  return {
    amount: Number(minorToDecimal(amountMinor)),
    currency: currency.toUpperCase(),
  };
}
