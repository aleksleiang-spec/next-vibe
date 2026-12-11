import type { SenseTableRow } from "next-vibe/dataflow/views/table/schema";
import { collectionScopeKey } from "next-vibe/unified-ui/templates/collection/model";

import type {
  PaymentProcessorRequest,
  PaymentProcessorResponse,
} from "./definition";
import { ProcessorView } from "./enum";

export const paymentCollectionColumns = [
  "customer",
  "amount",
  "currency",
  "status",
  "provider",
  "created",
  "id",
];

type Transaction = PaymentProcessorResponse["transactions"][number];

export function paymentCollectionRow(
  row: Pick<
    Transaction,
    "id" | "userEmail" | "currency" | "status" | "provider" | "createdAt"
  > & {
    amount: string | number;
  },
): SenseTableRow {
  return {
    key: row.id,
    cells: {
      id: row.id,
      customer: row.userEmail,
      amount: String(row.amount),
      currency: row.currency,
      status: row.status,
      provider: row.provider,
      created: new Date(row.createdAt).toISOString(),
    },
  };
}

/** Selection and exports follow the applied filters across pages. */
export function paymentCollectionScope(input: PaymentProcessorRequest): string {
  return collectionScopeKey(input, [
    "collection",
    "page",
    "limit",
    "processing",
  ]);
}

/** Keep the exact account, transaction, currency and applied evidence filters on open. */
export function paymentCollectionDestination(
  input: PaymentProcessorRequest,
  row: Pick<Transaction, "id" | "userId" | "currency">,
): PaymentProcessorRequest {
  return {
    ...input,
    view: ProcessorView.TRANSACTIONS,
    userId: row.userId,
    transactionId: row.id,
    currency: row.currency,
    page: 1,
    collection: undefined,
  };
}
