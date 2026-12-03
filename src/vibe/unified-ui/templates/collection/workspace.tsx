"use client";

import { type CountryLanguage } from "next-vibe/core/i18n/core/config";
import { toIntlLocale } from "next-vibe/core/i18n/core/language-utils";
import {
  type UiActionEvaluation,
  type UiActionRequest,
} from "next-vibe/core/definition/ui-action-result";
import { useSenseView } from "next-vibe/dataflow/views/saved/use-sense-view";
import {
  type SenseTableQuery,
  type SenseTableResult,
  type SenseTableRow,
} from "next-vibe/dataflow/views/table/schema";
import { SenseTable, type SenseTableColumn } from "next-vibe/dataflow/views/table/widget";
import { Button } from "next-vibe/ui/components/button";
import { DetailField, DetailGrid } from "next-vibe/ui/components/detail-grid";
import { Div, type DivKeyboardEvent } from "next-vibe/ui/components/div";
import { Nav } from "next-vibe/ui/components/nav";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "next-vibe/ui/components/sheet";
import { Span } from "next-vibe/ui/components/span";
import { H2, P } from "next-vibe/ui/components/typography";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import { useWindowSize } from "next-vibe/ui/hooks/use-window-size";
import { getElementById } from "next-vibe/ui/lib/dom";
import { type JSX, type ReactNode, useId, useState } from "react";

import { scopedTranslation } from "./i18n";
import {
  collectionAmounts,
  type CollectionAmount,
  type CollectionRecord,
  collectionRecordKey,
  eligibleCollectionBulkAction,
  toggleCollectionSelection,
} from "./model";

export interface CollectionRow {
  record: CollectionRecord;
  title: string;
  detail?: string;
  facts: readonly { label: string; value: ReactNode }[];
  table: SenseTableRow;
  amount?: CollectionAmount;
  open?: () => void;
  pick?: () => void;
  actions?: ReactNode;
}

interface CollectionView {
  id: string;
  label: string;
  count?: number;
  active: boolean;
  apply: () => void;
}

interface CollectionBulkAction {
  request: UiActionRequest;
  evaluation: UiActionEvaluation;
  label: string;
  skipped?: readonly string[];
  run: () => void;
}

export interface CollectionWorkspaceProps {
  viewId: string;
  scopeKey: string;
  companyId?: string;
  instanceId?: string;
  locale: CountryLanguage;
  question: string;
  summary: string;
  scope: readonly string[];
  totals?: { label: string; values: readonly CollectionAmount[] };
  views: readonly CollectionView[];
  rows: readonly CollectionRow[];
  columns: readonly SenseTableColumn[];
  result: Omit<SenseTableResult, "rows">;
  pageSize: number;
  query: SenseTableQuery;
  onQueryChange: (query: SenseTableQuery) => void;
  searchField?: { label: string; placeholder?: string; maxLength?: number } | false;
  filters?: ReactNode;
  buttons?: ReactNode;
  loading?: boolean;
  exportError?: boolean;
  selectionMode?: "multiple" | "picker";
  bulkActions?: (records: readonly CollectionRecord[]) => readonly CollectionBulkAction[];
}

export function formatCollectionAmount(
  { amount, currency }: CollectionAmount,
  locale: CountryLanguage,
): string {
  const [whole = "0", fraction = ""] = amount.split(".");
  const number = whole === "-0" ? -0 : BigInt(whole);
  const precision = fraction.length;
  const formatter = new Intl.NumberFormat(toIntlLocale(locale), {
    style: "currency",
    currency,
    currencyDisplay: "code",
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  });
  return formatter
    .formatToParts(number)
    .map((part) => (part.type === "fraction" ? fraction : part.value))
    .join("");
}

export function CollectionWorkspace(props: CollectionWorkspaceProps): JSX.Element {
  return <CollectionContent {...props} />;
}

