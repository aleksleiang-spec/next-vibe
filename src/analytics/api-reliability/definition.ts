/**
 * /v1 reliability report (admin): success rate, p50/p95 total and
 * first-token latency, per model, per API key and per failure class over a
 * time window. Source: v1_request_outcomes (one row per inference request).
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
import { lazyWidget } from "next-vibe/unified-ui/_shared/lazy-widget";
import { customWidgetObject } from "next-vibe/unified-ui/_shared/utils";
import {
  objectField,
  requestField,
  responseArrayField,
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import {
  V1_OUTCOME_REPORT_DEFAULT_HOURS,
  V1_OUTCOME_REPORT_MAX_HOURS,
  V1_OUTCOME_STATUSES,
  V1_REQUEST_OUTCOMES_ALIAS,
} from "@/v1/request-outcomes/constants";

import { scopedTranslation } from "./i18n";

const V1RequestOutcomesWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.V1RequestOutcomesWidget })),
);

export const errorTypes = {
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
    title: "errors.server.title" as const,
    description: "errors.server.description" as const,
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
} as const;

/** Milliseconds, or null when the group has no matching rows. */
const msSchema = z.number().nullable();

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["analytics", "api-reliability"],
  aliases: [V1_REQUEST_OUTCOMES_ALIAS, "v1-request-outcomes"],
  title: "get.title" as const,
  titleShort: "get.titleShort" as const,
  description: "get.description" as const,
  category: "analytics",
  subCategory: "Business",
  icon: "activity" as const,
  tags: ["tags.api" as const, "tags.reliability" as const],
  allowedRoles: [UserRole.ADMIN] as const,
  options: { formOptions: { autoSubmit: true, debounceMs: 300 } },
  fields: customWidgetObject({
    render: V1RequestOutcomesWidget,
    usage: { request: "data", response: true },
    children: {
      hours: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "get.hours" as const,
        schema: z.coerce
          .number()
          .int()
          .min(1)
          .max(V1_OUTCOME_REPORT_MAX_HOURS)
          .default(V1_OUTCOME_REPORT_DEFAULT_HOURS),
      }),
      since: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.since" as const,
        schema: z.string(),
      }),
      requests: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.totals.requests" as const,
        schema: z.number().int(),
      }),
      ok: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.totals.ok" as const,
        schema: z.number().int(),
      }),
      successRate: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.totals.successRate" as const,
        schema: z.number().nullable(),
      }),
      p50Ms: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.totals.p50Ms" as const,
        schema: msSchema,
      }),
      p95Ms: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.totals.p95Ms" as const,
        schema: msSchema,
      }),
      ttftP50Ms: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.totals.ttftP50Ms" as const,
        schema: msSchema,
      }),
      ttftP95Ms: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.totals.ttftP95Ms" as const,
        schema: msSchema,
      }),
      credits: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.totals.credits" as const,
        schema: z.number(),
      }),
      models: responseArrayField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        child: objectField(scopedTranslation, {
          type: WidgetType.CONTAINER,
          layoutType: LayoutType.GRID,
          usage: { response: true },
          children: {
            model: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.model" as const,
              schema: z.string(),
            }),
            provider: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.provider" as const,
              schema: z.string().nullable(),
            }),
            requests: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.requests" as const,
              schema: z.number().int(),
            }),
            successRate: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.successRate" as const,
              schema: z.number().nullable(),
            }),
            p50Ms: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.p50Ms" as const,
              schema: msSchema,
            }),
            p95Ms: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.p95Ms" as const,
              schema: msSchema,
            }),
            ttftP50Ms: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.ttftP50Ms" as const,
              schema: msSchema,
            }),
            ttftP95Ms: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.ttftP95Ms" as const,
              schema: msSchema,
            }),
            retries: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.retries" as const,
              schema: z.number().int(),
            }),
            topErrorClass: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.topErrorClass" as const,
              schema: z.string().nullable(),
            }),
            credits: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.credits" as const,
              schema: z.number(),
            }),
          },
        }),
      }),
      keys: responseArrayField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        child: objectField(scopedTranslation, {
          type: WidgetType.CONTAINER,
          layoutType: LayoutType.GRID,
          usage: { response: true },
          children: {
            apiKeyId: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.key" as const,
              schema: z.string().nullable(),
            }),
            keyLabel: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.key" as const,
              schema: z.string().nullable(),
            }),
            userId: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.user" as const,
              schema: z.string().nullable(),
            }),
            requests: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.requests" as const,
              schema: z.number().int(),
            }),
            successRate: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.successRate" as const,
              schema: z.number().nullable(),
            }),
            p50Ms: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.p50Ms" as const,
              schema: msSchema,
            }),
            p95Ms: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.p95Ms" as const,
              schema: msSchema,
            }),
            topErrorClass: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.topErrorClass" as const,
              schema: z.string().nullable(),
            }),
            credits: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.credits" as const,
              schema: z.number(),
            }),
          },
        }),
      }),
      errors: responseArrayField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        child: objectField(scopedTranslation, {
          type: WidgetType.CONTAINER,
          layoutType: LayoutType.GRID,
          usage: { response: true },
          children: {
            status: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.status" as const,
              schema: z.enum(V1_OUTCOME_STATUSES),
            }),
            errorClass: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.errorClass" as const,
              schema: z.string().nullable(),
            }),
            errorCode: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.errorCode" as const,
              schema: z.string().nullable(),
            }),
            count: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "get.columns.count" as const,
              schema: z.number().int(),
            }),
          },
        }),
      }),
    },
  }),
  errorTypes,
  successTypes: {
    title: "get.success.title" as const,
    description: "get.success.description" as const,
  },
  examples: {
    requests: { default: { hours: 24 } },
    responses: {
      default: {
        since: "2026-12-03T09:00:00.000Z",
        requests: 120,
        ok: 114,
        successRate: 0.966,
        p50Ms: 8600,
        p95Ms: 40500,
        ttftP50Ms: 1900,
        ttftP95Ms: 7400,
        credits: 950.5,
        models: [
          {
            model: "glm-5.3-uncensored",
            provider: "openuncensored",
            requests: 120,
            successRate: 0.966,
            p50Ms: 8600,
            p95Ms: 40500,
            ttftP50Ms: 1900,
            ttftP95Ms: 7400,
            retries: 2,
            topErrorClass: "stream_cut",
            credits: 950.5,
          },
        ],
        keys: [],
        errors: [
          {
            status: "cut",
            errorClass: "upstream_TypeError",
            errorCode: "upstream_error",
            count: 4,
          },
        ],
      },
    },
  },
});

export type V1RequestOutcomesGetRequest = typeof GET.types.RequestOutput;
export type V1RequestOutcomesGetResponse = typeof GET.types.ResponseOutput;

const endpoints = { GET };
export default endpoints;
