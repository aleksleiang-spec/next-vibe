/**
 * Support thread cleanup: deletes threads attached to contact requests once
 * their retention window ends or the contact is resolved/closed. Runs daily
 * as a cron task; admins can trigger it by hand.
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

import { scopedTranslation } from "../../i18n";
import { SUPPORT_THREAD_CLEANUP_ALIAS } from "../constants";

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["contact", "thread-attachment", "cleanup"],
  aliases: [SUPPORT_THREAD_CLEANUP_ALIAS],
  title: "threadAttachment.cleanup.title" as const,
  titleShort: "threadAttachment.cleanup.titleShort" as const,
  description: "threadAttachment.cleanup.description" as const,
  category: "devTools",
  subCategory: "tasksCron",
  icon: "trash",
  tags: ["tags.helpSupport" as const],
  allowedRoles: [UserRole.ADMIN, UserRole.AI_TOOL_OFF],
  fields: objectField(scopedTranslation, {
    type: WidgetType.CONTAINER,
    title: "threadAttachment.cleanup.title" as const,
    description: "threadAttachment.cleanup.description" as const,
    layoutType: LayoutType.GRID,
    columns: 12,
    usage: { request: "data", response: true },
    children: {
      dryRun: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "threadAttachment.cleanup.dryRun.label" as const,
        description: "threadAttachment.cleanup.dryRun.description" as const,
        columns: 12,
        schema: z.boolean().optional().default(false),
      }),
      deleted: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "threadAttachment.cleanup.deleted" as const,
        schema: z.number().int(),
      }),
      due: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "threadAttachment.cleanup.due" as const,
        schema: z.number().int(),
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
    title: "threadAttachment.cleanup.success.title" as const,
    description: "threadAttachment.cleanup.success.description" as const,
  },
  examples: {
    requests: { default: { dryRun: false } },
    responses: { default: { deleted: 3, due: 3 } },
  },
});

export type SupportThreadCleanupRequestOutput = typeof POST.types.RequestOutput;
export type SupportThreadCleanupResponseOutput =
  typeof POST.types.ResponseOutput;

const definitions = { POST };
export default definitions;
