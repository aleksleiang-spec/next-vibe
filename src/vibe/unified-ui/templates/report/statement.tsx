"use client";

import { useQueryClient } from "@tanstack/react-query";
import { Badge } from "next-vibe/ui/components/badge";
import { Div } from "next-vibe/ui/components/div";
import { H2 } from "next-vibe/ui/components/typography";
import { Span } from "next-vibe/ui/components/span";
import type { JSX, ReactNode } from "react";

import { scopedTranslation as chartTranslation } from "@/chart-of-accounts/i18n";

import { toIntlLocale } from "../../../core/i18n/core/language-utils";
import { formatDocDate } from "../../_shared/format-money";
import {
  useWidgetEndpointMutations,
  useWidgetLocale,
} from "../../_shared/use-widget-context";
import { useReportComparison } from "./comparison";
import { LedgerSheet } from "./ledger-sheet";
import { scopedTranslation } from "./i18n";
import { type ReportAccount, reportMoney, type ReportScope } from "./model";

interface StatementAmount {
  label: string;
  amount: number;
}

interface StatementLine extends ReportAccount {
  explanation?: string;
}

export interface StatementSection {
  title: string;
  description?: string;
  empty: string;
  lines: StatementLine[];
  totals?: StatementAmount[];
}

interface ReportStatementProps {
  scope: ReportScope;
  answer: string;
  headline?: number;
  highlight?: ReactNode;
  sections: StatementSection[];
}

export function ReportStatement({
  scope,
  answer,
  headline,
  highlight,
  sections,
}: ReportStatementProps): JSX.Element {
  const locale = useWidgetLocale();
  const intlLocale = toIntlLocale(locale);
  const { t } = scopedTranslation.scopedT(locale);
  const { t: chartT } = chartTranslation.scopedT(locale);
  const read = useWidgetEndpointMutations()?.read;
  const queryClient = useQueryClient();
  const cacheKey =
    read && "cacheKey" in read && typeof read.cacheKey === "string"
      ? read.cacheKey
      : undefined;
  const readAt = cacheKey
    ? queryClient.getQueryState([cacheKey])?.dataUpdatedAt
    : undefined;
  const comparison = useReportComparison(scope, readAt);
  const amount = (value: number): string =>
    reportMoney(value, scope.currency, intlLocale);
  const scopeDates = (period: ReportScope): string =>
    period.from
      ? t("dates", {
          from: formatDocDate(period.from, locale),
          through: formatDocDate(period.through, locale),
        })
      : t("asOf", { day: formatDocDate(period.through, locale) });
  const readTime = readAt
    ? new Intl.DateTimeFormat(intlLocale, {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "UTC",
      }).format(readAt)
    : undefined;
  return (
    <Div className="flex flex-col gap-4">
      <Div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <Span className="text-foreground">{scope.companyName}</Span>
        <Span>{scopeDates(scope)}</Span>
        <Span>
          {chartT("reports.currency")} {scope.currency}
        </Span>
        <Span>UTC</Span>
        {scope.periodId && (
          <Span>{t("fiscalPeriod", { period: scope.periodId })}</Span>
        )}
        {comparison ? (
          <Span>
            {t("comparison", { dates: scopeDates(comparison.scope) })}
          </Span>
        ) : (
          <Span>{t("comparisonUnavailable")}</Span>
        )}
        {readTime && <Span>{t("readAt", { time: readTime })}</Span>}
      </Div>
      <Div className="flex flex-col gap-4 rounded-lg border bg-card p-5 sm:flex-row sm:items-start sm:justify-between">
        <Div className="min-w-0 space-y-2">
          <Span className="block text-lg font-medium leading-snug">
            {answer}
          </Span>
          <Badge variant="outline" className="whitespace-normal">
            {t("watermarkUnavailable")}
          </Badge>
          {highlight}
        </Div>
        {headline !== undefined && (
          <Div className="shrink-0 sm:text-right">
            <Span className="block text-3xl font-semibold tabular-nums">
              {amount(headline)}
            </Span>
            {comparison?.headline !== undefined && (
              <Span className="block text-xs text-muted-foreground">
                {`${scopeDates(comparison.scope)} · ${amount(comparison.headline)}`}
              </Span>
            )}
          </Div>
        )}
      </Div>

      {sections.map((section) => (
        <Div
          key={section.title}
          className="overflow-hidden rounded-lg border bg-card"
        >
          <H2 className="border-b bg-muted/40 px-4 py-2.5 text-sm font-semibold">
            {section.title}
          </H2>
          {section.description && (
            <Span className="block border-b px-4 py-2 text-xs text-muted-foreground">
              {section.description}
            </Span>
          )}
          {comparison && section.lines.length > 0 && (
            <Div className="hidden grid-cols-[minmax(0,1fr)_minmax(0,12rem)_minmax(0,12rem)] gap-4 border-b px-4 py-2 text-xs text-muted-foreground sm:grid">
              <Span>{t("account")}</Span>
              <Span className="text-right">{scopeDates(scope)}</Span>
              <Span className="text-right">{scopeDates(comparison.scope)}</Span>
            </Div>
          )}
          {section.lines.length === 0 && section.empty && (
            <Span className="block px-4 py-3 text-sm text-muted-foreground">
              {section.empty}
            </Span>
          )}
          {section.lines.map((line) => {
            const previous = comparison?.rows.get(line.id);
            return (
              <Div
                key={line.id}
                className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 border-b px-4 py-2 last:border-b-0 ${comparison ? "sm:grid-cols-[minmax(0,1fr)_minmax(0,12rem)_minmax(0,12rem)]" : "sm:grid-cols-[minmax(0,1fr)_minmax(0,14rem)]"}`}
              >
                <Div className="min-w-0">
                  <LedgerSheet scope={scope} account={line} />
                  {line.explanation && (
                    <Span className="block pb-1 text-xs text-muted-foreground">
                      {line.explanation}
                    </Span>
                  )}
                </Div>
                <Div className="flex max-w-36 flex-col items-end gap-1 text-right sm:max-w-none">
                  {line.debit !== undefined && line.credit !== undefined && (
                    <Span className="text-xs tabular-nums text-muted-foreground">
                      {t("debitCredit", {
                        debit: amount(line.debit),
                        credit: amount(line.credit),
                      })}
                    </Span>
                  )}
                  <Span className="text-sm font-semibold tabular-nums">
                    {amount(line.balance)}
                  </Span>
                </Div>
                {previous !== undefined && comparison && (
                  <Span className="col-start-2 text-right text-xs tabular-nums text-muted-foreground sm:col-start-3 sm:text-sm">
                    <Span className="sm:hidden">
                      {`${scopeDates(comparison.scope)} · `}
                    </Span>
                    {amount(previous)}
                  </Span>
                )}
              </Div>
            );
          })}
          {section.totals?.map(({ label, amount: value }) => (
            <Div
              key={label}
              className="flex flex-wrap justify-between gap-2 border-b bg-muted/25 px-4 py-2.5 text-sm font-semibold last:border-b-0"
            >
              <Span>{label}</Span>
              <Span className="tabular-nums">{amount(value)}</Span>
            </Div>
          ))}
        </Div>
      ))}
    </Div>
  );
}
