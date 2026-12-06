/**
 * Finance Logic
 *
 * Pure functions: currency conversion, margin computation, spike / drain /
 * refund / cancellation detection, alert dedup. No I/O, so the thresholds are
 * unit-testable. Alerts are used in the admin, mail and error log.
 */

/* eslint-disable i18next/no-literal-string */

import { z } from "zod";

import { FINANCE_CONFIG } from "./config";
import {
  AlertSeverity,
  type AlertSeverityValue,
  CostCoverage,
  type CostCoverageValue,
  FinanceAlertType,
  type FinanceAlertTypeValue,
  FinanceSource,
  type FinanceSourceValue,
  ThresholdKey,
  type ThresholdKeyValue,
} from "./enum";
import type { FinanceT } from "./i18n";

// ─── Thresholds ──────────────────────────────────────────────────────────────

export interface Thresholds {
  marginFloorPct: number;
  drainMultiplier: number;
  hourlySpendCapUsd: number;
  minSpikeUsd: number;
  refundRatePct: number;
  disputeCountDaily: number;
  cancellationMultiplier: number;
  cancellationMin: number;
  billingGapPct: number;
  alertDedupHours: number;
  minRevenueUsd: number;
  minCostUsd: number;
  openrouterAutoTopUpFloorUsd: number;
  openrouterAutoTopUpGraceHours: number;
  gabLowBalanceCredits: number;
  uncensoredAiLowBalanceUsd: number;
  freedomGptLowBalanceCredits: number;
  nanoGptAutoTopUpFloorUsd: number;
  nanoGptAutoTopUpGraceHours: number;
  veniceAutoTopUpFloorUsd: number;
  veniceAutoTopUpGraceHours: number;
  modelsLabAutoTopUpFloorUsd: number;
  modelsLabAutoTopUpGraceHours: number;
  edenAiLowBalanceUsd: number;
  mojeekLowBalanceUsd: number;
  yepLowBalanceUsd: number;
  braveLowBalanceUsd: number;
  kagiLowBalanceUsd: number;
  openUncensoredLowBalanceUsd: number;
}

export const DEFAULT_THRESHOLDS: Thresholds = {
  ...FINANCE_CONFIG.thresholdDefaults,
};

/** ThresholdKey -> Thresholds field. */
export const THRESHOLD_FIELD: Readonly<
  Record<typeof ThresholdKeyValue, keyof Thresholds>
> = {
  [ThresholdKey.MARGIN_FLOOR_PCT]: "marginFloorPct",
  [ThresholdKey.DRAIN_MULTIPLIER]: "drainMultiplier",
  [ThresholdKey.HOURLY_SPEND_CAP_USD]: "hourlySpendCapUsd",
  [ThresholdKey.MIN_SPIKE_USD]: "minSpikeUsd",
  [ThresholdKey.REFUND_RATE_PCT]: "refundRatePct",
  [ThresholdKey.DISPUTE_COUNT_DAILY]: "disputeCountDaily",
  [ThresholdKey.CANCELLATION_MULTIPLIER]: "cancellationMultiplier",
  [ThresholdKey.CANCELLATION_MIN]: "cancellationMin",
  [ThresholdKey.BILLING_GAP_PCT]: "billingGapPct",
  [ThresholdKey.ALERT_DEDUP_HOURS]: "alertDedupHours",
  [ThresholdKey.MIN_REVENUE_USD]: "minRevenueUsd",
  [ThresholdKey.MIN_COST_USD]: "minCostUsd",
  [ThresholdKey.OPENROUTER_AUTO_TOP_UP_FLOOR_USD]:
    "openrouterAutoTopUpFloorUsd",
  [ThresholdKey.OPENROUTER_AUTO_TOP_UP_GRACE_HOURS]:
    "openrouterAutoTopUpGraceHours",
  [ThresholdKey.GAB_LOW_BALANCE_CREDITS]: "gabLowBalanceCredits",
  [ThresholdKey.UNCENSORED_AI_LOW_BALANCE_USD]: "uncensoredAiLowBalanceUsd",
  [ThresholdKey.FREEDOM_GPT_LOW_BALANCE_CREDITS]: "freedomGptLowBalanceCredits",
  [ThresholdKey.NANO_GPT_AUTO_TOP_UP_FLOOR_USD]: "nanoGptAutoTopUpFloorUsd",
  [ThresholdKey.NANO_GPT_AUTO_TOP_UP_GRACE_HOURS]: "nanoGptAutoTopUpGraceHours",
  [ThresholdKey.VENICE_AUTO_TOP_UP_FLOOR_USD]: "veniceAutoTopUpFloorUsd",
  [ThresholdKey.VENICE_AUTO_TOP_UP_GRACE_HOURS]: "veniceAutoTopUpGraceHours",
  [ThresholdKey.MODELSLAB_AUTO_TOP_UP_FLOOR_USD]: "modelsLabAutoTopUpFloorUsd",
  [ThresholdKey.MODELSLAB_AUTO_TOP_UP_GRACE_HOURS]:
    "modelsLabAutoTopUpGraceHours",
  [ThresholdKey.EDEN_AI_LOW_BALANCE_USD]: "edenAiLowBalanceUsd",
  [ThresholdKey.MOJEEK_LOW_BALANCE_USD]: "mojeekLowBalanceUsd",
  [ThresholdKey.YEP_LOW_BALANCE_USD]: "yepLowBalanceUsd",
  [ThresholdKey.BRAVE_LOW_BALANCE_USD]: "braveLowBalanceUsd",
  [ThresholdKey.KAGI_LOW_BALANCE_USD]: "kagiLowBalanceUsd",
  [ThresholdKey.OPEN_UNCENSORED_LOW_BALANCE_USD]: "openUncensoredLowBalanceUsd",
};

export interface ThresholdOverride {
  key: typeof ThresholdKeyValue;
  value: number;
  enabled: boolean;
}

