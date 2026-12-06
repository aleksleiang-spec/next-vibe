/**
 * Chat Thread by ID API Definition
 * Defines endpoints for getting, updating, and deleting individual threads
 */

import { dateSchema } from "next-vibe/core/definition/common.schema";
import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
  EndpointErrorTypes,
  FieldDataType,
  LayoutType,
  Methods,
  WidgetType,
} from "next-vibe/core/definition/enums";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import { WidgetDataSchema } from "next-vibe/core/utils/json";
import { UserRole, UserRoleDB } from "next-vibe/identity/roles/enum";
import type { EmitEventNamed } from "next-vibe/realtime/core/structured-events";
import {
  objectField,
  requestField,
  requestResponseField,
  requestUrlPathParamsField,
  responseArrayOptionalField,
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import { ChatModelId } from "../../../ai-stream/models";
import { rootFolderIdOptions } from "../../config";
import {
  ThreadStatus,
  ThreadStatusOptions,
  ThreadStreamingState,
  ThreadStreamingStateDB,
} from "../../enum";
import { scopedTranslation } from "./i18n";

/**
 * Get Thread by ID Endpoint (GET)
 * Retrieves a specific thread by ID
 */
const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["vibe", "agent", "chat", "threads", "[threadId]"],
  allowedRoles: [UserRole.PUBLIC, UserRole.CUSTOMER, UserRole.ADMIN] as const,

  title: "get.title" as const,
  titleShort: "get.titleShort" as const,
  description: "get.description" as const,
  icon: "message-square",
  category: "ai",
  subCategory: "threadsManagement",
  tags: ["tags.threads" as const],

  fields: objectField(scopedTranslation, {
    type: WidgetType.CONTAINER,
    title: "get.container.title" as const,
    description: "get.container.description" as const,
    layoutType: LayoutType.STACKED,
    usage: { request: "data&urlPathParams", response: true },
    children: {
      // === URL PARAMETERS ===
      threadId: requestUrlPathParamsField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.ENTITY_PICKER,
        listEndpoint: async () => (await import("../definition")).default.GET,
        labelField: "title",
        label: "get.id.label" as const,
        description: "get.id.description" as const,
        columns: 12,
        schema: z.uuid(),
      }),

      // === RESPONSE ===
      // Note: threadId is already known from the URL param, not repeated here
      userId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.thread.userId.content" as const,
        schema: z.uuid().nullable(),
      }),
      title: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.thread.threadTitle.content" as const,
        schema: z.string(),
      }),
      folderId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.thread.folderId.content" as const,
        schema: z.uuid().nullable(),
      }),
      status: responseField(scopedTranslation, {
        type: WidgetType.BADGE,
        text: "get.response.thread.status.content" as const,
        schema: z.enum(ThreadStatus),
      }),
      defaultModel: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.thread.defaultModel.content" as const,
        schema: z.string().nullable(),
      }),
      defaultSkill: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.thread.defaultTone.content" as const,
        schema: z.string().nullable(),
      }),
      systemPrompt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.thread.systemPrompt.content" as const,
        schema: z.string().nullable(),
      }),
      pinned: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.thread.pinned.content" as const,
        schema: z.boolean(),
      }),
      archived: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.thread.archived.content" as const,
        schema: z.boolean(),
      }),
      tags: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.thread.tags.content" as const,
        schema: z.array(z.string()),
      }),
      description: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.thread.preview.content" as const,
        schema: z.string().nullable(),
      }),
      metadata: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.thread.metadata.content" as const,
        schema: z.record(z.string(), WidgetDataSchema),
      }),
      createdAt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.thread.createdAt.content" as const,
        schema: dateSchema,
      }),
      updatedAt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.thread.updatedAt.content" as const,
        schema: dateSchema,
      }),
      leadId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.thread.leadId.content" as const,
        schema: z.uuid().nullable(),
      }),
      rootFolderId: requestResponseField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "get.rootFolderId.label" as const,
        description: "get.rootFolderId.description" as const,
        columns: 6,
        options: rootFolderIdOptions,
        schema: z.enum(DefaultFolderId),
      }),
      rolesView: responseArrayOptionalField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        child: responseField(scopedTranslation, {
          type: WidgetType.TEXT,
          schema: z.enum(UserRoleDB),
        }),
      }),
      rolesEdit: responseArrayOptionalField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        child: responseField(scopedTranslation, {
          type: WidgetType.TEXT,
          schema: z.enum(UserRoleDB),
        }),
      }),
      rolesPost: responseArrayOptionalField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        child: responseField(scopedTranslation, {
          type: WidgetType.TEXT,
          schema: z.enum(UserRoleDB),
        }),
      }),
      rolesModerate: responseArrayOptionalField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        child: responseField(scopedTranslation, {
          type: WidgetType.TEXT,
          schema: z.enum(UserRoleDB),
        }),
      }),
      rolesAdmin: responseArrayOptionalField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        child: responseField(scopedTranslation, {
          type: WidgetType.TEXT,
          schema: z.enum(UserRoleDB),
        }),
      }),
      published: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.thread.published.content" as const,
        schema: z.boolean(),
      }),
      streamingState: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.thread.streamingState.content" as const,
        schema: z.enum(ThreadStreamingStateDB),
        hidden: true,
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "get.errors.validation.title",
      description: "get.errors.validation.description",
    },
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "get.errors.unauthorized.title",
      description: "get.errors.unauthorized.description",
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "get.errors.forbidden.title",
      description: "get.errors.forbidden.description",
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "get.errors.notFound.title",
      description: "get.errors.notFound.description",
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "get.errors.server.title",
      description: "get.errors.server.description",
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "get.errors.network.title",
      description: "get.errors.network.description",
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "get.errors.unknown.title",
      description: "get.errors.unknown.description",
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "get.errors.unsavedChanges.title",
      description: "get.errors.unsavedChanges.description",
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "get.errors.conflict.title",
      description: "get.errors.conflict.description",
    },
  },

  successTypes: {
    title: "get.success.title",
    description: "get.success.description",
  },

  // Route to client (localStorage) for incognito threads - caller passes rootFolderId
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
        userId: "660e8400-e29b-41d4-a716-446655440000",
        title: "My Chat Thread",
        folderId: null,
        status: ThreadStatus.ACTIVE,
        defaultModel: "gpt-4o",
        defaultSkill: "professional",
        systemPrompt: null,
        pinned: false,
        archived: false,
        tags: [],
        description: "Hello, how can I help you?",
        metadata: {},
        createdAt: "2024-01-15T10:00:00.000Z",
        updatedAt: "2024-01-15T10:00:00.000Z",
        leadId: null,
        rootFolderId: DefaultFolderId.PRIVATE,
        rolesView: null,
        rolesEdit: null,
        rolesPost: null,
        rolesModerate: null,
        rolesAdmin: null,
        published: false,
        streamingState: ThreadStreamingState.IDLE,
      },
    },
  },
});

