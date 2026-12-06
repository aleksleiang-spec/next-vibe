/**
 * Thread Orphan Sweep Endpoint Definition
 * Deletes stored files left behind by deleted chat threads. Run daily by cron
 * (tombstoned namespaces only); untracked namespaces need an explicit opt-in.
 */

import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
  EndpointErrorTypes,
  FieldDataType,
  LayoutType,
  Methods,
  WidgetType,
} from "next-vibe/core/definition/enums";
import { UserRole } from "next-vibe/identity/roles/enum";
import {
  objectField,
  requestField,
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import {
  THREAD_ORPHAN_MAX_NAMESPACES,
  THREAD_ORPHAN_MIN_AGE_DAYS,
} from "./constants";
import { scopedTranslation } from "./i18n";

const serverError = {
  title: "errors.server.title",
  description: "errors.server.description",
} as const;

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["vibe", "agent", "chat", "storage", "thread-orphan-sweep"],
  aliases: ["thread-orphan-sweep"],
  title: "post.title",
  titleShort: "post.titleShort",
  description: "post.description",
  category: "devTools",
  subCategory: "tasksCron",
  icon: "trash",
  tags: ["tags.maintenance"],
  allowedRoles: [UserRole.ADMIN, UserRole.AI_TOOL_OFF],
  // The cron runner owns the deadline and sends its cancellation signal.
  timeoutMs: 0,

  fields: objectField(scopedTranslation, {
    type: WidgetType.CONTAINER,
    title: "post.container.title",
    description: "post.container.description",
    layoutType: LayoutType.GRID,
    columns: 12,
    usage: { request: "data", response: true },
    children: {
      dryRun: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "post.fields.dryRun.label",
        description: "post.fields.dryRun.description",
        columns: 3,
        schema: z.boolean().default(true),
      }),
      includeUntracked: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "post.fields.includeUntracked.label",
        description: "post.fields.includeUntracked.description",
        columns: 3,
        schema: z.boolean().default(false),
      }),
      minAgeDays: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "post.fields.minAgeDays.label",
        description: "post.fields.minAgeDays.description",
        columns: 3,
        schema: z.coerce
          .number()
          .int()
          .min(1)
          .max(3650)
          .default(THREAD_ORPHAN_MIN_AGE_DAYS),
      }),
      maxNamespaces: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "post.fields.maxNamespaces.label",
        description: "post.fields.maxNamespaces.description",
        columns: 3,
        schema: z.coerce
          .number()
          .int()
          .min(1)
          .max(5000)
          .default(THREAD_ORPHAN_MAX_NAMESPACES),
      }),

      namespacesScanned: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.namespacesScanned",
        columns: 4,
        schema: z.number(),
      }),
      storedThreads: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.storedThreads",
        columns: 4,
        schema: z.number(),
      }),
      tombstonedOrphans: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.tombstonedOrphans",
        columns: 4,
        schema: z.number(),
      }),
      untrackedOrphans: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.untrackedOrphans",
        columns: 4,
        schema: z.number(),
      }),
      skipped: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.skipped",
        columns: 4,
        schema: z.number(),
      }),
      filesMatched: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.filesMatched",
        columns: 4,
        schema: z.number(),
      }),
      bytesMatched: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.bytesMatched",
        columns: 4,
        schema: z.number(),
      }),
      namespacesDeleted: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.namespacesDeleted",
        columns: 4,
        schema: z.number(),
      }),
      filesDeleted: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.filesDeleted",
        columns: 4,
        schema: z.number(),
      }),
      bytesDeleted: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.bytesDeleted",
        columns: 4,
        schema: z.number(),
      }),
      failed: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.failed",
        columns: 4,
        schema: z.number(),
      }),
      limitReached: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.limitReached",
        columns: 4,
        schema: z.boolean(),
      }),
      scanComplete: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.scanComplete",
        columns: 4,
        schema: z.boolean(),
      }),
      executionTimeMs: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.executionTimeMs",
        columns: 4,
        schema: z.number(),
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.UNAUTHORIZED]: serverError,
    [EndpointErrorTypes.FORBIDDEN]: serverError,
    [EndpointErrorTypes.SERVER_ERROR]: serverError,
    [EndpointErrorTypes.UNKNOWN_ERROR]: serverError,
    [EndpointErrorTypes.VALIDATION_FAILED]: serverError,
    [EndpointErrorTypes.NOT_FOUND]: serverError,
    [EndpointErrorTypes.CONFLICT]: serverError,
    [EndpointErrorTypes.NETWORK_ERROR]: serverError,
    [EndpointErrorTypes.UNSAVED_CHANGES]: serverError,
  },

  successTypes: {
    title: "post.success.title",
    description: "post.success.description",
  },

  examples: {
    requests: {
      default: {
        dryRun: true,
        includeUntracked: false,
        minAgeDays: THREAD_ORPHAN_MIN_AGE_DAYS,
        maxNamespaces: THREAD_ORPHAN_MAX_NAMESPACES,
      },
    },
    responses: {
      default: {
        namespacesScanned: 1372,
        storedThreads: 369,
        tombstonedOrphans: 2,
        untrackedOrphans: 120,
        skipped: 881,
        filesMatched: 640,
        bytesMatched: 410_000_000,
        namespacesDeleted: 0,
        filesDeleted: 0,
        bytesDeleted: 0,
        failed: 0,
        limitReached: false,
        scanComplete: true,
        executionTimeMs: 5200,
      },
    },
  },
});

export type ThreadOrphanSweepPostRequestOutput =
  typeof POST.types.RequestOutput;
export type ThreadOrphanSweepPostResponseOutput =
  typeof POST.types.ResponseOutput;

const definitions = { POST };
export default definitions;
