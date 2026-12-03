"use client";

import { useQuery } from "@tanstack/react-query";
import { Badge } from "next-vibe/ui/components/badge";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { ChevronRight } from "next-vibe/ui/components/icons/ChevronRight";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "next-vibe/ui/components/sheet";
import { Span } from "next-vibe/ui/components/span";
import { type JSX, useState } from "react";

import {
  JournalEntryStatusDB,
  JournalSourceTypeDB,
} from "@/chart-of-accounts/enum";
import { scopedTranslation as chartTranslation } from "@/chart-of-accounts/i18n";
import journalDefinition from "@/chart-of-accounts/journal/[entryId]/get/definition";
import { formatJournalUnits } from "@/chart-of-accounts/shared/journal-validation";

import { toIntlLocale } from "../../../core/i18n/core/language-utils";
import { formatDocDate, moneyNumberFormat } from "../../_shared/format-money";
import {
  useWidgetLocale,
  useWidgetLogger,
  useWidgetNavigation,
  useWidgetUser,
} from "../../_shared/use-widget-context";
import { scopedTranslation } from "./i18n";
import { readLedgerEvidence } from "./ledger-evidence";
import {
  buildLedgerBinding,
  type ReportAccount,
  reportMoney,
  type ReportScope,
} from "./model";

