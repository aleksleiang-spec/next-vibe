import { z } from "zod";

import { FINANCE_CONFIG } from "./config";
import { startOfUtcHour } from "./logic";
import type { JsonValue } from "./sources/http";

const BALANCE_PRECISION_USD = 0.000002;
const DRIFT_LIMIT_PERCENT = 5;

interface BalanceSample {
  day: Date;
  capturedAt: Date;
  remainingUsd: number | null;
  credentialFingerprint: string;
}

export type OpenUncensoredBalanceWindow =
  | {
      status: "ready";
      from: Date;
      to: Date;
      openingUsd: number;
      closingUsd: number;
    }
  | { status: "balanceGap" | "invalidBalance" | "credentialChanged" };

/** Use the actual capture times at the two UTC midnight buckets. */
export function openUncensoredBalanceWindow(
  samples: readonly BalanceSample[],
  startDay: Date,
): OpenUncensoredBalanceWindow {
  const [opening, closing] = samples;
  if (
    !opening ||
    !closing ||
    opening.day.getTime() !== startDay.getTime() ||
    closing.day.getTime() !== startDay.getTime() + FINANCE_CONFIG.dayMs
  ) {
    return { status: "balanceGap" };
  }
  if (
    startOfUtcHour(opening.capturedAt).getTime() !== opening.day.getTime() ||
    startOfUtcHour(closing.capturedAt).getTime() !== closing.day.getTime() ||
    opening.remainingUsd === null ||
    closing.remainingUsd === null ||
    !Number.isFinite(opening.remainingUsd) ||
    !Number.isFinite(closing.remainingUsd)
  ) {
    return { status: "invalidBalance" };
  }
  if (opening.credentialFingerprint !== closing.credentialFingerprint) {
    return { status: "credentialChanged" };
  }
  return {
    status: "ready",
    from: opening.capturedAt,
    to: closing.capturedAt,
    openingUsd: opening.remainingUsd,
    closingUsd: closing.remainingUsd,
  };
}

const fundingSchema = z.object({
  from: z.string().datetime(),
  to: z.string().datetime(),
  adjustments: z.array(
    z.object({
      id: z.string().trim().min(1),
      at: z.string().datetime(),
      usd: z.number(),
    }),
  ),
});

type FundingEvidence = z.output<typeof fundingSchema>;

