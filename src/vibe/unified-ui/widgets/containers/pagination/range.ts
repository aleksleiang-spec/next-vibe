/**
 * Pure pagination bounds helper used by PaginationWidget.
 */
export interface PaginationBounds {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  startItem: number;
  endItem: number;
  canGoPrevious: boolean;
  canGoNext: boolean;
}

export function computePaginationBounds(params: {
  page: number | string | null | undefined;
  limit: number | string | null | undefined;
  totalCount: number | null | undefined;
  pageCount: number | null | undefined;
}): PaginationBounds {
  const rawPage = Number(params.page);
  const page =
    Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;
  const rawLimit = Number(params.limit);
  const limit =
    Number.isFinite(rawLimit) && rawLimit >= 1 ? Math.floor(rawLimit) : 50;
  const total =
    typeof params.totalCount === "number" && params.totalCount > 0
      ? params.totalCount
      : 0;
  const totalPages =
    typeof params.pageCount === "number" && params.pageCount > 0
      ? params.pageCount
      : 1;
  const startItem =
    total === 0 || (page - 1) * limit >= total ? 0 : (page - 1) * limit + 1;
  const endItem = startItem === 0 ? 0 : Math.min(page * limit, total);

  return {
    page,
    limit,
    total,
    totalPages,
    startItem,
    endItem,
    canGoPrevious: page > 1,
    canGoNext: page < totalPages,
  };
}
