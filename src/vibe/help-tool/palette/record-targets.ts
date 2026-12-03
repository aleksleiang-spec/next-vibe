import { getPreferredName, pathSegmentsToToolName } from "../../core/core-utils/path";
import type { UiScope } from "../../core/definition/ui-metadata";
import type { LibraryCatalog, LibraryCatalogEntry } from "../library/schema";

export const paletteRoutes = {
  customerSearch: "users-list",
  customer: "users-view",
  customerDetail: "user-view",
  payments: "payment-processor",
  refund: "payment/refund/POST",
  sales: "pos-order-list",
  sale: "pos-order-get",
  saleRefund: "pos-order-refund",
  bills: "payment-bill-list",
  bill: "payment-bill-get",
  billApproval: "payment/bill/[billId]/approve/POST",
  billInbox: "mail-bill-reviews",
  invoices: "payment-invoice-list",
  invoice: "payment-invoice-get",
  apiKeys: "api-keys",
  apiKeyLimit: "api-keys/[id]/PATCH",
  apiKeyRevoke: "api-keys/[id]/DELETE",
};

const recordAdapters = {
  customer: { route: paletteRoutes.customerSearch, field: "search", scope: "platform" },
  payment: { route: paletteRoutes.payments, field: "query", scope: "platform" },
  sale: { route: paletteRoutes.sales, field: "receiptNumber", scope: "company" },
  bill: { route: paletteRoutes.bills, field: "search", scope: "company" },
  invoice: { route: paletteRoutes.invoices, field: "search", scope: "company" },
  apiKey: { route: paletteRoutes.apiKeys, field: "search", scope: "self" },
} satisfies Record<string, { route: string; field: string; scope: UiScope }>;

export type RecordKind = keyof typeof recordAdapters;

export interface RecordTarget {
  entry: LibraryCatalogEntry;
  kind: RecordKind;
  param: string;
  companyId?: string;
}

export interface RecordMatch {
  kind: RecordKind;
  id: string;
  title: string;
  description: string;
  details?: string;
  companyId?: string;
  availableActions?: readonly string[];
}

interface RecordBinding {
  kind: RecordKind;
  param: string;
}

// Older definitions use canonical routes before their first recordOf migration.
const legacyBindings: Readonly<Record<string, RecordBinding>> = {
  [paletteRoutes.customerSearch]: { kind: "customer", param: "userId" },
  [paletteRoutes.customer]: { kind: "customer", param: "userId" },
  [paletteRoutes.customerDetail]: { kind: "customer", param: "id" },
  [paletteRoutes.payments]: { kind: "payment", param: "transactionId" },
  [paletteRoutes.refund]: { kind: "payment", param: "transactionId" },
  [paletteRoutes.sale]: { kind: "sale", param: "orderId" },
  [paletteRoutes.saleRefund]: { kind: "sale", param: "orderId" },
  [paletteRoutes.bill]: { kind: "bill", param: "billId" },
  [paletteRoutes.billApproval]: { kind: "bill", param: "billId" },
  [paletteRoutes.invoice]: { kind: "invoice", param: "invoiceId" },
  [paletteRoutes.apiKeyLimit]: { kind: "apiKey", param: "id" },
  [paletteRoutes.apiKeyRevoke]: { kind: "apiKey", param: "id" },
};

export function routeKey(route: string): string {
  const segments = route.split("/");
  const method = segments.pop();
  return getPreferredName(
    segments.length && method && segments.every((segment) => !segment.includes("_"))
      ? pathSegmentsToToolName(segments, method)
      : route,
  );
}

const legacyByRoute = new Map(
  Object.entries(legacyBindings).map(([route, binding]) => [routeKey(route), binding]),
);

export function getLegacyRecordPicker(
  route: string,
):
  | { kind: RecordKind; route: string; scope: UiScope; field: string; recordParam: string }
  | undefined {
  const binding = legacyByRoute.get(routeKey(route));
  if (!binding) {
    return undefined;
  }
  return { ...recordAdapters[binding.kind], kind: binding.kind, recordParam: binding.param };
}

