/**
 * Provider daily-cap alert: compares today's ledger spend per capped provider
 * key with its daily cap and mails ops at 80% and 100%. Cron every 15 min.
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
  path: ["analytics", "api-reliability", "provider-cap-alert"],
  aliases: ["provider-cap-alert"],
  title: "capAlert.title" as const,
  titleShort: "capAlert.titleShort" as const,
  description: "capAlert.description" as const,
  category: "devTools",
  subCategory: "tasksMonitoring",
  icon: "bell",
  tags: ["tags.api" as const, "tags.reliability" as const],
  allowedRoles: [
    UserRole.ADMIN,
    UserRole.AI_TOOL_OFF,
    UserRole.MCP_OFF,
    UserRole.SKILL_OFF,
  ],
  fields: objectField(scopedTranslation, {
    type: WidgetType.CONTAINER,
    title: "capAlert.title" as const,
    description: "capAlert.description" as const,
    layoutType: LayoutType.GRID,
    columns: 12,
    usage: { response: true },
    children: {
      alertsSent: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "capAlert.alertsSent" as const,
        schema: z.number().int().min(0),
      }),
      providersChecked: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "capAlert.providersChecked" as const,
        schema: z.number().int().min(0),
      }),
    },
  }),
  errorTypes,
  successTypes: {
    title: "capAlert.success.title" as const,
    description: "capAlert.success.description" as const,
  },
  examples: {
    responses: { default: { alertsSent: 0, providersChecked: 1 } },
  },
});

export type ProviderCapAlertResponse = typeof POST.types.ResponseOutput;

const definitions = { POST };
export default definitions;
