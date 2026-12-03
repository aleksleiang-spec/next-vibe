import { z } from "zod";

import { reportDay } from "@/finance/report-period";

import {
  type DrillBinding,
  drillBindingSchema,
} from "../../../core/definition/ui-binding";

export const ledgerPath = ["chart-of-accounts", "ledger", "[accountId]"];

const populations = {
  "profit-loss": "chart-of-accounts.profit-loss.posted-lines",
  "balance-sheet": "chart-of-accounts.balance-sheet.posted-lines",
  "trial-balance": "chart-of-accounts.trial-balance.posted-lines",
};

export type ReportKind = keyof typeof populations;

export interface ReportScope {
  kind: ReportKind;
  companyId: string;
  companyName: string;
  currency: string;
  originalCurrency?: string;
  from?: string;
  through: string;
  periodId?: string;
}

export interface ReportAccount {
  id: string;
  code: string;
  name: string;
  creditNormal: boolean;
  balance: number;
  debit?: number;
  credit?: number;
}

export function exactReportUnits(amount: number): bigint | null {
  const units = Math.round(amount * 10_000);
  return Number.isSafeInteger(units) && units / 10_000 === amount
    ? BigInt(units)
    : null;
}

export function reportMoney(
  amount: number,
  currency: string,
  locale: string,
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }).format(amount);
}

const isoDay = z.iso.date();

function midnight(day: string): Date {
  return new Date(`${day}T00:00:00.000Z`);
}

function dayAfter(day: string): string {
  const date = midnight(day);
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString();
}

export function buildLedgerBinding(
  scope: ReportScope,
  account: ReportAccount,
): DrillBinding | null {
  if (
    (scope.kind === "profit-loss") !== Boolean(scope.from) ||
    !isoDay.safeParse(scope.through).success ||
    (scope.from && !isoDay.safeParse(scope.from).success)
  ) {
    return null;
  }

  const to = dayAfter(scope.through);
  const parsed = drillBindingSchema.safeParse({
    version: 1,
    target: { method: "GET", path: ledgerPath },
    scope: { kind: "company", instanceId: "local", companyId: scope.companyId },
    record: { recordOf: "account", id: account.id },
    population: {
      id: populations[scope.kind],
      version: 1,
      grain: "journalLine",
      timeBasis: "journalDate",
    },
    interval: scope.from
      ? { from: midnight(scope.from).toISOString(), to }
      : null,
    timezone: "UTC",
    currency: scope.currency,
    filters: [
      ...(!scope.from
        ? [{ column: "journalDate", operator: "lt", value: to }]
        : []),
      ...(scope.periodId
        ? [{ column: "periodId", operator: "equals", value: scope.periodId }]
        : []),
      ...(scope.originalCurrency
        ? [
            {
              column: "originalCurrency",
              operator: "equals",
              value: scope.originalCurrency,
            },
          ]
        : []),
    ],
    sort: { column: "journalDate", direction: "asc" },
  });
  return parsed.success ? parsed.data : null;
}

export function previousReportScope(
  scope: ReportScope,
  today = new Date(),
): ReportScope | null {
  // A fiscal-period id is an explicit filter. The previous period has its own id.
  if (scope.periodId) {
    return null;
  }
  const end = midnight(scope.through);
  const start = scope.from ? midnight(scope.from) : undefined;
  if (
    !Number.isFinite(end.getTime()) ||
    (start && !Number.isFinite(start.getTime()))
  ) {
    return null;
  }
  const isThisMonth =
    start?.getUTCDate() === 1 &&
    start.getUTCMonth() === today.getUTCMonth() &&
    start.getUTCFullYear() === today.getUTCFullYear() &&
    scope.through === reportDay(today);
  const shift = (date: Date): string => {
    const year = date.getUTCFullYear() - (isThisMonth ? 0 : 1);
    const month = date.getUTCMonth() - (isThisMonth ? 1 : 0);
    const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    return reportDay(
      new Date(Date.UTC(year, month, Math.min(lastDay, date.getUTCDate()))),
    );
  };
  return {
    ...scope,
    from: start ? shift(start) : undefined,
    through: shift(end),
  };
}
