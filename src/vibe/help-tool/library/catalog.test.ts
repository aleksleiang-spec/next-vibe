import { expect, test } from "bun:test";

import { CATEGORY_REGISTRY } from "@/generated/categories/registry";
import { endpointsMeta } from "@/generated/endpoints/meta/en";

import type { JwtPayloadType } from "../../identity/auth/types";
import { UserPermissionRole } from "../../identity/roles/enum";
import { Platform } from "../../platforms/platforms";
import { buildLibraryCatalog } from "../admin-catalog-model";
import { classifyAdminCatalog } from "../admin-classification";
import { scopeToolsPageCatalog } from "../jobs";
import { translations } from "../palette/i18n/en";
import { parseSearch, rankTools } from "../palette/model";
import {
  bindRecord,
  paletteRoutes,
  resolveRecordTargets,
  routeKey,
} from "../palette/record-targets";
import { filterMetaForUser } from "../repository/meta-filter";
import { scopedTranslation } from "./i18n";
import {
  isLibraryEntry,
  libraryPageHref,
  type LibraryCatalog,
  libraryCatalogSchema,
} from "./schema";

const companyId = "e1a34a97-dfeb-4a46-8b49-2dd1aac257a1";
const customer: JwtPayloadType = {
  id: "fixture-user",
  leadId: "fixture-lead",
  isPublic: false,
  roles: [UserPermissionRole.CUSTOMER],
};

test("Library totals interpolate the real count", () => {
  const { t } = scopedTranslation.scopedT("en-US");
  expect(String(t("count", { count: 3 }))).toBe("Tools (3)");
  expect(String(t("allCount", { count: 3 }))).toBe("All tools (3)");
});

function libraryFor(
  user: JwtPayloadType,
  authorizedCompany?: string,
): LibraryCatalog {
  const permitted = filterMetaForUser(endpointsMeta, Platform.NEXT_PAGE, user);
  const visibleTools =
    !user.isPublic && user.roles.includes(UserPermissionRole.ADMIN)
      ? classifyAdminCatalog(permitted, CATEGORY_REGISTRY)
      : permitted;
  return buildLibraryCatalog({
    visibleTools,
    categories: CATEGORY_REGISTRY,
    user,
    companyId: authorizedCompany,
    locale: "en-US",
  });
}

test("the classified admin job places only self tools in My account", () => {
  const admin: JwtPayloadType = {
    ...customer,
    roles: [UserPermissionRole.ADMIN, UserPermissionRole.CUSTOMER],
  };
  const catalog = libraryFor(admin, companyId);
  const account = catalog.entries.filter(({ job }) => job === "my-account");
  expect(catalog.companyId).toBe(companyId);
  expect(account.length).toBeGreaterThan(0);
  expect(account.every(({ scope }) => scope === "self")).toBe(true);
  expect(catalog.entries.some(({ scope }) => scope === "platform")).toBe(true);
  expect(
    libraryFor(admin).entries.some(({ scope }) => scope === "company"),
  ).toBe(false);
});

test("Library entry and job counts share the same authorized customer projection", () => {
  const catalog = libraryFor(customer, companyId);
  expect(libraryCatalogSchema.safeParse(catalog).success).toBe(true);
  expect(catalog.selfOnly).toBe(true);
  expect(catalog.entries.length).toBeGreaterThan(0);
  expect(catalog.entries.every(({ scope }) => scope === "self")).toBe(true);
  expect(new Set(catalog.entries.map(({ route }) => route)).size).toBe(
    catalog.entries.length,
  );
  for (const { id, count } of catalog.jobs) {
    expect(count).toBe(
      catalog.entries.filter(
        (entry) => entry.job === id && isLibraryEntry(entry),
      ).length,
    );
  }
  const guest = libraryFor({
    isPublic: true,
    leadId: "fixture-guest",
    roles: [UserPermissionRole.PUBLIC],
  });
  expect(guest.entries).toEqual([]);
  expect(guest.jobs).toEqual([]);
});

