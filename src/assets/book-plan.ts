import {
  ledgerDecimalUnits,
  ledgerUnitsDecimal,
} from "@/finance/monthly-profit/amount";

export interface BookPlanInput {
  acquisitionCost: string;
  residualValue: string;
  depreciationStartOn: string;
  usefulLifeMonths: number;
  fiscalStartMonth: number;
  retiredOn: string | null;
}

interface BookPlanPeriod {
  periodStart: string;
  periodEnd: string;
  fiscalYearStartOn: string;
  depreciation: string;
  accumulatedDepreciation: string;
  netBookValue: string;
}

interface BookPlan {
  depreciableBase: string;
  terminalNetBookValue: string;
  periods: BookPlanPeriod[];
}

const MS_PER_DAY = 86_400_000;

function startOfMonth(day: Date, plusMonths: number): Date {
  return new Date(
    Date.UTC(day.getUTCFullYear(), day.getUTCMonth() + plusMonths, 1),
  );
}

function lastDayOfMonth(month: Date): number {
  return new Date(startOfMonth(month, 1).getTime() - MS_PER_DAY).getUTCDate();
}

function isoDay(timestamp: number): string {
  return new Date(timestamp).toISOString().slice(0, 10);
}

/**
 * Book policy v1. Accrual begins on the chosen date and ends immediately before
 * the useful-life anniversary or retirement, whichever comes first. The
 * anniversary clamps to the last day of the target month. Spread the base over
 * actual calendar days and round cumulative depreciation half up to one journal
 * unit (0.0001). Each calendar month's charge is the difference of the rounded
 * cumulative amounts. The fiscal year is labelled by its opening date.
 */
export function buildBookPlan(input: BookPlanInput): BookPlan {
  const openingUnits = ledgerDecimalUnits(input.acquisitionCost);
  const residualUnits = ledgerDecimalUnits(input.residualValue);
  const baseUnits = openingUnits - residualUnits;
  const start = new Date(input.depreciationStartOn);
  const firstDay = start.getTime();
  const anniversary = startOfMonth(start, input.usefulLifeMonths);
  anniversary.setUTCDate(
    Math.min(start.getUTCDate(), lastDayOfMonth(anniversary)),
  );
  const usefulLifeEnd = anniversary.getTime();
  const retirement = input.retiredOn
    ? Date.parse(input.retiredOn)
    : usefulLifeEnd;
  const accrualEnd = Math.max(firstDay, Math.min(retirement, usefulLifeEnd));
  const usefulLifeDays = BigInt((usefulLifeEnd - firstDay) / MS_PER_DAY);
  let cumulativeUnits = BigInt(0);

  const periods: BookPlanPeriod[] = [];
  for (let from = firstDay; from < accrualEnd;) {
    const currentDay = new Date(from);
    const through = Math.min(startOfMonth(currentDay, 1).getTime(), accrualEnd);
    const elapsedDays = BigInt((through - firstDay) / MS_PER_DAY);
    const roundedUnits =
      (baseUnits * elapsedDays + usefulLifeDays / BigInt(2)) / usefulLifeDays;
    const fiscalYear =
      currentDay.getUTCFullYear() -
      (currentDay.getUTCMonth() + 1 < input.fiscalStartMonth ? 1 : 0);

    periods.push({
      periodStart: isoDay(from),
      periodEnd: isoDay(through - MS_PER_DAY),
      fiscalYearStartOn: isoDay(
        Date.UTC(fiscalYear, input.fiscalStartMonth - 1, 1),
      ),
      depreciation: ledgerUnitsDecimal(roundedUnits - cumulativeUnits),
      accumulatedDepreciation: ledgerUnitsDecimal(roundedUnits),
      netBookValue: ledgerUnitsDecimal(openingUnits - roundedUnits),
    });
    from = through;
    cumulativeUnits = roundedUnits;
  }

  return {
    depreciableBase: ledgerUnitsDecimal(baseUnits),
    terminalNetBookValue: ledgerUnitsDecimal(openingUnits - cumulativeUnits),
    periods,
  };
}
