import { expect, test } from "bun:test";
import { z } from "zod";

import apiKeys from "@/api-keys/definition";
import { pathToAliasMap } from "@/generated/endpoints/alias-map-dev";
import { endpointsMeta } from "@/generated/endpoints/meta/en";

import { pathSegmentsToToolName } from "../core/core-utils/path";
import { createEndpoint } from "../core/definition/create-i18n";
import { Methods } from "../core/definition/enums";
import {
  endpointUiMetaSchema,
  getEndpointUiHints,
  isServerUiEligibilityEndpoint,
} from "../core/definition/ui-metadata";
import { PlatformMarker, UserPermissionRole } from "../identity/roles/enum";
import { Platform } from "../platforms/platforms";
import { filterMetaForUser } from "./repository/meta-filter";
import { resolveUiMeta } from "./ui-meta";

test("resolves every unique generated method and accounts for each fallback", () => {
  const registry = new Map<string, string>(Object.entries(pathToAliasMap));
  const methods = new Set<string>();
  const registryKeys = new Set<string>();
  const fallback = { kind: 0, job: 0, scope: 0 };
  const declared = { kind: 0, job: 0, scope: 0 };
  for (const endpoint of endpointsMeta) {
    const key = pathSegmentsToToolName(endpoint.path, endpoint.method);
    methods.add(key);
    for (const name of [key, endpoint.toolName, ...endpoint.aliases]) {
      expect(registry.get(name)).toBe(endpoint.toolName);
      registryKeys.add(name);
    }

    const ui = resolveUiMeta(endpoint);
    expect(ui.kind).toBeDefined();
    expect(ui.job).toBeDefined();
    expect(ui.scope).toBeDefined();
    fallback.kind += Number(ui.fallback.kind);
    fallback.job += Number(ui.fallback.job);
    fallback.scope += Number(ui.fallback.scope);
    declared.kind += Number(endpoint.ui?.kind !== undefined);
    declared.job += Number(endpoint.ui?.job !== undefined);
    declared.scope += Number(endpoint.ui?.scope === ui.scope);
  }
  const total = endpointsMeta.length;
  expect(total).toBeGreaterThan(0);
  expect(methods.size).toBe(total);
  expect(registryKeys).toEqual(new Set(registry.keys()));
  expect(fallback).toEqual({
    kind: total - declared.kind,
    job: total - declared.job,
    scope: total - declared.scope,
  });
});

test("preserves scoped definition metadata and projects JSON-safe UI shape hints", () => {
  const { GET } = createEndpoint({
    ...apiKeys.GET,
    ui: {
      kind: "collection",
      job: "my-account",
      recordOf: "apiKey",
      scope: "self",
      savedViews: [{ id: "all", title: apiKeys.GET.title, filters: [] }],
      explain: { name: apiKeys.GET.description },
    },
  });
  const serialized = endpointUiMetaSchema.safeParse(GET.ui);
  expect(serialized.success).toBe(true);
  if (!serialized.success) {
    return;
  }
  expect(JSON.parse(JSON.stringify(serialized.data))).toEqual(GET.ui);
  const resolved = resolveUiMeta(GET, { job: "operations", space: "keys" });
  expect(resolved).toMatchObject({
    kind: "collection",
    job: "my-account",
    scope: "self",
    space: "keys",
    fallback: { kind: false, job: false, scope: false },
  });

  const hints = getEndpointUiHints({
    requestSchema: z.object({ context: z.object({ companyId: z.uuid() }) }),
    responseSchema: z.object({
      rows: z.array(z.string()).optional(),
      pagination: z.object({ total: z.number() }),
    }),
  });
  expect(hints).toEqual({ paged: true, companyInput: true });
  const tool = {
    method: "GET",
    path: ["example"],
    allowedRoles: [],
    uiHints: hints,
  };
  expect(resolveUiMeta(tool, { job: "get-paid" })).toMatchObject({
    kind: "collection",
    scope: "company",
    job: "get-paid",
    fallback: { kind: true, job: false, scope: true },
  });
  expect(resolveUiMeta({ ...tool, method: "POST" }).kind).toBe("action");
  expect(
    resolveUiMeta({ ...tool, uiHints: {}, path: ["example", "[id]"] }).kind,
  ).toBe("record");
  expect(
    resolveUiMeta({
      ...tool,
      uiHints: {},
      path: ["example", "reports", "detail"],
    }).kind,
  ).toBe("report");
  expect(
    resolveUiMeta({
      ...tool,
      uiHints: {},
      path: ["example", "analytics", "summary"],
    }).kind,
  ).toBe("dashboard");
});

