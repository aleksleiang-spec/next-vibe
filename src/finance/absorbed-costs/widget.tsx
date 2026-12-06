"use client";

import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { EmptyBlock } from "next-vibe/ui/components/empty-block";
import { LoadingBlock } from "next-vibe/ui/components/loading-block";
import { MetricCard } from "next-vibe/ui/components/metric-card";
import { MetricGrid } from "next-vibe/ui/components/metric-grid";
import { RecordTable } from "next-vibe/ui/components/record-table";
import { SectionGroup } from "next-vibe/ui/components/section-group";
import { Span } from "next-vibe/ui/components/span";
import { P } from "next-vibe/ui/components/typography";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import { formatDocDate } from "next-vibe/unified-ui/_shared/format-money";
import {
  useWidgetForm,
  useWidgetIsInteractive,
  useWidgetLocale,
  useWidgetResponse,
  useWidgetResponseOnly,
  useWidgetTranslation,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import type { JSX } from "react";

import type endpoint from "./definition";
import { ABSORBED_RANGE_DAYS } from "./definition";

/** Provider cost in USD: absorbed amounts are often fractions of a cent. */
function usd(value: number, locale: string): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value !== 0 && Math.abs(value) < 1 ? 4 : 2,
    maximumFractionDigits: value !== 0 && Math.abs(value) < 1 ? 4 : 2,
  }).format(value);
}

function percent(value: number | null, locale: string): string {
  return value === null
    ? "-"
    : `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(
        value,
      )}%`;
}

export function AbsorbedCostsWidget(): JSX.Element {
  const data = useWidgetValue<typeof endpoint.GET>();
  const response = useWidgetResponse();
  const form = useWidgetForm<typeof endpoint.GET>();
  const t = useWidgetTranslation<typeof endpoint.GET>();
  const locale = useWidgetLocale();
  const isInteractive = useWidgetIsInteractive();
  const responseOnly = useWidgetResponseOnly();
  const interactive = isInteractive && !responseOnly;
  const days = form.watch("days");

  return (
    <WidgetShell layout="page">
      <WidgetHeader
        size="page"
        title={t("title")}
        subtitle={t("description")}
        actions={
          interactive ? (
            <Div className="flex flex-wrap gap-2">
              {ABSORBED_RANGE_DAYS.map((range) => (
                <Button
                  key={range}
                  type="button"
                  size="sm"
                  variant={days === range ? "default" : "outline"}
                  onClick={() =>
                    form.setValue("days", range, { shouldDirty: true })
                  }
                >
                  {t("widget.range", { days: range })}
                </Button>
              ))}
            </Div>
          ) : undefined
        }
      />
      {response?.success === false ? (
        <EmptyBlock title={response.message} />
      ) : !data ? (
        <LoadingBlock message={t("widget.loading")} />
      ) : (
        <>
          <P className="text-sm text-muted-foreground">
            {t("widget.window", {
              from: formatDocDate(data.windowFrom, locale),
              to: formatDocDate(data.windowTo, locale),
            })}
          </P>
          <MetricGrid columns={4}>
            <MetricCard
              label={t("response.totalAbsorbedUsd")}
              value={usd(data.totalAbsorbedUsd, locale)}
              variant={data.totalAbsorbedUsd > 0 ? "warning" : "default"}
            />
            <MetricCard
              label={t("response.totalAttempts")}
              value={data.totalAttempts}
            />
            <MetricCard
              label={t("response.sharePct")}
              value={percent(data.sharePct, locale)}
              description={t("widget.shareHint")}
            />
            <MetricCard
              label={t("response.unsettledAttempts")}
              value={data.unsettledAttempts}
              description={t("widget.unsettledHint")}
              variant="muted"
            />
          </MetricGrid>
          <SectionGroup title={t("response.days")}>
            {data.daily.length === 0 ? (
              <EmptyBlock
                title={t("widget.empty.title")}
                message={t("widget.empty.message")}
              />
            ) : (
              <RecordTable
                label={t("response.days")}
                columns={[
                  { id: "day", label: t("widget.columns.day") },
                  { id: "provider", label: t("widget.columns.provider") },
                  {
                    id: "absorbed",
                    label: t("widget.columns.absorbed"),
                    numeric: true,
                  },
                  {
                    id: "attempts",
                    label: t("widget.columns.attempts"),
                    numeric: true,
                  },
                  {
                    id: "share",
                    label: t("widget.columns.share"),
                    numeric: true,
                  },
                ]}
                rows={data.daily.map((row) => ({
                  id: `${row.day}:${row.apiProvider}`,
                  cells: {
                    day: formatDocDate(row.day, locale),
                    provider: row.providerLabel,
                    absorbed: usd(row.absorbedUsd, locale),
                    attempts: row.attempts,
                    share: percent(row.sharePct, locale),
                  },
                }))}
                compact={
                  <Div className="divide-y rounded-lg border bg-card">
                    {data.daily.map((row) => (
                      <Div
                        key={`${row.day}:${row.apiProvider}`}
                        className="flex flex-wrap items-baseline justify-between gap-2 p-3 text-sm"
                      >
                        <Span>
                          {t("widget.compactDay", {
                            day: formatDocDate(row.day, locale),
                            provider: row.providerLabel,
                          })}
                        </Span>
                        <Span className="font-medium tabular-nums">
                          {usd(row.absorbedUsd, locale)}
                        </Span>
                        <Span className="w-full text-xs text-muted-foreground">
                          {t("widget.compactAttempts", {
                            attempts: row.attempts,
                            share: percent(row.sharePct, locale),
                          })}
                        </Span>
                      </Div>
                    ))}
                  </Div>
                }
              />
            )}
          </SectionGroup>
          {data.models.length > 0 && (
            <SectionGroup title={t("response.models")}>
              <RecordTable
                label={t("response.models")}
                columns={[
                  { id: "model", label: t("widget.columns.model") },
                  { id: "provider", label: t("widget.columns.provider") },
                  {
                    id: "absorbed",
                    label: t("widget.columns.absorbed"),
                    numeric: true,
                  },
                  {
                    id: "attempts",
                    label: t("widget.columns.attempts"),
                    numeric: true,
                  },
                  {
                    id: "share",
                    label: t("widget.columns.share"),
                    numeric: true,
                  },
                ]}
                rows={data.models.map((row) => ({
                  id: `${row.apiProvider}:${row.modelId}`,
                  cells: {
                    model: row.modelId,
                    provider: row.providerLabel,
                    absorbed: usd(row.absorbedUsd, locale),
                    attempts: row.attempts,
                    share: percent(row.sharePct, locale),
                  },
                }))}
                compact={
                  <Div className="divide-y rounded-lg border bg-card">
                    {data.models.map((row) => (
                      <Div
                        key={`${row.apiProvider}:${row.modelId}`}
                        className="flex flex-wrap items-baseline justify-between gap-2 p-3 text-sm"
                      >
                        <Span className="min-w-0 [overflow-wrap:anywhere]">
                          {row.modelId}
                        </Span>
                        <Span className="font-medium tabular-nums">
                          {usd(row.absorbedUsd, locale)}
                        </Span>
                        <Span className="w-full text-xs text-muted-foreground">
                          {t("widget.compactAttempts", {
                            attempts: row.attempts,
                            share: percent(row.sharePct, locale),
                          })}
                        </Span>
                      </Div>
                    ))}
                  </Div>
                }
              />
            </SectionGroup>
          )}
          <P className="text-sm text-muted-foreground">{t("widget.scope")}</P>
        </>
      )}
    </WidgetShell>
  );
}
