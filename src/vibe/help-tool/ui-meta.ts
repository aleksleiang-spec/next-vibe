import type { EndpointMeta } from "../core/definition/endpoints-meta";
import {
  type EndpointUiMeta,
  getEndpointUiHints,
  type UiJobId,
  type UiKind,
  type UiScope,
} from "../core/definition/ui-metadata";
import { PlatformMarker, UserPermissionRole } from "../identity/roles/enum";
import { hasUiPathParameter } from "./admin-classification";

type UiMetaEndpoint = Readonly<
  Pick<EndpointMeta, "method" | "ui" | "uiHints">
> & {
  readonly path: readonly string[];
  readonly allowedRoles: Readonly<EndpointMeta["allowedRoles"]>;
} & Parameters<typeof getEndpointUiHints>[0];

export interface UiJobPlacement {
  job: UiJobId;
  space?: string;
}

export type ResolvedUiMeta = EndpointUiMeta & {
  kind: UiKind;
  job: UiJobId;
  scope: UiScope;
  fallback: Record<"kind" | "job" | "scope", boolean>;
};

/** Exact legacy method/path pairs whose handlers already use the viewer's own identity. */
const selfRoutes = new Set([
  "GET api-keys",
  "POST api-keys",
  "DELETE api-keys/[id]",
  "PATCH api-keys/[id]",
  "GET credits",
  "GET subscription",
  "GET user/private/me",
]);

function inferKind({ method, path }: UiMetaEndpoint, paged: boolean): UiKind {
  if (method !== "GET") {
    return "action";
  }
  const leaf = path.at(-1);
  if (paged || leaf === "list") {
    return "collection";
  }
  if (path.includes("reports") || leaf === "report") {
    return "report";
  }
  if (hasUiPathParameter(path)) {
    return "record";
  }
  if (
    path.includes("analytics") ||
    path.includes("dashboard") ||
    leaf === "overview"
  ) {
    return "dashboard";
  }
  return "record";
}

/** Classify discoverable UI only. Filter permissions and configuration separately. */
export function resolveUiMeta(
  tool: UiMetaEndpoint,
  placement?: UiJobPlacement,
): ResolvedUiMeta {
  const { ui, path, allowedRoles } = tool;
  const hints = tool.uiHints ?? getEndpointUiHints(tool);
  const companyInput =
    Boolean(hints.companyInput) || path.includes("[companyId]");
  const allowsSelf =
    !companyInput &&
    allowedRoles.includes(UserPermissionRole.CUSTOMER) &&
    !allowedRoles.includes(PlatformMarker.WEB_OFF);
  const scopeOverride =
    ui?.scope === "self" && !allowsSelf ? undefined : ui?.scope;
  const scope =
    scopeOverride ??
    (companyInput
      ? "company"
      : allowsSelf && selfRoutes.has(`${tool.method} ${path.join("/")}`)
        ? "self"
        : "platform");
  const job = ui?.job ?? placement?.job;

  return {
    ...ui,
    space: ui?.space ?? placement?.space,
    scope,
    job: job ?? (scope === "self" ? "my-account" : "operations"),
    kind: ui?.kind ?? inferKind(tool, Boolean(hints.paged)),
    fallback: {
      kind: ui?.kind === undefined,
      job: job === undefined,
      scope: scopeOverride === undefined,
    },
  };
}
