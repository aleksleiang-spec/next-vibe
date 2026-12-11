"use client";

import { toIntlLocale } from "next-vibe/core/i18n/core/language-utils";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { EmptyBlock } from "next-vibe/ui/components/empty-block";
import { BookOpen } from "next-vibe/ui/components/icons/BookOpen";
import { ChevronLeft } from "next-vibe/ui/components/icons/ChevronLeft";
import { Download } from "next-vibe/ui/components/icons/Download";
import { Plus } from "next-vibe/ui/components/icons/Plus";
import { Input } from "next-vibe/ui/components/input";
import { ListItem } from "next-vibe/ui/components/list-item";
import { RecordTable } from "next-vibe/ui/components/record-table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "next-vibe/ui/components/select";
import { Skeleton } from "next-vibe/ui/components/skeleton";
import { Span } from "next-vibe/ui/components/span";
import {
  StatusPill,
  type StatusPillVariant,
} from "next-vibe/ui/components/status-pill";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import {
  formatDocDate,
  formatMoney,
} from "next-vibe/unified-ui/_shared/format-money";
import { usePickerCallback } from "next-vibe/unified-ui/_shared/picker-context";
import {
  useWidgetEndpointMutations,
  useWidgetForm,
  useWidgetIsInteractive,
  useWidgetLocale,
  useWidgetLogger,
  useWidgetNavigation,
  useWidgetOnSubmit,
  useWidgetResponse,
  useWidgetTranslation,
  useWidgetUser,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { useApiQuery } from "next-vibe/unified-ui/hooks/use-api-query";
import { type JSX, useEffect, useRef, useState } from "react";
import { z } from "zod";

import {
  useToolCompanyId,
  useWorkspaceCompany,
} from "@/companies/_shared/workspace-company-context";
import { DocumentScopePicker } from "@/finance/document-list-ui";

import {
  JournalEntryStatus,
  JournalEntryStatusOptions,
  JournalSourceTypeDB,
  JournalSourceTypeOptions,
} from "../../enum";
import periodListDefinition from "../../period/list/definition";
import journalExportDefinition from "../../reports/journal-export/definition";
import { formatAccountingDateInput } from "../../shared/calendar-date";
import type definition from "./definition";

const ALL_SOURCES = "__all__";

function companyCell(name: string | null): JSX.Element {
  return <Span className="whitespace-nowrap">{name ?? "-"}</Span>;
}

const STATUS_VARIANT: Record<string, StatusPillVariant> = {
  [JournalEntryStatus.DRAFT]: "muted",
  [JournalEntryStatus.POSTED]: "success",
  [JournalEntryStatus.REVERSED]: "muted",
};

export function CoaJournalListWidget(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _props: {
    field: (typeof definition.GET)["fields"];
  },
): JSX.Element {
  const data = useWidgetValue<typeof definition.GET>();
  const form = useWidgetForm<typeof definition.GET>();
  const navigation = useWidgetNavigation();
  const t = useWidgetTranslation<typeof definition.GET>();
  const locale = useWidgetLocale();
  const interactive = useWidgetIsInteractive();
  const response = useWidgetResponse();
  const read = useWidgetEndpointMutations()?.read;
  const onSubmit = useWidgetOnSubmit();
  const onPick =
    usePickerCallback<
      NonNullable<
        (typeof definition.GET.types.ResponseOutput)["entries"]
      >[number]
    >();
  const isPickerMode = !!onPick;
  const showActions = interactive && !isPickerMode;

  const workspace = useWorkspaceCompany();
  const toolCompanyId = useToolCompanyId();
  const didAutoSubmit = useRef(false);
  useEffect(() => {
    if (!onSubmit || didAutoSubmit.current) {
      return;
    }
    didAutoSubmit.current = true;
    onSubmit();
  }, [onSubmit]);

  const handleView = (entryId: string): void => {
    if (isPickerMode) {
      const entry = (data?.entries ?? []).find((e) => e.id === entryId);
      if (entry && onPick) {
        onPick(entry);
        navigation.pop();
      }
      return;
    }
    void (async (): Promise<void> => {
      const def = await import("../[entryId]/get/definition");
      navigation.push(def.default.GET, {
        urlPathParams: { entryId },
      });
    })();
  };

  const handleCreate = (): void => {
    void (async (): Promise<void> => {
      const def = await import("../create/definition");
      const companyId = form.getValues("companyId");
      const periodId = form.getValues("periodId");
      navigation.push(def.default.POST, {
        data: companyId ? { companyId, periodId } : undefined,
      });
    })();
  };

  const handlePeriods = (): void => {
    void (async (): Promise<void> => {
      const def = await import("../../period/list/definition");
      navigation.push(def.default.GET, {});
    })();
  };

  const logger = useWidgetLogger();
  const user = useWidgetUser();
  const watchedCompanyId = form.watch("companyId") ?? toolCompanyId;
  const watchedPeriodId = form.watch("periodId");
  const explicitFrom = formatAccountingDateInput(form.watch("dateFrom"));
  const explicitTo = formatAccountingDateInput(form.watch("dateTo"));
  const needsPeriod = Boolean(
    watchedPeriodId && (!explicitFrom || !explicitTo),
  );
  const periodLookup = useApiQuery({
    endpoint: periodListDefinition.GET,
    requestData: { companyId: watchedCompanyId },
    options: {
      enabled: showActions && !!watchedCompanyId && needsPeriod,
      queryKey: JSON.stringify([
        "journal-export-periods",
        user.isPublic ? null : user.id,
        watchedCompanyId,
      ]),
    },
    logger,
    user,
  });
  const matchedPeriod = needsPeriod
    ? periodLookup.data?.periods.find(
        ({ id, companyId }) =>
          id === watchedPeriodId && companyId === watchedCompanyId,
      )
    : undefined;
  const dateFrom =
    explicitFrom ?? formatAccountingDateInput(matchedPeriod?.startDate);
  const dateTo =
    explicitTo ?? formatAccountingDateInput(matchedPeriod?.endDate);
  const exportBlocked = needsPeriod && (!dateFrom || !dateTo);
  const loadingPeriod =
    exportBlocked && (periodLookup.isLoadingFresh || periodLookup.isFetching);

  const handleExport = (): void => {
    if (exportBlocked) {
      return;
    }
    const parsedStatus = z
      .enum([JournalEntryStatus.POSTED, JournalEntryStatus.REVERSED])
      .safeParse(form.getValues("status"));
    const parsedSource = z
      .enum(JournalSourceTypeDB)
      .safeParse(form.getValues("sourceType"));
    navigation.push(journalExportDefinition.GET, {
      data: watchedCompanyId
        ? {
            companyId: watchedCompanyId,
            ...(watchedPeriodId ? { periodId: watchedPeriodId } : {}),
            ...(dateFrom
              ? { dateFrom: new Date(`${dateFrom}T00:00:00.000Z`) }
              : {}),
            ...(dateTo ? { dateTo: new Date(`${dateTo}T00:00:00.000Z`) } : {}),
            ...(parsedStatus.success ? { status: parsedStatus.data } : {}),
            ...(parsedSource.success ? { sourceType: parsedSource.data } : {}),
          }
        : undefined,
    });
  };

  const selectedStatus = form.watch("status") ?? "";
  const selectedSource = form.watch("sourceType") ?? "";
  const appliedSearch = form.watch("search") ?? "";
  const [lastAppliedSearch, setLastAppliedSearch] = useState(appliedSearch);
  const [searchDraft, setSearchDraft] = useState(appliedSearch);
  if (lastAppliedSearch !== appliedSearch) {
    setLastAppliedSearch(appliedSearch);
    setSearchDraft(appliedSearch);
  }
  const applyStatus = (nextStatus?: string): void => {
    form.setValue("status", nextStatus, { shouldDirty: true });
    form.setValue("page", 1, { shouldDirty: true });
    onSubmit?.();
  };
  const applySource = (nextSource?: string): void => {
    form.setValue("sourceType", nextSource, { shouldDirty: true });
    form.setValue("page", 1, { shouldDirty: true });
    onSubmit?.();
  };
  const applySearch = (nextSearch?: string): void => {
    const cleaned = nextSearch?.trim() || undefined;
    form.setValue("search", cleaned, { shouldDirty: true });
    form.setValue("page", 1, { shouldDirty: true });
    onSubmit?.();
  };
  const hasFilters = Boolean(
    selectedStatus ||
    selectedSource ||
    appliedSearch ||
    watchedPeriodId ||
    explicitFrom ||
    explicitTo,
  );
  const clearFilters = (): void => {
    setSearchDraft("");
    form.setValue("status", undefined, { shouldDirty: true });
    form.setValue("sourceType", undefined, { shouldDirty: true });
    form.setValue("search", undefined, { shouldDirty: true });
    form.setValue("periodId", undefined, { shouldDirty: true });
    form.setValue("dateFrom", undefined, { shouldDirty: true });
    form.setValue("dateTo", undefined, { shouldDirty: true });
    form.setValue("page", 1, { shouldDirty: true });
    onSubmit?.();
  };

  const entries = data?.entries ?? [];
  const total = data?.totalCount ?? entries.length;
  const page = form.watch("page") ?? 1;
  const pageSize = form.watch("pageSize") ?? 20;
  const goToPage = (next: number): void => {
    form.setValue("page", next, { shouldDirty: true });
    onSubmit?.();
  };
  const statusLabel = (status: string): string => {
    const option = JournalEntryStatusOptions.find((o) => o.value === status);
    return option ? t(option.label) : status;
  };
  const sourceLabel = (source: string): string => {
    const option = JournalSourceTypeOptions.find((o) => o.value === source);
    return option ? t(option.label) : source;
  };
  const companyId = form.watch("companyId");
  const chooseCompany = (id?: string): void => {
    form.setValue("companyId", id, { shouldDirty: true });
    form.setValue("page", 1, { shouldDirty: true });
    onSubmit?.();
  };

  const pill = (status: string): JSX.Element => (
    <StatusPill
      status={status}
      label={statusLabel(status)}
      variant={STATUS_VARIANT[status] ?? "muted"}
    />
  );

  // Without an active company the list spans every company the admin is a
  // member of: say whose books each entry belongs to.
  const showCompany = !companyId;
  const columns = [
    { id: "number", label: t("journalList.response.entryNumber") },
    { id: "date", label: t("journalList.response.date") },
    ...(showCompany
      ? [{ id: "company", label: t("journalCreate.companyId.label") }]
      : []),
    { id: "description", label: t("journalList.response.description") },
    { id: "source", label: t("journalList.response.sourceType") },
    {
      id: "amount",
      label: t("journalList.response.debitTotal"),
      numeric: true,
    },
    { id: "status", label: t("journalList.response.status") },
  ];
  const rows = entries.map((entry) => {
    const number = (
      <Span className="whitespace-nowrap font-semibold">
        {entry.entryNumber}
      </Span>
    );
    const date = (
      <Span className="whitespace-nowrap tabular-nums">
        {formatDocDate(entry.date, locale)}
      </Span>
    );
    const source = (
      <Span className="whitespace-nowrap text-muted-foreground">
        {sourceLabel(entry.sourceType)}
      </Span>
    );
    const amountCell = (
      <Div className="flex flex-col whitespace-nowrap tabular-nums">
        {entry.debitTotals?.map(({ amount, currency }) => (
          <Span key={currency}>{formatMoney(amount, currency, locale)}</Span>
        ))}
      </Div>
    );
    return {
      id: entry.id,
      onOpen: (): void => handleView(entry.id),
      cells: {
        number,
        date,
        company: companyCell(entry.companyName),
        description: entry.description,
        source,
        amount: amountCell,
        status: pill(entry.status),
      },
    };
  });

  let body: JSX.Element;
  if (response?.success === false) {
    body = (
      <EmptyBlock
        size="page"
        className="rounded-xl border bg-card"
        title={t("journalList.widget.loadFailed")}
        message={response.message}
        action={
          read && interactive
            ? {
                label: t("journalList.widget.retry"),
                onClick: (): void => void read.refetch(),
              }
            : undefined
        }
      />
    );
  } else if (!data) {
    body = (
      <Div
        aria-busy="true"
        className="flex flex-col overflow-hidden rounded-lg border bg-card"
      >
        <Span className="sr-only">{t("journalList.widget.loading")}</Span>
        {[0, 1, 2, 3, 4].map((row) => (
          <Div
            key={row}
            className="flex items-center gap-4 border-b px-4 py-3 last:border-b-0"
          >
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-5 w-16 rounded-full" />
          </Div>
        ))}
      </Div>
    );
  } else if (entries.length === 0) {
    body = hasFilters ? (
      <EmptyBlock
        size="page"
        className="rounded-xl border bg-card"
        icon={<BookOpen className="h-6 w-6" />}
        title={t("journalList.widget.filteredEmptyTitle")}
        message={t("journalList.widget.filteredEmptyMessage")}
        action={
          showActions
            ? {
                label: t("journalList.widget.clearFilters"),
                onClick: clearFilters,
              }
            : undefined
        }
      />
    ) : (
      <EmptyBlock
        size="page"
        className="rounded-xl border bg-card"
        icon={<BookOpen className="h-6 w-6" />}
        title={t("journalList.widget.emptyTitle")}
        message={t("journalList.widget.emptyMessage")}
        action={
          showActions
            ? {
                label: t("journalList.widget.emptyAction"),
                onClick: handleCreate,
              }
            : undefined
        }
        secondaryAction={
          showActions
            ? {
                label: t("journalList.widget.periodsButton"),
                onClick: handlePeriods,
                variant: "outline",
              }
            : undefined
        }
      />
    );
  } else {
    body = (
      <RecordTable
        label={t("journalList.title")}
        columns={columns}
        rows={rows}
        compact={
          <Div className="flex flex-col gap-2">
            {entries.map((entry) => (
              <ListItem
                key={entry.id}
                title={entry.description}
                subtitle={[
                  entry.entryNumber,
                  formatDocDate(entry.date, locale),
                  showCompany
                    ? entry.companyName
                    : sourceLabel(entry.sourceType),
                ]
                  .filter(Boolean)
                  .join(" · ")}
                badges={pill(entry.status)}
                meta={entry.debitTotals?.map(({ amount, currency }) => (
                  <Span key={currency} className="font-semibold tabular-nums">
                    {formatMoney(amount, currency, locale)}
                  </Span>
                ))}
                onClick={() => handleView(entry.id)}
              />
            ))}
          </Div>
        }
      />
    );
  }

  return (
    <WidgetShell layout={isPickerMode ? "compact" : "page"}>
      <WidgetHeader
        size={isPickerMode ? "section" : "page"}
        title={t("journalList.title")}
        subtitle={
          data && entries.length > 0
            ? t("journalList.widget.count", {
                count: total.toLocaleString(toIntlLocale(locale)),
              })
            : t("journalList.widget.subtitle")
        }
        backButton={
          showActions && navigation.canGoBack ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => navigation.pop()}
            >
              <ChevronLeft className="h-4 w-4" />
              {t("journalList.widget.back")}
            </Button>
          ) : undefined
        }
        actions={
          showActions && (
            <Div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleExport}
                disabled={exportBlocked}
                className="gap-1.5"
              >
                <Download className="size-4" aria-hidden="true" />
                {t("reports.widget.downloadCsv")}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handlePeriods}
              >
                {t("journalList.widget.periodsButton")}
              </Button>
              <Button type="button" size="sm" onClick={handleCreate}>
                <Plus className="size-4" aria-hidden="true" />
                {t("journalList.widget.createButton")}
              </Button>
            </Div>
          )
        }
      />
      {showActions && exportBlocked && (
        <Div className="flex flex-wrap items-center gap-2">
          <Span aria-live="polite" className="text-sm text-muted-foreground">
            {t(
              loadingPeriod
                ? "reports.widget.running"
                : "reports.widget.loadError",
            )}
          </Span>
          {!loadingPeriod && watchedCompanyId && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => void periodLookup.refetch()}
            >
              {t("reports.widget.retry")}
            </Button>
          )}
        </Div>
      )}
      {interactive && !isPickerMode && (
        <Div className="flex flex-col gap-2.5 rounded-lg border bg-card p-3">
          <Div className="flex flex-wrap items-center justify-between gap-2">
            <Div className="flex flex-wrap items-center gap-1.5">
              <Button
                type="button"
                size="sm"
                variant={!selectedStatus ? "default" : "outline"}
                onClick={() => applyStatus(undefined)}
              >
                {t("journalList.status.placeholder")}
              </Button>
              {JournalEntryStatusOptions.map((opt) => (
                <Button
                  key={opt.value}
                  type="button"
                  size="sm"
                  variant={selectedStatus === opt.value ? "default" : "outline"}
                  onClick={() => applyStatus(opt.value)}
                >
                  {t(opt.label)}
                </Button>
              ))}
            </Div>
            <Div className="flex flex-wrap items-center gap-2">
              {!toolCompanyId && (
                <DocumentScopePicker
                  kind="company"
                  value={companyId}
                  appliedLabel={
                    workspace?.companies.find(({ id }) => id === companyId)
                      ?.name
                  }
                  onSelect={chooseCompany}
                  onClear={() => chooseCompany()}
                />
              )}
              <Select
                value={selectedSource || ALL_SOURCES}
                onValueChange={(value) =>
                  applySource(value === ALL_SOURCES ? undefined : value)
                }
              >
                <SelectTrigger className="w-44">
                  <SelectValue
                    placeholder={t("journalList.sourceType.placeholder")}
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL_SOURCES}>
                    {t("journalList.sourceType.placeholder")}
                  </SelectItem>
                  {JournalSourceTypeOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {t(opt.label)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Div>
          </Div>
          <Div className="flex flex-wrap items-center gap-2">
            <Input
              className="min-w-48 flex-1"
              aria-label={t("journalList.search.label")}
              placeholder={t("journalList.search.placeholder")}
              value={searchDraft}
              onChangeText={setSearchDraft}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  applySearch(searchDraft);
                }
              }}
            />
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => applySearch(searchDraft)}
            >
              {t("journalList.widget.applyFilters")}
            </Button>
            {hasFilters && (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={clearFilters}
              >
                {t("journalList.widget.clearFilters")}
              </Button>
            )}
          </Div>
        </Div>
      )}
      {body}
      {interactive && data && total > pageSize && (
        <Div className="flex items-center justify-between gap-2">
          <Span className="text-sm tabular-nums text-muted-foreground">
            {t("journalList.widget.pageOf", {
              page: page.toLocaleString(toIntlLocale(locale)),
              pages: Math.ceil(total / pageSize).toLocaleString(
                toIntlLocale(locale),
              ),
            })}
          </Span>
          <Div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => goToPage(page - 1)}
            >
              {t("journalList.widget.previous")}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={page * pageSize >= total}
              onClick={() => goToPage(page + 1)}
            >
              {t("journalList.widget.next")}
            </Button>
          </Div>
        </Div>
      )}
    </WidgetShell>
  );
}