/** Defaults overlaid with enabled admin rows. A disabled row falls back to the default. */
export function resolveThresholds(rows: ThresholdOverride[]): Thresholds {
  const resolved: Thresholds = { ...DEFAULT_THRESHOLDS };
  for (const row of rows) {
    const field = THRESHOLD_FIELD[row.key];
    // Older deployments can have overrides for retired balance policies.
    if (row.enabled && field !== undefined) {
      resolved[field] = row.value;
    }
  }
  return resolved;
}

// ─── Money ───────────────────────────────────────────────────────────────────

/** Minor units (cents) of any currency to USD; null for a currency without a rate. */
export function minorToUsd(
  amountMinor: number,
  currency: string,
): number | null {
  const rate = FINANCE_CONFIG.fxToUsd[currency.toLowerCase()];
  if (rate === undefined) {
    return null;
  }
  return round2((amountMinor / 100) * rate);
}

export function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function startOfUtcDay(date: Date): Date {
  return new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()),
  );
}

export function startOfUtcHour(date: Date): Date {
  return new Date(
    Date.UTC(
      date.getUTCFullYear(),
      date.getUTCMonth(),
      date.getUTCDate(),
      date.getUTCHours(),
    ),
  );
}

export function dayKey(date: Date): string {
  return startOfUtcDay(date).toISOString().slice(0, 10);
}

// ─── Cost coverage ─────────────────────────────────────────────────────────────

const HOUR_MS = FINANCE_CONFIG.hourMs;

/**
 * How trustworthy a day's upstream-cost figure is, from the provider-snapshot
 * coverage of that UTC day. Pure so it is unit-testable.
 *
 *  - NONE:     no snapshot in the day (every day before cost tracking began, or
 *              a day the cron never ran) - cost is genuinely unknown.
 *  - PARTIAL:  the day straddles the start of tracking, or has a wide gap in its
 *              hourly readings - we have *some* cost but not the whole day.
 *  - COMPLETE: the day is fully inside the tracked period and its elapsed hours
 *              are covered (within a small gap tolerance) - cost is trustworthy.
 *
 * A not-yet-finished "today" is judged against the hours elapsed so far, so a
 * fully-tracked today reads COMPLETE for the margin-to-date.
 */
export function classifyCostCoverage(input: {
  /** Distinct hour buckets in [dayStart, dayEnd) that have a provider snapshot. */
  snapshotHours: number;
  dayStart: Date;
  /** Exclusive end of the UTC day (dayStart + 24h). */
  dayEnd: Date;
  /** Hour-floored earliest provider snapshot ever, or null when none exist. */
  firstSnapshotHour: Date | null;
  now: Date;
  gapToleranceHours: number;
}): typeof CostCoverageValue {
  if (input.firstSnapshotHour === null || input.snapshotHours <= 0) {
    return CostCoverage.NONE;
  }
  // The day must begin at or after tracking started to be fully coverable.
  if (input.dayStart.getTime() < input.firstSnapshotHour.getTime()) {
    return CostCoverage.PARTIAL;
  }
  // Hours we could expect to see so far: the day up to min(dayEnd, now).
  const horizon = Math.min(input.dayEnd.getTime(), input.now.getTime());
  const expectedHours = Math.max(
    0,
    Math.floor((horizon - input.dayStart.getTime()) / HOUR_MS),
  );
  if (expectedHours <= 1) {
    // Barely into the day: one reading is all we could have.
    return input.snapshotHours >= expectedHours
      ? CostCoverage.COMPLETE
      : CostCoverage.PARTIAL;
  }
  return input.snapshotHours >= expectedHours - input.gapToleranceHours
    ? CostCoverage.COMPLETE
    : CostCoverage.PARTIAL;
}

// ─── Margin ──────────────────────────────────────────────────────────────────

export interface MarginInput {
  grossRevenueUsd: number;
  refundsUsd: number;
  disputesUsd: number;
  /** Payment processor fees: a real cost of revenue, subtracted from margin. */
  processorFeesUsd: number;
  upstreamCostUsd: number;
  internalBilledUsd: number;
}

export interface MarginResult {
  netRevenueUsd: number;
  grossMarginUsd: number;
  /** null when there is no net revenue to divide by */
  grossMarginPct: number | null;
  /** (upstream - billed) / billed * 100, null when nothing was billed */
  billingGapPct: number | null;
}

export function computeMargin(input: MarginInput): MarginResult {
  const netRevenueUsd = round2(
    input.grossRevenueUsd - input.refundsUsd - input.disputesUsd,
  );
  const grossMarginUsd = round2(
    netRevenueUsd - input.processorFeesUsd - input.upstreamCostUsd,
  );
  const grossMarginPct =
    netRevenueUsd > 0 ? round2((grossMarginUsd / netRevenueUsd) * 100) : null;
  const billingGapPct =
    input.internalBilledUsd > 0
      ? round2(
          ((input.upstreamCostUsd - input.internalBilledUsd) /
            input.internalBilledUsd) *
            100,
        )
      : null;
  return { netRevenueUsd, grossMarginUsd, grossMarginPct, billingGapPct };
}

// ─── Provider spend ──────────────────────────────────────────────────────────

export interface ProviderReading {
  balanceUsd: number | null;
  cumulativeUsageUsd: number | null;
}

export interface SpendDelta {
  spendUsd: number;
  elapsedHours: number;
}

/**
 * Spend between two readings. A provider usage counter wins (it ignores
 * top-ups); otherwise a balance drop is the observed lower bound on spend.
 * null when the readings cannot be compared.
 */
export function spendBetween(
  previous: ProviderReading & { at: Date },
  current: ProviderReading & { at: Date },
): SpendDelta | null {
  const elapsedHours = Math.max(
    (current.at.getTime() - previous.at.getTime()) / FINANCE_CONFIG.hourMs,
    0,
  );
  if (elapsedHours === 0) {
    return null;
  }
  if (
    previous.cumulativeUsageUsd !== null &&
    current.cumulativeUsageUsd !== null
  ) {
    return {
      spendUsd: round6(
        Math.max(current.cumulativeUsageUsd - previous.cumulativeUsageUsd, 0),
      ),
      elapsedHours,
    };
  }
  if (previous.balanceUsd !== null && current.balanceUsd !== null) {
    return {
      spendUsd: round6(Math.max(previous.balanceUsd - current.balanceUsd, 0)),
      elapsedHours,
    };
  }
  return null;
}

