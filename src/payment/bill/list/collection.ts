import type { SenseTableRow } from "next-vibe/dataflow/views/table/schema";
import { collectionScopeKey } from "next-vibe/unified-ui/templates/collection/model";

import type { BillListRequestOutput, BillListResponseOutput } from "./definition";

type Bill = BillListResponseOutput["bills"][number];

export const billCollectionColumns = [
  "reference",
  "supplier",
  "company",
  "billed",
  "due",
  "status",
  "amount",
  "currency",
  "id",
];

export function billCollectionRow(
  row: Pick<
    Bill,
    | "id"
    | "billNumber"
    | "supplierName"
    | "companyName"
    | "billDate"
    | "dueDate"
    | "status"
    | "currency"
  > & { billTotal: number | string },
): SenseTableRow {
  return {
    key: row.id,
    cells: {
      id: row.id,
      reference: row.billNumber,
      supplier: row.supplierName,
      company: row.companyName,
      billed: new Date(row.billDate).toISOString(),
      due: row.dueDate ? new Date(row.dueDate).toISOString() : null,
      status: row.status,
      amount: String(row.billTotal),
      currency: row.currency,
    },
  };
}

export function billCollectionScope(input: BillListRequestOutput): string {
  return collectionScopeKey(input, ["collection", "page", "pageSize"]);
}

/** Bill detail resolves membership against the company that owns this exact ID. */
export function billCollectionDestination(row: Pick<Bill, "id">): { billId: string } {
  return { billId: row.id };
}
