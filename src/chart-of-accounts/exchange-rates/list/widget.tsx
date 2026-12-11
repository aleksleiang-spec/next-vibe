"use client";

import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { EmptyBlock } from "next-vibe/ui/components/empty-block";
import { Input } from "next-vibe/ui/components/input";
import { MetricCard } from "next-vibe/ui/components/metric-card";
import { StatusPill } from "next-vibe/ui/components/status-pill";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "next-vibe/ui/components/table";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import { formatDocDate } from "next-vibe/unified-ui/_shared/format-money";
import {
  useWidgetForm,
  useWidgetIsInteractive,
  useWidgetLocale,
  useWidgetNavigation,
  useWidgetResponseOnly,
  useWidgetTranslation,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { type JSX, useEffect, useMemo, useState } from "react";

import revaluationDefinitions from "../../revaluation/definition";
import setRateDefinitions from "../set/definition";
import syncEcbDefinitions from "../sync-ecb/definition";
import type definition from "./definition";

export function ExchangeRateListWidget(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _props: {
    field: (typeof definition.GET)["fields"];
  },
): JSX.Element {
  const t = useWidgetTranslation<typeof definition.GET>();
  const data = useWidgetValue<typeof definition.GET>();
  const form = useWidgetForm<typeof definition.GET>();
  const locale = useWidgetLocale();
  const navigation = useWidgetNavigation();
  const responseOnly = useWidgetResponseOnly();
  const interactive = useWidgetIsInteractive() && !responseOnly;
  const serverCurrency = form?.watch("currency") ?? "";
  const [filter, setFilter] = useState(serverCurrency);

  // Push exact 3-letter currency codes to the server query so filtering runs BEFORE LIMIT 50.
  useEffect(() => {
    if (!interactive || !form) {
      return;
    }
    const upper = filter.trim().toUpperCase();
    const serverCode =
      /^[A-Z]{3}$/u.test(upper) && upper !== "ECB" ? upper : "";
    const current = (form.getValues("currency") ?? "").toUpperCase();
    if (serverCode !== current) {
      form.setValue("currency", serverCode || undefined, {
        shouldDirty: false,
      });
    }
  }, [filter, form, interactive]);

  const rateFormatter = useMemo(
    () =>
      new Intl.NumberFormat(locale.replace(/-GLOBAL$/u, ""), {
        minimumFractionDigits: 4,
        maximumFractionDigits: 6,
      }),
    [locale],
  );

  const query = filter.trim().toUpperCase();
  const visibleRates = useMemo(() => {
    const rates = data?.rates ?? [];
    if (!query) {
      return rates;
    }
    return rates.filter(
      (r) =>
        r.baseCurrency.toUpperCase().includes(query) ||
        r.quoteCurrency.toUpperCase().includes(query) ||
        r.source.toUpperCase().includes(query),
    );
  }, [data?.rates, query]);

  const actions = interactive ? (
    <Div className="flex flex-wrap gap-2">
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => navigation.push(revaluationDefinitions.POST, {})}
      >
        {t("list.revalueAction")}
      </Button>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() =>
          navigation.push(setRateDefinitions.POST, { renderInModal: true })
        }
      >
        {t("list.setManualAction")}
      </Button>
      <Button
        type="button"
        size="sm"
        onClick={() =>
          navigation.push(syncEcbDefinitions.POST, { renderInModal: true })
        }
      >
        {t("list.syncEcbAction")}
      </Button>
    </Div>
  ) : undefined;

  return (
    <WidgetShell layout="page">
      <WidgetHeader
        size="page"
        title={t("list.title")}
        subtitle={t("list.description")}
        actions={actions}
      />
      <FormAlertWidget field={{}} />
      {data && (
        <>
          <Div className="grid gap-3 @sm:grid-cols-2">
            <MetricCard
              label={t("list.countLabel")}
              value={String(data.rates.length)}
            />
            <MetricCard
              label={t("list.latestDate")}
              value={
                data.latestDate ? formatDocDate(data.latestDate, locale) : "-"
              }
            />
          </Div>
          {interactive &&
            (data.rates.length > 0 || filter.trim().length > 0) && (
              <Div className="max-w-xs">
                <Input
                  type="text"
                  value={filter}
                  onChange={(e) => setFilter(String(e.target.value))}
                  placeholder={t("fields.currency")}
                  aria-label={t("fields.currency")}
                />
              </Div>
            )}
          {visibleRates.length === 0 ? (
            <EmptyBlock title={t("list.empty")} />
          ) : (
            <Div className="rounded-md border">
              <Table scrollLabel={t("list.title")}>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("fields.rateDate")}</TableHead>
                    <TableHead>{t("fields.baseCurrency")}</TableHead>
                    <TableHead>{t("fields.quoteCurrency")}</TableHead>
                    <TableHead className="text-right">
                      {t("fields.rate")}
                    </TableHead>
                    <TableHead>{t("fields.source")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visibleRates.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="tabular-nums whitespace-nowrap">
                        {formatDocDate(r.rateDate, locale)}
                      </TableCell>
                      <TableCell className="font-mono">
                        {r.baseCurrency}
                      </TableCell>
                      <TableCell className="font-mono">
                        {r.quoteCurrency}
                      </TableCell>
                      <TableCell className="text-right font-mono tabular-nums">
                        {rateFormatter.format(r.rate)}
                      </TableCell>
                      <TableCell>
                        <StatusPill
                          status={r.source}
                          label={
                            r.source === "MANUAL"
                              ? t("list.sourceManual")
                              : t("list.sourceEcb")
                          }
                          variant={r.source === "MANUAL" ? "info" : "muted"}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Div>
          )}
        </>
      )}
    </WidgetShell>
  );
}
