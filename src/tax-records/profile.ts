import { getCountryProfile } from "@/tax/compliance/profiles";

import {
  RecordClass,
  type RecordClassValue,
  RecordMethod,
  type RecordMethodValue,
} from "./enum";
import { formatRecordUnits, toRecordUnits } from "./period";

interface FlatRateRule {
  year: number;
  currency: string;
  ratePercent: number;
  cap: string;
  sources: readonly string[];
}

// Slovak Income Tax Act 595/2003. The first consolidation applies 2026-01-01
// through 2026-12-30, the second from 2026-12-31. Both agree on the rules below.
// § 2(l) ordinary calendar year. § 6(10) covers a natural person's combined
// § 6(1) and (2) income with no full-period VAT-payer status and no actual
// deduction. Statutory period definition (§ 2(l)), effective on the dates above:
// https://static.slov-lex.sk/pdf/SK/ZZ/2003/595/ZZ_2003_595_20260101.pdf#page=2
// https://static.slov-lex.sk/pdf/SK/ZZ/2003/595/ZZ_2003_595_20261231.pdf#page=2
// Add only documented mandatory insurance/contributions paid for
// that income and not included in an earlier tax base. § 47 rounds to cents:
// https://static.slov-lex.sk/pdf/SK/ZZ/2003/595/ZZ_2003_595_20260101.pdf#page=172
// https://static.slov-lex.sk/pdf/SK/ZZ/2003/595/ZZ_2003_595_20261231.pdf#page=173
// § 6(4)'s separate calculation and § 6(10), (11)'s additional record duties
// fall outside this cash register. A workspace election is not a filing.
const slovak2026: FlatRateRule = {
  year: 2026,
  currency: "EUR",
  ratePercent: 60,
  cap: "20000",
  sources: [
    "https://static.slov-lex.sk/pdf/SK/ZZ/2003/595/ZZ_2003_595_20260101.pdf#page=16",
    "https://static.slov-lex.sk/pdf/SK/ZZ/2003/595/ZZ_2003_595_20261231.pdf#page=16",
  ],
};

export function getTaxRecordsProfile(
  country: string | null,
  year: number,
): {
  country: ReturnType<typeof getCountryProfile>["country"];
  flatRate: FlatRateRule | null;
} {
  const compliance = getCountryProfile(country);
  return {
    country: compliance.country,
    flatRate:
      compliance.country === "SK" && year === slovak2026.year
        ? slovak2026
        : null,
  };
}

export function permitsClassification(
  method: typeof RecordMethodValue,
  classification: typeof RecordClassValue,
): boolean {
  if (method === RecordMethod.FLAT_RATE) {
    return (
      classification === RecordClass.TAXABLE_INCOME ||
      classification === RecordClass.OTHER_INCOME ||
      classification === RecordClass.PAID_CONTRIBUTION
    );
  }
  return classification !== RecordClass.PAID_CONTRIBUTION;
}

export interface CashAmounts {
  currency: string;
  income: string;
  taxableIncome: string;
  deductible: string;
  nonDeductible: string;
  contributions: string;
}

export function flatRateEstimate(
  rule: FlatRateRule,
  amounts: readonly CashAmounts[],
): {
  currency: string;
  taxableIncome: string;
  allowance: string;
  contributions: string;
  deduction: string;
} | null {
  if (
    amounts.some(
      (amount) =>
        amount.currency !== rule.currency &&
        (toRecordUnits(amount.taxableIncome) > BigInt(0) ||
          toRecordUnits(amount.contributions) > BigInt(0)),
    )
  ) {
    return null;
  }
  const eligible = amounts.find((amount) => amount.currency === rule.currency);
  const income = toRecordUnits(eligible?.taxableIncome ?? "0");
  const contributions = toRecordUnits(eligible?.contributions ?? "0");
  const cap = toRecordUnits(rule.cap);
  // One cent = 100 register units. Round the percentage to cents, then cap it.
  const unitsPerCent = BigInt(100);
  const centDivisor = unitsPerCent * BigInt(100);
  const percent =
    ((income * BigInt(rule.ratePercent) + centDivisor / BigInt(2)) /
      centDivisor) *
    unitsPerCent;
  const allowance = percent > cap ? cap : percent;
  return {
    currency: rule.currency,
    taxableIncome: formatRecordUnits(income),
    allowance: formatRecordUnits(allowance),
    contributions: formatRecordUnits(contributions),
    deduction: formatRecordUnits(allowance + contributions),
  };
}