/**
 * A wallet refill offsets spend between readings. Use the billed ledger total
 * when the wallet rose, or when the shortfall is larger than both $1 and the
 * normal reconciliation tolerance. The latter catches refills during a net
 * balance drop without replacing measured spend for ordinary pricing drift.
 */
export function spendAfterPossibleTopUp(
  previousBalanceUsd: number,
  balanceUsd: number,
  ledgerSpendUsd: number,
): number | null {
  const balanceSpendUsd = Math.max(previousBalanceUsd - balanceUsd, 0);
  const gap = ledgerSpendUsd - balanceSpendUsd;
  return Number.isFinite(ledgerSpendUsd) &&
    gap > 0 &&
    (balanceUsd > previousBalanceUsd ||
      gap >
        Math.max(1, ledgerSpendUsd * FINANCE_CONFIG.providerLedgerTolerance))
    ? round6(ledgerSpendUsd)
    : null;
}

function round6(value: number): number {
  return Math.round(value * 1_000_000) / 1_000_000;
}

// ─── Trailing spend rate ───────────────────────────────────────────────────────

export interface TrailingSpendInput {
  /**
   * Total upstream cost over the baseline window, USD. Includes cost that fell
   * inside a gap (a single reading spanning many hours): the money was spent, so
   * it counts toward the rate even though we cannot place it in a clean hour.
   */
  windowSpendUsd: number;
  /**
   * Hours of the window with gap-free snapshot coverage - the sum of the elapsed
   * time of intervals short enough to trust (<= 1 + costGapToleranceHours).
   * Long gaps are unobserved time and are excluded.
   */
  coveredHours: number;
}

export interface TrailingRate {
  /** True $/h over covered time, or null when there is too little covered data. */
  perHourUsd: number | null;
  /** Gap-free hours the rate was measured over (0 when none). */
  coveredHours: number;
  coverage: typeof CostCoverageValue;
}

/**
 * Trailing spend RATE for the drain tripwire, gap-robust.
 *
 * The true dollars-per-hour is the window's total upstream cost over the hours we
 * actually have gap-free coverage for - NOT over wall-clock hours. Dividing by
 * wall-clock time counts every un-snapshotted hour as $0 and dilutes the baseline
 * until any normal hour reads as an 8x spike (the exact false "key compromise"
 * this fixes): e.g. ~$6.4 of real cost measured over ~3 covered hours is ~$2.1/h,
 * but spread across a 24h window with 21 missing hours it collapses to ~$0.3/h.
 *
 * Gap intervals are unobserved time: their cost still counts (numerator), the
 * uncertain hours do not (denominator). Under baselineMinCoveredHours of gap-free
 * data there is no meaningful rate - insufficient data, so the rate is null and
 * the relative tripwire stays silent while the absolute hourly cap still guards.
 */
export function trailingSpendRate(input: TrailingSpendInput): TrailingRate {
  const coveredHours = Math.max(input.coveredHours, 0);
  const coverage: typeof CostCoverageValue =
    coveredHours >= FINANCE_CONFIG.baselineMinCoveredHours
      ? CostCoverage.COMPLETE
      : coveredHours > 0
        ? CostCoverage.PARTIAL
        : CostCoverage.NONE;
  const perHourUsd =
    coverage === CostCoverage.COMPLETE
      ? round6(Math.max(input.windowSpendUsd, 0) / coveredHours)
      : null;
  return { perHourUsd, coveredHours: round2(coveredHours), coverage };
}

// ─── Alerts ──────────────────────────────────────────────────────────────────

export interface AlertCandidate {
  type: typeof FinanceAlertTypeValue;
  severity: typeof AlertSeverityValue;
  subject: string;
  dedupKey: string;
  message: string;
  metadata: Record<string, string | number | boolean | null>;
}

const money = (value: number): string => `$${value.toFixed(2)}`;

export const AUTO_TOP_UP_THRESHOLDS: Partial<
  Record<
    typeof FinanceSourceValue,
    { floorUsd: keyof Thresholds; graceHours: keyof Thresholds }
  >
> = {
  [FinanceSource.OPENROUTER]: {
    floorUsd: "openrouterAutoTopUpFloorUsd",
    graceHours: "openrouterAutoTopUpGraceHours",
  },
  [FinanceSource.NANO_GPT]: {
    floorUsd: "nanoGptAutoTopUpFloorUsd",
    graceHours: "nanoGptAutoTopUpGraceHours",
  },
  [FinanceSource.VENICE]: {
    floorUsd: "veniceAutoTopUpFloorUsd",
    graceHours: "veniceAutoTopUpGraceHours",
  },
  [FinanceSource.MODELSLAB]: {
    floorUsd: "modelsLabAutoTopUpFloorUsd",
    graceHours: "modelsLabAutoTopUpGraceHours",
  },
};

export function detectAutoTopUpLowBalance(input: {
  provider: typeof FinanceSourceValue;
  providerLabel: string;
  balanceUsd: number;
  floorUsd: number;
  graceHours: number;
  since: Date;
  now: Date;
}): AlertCandidate | null {
  const {
    provider,
    providerLabel,
    balanceUsd,
    floorUsd,
    graceHours,
    since,
    now,
  } = input;
  const elapsedHours = (now.getTime() - since.getTime()) / HOUR_MS;
  if (graceHours > 0 && elapsedHours <= graceHours) {
    return null;
  }
  return {
    type: FinanceAlertType.LOW_BALANCE,
    severity: AlertSeverity.CRITICAL,
    subject: provider,
    dedupKey: `low-balance:${provider}:critical`,
    message: `${providerLabel} balance is ${money(balanceUsd)}, below ${money(floorUsd)} for ${round2(elapsedHours)} hours. Check whether the automatic top-up succeeded.`,
    metadata: {
      balanceUsd: round2(balanceUsd),
      thresholdUsd: floorUsd,
      graceHours,
      elapsedHours: round2(elapsedHours),
    },
  };
}

