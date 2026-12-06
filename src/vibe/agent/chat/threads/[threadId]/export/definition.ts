/**
 * Thread Export API Definition
 * GET /agent/chat/threads/[threadId]/export
 *
 * One thread as structured JSON (messages, tool calls + results, models,
 * timestamps; secrets stripped) and as a readable Markdown transcript.
 * Private, shared and public threads export on the server with the caller's
 * view permission; incognito threads export in the browser (route-client).
 */

import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
  EndpointErrorTypes,
  FieldDataType,
  Methods,
  WidgetType,
} from "next-vibe/core/definition/enums";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import { UserRole } from "next-vibe/identity/roles/enum";
import { lazyWidget } from "next-vibe/unified-ui/_shared/lazy-widget";
import { customWidgetObject } from "next-vibe/unified-ui/_shared/utils";
import {
  requestField,
  requestUrlPathParamsField,
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import { THREAD_EXPORT_ALIAS } from "./constants";
import { scopedTranslation } from "./i18n";

const ThreadExportWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.ThreadExportWidget })),
);

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["vibe", "agent", "chat", "threads", "[threadId]", "export"],
  aliases: [THREAD_EXPORT_ALIAS],
  allowedRoles: [UserRole.PUBLIC, UserRole.CUSTOMER, UserRole.ADMIN] as const,

  title: "get.title" as const,
  titleShort: "get.titleShort" as const,
  description: "get.description" as const,
  icon: "download",
  category: "ai",
  subCategory: "threadsManagement",
  tags: ["tags.export" as const],

  fields: customWidgetObject({
    render: ThreadExportWidget,
    usage: { request: "data&urlPathParams", response: true } as const,
    children: {
      threadId: requestUrlPathParamsField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.ENTITY_PICKER,
        listEndpoint: async () =>
          (await import("../../definition")).default.GET,
        labelField: "title",
        label: "get.threadId.label" as const,
        description: "get.threadId.description" as const,
        columns: 12,
        schema: z.uuid(),
      }),
      rootFolderId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "get.rootFolderId.label" as const,
        description: "get.rootFolderId.description" as const,
        hidden: true,
        schema: z.enum(DefaultFolderId).optional(),
      }),

      title: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.title" as const,
        schema: z.string(),
      }),
      messageCount: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.messageCount" as const,
        schema: z.number().int().nonnegative(),
      }),
      json: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.json" as const,
        schema: z.string(),
      }),
      jsonFilename: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.jsonFilename" as const,
        schema: z.string(),
      }),
      markdown: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.markdown" as const,
        schema: z.string(),
      }),
      markdownFilename: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.markdownFilename" as const,
        schema: z.string(),
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "get.errors.validation.title" as const,
      description: "get.errors.validation.description" as const,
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
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "get.errors.network.title" as const,
      description: "get.errors.network.description" as const,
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

  // Incognito threads live only in this browser: export them client-side.
  useClientRoute: ({ data }) => data.rootFolderId === DefaultFolderId.INCOGNITO,

  examples: {
    urlPathParams: {
      default: { threadId: "550e8400-e29b-41d4-a716-446655440000" },
    },
    requests: {
      default: { rootFolderId: DefaultFolderId.PRIVATE },
    },
    responses: {
      default: {
        title: "Trip planning",
        messageCount: 2,
        json: '{"format":"unbottled-thread-export","version":1}',
        jsonFilename: "thread-trip-planning-550e8400.json",
        markdown: "# Trip planning",
        markdownFilename: "thread-trip-planning-550e8400.md",
      },
    },
  },
});

export type ThreadExportRequestOutput = typeof GET.types.RequestOutput;
export type ThreadExportResponseOutput = typeof GET.types.ResponseOutput;

const definitions = { GET };
export default definitions;
