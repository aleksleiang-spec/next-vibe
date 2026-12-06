/**
 * Provider margin guard: the last closed UTC day of provider wallet spend vs.
 * ledger charges per provider, and recorded job cost plus absorbed attempt
 * cost vs. charged credits per model; mails hi@ (thea@ in copy) when any is
 * below 30% net. Every provider gets a reconcile line (wallet = ledger +
 * absorbed + unexplained). Daily cron (task.ts). Client+server safe.
 */

import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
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

import { financeErrorTypes } from "../error-types";
import { scopedTranslation } from "../i18n";

export const FINANCE_MARGIN_GUARD_ALIAS = "finance-margin-guard" as const;

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["finance", "margin-guard"],
  aliases: [FINANCE_MARGIN_GUARD_ALIAS],
  title: "marginGuard.title",
  titleShort: "marginGuard.titleShort",
  description: "marginGuard.description",
  icon: "shield",
  category: "finance",
  subCategory: "Monitoring",
  tags: ["tags.finance"],
  allowedRoles: [UserRole.ADMIN],
  fields: objectField(scopedTranslation, {
    type: WidgetType.CONTAINER,
    title: "marginGuard.title",
    description: "marginGuard.description",
    layoutType: LayoutType.GRID,
    columns: 12,
    usage: { request: "data", response: true },
    children: {
      dryRun: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "marginGuard.fields.dryRun.label",
        description: "marginGuard.fields.dryRun.description",
        columns: 12,
        schema: z.boolean().default(false),
      }),
      windowFrom: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "marginGuard.response.windowFrom",
        columns: 6,
        schema: z.string(),
      }),
      windowTo: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "marginGuard.response.windowTo",
        columns: 6,
        schema: z.string(),
      }),
      providersChecked: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "marginGuard.response.providersChecked",
        columns: 4,
        schema: z.number().int().min(0),
      }),
      modelsChecked: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "marginGuard.response.modelsChecked",
        columns: 4,
        schema: z.number().int().min(0),
      }),
      alertsSent: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "marginGuard.response.alertsSent",
        columns: 4,
        schema: z.number().int().min(0),
      }),
      belowTarget: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "marginGuard.response.belowTarget",
        columns: 12,
        schema: z.string(),
      }),
      reconcile: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "marginGuard.response.reconcile",
        columns: 12,
        schema: z.string(),
      }),
    },
  }),
  errorTypes: financeErrorTypes,
  successTypes: {
    title: "marginGuard.success.title",
    description: "marginGuard.success.description",
  },
  examples: {
    requests: { default: { dryRun: true } },
    responses: {
      default: {
        windowFrom: "2026-12-05T00:00:00.000Z",
        windowTo: "2026-12-06T00:00:00.000Z",
        providersChecked: 5,
        modelsChecked: 8,
        alertsSent: 0,
        belowTarget: "",
        reconcile:
          "Reconcile OpenRouter: wallet $41.20 = ledger $38.90 + absorbed $1.95 + unexplained $0.35 (0.8% of wallet)",
      },
    },
  },
});

export type FinanceMarginGuardRequest = typeof POST.types.RequestOutput;
export type FinanceMarginGuardResponse = typeof POST.types.ResponseOutput;

const definitions = { POST };
export default definitions;