export function parseOpenUncensoredFundingEvidence(
  value: string | undefined,
): FundingEvidence | null {
  if (!value) {
    return null;
  }
  try {
    const parsed = fundingSchema.safeParse(JSON.parse(value));
    if (!parsed.success) {
      return null;
    }
    const { from, to, adjustments } = parsed.data;
    const start = Date.parse(from);
    const end = Date.parse(to);
    if (
      start >= end ||
      adjustments.some(
        ({ at }) => Date.parse(at) < start || Date.parse(at) >= end,
      ) ||
      new Set(adjustments.map(({ id }) => id)).size !== adjustments.length
    ) {
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

const attemptArraySchema = z.array(
  z.object({
    id: z.string().nullish(),
    startedAt: z.number().optional(),
    endedAt: z.number().optional(),
    usd: z.number().nonnegative(),
    billingBasis: z.enum([
      "estimate",
      "host-tariff",
      "reported-cost",
      "no-charge-evidence",
    ]),
    settlementMultiplier: z.number().optional(),
  }),
);

interface AttemptLedgerRow {
  createdAt: Date;
  receipts: JsonValue;
}

export function sumOpenUncensoredAttempts(
  rows: readonly AttemptLedgerRow[],
  from: Date,
  to: Date,
): {
  attempts: number;
  estimateUsd: number;
  tariffUsd: number;
  reportedUsd: number;
  missingEvidence: boolean;
} {
  const totals = {
    attempts: 0,
    estimateUsd: 0,
    tariffUsd: 0,
    reportedUsd: 0,
    missingEvidence: false,
  };
  const seen = new Map<
    string,
    {
      usd: number;
      endedAt: number;
      basis: string;
      multiplier: number | undefined;
    }
  >();
  const start = from.getTime();
  const end = to.getTime();
  for (const row of rows) {
    const parsed = attemptArraySchema.safeParse(row.receipts);
    if (!parsed.success || parsed.data.length === 0) {
      // These rows lack a provider completion time. A debit during the window
      // could belong to it, and a later debit may be a late settlement.
      totals.missingEvidence ||= row.createdAt.getTime() >= start;
      continue;
    }
    for (const receipt of parsed.data) {
      const { startedAt, endedAt, billingBasis, usd, settlementMultiplier } =
        receipt;
      if (endedAt === undefined) {
        totals.missingEvidence ||= startedAt === undefined || startedAt < end;
        continue;
      }
      const inWindow = endedAt >= start && endedAt < end;
      const id = receipt.id?.trim();
      const multiplier =
        billingBasis === "reported-cost" ? undefined : settlementMultiplier;
      if (
        !id ||
        (startedAt !== undefined && endedAt < startedAt) ||
        billingBasis === "no-charge-evidence" ||
        usd <= 0 ||
        (billingBasis !== "reported-cost" &&
          (multiplier === undefined || multiplier <= 1))
      ) {
        totals.missingEvidence ||= inWindow;
        continue;
      }
      const prior = seen.get(id);
      if (prior) {
        totals.missingEvidence ||=
          (inWindow || (prior.endedAt >= start && prior.endedAt < end)) &&
          (prior.usd !== usd ||
            prior.endedAt !== endedAt ||
            prior.basis !== billingBasis ||
            prior.multiplier !== multiplier);
        continue;
      }
      seen.set(id, { usd, endedAt, basis: billingBasis, multiplier });
      if (!inWindow) {
        continue;
      }
      totals.attempts += 1;
      // The persisted tariff and fallback USD include the multiplier in use
      // when the attempt ran. A pricing deployment can change it mid-window.
      // Reported USD is the provider's amount. All are pre-markup.
      if (billingBasis === "estimate") {
        totals.estimateUsd += usd;
      } else if (billingBasis === "host-tariff") {
        totals.tariffUsd += usd;
      } else {
        totals.reportedUsd += usd;
      }
    }
  }
  return totals;
}

export function reconcileOpenUncensoredSpend(
  balanceWindow: Extract<OpenUncensoredBalanceWindow, { status: "ready" }>,
  ledger: ReturnType<typeof sumOpenUncensoredAttempts>,
  funding: FundingEvidence | null,
):
  | {
      status: "fundingUnresolved";
      reason: "missingOrInvalid" | "windowNotCovered" | "balanceInconsistent";
    }
  | {
      status: "missingAttempts";
      actualUsd: number;
      fundingUsd: number;
      recordedUsd: number | null;
      recordedDriftPercent: number | null;
    }
  | {
      status: "withinLimit" | "drift";
      actualUsd: number;
      fundingUsd: number;
      ledgerUsd: number;
      driftPercent: number | null;
    } {
  const start = balanceWindow.from.getTime();
  const end = balanceWindow.to.getTime();
  if (!funding) {
    return { status: "fundingUnresolved", reason: "missingOrInvalid" };
  }
  if (Date.parse(funding.from) > start || Date.parse(funding.to) < end) {
    return { status: "fundingUnresolved", reason: "windowNotCovered" };
  }
  const fundingUsd = funding.adjustments.reduce((total, { at, usd }) => {
    const time = Date.parse(at);
    return total + (time >= start && time < end ? usd : 0);
  }, 0);
  const actualUsd =
    balanceWindow.openingUsd + fundingUsd - balanceWindow.closingUsd;
  if (!Number.isFinite(actualUsd) || actualUsd < -BALANCE_PRECISION_USD) {
    // A rise unexplained by the documented adjustments contradicts them.
    return { status: "fundingUnresolved", reason: "balanceInconsistent" };
  }
  const actual = Math.max(0, actualUsd);
  const ledgerUsd = ledger.estimateUsd + ledger.tariffUsd + ledger.reportedUsd;
  if (
    ledger.missingEvidence ||
    ledger.attempts === 0 ||
    !Number.isFinite(ledgerUsd)
  ) {
    const recordedUsd =
      ledger.attempts > 0 && Number.isFinite(ledgerUsd) ? ledgerUsd : null;
    return {
      status: "missingAttempts",
      actualUsd: actual,
      fundingUsd,
      recordedUsd,
      recordedDriftPercent:
        actual > 0 && recordedUsd !== null
          ? ((recordedUsd - actual) / actual) * 100
          : null,
    };
  }
  const driftPercent =
    actual > 0 ? ((ledgerUsd - actual) / actual) * 100 : null;
  const limit = DRIFT_LIMIT_PERCENT / 100;
  const outsideLimit =
    ledgerUsd < actual * (1 - limit) || ledgerUsd > actual * (1 + limit);
  return {
    status: outsideLimit ? "drift" : "withinLimit",
    actualUsd: actual,
    fundingUsd,
    ledgerUsd,
    driftPercent,
  };
}
