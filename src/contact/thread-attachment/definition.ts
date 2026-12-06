/**
 * Support Thread API Definition (admin)
 * GET /contact/thread-attachment
 *
 * Opens the thread a user attached to a contact request ("Send to support",
 * error reports): summary, full JSON export and Markdown transcript.
 * Attachments are deleted by support-thread-cleanup after the case.
 */

import { dateSchema } from "next-vibe/core/definition/common.schema";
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
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import { scopedTranslation } from "../i18n";
import { SUPPORT_THREAD_ALIAS } from "./constants";

const SupportThreadWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.SupportThreadWidget })),
);

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["contact", "thread-attachment"],
  aliases: [SUPPORT_THREAD_ALIAS],
  allowedRoles: [UserRole.ADMIN] as const,

  title: "threadAttachment.get.title" as const,
  titleShort: "threadAttachment.get.titleShort" as const,
  description: "threadAttachment.get.description" as const,
  icon: "help-circle",
  category: "messenger",
  subCategory: "Messages",
  tags: ["tags.helpSupport" as const],

  fields: customWidgetObject({
    render: SupportThreadWidget,
    usage: { request: "data", response: true } as const,
    children: {
      contactId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.UUID,
        label: "threadAttachment.get.contactId.label" as const,
        description: "threadAttachment.get.contactId.description" as const,
        columns: 12,
        schema: z.uuid(),
      }),

      attachmentId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "threadAttachment.get.response.attachmentId" as const,
        schema: z.uuid(),
      }),
      threadId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "threadAttachment.get.response.threadId" as const,
        schema: z.string(),
      }),
      rootFolderId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "threadAttachment.get.response.rootFolderId" as const,
        schema: z.enum(DefaultFolderId),
      }),
      title: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "threadAttachment.get.response.title" as const,
        schema: z.string(),
      }),
      messageCount: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "threadAttachment.get.response.messageCount" as const,
        schema: z.number().int().nonnegative(),
      }),
      createdAt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "threadAttachment.get.response.createdAt" as const,
        schema: dateSchema,
      }),
      expiresAt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "threadAttachment.get.response.expiresAt" as const,
        schema: dateSchema,
      }),
      json: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "threadAttachment.get.response.json" as const,
        schema: z.string(),
      }),
      jsonFilename: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "threadAttachment.get.response.jsonFilename" as const,
        schema: z.string(),
      }),
      markdown: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "threadAttachment.get.response.markdown" as const,
        schema: z.string(),
      }),
      markdownFilename: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "threadAttachment.get.response.markdownFilename" as const,
        schema: z.string(),
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "errors.validation.title" as const,
      description: "errors.validation.description" as const,
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "errors.network.title" as const,
      description: "errors.network.description" as const,
    },
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "errors.unauthorized.title" as const,
      description: "errors.unauthorized.description" as const,
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "errors.forbidden.title" as const,
      description: "errors.forbidden.description" as const,
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "errors.notFound.title" as const,
      description: "errors.notFound.description" as const,
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "errors.serverError.title" as const,
      description: "errors.serverError.description" as const,
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "errors.unknown.title" as const,
      description: "errors.unknown.description" as const,
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "errors.unsavedChanges.title" as const,
      description: "errors.unsavedChanges.description" as const,
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "errors.conflict.title" as const,
      description: "errors.conflict.description" as const,
    },
  },

  successTypes: {
    title: "threadAttachment.get.success.title" as const,
    description: "threadAttachment.get.success.description" as const,
  },

  examples: {
    requests: {
      default: { contactId: "7a1c2e9b-3f4d-4c5e-8a6b-9c0d1e2f3a4b" },
    },
    responses: {
      default: {
        attachmentId: "1b2c3d4e-5f60-4718-9a2b-3c4d5e6f7a8b",
        threadId: "550e8400-e29b-41d4-a716-446655440000",
        rootFolderId: DefaultFolderId.PRIVATE,
        title: "Image generation fails",
        messageCount: 6,
        createdAt: "2026-12-04T10:00:00.000Z",
        expiresAt: "2027-01-03T10:00:00.000Z",
        json: '{"format":"unbottled-thread-export","version":1}',
        jsonFilename: "thread-image-generation-fails-550e8400.json",
        markdown: "# Image generation fails",
        markdownFilename: "thread-image-generation-fails-550e8400.md",
      },
    },
  },
});

export type SupportThreadGetRequestOutput = typeof GET.types.RequestOutput;
export type SupportThreadGetResponseOutput = typeof GET.types.ResponseOutput;

const definitions = { GET };
export default definitions;
