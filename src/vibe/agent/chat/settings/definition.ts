/**
 * Chat Settings API Definition
 * Defines endpoints for managing user chat settings
 */

import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
  EndpointErrorTypes,
  FieldDataType,
  Methods,
  WidgetType,
} from "next-vibe/core/definition/enums";
import { UserRole } from "next-vibe/identity/roles/enum";
import { lazyWidget } from "next-vibe/unified-ui/_shared/lazy-widget";
import { customWidgetObject } from "next-vibe/unified-ui/_shared/utils";
import {
  backButton,
  requestField,
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import { ChatModelId, ChatModelIdOptions } from "../../ai-stream/models";
import {
  sttLanguageSchema,
  ttsLanguageSchema,
} from "../../shared/speech-language";
import { SearchProviderDB, SearchProviderOptions } from "../../web-search/enum";
import { ViewMode, ViewModeDB, ViewModeOptions } from "../enum";
import {
  CHAT_SETTINGS_GET_ALIAS,
  CHAT_SETTINGS_UPDATE_ALIAS,
  DEFAULT_TURN_CREDIT_LIMIT,
  DEFAULT_TURN_STEP_LIMIT,
  turnCreditLimitSchema,
  turnStepLimitSchema,
} from "./constants";
import {
  DetailsDisplay,
  DetailsDisplayDB,
  DetailsDisplaySelectableDB,
  DetailsDisplaySelectableOptions,
} from "./enum";
import { scopedTranslation } from "./i18n";
import {
  toolPreferencePatchSchema,
  toolPreferencesSchema,
} from "./tool-preferences";

const ChatSettingsWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.ChatSettingsWidget })),
);

/**
 * Get Chat Settings Endpoint (GET)
 * Retrieves current user's chat settings
 */
const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["vibe", "agent", "chat", "settings"],
  allowedRoles: [UserRole.CUSTOMER, UserRole.ADMIN] as const,
  defaultWebPinned: [UserRole.CUSTOMER, UserRole.ADMIN] as const,
  allowedClientRoles: [UserRole.PUBLIC] as const,

  title: "get.title" as const,
  titleShort: "get.titleShort" as const,
  description: "get.description" as const,
  icon: "settings" as const,
  category: "ai",
  subCategory: "chatSettings",
  tags: ["tags.settings" as const],

  aliases: [CHAT_SETTINGS_GET_ALIAS],

  fields: customWidgetObject({
    render: ChatSettingsWidget,
    noFormElement: true,
    usage: { request: "data", response: true } as const,
    children: {
      backButton: backButton(scopedTranslation, {
        usage: { response: true },
      }),
      section: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "get.fields.section.label" as const,
        hidden: true,
        columns: 12,
        schema: z.enum(["automation"]).optional(),
      }),
      selectedModel: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.enum(ChatModelId).nullish(),
      }),
      selectedSkill: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.string(),
      }),
      activeFavoriteId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.string().nullable(),
      }),
      ttsAutoplay: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.boolean(),
      }),
      ttsLanguage: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: ttsLanguageSchema.optional(),
      }),
      sttLanguage: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: sttLanguageSchema.optional(),
      }),
      viewMode: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.enum(ViewModeDB),
      }),
      detailsDisplay: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.enum(DetailsDisplayDB).default(DetailsDisplay.AUTO),
      }),

      turnStepLimit: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: turnStepLimitSchema.default(DEFAULT_TURN_STEP_LIMIT),
      }),
      turnCreditLimit: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: turnCreditLimitSchema.default(DEFAULT_TURN_CREDIT_LIMIT),
      }),

      // Preferred web search provider. null = auto-detect
      searchProvider: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.enum(SearchProviderDB).nullable(),
      }),

      // Coding agent provider (admin-only). null = "claude-code"
      codingAgent: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z
          .enum(["claude-code", "open-code", "next-vibe-coder"])
          .nullable(),
      }),

      // Dreaming pulse settings
      dreamerEnabled: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.boolean(),
      }),
      dreamerFavoriteId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.string().nullable(),
      }),
      dreamerSchedule: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.string(),
      }),
      dreamerPrompt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.string().nullable(),
      }),

      // Autopilot pulse settings
      autopilotEnabled: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.boolean(),
      }),
      autopilotFavoriteId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.string().nullable(),
      }),
      autopilotSchedule: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.string(),
      }),
      autopilotPrompt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.string().nullable(),
      }),

      // Mama pulse settings (admin-only global heartbeat)
      mamaEnabled: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.boolean(),
      }),
      mamaSchedule: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.string(),
      }),
      mamaPrompt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.string().nullable(),
      }),

      // Web sidebar pinned tools (independent of AI pinnedTools on favorites)
      webPinnedTools: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.array(z.string()).nullable(),
      }),

      toolPreferences: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: toolPreferencesSchema.optional(),
      }),

      // Pulse folder UUIDs - null if the folder hasn't been created yet (task never enabled)
      dreamerSubFolderId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.string().uuid().nullable(),
      }),
      dreamerThreadCount: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.number().int(),
      }),
      autopilotSubFolderId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.string().uuid().nullable(),
      }),
      autopilotThreadCount: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.number().int(),
      }),

      // Pulse task IDs - null if not yet created. Use these for Run Now instead of derived IDs.
      dreamerTaskId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.string().nullable(),
      }),
      autopilotTaskId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: z.string().nullable(),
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
      get: {},
    },
    responses: {
      get: {
        selectedModel: ChatModelId.CLAUDE_SONNET_5_5,
        selectedSkill: "default",
        activeFavoriteId: null,
        ttsAutoplay: false,
        viewMode: ViewMode.LINEAR,
        detailsDisplay: DetailsDisplay.AUTO,
        searchProvider: null,
        codingAgent: null,
        turnStepLimit: DEFAULT_TURN_STEP_LIMIT,
        turnCreditLimit: DEFAULT_TURN_CREDIT_LIMIT,
        dreamerEnabled: false,
        dreamerFavoriteId: null,
        dreamerSchedule: "0 2 * * *",
        dreamerPrompt: null,
        autopilotEnabled: false,
        autopilotFavoriteId: null,
        autopilotSchedule: "0 8 * * 1-5",
        autopilotPrompt: null,
        mamaEnabled: false,
        mamaSchedule: "0 */4 * * *",
        mamaPrompt: null,
        dreamerSubFolderId: null,
        dreamerThreadCount: 0,
        autopilotSubFolderId: null,
        autopilotThreadCount: 0,
        dreamerTaskId: null,
        autopilotTaskId: null,
        webPinnedTools: null,
      },
    },
  },
});