function CollectionContent({
  viewId,
  scopeKey,
  companyId,
  instanceId,
  locale,
  question,
  summary,
  scope,
  totals,
  views,
  rows,
  columns,
  result,
  pageSize,
  query,
  onQueryChange,
  searchField,
  filters,
  buttons,
  loading,
  exportError,
  selectionMode,
  bulkActions,
}: CollectionWorkspaceProps): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const preference = useSenseView(viewId, { companyId, instanceId });
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set());
  const [peekKey, setPeekKey] = useState<string>();
  const [activeScope, setActiveScope] = useState(scopeKey);
  if (scopeKey !== activeScope) {
    setActiveScope(scopeKey);
    setSelected(new Set());
    setPeekKey(undefined);
  }
  const rowPrefix = useId();
  const { width } = useWindowSize();
  const peek = !loading ? rows.find(({ table }) => table.key === peekKey) : undefined;
  const docked = Boolean(peek) && width >= 1024;
  const activeRows = rows.filter(({ record }) => selected.has(collectionRecordKey(record)));
  const records = activeRows.map(({ record }) => record);
  const selectedTotals = collectionAmounts(
    activeRows.flatMap(({ amount }) => (amount ? [amount] : [])),
  );
  const actions = loading ? [] : (bulkActions?.(records) ?? []);
  const number = new Intl.NumberFormat(toIntlLocale(locale));
  const list = new Intl.ListFormat(toIntlLocale(locale));
  const rowId = (row: SenseTableRow, compact: boolean): string =>
    `${rowPrefix}-${compact ? "card" : "row"}-${row.key}`;

  const rowFor = (row: SenseTableRow): CollectionRow | undefined =>
    rows.find(({ table }) => table.key === row.key);
  const toggle = ({ record }: CollectionRow): void =>
    setSelected((previous) => toggleCollectionSelection(previous, record));
  const open = (row: CollectionRow): void => {
    if (selectionMode === "picker") {
      row.pick?.();
    } else {
      row.open?.();
    }
  };
  const handleKeys = (event: DivKeyboardEvent): void => {
    if (loading || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) {
      return;
    }
    const target = event.target.closest?.("button")?.id;
    const compact = target?.startsWith(`${rowPrefix}-card-`) ?? false;
    const at = rows.findIndex(({ table }) => rowId(table, compact) === target);
    const row = rows[at];
    if (!row) {
      return;
    }
    switch (event.key.toLowerCase()) {
      case "j":
      case "k": {
        event.preventDefault();
        const next = rows[at + (event.key.toLowerCase() === "j" ? 1 : -1)];
        if (next) {
          getElementById(rowId(next.table, compact))?.focus();
        }
        break;
      }
      case " ":
        event.preventDefault();
        setPeekKey((key) => (key === row.table.key ? undefined : row.table.key));
        break;
      case "enter":
        event.preventDefault();
        open(row);
        break;
      case "escape":
        setPeekKey(undefined);
        setSelected(new Set());
        break;
    }
  };

  const updateQuery = (next: SenseTableQuery): void => {
    if (
      next.page !== query.page ||
      next.search !== query.search ||
      next.sort?.column !== query.sort?.column ||
      next.sort?.direction !== query.sort?.direction
    ) {
      setSelected(new Set());
      setPeekKey(undefined);
    }
    onQueryChange(next);
  };
  const personal = preference.saved;
  const activeView = views.find(({ active }) => active);
  const money = (values: readonly CollectionAmount[]): string =>
    list.format(values.map((amount) => formatCollectionAmount(amount, locale)));

  const peekContents = peek && (
    <Div className="flex min-w-0 flex-col gap-3">
      <DetailGrid columns={1}>
        {peek.facts.map(({ label, value }) => (
          <DetailField key={label} label={label} value={value} />
        ))}
      </DetailGrid>
      <Div className="flex flex-row flex-wrap gap-2">
        {(peek.open || peek.pick) && (
          <Button type="button" onClick={() => open(peek)}>
            {t(selectionMode === "picker" ? "pick" : "openRecord")}
          </Button>
        )}
        {peek.actions}
      </Div>
    </Div>
  );

  return (
    <WidgetShell layout="page" className="min-w-0" scroll={false}>
      <Div
        className={
          docked ? "grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(13rem,26%)] gap-5" : "min-w-0"
        }
      >
        <Div className="grid min-w-0 items-start gap-4 lg:grid-cols-[9rem_minmax(0,1fr)]">
          <Nav
            aria-label={t("views")}
            className="flex min-w-0 flex-row gap-2 overflow-x-auto lg:flex-col lg:overflow-visible"
          >
            {views.map((view) => (
              <Button
                key={view.id}
                type="button"
                variant={view.active ? "secondary" : "ghost"}
                aria-pressed={view.active}
                onClick={view.apply}
                className="min-h-10 justify-start whitespace-nowrap lg:h-auto lg:whitespace-normal lg:text-start"
              >
                <Span className="min-w-0">{view.label}</Span>
                {view.count !== undefined && (
                  <Span className="ms-auto text-muted-foreground">{number.format(view.count)}</Span>
                )}
              </Button>
            ))}
            {personal && (
              <Button
                type="button"
                variant="outline"
                className="min-h-10"
                onClick={() => {
                  const view = views.find(({ id }) => id === personal.layout);
                  view?.apply();
                  updateQuery({
                    ...query,
                    sort: personal.table?.sort,
                    columns: personal.table?.columns,
                    page: 1,
                    export: undefined,
                  });
                }}
              >
                {t("personalView")}
              </Button>
            )}
          </Nav>
          <Div className="min-w-0 space-y-4">
            <WidgetHeader
              size="page"
              title={question}
              actions={
                <>
                  {buttons}
                  <Button
                    type="button"
                    variant="outline"
                    disabled={!preference.loaded}
                    onClick={() =>
                      preference.save({
                        layout: activeView?.id,
                        table: { sort: query.sort, columns: query.columns },
                      })
                    }
                  >
                    {t("saveView")}
                  </Button>
                </>
              }
            />
            <Div className="min-w-0 space-y-1">
              <P className="text-sm">{summary}</P>
              {totals && totals.values.length > 0 && (
                <P className="text-sm font-medium tabular-nums">
                  {[totals.label, money(totals.values)].join(" · ")}
                </P>
              )}
              <P className="text-xs text-muted-foreground">{scope.filter(Boolean).join(" · ")}</P>
            </Div>
            {filters}
            {selectionMode === "multiple" && !loading && rows.length > 0 && (
              <Div className="flex min-w-0 flex-row flex-wrap items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    setSelected(new Set(rows.map(({ record }) => collectionRecordKey(record))))
                  }
                >
                  {t("selectPage")}
                </Button>
                {activeRows.length > 0 && (
                  <Div className="flex min-w-0 flex-1 flex-row flex-wrap items-center gap-2 rounded-md border bg-muted/30 p-2">
                    <Span className="text-sm">
                      {t("selected", { count: number.format(activeRows.length) })}
                    </Span>
                    {selectedTotals.length > 0 && (
                      <Span className="text-sm tabular-nums">{money(selectedTotals)}</Span>
                    )}
                    {actions.map((action) => (
                      <Div key={action.label} className="min-w-0">
                        {eligibleCollectionBulkAction(
                          records,
                          action.request,
                          action.evaluation,
                        ) && (
                          <Button type="button" size="sm" onClick={action.run}>
                            {action.label}
                          </Button>
                        )}
                        {action.skipped && action.skipped.length > 0 && (
                          <P className="text-xs text-muted-foreground">
                            {t("skipped", { names: list.format(action.skipped) })}
                          </P>
                        )}
                      </Div>
                    ))}
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => setSelected(new Set())}
                    >
                      {t("clearSelection")}
                    </Button>
                  </Div>
                )}
              </Div>
            )}
            <Div
              className="min-w-0 [&_tr:focus-within]:outline [&_tr:focus-within]:-outline-offset-2 [&_tr:focus-within]:outline-ring"
              onKeyDown={handleKeys}
            >
              <SenseTable
                locale={locale}
                pageSize={pageSize}
                columns={columns}
                query={query}
                result={{ ...result, rows: rows.map(({ table }) => table) }}
                onChange={updateQuery}
                onRowClick={({ key }) =>
                  setPeekKey((previous) => (previous === key ? undefined : key))
                }
                rowButtonId={rowId}
                rowsDisabled={loading}
                rowSelection={
                  selectionMode === "multiple"
                    ? (table) => {
                        const row = rowFor(table);
                        return (
                          row && {
                            label: t("selectRow", { name: row.title }),
                            checked: selected.has(collectionRecordKey(row.record)),
                            onChange: () => toggle(row),
                          }
                        );
                      }
                    : undefined
                }
                searchField={searchField}
                isLoading={loading}
                exportError={exportError}
                exportFilename={`${viewId}.csv`}
              />
            </Div>
          </Div>
        </Div>
        {peek && docked && (
          <Div className="min-w-0 space-y-3 rounded-lg border bg-card p-4">
            <Div className="flex flex-row items-start justify-between gap-2">
              <H2 className="min-w-0 text-base font-semibold [overflow-wrap:anywhere]">
                {peek.title}
              </H2>
              <Button type="button" size="sm" variant="ghost" onClick={() => setPeekKey(undefined)}>
                {t("close")}
              </Button>
            </Div>
            {peek.detail && (
              <P className="text-sm text-muted-foreground [overflow-wrap:anywhere]">
                {peek.detail}
              </P>
            )}
            {peekContents}
          </Div>
        )}
      </Div>
      <Sheet
        open={Boolean(peek) && !docked}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            setPeekKey(undefined);
          }
        }}
      >
        {peek && !docked && (
          <SheetContent
            side="bottom"
            className="max-h-[90dvh] space-y-4 overflow-y-auto rounded-t-xl"
          >
            <SheetTitle className="pe-8 [overflow-wrap:anywhere]">{peek.title}</SheetTitle>
            <SheetDescription className="text-start [overflow-wrap:anywhere]">
              {peek.detail ?? t("recordDetails")}
            </SheetDescription>
            {peekContents}
          </SheetContent>
        )}
      </Sheet>
    </WidgetShell>
  );
}