// This op owns its `thread-updated` event. `requestFields` carry the edits the
// user submitted; `fields: ["updatedAt"]` adds the new timestamp. The client
// onEvent merges those into the matching thread in the sidebar list cache;
// remoteEvent relays the same edit cross-instance, where the route's
// onRemoteEvent re-applies the update. The thread id rides on urlPathParams.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
// oxlint-disable-next-line no-explicit-any
/**
 * Update Thread Endpoint (PATCH)
 * Updates an existing thread
 */
const { PATCH } = createEndpoint({
  scopedTranslation,
  method: Methods.PATCH,
  path: ["vibe", "agent", "chat", "threads", "[threadId]"],
  allowedRoles: [UserRole.PUBLIC, UserRole.CUSTOMER, UserRole.ADMIN] as const,

  title: "patch.title" as const,
  titleShort: "patch.titleShort" as const,
  description: "patch.description" as const,
  icon: "message-square",
  category: "ai",
  subCategory: "threadsManagement",
  tags: ["tags.threads" as const],

  fields: objectField(scopedTranslation, {
    type: WidgetType.CONTAINER,
    title: "patch.container.title" as const,
    description: "patch.container.description" as const,
    layoutType: LayoutType.STACKED,
    usage: { request: "data&urlPathParams", response: true },
    children: {
      // === URL PARAMETERS ===
      threadId: requestUrlPathParamsField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.ENTITY_PICKER,
        listEndpoint: async () => (await import("../definition")).default.GET,
        labelField: "title",
        label: "patch.id.label" as const,
        description: "patch.id.description" as const,
        columns: 12,
        schema: z.uuid(),
      }),

      // === REQUEST DATA ===
      rootFolderId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "patch.rootFolderId.label" as const,
        description: "patch.rootFolderId.description" as const,
        columns: 6,
        options: rootFolderIdOptions,
        schema: z.enum(DefaultFolderId),
      }),

      // === UPDATE FIELDS ===
      title: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "patch.threadTitle.label" as const,
        description: "patch.threadTitle.description" as const,
        columns: 12,
        schema: z.string().min(1).max(255).optional(),
      }),
      // The model-authored one-line preview. Rides the cross-instance
      // thread-updated remoteEvent so a mirror thread gets the same description
      // the rename tool set on the origin (loop-remote: rename runs on the
      // executor; the caller's mirror must converge to the same preview).
      description: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXTAREA,
        label: "patch.threadTitle.label" as const,
        description: "patch.threadTitle.description" as const,
        columns: 12,
        schema: z.string().max(2000).nullish(),
      }),
      folderId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.UUID,
        label: "patch.folderId.label" as const,
        description: "patch.folderId.description" as const,
        columns: 6,
        schema: z.string().uuid().nullish(),
      }),
      status: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "patch.status.label" as const,
        description: "patch.status.description" as const,
        columns: 6,
        options: ThreadStatusOptions,
        schema: z.enum(ThreadStatus).optional(),
      }),
      defaultModel: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "patch.defaultModel.label" as const,
        description: "patch.defaultModel.description" as const,
        columns: 6,
        schema: z.enum(ChatModelId).nullable().optional(),
      }),
      defaultSkill: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "patch.defaultTone.label" as const,
        description: "patch.defaultTone.description" as const,
        columns: 6,
        schema: z.string().nullable().optional(),
      }),
      systemPrompt: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXTAREA,
        label: "patch.systemPrompt.label" as const,
        description: "patch.systemPrompt.description" as const,
        columns: 12,
        schema: z.string().optional(),
      }),
      pinned: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "patch.pinned.label" as const,
        description: "patch.pinned.description" as const,
        columns: 6,
        schema: z.boolean().optional(),
      }),
      archived: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "patch.archived.label" as const,
        description: "patch.archived.description" as const,
        columns: 6,
        schema: z.boolean().optional(),
      }),
      tags: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "patch.tags.label" as const,
        description: "patch.tags.description" as const,
        columns: 12,
        schema: z.array(z.string()).optional(),
      }),
      published: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "patch.published.label" as const,
        description: "patch.published.description" as const,
        columns: 6,
        schema: z.boolean().optional(),
      }),

      // === RESPONSE ===
      // Note: threadId already known from URL param, not repeated
      updatedAt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "patch.response.thread.updatedAt.content" as const,
        schema: dateSchema,
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "patch.errors.validation.title",
      description: "patch.errors.validation.description",
    },
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "patch.errors.unauthorized.title",
      description: "patch.errors.unauthorized.description",
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "patch.errors.forbidden.title",
      description: "patch.errors.forbidden.description",
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "patch.errors.notFound.title",
      description: "patch.errors.notFound.description",
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "patch.errors.server.title",
      description: "patch.errors.server.description",
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "patch.errors.network.title",
      description: "patch.errors.network.description",
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "patch.errors.unknown.title",
      description: "patch.errors.unknown.description",
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "patch.errors.unsavedChanges.title",
      description: "patch.errors.unsavedChanges.description",
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "patch.errors.conflict.title",
      description: "patch.errors.conflict.description",
    },
  },

  successTypes: {
    title: "patch.success.title",
    description: "patch.success.description",
  },

  // thread-updated is an owner action on a thread the caller manages; the channel
  // is keyed by threadId only (no rootFolderId in the cache key), so it rides the
  // owner's own user channel. Public-thread title changes reach viewers via the
  // folder-contents channel, which is keyed by rootFolderId and resolved.
  channel: { scope: "user" } as const,

  events: {
    "thread-updated": {
      remoteEvent: true as const,
      syncDomain: "threads" as const,
      operation: "merge" as const,
      allowedRoles: [UserRole.CUSTOMER, UserRole.ADMIN] as const,
      requestFields: [
        "title",
        "description",
        "folderId",
        "status",
        "rootFolderId",
      ] as const,
      responseFields: ["updatedAt"] as const,
      urlPathParamsFields: ["threadId"] as const,
      onEvent: async ({ requestData, responseData, urlPathParams, logger }) => {
        const threadId = urlPathParams.threadId;

        const rootFolderId = requestData.rootFolderId;
        const { apiClient } = await import("next-vibe/unified-ui/hooks/store");
        apiClient.updateEndpointData(
          (await import("../definition")).default.GET,
          logger,
          (old) => {
            if (!old?.success) {
              return old;
            }
            return {
              ...old,
              data: {
                ...old.data,
                threads: old.data.threads.map((thread) =>
                  thread.id === threadId
                    ? {
                        ...thread,
                        title: requestData.title ?? thread.title,
                        folderId: requestData.folderId ?? thread.folderId,
                        status: requestData.status ?? thread.status,
                        updatedAt: responseData.updatedAt ?? thread.updatedAt,
                      }
                    : thread,
                ),
              },
            };
          },
          { requestData: { rootFolderId, subFolderId: null } },
        );
      },
    },
  },

  // Route to client (localStorage) for incognito threads - caller passes rootFolderId
  useClientRoute: ({ data }) => data.rootFolderId === DefaultFolderId.INCOGNITO,

  examples: {
    urlPathParams: {
      default: { threadId: "550e8400-e29b-41d4-a716-446655440000" },
    },
    requests: {
      default: {
        rootFolderId: DefaultFolderId.PRIVATE,
        title: "Updated Thread Title",
        pinned: true,
      },
    },
    responses: {
      default: {
        updatedAt: "2024-01-15T10:00:00.000Z",
      },
    },
  },
});

