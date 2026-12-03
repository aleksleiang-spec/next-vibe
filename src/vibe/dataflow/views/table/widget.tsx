"use client";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { toIntlLocale } from "next-vibe/core/i18n/core/language-utils";
import { parseError } from "next-vibe/core/utils/parse-error";
import { createLogger } from "next-vibe/logger/create-logger";
import { Alert, AlertDescription } from "next-vibe/ui/components/alert";
import { Button } from "next-vibe/ui/components/button";
import { Checkbox } from "next-vibe/ui/components/checkbox";
import { DetailField, DetailGrid } from "next-vibe/ui/components/detail-grid";
import { Div } from "next-vibe/ui/components/div";
import { ChevronDown } from "next-vibe/ui/components/icons/ChevronDown";
import { Input } from "next-vibe/ui/components/input";
import { Label } from "next-vibe/ui/components/label";
import { RecordTable } from "next-vibe/ui/components/record-table";
import { Span } from "next-vibe/ui/components/span";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import { copyToClipboard } from "next-vibe/ui/lib/clipboard";
import { downloadFile, supportsTextFileDownload } from "next-vibe/ui/lib/download";
import { useOptionalWidgetLogger } from "next-vibe/unified-ui/_shared/use-widget-context";
import { type JSX, useId, useState } from "react";

import { scopedTranslation } from "./i18n";
import {
  getSenseTablePage,
  normalizeSenseTableQuery,
  SENSE_TABLE_SEARCH_MAX_LENGTH,
  type SenseCell,
  type SenseTableQuery,
  type SenseTableResult,
  type SenseTableRow,
} from "./schema";

export interface SenseTableColumn {
  id: string;
  label: string;
  sortable?: boolean;
  format?: (cell: SenseCell) => string;
}

interface SenseTableSelection {
  label: string;
  checked: boolean;
  onChange: () => void;
}

export interface SenseTableProps {
  locale: CountryLanguage;
  columns: readonly SenseTableColumn[];
  query: SenseTableQuery;
  result: SenseTableResult;
  onChange: (query: SenseTableQuery) => void;
  onRowClick?: (row: SenseTableRow) => void;
  rowButtonId?: (row: SenseTableRow, compact: boolean) => string;
  rowSelection?: (row: SenseTableRow) => SenseTableSelection | undefined;
  rowsDisabled?: boolean;
  pageSize?: number;
  searchField?: { label: string; placeholder?: string; maxLength?: number } | false;
  isLoading?: boolean;
  exportError?: boolean;
  exportFilename?: string;
}

type SenseTableT = ReturnType<typeof scopedTranslation.scopedT>["t"];

function SenseTableRowSelection({
  id,
  selection,
  disabled,
}: {
  id: string;
  selection: SenseTableSelection;
  disabled?: boolean;
}): JSX.Element {
  return (
    <>
      <Checkbox
        id={id}
        disabled={disabled}
        checked={selection.checked}
        onCheckedChange={selection.onChange}
      />
      <Label htmlFor={id} className="sr-only">
        {selection.label}
      </Label>
    </>
  );
}

type ExportFeedback = "copiedCsv" | "exportError" | "exportLimit";

function SenseTableExport({
  locale,
  t,
  requested,
  result,
  isLoading,
  failed,
  filename,
  onRequestChange,
}: {
  locale: CountryLanguage;
  t: SenseTableT;
  requested: boolean;
  result: SenseTableResult;
  isLoading: boolean;
  failed: boolean;
  filename: string;
  onRequestChange: (requested: boolean) => void;
}): JSX.Element {
  const logger = useOptionalWidgetLogger();
  const [feedback, setFeedback] = useState<ExportFeedback>();
  const [resultAtRequest, setResultAtRequest] = useState<SenseTableResult>();
  const response = requested && result !== resultAtRequest ? result : undefined;
  const csv = response?.csv;
  const requestFeedback = requested
    ? failed
      ? "exportError"
      : response?.exportState === "limit"
        ? "exportLimit"
        : undefined
    : undefined;
  const message = feedback ?? requestFeedback;

  const exportCsv = async (): Promise<void> => {
    setFeedback(undefined);
    if (csv === undefined) {
      setResultAtRequest(result);
      onRequestChange(true);
      return;
    }

    onRequestChange(false);
    const exportLogger = logger ?? createLogger(false, locale);
    try {
      if (supportsTextFileDownload) {
        downloadFile(filename, csv, "text/csv;charset=utf-8");
      } else {
        const copied = await copyToClipboard(csv, exportLogger);
        setFeedback(copied ? "copiedCsv" : "exportError");
      }
    } catch (error) {
      exportLogger.error("Could not save Sense table CSV", parseError(error));
      setFeedback("exportError");
    }
  };

  const pending = requested && csv === undefined && isLoading;
  return (
    <Div className="min-w-0 flex-row flex-wrap items-center gap-2">
      <Button
        type="button"
        variant="outline"
        className="min-h-11"
        onClick={exportCsv}
        disabled={pending}
      >
        {csv !== undefined
          ? t(supportsTextFileDownload ? "downloadCsv" : "copyCsv")
          : t(pending ? "preparingCsv" : "exportCsv")}
      </Button>
      {message && (
        <Alert variant={message === "copiedCsv" ? "success" : "warning"}>
          <AlertDescription>{t(message)}</AlertDescription>
        </Alert>
      )}
    </Div>
  );
}