test("customer task words reach their own pages without exposing directory tools", () => {
  const visibleTools = scopeToolsPageCatalog(
    filterMetaForUser(endpointsMeta, Platform.NEXT_PAGE, customer),
    customer,
  );
  const catalog = buildLibraryCatalog({
    visibleTools,
    categories: CATEGORY_REGISTRY,
    user: customer,
    locale: "en-US",
  });
  const search = (query: string) =>
    rankTools(catalog.entries, parseSearch(query), translations.terms, new Map());
  const taskPages: readonly (readonly [string, string])[] = [
    ["image", "/en-US/create/image"],
    ["speech", "/en-US/create/speech"],
    ["password", "/en-US/user/settings?view=user%2Fprivate%2Fme%2Fpassword%2FPOST"],
    ["referral", "/en-US/user/referral"],
  ];
  for (const [query, href] of taskPages) {
    expect(search(query).some((entry) => libraryPageHref(entry, "en-US") === href))
      .toBe(true);
  }
  const users = search("users");
  expect(users.some(({ route }) => route === "user-me")).toBe(true);
  expect(users.some(({ route }) => route === paletteRoutes.customerSearch)).toBe(false);
});

test("the authorized index connects Search with company records and eligible actions", () => {
  const admin: JwtPayloadType = {
    ...customer,
    roles: [UserPermissionRole.ADMIN, UserPermissionRole.CUSTOMER],
  };
  const catalog = libraryFor(admin, companyId);
  const targets = resolveRecordTargets(catalog);
  const saleRefund = routeKey(paletteRoutes.saleRefund);
  const billApproval = routeKey(paletteRoutes.billApproval);
  expect([...targets.keys()]).toContain(saleRefund);
  expect([...targets.keys()]).toContain(billApproval);
  expect(
    rankTools(
      catalog.entries,
      parseSearch("Rechnung buchen"),
      translations.terms,
      new Map(),
    )[0]?.route,
  ).toBe(paletteRoutes.billApproval);
  const target = targets.get(saleRefund);
  expect(target?.entry.picker?.route).toBe(paletteRoutes.sales);
  expect(target && isLibraryEntry(target.entry)).toBe(false);
  const record = {
    kind: "sale" as const,
    id: "receipt-id",
    title: "Test receipt",
    description: "",
    companyId,
    availableActions: [saleRefund],
  };
  expect(target && bindRecord(target, record)).toEqual({
    orderId: record.id,
    companyId,
  });
  expect(
    target && bindRecord(target, { ...record, companyId: "other-company" }),
  ).toBeUndefined();
  expect(resolveRecordTargets(libraryFor(admin)).has(saleRefund)).toBe(false);
});

test("a real customer index connects only their key picker and key actions", () => {
  const targets = resolveRecordTargets(libraryFor(customer));
  expect([...targets.keys()].toSorted()).toEqual(
    [paletteRoutes.apiKeyLimit, paletteRoutes.apiKeyRevoke]
      .map(routeKey)
      .toSorted(),
  );
  expect(
    targets.get(routeKey(paletteRoutes.apiKeyRevoke))?.entry.picker?.route,
  ).toBe(paletteRoutes.apiKeys);
});

test("legacy Tools page filters can still find hidden self tools", () => {
  const permitted = filterMetaForUser(
    endpointsMeta,
    Platform.NEXT_PAGE,
    customer,
  );
  const keyList = permitted.find(
    (tool) => tool.method === "GET" && tool.path.join("/") === "api-keys",
  );
  expect(keyList).toBeDefined();
  if (!keyList) {
    return;
  }
  const hidden = { ...keyList, admin: { ...keyList.admin, hidden: true } };
  const projected = scopeToolsPageCatalog([...permitted, hidden], customer);
  expect(projected).toContain(hidden);
  expect(projected.length).toBeLessThan(permitted.length);
  expect(
    scopeToolsPageCatalog(permitted, {
      isPublic: true,
      leadId: "fixture-guest",
      roles: [UserPermissionRole.PUBLIC],
    }),
  ).toEqual([]);
});