/**
 * A provider whose balance reading keeps failing is a blind spot: no low-balance
 * alert can fire without a reading. Raised once the last good reading is older
 * than FINANCE_CONFIG.staleReadingHours (or never existed).
 */
export function detectStaleReading(input: {
  provider: typeof FinanceSourceValue;
  providerLabel: string;
  reason: string | null;
  lastOkAt: Date | null;
  now: Date;
}): AlertCandidate | null {
  const { provider, providerLabel, reason, lastOkAt, now } = input;
  const staleHours = lastOkAt
    ? (now.getTime() - lastOkAt.getTime()) / HOUR_MS
    : null;
  if (staleHours !== null && staleHours <= FINANCE_CONFIG.staleReadingHours) {
    return null;
  }
  const since =
    staleHours === null
      ? "no successful reading on record"
      : `last good reading ${round2(staleHours)} hours ago`;
  return {
    type: FinanceAlertType.LOW_BALANCE,
    severity: AlertSeverity.CRITICAL,
    subject: provider,
    dedupKey: `stale-reading:${provider}`,
    message: `${providerLabel} balance cannot be read (${since}): ${reason ?? "unknown reason"}. An empty balance would go unnoticed until it is fixed.`,
    metadata: {
      staleHours: staleHours === null ? null : round2(staleHours),
      reason: reason ?? null,
    },
  };
}

export const CREDIT_BALANCE_THRESHOLDS: Partial<
  Record<typeof FinanceSourceValue, keyof Thresholds>
> = {
  [FinanceSource.GAB]: "gabLowBalanceCredits",
  [FinanceSource.FREEDOM_GPT]: "freedomGptLowBalanceCredits",
  // USD wallets without auto top-up: same floor logic, the unit is dollars.
  [FinanceSource.EDEN_AI]: "edenAiLowBalanceUsd",
  [FinanceSource.MOJEEK]: "mojeekLowBalanceUsd",
  [FinanceSource.YEP]: "yepLowBalanceUsd",
  [FinanceSource.BRAVE]: "braveLowBalanceUsd",
  [FinanceSource.KAGI]: "kagiLowBalanceUsd",
  [FinanceSource.OPEN_UNCENSORED]: "openUncensoredLowBalanceUsd",
};

/** Providers whose CREDIT_BALANCE_THRESHOLDS floor is in USD, not credits. */
export const USD_BALANCE_FLOOR_SOURCES: ReadonlySet<typeof FinanceSourceValue> =
  new Set([
    FinanceSource.EDEN_AI,
    FinanceSource.MOJEEK,
    FinanceSource.YEP,
    FinanceSource.BRAVE,
    FinanceSource.KAGI,
    FinanceSource.OPEN_UNCENSORED,
  ]);

export function detectCreditLowBalance(input: {
  provider: typeof FinanceSourceValue;
  providerLabel: string;
  balance: number;
  warningFloor: number;
  /** "usd" for a dollar wallet; credits otherwise */
  unit?: "usd" | "credits";
  activeKeyCredits?: number;
  criticalFraction?: number;
}): AlertCandidate | null {
  const { provider, providerLabel, balance, warningFloor, activeKeyCredits } =
    input;
  const amount = (value: number): string =>
    input.unit === "usd" ? money(value) : `${value} credits`;
  if (warningFloor <= 0 || balance >= warningFloor) {
    return null;
  }
  const criticalFloor =
    warningFloor *
    (input.criticalFraction ?? FINANCE_CONFIG.creditLowBalanceCriticalFraction);
  const critical = balance < criticalFloor;
  const threshold = critical ? criticalFloor : warningFloor;
  const remaining =
    activeKeyCredits === undefined
      ? `${amount(balance)} remaining`
      : `${activeKeyCredits} credits (${amount(balance)}) remaining on active API keys`;
  return {
    type: FinanceAlertType.LOW_BALANCE,
    severity: critical ? AlertSeverity.CRITICAL : AlertSeverity.WARNING,
    subject: provider,
    dedupKey: `low-balance:${provider}:${critical ? "critical" : "warning"}`,
    message: `Low ${providerLabel} balance: ${remaining}, below ${amount(threshold)}. Check the account's credits and top-up settings.`,
    metadata:
      activeKeyCredits === undefined
        ? { balanceCredits: balance, thresholdCredits: threshold }
        : {
            balanceCredits: activeKeyCredits,
            balanceUsd: round2(balance),
            thresholdUsd: round2(threshold),
          },
  };
}

/**
 * Where a provider's spend figure comes from:
 *  - provider-api: the provider's own balance / usage API. A spike there is money
 *    leaving OUR account at the provider, so it can mean a stolen key.
 *  - usage-ledger: provider USD spend is unavailable. Spend is estimated
 *    from our own credit_transactions (billed calls x creditCost), so it only ever
 *    sees calls our users made and paid for through us. Key theft is invisible to
 *    it; a spike is a usage spike, and the real question is whether billing covered it.
 */
export type SpendBasis = "provider-api" | "usage-ledger";

export interface LedgerWalletShare {
  /** Operator-facing wallet owner, e.g. "user <uuid>" / "lead <uuid>". */
  wallet: string;
  /** Credits this wallet was billed on the provider's models in the window. */
  credits: number;
}

/** Who / what drove the ledger-estimated spend in the alert window. */
export interface LedgerUsageBreakdown {
  /** Distinct billed calls (assistant turns) in the window. */
  calls: number;
  /** All credits billed on the provider's models in the window. */
  billedCredits: number;
  /** Recorded provider costs plus estimates for rows without recorded costs. */
  upstreamCostUsd: number;
  /** Portion of upstreamCostUsd derived from fallback rates or billed credits. */
  estimatedUpstreamCostUsd?: number;
  /**
   * Recorded generation attempts the provider billed in the window that no
   * ledger row charged (absorbed). Not part of upstreamCostUsd: it explains
   * the wallet's gap to the ledger.
   */
  absorbedCostUsd?: number;
  /** Part of billedCredits paid from packs (purchased, subscription, earned, bonus). */
  packCredits: number;
  /** Part of billedCredits paid from the free allowance. */
  freeCredits: number;
  walletCount: number;
  /** Biggest wallets first (at most a handful). */
  topWallets: LedgerWalletShare[];
}