/**
 * Delete Thread Endpoint (DELETE)
 * Deletes a thread by ID
 */
const { DELETE } = createEndpoint({
  scopedTranslation,
  method: Methods.DELETE,
  path: ["vibe", "agent", "chat", "threads", "[threadId]"],
  allowedRoles: [UserRole.PUBLIC, UserRole.CUSTOMER, UserRole.ADMIN] as const,

  title: "delete.title" as const,
  titleShort: "delete.titleShort" as const,
  description: "delete.description" as const,
  icon: "message-square",
  category: "ai",
  subCategory: "threadsManagement",
  tags: ["tags.threads" as const],

  fields: objectField(scopedTranslation, {
    type: WidgetType.CONTAINER,
    title: "delete.container.title" as const,
    description: "delete.container.description" as const,
    layoutType: LayoutType.STACKED,
    usage: { request: "data&urlPathParams", response: true },
    children: {
      // === URL PARAMETERS ===
      threadId: requestUrlPathParamsField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.ENTITY_PICKER,
        listEndpoint: async () => (await import("../definition")).default.GET,
        labelField: "title",
        label: "delete.id.label" as const,
        description: "delete.id.description" as const,
        columns: 12,
        schema: z.uuid(),
      }),

      // === RESPONSE ===
      // Note: threadId already known from URL param, not repeated
      userId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "delete.response.userId.content" as const,
        schema: z.uuid().nullable(),
      }),
      title: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "delete.response.title.content" as const,
        schema: z.string(),
      }),
      rootFolderId: requestResponseField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "delete.rootFolderId.label" as const,
        description: "delete.rootFolderId.description" as const,
        columns: 6,
        options: rootFolderIdOptions,
        schema: z.enum(DefaultFolderId),
      }),
      folderId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "delete.response.folderId.content" as const,
        schema: z.uuid().nullable(),
      }),
      status: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "delete.response.status.content" as const,
        schema: z.enum(ThreadStatus),
      }),
      description: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "delete.response.preview.content" as const,
        schema: z.string().nullable(),
      }),
      createdAt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "delete.response.createdAt.content" as const,
        schema: dateSchema,
      }),
      updatedAt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "delete.response.updatedAt.content" as const,
        schema: dateSchema,
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "delete.errors.validation.title",
      description: "delete.errors.validation.description",
    },
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "delete.errors.unauthorized.title",
      description: "delete.errors.unauthorized.description",
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "delete.errors.forbidden.title",
      description: "delete.errors.forbidden.description",
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "delete.errors.notFound.title",
      description: "delete.errors.notFound.description",
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "delete.errors.server.title",
      description: "delete.errors.server.description",
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "delete.errors.network.title",
      description: "delete.errors.network.description",
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "delete.errors.unknown.title",
      description: "delete.errors.unknown.description",
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "delete.errors.unsavedChanges.title",
      description: "delete.errors.unsavedChanges.description",
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "delete.errors.conflict.title",
      description: "delete.errors.conflict.description",
    },
  },

  successTypes: {
    title: "delete.success.title",
    description: "delete.success.description",
  },

  // Owner action on a managed thread; channel keyed by threadId only → the
  // owner's own user channel (see the PATCH channel note above).
  channel: { scope: "user" } as const,

  // This op owns its `thread-deleted` event. `requestFields: ["rootFolderId"]`
  // carries the sidebar bucket; the thread id rides on `urlPathParams.threadId`. The
  // client onEvent removes the thread from the sidebar list cache; remoteEvent
  // relays the delete cross-instance, where the route's onRemoteEvent removes it.
  events: {
    "thread-deleted": {
      remoteEvent: true as const,
      syncDomain: "threads" as const,
      operation: "merge" as const,
      allowedRoles: [UserRole.CUSTOMER, UserRole.ADMIN] as const,
      requestFields: ["rootFolderId"] as const,
      urlPathParamsFields: ["threadId"] as const,
      onEvent: async ({ requestData, urlPathParams, logger }) => {
        const threadId = urlPathParams.threadId;
        const { getAudioQueue } =
          await import("../../../ai-stream/stream/hooks/audio-queue");
        getAudioQueue(logger).discardThread(threadId);
        const { useAIStreamStore } =
          await import("../../../ai-stream/stream/hooks/store");
        useAIStreamStore.getState().clearThread(threadId);

        const rootFolderId = requestData.rootFolderId;
        const { apiClient } = await import("next-vibe/unified-ui/hooks/store");
        const threadsGet = (await import("../definition")).default.GET;
        // The payload has no folderId, and the threads list is cached per
        // folder: drop the thread from the root list AND every known
        // subfolder list of this root (a root-only update left deleted
        // subfolder threads in place). Uncached keys are a no-op.
        const foldersGet = (
          await import("../../folders/[rootFolderId]/definition")
        ).default.GET;
        const folders = apiClient.getEndpointData(foldersGet, logger, {
          urlPathParams: { rootFolderId },
        });
        const subFolderIds: (string | null)[] = [
          null,
          ...(folders?.success ? folders.data.folders.map((f) => f.id) : []),
        ];
        for (const subFolderId of subFolderIds) {
          apiClient.updateEndpointData(
            threadsGet,
            logger,
            (old) => {
              if (!old?.success) {
                return old;
              }
              const threads = old.data.threads.filter((t) => t.id !== threadId);
              if (threads.length === old.data.threads.length) {
                return old;
              }
              return {
                ...old,
                data: {
                  ...old.data,
                  threads,
                  totalCount: Math.max(0, old.data.totalCount - 1),
                },
              };
            },
            { requestData: { rootFolderId, subFolderId } },
          );
        }
      },
    },
  },

  // Route to client (localStorage) for incognito threads - caller passes rootFolderId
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
        userId: "660e8400-e29b-41d4-a716-446655440000",
        title: "My Chat Thread",
        rootFolderId: DefaultFolderId.PRIVATE,
        folderId: null,
        status: ThreadStatus.ACTIVE,
        description: "Hello, how can I help you?",
        createdAt: "2024-01-15T10:00:00.000Z",
        updatedAt: "2024-01-15T10:00:00.000Z",
      },
    },
  },
});

