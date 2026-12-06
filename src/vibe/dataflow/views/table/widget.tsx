"use client";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { toIntlLocale } from "next-vibe/core/i18n/core/language-utils";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { LoadingBlock } from "next-vibe/ui/components/loading-block";
import { Span } from "next-vibe/ui/components/span";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import { type JSX, type ReactNode, useId, useState } from "react";

import { scopedTranslation } from "./i18n";
import { SenseTableRows, SenseTableSelectionControl } from "./rows";
import {
  getSenseTablePage,
  getSenseTableVisibleColumns,
  normalizeSenseTableQuery,
  type SenseCell,
  type SenseTableQuery,
  type SenseTableResult,
  type SenseTableRow,
} from "./schema";
import { SenseTableOptions, SenseTableSearch } from "./toolbar";

export interface SenseTableColumn {
  id: string;
  label: string;
  sortable?: boolean;
  numeric?: boolean;
  nowrap?: boolean;
  defaultHidden?: boolean;
  format?: (cell: SenseCell) => string;
}

export interface SenseTableSelection {
  label: string;
  checked: boolean;
  onChange: () => void;
}

export interface SenseTableRowIdentity {
  title: string;
  detail?: string;
  summary?: ReactNode;
  open?: { label: string; id: (compact: boolean) => string; run: () => void };
  peek?: { label: string; id: (compact: boolean) => string; run: () => void };
}

interface SenseTableToolbarSlots {
  search?: ReactNode;
  options?: ReactNode;
  counts: ReactNode;
  selectPage?: ReactNode;
}

export interface SenseTableProps {
  locale: CountryLanguage;
  columns: readonly SenseTableColumn[];
  query: SenseTableQuery;
  result: SenseTableResult;
  onChange: (query: SenseTableQuery) => void;
  onRowClick?: (row: SenseTableRow) => void;
  rowButtonId?: (row: SenseTableRow, compact: boolean) => string;
  identityColumn?: string;
  rowIdentity?: (row: SenseTableRow) => SenseTableRowIdentity | undefined;
  rowSelection?: (row: SenseTableRow) => SenseTableSelection | undefined;
  pageSelection?: SenseTableSelection;
  rowsDisabled?: boolean;
  pageSize?: number;
  searchField?:
    | { label: string; placeholder?: string; maxLength?: number }
    | false;
  capabilities?: {
    sort?: boolean;
    columns?: boolean;
    export?: boolean;
    pagination?: boolean;
  };
  renderToolbar?: (slots: SenseTableToolbarSlots) => ReactNode;
  totalLabel?: string;
  emptyAction?: { label: string; onClick: () => void };
  isLoading?: boolean;
  exportError?: boolean;
  exportFilename?: string;
  /** The owner exposes export data only when it matches the authorized query. */
  exportScope?: string;
}