const KEY_THEFT_NOTE = (label: string): string =>
  `Key theft on ${label} is only visible in its own dashboard: this monitor cannot see calls made outside unbottled.ai.`;

const pct = (part: number, whole: number): number =>
  whole > 0 ? round2((part / whole) * 100) : 0;

function describeTopWallets(ledger: LedgerUsageBreakdown): string {
  return ledger.topWallets
    .map(
      (w) => `${w.wallet} ${pct(w.credits, ledger.billedCredits).toFixed(0)}%`,
    )
    .join(", ");
}

interface LedgerAssessment {
  severity: typeof AlertSeverityValue;
  /** Who / what + billed vs estimated cost + margin verdict + key-theft note. */
  detail: string;
  metadata: Record<string, string | number | null>;
}

/**
 * Severity + explanation for a ledger-estimated spike. The spend was billed to
 * our own users, so it is a usage spike, not a key compromise: WARNING while the
 * credits billed cover the estimated upstream cost, CRITICAL (a margin problem)
 * when they do not. Without a breakdown the margin is unknown: WARNING.
 */
function assessLedgerSpike(input: {
  providerLabel: string;
  spendUsd: number;
  ledger: LedgerUsageBreakdown | null;
}): LedgerAssessment {
  const note = KEY_THEFT_NOTE(input.providerLabel);
  const { ledger } = input;
  if (ledger === null) {
    return {
      severity: AlertSeverity.WARNING,
      detail: `Ledger breakdown unavailable, margin unknown. ${note}`,
      metadata: { spendBasis: "usage-ledger" },
    };
  }
  const creditUsd = FINANCE_CONFIG.creditValueUsd;
  const billedUsd = round2(ledger.billedCredits * creditUsd);
  const packUsd = round2(ledger.packCredits * creditUsd);
  const freeUsd = round2(ledger.freeCredits * creditUsd);
  const covered = billedUsd >= input.spendUsd;
  const marginPct =
    billedUsd > 0
      ? round2(((billedUsd - input.spendUsd) / billedUsd) * 100)
      : null;
  const top = describeTopWallets(ledger);
  const who = `${ledger.calls} calls from ${ledger.walletCount} wallet${ledger.walletCount === 1 ? "" : "s"}${top ? ` (top: ${top})` : ""}.`;
  const billed = `Billed ${money(billedUsd)} in credits (pack ${money(packUsd)}, free ${money(freeUsd)}) vs ${money(input.spendUsd)} estimated upstream cost`;
  const verdict = covered
    ? `${billed}, margin ${(marginPct ?? 0).toFixed(1)}%: covered, no loss.`
    : `${billed}: billing does NOT cover the estimated cost (shortfall ${money(round2(input.spendUsd - billedUsd))}). Margin problem: check this provider's model pricing.`;
  return {
    severity: covered ? AlertSeverity.WARNING : AlertSeverity.CRITICAL,
    detail: `${who} ${verdict} ${note}`,
    metadata: {
      spendBasis: "usage-ledger",
      ledgerCalls: ledger.calls,
      ledgerWallets: ledger.walletCount,
      topWallet: ledger.topWallets[0]?.wallet ?? null,
      topWalletSharePct:
        ledger.topWallets[0] === undefined
          ? null
          : pct(ledger.topWallets[0].credits, ledger.billedCredits),
      billedUsd,
      packCreditsUsd: packUsd,
      freeCreditsUsd: freeUsd,
      ledgerMarginPct: marginPct,
    },
  };
}

const providerSpendAlertMetadata = z.object({
  spendBasis: z.literal("provider-api"),
  providerLabel: z.string(),
  ledgerExplained: z.boolean(),
  ledgerUnderRecorded: z.boolean().optional(),
  ledgerUpstreamCostUsd: z.number().nullable(),
  ledgerEstimatedUpstreamCostUsd: z.number().optional(),
  ledgerAbsorbedCostUsd: z.number().optional(),
  ledgerShortfallUsd: z.number().optional(),
  topWallets: z.string(),
  spendUsd: z.number(),
  spendDay: z.string().optional(),
  elapsedHours: z.number(),
  perHourUsd: z.number(),
  hourlySpendCapUsd: z.number(),
  trailingAvgHourlyUsd: z.number().nullable(),
  trailingAvgDailyUsd: z.number().nullable().optional(),
  trailingCoveredHours: z.number(),
  drainRatio: z.number().nullable(),
  drainMultiplier: z.number(),
});

type ProviderSpendAlertType =
  | typeof FinanceAlertType.SPEND_SPIKE
  | typeof FinanceAlertType.BALANCE_DRAIN;

/** Render provider API alerts in the reader's locale, including stored alerts. */
export function formatProviderSpendAlert(
  type: AlertCandidate["type"],
  metadata: AlertCandidate["metadata"],
  t: FinanceT,
): string | null {
  if (
    type !== FinanceAlertType.SPEND_SPIKE &&
    type !== FinanceAlertType.BALANCE_DRAIN
  ) {
    return null;
  }
  const parsed = providerSpendAlertMetadata.safeParse(metadata);
  return parsed.success
    ? providerSpendAlertMessage(type, parsed.data, t)
    : null;
}

