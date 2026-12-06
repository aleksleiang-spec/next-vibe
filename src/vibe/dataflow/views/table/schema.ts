import { z } from "zod";

import { senseCellSchema, senseColumnSchema } from "../contracts/schema";

export const SENSE_TABLE_PAGE_SIZE = 25;
export const SENSE_TABLE_SEARCH_MAX_LENGTH = 400;

const MAX_PAGE = 100_000;
const columnIdSchema = z.string().min(1).max(80);

export const senseTableQuerySchema = z.object({
  sort: z
    .object({ column: columnIdSchema, direction: z.enum(["asc", "desc"]) })
    .optional(),
  search: z.string().max(SENSE_TABLE_SEARCH_MAX_LENGTH).optional(),
  columns: z.array(columnIdSchema).max(50).optional(),
  page: z.int().positive().max(MAX_PAGE).optional(),
  export: z.boolean().optional(),
});

export type SenseTableQuery = z.infer<typeof senseTableQuerySchema>;

const senseTableRowSchema = z.object({
  key: z.string(),
  cells: z.record(z.string(), senseCellSchema),
});

export const senseTableResultSchema = z.object({
  total: z.int().nonnegative(),
  rows: z.array(senseTableRowSchema),
  columns: z.array(senseColumnSchema).max(50).optional(),
  csv: z.string().optional(),
  exportState: z.enum(["limit"]).optional(),
});

export type SenseCell = z.infer<typeof senseCellSchema>;
export type SenseTableRow = z.infer<typeof senseTableRowSchema>;
export type SenseTableResult = z.infer<typeof senseTableResultSchema>;

export function normalizeSenseTableQuery(
  query: SenseTableQuery,
): SenseTableQuery & { page: number; search: string; export: boolean } {
  return {
    ...query,
    page: query.page ?? 1,
    search: query.search ?? "",
    export: query.export ?? false,
  };
}

/** Use the filtered total and paginate after ordering with a unique row key. */
export function getSenseTablePage(
  total: number,
  requestedPage = 1,
  pageSize = SENSE_TABLE_PAGE_SIZE,
): { page: number; pageCount: number; offset: number } {
  const pageCount = Math.min(
    MAX_PAGE,
    Math.max(1, Math.ceil(total / pageSize)),
  );
  const page = Math.max(1, Math.min(requestedPage, pageCount));
  return { page, pageCount, offset: (page - 1) * pageSize };
}

/** Preserve the configured display order and keep a declared identity column visible. */
export function getSenseTableVisibleColumns<
  T extends { id: string; defaultHidden?: boolean },
>(
  columns: readonly T[],
  preference?: readonly string[],
  identityColumn?: string,
): readonly T[] {
  const selected = columns.filter(({ id }) => preference?.includes(id));
  if (!selected.length) {
    const defaults = columns.filter(
      ({ id, defaultHidden }) => !defaultHidden || id === identityColumn,
    );
    return defaults.length ? defaults : columns;
  }
  const visible = new Set(selected.map(({ id }) => id));
  return columns.filter(({ id }) => id === identityColumn || visible.has(id));
}