export function SenseTable({
  locale,
  columns,
  query,
  result,
  onChange,
  onRowClick,
  rowButtonId,
  identityColumn,
  rowIdentity,
  rowSelection,
  pageSelection,
  rowsDisabled,
  pageSize,
  searchField,
  capabilities,
  renderToolbar,
  totalLabel,
  emptyAction,
  isLoading = false,
  exportError = false,
  exportFilename = "sense-table.csv",
  exportScope,
}: SenseTableProps): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const { page: requestedPage, search } = normalizeSenseTableQuery(query);
  const { page, pageCount } = getSenseTablePage(
    result.total,
    requestedPage,
    pageSize,
  );
  const id = useId();
  const numberFormat = new Intl.NumberFormat(toIntlLocale(locale), {
    maximumSignificantDigits: 21,
  });
  const visible = getSenseTableVisibleColumns(
    columns,
    query.columns,
    identityColumn,
  );
  const changeQuery = (update: SenseTableQuery): void => {
    onChange({ ...query, export: undefined, ...update });
  };
  const hasOptions =
    capabilities?.export !== false ||
    (capabilities?.columns !== false && columns.length > 1) ||
    (capabilities?.sort !== false &&
      columns.some(({ sortable }) => sortable !== false));
  const searchControl = searchField !== false && (
    <SenseTableSearch
      field={searchField}
      search={search}
      onChange={changeQuery}
      t={t}
    />
  );
  const options = hasOptions && (
    <SenseTableOptions
      locale={locale}
      columns={columns}
      visibleColumns={visible}
      identityColumn={identityColumn}
      query={query}
      result={result}
      onChange={changeQuery}
      capabilities={capabilities}
      isLoading={isLoading}
      exportError={exportError}
      exportFilename={exportFilename}
      exportScope={exportScope}
      t={t}
    />
  );
  const total =
    totalLabel ?? t("filtered", { total: numberFormat.format(result.total) });
  const visibleCount = t("visible", {
    count: numberFormat.format(result.rows.length),
  });
  const pageLabel = t("page", {
    page: numberFormat.format(page),
    pages: numberFormat.format(pageCount),
  });
  const paginated = capabilities?.pagination !== false && pageCount > 1;
  const [lastStatus, setLastStatus] = useState("");
  const settledStatus = [total, visibleCount, paginated ? pageLabel : ""]
    .filter(Boolean)
    .join(". ");
  if (!isLoading && lastStatus !== settledStatus) {
    setLastStatus(settledStatus);
  }
  const counts = (
    <Div className="flex min-w-0 flex-row flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
      <Span>{total}</Span>
      {!renderToolbar && <Span>{visibleCount}</Span>}
    </Div>
  );
  const selectPage = pageSelection && result.rows.length > 0 && (
    <Div
      className={
        !rowIdentity || columns.length === 0
          ? undefined
          : visible.length > 4
            ? "@2xl:hidden"
            : "@lg:hidden"
      }
    >
      <SenseTableSelectionControl
        id={`${id}-select-page`}
        selection={pageSelection}
        disabled={rowsDisabled}
        busy={isLoading}
        showLabel
      />
    </Div>
  );

  return (
    <WidgetShell padding="none" scroll={false} className="min-w-0 gap-2">
      {renderToolbar ? (
        renderToolbar({ search: searchControl, options, counts, selectPage })
      ) : (
        <>
          <Div className="flex min-w-0 flex-col gap-2 @lg:flex-row @lg:flex-wrap @lg:items-end">
            {searchControl}
            {options}
          </Div>
          {counts}
          {selectPage}
        </>
      )}
      <Div
        className="sr-only"
        {...{ "aria-live": "polite", "aria-atomic": true }}
      >
        {lastStatus}
      </Div>
      {isLoading && result.rows.length === 0 ? (
        <LoadingBlock announce size="sm" message={t("loading")} />
      ) : (
        <SenseTableRows
          id={id}
          t={t}
          columns={visible}
          identityColumn={identityColumn ?? columns[0]?.id}
          rows={result.rows}
          numberFormat={numberFormat}
          rowIdentity={rowIdentity}
          onRowClick={onRowClick}
          rowButtonId={rowButtonId}
          rowSelection={rowSelection}
          rowsDisabled={rowsDisabled}
          pageSelection={pageSelection}
          sort={query.sort}
          isLoading={isLoading}
          emptyAction={emptyAction}
        />
      )}
      {paginated && (
        <Div className="flex flex-row flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-11 aria-disabled:opacity-50"
            {...{ "aria-disabled": page === 1 || isLoading }}
            onClick={() => {
              if (page > 1 && !isLoading) {
                changeQuery({ page: page - 1 });
              }
            }}
          >
            {t("previous")}
          </Button>
          <Span className="text-sm tabular-nums text-muted-foreground">
            {pageLabel}
          </Span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-11 aria-disabled:opacity-50"
            {...{ "aria-disabled": page === pageCount || isLoading }}
            onClick={() => {
              if (page < pageCount && !isLoading) {
                changeQuery({ page: page + 1 });
              }
            }}
          >
            {t("next")}
          </Button>
        </Div>
      )}
    </WidgetShell>
  );
}