function providerSpendAlertMessage(
  type: ProviderSpendAlertType,
  facts: z.output<typeof providerSpendAlertMetadata>,
  t: FinanceT,
): string {
  const lead = facts.ledgerExplained
    ? t("spendAlert.explained", { provider: facts.providerLabel })
    : facts.ledgerUnderRecorded
      ? t("spendAlert.underRecorded", { provider: facts.providerLabel })
      : t("spendAlert.unexplained", { provider: facts.providerLabel });
  const hourlyDetail = (): string =>
    type === FinanceAlertType.SPEND_SPIKE
      ? t("spendAlert.cap", {
          spend: money(facts.spendUsd),
          hours: facts.elapsedHours.toFixed(1),
          rate: money(facts.perHourUsd),
          cap: money(facts.hourlySpendCapUsd),
        })
      : t("spendAlert.drain", {
          rate: money(facts.perHourUsd),
          ratio: (facts.drainRatio ?? 0).toFixed(1),
          baseline: money(facts.trailingAvgHourlyUsd ?? 0),
          coveredHours: facts.trailingCoveredHours.toFixed(1),
          limit: facts.drainMultiplier,
        });
  const hoursPerDay = FINANCE_CONFIG.dayMs / FINANCE_CONFIG.hourMs;
  const detail =
    facts.spendDay === undefined
      ? hourlyDetail()
      : type === FinanceAlertType.SPEND_SPIKE
        ? t("spendAlert.dailyCap", {
            day: facts.spendDay,
            spend: money(facts.spendUsd),
            cap: money(facts.hourlySpendCapUsd * hoursPerDay),
          })
        : t("spendAlert.dailyDrain", {
            day: facts.spendDay,
            spend: money(facts.spendUsd),
            ratio: (facts.drainRatio ?? 0).toFixed(1),
            baseline: money(facts.trailingAvgDailyUsd ?? 0),
            days: facts.trailingCoveredHours / hoursPerDay,
            limit: facts.drainMultiplier,
          });
  const ledger =
    facts.ledgerUpstreamCostUsd === null
      ? ""
      : ` ${t("spendAlert.ledgerCost", { cost: money(facts.ledgerUpstreamCostUsd) })}`;
  const absorbed =
    facts.ledgerAbsorbedCostUsd !== undefined && facts.ledgerAbsorbedCostUsd > 0
      ? ` ${t("spendAlert.absorbedCost", { cost: money(facts.ledgerAbsorbedCostUsd) })}`
      : "";
  const estimate =
    facts.ledgerUnderRecorded &&
    facts.ledgerShortfallUsd !== undefined &&
    facts.ledgerEstimatedUpstreamCostUsd !== undefined
      ? ` ${t("spendAlert.estimateGap", {
          gap: money(facts.ledgerShortfallUsd),
          estimated: money(facts.ledgerEstimatedUpstreamCostUsd),
        })}`
      : "";
  const wallets =
    facts.ledgerExplained && facts.topWallets
      ? ` ${t("spendAlert.topWallets", { wallets: facts.topWallets })}`
      : "";
  return `${lead} ${detail}${ledger}${absorbed}${estimate}${wallets}`;
}

/**
 * Spend-spike detector. Two independent tripwires on the spend since the last
 * reading, normalized to the configured hourly cap and baseline. For a closed
 * UTC day the equivalent cap and baseline are shown in dollars per day.
 *  - hard cap: more than hourlySpendCapUsd per hour
 *  - drain: more than drainMultiplier x the trailing hourly average
 * Both ignore spends below minSpikeUsd (noise on a quiet account).
 *
 * Provider-api spend is a WARNING if the ledger explains it, otherwise CRITICAL.
 * usage-ledger spend: worded as a usage spike from our own ledger (see
 * assessLedgerSpike); never "key compromise", since it cannot see key theft.
 */