test("keeps self scope gated by server roles, company input and exact legacy paths", () => {
  const tool = {
    method: "GET",
    path: ["api-keys"],
    allowedRoles: [UserPermissionRole.CUSTOMER, UserPermissionRole.ADMIN],
  };
  expect(resolveUiMeta(tool)).toMatchObject({
    scope: "self",
    job: "my-account",
  });
  expect(resolveUiMeta({ ...tool, method: "PUT" }).scope).toBe("platform");
  expect(
    resolveUiMeta({ ...tool, path: ["api-keys", "admin", "list"] }).scope,
  ).toBe("platform");
  expect(resolveUiMeta({ ...tool, path: ["users", "[userId]"] }).scope).toBe(
    "platform",
  );
  const self = { ...tool, ui: { scope: "self" } } satisfies Parameters<
    typeof resolveUiMeta
  >[0];
  const adminOnly = {
    ...self,
    allowedRoles: [UserPermissionRole.ADMIN],
    allowedClientRoles: [UserPermissionRole.CUSTOMER],
  };
  expect(resolveUiMeta(adminOnly)).toMatchObject({
    scope: "platform",
    fallback: { scope: true },
  });
  expect(adminOnly.allowedRoles).toEqual([UserPermissionRole.ADMIN]);
  expect(
    resolveUiMeta({
      ...self,
      allowedRoles: [UserPermissionRole.CUSTOMER, PlatformMarker.WEB_OFF],
    }).scope,
  ).toBe("platform");
  expect(
    resolveUiMeta({ ...self, path: ["example", "[companyId]"] }).scope,
  ).toBe("company");
  expect(
    resolveUiMeta({
      ...self,
      requestSchema: z.object({ companyId: z.uuid().optional() }),
    }).scope,
  ).toBe("company");
  expect(
    resolveUiMeta({ ...self, allowedRoles: [UserPermissionRole.PUBLIC] }).scope,
  ).toBe("platform");
});

test("requires a read endpoint for preview metadata and rejects executable fields", () => {
  const preview = { title: "review.title" };
  const endpoint = { method: Methods.GET, path: ["example", "eligibility"] };
  expect(endpointUiMetaSchema.safeParse({ preview }).success).toBe(false);
  expect(
    endpointUiMetaSchema.safeParse({ preview, eligibility: { endpoint } })
      .success,
  ).toBe(true);
  expect(
    endpointUiMetaSchema.safeParse({
      preview,
      eligibility: { endpoint: { ...endpoint, method: Methods.POST } },
    }).success,
  ).toBe(false);
  expect(
    endpointUiMetaSchema.safeParse({
      preview,
      eligibility: { endpoint, evaluate: () => true },
    }).success,
  ).toBe(false);
  expect(isServerUiEligibilityEndpoint(apiKeys.GET)).toBe(true);
  expect(isServerUiEligibilityEndpoint(apiKeys.POST)).toBe(false);
  expect(
    isServerUiEligibilityEndpoint({
      ...apiKeys.GET,
      allowedClientRoles: [UserPermissionRole.CUSTOMER],
    }),
  ).toBe(false);
  expect(
    isServerUiEligibilityEndpoint({
      ...apiKeys.GET,
      useClientRoute: () => true,
    }),
  ).toBe(false);
});

test("the real catalog permission filter still decides what a guest or customer may discover", () => {
  const keys = endpointsMeta.find(({ toolName }) => toolName === "api-keys");
  expect(keys).toBeDefined();
  if (!keys) {
    return;
  }
  const leadId = "00000000-0000-4000-8000-000000000001";
  const guest = {
    leadId,
    isPublic: true,
    roles: [UserPermissionRole.PUBLIC],
  } satisfies Parameters<typeof filterMetaForUser>[2];
  const customer = {
    leadId,
    id: "00000000-0000-4000-8000-000000000002",
    isPublic: false,
    roles: [UserPermissionRole.CUSTOMER],
  } satisfies Parameters<typeof filterMetaForUser>[2];
  const adminOnly = {
    ...keys,
    ui: { scope: "self" },
    allowedRoles: [UserPermissionRole.ADMIN],
  } satisfies typeof keys;

  expect(resolveUiMeta(keys).scope).toBe("self");
  expect(
    filterMetaForUser([keys, adminOnly], Platform.NEXT_PAGE, guest),
  ).toEqual([]);
  expect(
    filterMetaForUser([keys, adminOnly], Platform.NEXT_PAGE, customer),
  ).toEqual([keys]);
});