// Extract types
export type ThreadGetRequestInput = typeof GET.types.RequestInput;
export type ThreadGetRequestOutput = typeof GET.types.RequestOutput;
export type ThreadGetResponseInput = typeof GET.types.ResponseInput;
export type ThreadGetResponseOutput = typeof GET.types.ResponseOutput;
export type ThreadGetUrlParamsTypeOutput = typeof GET.types.UrlVariablesOutput;

export type ThreadPatchRequestInput = typeof PATCH.types.RequestInput;
export type ThreadPatchRequestOutput = typeof PATCH.types.RequestOutput;
export type ThreadPatchResponseInput = typeof PATCH.types.ResponseInput;
export type ThreadPatchResponseOutput = typeof PATCH.types.ResponseOutput;
export type ThreadPatchUrlParamsTypeOutput =
  typeof PATCH.types.UrlVariablesOutput;

export type ThreadDeleteRequestInput = typeof DELETE.types.UrlVariablesInput;
export type ThreadDeleteRequestOutput = typeof DELETE.types.UrlVariablesOutput;
export type ThreadDeleteResponseInput = typeof DELETE.types.ResponseInput;
export type ThreadDeleteResponseOutput = typeof DELETE.types.ResponseOutput;
export type ThreadDeleteUrlParamsTypeOutput =
  typeof DELETE.types.UrlVariablesOutput;

