import { describe, expect, it } from "bun:test";

import { UserRole } from "../../identity/roles/enum";
import type { LibraryCatalog, LibraryCatalogEntry } from "../library/schema";
import { addRecent, permittedRecent, viewerSearchKey } from "./recent";
import {
  bindRecord,
  paletteRoutes,
  recordDestination,
  type RecordMatch,
  resolveRecordTargets,
  routeKey,
} from "./record-targets";

const companyId = "09e8bf57-f869-4522-a0dc-23ce4d3a9d97";

function entry(
  route: string,
  scope: LibraryCatalogEntry["scope"],
  options: Partial<LibraryCatalogEntry> = {},
): LibraryCatalogEntry {
  return {
    route,
    title: route,
    description: "",
    kind: "record",
    job: "help-customer",
    scope,
    categoryLabel: "Support",
    ...options,
  };
}

function catalog(
  entries: LibraryCatalogEntry[],
  options: Partial<LibraryCatalog> = {},
): LibraryCatalog {
  return { selfOnly: false, entries, jobs: [], ...options };
}

const directory = entry(paletteRoutes.customerSearch, "platform", { kind: "collection" });
const customer = entry(paletteRoutes.customer, "platform");
const sales = entry(paletteRoutes.sales, "company", { kind: "collection", recordOf: "sale" });
const sale = entry(paletteRoutes.sale, "company", {
  recordOf: "sale",
  picker: { route: paletteRoutes.sales, field: "receiptNumber", recordParam: "orderId" },
});
const saleRefund = entry(paletteRoutes.saleRefund, "platform", { kind: "action" });
const ownKeys = entry(paletteRoutes.apiKeys, "self", { kind: "collection" });
const revoke = entry(paletteRoutes.apiKeyRevoke, "self", { kind: "action", recordOf: "apiKey" });
const receipt: RecordMatch = {
  kind: "sale",
  id: "order-id",
  companyId,
  title: "K1-20",
  description: "Register 1",
};

describe("typed palette pickers", () => {
  it("binds verified company and record IDs from matching metadata", () => {
    const targets = resolveRecordTargets(catalog([sales, sale, saleRefund], { companyId }));
    expect(recordDestination(targets, receipt)).toEqual({
      route: sale.route,
      args: { orderId: receipt.id, companyId },
    });
    expect(
      recordDestination(targets, { ...receipt, companyId: "another-company" }),
    ).toBeUndefined();
    const refund = targets.get(routeKey(saleRefund.route));
    expect(refund).toBeDefined();
    if (refund) {
      expect(bindRecord(refund, receipt)).toBeUndefined();
      expect(
        bindRecord(refund, { ...receipt, availableActions: [routeKey(saleRefund.route)] }),
      ).toEqual({ orderId: receipt.id, companyId });
    }
  });

  it("requires both a compatible read and the destination", () => {
    expect(resolveRecordTargets(catalog([sale], { companyId })).size).toBe(0);
    expect(resolveRecordTargets(catalog([sales, sale])).size).toBe(0);
    const mismatched = {
      ...sale,
      picker: { route: sales.route, field: "search", recordParam: "orderId" },
    };
    expect(resolveRecordTargets(catalog([sales, mismatched], { companyId })).size).toBe(0);
  });

  it("uses the admin directory for admin views and only self endpoints for customer views", () => {
    const all = [directory, customer, ownKeys, revoke];
    const match: RecordMatch = {
      kind: "customer",
      id: "user-id",
      title: "Weber Logistik",
      description: "support@example.test",
    };
    expect(recordDestination(resolveRecordTargets(catalog(all)), match)).toEqual({
      route: customer.route,
      args: { userId: match.id },
    });
    const customerTargets = resolveRecordTargets(catalog(all, { selfOnly: true }));
    expect(recordDestination(customerTargets, match)).toBeUndefined();
    expect([...customerTargets.keys()]).toEqual([routeKey(revoke.route)]);
  });
});

describe("palette recent destinations", () => {
  it("uses separate authenticated viewer and company keys", () => {
    const actor = { isPublic: false, id: "a", leadId: "lead-a", roles: [UserRole.ADMIN] } as const;
    const viewer = { ...actor, roles: [...actor.roles] };
    const current = catalog([sales, sale], { companyId });
    expect(viewerSearchKey(viewer, current)).not.toBe(
      viewerSearchKey({ ...viewer, id: "b" }, current),
    );
    expect(viewerSearchKey(viewer, current)).not.toBe(
      viewerSearchKey(viewer, catalog([sales, sale])),
    );
    expect(
      viewerSearchKey({ isPublic: true, leadId: "lead-a", roles: [UserRole.PUBLIC] }, current),
    ).toBeUndefined();
    expect(permittedRecent([], current)).toEqual([]);
  });

  it("deduplicates opened records and removes items outside the current index or company", () => {
    const item = {
      route: sale.route,
      args: { companyId, orderId: receipt.id },
      recordTitle: receipt.title,
    };
    const current = addRecent([item], { ...item, args: { orderId: receipt.id, companyId } });
    expect(permittedRecent(current, catalog([sales, sale], { companyId }))).toHaveLength(1);
    expect(permittedRecent(current, catalog([sales], { companyId }))).toEqual([]);
    expect(permittedRecent(current, catalog([sales, sale]))).toEqual([]);
  });
});
