import { z } from "zod";

import {
  matchesUiActionEvaluation,
  type UiActionEvaluation,
  type UiActionRequest,
} from "../../../core/definition/ui-action-result";
import {
  uiCurrencySchema,
  type uiRecordRefSchema,
} from "../../../core/definition/ui-binding";
import type { WidgetData } from "../../../core/utils/json";
import { senseTableCsv } from "../../../dataflow/views/table/csv";
import {
  normalizeSenseTableQuery,
  type SenseTableQuery,
  senseTableQuerySchema,
  type SenseTableRow,
} from "../../../dataflow/views/table/schema";

export const collectionQuerySchema = senseTableQuerySchema
  .pick({ sort: true, columns: true, export: true })
  .optional();

export const collectionExportSchema = z
  .object({
    requestKey: z.string(),
    csv: z.string().optional(),
    exportState: z.literal("limit").optional(),
  })
  .optional();

export const collectionAmountSchema = z.object({
  currency: uiCurrencySchema,
  amount: z.string().regex(/^-?\d+(?:\.\d+)?$/u),
});

export type CollectionAmount = z.infer<typeof collectionAmountSchema>;
export type CollectionRecord = z.infer<typeof uiRecordRefSchema>;
export type CollectionQuery = NonNullable<
  z.infer<typeof collectionQuerySchema>
>;
type CollectionExport = z.infer<typeof collectionExportSchema>;
export const COLLECTION_EXPORT_LIMIT = 5000;

export function collectionScopeKey(
  filters: Record<string, WidgetData>,
  excluded: readonly string[],
): string {
  return JSON.stringify(
    Object.fromEntries(
      Object.entries(filters)
        .filter(([key]) => !excluded.includes(key))
        .toSorted(([left], [right]) => left.localeCompare(right)),
    ),
  );
}

export function currentCollectionExport(
  result: CollectionExport,
  query: CollectionQuery | undefined,
  scopeKey: string,
): CollectionExport {
  return query?.export &&
    result?.requestKey === collectionExportKey(query, scopeKey)
    ? result
    : undefined;
}

function collectionExportKey(query: CollectionQuery, scopeKey: string): string {
  return JSON.stringify([
    scopeKey,
    query.sort?.column,
    query.sort?.direction,
    query.columns,
  ]);
}

export function collectionExport(
  rows: readonly SenseTableRow[],
  allowedColumns: readonly string[],
  query: CollectionQuery,
  metadata: Record<string, string>,
): CollectionExport {
  const requestKey = collectionExportKey(query, metadata.filters ?? "");
  if (rows.length > COLLECTION_EXPORT_LIMIT) {
    return { requestKey, exportState: "limit" };
  }
  const preferred = query.columns?.filter((column) =>
    allowedColumns.includes(column),
  );
  const columns = [...new Set(preferred?.length ? preferred : allowedColumns)];
  if (
    metadata.currency === "per-row" &&
    columns.includes("amount") &&
    !columns.includes("currency") &&
    allowedColumns.includes("currency")
  ) {
    columns.splice(columns.indexOf("amount") + 1, 0, "currency");
  }
  return { requestKey, csv: senseTableCsv(columns, rows, metadata) };
}

export function collectionRecordKey({
  recordOf,
  id,
}: CollectionRecord): string {
  return JSON.stringify([recordOf, id]);
}

/** Selection applies only to the current authorized, ordered page. */
export function collectionSelectionScope(
  scope: string,
  query: SenseTableQuery,
): string {
  const { page, search, sort } = normalizeSenseTableQuery(query);
  return JSON.stringify([scope, page, search, sort?.column, sort?.direction]);
}

export function toggleCollectionSelection(
  selected: ReadonlySet<string>,
  record: CollectionRecord,
): ReadonlySet<string> {
  const next = new Set(selected);
  const key = collectionRecordKey(record);
  if (!next.delete(key)) {
    next.add(key);
  }
  return next;
}

export function eligibleCollectionBulkAction(
  records: readonly CollectionRecord[],
  request: UiActionRequest,
  evaluation: UiActionEvaluation,
): boolean {
  return (
    records.length > 0 &&
    records.length === request.selection.records.length &&
    records.every((record, index) => {
      const expected = request.selection.records[index];
      return (
        expected !== undefined &&
        collectionRecordKey(record) === collectionRecordKey(expected)
      );
    }) &&
    matchesUiActionEvaluation(request, evaluation) &&
    evaluation.outcome.status === "eligible"
  );
}

/** Every money source supplies a decimal and currency. Add without binary rounding. */
export function collectionAmounts(
  amounts: readonly CollectionAmount[],
): CollectionAmount[] {
  const groups = Map.groupBy(amounts, ({ currency }) => currency);
  const zero = BigInt(0);
  return [...groups]
    .toSorted(([left], [right]) => left.localeCompare(right))
    .map(([currency, group]) => {
      const precision = Math.max(
        ...group.map(({ amount }) => amount.split(".")[1]?.length ?? 0),
      );
      const total = group.reduce((sum, { amount }) => {
        const [whole, fraction = ""] = amount.split(".");
        return sum + BigInt(`${whole}${fraction.padEnd(precision, "0")}`);
      }, zero);
      if (precision === 0) {
        return { currency, amount: String(total) };
      }
      const negative = total < zero;
      const digits = String(negative ? -total : total).padStart(
        precision + 1,
        "0",
      );
      return {
        currency,
        amount: `${negative ? "-" : ""}${digits.slice(0, -precision)}.${digits.slice(-precision)}`,
      };
    });
}
