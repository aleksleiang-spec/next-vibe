/**
 * Absorbed provider cost - Endpoint Definition
 * GET: per UTC day and provider, what providers billed for generation
 * attempts no user was charged for (stops before the first chunk, guard
 * resends, failed media jobs, uncharged embeddings), plus the models behind
 * it. Read-only. Client+server safe. No server imports.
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
  requestField,
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import { scopedTranslation } from "./i18n";

export const FINANCE_ABSORBED_COSTS_ALIAS = "finance-absorbed-costs" as const;
/** Day ranges offered in the widget; the request accepts 1..90. */
export const ABSORBED_RANGE_DAYS = [7, 14, 30] as const;

const AbsorbedCostsWidget = lazyWidget(() =>
  import("./widget").then(({ AbsorbedCostsWidget: Widget }) => ({
    default: Widget,
  })),
);

const validation = {
  title: "errors.validation.title",
  description: "errors.validation.description",
} as const;
const forbidden = {
  title: "errors.forbidden.title",
  description: "errors.forbidden.description",
} as const;
const serverError = {
  title: "errors.server.title",
  description: "errors.server.description",
} as const;

const dayRowSchema = z.object({
  day: z.iso.date(),
  apiProvider: z.string(),
  providerLabel: z.string(),
  absorbedUsd: z.number(),
  attempts: z.number().int().min(0),
  /** Absorbed share of every settled attempt's cost, percent; null at 0. */
  sharePct: z.number().nullable(),
  unsettledAttempts: z.number().int().min(0),
});

const modelRowSchema = z.object({
  apiProvider: z.string(),
  providerLabel: z.string(),
  modelId: z.string(),
  absorbedUsd: z.number(),
  attempts: z.number().int().min(0),
  sharePct: z.number().nullable(),
});

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["finance", "absorbed-costs"],
  aliases: [FINANCE_ABSORBED_COSTS_ALIAS],
  title: "title",
  titleShort: "titleShort",
  description: "description",
  icon: "wallet",
  category: "finance",
  subCategory: "Monitoring",
  tags: ["tag"],
  allowedRoles: [UserRole.ADMIN],
  options: {
    formOptions: { autoSubmit: true, debounceMs: 0 },
  },
  fields: customWidgetObject({
    render: AbsorbedCostsWidget,
    usage: { request: "data", response: true } as const,
    children: {
      days: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "fields.days.label",
        description: "fields.days.description",
        schema: z.coerce.number().int().min(1).max(90).default(14),
      }),
      windowFrom: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "response.windowFrom",
        schema: z.iso.date(),
      }),
      windowTo: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "response.windowTo",
        schema: z.iso.date(),
      }),
      totalAbsorbedUsd: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "response.totalAbsorbedUsd",
        schema: z.number(),
      }),
      totalAttempts: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "response.totalAttempts",
        schema: z.number().int().min(0),
      }),
      sharePct: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "response.sharePct",
        schema: z.number().nullable(),
      }),
      unsettledAttempts: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "response.unsettledAttempts",
        schema: z.number().int().min(0),
      }),
      daily: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "response.days",
        schema: z.array(dayRowSchema),
      }),
      models: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "response.models",
        schema: z.array(modelRowSchema),
      }),
    },
  }),
  errorTypes: {
    [EndpointErrorTypes.VALIDATION_FAILED]: validation,
    [EndpointErrorTypes.UNAUTHORIZED]: forbidden,
    [EndpointErrorTypes.FORBIDDEN]: forbidden,
    [EndpointErrorTypes.NOT_FOUND]: serverError,
    [EndpointErrorTypes.CONFLICT]: validation,
    [EndpointErrorTypes.UNSAVED_CHANGES]: validation,
    [EndpointErrorTypes.NETWORK_ERROR]: serverError,
    [EndpointErrorTypes.SERVER_ERROR]: serverError,
    [EndpointErrorTypes.UNKNOWN_ERROR]: serverError,
  },
  successTypes: { title: "success.title", description: "success.description" },
  examples: {
    requests: { default: { days: 14 } },
    responses: {
      default: {
        windowFrom: "2026-11-23",
        windowTo: "2026-12-06",
        totalAbsorbedUsd: 1.9512,
        totalAttempts: 412,
        sharePct: 4.7,
        unsettledAttempts: 38,
        daily: [
          {
            day: "2026-12-05",
            apiProvider: "openrouter",
            providerLabel: "OpenRouter",
            absorbedUsd: 0.2133,
            attempts: 51,
            sharePct: 5.1,
            unsettledAttempts: 0,
          },
        ],
        models: [
          {
            apiProvider: "openrouter",
            providerLabel: "OpenRouter",
            modelId: "kimi-k3",
            absorbedUsd: 0.8124,
            attempts: 97,
            sharePct: 6.2,
          },
        ],
      },
    },
  },
});

export type AbsorbedCostsRequest = typeof GET.types.RequestOutput;
export type AbsorbedCostsResponse = typeof GET.types.ResponseOutput;

const definitions = { GET } as const;
export default definitions;