export function entriesByRoute(catalog: LibraryCatalog): Map<string, LibraryCatalogEntry> {
  return new Map(
    catalog.entries
      .filter(({ scope }) => !catalog.selfOnly || scope === "self")
      .map((entry) => [routeKey(entry.route), entry]),
  );
}

function recordKind(recordOf: string): RecordKind | undefined {
  switch (recordOf) {
    case "customer":
    case "user":
      return "customer";
    case "sale":
    case "posOrder":
      return "sale";
    case "bill":
    case "supplierBill":
      return "bill";
    case "payment":
    case "transaction":
      return "payment";
    case "invoice":
    case "apiKey":
      return recordOf;
    default:
      return undefined;
  }
}

export function resolveRecordTargets(catalog: LibraryCatalog): Map<string, RecordTarget> {
  const entries = entriesByRoute(catalog);
  const targets = new Map<string, RecordTarget>();
  for (const [route, entry] of entries) {
    const legacy = legacyByRoute.get(route);
    const kind = entry.recordOf ? recordKind(entry.recordOf) : legacy?.kind;
    if (!kind) {
      continue;
    }
    const adapter = recordAdapters[kind];
    const sourceRoute = routeKey(adapter.route);
    const source = entries.get(sourceRoute);
    const companyId = adapter.scope === "company" ? catalog.companyId : undefined;
    if (
      !source ||
      source.scope !== adapter.scope ||
      (adapter.scope === "company" && !companyId) ||
      (entry.scope !== adapter.scope &&
        !(legacy && adapter.scope === "company" && entry.scope === "platform")) ||
      (entry.picker &&
        (routeKey(entry.picker.route) !== sourceRoute ||
          entry.picker.field !== adapter.field ||
          (legacy && entry.picker.recordParam !== legacy.param)))
    ) {
      continue;
    }
    const param = entry.picker?.recordParam ?? legacy?.param;
    if (
      param &&
      /^[A-Za-z][A-Za-z0-9]*$/u.test(param) &&
      !["constructor", "companyId"].includes(param)
    ) {
      targets.set(route, { entry, kind, param, companyId });
    }
  }
  return targets;
}

export function bindRecord(
  target: RecordTarget,
  record: RecordMatch,
): Record<string, string> | undefined {
  if (record.kind !== target.kind || record.companyId !== target.companyId || !record.id) {
    return undefined;
  }
  if (
    target.entry.kind === "action" &&
    !record.availableActions?.includes(routeKey(target.entry.route))
  ) {
    return undefined;
  }
  return target.companyId
    ? { [target.param]: record.id, companyId: target.companyId }
    : { [target.param]: record.id };
}

const preferredRecords: Record<RecordKind, readonly string[]> = {
  customer: [paletteRoutes.customer, paletteRoutes.customerDetail],
  payment: [paletteRoutes.payments],
  sale: [paletteRoutes.sale],
  bill: [paletteRoutes.bill],
  invoice: [paletteRoutes.invoice],
  apiKey: [paletteRoutes.apiKeyLimit],
};

export function recordDestination(
  targets: ReadonlyMap<string, RecordTarget>,
  record: RecordMatch,
): { route: string; args: Record<string, string> } | undefined {
  const ownKindTargets = [...targets.values()].filter(
    ({ kind, entry }) => kind === record.kind && entry.kind === "record",
  );
  for (const route of preferredRecords[record.kind]) {
    const target = targets.get(routeKey(route));
    const args = target && bindRecord(target, record);
    if (target && args) {
      return { route: target.entry.route, args };
    }
  }
  for (const target of ownKindTargets) {
    const args = bindRecord(target, record);
    if (args) {
      return { route: target.entry.route, args };
    }
  }
  return undefined;
}