/**
 * Update Chat Settings Endpoint (POST)
 * Creates or updates user's chat settings
 */
const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["vibe", "agent", "chat", "settings"],
  allowedRoles: [UserRole.CUSTOMER, UserRole.ADMIN] as const,
  allowedClientRoles: [UserRole.PUBLIC] as const,

  title: "post.title" as const,
  titleShort: "post.titleShort" as const,
  description: "post.description" as const,
  icon: "settings" as const,
  category: "ai",
  subCategory: "chatSettings",
  tags: ["tags.settings" as const],

  aliases: [CHAT_SETTINGS_UPDATE_ALIAS],

  fields: customWidgetObject({
    render: ChatSettingsWidget,
    noFormElement: true,
    usage: { request: "data" } as const,
    children: {
      backButton: backButton(scopedTranslation, {
        usage: { request: "data" },
      }),
      selectedModel: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "post.selectedModel.label" as const,
        options: ChatModelIdOptions,
        columns: 6,
        schema: z.enum(ChatModelId).optional(),
      }),
      selectedSkill: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "post.selectedSkill.label" as const,
        columns: 6,
        schema: z.string().optional(),
      }),
      activeFavoriteId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "post.activeFavoriteId.label" as const,
        columns: 6,
        schema: z.string().nullable().optional(),
      }),
      ttsAutoplay: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "post.ttsAutoplay.label" as const,
        columns: 12,
        schema: z.boolean().optional(),
      }),
      ttsLanguage: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "post.ttsLanguage",
        schema: ttsLanguageSchema.optional(),
      }),
      sttLanguage: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "post.sttLanguage",
        schema: sttLanguageSchema.optional(),
      }),
      viewMode: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "post.viewMode.label" as const,
        options: ViewModeOptions,
        columns: 6,
        schema: z.enum(ViewModeDB).optional(),
      }),
      detailsDisplay: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "post.detailsDisplay.label" as const,
        description: "post.detailsDisplay.description" as const,
        options: DetailsDisplaySelectableOptions,
        columns: 6,
        schema: z.enum(DetailsDisplaySelectableDB).optional(),
      }),
      turnStepLimit: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "post.turnStepLimit.label",
        description: "post.turnStepLimit.description",
        schema: turnStepLimitSchema.optional(),
      }),
      turnCreditLimit: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "post.turnCreditLimit.label",
        description: "post.turnCreditLimit.description",
        schema: turnCreditLimitSchema.optional(),
      }),
      // Preferred web search provider. null = auto-detect
      searchProvider: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "post.searchProvider.label" as const,
        description: "post.searchProvider.description" as const,
        columns: 6,
        options: SearchProviderOptions,
        schema: z.enum(SearchProviderDB).nullable().optional(),
      }),

      // Coding agent provider (admin-only). null = "claude-code" (default)
      codingAgent: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "post.codingAgent.label" as const,
        description: "post.codingAgent.description" as const,
        allowedRoles: [UserRole.ADMIN],
        columns: 6,
        options: [
          {
            value: "claude-code",
            label: "post.codingAgent.options.claudeCode" as const,
          },
          {
            value: "open-code",
            label: "post.codingAgent.options.openCode" as const,
          },
          {
            value: "next-vibe-coder",
            label: "post.codingAgent.options.nextVibeCoder" as const,
          },
        ],
        schema: z
          .enum(["claude-code", "open-code", "next-vibe-coder"])
          .nullable()
          .optional(),
      }),

      // Dreaming pulse settings
      dreamerEnabled: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "post.dreaming.toggle.label" as const,
        columns: 12,
        schema: z.boolean().optional(),
      }),
      dreamerFavoriteId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "post.dreaming.favoriteId.label" as const,
        columns: 6,
        schema: z.string().nullable().optional(),
      }),
      dreamerSchedule: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "post.dreaming.schedule.label" as const,
        columns: 6,
        schema: z.string().optional(),
      }),
      dreamerPrompt: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "post.dreaming.prompt.label" as const,
        columns: 12,
        schema: z.string().nullable().optional(),
      }),

      // Autopilot pulse settings
      autopilotEnabled: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "post.autopilot.toggle.label" as const,
        columns: 12,
        schema: z.boolean().optional(),
      }),
      autopilotFavoriteId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "post.autopilot.favoriteId.label" as const,
        columns: 6,
        schema: z.string().nullable().optional(),
      }),
      autopilotSchedule: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "post.autopilot.schedule.label" as const,
        columns: 6,
        schema: z.string().optional(),
      }),
      autopilotPrompt: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "post.autopilot.prompt.label" as const,
        columns: 12,
        schema: z.string().nullable().optional(),
      }),

      // Mama pulse settings (admin-only - global shared platform heartbeat)
      mamaEnabled: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "post.mama.toggle.label" as const,
        description: "post.mama.description" as const,
        allowedRoles: [UserRole.ADMIN],
        columns: 12,
        schema: z.boolean().optional(),
      }),
      mamaSchedule: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "post.mama.schedule.label" as const,
        allowedRoles: [UserRole.ADMIN],
        columns: 6,
        schema: z.string().optional(),
      }),
      mamaPrompt: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "post.mama.prompt.label" as const,
        allowedRoles: [UserRole.ADMIN],
        columns: 12,
        schema: z.string().nullable().optional(),
      }),

      // Web sidebar pinned tools (independent of AI pinnedTools on favorites)
      webPinnedTools: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        hidden: true,
        label: "post.webPinnedTools.label" as const,
        schema: z.array(z.string()).nullable().optional(),
      }),
      toolPreference: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.JSON,
        hidden: true,
        label: "post.webPinnedTools.label",
        schema: toolPreferencePatchSchema.optional(),
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "post.errors.validation.title" as const,
      description: "post.errors.validation.description" as const,
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "post.errors.network.title" as const,
      description: "post.errors.network.description" as const,
    },
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "post.errors.unauthorized.title" as const,
      description: "post.errors.unauthorized.description" as const,
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "post.errors.forbidden.title" as const,
      description: "post.errors.forbidden.description" as const,
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "post.errors.notFound.title" as const,
      description: "post.errors.notFound.description" as const,
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "post.errors.server.title" as const,
      description: "post.errors.server.description" as const,
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "post.errors.unknown.title" as const,
      description: "post.errors.unknown.description" as const,
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "post.errors.unsavedChanges.title" as const,
      description: "post.errors.unsavedChanges.description" as const,
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "post.errors.conflict.title" as const,
      description: "post.errors.conflict.description" as const,
    },
  },

  successTypes: {
    title: "post.success.title" as const,
    description: "post.success.description" as const,
  },

  examples: {
    requests: {
      update: {
        selectedModel: ChatModelId.CLAUDE_SONNET_5_5,
        ttsAutoplay: true,
      },
    },
  },
});

// Type exports for GET endpoint
export type ChatSettingsGetRequestInput = typeof GET.types.RequestInput;
export type ChatSettingsGetResponseOutput = typeof GET.types.ResponseOutput;

// Type exports for POST endpoint
export type ChatSettingsUpdateRequestInput = typeof POST.types.RequestInput;
export type ChatSettingsUpdateRequestOutput = typeof POST.types.RequestOutput;
export type ChatSettingsUpdateResponseOutput = typeof POST.types.ResponseOutput;
/**
 * A type alias, NOT an interface: this rides endpoint payloads (a favorite's /
 * skill's tool lists), so it must be assignable to `WidgetData`, whose record arm
 * is `{ [key: string]: WidgetData }`. TypeScript grants an implicit index
 * signature to object type aliases but never to interfaces, so an interface here
 * is unassignable at every erased payload boundary.
 */
// eslint-disable-next-line typescript/consistent-type-definitions, @typescript-eslint/consistent-type-definitions -- Must be a type alias, not an interface: only aliases get the implicit index signature that makes this assignable to WidgetData on an endpoint payload. See above.
export type ToolConfigItem = {
  toolId: string;
  requiresConfirmation: boolean;
};
const definitions = { GET, POST };
export default definitions;
