import type { SenseTableRow } from "next-vibe/dataflow/views/table/schema";
import { collectionScopeKey } from "next-vibe/unified-ui/templates/collection/model";

import type { UserListRequestOutput, UserListRow } from "./definition";
import { UserListSortField } from "./enum";

export const userCollectionSort = [
  ["name", UserListSortField.NAME],
  ["email", UserListSortField.EMAIL],
  ["joined", UserListSortField.CREATED_AT],
  ["active", UserListSortField.LAST_ACTIVE],
  ["credits", UserListSortField.CREDITS],
  ["spent", UserListSortField.CREDITS_SPENT],
  ["paid", UserListSortField.TOTAL_PAID],
] as const;

export const userCollectionColumns = [
  ...userCollectionSort.map(([id]) => id),
  "plan",
  "source",
  "id",
];

export function userCollectionRow(
  row: Pick<
    UserListRow,
    | "id"
    | "privateName"
    | "publicName"
    | "email"
    | "createdAt"
    | "lastActiveAt"
    | "creditBalance"
    | "creditsSpent"
    | "totalPaidUsd"
    | "plan"
    | "source"
  >,
): SenseTableRow {
  return {
    key: row.id,
    cells: {
      id: row.id,
      name: row.privateName || row.publicName || row.email,
      email: row.email,
      joined: new Date(row.createdAt).toISOString(),
      active:
        row.lastActiveAt === null
          ? null
          : new Date(row.lastActiveAt).toISOString(),
      credits: row.creditBalance,
      spent: row.creditsSpent,
      paid: row.totalPaidUsd.toFixed(2),
      plan: row.plan,
      source: row.source,
    },
  };
}

export function userCollectionScope(input: UserListRequestOutput): string {
  return collectionScopeKey(input, ["collection", "page", "limit"]);
}

/** The account tool accepts the full ID as request data. */
export function userCollectionDestination(row: Pick<UserListRow, "id">): {
  userId: string;
} {
  return { userId: row.id };
}
