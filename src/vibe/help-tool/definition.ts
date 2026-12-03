/**
 * Help Endpoint Definition
 * One endpoint for all platforms - tool discovery, CLI help, interactive mode.
 *
 * Platforms:
 *   Web   - full widget: search, categories, enable/disable toggles
 *   AI    - compact tool list with pagination (low token usage)
 *   MCP   - same as AI
 *   CLI   - response mode (default) or interactive mode (--interactive flag)
 */

import { z } from "zod";

import { iconSchema } from "../core/definition/common.schema";
import { createEndpoint } from "../core/definition/create-i18n";
import {
  EndpointErrorTypes,
  FieldDataType,
  Methods,
  WidgetType,
} from "../core/definition/enums";
import { DefaultFolderId } from "../core/execution-context";
import { WidgetDataSchema } from "../core/utils/json";
import { UserPermissionRole, UserRole } from "../identity/roles/enum";
import { Platform } from "../platforms/platforms";
import { lazyWidget } from "../unified-ui/_shared/lazy-widget";
import { customWidgetObject } from "../unified-ui/_shared/utils";
import { requestField, responseField } from "../unified-ui/_shared/utils-i18n";
import { adminHomeTasksSchema, adminTaskSchema } from "./admin-task-types";
import { TOOL_HELP_ALIAS } from "./constants";
import { scopedTranslation } from "./i18n";
import { libraryCatalogSchema } from "./library/schema";

const HelpToolsWidget = lazyWidget(() =>
  import("./widget").then((m) => ({
    default: m.HelpToolsWidget,
  })),
);

// Serializable tool metadata returned in response
const aiToolMetadataSchema = z.object({
  // Always present - `name` is the preferred call name (use this in execute-tool toolName param)
  name: z.string(),
  /** Human label. Omitted on compact platforms (AI/MCP) when it just echoes `name`. */
  title: z.string().optional(),
  /** Short human label. Omitted on compact platforms when it duplicates `title`/`name`. */
  titleShort: z.string().optional(),
  description: z.string(),
  /** Internal technical ID (e.g. "system_server_rebuild_POST"). Use `name` to call tools, not this. Omitted for compact platforms (AI/MCP). */
  id: z.string().optional(),
  tags: z.array(z.string()).optional(),
  // Present in list mode with query/category
  method: z.string().optional(),
  /** Tool category. Omitted on compact platforms when every returned tool shares it. */
  category: z.string().optional(),
  subCategory: z.string().optional(),
  aliases: z.array(z.string()).optional(),
  // Only present in detail mode (toolName param)
  requiresConfirmation: z.boolean().optional(),
  /** Credit cost - only present when > 0 */
  credits: z.number().optional(),
  /** Platforms this tool is available on (admin only) */
  platforms: z.array(z.enum(Platform)).optional(),
  parameters: z.record(z.string(), WidgetDataSchema).optional(),
  examples: z
    .object({
      inputs: z.record(z.string(), WidgetDataSchema).optional(),
      responses: z.record(z.string(), WidgetDataSchema).optional(),
    })
    .optional(),
  /** Icon key for the tool (from the icon registry) */
  icon: iconSchema.optional(),
  /** Remote instance this tool belongs to (only present for remote tools) */
  instanceId: z.string().optional(),
});

const adminLandingLinkSchema = z.object({
  alias: z.string(),
  title: z.string(),
  description: z.string().optional(),
});

