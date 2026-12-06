import { describe, expect, test } from "bun:test";

import { toolAliasFromPathname } from "@/_pages/tools/initial-state";
import { pathToAliasMap as productionAliases } from "@/generated/endpoints/alias-map";
import { pathToAliasMap as developmentAliases } from "@/generated/endpoints/alias-map-dev";
import { endpointsMeta } from "@/generated/endpoints/meta/en";

import { coreClientEnv } from "../core/env-client";
import { VibeMode } from "../env/env-util";
import type {
  JwtPayloadType,
  JwtPrivatePayloadType,
} from "../identity/auth/types";
import { PlatformMarker, UserPermissionRole } from "../identity/roles/enum";
import { Platform } from "../platforms/platforms";
import { canOpenToolsRoute, resolveToolsRouteName } from "./route-access";

const admin: JwtPrivatePayloadType = {
  id: "fixture-user",
  leadId: "fixture-lead",
  isPublic: false,
  roles: [UserPermissionRole.ADMIN],
};
const customer: JwtPrivatePayloadType = {
  ...admin,
  roles: [UserPermissionRole.CUSTOMER],
};
const guest: JwtPayloadType = {
  leadId: "fixture-guest",
  isPublic: true,
  roles: [UserPermissionRole.PUBLIC],
};
const actors: Record<string, JwtPayloadType> = {
  admin,
  customer,
  "partner admin": { ...admin, roles: [UserPermissionRole.PARTNER_ADMIN] },
  "partner employee": {
    ...admin,
    roles: [UserPermissionRole.PARTNER_EMPLOYEE],
  },
  guest,
};

const byName = new Map(
  endpointsMeta.map((endpoint) => [endpoint.toolName, endpoint]),
);
const registries = [
  { title: "production", aliases: productionAliases, includeProdOnly: true },
  { title: "development", aliases: developmentAliases, includeProdOnly: false },
];
const cloudProduction =
  coreClientEnv.NODE_ENV === "production" &&
  coreClientEnv.NEXT_PUBLIC_VIBE_MODE === VibeMode.CLOUD;

for (const { title, aliases, includeProdOnly } of registries) {
  describe(`${title} browser tool routes`, () => {
    for (const [actorName, actor] of Object.entries(actors)) {
      test(`matches independent browser permissions for every generated alias as ${actorName}`, () => {
        for (const [alias, name] of Object.entries(aliases)) {
          const endpoint = byName.get(name);
          expect(endpoint, alias).toBeDefined();
          if (!endpoint) {
            continue;
          }

          const requiredRoles = Object.values(UserPermissionRole).filter(
            (role) => endpoint.allowedRoles.includes(role),
          );
          const publicOnly =
            requiredRoles.length === 1 &&
            requiredRoles.includes(UserPermissionRole.PUBLIC);
          const browserAllowed =
            !endpoint.allowedRoles.includes(PlatformMarker.WEB_OFF) &&
            (!(includeProdOnly || cloudProduction) ||
              !endpoint.allowedRoles.includes(PlatformMarker.PRODUCTION_OFF));
          const roleAllowed =
            publicOnly ||
            requiredRoles.some((role) =>
              actor.roles.some((actorRole) => actorRole === role),
            );

          expect(resolveToolsRouteName(alias, aliases), alias).toBe(name);
          if (alias === name) {
            const href = [...endpoint.path, endpoint.method].join("/");
            expect(resolveToolsRouteName(href, aliases), href).toBe(name);
          }
          expect(
            canOpenToolsRoute(endpoint, actor, Platform.NEXT_PAGE, {
              includeProdOnly,
            }),
            alias,
          ).toBe(browserAllowed && roleAllowed);
        }
      });
    }
  });
}

test("resolves aliases, canonical methods and legacy read paths from browser URLs", () => {
  const links: Record<string, string> = {
    "credits-history": "credits-history",
    credits_history_GET: "credits-history",
    credits_history: "credits-history",
    "credits/history/": "credits-history",
    "credits/history/GET": "credits-history",
    "user-sessions": "user-sessions",
    "user/private/sessions": "user-sessions",
    "user/private/sessions/GET": "user-sessions",
    "user/private/sessions/POST": "user_private_sessions_POST",
    subscription: "subscription_GET",
    subscription_GET: "subscription_GET",
    "subscription/GET": "subscription_GET",
    "referral/codes/list": "referral_codes_list_GET",
    referral_codes_list: "referral_codes_list_GET",
    "referral/codes/list/GET": "referral_codes_list_GET",
    "chart-of-accounts/account/%5BaccountId%5D/get": "coa-account-get",
    "api-keys/%5Bid%5D/DELETE": "api-keys_id_DELETE",
    "2fa": "two-factor",
  };

  for (const [path, name] of Object.entries(links)) {
    expect(
      resolveToolsRouteName(toolAliasFromPathname(`/en-US/tools/${path}`)),
      path,
    ).toBe(name);
  }
});

test("rejects unregistered paths and does not infer a write method", () => {
  for (const path of [
    "",
    "__proto__",
    "constructor",
    "toString",
    "subscription/create",
    "subscription_create",
    "user/private/me/two-factor",
    "api-keys/[id]",
    "api-keys/[id]/delete",
    "user//private/sessions",
    "not-a-tool",
  ]) {
    expect(resolveToolsRouteName(path), path).toBeUndefined();
  }
  expect(resolveToolsRouteName("subscription/create/POST")).toBe(
    "subscription_create_POST",
  );
});

test("opens authorized account links and keeps protected links unavailable", () => {
  for (const route of [
    "credits-history",
    "user-sessions",
    "subscription",
    "referral/codes/list",
  ]) {
    const name = resolveToolsRouteName(route);
    const endpoint = name ? byName.get(name) : undefined;
    expect(endpoint, route).toBeDefined();
    if (endpoint) {
      expect(
        canOpenToolsRoute(endpoint, customer, Platform.NEXT_PAGE, {}),
        route,
      ).toBe(true);
    }
  }
  const customerEndpoint = { allowedRoles: [UserPermissionRole.CUSTOMER] };
  expect(
    canOpenToolsRoute(customerEndpoint, customer, Platform.NEXT_PAGE, {
      instanceId: "remote",
    }),
  ).toBe(false);
  expect(
    canOpenToolsRoute(customerEndpoint, admin, Platform.NEXT_PAGE, {
      viewAsRole: UserPermissionRole.CUSTOMER,
    }),
  ).toBe(true);
  expect(
    canOpenToolsRoute(
      { allowedRoles: [UserPermissionRole.ADMIN] },
      admin,
      Platform.NEXT_PAGE,
      { viewAsRole: UserPermissionRole.CUSTOMER },
    ),
  ).toBe(false);
  const publicEndpoint = { allowedRoles: [UserPermissionRole.PUBLIC] };
  expect(
    canOpenToolsRoute(publicEndpoint, admin, Platform.NEXT_PAGE, {
      viewAsRole: UserPermissionRole.PUBLIC,
    }),
  ).toBe(false);
  expect(canOpenToolsRoute(publicEndpoint, guest, Platform.NEXT_PAGE, {})).toBe(
    true,
  );
  expect(
    canOpenToolsRoute(customerEndpoint, guest, Platform.NEXT_PAGE, {
      viewAsRole: UserPermissionRole.CUSTOMER,
    }),
  ).toBe(false);
});
