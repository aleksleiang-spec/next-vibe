/**
 * Usage-based threshold math for Experiment #9 (low-credit-pack-nudge-v1).
 *
 * Pure and client-safe. A subscriber becomes eligible on the billing surface
 * when their total balance drops below the greater of 20% of their monthly
 * plan allowance or 3 days of their recent 7-day usage burn rate (capped at
 * 50% of the monthly plan allowance).
 */

export interface LowCreditPackNudgeData {
  remainingCredits: number;
  thresholdCredits: number;
  estimatedDaysLeft: number | null;
}

export interface LowCreditThresholdInput {
  planMonthlyCredits: number;
  recentUsage7d: number;
}

export interface LowCreditEligibilityInput extends LowCreditThresholdInput {
  balanceTotal: number;
}

export interface LowCreditEligibilityResult {
  eligible: boolean;
  thresholdCredits: number;
  estimatedDaysLeft: number | null;
}

const PLAN_FLOOR_RATIO = 0.2;
const PLAN_CAP_RATIO = 0.5;
const RUNWAY_DAYS = 3;
const USAGE_WINDOW_DAYS = 7;

export function computeLowCreditPackNudgeThreshold({
  planMonthlyCredits,
  recentUsage7d,
}: LowCreditThresholdInput): number {
  if (!Number.isFinite(planMonthlyCredits) || planMonthlyCredits <= 0) {
    return 0;
  }
  const safeUsage =
    Number.isFinite(recentUsage7d) && recentUsage7d > 0 ? recentUsage7d : 0;
  const dailyBurn = safeUsage / USAGE_WINDOW_DAYS;
  const usageRunwayThreshold = Math.ceil(dailyBurn * RUNWAY_DAYS);
  const planFloor = Math.round(planMonthlyCredits * PLAN_FLOOR_RATIO);
  const planCap = Math.round(planMonthlyCredits * PLAN_CAP_RATIO);
  return Math.max(
    1,
    Math.min(planCap, Math.max(planFloor, usageRunwayThreshold)),
  );
}

export function evaluateLowCreditPackNudgeEligibility({
  balanceTotal,
  planMonthlyCredits,
  recentUsage7d,
}: LowCreditEligibilityInput): LowCreditEligibilityResult {
  const thresholdCredits = computeLowCreditPackNudgeThreshold({
    planMonthlyCredits,
    recentUsage7d,
  });
  if (thresholdCredits <= 0 || !Number.isFinite(balanceTotal)) {
    return {
      eligible: false,
      thresholdCredits: 0,
      estimatedDaysLeft: null,
    };
  }

  const safeBalance = Math.max(0, balanceTotal);
  const safeUsage =
    Number.isFinite(recentUsage7d) && recentUsage7d > 0 ? recentUsage7d : 0;
  const planFloor = Math.round(planMonthlyCredits * PLAN_FLOOR_RATIO);
  const hasUsageSignal = safeUsage > 0 || safeBalance < planFloor;
  const eligible = hasUsageSignal && safeBalance < thresholdCredits;

  const dailyBurn = safeUsage / USAGE_WINDOW_DAYS;
  const estimatedDaysLeft =
    dailyBurn > 0 ? Math.max(0, Math.floor(safeBalance / dailyBurn)) : null;

  return {
    eligible,
    thresholdCredits,
    estimatedDaysLeft,
  };
}