const categoriesSchema = z.array(
  z.object({
    name: z.string(),
    count: z.number(),
    subCategories: z
      .array(z.object({ name: z.string(), count: z.number() }))
      .optional(),
  }),
);

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["vibe", "help-tool"],
  aliases: [
    TOOL_HELP_ALIAS,
    "help",
    "h",
    "ai-tools",
    "tools:list",
    "list",
    "ls",
  ],
  title: "get.title" as const,
  titleShort: "get.titleShort" as const,
  description: "get.description" as const,
  icon: "help-circle",
  category: "ai",
  subCategory: "Tools",
  tags: ["get.tags.tools" as const],
  allowedRoles: [
    UserRole.PUBLIC,
    UserRole.CUSTOMER,
    UserRole.PARTNER_ADMIN,
    UserRole.PARTNER_EMPLOYEE,
    UserRole.ADMIN,
    UserRole.MCP_VISIBLE,
    UserRole.CLI_AUTH_BYPASS,
  ] as const,
  defaultAiPinned: [
    UserRole.PUBLIC,
    UserRole.CUSTOMER,
    UserRole.ADMIN,
  ] as const,
  cli: {
    firstCliArgKey: "query",
  },

  fields: customWidgetObject({
    render: HelpToolsWidget,
    noFormElement: true,
    usage: { request: "data", response: true } as const,
    children: {
      // === REQUEST FIELDS ===
      interactive: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "get.fields.interactive.label" as const,
        description: "get.fields.interactive.description" as const,
        schema: z.boolean().optional(),
        hiddenForPlatforms: [
          Platform.AI,
          Platform.MCP,
          Platform.CRON,
          Platform.REMOTE_SKILL,
          Platform.TRPC,
          Platform.NEXT_PAGE,
          Platform.NEXT_API,
          Platform.ELECTRON,
          Platform.FRAME,
        ],
      }),

      query: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "get.fields.query.label" as const,
        description: "get.fields.query.description" as const,
        placeholder: "get.fields.query.placeholder" as const,
        columns: 8,
        schema: z.string().optional(),
      }),

      category: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "get.fields.category.label" as const,
        description: "get.fields.category.description" as const,
        columns: 4,
        schema: z.string().optional(),
      }),

      subCategory: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "get.fields.category.label",
        description: "get.fields.category.description",
        schema: z.string().optional(),
        hiddenForPlatforms: [
          Platform.AI,
          Platform.MCP,
          Platform.CRON,
          Platform.REMOTE_SKILL,
        ],
      }),

      toolName: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "get.fields.toolName.label" as const,
        description: "get.fields.toolName.description" as const,
        columns: 4,
        schema: z.string().optional(),
      }),

      page: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "get.fields.page.label" as const,
        description: "get.fields.page.description" as const,
        columns: 3,
        schema: z
          .number()
          .int()
          .optional()
          .transform((v) => (v && v >= 1 ? v : undefined)),
      }),

      pageSize: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "get.fields.pageSize.label" as const,
        description: "get.fields.pageSize.description" as const,
        columns: 3,
        schema: z
          .number()
          .int()
          .max(1000)
          .optional()
          .transform((v) => (v && v >= 1 ? v : undefined)),
      }),

      includeProdOnly: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "get.fields.includeProdOnly.label" as const,
        description: "get.fields.includeProdOnly.description" as const,
        columns: 3,
        schema: z.boolean().optional(),
        userRoles: [UserRole.ADMIN],
        visibleFor: [UserPermissionRole.ADMIN],
        hiddenForPlatforms: [
          Platform.AI,
          Platform.MCP,
          Platform.CRON,
          Platform.REMOTE_SKILL,
        ],
      }),

      viewAsRole: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "get.fields.viewAsRole.label" as const,
        description: "get.fields.viewAsRole.description" as const,
        columns: 3,
        schema: z
          .enum([UserPermissionRole.PUBLIC, UserPermissionRole.CUSTOMER])
          .optional(),
        userRoles: [UserRole.ADMIN],
        visibleFor: [UserPermissionRole.ADMIN],
        hiddenForPlatforms: [
          Platform.AI,
          Platform.MCP,
          Platform.CRON,
          Platform.REMOTE_SKILL,
        ],
      }),

      instanceId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "get.fields.instanceId.label" as const,
        description: "get.fields.instanceId.description" as const,
        columns: 4,
        schema: z.string().optional(),
        userRoles: [UserRole.CUSTOMER, UserRole.ADMIN],
      }),

      statsFilter: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "get.fields.statsFilter.label" as const,
        description: "get.fields.statsFilter.description" as const,
        columns: 4,
        schema: z
          .enum([
            "all",
            "web",
            "pinned",
            "allowed",
            "webPinned",
            "hidden",
            "chat",
            "chatPinned",
            "chatHidden",
            "cliAllowed",
            "mcpPinned",
            "mcpAllowed",
          ])
          .optional(),
        hiddenForPlatforms: [
          Platform.AI,
          Platform.MCP,
          Platform.CRON,
          Platform.REMOTE_SKILL,
        ],
      }),

      catalogNavigation: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        hidden: true,
        label: "get.fields.statsFilter.label",
        schema: z.boolean().optional(),
      }),
      catalogCompanyId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        hidden: true,
        label: "admin.workspaces",
        schema: z.uuid().optional(),
      }),
      chatRootFolderId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        hidden: true,
        label: "get.fields.statsFilter.label",
        schema: z.enum(DefaultFolderId).optional(),
      }),
      chatFavoriteId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        hidden: true,
        label: "get.fields.statsFilter.label",
        schema: z.string().optional(),
      }),
      chatSkillId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        hidden: true,
        label: "get.fields.statsFilter.label",
        schema: z.string().optional(),
      }),

      // === RESPONSE FIELDS ===
      tools: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.tools.title" as const,
        schema: z.array(aiToolMetadataSchema),
      }),

      totalCount: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.totalCount.title" as const,
        schema: z.number(),
      }),

      matchedCount: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.matchedCount.title" as const,
        schema: z.number(),
      }),

      categories: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.categories.title" as const,
        schema: categoriesSchema.optional(),
      }),

      webCategories: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.categories.title",
        schema: categoriesSchema.optional(),
        hiddenForPlatforms: [
          Platform.AI,
          Platform.MCP,
          Platform.CRON,
          Platform.REMOTE_SKILL,
        ],
      }),

      navigationCategories: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.categories.title",
        schema: categoriesSchema.optional(),
      }),

      navigationPins: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "admin.workspaces",
        schema: z
          .object({ web: z.array(z.string()), chat: z.array(z.string()) })
          .optional(),
      }),

      aiAvailableToolIds: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "admin.workspaces",
        schema: z.array(z.string()).optional(),
      }),

      navigationScope: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "admin.workspaces",
        schema: z.string().optional(),
      }),

      adminCatalogDestinations: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "admin.workspaces",
        schema: z
          .record(
            z.string(),
            z.object({
              category: z.string(),
              subCategory: z.string().optional(),
              title: z.string().optional(),
            }),
          )
          .optional(),
        hiddenForPlatforms: [
          Platform.AI,
          Platform.MCP,
          Platform.CRON,
          Platform.REMOTE_SKILL,
          Platform.CLI,
          Platform.CLI_PACKAGE,
        ],
      }),
      libraryCatalog: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "admin.workspaces",
        schema: libraryCatalogSchema.optional(),
        hiddenForPlatforms: [
          Platform.AI,
          Platform.MCP,
          Platform.CRON,
          Platform.REMOTE_SKILL,
          Platform.CLI,
          Platform.CLI_PACKAGE,
        ],
      }),

      adminHomeTasks: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "taskHome.nextTasks",
        schema: adminHomeTasksSchema.optional(),
        visibleFor: [UserPermissionRole.ADMIN],
        hiddenForPlatforms: [
          Platform.AI,
          Platform.MCP,
          Platform.CRON,
          Platform.REMOTE_SKILL,
          Platform.CLI,
          Platform.CLI_PACKAGE,
        ],
      }),

      adminTaskSearch: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "admin.results",
        schema: z
          .object({
            query: z.string(),
            matches: z.record(z.string(), adminTaskSchema),
          })
          .optional(),
        visibleFor: [UserPermissionRole.ADMIN],
        hiddenForPlatforms: [
          Platform.AI,
          Platform.MCP,
          Platform.CRON,
          Platform.REMOTE_SKILL,
          Platform.CLI,
          Platform.CLI_PACKAGE,
        ],
      }),

      sidebarTools: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "catalog.navigation",
        schema: z
          .array(
            z.object({
              route: z.string(),
              title: z.string(),
              category: z.string(),
              subCategory: z.string().optional(),
            }),
          )
          .optional(),
        visibleFor: [UserPermissionRole.ADMIN],
        hiddenForPlatforms: [
          Platform.AI,
          Platform.MCP,
          Platform.CRON,
          Platform.REMOTE_SKILL,
          Platform.CLI,
          Platform.CLI_PACKAGE,
        ],
      }),

      adminCategoryLandings: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "admin.workspaces",
        schema: z
          .record(
            z.string(),
            z.object({
              description: z.string().optional(),
              heading: z.string().optional(),
              overview: z
                .object({
                  alias: z.string(),
                  scope: z.enum(["platform", "company"]),
                })
                .optional(),
              summary: z
                .object({
                  alias: z.string(),
                  scope: z.enum(["platform", "company"]),
                  args: z.record(z.string(), z.string()).optional(),
                  home: z.boolean().optional(),
                  homeArgs: z.record(z.string(), z.string()).optional(),
                  progressive: z.boolean().optional(),
                })
                .optional(),
              contextualActions: z.boolean().optional(),
              actions: z.array(
                z.object({ alias: z.string(), title: z.string() }),
              ),
              destinations: z.array(adminLandingLinkSchema),
              createActions: z.array(adminLandingLinkSchema),
              automations: z.array(adminLandingLinkSchema),
              automationCount: z.number(),
              developerCount: z.number(),
            }),
          )
          .optional(),
        visibleFor: [UserPermissionRole.ADMIN],
        hiddenForPlatforms: [
          Platform.AI,
          Platform.MCP,
          Platform.CRON,
          Platform.REMOTE_SKILL,
          Platform.CLI,
          Platform.CLI_PACKAGE,
        ],
      }),

      catalogOverview: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "catalog.overview",
        schema: z.string().optional(),
        visibleFor: [UserPermissionRole.ADMIN],
        hiddenForPlatforms: [
          Platform.AI,
          Platform.MCP,
          Platform.CRON,
          Platform.REMOTE_SKILL,
          Platform.CLI,
          Platform.CLI_PACKAGE,
        ],
      }),

      recordSearchTargets: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "catalog.findRecord",
        schema: z
          .array(
            z.object({
              alias: z.string(),
              field: z.string(),
              label: z.string(),
            }),
          )
          .optional(),
        visibleFor: [UserPermissionRole.ADMIN],
        hiddenForPlatforms: [
          Platform.AI,
          Platform.MCP,
          Platform.CRON,
          Platform.REMOTE_SKILL,
          Platform.CLI,
          Platform.CLI_PACKAGE,
        ],
      }),

      hint: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.hint.title" as const,
        schema: z.string().optional(),
      }),

      currentPlatform: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.platform.label" as const,
        schema: z.string().optional(),
        userRoles: [UserRole.ADMIN],
        hiddenForPlatforms: [Platform.AI],
      }),

      currentEnv: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.platform.label" as const,
        schema: z.enum(["development", "production"]).optional(),
        userRoles: [UserRole.ADMIN],
        hiddenForPlatforms: [Platform.AI],
      }),

      pinnedCount: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.pinnedCount.title" as const,
        schema: z.number().optional(),
      }),

      allowedCount: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.allowedCount.title" as const,
        schema: z.number().optional(),
      }),

      allAiToolIds: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.allowedCount.title" as const,
        schema: z.array(z.string()).optional(),
      }),

      skillPinnedDefault: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.pinnedCount.title" as const,
        schema: z.array(z.string()).nullable().optional(),
      }),

      skillAllowedDefault: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.allowedCount.title" as const,
        schema: z.array(z.string()).nullable().optional(),
      }),

      webPinnedCount: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.webPinnedCount.title" as const,
        schema: z.number().optional(),
      }),

      cliAllowedCount: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.allowedCount.title" as const,
        schema: z.number().optional(),
        userRoles: [UserRole.ADMIN],
      }),

      mcpPinnedCount: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.pinnedCount.title" as const,
        schema: z.number().optional(),
        userRoles: [UserRole.ADMIN],
      }),

      mcpAllowedCount: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.allowedCount.title" as const,
        schema: z.number().optional(),
        userRoles: [UserRole.ADMIN],
      }),

      currentPage: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.currentPage.title" as const,
        schema: z.number().optional(),
      }),

      effectivePageSize: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.effectivePageSize.title" as const,
        schema: z.number().optional(),
      }),

      totalPages: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.fields.totalPages.title" as const,
        schema: z.number().optional(),
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "get.errors.validation.title" as const,
      description: "get.errors.validation.description" as const,
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "get.errors.network.title" as const,
      description: "get.errors.network.description" as const,
    },
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "get.errors.unauthorized.title" as const,
      description: "get.errors.unauthorized.description" as const,
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "get.errors.forbidden.title" as const,
      description: "get.errors.forbidden.description" as const,
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "get.errors.notFound.title" as const,
      description: "get.errors.notFound.description" as const,
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "get.errors.server.title" as const,
      description: "get.errors.server.description" as const,
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "get.errors.unknown.title" as const,
      description: "get.errors.unknown.description" as const,
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "get.errors.unsavedChanges.title" as const,
      description: "get.errors.unsavedChanges.description" as const,
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "get.errors.conflict.title" as const,
      description: "get.errors.conflict.description" as const,
    },
  },

  successTypes: {
    title: "get.success.title" as const,
    description: "get.success.description" as const,
  },

  examples: {
    requests: {
      default: {},
      searchByName: { query: "search" },
      filterByCategory: { category: "ai", page: 1, pageSize: 50 },
      filterBySubCategory: { category: "Search", page: 1, pageSize: 50 },
      toolDetail: { toolName: "agent_search_brave_GET" },
    },
    responses: {
      default: {
        tools: [],
        totalCount: 85,
        matchedCount: 0,
        categories: [
          { name: "Chat", count: 42 },
          { name: "System", count: 18 },
        ],
        hint: "No params = list all tools + categories. Use query to search, category to filter, toolName to get full parameter schema.",
        currentPage: 1,
        effectivePageSize: 200,
        totalPages: 1,
      },
      searchResult: {
        tools: [
          {
            name: "Brave Search",
            title: "Brave Search",
            titleShort: "Brave",
            method: "GET",
            description: "Search the web using Brave Search API",
            category: "ai",
            tags: ["search", "web"],
            id: "agent_search_brave_GET",
            aliases: ["web-search"],
          },
        ],
        totalCount: 85,
        matchedCount: 1,
        currentPage: 1,
        effectivePageSize: 25,
        totalPages: 1,
      },
    },
  },
});

const endpoints = { GET } as const;
export default endpoints;

export type HelpGetRequestInput = typeof GET.types.RequestInput;
export type HelpGetRequestOutput = typeof GET.types.RequestOutput;
export type HelpGetResponseInput = typeof GET.types.ResponseInput;
export type HelpGetResponseOutput = typeof GET.types.ResponseOutput;
export type HelpToolMetadataSerialized = HelpGetResponseOutput["tools"][0];
export type HelpToolParameters = HelpToolMetadataSerialized["parameters"];
