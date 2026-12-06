import { pathToAliasMap } from "@/generated/endpoints/alias-map";

import {
  PATH_SEPARATOR,
  pathSegmentsToToolName,
} from "../core/core-utils/path";
import type { CreateApiEndpointAny } from "../core/definition/endpoint-base";
import { ALL_METHODS, Methods } from "../core/definition/enums";
import { permissionsRegistry } from "../core/permissions/registry";
import type { JwtPayloadType } from "../identity/auth/types";
import { PlatformMarker, UserPermissionRole } from "../identity/roles/enum";
import type { Platform } from "../platforms/platforms";
import type { HelpGetRequestInput } from "./definition";
import { resolveEffectiveUser } from "./repository/meta-filter";

/** Resolve browser routes against the generated alias registry. */
export function resolveToolsRouteName(
  route: string,
  aliases: Readonly<Record<string, string>> = pathToAliasMap,
): string | undefined {
  if (Object.hasOwn(aliases, route)) {
    return aliases[route];
  }
  if (!route) {
    return undefined;
  }

  const segments = route.split("/");
  let name: string;
  if (segments.length === 1) {
    if (
      ALL_METHODS.some((method) => route.endsWith(`${PATH_SEPARATOR}${method}`))
    ) {
      return undefined;
    }
    name = `${route}${PATH_SEPARATOR}${Methods.GET}`;
  } else {
    const method = ALL_METHODS.find((value) => value === segments.at(-1));
    if (method) {
      segments.pop();
    }
    if (
      segments.some((segment) => !segment || segment.includes(PATH_SEPARATOR))
    ) {
      return undefined;
    }
    name = pathSegmentsToToolName(segments, method ?? Methods.GET);
  }

  // An unqualified route can only fall back to a read.
  return Object.hasOwn(aliases, name) ? aliases[name] : undefined;
}

export function canOpenToolsRoute(
  { allowedRoles }: Pick<CreateApiEndpointAny, "allowedRoles">,
  user: JwtPayloadType,
  platform: Platform,
  {
    instanceId,
    includeProdOnly,
    viewAsRole,
  }: Pick<HelpGetRequestInput, "instanceId" | "includeProdOnly" | "viewAsRole">,
): boolean {
  const previewRole =
    !user.isPublic && user.roles.includes(UserPermissionRole.ADMIN)
      ? viewAsRole
      : undefined;
  if (
    instanceId ||
    // Guest preview is discovery-only because requests use the signed-in session.
    previewRole === UserPermissionRole.PUBLIC ||
    !Array.isArray(allowedRoles) ||
    (includeProdOnly && allowedRoles.includes(PlatformMarker.PRODUCTION_OFF))
  ) {
    return false;
  }

  return (
    permissionsRegistry.checkPlatformAccess(allowedRoles, platform).allowed &&
    permissionsRegistry.checkRolePermission(
      allowedRoles,
      undefined,
      resolveEffectiveUser(user, previewRole),
      platform,
    )
  );
}