export function detectProviderAnomalies(input: {
  provider: string;
  providerLabel: string;
  spendUsd: number;
  /** Closed UTC day for providers that post debits in daily batches. */
  spendDay?: string;
  elapsedHours: number;
  trailing: TrailingRate;
  balanceUsd: number | null;
  thresholds: Thresholds;
  spendBasis: SpendBasis;
  /** Billed usage by this provider's accounts during the same spend window. */
  ledgerUsage?: LedgerUsageBreakdown | null;
  t: FinanceT;
}): AlertCandidate[] {
  const { thresholds: th } = input;
  if (input.elapsedHours <= 0 || input.spendUsd < th.minSpikeUsd) {
    return [];
  }
  const perHour = input.spendUsd / input.elapsedHours;
  const trailingPerHour = input.trailing.perHourUsd;
  const hoursPerDay = FINANCE_CONFIG.dayMs / FINANCE_CONFIG.hourMs;
  const isDaily = input.spendDay !== undefined;
  const comparedSpend = isDaily ? input.spendUsd : perHour;
  const comparedCap = th.hourlySpendCapUsd * (isDaily ? hoursPerDay : 1);
  const comparedBaseline =
    trailingPerHour === null
      ? null
      : trailingPerHour * (isDaily ? hoursPerDay : 1);
  const out: AlertCandidate[] = [];
  const ledger =
    input.spendBasis === "usage-ledger"
      ? assessLedgerSpike({
          providerLabel: input.providerLabel,
          spendUsd: input.spendUsd,
          ledger: input.ledgerUsage ?? null,
        })
      : null;
  const ledgerCost = input.ledgerUsage?.upstreamCostUsd ?? null;
  // Attempts the provider billed but no user was charged for are part of
  // the wallet debits: the reconcile counts them next to the ledger.
  const absorbedCost = input.ledgerUsage?.absorbedCostUsd ?? 0;
  const explainedCost = ledgerCost === null ? null : ledgerCost + absorbedCost;
  const ledgerExplained =
    explainedCost !== null &&
    ledgerCost !== null &&
    ledgerCost > 0 &&
    explainedCost >=
      input.spendUsd * (1 - FINANCE_CONFIG.providerLedgerTolerance) &&
    explainedCost <=
      input.spendUsd * (1 + FINANCE_CONFIG.providerLedgerTolerance);
  const estimatedCost = input.ledgerUsage?.estimatedUpstreamCostUsd ?? 0;
  const ledgerShortfall = input.spendUsd - (explainedCost ?? 0);
  // A small amount of estimated traffic cannot explain an arbitrarily large drain.
  const ledgerUnderRecorded =
    !ledgerExplained &&
    ledgerCost !== null &&
    ledgerCost > 0 &&
    (input.ledgerUsage?.calls ?? 0) > 0 &&
    (input.ledgerUsage?.billedCredits ?? 0) > 0 &&
    ledgerShortfall > 0 &&
    ledgerShortfall <= estimatedCost;
  const spendFacts = {
    provider: input.provider,
    spendUsd: round2(input.spendUsd),
    ...(input.spendDay === undefined ? {} : { spendDay: input.spendDay }),
    elapsedHours: round2(input.elapsedHours),
    perHourUsd: round2(perHour),
    trailingAvgHourlyUsd:
      trailingPerHour === null ? null : round2(trailingPerHour),
    trailingCoveredHours: input.trailing.coveredHours,
    trailingCoverage: input.trailing.coverage,
    balanceUsd: input.balanceUsd === null ? null : round2(input.balanceUsd),
  };
  const providerFacts = {
    ...spendFacts,
    spendBasis: "provider-api",
    providerLabel: input.providerLabel,
    ledgerExplained,
    ledgerUnderRecorded,
    ledgerUpstreamCostUsd: ledgerCost,
    ledgerEstimatedUpstreamCostUsd: round2(estimatedCost),
    ...(absorbedCost > 0
      ? { ledgerAbsorbedCostUsd: round2(absorbedCost) }
      : {}),
    ledgerShortfallUsd: round2(Math.max(0, ledgerShortfall)),
    topWallets: input.ledgerUsage ? describeTopWallets(input.ledgerUsage) : "",
    hourlySpendCapUsd: th.hourlySpendCapUsd,
    ...(isDaily && comparedBaseline !== null
      ? { trailingAvgDailyUsd: round2(comparedBaseline) }
      : {}),
    drainRatio:
      comparedBaseline !== null && comparedBaseline > 0
        ? comparedSpend / comparedBaseline
        : null,
    drainMultiplier: th.drainMultiplier,
  } satisfies z.output<typeof providerSpendAlertMetadata>;
  const metadata = ledger
    ? { ...spendFacts, ...ledger.metadata }
    : providerFacts;
  const severity =
    ledger?.severity ??
    (ledgerExplained ? AlertSeverity.WARNING : AlertSeverity.CRITICAL);
  const dedupProvider =
    ledgerUnderRecorded && input.spendBasis === "provider-api"
      ? `${input.provider}:ledger-under-recorded`
      : input.provider;
  const dedupSubject =
    input.spendDay === undefined
      ? dedupProvider
      : `${dedupProvider}:${input.spendDay}`;
  const lead = `Usage spike on ${input.providerLabel} (estimated from our own credit ledger).`;
  if (comparedSpend > comparedCap) {
    out.push({
      type: FinanceAlertType.SPEND_SPIKE,
      severity,
      subject: input.provider,
      dedupKey: `${FinanceAlertType.SPEND_SPIKE}:${dedupSubject}`,
      message: ledger
        ? `${lead} ${money(input.spendUsd)} estimated upstream cost in ${input.elapsedHours.toFixed(1)}h (${money(perHour)}/h, cap ${money(th.hourlySpendCapUsd)}/h). ${ledger.detail}`
        : providerSpendAlertMessage(
            FinanceAlertType.SPEND_SPIKE,
            providerFacts,
            input.t,
          ),
      metadata,
    });
  }
  if (
    comparedBaseline !== null &&
    comparedBaseline > 0 &&
    comparedSpend > comparedBaseline * th.drainMultiplier
  ) {
    out.push({
      type: FinanceAlertType.BALANCE_DRAIN,
      severity,
      subject: input.provider,
      dedupKey: `${FinanceAlertType.BALANCE_DRAIN}:${dedupSubject}`,
      message: ledger
        ? `${lead} Estimated spend ${money(perHour)}/h is ${(comparedSpend / comparedBaseline).toFixed(1)}x the trailing average of ${money(trailingPerHour ?? 0)}/h over ${input.trailing.coveredHours.toFixed(1)}h of covered data (limit ${th.drainMultiplier}x). ${ledger.detail}`
        : providerSpendAlertMessage(
            FinanceAlertType.BALANCE_DRAIN,
            providerFacts,
            input.t,
          ),
      metadata,
    });
  }
  return out;
}

export interface DayFacts {
  variableSpendByProvider?: Record<string, number>;
  day: string;
  grossRevenueUsd: number;
  refundsUsd: number;
  disputesUsd: number;
  processorFeesUsd: number;
  refundCount: number;
  disputeCount: number;
  cancellationCount: number;
  trailingAvgCancellations: number;
  upstreamCostUsd: number;
  internalBilledUsd: number;
}

