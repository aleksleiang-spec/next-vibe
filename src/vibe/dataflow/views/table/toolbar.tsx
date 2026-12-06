"use client";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { parseError } from "next-vibe/core/utils/parse-error";
import { createLogger } from "next-vibe/logger/create-logger";
import { Alert, AlertDescription } from "next-vibe/ui/components/alert";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { ChevronDown } from "next-vibe/ui/components/icons/ChevronDown";
import { X } from "next-vibe/ui/components/icons/X";
import { Input } from "next-vibe/ui/components/input";
import { Label } from "next-vibe/ui/components/label";
import { copyToClipboard } from "next-vibe/ui/lib/clipboard";
import { getElementById } from "next-vibe/ui/lib/dom";
import {
  downloadFile,
  supportsTextFileDownload,
} from "next-vibe/ui/lib/download";
import { useOptionalWidgetLogger } from "next-vibe/unified-ui/_shared/use-widget-context";
import { type JSX, useId, useState } from "react";

import type { scopedTranslation } from "./i18n";
import {
  getSenseTableVisibleColumns,
  SENSE_TABLE_SEARCH_MAX_LENGTH,
  type SenseTableQuery,
  type SenseTableResult,
} from "./schema";
import type { SenseTableColumn, SenseTableProps } from "./widget";

export type SenseTableT = ReturnType<typeof scopedTranslation.scopedT>["t"];

export function SenseTableSearch({
  field,
  search,
  onChange,
  t,
}: {
  field: Exclude<SenseTableProps["searchField"], false>;
  search: string;
  onChange: (update: SenseTableQuery) => void;
  t: SenseTableT;
}): JSX.Element {
  const id = useId();
  const label = field?.label ?? t("search");
  const maxLength = Math.min(
    field?.maxLength ?? SENSE_TABLE_SEARCH_MAX_LENGTH,
    SENSE_TABLE_SEARCH_MAX_LENGTH,
  );
  return (
    <Div className="relative min-w-0 flex-1">
      <Label htmlFor={id} className="sr-only">
        {label}
      </Label>
      <Input
        id={id}
        name={id}
        aria-label={label}
        placeholder={field?.placeholder ?? label}
        value={search}
        maxLength={maxLength}
        onChangeText={(text) =>
          onChange({ search: text.slice(0, maxLength), page: 1 })
        }
        className={search ? "min-h-11 pe-11" : "min-h-11"}
      />
      {search && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute end-0 top-0 size-11"
          aria-label={t("clearSearch")}
          onClick={() => {
            onChange({ search: "", page: 1 });
            getElementById(id)?.focus();
          }}
        >
          <X aria-hidden="true" />
        </Button>
      )}
    </Div>
  );
}

type ExportFeedback = "copiedCsv" | "exportError" | "exportLimit";

function SenseTableExport({
  locale,
  t,
  requested,
  requestScoped,
  result,
  isLoading,
  failed,
  filename,
  onRequestChange,
}: {
  locale: CountryLanguage;
  t: SenseTableT;
  requested: boolean;
  requestScoped: boolean;
  result: SenseTableResult;
  isLoading: boolean;
  failed: boolean;
  filename: string;
  onRequestChange: (requested: boolean) => void;
}): JSX.Element {
  const logger = useOptionalWidgetLogger();
  const [feedback, setFeedback] = useState<ExportFeedback>();
  const [resultAtRequest, setResultAtRequest] = useState<SenseTableResult>();
  const response =
    requested &&
    !isLoading &&
    !failed &&
    (requestScoped ? resultAtRequest !== undefined : result !== resultAtRequest)
      ? result
      : undefined;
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
    if (isLoading) {
      return;
    }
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
        className="min-h-11 max-w-full whitespace-normal text-start"
        onClick={exportCsv}
        {...{ "aria-disabled": isLoading }}
      >
        {csv !== undefined
          ? t(supportsTextFileDownload ? "downloadCsv" : "copyCsv")
          : t(
              pending
                ? "preparingCsv"
                : requestScoped
                  ? "exportMatchingCsv"
                  : "exportCsv",
            )}
      </Button>
      {message && (
        <Alert variant={message === "copiedCsv" ? "success" : "warning"}>
          <AlertDescription>{t(message)}</AlertDescription>
        </Alert>
      )}
    </Div>
  );
}

