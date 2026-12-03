/**
 * Canonical shape of a generated endpoint-meta entry.
 *
 * This is the single declaration of `EndpointMeta`. It is imported by:
 *  - the generator (generator/generator-endpoints-meta.ts) that builds the entries
 *  - the generated locale files themselves (src/generated/endpoints/meta/*.ts)
 *  - every consumer that reads them (help-tool, agent/chat, ...)
 *
 * Previously this interface was declared three times (generator, generator emit
 * template, help-tool/repository.ts) and had already drifted: the generator said
 * `icon: string` / `allowedRoles: string[]` while help-tool said `icon: IconKey`,
 * forcing an `as EndpointMeta[]` cast at the read site to bridge the two.
 *
 * `allowedRoles` is typed `UserRoleValue[]`, which is what the generator actually
 * emits: the values are the role enum's runtime values (e.g. "enums.userRole.admin").
 * Typing it as `string[]` made permissionsRegistry's typed API uncallable from meta
 * and forced callers into casts or hand-rolled re-implementations.
 *
 * Imports here are type-only and erased at build time, so the generated locale
 * files stay pure data at runtime - safe to import on any platform, client included.
 */

import type {
  UserPermissionRoleValue,
  UserRoleValue,
} from "../../identity/roles/enum";
import type { IconKey } from "../../unified-ui/widgets/form-fields/icon-field/icons";
import type { WidgetData } from "../utils/json";
import type { EndpointUiHints, EndpointUiMeta } from "./ui-metadata";

export type { EndpointUiMeta, UiJobId, UiKind, UiScope } from "./ui-metadata";

export type AdminToolRole =
  | "destination"
  | "create"
  | "record"
  | "automation"
  | "developer";

/** Optional domain overrides for web administration discovery. Permissions remain independent. */
// oxlint-disable-next-line typescript/consistent-type-definitions -- Nested metadata is serialized as WidgetData.
export type AdminToolPlacement = {
  role?: AdminToolRole;
  hidden?: boolean;
  configuredWhen?: string[][];
};

// oxlint-disable-next-line typescript/consistent-type-definitions -- Serialized with endpoint and category metadata.
export type ToolNavigationDefaults = {
  web?: boolean;
  chat?: boolean;
  aiEnabled?: boolean;
  defaultWebPinned?: (typeof UserPermissionRoleValue)[];
  defaultChatPinned?: (typeof UserPermissionRoleValue)[];
};

// eslint-disable-next-line typescript/consistent-type-definitions, @typescript-eslint/consistent-type-definitions -- Must be a type alias, not an interface: only aliases get the implicit index signature that lets the generator hand EndpointMeta[] straight to jsonToTs(WidgetData) without a cast.
export type EndpointMeta = {
  /** Full tool name: path segments joined by "_" + "_" + METHOD */
  toolName: string;
  method: string;
  admin?: AdminToolPlacement;
  navigation?: ToolNavigationDefaults;
  ui?: EndpointUiMeta;
  uiHints?: EndpointUiHints;
  /** Original path segments array from the definition */
  path: string[];
  /**
   * Roles and platform markers from the definition, verbatim.
   * Pass straight to permissionsRegistry.checkPlatformAccess / checkRolePermission.
   */
  allowedRoles: UserRoleValue[];
  aliases: string[];
  /** Pre-translated at generation time */
  title: string;
  /** Pre-translated short title at generation time */
  titleShort: string;
  /** Pre-translated at generation time */
  description: string;
  icon: IconKey;
  /** Pre-translated category label at generation time */
  category: string;
  /** Pre-translated sub-category label at generation time (optional) */
  subCategory: string;
  /** Pre-translated tags at generation time */
  tags: string[];
  /** Credit cost (only present when > 0) */
  credits?: number;
  /** Whether the tool requires user confirmation before execution */
  requiresConfirmation?: boolean;
  /** Roles for which this tool is AI-pinned by default (overridable per-favorite) */
  defaultAiPinned?: string[];
  /** Roles for which this tool is web-sidebar-pinned by default (overridable per-user) */
  defaultWebPinned?: string[];
  /** Example inputs/responses from the definition */
  examples?: {
    inputs?: Record<string, Record<string, WidgetData>>;
    responses?: Record<string, Record<string, WidgetData>>;
  };
};