interface SortOption {
  value: string;
  label: string;
  sort?: SenseTableQuery["sort"];
}

export function SenseTable({
  locale,
  columns,
  query,
  result,
  onChange,
  onRowClick,
  rowButtonId,
  rowSelection,
  rowsDisabled,
  pageSize,
  searchField,
  isLoading = false,
  exportError = false,
  exportFilename = "sense-table.csv",
}: SenseTableProps): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const {
    page: requestedPage,
    search,
    sort,
    export: exportRequested,
  } = normalizeSenseTableQuery(query);
  const { page, pageCount } = getSenseTablePage(result.total, requestedPage, pageSize);
  const [panel, setPanel] = useState<"sort" | "columns">();
  const id = useId();
  const numberFormat = new Intl.NumberFormat(toIntlLocale(locale), {
    maximumSignificantDigits: 21,
  });
  const selectedColumns = columns.filter(
    ({ id: columnId }) => query.columns?.includes(columnId) ?? true,
  );
  const visibleColumns = selectedColumns.length > 0 ? selectedColumns : columns;
  const visibility = new Set(visibleColumns.map(({ id: columnId }) => columnId));
  const sortOptions: SortOption[] = [
    { value: "default", label: t("defaultSort") },
    ...columns
      .filter((column) => column.sortable !== false)
      .flatMap<SortOption>(({ id: column, label }) => [
        {
          value: `asc:${column}`,
          label: t("ascending", { column: label }),
          sort: { column, direction: "asc" },
        },
        {
          value: `desc:${column}`,
          label: t("descending", { column: label }),
          sort: { column, direction: "desc" },
        },
      ]),
  ];
  const selectedSort = sortOptions.find(
    (option) => option.sort?.column === sort?.column && option.sort?.direction === sort?.direction,
  );

  const changeQuery = (update: SenseTableQuery): void => {
    onChange({ ...query, export: undefined, ...update });
  };

  const toggleColumn = (columnId: string): void => {
    const next = columns
      .filter(({ id: candidate }) => visibility.has(candidate) !== (candidate === columnId))
      .map(({ id: candidate }) => candidate);
    changeQuery({ columns: next.length === columns.length ? undefined : next });
  };

  const formatCell = (row: SenseTableRow, column: SenseTableColumn): string => {
    const cell = Object.hasOwn(row.cells, column.id) ? (row.cells[column.id] ?? null) : null;
    if (column.format) {
      return column.format(cell);
    }
    if (cell === null) {
      return t("missing");
    }
    if (typeof cell === "boolean") {
      return t(cell ? "yes" : "no");
    }
    return typeof cell === "number" ? numberFormat.format(cell) : cell;
  };

  const displayRows = result.rows.map((row) => ({
    row,
    selection: rowSelection?.(row),
    values: visibleColumns.map((column) => ({
      column,
      text: formatCell(row, column),
    })),
  }));
  const searchLabel = (searchField && searchField.label) || t("search");
  const searchMaxLength = (searchField && searchField.maxLength) || SENSE_TABLE_SEARCH_MAX_LENGTH;

  return (
    <WidgetShell padding="none" scroll={false} className="min-w-0 gap-3">
      <Div className="flex min-w-0 flex-col gap-2 @lg:flex-row @lg:flex-wrap @lg:items-end">
        {searchField !== false && (
          <Div className="min-w-0 flex-1 gap-1">
            <Label htmlFor={`${id}-search`}>{searchLabel}</Label>
            <Input
              id={`${id}-search`}
              name={`${id}-search`}
              aria-label={searchLabel}
              placeholder={searchField?.placeholder}
              value={search}
              maxLength={searchMaxLength}
              onChangeText={(text) =>
                changeQuery({
                  search: text.slice(0, searchMaxLength),
                  page: 1,
                })
              }
              className="min-h-11"
            />
          </Div>
        )}
        <Div className="min-w-0 gap-1">
          <Label htmlFor={`${id}-sort`}>{t("sort")}</Label>
          <Button
            id={`${id}-sort`}
            type="button"
            variant="outline"
            className="min-h-11"
            aria-expanded={panel === "sort"}
            onClick={() => setPanel(panel === "sort" ? undefined : "sort")}
          >
            {selectedSort?.label ?? t("defaultSort")}
            <ChevronDown className="size-4" aria-hidden="true" />
          </Button>
        </Div>
        <Button
          type="button"
          variant="outline"
          className="min-h-11 self-start @lg:self-auto"
          aria-expanded={panel === "columns"}
          onClick={() => setPanel(panel === "columns" ? undefined : "columns")}
        >
          {t("columns")}
        </Button>
        <SenseTableExport
          locale={locale}
          t={t}
          requested={exportRequested}
          result={result}
          isLoading={isLoading}
          failed={exportError}
          filename={exportFilename}
          onRequestChange={(requested) => changeQuery({ export: requested ? true : undefined })}
        />
      </Div>
      {panel === "sort" && (
        <Div className="flex flex-row flex-wrap gap-2 rounded-lg border p-2">
          {sortOptions.map((option) => {
            const selected = option.value === (selectedSort?.value ?? "default");
            return (
              <Button
                key={option.value}
                type="button"
                variant={selected ? "secondary" : "outline"}
                className="min-h-11"
                aria-pressed={selected}
                onClick={() => {
                  setPanel(undefined);
                  changeQuery({ sort: option.sort, page: 1 });
                }}
              >
                {selected ? "✓" : "○"} {option.label}
              </Button>
            );
          })}
        </Div>
      )}
      {panel === "columns" && (
        <Div className="flex flex-row flex-wrap gap-2 rounded-lg border p-2">
          {columns.map(({ id: columnId, label }) => {
            const visible = visibility.has(columnId);
            return (
              <Button
                key={columnId}
                type="button"
                variant={visible ? "secondary" : "outline"}
                className="min-h-11"
                aria-pressed={visible}
                disabled={visible && visibility.size === 1}
                onClick={() => toggleColumn(columnId)}
              >
                {visible ? "✓" : "○"} {label}
              </Button>
            );
          })}
        </Div>
      )}
      <Div className="flex flex-row flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
        <Span>{t("filtered", { total: numberFormat.format(result.total) })}</Span>
        <Span>{t("visible", { count: numberFormat.format(result.rows.length) })}</Span>
      </Div>
      <RecordTable
        label={t("table")}
        columns={visibleColumns}
        rows={displayRows.map(({ row, values, selection }) => ({
          id: row.key,
          cells: Object.fromEntries(
            values.map(({ column, text }, index) => [
              column.id,
              index === 0 && onRowClick ? (
                <Div key={column.id} className="flex min-w-0 flex-row items-center gap-2">
                  {selection && (
                    <SenseTableRowSelection
                      id={`${id}-table-select-${row.key}`}
                      selection={selection}
                      disabled={rowsDisabled}
                    />
                  )}
                  <Button
                    id={rowButtonId?.(row, false)}
                    type="button"
                    variant="link"
                    disabled={rowsDisabled}
                    className="h-auto min-h-11 max-w-full whitespace-normal px-0 text-start [overflow-wrap:anywhere]"
                    aria-label={text ? t("openNamed", { value: text }) : t("open")}
                    onClick={() => onRowClick(row)}
                  >
                    {text || t("open")}
                  </Button>
                </Div>
              ) : (
                text
              ),
            ]),
          ),
        }))}
        empty={{ title: t("empty") }}
        compact={
          <Div className="flex flex-col gap-2">
            {displayRows.map(({ row, values, selection }) => (
              <Div
                key={row.key}
                className="flex min-w-0 flex-col gap-2 rounded-lg border bg-card p-3"
              >
                <DetailGrid columns={2}>
                  {values.map(({ column, text }) => (
                    <DetailField key={column.id} label={column.label} value={text} />
                  ))}
                </DetailGrid>
                {onRowClick && (
                  <Div className="flex flex-row items-center gap-2">
                    {selection && (
                      <SenseTableRowSelection
                        id={`${id}-card-select-${row.key}`}
                        selection={selection}
                        disabled={rowsDisabled}
                      />
                    )}
                    <Button
                      id={rowButtonId?.(row, true)}
                      type="button"
                      variant="outline"
                      disabled={rowsDisabled}
                      className="min-h-11 self-start"
                      onClick={() => onRowClick(row)}
                    >
                      {t("open")}
                    </Button>
                  </Div>
                )}
              </Div>
            ))}
          </Div>
        }
      />
      {pageCount > 1 && (
        <Div className="flex flex-row flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            disabled={page === 1}
            onClick={() => changeQuery({ page: page - 1 })}
          >
            {t("previous")}
          </Button>
          <Span className="text-sm tabular-nums text-muted-foreground">
            {t("page", {
              page: numberFormat.format(page),
              pages: numberFormat.format(pageCount),
            })}
          </Span>
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            disabled={page === pageCount}
            onClick={() => changeQuery({ page: page + 1 })}
          >
            {t("next")}
          </Button>
        </Div>
      )}
    </WidgetShell>
  );
}
