/**
 * Growth experiments daily report (GET): cumulative arm summaries, statistical
 * SRM/lift/guardrail checks, pack revenue/refund rollups, and daily UTC rows
 * across active server-side experiments and historical v1 pilots.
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

import {
  DEFAULT_EXPERIMENTS_STARTED_AT,
  EXPERIMENTS_REPORT_ALIAS,
  GROWTH_EXPERIMENT_IDS,
} from "./constants";
import {
  ExperimentFilter,
  ExperimentFilterOptions,
  ExperimentGateStatus,
} from "./enum";
import { scopedTranslation } from "./i18n";

const ExperimentsReportWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.ExperimentsReportWidget })),
);

const armMetricsSchema = z.object({
  rawExposed: z.number().int(),
  humanExposed: z.number().int(),
  humanCrossovers: z.number().int(),
  preExistingAccounts: z.number().int(),
  clickedCta24h: z.number().int(),
  clickedCtaObs: z.number().int(),
  humanMature24h: z.number().int(),
  usedModel24h: z.number().int(),
  usedAnyModel24h: z.number().int(),
  stampedChat24h: z.number().int(),
  usedModelObs: z.number().int(),
  signedUp24hObs: z.number().int(),
  signedUpObs: z.number().int(),
  humanMature7d: z.number().int(),
  signedUp7d: z.number().int(),
  humanMature30d: z.number().int(),
  firstPaid30d: z.number().int(),
  paidObs: z.number().int(),
  packBuyers7d: z.number().int(),
  packBuyersObs: z.number().int(),
  packRefundedObs: z.number().int(),
  packGrossRevenueUsd: z.number(),
  packRefundedUsd: z.number(),
  packNetRevenueUsd: z.number(),
  packNetRevenue7dUsd: z.number(),
});

const comparisonSchema = z.object({
  rawSrmPValue: z.number(),
  humanSrmPValue: z.number(),
  srmAlert: z.boolean(),
  crossoverRate: z.number(),
  crossoverAlert: z.boolean(),
  guardrailAlert: z.boolean(),
  guardrailDelta: z.number().nullable(),
  primaryMetric: z.enum(["usedModel24h", "signedUp7d", "netPackRevenue7dUsd"]),
  controlDenominator: z.number().int(),
  treatmentDenominator: z.number().int(),
  controlEvents: z.number().int(),
  treatmentEvents: z.number().int(),
  controlRate: z.number().nullable(),
  treatmentRate: z.number().nullable(),
  absoluteLift: z.number().nullable(),
  relativeLift: z.number().nullable(),
  ci95Low: z.number().nullable(),
  ci95High: z.number().nullable(),
  gateStatus: z.enum(ExperimentGateStatus),
});

const experimentSummarySchema = z.object({
  experiment: z.enum(GROWTH_EXPERIMENT_IDS),
  control: armMetricsSchema,
  treatment: armMetricsSchema,
  comparison: comparisonSchema,
});

const dailyRowSchema = z.object({
  day: z.string(),
  experiment: z.enum(GROWTH_EXPERIMENT_IDS),
  variant: z.enum(["control", "treatment"]),
  rawExposed: z.number().int(),
  humanExposed: z.number().int(),
  ctaClicks: z.number().int(),
  usedModel24h: z.number().int(),
  stampedChat24h: z.number().int(),
  signedUp: z.number().int(),
  packBuyers: z.number().int(),
  packNetRevenueUsd: z.number(),
});

const exampleArm = {
  rawExposed: 50,
  humanExposed: 44,
  humanCrossovers: 0,
  preExistingAccounts: 2,
  clickedCta24h: 12,
  clickedCtaObs: 14,
  humanMature24h: 31,
  usedModel24h: 5,
  usedAnyModel24h: 9,
  stampedChat24h: 7,
  usedModelObs: 8,
  signedUp24hObs: 5,
  signedUpObs: 5,
  humanMature7d: 0,
  signedUp7d: 0,
  humanMature30d: 0,
  firstPaid30d: 0,
  paidObs: 2,
  packBuyers7d: 0,
  packBuyersObs: 0,
  packRefundedObs: 0,
  packGrossRevenueUsd: 0,
  packRefundedUsd: 0,
  packNetRevenueUsd: 0,
  packNetRevenue7dUsd: 0,
};

const exampleResponse = {
  startedAt: DEFAULT_EXPERIMENTS_STARTED_AT,
  queriedAt: "2026-12-04T15:00:00.000Z",
  experiments: [
    {
      experiment: "model-starter-v1" as const,
      control: { ...exampleArm, rawExposed: 39, humanExposed: 37 },
      treatment: exampleArm,
      comparison: {
        rawSrmPValue: 0.244,
        humanSrmPValue: 0.437,
        srmAlert: false,
        crossoverRate: 0,
        crossoverAlert: false,
        guardrailAlert: false,
        guardrailDelta: null,
        primaryMetric: "usedModel24h" as const,
        controlDenominator: 23,
        treatmentDenominator: 31,
        controlEvents: 5,
        treatmentEvents: 5,
        controlRate: 0.217,
        treatmentRate: 0.161,
        absoluteLift: -0.056,
        relativeLift: -0.258,
        ci95Low: -0.276,
        ci95High: 0.148,
        gateStatus: ExperimentGateStatus.UNDERPOWERED,
      },
    },
  ],
  daily: [
    {
      day: "2026-11-28",
      experiment: "model-starter-v1" as const,
      variant: "control" as const,
      rawExposed: 9,
      humanExposed: 7,
      ctaClicks: 2,
      usedModel24h: 1,
      stampedChat24h: 1,
      signedUp: 0,
      packBuyers: 0,
      packNetRevenueUsd: 0,
    },
  ],
};

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["leads", "analytics", "experiments"],
  aliases: [EXPERIMENTS_REPORT_ALIAS],
  title: "get.title",
  titleShort: "get.titleShort",
  description: "get.description",
  category: "leads",
  subCategory: "Analytics",
  icon: "bar-chart",
  tags: ["tags.leads", "tags.analytics", "tags.experiments"],
  allowedRoles: [UserRole.ADMIN],

  options: {
    formOptions: {
      autoSubmit: true,
      debounceMs: 300,
    },
  },

  fields: customWidgetObject({
    usage: { request: "data", response: true },
    render: ExperimentsReportWidget,
    children: {
      experiment: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "get.fields.experiment.label",
        description: "get.fields.experiment.description",
        options: ExperimentFilterOptions,
        columns: 6,
        schema: z.enum(ExperimentFilter).default(ExperimentFilter.ALL),
      }),
      startedAt: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "get.fields.startedAt.label",
        description: "get.fields.startedAt.description",
        columns: 6,
        schema: z
          .string()
          .refine((val) => !Number.isNaN(Date.parse(val)), {
            message: "Invalid ISO-8601 date",
          })
          .default(DEFAULT_EXPERIMENTS_STARTED_AT),
      }),
      startedAtUsed: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.startedAt",
        schema: z.string(),
      }),
      queriedAt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.queriedAt",
        schema: z.string(),
      }),
      experiments: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.experiments",
        schema: z.array(experimentSummarySchema),
      }),
      daily: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.daily",
        schema: z.array(dailyRowSchema),
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "get.errors.unauthorized.title",
      description: "get.errors.unauthorized.description",
    },
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "get.errors.validation.title",
      description: "get.errors.validation.description",
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "get.errors.server.title",
      description: "get.errors.server.description",
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "get.errors.unknown.title",
      description: "get.errors.unknown.description",
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "get.errors.network.title",
      description: "get.errors.network.description",
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "get.errors.forbidden.title",
      description: "get.errors.forbidden.description",
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "get.errors.notFound.title",
      description: "get.errors.notFound.description",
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

  examples: {
    requests: {
      default: {
        experiment: ExperimentFilter.ALL,
        startedAt: DEFAULT_EXPERIMENTS_STARTED_AT,
      },
    },
    responses: {
      default: {
        startedAtUsed: exampleResponse.startedAt,
        queriedAt: exampleResponse.queriedAt,
        experiments: exampleResponse.experiments,
        daily: exampleResponse.daily,
      },
    },
  },
});

export type ExperimentsReportRequestInput = typeof GET.types.RequestInput;
export type ExperimentsReportRequestOutput = typeof GET.types.RequestOutput;
export type ExperimentsReportResponseOutput = typeof GET.types.ResponseOutput;

const definitions = { GET };
export default definitions;
