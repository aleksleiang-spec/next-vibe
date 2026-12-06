/**
 * Provider Costs Endpoint Definition
 * Settles recorded OpenRouter generation attempts: looks up the real cost of
 * attempts that ended without a streamed cost and marks which ones reached
 * the ledger. Run every 10 minutes by cron.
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

import { PROVIDER_ATTEMPT_BATCH_SIZE } from "./constants";
import { scopedTranslation } from "./i18n";

const serverError = {
  title: "errors.server.title",
  description: "errors.server.description",
} as const;

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["vibe", "agent", "ai-stream", "provider-costs"],
  aliases: ["provider-cost-settle"],
  title: "post.title",
  titleShort: "post.titleShort",
  description: "post.description",
  category: "devTools",
  subCategory: "tasksCron",
  icon: "receipt",
  tags: ["tags.billing"],
  allowedRoles: [UserRole.ADMIN, UserRole.AI_TOOL_OFF],

  fields: objectField(scopedTranslation, {
    type: WidgetType.CONTAINER,
    title: "post.container.title",
    description: "post.container.description",
    layoutType: LayoutType.GRID,
    columns: 12,
    usage: { request: "data", response: true },
    children: {
      batchSize: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "post.fields.batchSize.label",
        description: "post.fields.batchSize.description",
        columns: 6,
        schema: z.coerce
          .number()
          .int()
          .min(1)
          .max(500)
          .default(PROVIDER_ATTEMPT_BATCH_SIZE),
      }),
      dryRun: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "post.fields.dryRun.label",
        description: "post.fields.dryRun.description",
        columns: 6,
        schema: z.boolean().default(false),
      }),

      claimed: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.claimed",
        columns: 3,
        schema: z.number(),
      }),
      settled: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.settled",
        columns: 3,
        schema: z.number(),
      }),
      lookedUp: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.lookedUp",
        columns: 3,
        schema: z.number(),
      }),
      retrying: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.retrying",
        columns: 3,
        schema: z.number(),
      }),
      notFound: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.notFound",
        columns: 3,
        schema: z.number(),
      }),
      failed: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.failed",
        columns: 3,
        schema: z.number(),
      }),
      ledgered: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.ledgered",
        columns: 3,
        schema: z.number(),
      }),
      absorbedCostUsd: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.absorbedCostUsd",
        columns: 3,
        schema: z.number(),
      }),
      executionTimeMs: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.executionTimeMs",
        columns: 3,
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
        batchSize: PROVIDER_ATTEMPT_BATCH_SIZE,
        dryRun: true,
      },
    },
    responses: {
      default: {
        claimed: 12,
        settled: 9,
        lookedUp: 3,
        retrying: 1,
        notFound: 1,
        failed: 0,
        ledgered: 8,
        absorbedCostUsd: 0.0912,
        executionTimeMs: 940,
      },
    },
  },
});

export type ProviderCostsPostRequestOutput = typeof POST.types.RequestOutput;
export type ProviderCostsPostResponseOutput = typeof POST.types.ResponseOutput;

const definitions = { POST };
export default definitions;
