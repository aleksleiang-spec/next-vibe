/**
 * Landing pages report (GET): signups and first purchases per first landing
 * page, signup page or first model, locale prefix and query removed, for a
 * date range. Answers "which page converts".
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
import { AnalyticsRange } from "next-vibe/unified-ui/analytics/enum";
import { analyticsWindowFields } from "next-vibe/unified-ui/analytics/fields";
import {
  analyticsWindowSchema,
  kpiSchema,
} from "next-vibe/unified-ui/analytics/schema";
import { z } from "zod";

import { LANDING_PAGES_REPORT_ALIAS } from "./constants";
import { LandingPagesGroupBy, LandingPagesGroupByOptions } from "./enum";
import { scopedTranslation } from "./i18n";

const LandingPagesReportWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.LandingPagesReportWidget })),
);

const rowSchema = z.object({
  /** Page without locale prefix and query ("/story"), model id, or null */
  key: z.string().nullable(),
  signups: z.number(),
  /** Signups of the period that have paid by now */
  paidSignups: z.number(),
  /** First purchases made in the period (any signup date) */
  firstPurchases: z.number(),
  /** paidSignups / signups (0..1) */
  payRate: z.number(),
});

const exampleResponse = {
  window: {
    from: "2026-11-06",
    to: "2026-12-05",
    previousFrom: "2026-10-07",
    previousTo: "2026-11-05",
    bucket: "day" as const,
  },
  groupByUsed: LandingPagesGroupBy.LANDING_PAGE,
  limitUsed: 30,
  kpis: {
    signups: { value: 873, previous: 640 },
    paidSignups: { value: 21, previous: 15 },
    firstPurchases: { value: 44, previous: 30 },
    coverage: 0.82,
  },
  rows: [
    {
      key: "/story",
      signups: 460,
      paidSignups: 12,
      firstPurchases: 20,
      payRate: 0.026,
    },
    {
      key: "/story/blog/best-uncensored-llm",
      signups: 38,
      paidSignups: 2,
      firstPurchases: 3,
      payRate: 0.053,
    },
    {
      key: null,
      signups: 150,
      paidSignups: 1,
      firstPurchases: 4,
      payRate: 0.007,
    },
  ],
};

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["leads", "analytics", "landing-pages"],
  aliases: [LANDING_PAGES_REPORT_ALIAS],
  title: "get.title",
  titleShort: "get.titleShort",
  description: "get.description",
  category: "leads",
  subCategory: "Analytics",
  icon: "file-text",
  tags: ["tags.leads", "tags.analytics"],
  allowedRoles: [UserRole.ADMIN],

  options: {
    formOptions: {
      autoSubmit: true,
      debounceMs: 400,
    },
  },

  fields: customWidgetObject({
    usage: { request: "data", response: true },
    render: LandingPagesReportWidget,
    children: {
      ...analyticsWindowFields,
      groupBy: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "get.fields.groupBy.label",
        description: "get.fields.groupBy.description",
        options: LandingPagesGroupByOptions,
        columns: 4,
        schema: z.enum(LandingPagesGroupBy).optional(),
      }),
      limit: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "get.fields.limit.label",
        description: "get.fields.limit.description",
        columns: 4,
        schema: z.coerce.number().int().min(1).max(200).optional(),
      }),
      window: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.window",
        schema: analyticsWindowSchema,
      }),
      groupByUsed: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.groupByUsed",
        schema: z.enum(LandingPagesGroupBy),
      }),
      limitUsed: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.limitUsed",
        schema: z.number(),
      }),
      kpis: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.kpis",
        schema: z.object({
          signups: kpiSchema,
          paidSignups: kpiSchema,
          firstPurchases: kpiSchema,
          /** Share of the period's signups with a known key (0..1) */
          coverage: z.number(),
        }),
      }),
      rows: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "get.response.rows",
        schema: z.array(rowSchema),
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
      default: { range: AnalyticsRange.LAST_30_DAYS },
      bySignupPage: {
        range: AnalyticsRange.LAST_90_DAYS,
        groupBy: LandingPagesGroupBy.SIGNUP_PAGE,
        limit: 30,
      },
    },
    responses: {
      default: exampleResponse,
      bySignupPage: {
        ...exampleResponse,
        groupByUsed: LandingPagesGroupBy.SIGNUP_PAGE,
      },
    },
  },
});

export type LandingPagesReportRequestOutput = typeof GET.types.RequestOutput;
export type LandingPagesReportResponseOutput = typeof GET.types.ResponseOutput;

const definitions = { GET } as const;
export default definitions;