/** Inferred payload of the `thread-updated` event (edits + updatedAt). */
export type ThreadUpdatedEventPayload =
  (typeof PATCH.types.EventResponsePayloads)["thread-updated"];
/** Inferred payload of the `thread-deleted` event (rootFolderId). */
export type ThreadDeletedEventPayload =
  (typeof DELETE.types.EventResponsePayloads)["thread-deleted"];

/** Typed emit callback for the threads/[threadId] PATCH channel. */
export type ThreadsByIdPatchWsEmit = EmitEventNamed<
  (typeof PATCH)["types"]["EventResponsePayloads"],
  (typeof PATCH)["types"]["EventRequestPayloads"],
  (typeof PATCH)["types"]["EventEmitUrlPayloads"],
  (typeof PATCH)["types"]["EventPayloadTypes"]
>;

/** Typed emit callback for the threads/[threadId] DELETE channel. */
export type ThreadsByIdDeleteWsEmit = EmitEventNamed<
  (typeof DELETE)["types"]["EventResponsePayloads"],
  (typeof DELETE)["types"]["EventRequestPayloads"],
  (typeof DELETE)["types"]["EventEmitUrlPayloads"],
  (typeof DELETE)["types"]["EventPayloadTypes"]
>;

const definitions = { GET, PATCH, DELETE };
export default definitions;
