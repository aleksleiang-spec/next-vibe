"use client";

import { Alert } from "next-vibe/ui/components/alert";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import {
  EmptyBlock,
  type EmptyBlockAction,
} from "next-vibe/ui/components/empty-block";
import { CheckCircle2 } from "next-vibe/ui/components/icons/CheckCircle2";
import { P } from "next-vibe/ui/components/typography";
import type { JSX, ReactNode } from "react";

import type { UiKind } from "../../../core/definition/ui-metadata";
import type { CountryLanguage } from "../../../core/i18n/core/config";
import {
  AdminRecordDetail,
  type AdminRecordSkeleton,
} from "../../_shared/admin-record-detail";
import { ToolUnavailableState } from "../../_shared/tool-unavailable-state";
import { scopedTranslation } from "./i18n";
import type { ToolPageState } from "./model";

export interface ToolPageStateActions {
  back: EmptyBlockAction;
  retry?: () => void;
  firstRun?: EmptyBlockAction;
  removeFilter?: EmptyBlockAction;
  widerRange?: EmptyBlockAction;
  queueHistory?: EmptyBlockAction;
}

const skeletonShape = {
  collection: "table",
  record: "record",
  action: "form",
  report: "table",
  dashboard: "dashboard",
} satisfies Record<UiKind, AdminRecordSkeleton>;

export function ToolPageStateView({
  state,
  kind,
  locale,
  title,
  actions,
  picker,
}: {
  state: ToolPageState;
  kind: UiKind;
  locale: CountryLanguage;
  title: string;
  actions: ToolPageStateActions;
  picker?: ReactNode;
}): JSX.Element | null {
  const { t } = scopedTranslation.scopedT(locale);
  const formatTime = (time: number): string =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(time);

  switch (state.kind) {
    case "ready":
      return null;
    case "missing-argument":
      return <>{picker}</>;
    case "unavailable":
      return (
        <ToolUnavailableState
          reason="unknown"
          locale={locale}
          back={actions.back}
        />
      );
    case "loading":
      return (
        <AdminRecordDetail
          title={title}
          locale={locale}
          state={{
            kind: "loading",
            label: t("loading"),
            skeleton: skeletonShape[kind],
          }}
        />
      );
    case "failed":
      if (state.hasCachedData) {
        return (
          <Alert
            variant="warning"
            className="mx-4 mt-4 flex flex-wrap items-center justify-between gap-3 sm:mx-8"
          >
            <Div className="min-w-0">
              <P className="font-medium">{t("failed")}</P>
              <P className="text-sm text-muted-foreground">
                {state.cachedAt === undefined
                  ? t("cached")
                  : t("cachedAt", { time: formatTime(state.cachedAt) })}
              </P>
            </Div>
            {actions.retry && (
              <Button type="button" size="sm" variant="outline" onClick={actions.retry}>
                {t("retry")}
              </Button>
            )}
          </Alert>
        );
      }
      return (
        <Alert variant="destructive" className="border-0 bg-transparent p-0">
          <AdminRecordDetail
            title={title}
            locale={locale}
            state={{
              kind: "error",
              title: t("failed"),
              action: actions.retry ? { label: t("retry"), onClick: actions.retry } : actions.back,
              secondaryAction: actions.retry ? actions.back : undefined,
            }}
          />
        </Alert>
      );
    case "stale": {
      const notices = new Map<string, string>();
      for (const { id, label, state: freshness, asOf } of state.sources) {
        const time = asOf === undefined ? Number.NaN : Date.parse(asOf);
        const timing = Number.isFinite(time)
          ? ` ${t("asOf", { time: formatTime(time) })}`
          : "";
        const message = t(freshness);
        notices.set(
          label ? id : `${freshness}${timing}`,
          label ? `${label}. ${message}.${timing}` : `${message}.${timing}`,
        );
      }
      return (
        <Alert
          variant="warning"
          className="mx-4 mt-4 flex flex-col gap-1 p-3 sm:mx-8"
        >
          {[...notices].map(([key, notice]) => (
            <P key={key} className="text-sm">
              {notice}
            </P>
          ))}
        </Alert>
      );
    }
    case "first-run":
      return <EmptyBlock title={t("firstRun")} action={actions.firstRun} />;
    case "filtered-empty":
      return (
        <EmptyBlock
          title={t("filteredEmpty")}
          action={actions.removeFilter}
          secondaryAction={actions.widerRange}
        />
      );
    case "queue-zero":
      return (
        <EmptyBlock
          icon={<CheckCircle2 className="size-5 text-success" />}
          title={t("queueZero")}
          action={actions.queueHistory}
        />
      );
  }
}