/** Margin, refund / dispute / cancellation and billing-gap tripwires for one UTC day. */
export function detectDayAnomalies(
  facts: DayFacts,
  th: Thresholds,
): AlertCandidate[] {
  const out: AlertCandidate[] = [];
  const margin = computeMargin(facts);

  // Cost coverage, credit-prepaid + free-tier safe. On this platform most usage
  // is prepaid credits or the free tier, so same-day *sales* revenue (recognized
  // at credit purchase, and $0 for free-tier usage) is the wrong yardstick for a
  // per-use margin: judging cost against it fires NEGATIVE_MARGIN on every dollar
  // of inference while revenue is $0, which is normal loss-leader economics, not a
  // leak. The economic unit that actually covers a turn's cost is the credit-value
  // users consumed on it (internalBilled); calculateCreditCost bills upstream x
  // markup per turn, so this is always >= cost for real user usage. Use whichever
  // basis is larger so real sales revenue still counts once it flows.
  const coverageUsd = round2(
    Math.max(margin.netRevenueUsd, facts.internalBilledUsd),
  );
  const coverageMarginUsd = round2(coverageUsd - facts.upstreamCostUsd);
  const coverageMarginPct =
    coverageUsd > 0 ? round2((coverageMarginUsd / coverageUsd) * 100) : null;
  // Only judge margin / billing-gap when a substantive amount was actually billed
  // to compare the measured cost against. A tiny billed figure next to a measured
  // cost is a sampling / day-boundary artifact (sparse provider balance readings
  // lumped across UTC midnight, platform-overhead spend that bills no user), not a
  // per-use loss - and billing can never structurally fall below cost for real
  // usage. This is what made the cold-start "net $0 vs cost $1.05" / "cost $4.36 vs
  // billed $0.04" alerts cry wolf.
  const billingMeasurable = facts.internalBilledUsd >= th.minCostUsd;
  const base = {
    day: facts.day,
    netRevenueUsd: margin.netRevenueUsd,
    internalBilledUsd: round2(facts.internalBilledUsd),
    upstreamCostUsd: round2(facts.upstreamCostUsd),
    coverageMarginUsd,
    coverageMarginPct,
    coverageUsd,
    marginFloorPct: th.marginFloorPct,
    coverageBasis:
      margin.netRevenueUsd >= facts.internalBilledUsd
        ? "net-sales"
        : "credits-billed",
  };

  if (
    coverageMarginUsd < 0 &&
    facts.upstreamCostUsd >= th.minCostUsd &&
    billingMeasurable
  ) {
    out.push({
      type: FinanceAlertType.NEGATIVE_MARGIN,
      severity: AlertSeverity.CRITICAL,
      subject: facts.day,
      dedupKey: `${FinanceAlertType.NEGATIVE_MARGIN}:${facts.day}`,
      message: `Negative margin on ${facts.day}: upstream cost ${money(facts.upstreamCostUsd)} exceeds credits billed ${money(facts.internalBilledUsd)} (net sales ${money(margin.netRevenueUsd)}, shortfall ${money(coverageMarginUsd)}). Mis-pricing, not free-tier.`,
      metadata: base,
    });
  } else if (
    coverageMarginPct !== null &&
    billingMeasurable &&
    coverageUsd >= th.minRevenueUsd &&
    coverageMarginPct < th.marginFloorPct
  ) {
    const largestSpend = Object.entries(
      facts.variableSpendByProvider ?? {},
    ).toSorted(([, left], [, right]) => right - left)[0];
    out.push({
      type: FinanceAlertType.THIN_MARGIN,
      severity: AlertSeverity.WARNING,
      subject: facts.day,
      dedupKey: `${FinanceAlertType.THIN_MARGIN}:${facts.day}`,
      message: `Thin margin on ${facts.day}: ${coverageMarginPct.toFixed(1)}% (floor ${th.marginFloorPct}%). Credits billed ${money(facts.internalBilledUsd)}, net sales ${money(margin.netRevenueUsd)}, upstream cost ${money(facts.upstreamCostUsd)}.`,
      metadata: {
        ...base,
        largestVariableCostProvider: largestSpend?.[0] ?? null,
        largestVariableCostUsd: largestSpend?.[1] ?? null,
      },
    });
  }

  if (facts.grossRevenueUsd >= th.minRevenueUsd) {
    const refundRate = (facts.refundsUsd / facts.grossRevenueUsd) * 100;
    if (refundRate > th.refundRatePct) {
      out.push({
        type: FinanceAlertType.REFUND_SPIKE,
        severity: AlertSeverity.WARNING,
        subject: facts.day,
        dedupKey: `${FinanceAlertType.REFUND_SPIKE}:${facts.day}`,
        message: `Refund spike on ${facts.day}: ${money(facts.refundsUsd)} refunded of ${money(facts.grossRevenueUsd)} charged (${refundRate.toFixed(1)}%, limit ${th.refundRatePct}%).`,
        metadata: {
          day: facts.day,
          refundsUsd: round2(facts.refundsUsd),
          grossRevenueUsd: round2(facts.grossRevenueUsd),
          refundRatePct: round2(refundRate),
          refundCount: facts.refundCount,
        },
      });
    }
  }

  if (facts.disputeCount >= th.disputeCountDaily) {
    out.push({
      type: FinanceAlertType.DISPUTE_SPIKE,
      severity: AlertSeverity.CRITICAL,
      subject: facts.day,
      dedupKey: `${FinanceAlertType.DISPUTE_SPIKE}:${facts.day}`,
      message: `Dispute spike on ${facts.day}: ${facts.disputeCount} disputes (${money(facts.disputesUsd)}), limit ${th.disputeCountDaily}.`,
      metadata: {
        day: facts.day,
        disputeCount: facts.disputeCount,
        disputesUsd: round2(facts.disputesUsd),
      },
    });
  }

  if (
    facts.cancellationCount >= th.cancellationMin &&
    facts.cancellationCount >
      facts.trailingAvgCancellations * th.cancellationMultiplier
  ) {
    out.push({
      type: FinanceAlertType.CANCELLATION_SPIKE,
      severity: AlertSeverity.WARNING,
      subject: facts.day,
      dedupKey: `${FinanceAlertType.CANCELLATION_SPIKE}:${facts.day}`,
      message: `Cancellation spike on ${facts.day}: ${facts.cancellationCount} subscriptions cancelled vs ${facts.trailingAvgCancellations.toFixed(1)}/day average (limit ${th.cancellationMultiplier}x).`,
      metadata: {
        day: facts.day,
        cancellationCount: facts.cancellationCount,
        trailingAvg: round2(facts.trailingAvgCancellations),
      },
    });
  }

  if (
    margin.billingGapPct !== null &&
    margin.billingGapPct > th.billingGapPct &&
    facts.upstreamCostUsd >= th.minCostUsd &&
    billingMeasurable
  ) {
    out.push({
      type: FinanceAlertType.BILLING_GAP,
      severity: AlertSeverity.WARNING,
      subject: facts.day,
      dedupKey: `${FinanceAlertType.BILLING_GAP}:${facts.day}`,
      message: `Billing gap on ${facts.day}: upstream spent ${money(facts.upstreamCostUsd)} but users were billed ${money(facts.internalBilledUsd)} (+${margin.billingGapPct.toFixed(0)}%, limit ${th.billingGapPct}%). Mis-pricing or leakage.`,
      metadata: base,
    });
  }
  return out;
}

/** True when the same dedup key already alerted inside the window. */
export function isDuplicateAlert(
  lastAlertAt: Date | null,
  now: Date,
  dedupHours: number,
): boolean {
  if (lastAlertAt === null) {
    return false;
  }
  return (
    now.getTime() - lastAlertAt.getTime() < dedupHours * FINANCE_CONFIG.hourMs
  );
}
