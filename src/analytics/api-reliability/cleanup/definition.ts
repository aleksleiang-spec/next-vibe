/**
 * /v1 outcome cleanup: deletes v1_request_outcomes rows past the retention
 * period. Runs daily as a cron task; admins can trigger it by hand.
 */

import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
  LayoutType,
  Methods,
  WidgetType,
} from "next-vibe/core/definition/enums";
import { UserRole } from "next-vibe/identity/roles/enum";
import {
  objectField,
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import { errorTypes } from "../definition";
import { scopedTranslation } from "../i18n";

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["analytics", "api-reliability", "cleanup"],
  aliases: ["api-reliability-cleanup"],
  title: "cleanup.title" as const,
  titleShort: "cleanup.titleShort" as const,
  description: "cleanup.description" as const,
  category: "devTools",
  subCategory: "tasksCron",
  icon: "trash",
  tags: ["tags.api" as const, "tags.reliability" as const],
  allowedRoles: [UserRole.ADMIN, UserRole.AI_TOOL_OFF],
  fields: objectField(scopedTranslation, {
    type: WidgetType.CONTAINER,
    title: "cleanup.title" as const,
    description: "cleanup.description" as const,
    layoutType: LayoutType.GRID,
    columns: 12,
    usage: { response: true },
    children: {
      deleted: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "cleanup.deleted" as const,
        schema: z.number().int(),
      }),
      retentionDays: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "cleanup.retentionDays" as const,
        schema: z.number().int(),
      }),
    },
  }),
  errorTypes,
  successTypes: {
    title: "cleanup.success.title" as const,
    description: "cleanup.success.description" as const,
  },
  examples: {
    responses: { default: { deleted: 1200, retentionDays: 90 } },
  },
});

export type ApiReliabilityCleanupResponse = typeof POST.types.ResponseOutput;

const definitions = { POST };
export default definitions;
