"use client";

import {
  AnalyticsSegmented,
  AnalyticsToolbar,
  BreakdownTable,
  KpiGrid,
  KpiTile,
} from "next-vibe/ui/components/analytics";
import { LoadingBlock } from "next-vibe/ui/components/loading-block";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import {
  useWidgetContext,
  useWidgetForm,
  useWidgetLocale,
  useWidgetOnSubmit,
  useWidgetTranslation,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import type { JSX } from "react";

import type definition from "./definition";
import { LandingPagesGroupBy, type LandingPagesGroupByValue } from "./enum";

const GROUP_LABEL = {
  [LandingPagesGroupBy.LANDING_PAGE]: "widget.dimension.landingPage",
  [LandingPagesGroupBy.SIGNUP_PAGE]: "widget.dimension.signupPage",
  [LandingPagesGroupBy.FIRST_MODEL]: "widget.dimension.firstModel",
} as const;

const NONE_LABEL = {
  [LandingPagesGroupBy.LANDING_PAGE]: "widget.none.landingPage",
  [LandingPagesGroupBy.SIGNUP_PAGE]: "widget.none.signupPage",
  [LandingPagesGroupBy.FIRST_MODEL]: "widget.none.firstModel",
} as const;

const GROUP_ORDER = [
  LandingPagesGroupBy.LANDING_PAGE,
  LandingPagesGroupBy.SIGNUP_PAGE,
  LandingPagesGroupBy.FIRST_MODEL,
] as const;

export function LandingPagesReportWidget(): JSX.Element {
  const value = useWidgetValue<typeof definition.GET>();
  const form = useWidgetForm<typeof definition.GET>();
  const locale = useWidgetLocale();
  const t = useWidgetTranslation<typeof definition.GET>();
  const onSubmit = useWidgetOnSubmit();
  const { endpointMutations } = useWidgetContext();
  const isLoading = endpointMutations?.read?.isFetching ?? false;
  const submit = (): void => {
    onSubmit?.();
  };
  const groupBy: typeof LandingPagesGroupByValue =
    form.watch("groupBy") ??
    value?.groupByUsed ??
    LandingPagesGroupBy.LANDING_PAGE;

  const toolbar = (
    <AnalyticsToolbar
      locale={locale}
      period={value?.window}
      isLoading={isLoading}
      hideGranularity
      onRefresh={() => endpointMutations?.read?.refetch?.()}
      value={{
        range: form.watch("range"),
        granularity: form.watch("granularity"),
        from: form.watch("from"),
        to: form.watch("to"),
      }}
      onChange={(patch) => {
        if (patch.range !== undefined) {
          form.setValue("range", patch.range, { shouldDirty: true });
        }
        if (patch.from !== undefined) {
          form.setValue("from", patch.from, { shouldDirty: true });
        }
        if (patch.to !== undefined) {
          form.setValue("to", patch.to, { shouldDirty: true });
        }
        submit();
      }}
    >
      <AnalyticsSegmented
        label={t("get.fields.groupBy.label")}
        value={groupBy}
        options={GROUP_ORDER.map((option) => ({
          value: option,
          label: t(GROUP_LABEL[option]),
        }))}
        onSelect={(next) => {
          form.setValue("groupBy", next, { shouldDirty: true });
          submit();
        }}
      />
    </AnalyticsToolbar>
  );

  if (!value) {
    return (
      <WidgetShell layout="page">
        <WidgetHeader size="page" title={t("get.title")} />
        {toolbar}
        <LoadingBlock message={t("widget.loading")} />
      </WidgetShell>
    );
  }

  const { kpis } = value;
  const used = value.groupByUsed;

  return (
    <WidgetShell layout="page">
      <WidgetHeader
        size="page"
        title={t("get.title")}
        subtitle={t("widget.subtitle")}
      />
      {toolbar}
      <KpiGrid columns={4}>
        <KpiTile
          label={t("widget.signups")}
          value={kpis.signups.value}
          previous={kpis.signups.previous}
          hint={t("widget.signupsHint")}
          locale={locale}
        />
        <KpiTile
          label={t("widget.paidSignups")}
          value={kpis.paidSignups.value}
          previous={kpis.paidSignups.previous}
          hint={t("widget.paidSignupsHint")}
          locale={locale}
        />
        <KpiTile
          label={t("widget.firstPurchases")}
          value={kpis.firstPurchases.value}
          previous={kpis.firstPurchases.previous}
          hint={t("widget.firstPurchasesHint")}
          locale={locale}
        />
        <KpiTile
          label={t("widget.coverage")}
          value={kpis.coverage}
          format="percent"
          hint={t(
            used === LandingPagesGroupBy.FIRST_MODEL
              ? "widget.coverageModelHint"
              : "widget.coverageHint",
          )}
          tone={kpis.coverage < 0.5 ? "warning" : undefined}
          locale={locale}
        />
      </KpiGrid>

      <BreakdownTable
        title={t("widget.tableTitle", {
          count: value.limitUsed,
          dimension: t(GROUP_LABEL[used]),
        })}
        subtitle={t("widget.tableSubtitle")}
        dimensionLabel={t(GROUP_LABEL[used])}
        locale={locale}
        limit={value.limitUsed}
        shareKey="signups"
        emptyLabel={t("widget.empty")}
        columns={[
          { key: "signups", label: t("widget.signups") },
          { key: "paidSignups", label: t("widget.paidSignups") },
          { key: "payRate", label: t("widget.payRate"), format: "percent" },
          { key: "firstPurchases", label: t("widget.firstPurchases") },
        ]}
        rows={value.rows.map((row) => ({
          id: row.key ?? "(none)",
          label: row.key ?? t(NONE_LABEL[used]),
          values: {
            signups: row.signups,
            paidSignups: row.paidSignups,
            payRate: row.payRate,
            firstPurchases: row.firstPurchases,
          },
        }))}
      />
    </WidgetShell>
  );
}