export function SenseTableOptions({
  locale,
  columns,
  visibleColumns,
  identityColumn,
  query,
  result,
  onChange,
  capabilities,
  isLoading,
  exportError,
  exportFilename,
  exportScope,
  t,
}: {
  locale: CountryLanguage;
  columns: readonly SenseTableColumn[];
  visibleColumns: readonly SenseTableColumn[];
  identityColumn?: string;
  query: SenseTableQuery;
  result: SenseTableResult;
  onChange: (update: SenseTableQuery) => void;
  capabilities: SenseTableProps["capabilities"];
  isLoading: boolean;
  exportError: boolean;
  exportFilename: string;
  exportScope?: string;
  t: SenseTableT;
}): JSX.Element {
  const id = useId();
  const [panel, setPanel] = useState<"sort" | "columns">();
  const directions: readonly ("asc" | "desc")[] = ["asc", "desc"];
  const sortable =
    capabilities?.sort === false
      ? []
      : columns.filter((column) => column.sortable !== false);
  const activeColumn = sortable.find(
    ({ id: columnId }) => columnId === query.sort?.column,
  );
  const directionLabel = (label: string, direction: "asc" | "desc"): string =>
    t(direction === "asc" ? "ascending" : "descending", { column: label });
  const changeSort = (sort: SenseTableQuery["sort"]): void => {
    setPanel(undefined);
    getElementById(`${id}-sort`)?.focus();
    onChange({ sort, page: 1 });
  };
  const visible = new Set(visibleColumns.map(({ id: columnId }) => columnId));
  const toggleColumn = (changedColumnId: string): void => {
    const next = columns
      .filter(
        ({ id: columnId }) =>
          visible.has(columnId) !== (columnId === changedColumnId),
      )
      .map(({ id: columnId }) => columnId);
    const defaults = getSenseTableVisibleColumns(
      columns,
      undefined,
      identityColumn,
    ).map(({ id: columnId }) => columnId);
    const matchesDefault =
      next.length === defaults.length &&
      next.every((columnId, index) => columnId === defaults[index]);
    onChange({ columns: matchesDefault ? undefined : next });
  };

  return (
    <Div className="flex min-w-0 flex-col gap-2">
      <Div className="flex min-w-0 flex-row flex-wrap items-center gap-2">
        {sortable.length > 0 && (
          <Button
            id={`${id}-sort`}
            type="button"
            variant="outline"
            className="min-h-11 max-w-full whitespace-normal text-start"
            aria-expanded={panel === "sort"}
            onClick={() => setPanel(panel === "sort" ? undefined : "sort")}
          >
            {activeColumn && query.sort
              ? directionLabel(activeColumn.label, query.sort.direction)
              : t("sort")}
            <ChevronDown className="size-4" aria-hidden="true" />
          </Button>
        )}
        {capabilities?.columns !== false && columns.length > 1 && (
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            aria-expanded={panel === "columns"}
            onClick={() =>
              setPanel(panel === "columns" ? undefined : "columns")
            }
          >
            {t("columns")}
          </Button>
        )}
        {capabilities?.export !== false && (
          <SenseTableExport
            key={JSON.stringify([
              exportScope,
              query.search,
              query.sort?.column,
              query.sort?.direction,
              query.columns,
            ])}
            locale={locale}
            t={t}
            requested={query.export === true}
            requestScoped={exportScope !== undefined}
            result={result}
            isLoading={isLoading}
            failed={exportError}
            filename={exportFilename}
            onRequestChange={(requested) =>
              onChange({ export: requested ? true : undefined })
            }
          />
        )}
      </Div>
      {panel === "sort" && (
        <Div className="flex flex-row flex-wrap gap-2 rounded-lg border p-2">
          <Button
            type="button"
            variant={!activeColumn ? "secondary" : "outline"}
            className="min-h-11"
            aria-pressed={!activeColumn}
            onClick={() => changeSort(undefined)}
          >
            {t("defaultSort")}
          </Button>
          {sortable.flatMap(({ id: column, label }) =>
            directions.map((direction) => {
              const selected =
                column === activeColumn?.id &&
                direction === query.sort?.direction;
              return (
                <Button
                  key={`${column}:${direction}`}
                  type="button"
                  variant={selected ? "secondary" : "outline"}
                  className="min-h-11 max-w-full whitespace-normal text-start"
                  aria-pressed={selected}
                  onClick={() => changeSort({ column, direction })}
                >
                  {directionLabel(label, direction)}
                </Button>
              );
            }),
          )}
        </Div>
      )}
      {panel === "columns" && (
        <Div className="flex flex-row flex-wrap gap-2 rounded-lg border p-2">
          {columns.map(({ id: columnId, label }) => {
            const shown = visible.has(columnId);
            return (
              <Button
                key={columnId}
                type="button"
                variant={shown ? "secondary" : "outline"}
                className="min-h-11 max-w-full whitespace-normal text-start"
                aria-pressed={shown}
                disabled={
                  columnId === identityColumn || (shown && visible.size === 1)
                }
                onClick={() => toggleColumn(columnId)}
              >
                {label}
              </Button>
            );
          })}
        </Div>
      )}
    </Div>
  );
}
