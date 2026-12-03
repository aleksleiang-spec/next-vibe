"use client";

import { useQuery } from "@tanstack/react-query";

import balanceSheet from "@/chart-of-accounts/reports/balance-sheet/definition";
import profitLoss from "@/chart-of-accounts/reports/profit-loss/definition";
import trialBalance from "@/chart-of-accounts/reports/trial-balance/definition";
import { formatAccountingDateInput } from "@/chart-of-accounts/shared/calendar-date";

import {
  useWidgetLocale,
  useWidgetLogger,
  useWidgetUser,
} from "../../_shared/use-widget-context";
import { apiClient } from "../../hooks/store";
import { previousReportScope, type ReportScope } from "./model";

interface ComparisonRow {
  accountId: string;
  amount: number;
}

interface ReportComparison {
  scope: ReportScope;
  rows: Map<string, number>;
  headline?: number;
}

export function useReportComparison(
  scope: ReportScope,
  readAt?: number,
): ReportComparison | undefined {
  const logger = useWidgetLogger();
  const locale = useWidgetLocale();
  const user = useWidgetUser();
  const prior = previousReportScope(scope);
  const query = useQuery({
    queryKey: [
      "report-comparison",
      user.id,
      locale,
      scope.kind,
      scope.companyId,
      scope.currency,
      scope.originalCurrency,
      prior?.from,
      prior?.through,
      readAt,
    ],
    enabled: Boolean(prior && !user.isPublic),
    queryFn: async (): Promise<ReportComparison | null> => {
      if (!prior) {
        return null;
      }
      const request = {
        companyId: prior.companyId,
        currency: prior.originalCurrency,
      };
      const result = (
        data: { reportCompanyId: string; reportCurrency: string },
        rows: ComparisonRow[],
        headline?: number,
      ): ReportComparison | null =>
        data.reportCompanyId === prior.companyId &&
        data.reportCurrency === prior.currency &&
        rows.length > 0
          ? {
              scope: prior,
              rows: new Map(
                rows.map(({ accountId, amount }) => [accountId, amount]),
              ),
              headline,
            }
          : null;

      switch (scope.kind) {
        case "profit-loss": {
          const parsed = profitLoss.GET.requestSchema.safeParse({
            ...request,
            from: prior.from,
            to: prior.through,
          });
          if (!parsed.success) {
            return null;
          }
          const response = await apiClient.fetch(
            profitLoss.GET,
            logger,
            user,
            parsed.data,
            undefined,
            locale,
          );
          if (
            !response.success ||
            formatAccountingDateInput(response.data.fromResponse) !==
              prior.from ||
            formatAccountingDateInput(response.data.toResponse) !==
              prior.through
          ) {
            return null;
          }
          return result(
            response.data,
            [...response.data.revenue, ...response.data.expenses],
            response.data.netProfit,
          );
        }
        case "balance-sheet": {
          const parsed = balanceSheet.GET.requestSchema.safeParse({
            ...request,
            asOfDate: prior.through,
          });
          if (!parsed.success) {
            return null;
          }
          const response = await apiClient.fetch(
            balanceSheet.GET,
            logger,
            user,
            parsed.data,
            undefined,
            locale,
          );
          if (
            !response.success ||
            formatAccountingDateInput(response.data.asOfDateResponse) !==
              prior.through
          ) {
            return null;
          }
          const { assets, liabilities, equity, totalAssets } = response.data;
          return result(
            response.data,
            [...assets, ...liabilities, ...equity].map(
              ({ accountId, balance }) => ({ accountId, amount: balance }),
            ),
            totalAssets,
          );
        }
        case "trial-balance": {
          const parsed = trialBalance.GET.requestSchema.safeParse({
            ...request,
            asOfDate: prior.through,
          });
          if (!parsed.success) {
            return null;
          }
          const response = await apiClient.fetch(
            trialBalance.GET,
            logger,
            user,
            parsed.data,
            undefined,
            locale,
          );
          if (
            !response.success ||
            formatAccountingDateInput(response.data.asOfDateResponse) !==
              prior.through
          ) {
            return null;
          }
          return result(
            response.data,
            response.data.accounts.map(({ accountId, balance }) => ({
              accountId,
              amount: balance,
            })),
          );
        }
      }
    },
  });
  return query.data ?? undefined;
}
