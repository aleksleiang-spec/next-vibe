import { expect, test } from "bun:test";

import { CATEGORY_REGISTRY } from "@/generated/categories/registry";
import { endpointsMeta } from "@/generated/endpoints/meta/en";

import type { EndpointMeta } from "../core/definition/endpoints-meta";
import { CountryLanguageValues } from "../core/i18n/core/config";
import type { JwtPayloadType } from "../identity/auth/types";
import { UserPermissionRole } from "../identity/roles/enum";
import { Platform } from "../platforms/platforms";
import { catalogJobMeta, catalogJobs, countCatalogJobs } from "./jobs";
import { filterMetaForUser } from "./repository/meta-filter";
import type { ResolvedUiMeta } from "./ui-meta";

const customer: JwtPayloadType = {
  id: "customer-fixture",
  leadId: "customer-lead-fixture",
  roles: [UserPermissionRole.CUSTOMER],
  isPublic: false,
};

test("the generated registry places each category in one job", () => {
  expect(new Set(CATEGORY_REGISTRY.map(({ key }) => key)).size).toBe(
    CATEGORY_REGISTRY.length,
  );
  expect(CATEGORY_REGISTRY.every(({ job }) => job !== undefined)).toBe(true);
  expect(Object.fromEntries(countCatalogJobs(CATEGORY_REGISTRY))).toEqual({
    "get-paid": 3,
    "pay-bills": 4,
    "close-month": 2,
    "help-customer": 5,
    grow: 6,
    operations: 8,
    "ai-media": 3,
    "my-account": 1,
  });
});

test("every locale has a name and a question for the same eight jobs", () => {
  const locales = Object.values(CountryLanguageValues);
  for (const locale of locales) {
    const jobs = catalogJobs(locale);
    expect(jobs).toHaveLength(8);
    for (const { name, question } of jobs) {
      expect(name.trim()).toBeTruthy();
      expect(question.trim()).toMatch(/\?$/u);
    }
  }
});

test("the customer job projection contains only authorized self tools", () => {
  const registry = new Map(
    CATEGORY_REGISTRY.map((entry) => [entry.key, entry]),
  );
  const getMeta = (
    tool: EndpointMeta,
    user: JwtPayloadType,
  ): ResolvedUiMeta | undefined =>
    catalogJobMeta(tool, registry.get(tool.category ?? ""), user, false);
  const authorized = filterMetaForUser(
    endpointsMeta,
    Platform.NEXT_PAGE,
    customer,
  );
  const entries = authorized.flatMap((tool) => {
    const meta = getMeta(tool, customer);
    return meta ? [meta] : [];
  });
  expect(entries.length).toBeGreaterThan(0);
  expect(
    entries.every(
      ({ scope, job }) =>
        scope === "self" && (job === "my-account" || job === "ai-media"),
    ),
  ).toBe(true);
  expect(
    [...countCatalogJobs(entries).values()].reduce(
      (total, count) => total + count,
      0,
    ),
  ).toBe(entries.length);
  for (const tool of authorized) {
    expect(
      getMeta(tool, {
        isPublic: true,
        leadId: "guest-fixture",
        roles: [UserPermissionRole.PUBLIC],
      }),
    ).toBeUndefined();
  }
});