export function LedgerSheet({
  scope,
  account,
}: {
  scope: ReportScope;
  account: ReportAccount;
}): JSX.Element {
  const [open, setOpen] = useState(false);
  const locale = useWidgetLocale();
  const logger = useWidgetLogger();
  const user = useWidgetUser();
  const navigation = useWidgetNavigation();
  const intlLocale = toIntlLocale(locale);
  const { t } = scopedTranslation.scopedT(locale);
  const { t: chartT } = chartTranslation.scopedT(locale);
  const binding = buildLedgerBinding(scope, account);
  const evidence = useQuery({
    queryKey: ["report-journal-lines", user.id, locale, binding, account],
    enabled: open && binding !== null && !user.isPublic,
    gcTime: 0,
    retry: false,
    queryFn: ({ signal }) =>
      readLedgerEvidence(scope, account, user, logger, locale, signal),
  });
  const result = evidence.data;
  const money = moneyNumberFormat(scope.currency, intlLocale);
  const amount = (value: bigint): string =>
    value < BigInt(0)
      ? `-${formatJournalUnits(-value, money)}`
      : formatJournalUnits(value, money);
  const dateLabels = scope.from
    ? t("dates", {
        from: formatDocDate(scope.from, locale),
        through: formatDocDate(scope.through, locale),
      })
    : t("asOf", { day: formatDocDate(scope.through, locale) });
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          className="h-auto min-h-11 w-full justify-start gap-2 whitespace-normal px-0 text-left hover:bg-transparent hover:text-primary"
        >
          <Span className="font-mono text-xs text-muted-foreground">
            {account.code}
          </Span>
          <Span className="min-w-0 flex-1 break-words">{account.name}</Span>
          <ChevronRight className="size-4 shrink-0 text-primary" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full max-w-full overflow-y-auto sm:w-[min(100vw,48rem)] sm:max-w-none"
      >
        <SheetHeader className="pr-8">
          <SheetTitle>{account.name}</SheetTitle>
          <SheetDescription>{t("ledgerTitle")}</SheetDescription>
        </SheetHeader>
        <Div className="flex flex-wrap gap-2 text-xs">
          <Badge variant="outline">{scope.companyName}</Badge>
          <Badge variant="outline">
            {t("accountCode", { code: account.code })}
          </Badge>
          <Badge variant="outline">{`${dateLabels} · UTC`}</Badge>
          <Badge variant="outline">{scope.currency}</Badge>
          <Badge variant="outline">
            {t(
              scope.kind === "profit-loss"
                ? "operatingPopulation"
                : "postedPopulation",
            )}
          </Badge>
          {scope.periodId && (
            <Badge variant="outline">
              {t("fiscalPeriod", { period: scope.periodId })}
            </Badge>
          )}
          {scope.originalCurrency && (
            <Badge variant="outline">
              {t("originalCurrency", { currency: scope.originalCurrency })}
            </Badge>
          )}
        </Div>
        {evidence.isFetching ? (
          <Div
            aria-live="polite"
            className="rounded-md border p-4 text-sm text-muted-foreground"
          >
            {t("loadingEvidence")}
          </Div>
        ) : result?.kind === "reconciled" ? (
          <Div className="overflow-hidden rounded-lg border bg-card">
            <Div className="flex flex-wrap items-baseline justify-between gap-2 border-b bg-muted/40 px-4 py-3">
              <Span aria-live="polite" className="text-sm font-medium">
                {t("reconciled")}
              </Span>
              <Span className="text-lg font-semibold tabular-nums">
                {amount(result.balance)}
              </Span>
              {account.debit !== undefined && account.credit !== undefined && (
                <Span className="w-full text-xs text-muted-foreground">
                  {t("debitCredit", {
                    debit: amount(result.debit),
                    credit: amount(result.credit),
                  })}
                </Span>
              )}
            </Div>
            {result.rows.length === 0 && (
              <Span className="block p-4 text-sm text-muted-foreground">
                {t("noEntries")}
              </Span>
            )}
            {result.rows.map((row) => {
              const entrySource = JournalSourceTypeDB.find(
                (source) => source === row.sourceType,
              );
              const entryStatus = JournalEntryStatusDB.find(
                (status) => status === row.status,
              );
              return (
                <Div
                  key={row.id}
                  className="grid gap-1 border-b px-4 py-2 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-x-5"
                >
                  <Div className="min-w-0">
                    <Div className="flex flex-wrap items-baseline gap-x-3">
                      <Span className="text-xs text-muted-foreground">
                        {formatDocDate(row.date, locale)}
                      </Span>
                      <Button
                        type="button"
                        variant="link"
                        className="h-10 p-0 text-sm"
                        onClick={() => {
                          setOpen(false);
                          navigation.push(journalDefinition.GET, {
                            urlPathParams: { entryId: row.entryId },
                          });
                        }}
                      >
                        {row.entryNumber}
                      </Button>
                    </Div>
                    {row.description && (
                      <Span className="block break-words text-sm">
                        {row.description}
                      </Span>
                    )}
                    {(entrySource || entryStatus) && (
                      <Div className="mt-1 flex flex-wrap gap-1">
                        {entrySource && (
                          <Badge variant="outline">{chartT(entrySource)}</Badge>
                        )}
                        {entryStatus && (
                          <Badge variant="outline">{chartT(entryStatus)}</Badge>
                        )}
                      </Div>
                    )}
                  </Div>
                  <Div className="text-right">
                    <Span className="block text-sm font-medium tabular-nums">
                      {amount(row.units)}
                    </Span>
                    {row.original && (
                      <Span className="text-xs text-muted-foreground">
                        {t("originalAmount", {
                          amount: reportMoney(
                            row.original.amount,
                            row.original.currency,
                            intlLocale,
                          ),
                        })}
                        {row.original.rate !== null &&
                          ` · ${t("bookedRate", { rate: new Intl.NumberFormat(intlLocale, { maximumFractionDigits: 12 }).format(row.original.rate) })}`}
                      </Span>
                    )}
                  </Div>
                </Div>
              );
            })}
          </Div>
        ) : (
          <Div
            aria-live="polite"
            className="flex flex-col items-start gap-3 rounded-md border p-4 text-sm"
          >
            <Span>
              {t(
                result?.kind === "changed" ? "mismatch" : "evidenceUnavailable",
              )}
            </Span>
            {binding && (
              <Button
                variant="outline"
                type="button"
                size="sm"
                onClick={() => void evidence.refetch()}
              >
                {t("retryEvidence")}
              </Button>
            )}
          </Div>
        )}
      </SheetContent>
    </Sheet>
  );
}
