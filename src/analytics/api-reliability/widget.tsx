"use client";

import { Div } from "next-vibe/ui/components/div";
import { EmptyBlock } from "next-vibe/ui/components/empty-block";
import { MetricCard } from "next-vibe/ui/components/metric-card";
import { Span } from "next-vibe/ui/components/span";
import {
  StatusPill,
  type StatusPillVariant,
} from "next-vibe/ui/components/status-pill";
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
import {
  useWidgetIsInteractive,
  useWidgetResponseOnly,
  useWidgetTranslation,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { NumberFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/number-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import type { JSX } from "react";

import type { V1OutcomeStatus } from "@/v1/request-outcomes/constants";

import type definition from "./definition";

const STATUS_VARIANT: Record<V1OutcomeStatus, StatusPillVariant> = {
  ok: "success",
  client_error: "muted",
  server_error: "danger",
  upstream_error: "danger",
  cut: "warning",
  aborted: "muted",
  rate_limited: "warning",
  provider_budget: "danger",
};

/** Success rate below this is flagged. */
const WARN_RATE = 0.98;
const DANGER_RATE = 0.9;

function formatMs(value: number | null): string {
  if (value === null) {
    return "-";
  }
  return value >= 1000
    ? `${(value / 1000).toFixed(1)} s`
    : `${Math.round(value)} ms`;
}

function formatRate(value: number | null): string {
  return value === null ? "-" : `${(value * 100).toFixed(1)}%`;
}

function RatePill({ value }: { value: number | null }): JSX.Element {
  if (value === null) {
    return <Span className="text-muted-foreground">-</Span>;
  }
  const variant: StatusPillVariant =
    value < DANGER_RATE ? "danger" : value < WARN_RATE ? "warning" : "success";
  return <StatusPill status={formatRate(value)} variant={variant} />;
}

function formatCredits(value: number): string {
  return value.toFixed(value >= 100 ? 0 : 2);
}

export function V1RequestOutcomesWidget({
  field,
}: {
  field: (typeof definition.GET)["fields"];
}): JSX.Element {
  const t = useWidgetTranslation<typeof definition.GET>();
  const data = useWidgetValue<typeof definition.GET>();
  const isInteractive = useWidgetIsInteractive();
  const responseOnly = useWidgetResponseOnly();
  const interactive = isInteractive && !responseOnly;

  return (
    <WidgetShell layout="page">
      <WidgetHeader
        size="page"
        title={t("get.title")}
        subtitle={t("get.description")}
      />
      {interactive && (
        <Div className="max-w-xs">
          <NumberFieldWidget fieldName="hours" field={field.children.hours} />
        </Div>
      )}
      <FormAlertWidget field={{}} />
      {data && (
        <>
          <Div className="grid gap-3 @sm:grid-cols-2 @lg:grid-cols-4">
            <MetricCard
              label={t("get.totals.requests")}
              value={String(data.requests)}
            />
            <MetricCard
              label={t("get.totals.successRate")}
              value={formatRate(data.successRate)}
            />
            <MetricCard
              label={t("get.totals.latency")}
              value={`${formatMs(data.p50Ms)} / ${formatMs(data.p95Ms)}`}
            />
            <MetricCard
              label={t("get.totals.firstToken")}
              value={`${formatMs(data.ttftP50Ms)} / ${formatMs(data.ttftP95Ms)}`}
            />
          </Div>
          <Span className="text-sm text-muted-foreground">
            {`${t("get.since")} ${data.since.slice(0, 16).replace("T", " ")} UTC. ${t("get.successRateHint")} ${t("get.totals.credits")}: ${formatCredits(data.credits)}.`}
          </Span>
          {data.requests === 0 ? (
            <EmptyBlock title={t("get.empty")} />
          ) : (
            <>
              <Span className="text-base font-semibold">
                {t("get.sections.models")}
              </Span>
              <Div className="rounded-md border">
                <Table scrollLabel={t("get.sections.models")}>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t("get.columns.model")}</TableHead>
                      <TableHead>{t("get.columns.provider")}</TableHead>
                      <TableHead className="text-right">
                        {t("get.columns.requests")}
                      </TableHead>
                      <TableHead>{t("get.columns.successRate")}</TableHead>
                      <TableHead className="text-right">
                        {t("get.columns.p50Ms")}
                      </TableHead>
                      <TableHead className="text-right">
                        {t("get.columns.p95Ms")}
                      </TableHead>
                      <TableHead className="text-right">
                        {t("get.columns.ttftP50Ms")}
                      </TableHead>
                      <TableHead className="text-right">
                        {t("get.columns.ttftP95Ms")}
                      </TableHead>
                      <TableHead className="text-right">
                        {t("get.columns.retries")}
                      </TableHead>
                      <TableHead>{t("get.columns.topErrorClass")}</TableHead>
                      <TableHead className="text-right">
                        {t("get.columns.credits")}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.models.map((row) => (
                      <TableRow key={`${row.model}-${row.provider ?? ""}`}>
                        <TableCell className="font-mono">
                          {row.model || "-"}
                        </TableCell>
                        <TableCell>{row.provider ?? "-"}</TableCell>
                        <TableCell className="text-right tabular-nums">
                          {row.requests}
                        </TableCell>
                        <TableCell>
                          <RatePill value={row.successRate} />
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatMs(row.p50Ms)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatMs(row.p95Ms)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatMs(row.ttftP50Ms)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatMs(row.ttftP95Ms)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {row.retries}
                        </TableCell>
                        <TableCell className="font-mono text-xs">
                          {row.topErrorClass ?? "-"}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatCredits(row.credits)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Div>

              <Span className="text-base font-semibold">
                {t("get.sections.keys")}
              </Span>
              <Div className="rounded-md border">
                <Table scrollLabel={t("get.sections.keys")}>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t("get.columns.key")}</TableHead>
                      <TableHead>{t("get.columns.user")}</TableHead>
                      <TableHead className="text-right">
                        {t("get.columns.requests")}
                      </TableHead>
                      <TableHead>{t("get.columns.successRate")}</TableHead>
                      <TableHead className="text-right">
                        {t("get.columns.p50Ms")}
                      </TableHead>
                      <TableHead className="text-right">
                        {t("get.columns.p95Ms")}
                      </TableHead>
                      <TableHead>{t("get.columns.topErrorClass")}</TableHead>
                      <TableHead className="text-right">
                        {t("get.columns.credits")}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.keys.map((row) => (
                      <TableRow
                        key={`${row.apiKeyId ?? "none"}-${row.userId ?? "none"}`}
                      >
                        <TableCell>
                          {row.keyLabel ?? row.apiKeyId ?? "-"}
                        </TableCell>
                        <TableCell className="font-mono text-xs">
                          {row.userId ?? "-"}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {row.requests}
                        </TableCell>
                        <TableCell>
                          <RatePill value={row.successRate} />
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatMs(row.p50Ms)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatMs(row.p95Ms)}
                        </TableCell>
                        <TableCell className="font-mono text-xs">
                          {row.topErrorClass ?? "-"}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatCredits(row.credits)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Div>

              <Span className="text-base font-semibold">
                {t("get.sections.errors")}
              </Span>
              {data.errors.length === 0 ? (
                <EmptyBlock title={t("get.empty")} />
              ) : (
                <Div className="rounded-md border">
                  <Table scrollLabel={t("get.sections.errors")}>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{t("get.columns.status")}</TableHead>
                        <TableHead>{t("get.columns.errorClass")}</TableHead>
                        <TableHead>{t("get.columns.errorCode")}</TableHead>
                        <TableHead className="text-right">
                          {t("get.columns.count")}
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.errors.map((row) => (
                        <TableRow
                          key={`${row.status}-${row.errorClass ?? ""}-${row.errorCode ?? ""}`}
                        >
                          <TableCell>
                            <StatusPill
                              status={row.status}
                              variant={STATUS_VARIANT[row.status]}
                            />
                          </TableCell>
                          <TableCell className="font-mono text-xs">
                            {row.errorClass ?? "-"}
                          </TableCell>
                          <TableCell className="font-mono text-xs">
                            {row.errorCode ?? "-"}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {row.count}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </Div>
              )}
            </>
          )}
        </>
      )}
    </WidgetShell>
  );
}
