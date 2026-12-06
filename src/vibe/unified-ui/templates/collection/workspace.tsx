"use client";

import {
  type UiActionEvaluation,
  type UiActionRequest,
} from "next-vibe/core/definition/ui-action-result";
import { type CountryLanguage } from "next-vibe/core/i18n/core/config";
import { toIntlLocale } from "next-vibe/core/i18n/core/language-utils";
import { useSenseView } from "next-vibe/dataflow/views/saved/use-sense-view";
import {
  type SenseTableQuery,
  type SenseTableResult,
  type SenseTableRow,
} from "next-vibe/dataflow/views/table/schema";
import {
  SenseTable,
  type SenseTableColumn,
  type SenseTableProps,
} from "next-vibe/dataflow/views/table/widget";
import { Button } from "next-vibe/ui/components/button";
import { DetailField, DetailGrid } from "next-vibe/ui/components/detail-grid";
import { Div, type DivKeyboardEvent } from "next-vibe/ui/components/div";
import { Filter } from "next-vibe/ui/components/icons/Filter";
import { Nav } from "next-vibe/ui/components/nav";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "next-vibe/ui/components/sheet";
import { Span } from "next-vibe/ui/components/span";
import { H2, P } from "next-vibe/ui/components/typography";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import { useWindowSize } from "next-vibe/ui/hooks/use-window-size";
import { getElementById } from "next-vibe/ui/lib/dom";
import { useWidgetUser } from "next-vibe/unified-ui/_shared/use-widget-context";
import {
  type JSX,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { scopedTranslation } from "./i18n";
import {
  type CollectionAmount,
  collectionAmounts,
  type CollectionRecord,
  collectionRecordKey,
  collectionSelectionScope,
  eligibleCollectionBulkAction,
  toggleCollectionSelection,
} from "./model";

export interface CollectionRow {
  record: CollectionRecord;
  title: string;
  detail?: string;
  compactSummary?: ReactNode;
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
  applyWithQuery?: (query: SenseTableQuery) => void;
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
  identityColumn?: string;
  capabilities?: SenseTableProps["capabilities"];
  result: Omit<SenseTableResult, "rows">;
  pageSize: number;
  query: SenseTableQuery;
  onQueryChange: (query: SenseTableQuery) => void;
  searchField?:
    | { label: string; placeholder?: string; maxLength?: number }
    | false;
  filters?: ReactNode;
  toolbarLeading?: ReactNode;
  buttons?: ReactNode;
  loading?: boolean;
  exportError?: boolean;
  selectionMode?: "multiple" | "picker";
  bulkActions?: (
    records: readonly CollectionRecord[],
  ) => readonly CollectionBulkAction[];
}

export function formatCollectionAmount(
  { amount, currency }: CollectionAmount,
  locale: CountryLanguage,
): string {
  const [whole = "0", rawFraction = ""] = amount.split(".");
  const fraction =
    rawFraction.length > 2
      ? rawFraction.replace(/0+$/u, "").padEnd(2, "0")
      : rawFraction;
  const number = whole === "-0" ? -0 : BigInt(whole);
  const precision = fraction ? 1 : 0;
  const intlLocale = toIntlLocale(locale);
  const digits = new Intl.NumberFormat(intlLocale, { useGrouping: false });
  const localizedFraction = Array.from(fraction, (digit) =>
    digits.format(Number(digit)),
  ).join("");
  const formatter = new Intl.NumberFormat(intlLocale, {
    style: "currency",
    currency,
    currencyDisplay: "code",
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  });
  return formatter
    .formatToParts(number)
    .map((part) => (part.type === "fraction" ? localizedFraction : part.value))
    .join("");
}

export function CollectionWorkspace({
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
  identityColumn = columns[0]?.id,
  capabilities,
  result,
  pageSize,
  query,
  onQueryChange,
  searchField,
  filters,
  toolbarLeading,
  buttons,
  loading,
  exportError,
  selectionMode,
  bulkActions,
}: CollectionWorkspaceProps): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const preference = useSenseView(viewId, { companyId, instanceId });
  const user = useWidgetUser();
  const activeView = views.find(({ active }) => active);
  const dataset = JSON.stringify([
    viewId,
    scopeKey,
    companyId,
    instanceId,
    activeView?.id,
  ]);
  const selectionScope = collectionSelectionScope(dataset, query);
  const [activeScope, setActiveScope] = useState(selectionScope);
  const [selected, setSelected] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const [peekKey, setPeekKey] = useState<string>();
  const [optionsOpen, setOptionsOpen] = useState(false);
  const panelId = useId();
  const anchor = useRef<{ key: string; index: number }>(undefined);
  const id = useId();
  const { width } = useWindowSize();
  const recordsByKey = new Map(
    rows.map((row) => [collectionRecordKey(row.record), row]),
  );
  const rowKeys = [...recordsByKey.keys()];
  const visibleSelected =
    selectionMode === "multiple" && selectionScope === activeScope
      ? rowKeys.filter((key) => selected.has(key))
      : [];
  if (activeScope !== selectionScope) {
    setActiveScope(selectionScope);
    setSelected(new Set());
    setPeekKey(undefined);
  } else if (!loading && visibleSelected.length !== selected.size) {
    setSelected(new Set(visibleSelected));
  }
  const peek =
    activeScope === selectionScope && peekKey
      ? recordsByKey.get(peekKey)
      : undefined;
  if (!loading && peekKey && !peek) {
    setPeekKey(undefined);
  }
  const docked = width >= 1024;
  useEffect(() => {
    if (docked && peekKey) {
      getElementById(`${id}-peek-close`)?.focus();
    }
  }, [docked, id, peekKey]);
  const visibleRecords = visibleSelected.flatMap((key) => {
    const row = recordsByKey.get(key);
    return row ? [row] : [];
  });
  const records = visibleRecords.map(({ record }) => record);
  const selectedTotals = collectionAmounts(
    visibleRecords.flatMap(({ amount }) => (amount ? [amount] : [])),
  );
  const actions =
    loading || !records.length ? [] : (bulkActions?.(records) ?? []);
  const allSelected =
    rowKeys.length > 0 && visibleSelected.length === rowKeys.length;
  const number = new Intl.NumberFormat(toIntlLocale(locale));
  const list = new Intl.ListFormat(toIntlLocale(locale));
  const money = (values: readonly CollectionAmount[]): string =>
    list.format(values.map((amount) => formatCollectionAmount(amount, locale)));
  const rowId = (
    key: string,
    compact: boolean,
    action: "open" | "peek",
  ): string =>
    `${id}-${compact ? "card" : "row"}-${action}-${encodeURIComponent(key)}`;
  const focusRow = (
    key: string,
    compact: boolean,
    action: "open" | "peek",
  ): boolean => {
    const target = getElementById(rowId(key, compact, action));
    if (!target?.getClientRects().length || target.matches(":disabled")) {
      return false;
    }
    target.focus();
    return true;
  };
  const restorePeekFocus = (): void => {
    const previous = anchor.current;
    anchor.current = undefined;
    if (previous) {
      const nearest = rowKeys[Math.min(previous.index, rowKeys.length - 1)];
      for (const key of new Set([previous.key, nearest])) {
        if (
          key &&
          (focusRow(key, true, "peek") ||
            focusRow(key, false, "peek") ||
            focusRow(key, true, "open") ||
            focusRow(key, false, "open"))
        ) {
          return;
        }
      }
    }
    const fallback =
      getElementById(`${id}-options`) ?? getElementById(`${id}-results`);
    fallback?.focus();
  };
  const revealPeek = (key: string): void => {
    if (peekKey === key) {
      setPeekKey(undefined);
      restorePeekFocus();
      return;
    }
    anchor.current = { key, index: rowKeys.indexOf(key) };
    setPeekKey(key);
  };
  const closeDockedPeek = (): void => {
    setPeekKey(undefined);
    restorePeekFocus();
  };
  const handleKeys = (event: DivKeyboardEvent): void => {
    if (
      loading ||
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    ) {
      return;
    }
    const step = event.key.toLowerCase();
    if (step !== "j" && step !== "k") {
      return;
    }
    const target = event.target.closest?.("button");
    if (
      !target ||
      target.closest('[role="dialog"]') !==
        event.currentTarget.closest?.('[role="dialog"]') ||
      target.closest(
        '[contenteditable="true"], [role="combobox"], [role="listbox"], [role="menu"], [role="grid"]',
      )
    ) {
      return;
    }
    const compact = target.id.startsWith(`${id}-card-`);
    const at = rowKeys.findIndex(
      (key) =>
        rowId(key, compact, "open") === target.id ||
        rowId(key, compact, "peek") === target.id,
    );
    const next = at >= 0 ? rowKeys[at + (step === "j" ? 1 : -1)] : undefined;
    const action = target.id.startsWith(
      `${id}-${compact ? "card" : "row"}-peek-`,
    )
      ? "peek"
      : "open";
    if (
      next &&
      (focusRow(next, compact, action) ||
        focusRow(next, compact, action === "peek" ? "open" : "peek"))
    ) {
      event.preventDefault();
    }
  };
  const updateQuery = (next: SenseTableQuery): void => {
    if (collectionSelectionScope(dataset, next) !== selectionScope) {
      setSelected(new Set());
      setPeekKey(undefined);
    }
    onQueryChange(next);
  };
  const applyPersonal = (): void => {
    const personal = preference.saved;
    if (!personal) {
      return;
    }
    const savedSort = personal.table?.sort;
    const next = {
      ...query,
      sort:
        capabilities?.sort === false
          ? query.sort
          : columns.some(
                ({ id: columnId, sortable }) =>
                  columnId === savedSort?.column && sortable !== false,
              )
            ? savedSort
            : undefined,
      columns:
        capabilities?.columns === false
          ? query.columns
          : personal.table?.columns?.filter((columnId) =>
              columns.some((column) => column.id === columnId),
            ),
      page: 1,
      export: undefined,
    };
    const view = views.find(
      ({ id: candidate }) => candidate === personal.layout,
    );
    if (view?.applyWithQuery && !view.active) {
      view.applyWithQuery(next);
      return;
    }
    if (view && !view.active) {
      view.apply();
    }
    updateQuery(next);
  };
  const peekContents = peek && (
    <Div className="flex min-w-0 flex-col gap-3">
      <DetailGrid columns={1}>
        {peek.facts.map(({ label, value }) => (
          <DetailField key={label} label={label} value={value} />
        ))}
      </DetailGrid>
      {!loading && (
        <Div className="flex flex-row flex-wrap gap-2">
          {(selectionMode === "picker" ? peek.pick : peek.open) && (
            <Button
              type="button"
              className="min-h-11"
              onClick={selectionMode === "picker" ? peek.pick : peek.open}
            >
              {t(selectionMode === "picker" ? "pick" : "openRecord")}
            </Button>
          )}
          {peek.actions}
        </Div>
      )}
    </Div>
  );
  const canSaveView =
    selectionMode !== "picker" &&
    !user.isPublic &&
    (views.length > 0 ||
      (capabilities?.sort !== false &&
        columns.some(({ sortable }) => sortable !== false)) ||
      (capabilities?.columns !== false && columns.length > 1));
  const saveView = (): void => {
    preference.save({
      layout: activeView?.id,
      table: {
        sort: capabilities?.sort === false ? undefined : query.sort,
        columns: capabilities?.columns === false ? undefined : query.columns,
      },
    });
  };

  return (
    <WidgetShell layout="page" className="min-w-0" scroll={false}>
      <Div className="flex min-w-0 flex-col gap-2">
        <WidgetHeader
          size="page"
          title={question}
          actions={buttons}
          border={false}
        />
        {scope.some(Boolean) && (
          <P className="text-xs text-muted-foreground">
            {scope.filter(Boolean).join(" · ")}
          </P>
        )}
        {totals && totals.values.length > 0 && (
          <P className="text-sm font-medium tabular-nums">
            {[totals.label, money(collectionAmounts(totals.values))].join(
              " · ",
            )}
          </P>
        )}
        <Div
          className={
            peek && docked
              ? "grid min-w-0 items-start grid-cols-[minmax(0,1fr)_minmax(13rem,26%)] gap-5"
              : "min-w-0"
          }
        >
          <Div
            id={`${id}-results`}
            tabIndex={-1}
            className="min-w-0 [&_tr:focus-within]:outline [&_tr:focus-within]:-outline-offset-2 [&_tr:focus-within]:outline-ring"
            onKeyDown={handleKeys}
          >
            <SenseTable
              locale={locale}
              pageSize={pageSize}
              columns={columns}
              identityColumn={identityColumn}
              capabilities={capabilities}
              query={query}
              result={{
                ...result,
                rows: [...recordsByKey].map(([key, { table }]) => ({
                  ...table,
                  key,
                })),
              }}
              onChange={updateQuery}
              totalLabel={summary}
              renderToolbar={({ search, options, counts, selectPage }) => (
                <Div className="flex min-w-0 flex-col gap-2 border-b pb-2">
                  {toolbarLeading && (
                    <Div className="flex min-w-0 flex-wrap items-center gap-2">
                      {toolbarLeading}
                    </Div>
                  )}
                  {(views.length > 0 || preference.saved) && (
                    <Nav
                      aria-label={t("views")}
                      className="flex min-w-0 flex-row gap-1 overflow-x-auto"
                    >
                      {views.map((view) => (
                        <Button
                          key={view.id}
                          type="button"
                          size="sm"
                          variant={view.active ? "secondary" : "ghost"}
                          aria-pressed={view.active}
                          onClick={view.apply}
                          className="min-h-11 shrink-0 whitespace-nowrap"
                        >
                          {view.label}
                          {view.count !== undefined &&
                            (!view.active || view.count !== result.total) && (
                              <Span className="text-muted-foreground tabular-nums">
                                {number.format(view.count)}
                              </Span>
                            )}
                        </Button>
                      ))}
                      {preference.saved && (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          className="min-h-11 shrink-0"
                          onClick={applyPersonal}
                        >
                          {t("personalView")}
                        </Button>
                      )}
                    </Nav>
                  )}
                  <Div className="flex min-w-0 flex-row flex-wrap items-center gap-2 empty:hidden max-[359px]:flex-col max-[359px]:items-stretch">
                    {search}
                    {(filters || options || canSaveView) && (
                      <Button
                        id={`${id}-options`}
                        type="button"
                        variant="outline"
                        size="sm"
                        className="min-h-11 max-w-full shrink-0 whitespace-normal text-start max-[359px]:self-start"
                        aria-expanded={optionsOpen}
                        {...{ "aria-controls": panelId }}
                        onClick={() => setOptionsOpen(!optionsOpen)}
                      >
                        <Filter className="size-4" aria-hidden="true" />
                        {t("options")}
                      </Button>
                    )}
                  </Div>
                  {/* Keep legacy filter fields in the current form while the panel is closed. */}
                  <Div
                    id={panelId}
                    className={
                      optionsOpen
                        ? "flex min-w-0 flex-col gap-3 rounded-lg border p-3"
                        : "hidden"
                    }
                  >
                    {filters}
                    {options}
                    {canSaveView && (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="min-h-11 self-start"
                        disabled={!preference.loaded}
                        onClick={saveView}
                      >
                        {t("saveView")}
                      </Button>
                    )}
                    {rowKeys.length > 1 && (
                      <P className="text-xs text-muted-foreground">
                        {t("rowKeys")}
                      </P>
                    )}
                  </Div>
                  <Div className="flex min-w-0 flex-row flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    {counts}
                    {selectPage}
                  </Div>
                  <Div
                    {...{ "aria-live": "polite", "aria-atomic": true }}
                    className={
                      records.length && !loading ? "text-sm" : "sr-only"
                    }
                  >
                    {records.length > 0 &&
                      !loading &&
                      t("selected", { count: number.format(records.length) })}
                  </Div>
                  {records.length > 0 && !loading && (
                    <Div className="flex min-w-0 flex-row flex-wrap items-center gap-2">
                      {selectedTotals.length > 0 && (
                        <Span className="text-sm tabular-nums">
                          {money(selectedTotals)}
                        </Span>
                      )}
                      {actions.map((action) => (
                        <Div key={action.label} className="min-w-0">
                          {eligibleCollectionBulkAction(
                            records,
                            action.request,
                            action.evaluation,
                          ) && (
                            <Button
                              type="button"
                              size="sm"
                              className="min-h-11"
                              onClick={action.run}
                            >
                              {action.label}
                            </Button>
                          )}
                          {action.skipped && action.skipped.length > 0 && (
                            <P className="text-xs text-muted-foreground">
                              {t("skipped", {
                                names: list.format(action.skipped),
                              })}
                            </P>
                          )}
                        </Div>
                      ))}
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="min-h-11"
                        onClick={() => setSelected(new Set())}
                      >
                        {t("clearSelection")}
                      </Button>
                    </Div>
                  )}
                </Div>
              )}
              rowIdentity={({ key }) => {
                const row = recordsByKey.get(key);
                if (!row) {
                  return undefined;
                }
                const open = selectionMode === "picker" ? row.pick : row.open;
                return {
                  title: row.title,
                  detail: row.detail,
                  summary: row.compactSummary,
                  open: open && {
                    id: (compact) => rowId(key, compact, "open"),
                    label: t(
                      selectionMode === "picker" ? "pickNamed" : "openNamed",
                      { name: row.title },
                    ),
                    run: open,
                  },
                  peek:
                    row.facts.length || row.detail || row.actions
                      ? {
                          label: t("peekNamed", { name: row.title }),
                          id: (compact) => rowId(key, compact, "peek"),
                          run: () => revealPeek(key),
                        }
                      : undefined,
                };
              }}
              rowSelection={
                selectionMode === "multiple"
                  ? ({ key }) => {
                      const row = recordsByKey.get(key);
                      return (
                        row && {
                          label: t("selectRow", { name: row.title }),
                          checked: visibleSelected.includes(key),
                          onChange: () =>
                            setSelected((previous) =>
                              toggleCollectionSelection(previous, row.record),
                            ),
                        }
                      );
                    }
                  : undefined
              }
              pageSelection={
                selectionMode === "multiple"
                  ? {
                      label: t("selectPage"),
                      checked: allSelected,
                      onChange: () =>
                        setSelected(new Set(allSelected ? [] : rowKeys)),
                    }
                  : undefined
              }
              searchField={searchField}
              emptyAction={
                filters
                  ? {
                      label: t("editFilters"),
                      onClick: () => {
                        setOptionsOpen(true);
                        getElementById(`${id}-options`)?.focus();
                      },
                    }
                  : undefined
              }
              isLoading={loading}
              exportError={exportError}
              exportFilename={`${viewId}.csv`}
              exportScope={dataset}
            />
          </Div>
          {peek && docked && (
            <Div
              className="min-w-0 space-y-3 rounded-lg border bg-card p-4"
              onKeyDown={(event) => {
                if (
                  event.key === "Escape" &&
                  !event.defaultPrevented &&
                  event.target.closest?.('[role="dialog"]') ===
                    event.currentTarget.closest?.('[role="dialog"]')
                ) {
                  closeDockedPeek();
                }
              }}
            >
              <Div className="flex flex-row items-start justify-between gap-2">
                <H2 className="min-w-0 text-base font-semibold [overflow-wrap:anywhere]">
                  {peek.title}
                </H2>
                <Button
                  id={`${id}-peek-close`}
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="min-h-11"
                  onClick={closeDockedPeek}
                >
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
      </Div>
      <Sheet
        open={Boolean(peek) && !docked}
        onOpenChange={(open) => {
          if (!open) {
            setPeekKey(undefined);
          }
        }}
      >
        {peek && !docked && (
          <SheetContent
            side="bottom"
            className="max-h-[90dvh] space-y-4 overflow-y-auto rounded-t-xl [&>button:first-child]:size-11"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              const dockedClose = getElementById(`${id}-peek-close`);
              if (dockedClose) {
                dockedClose.focus();
              } else {
                restorePeekFocus();
              }
            }}
          >
            <SheetTitle className="pe-8 [overflow-wrap:anywhere]">
              {peek.title}
            </SheetTitle>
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
