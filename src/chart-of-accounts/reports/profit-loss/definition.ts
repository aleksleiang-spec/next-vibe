/**
 * Chart of Accounts — Profit & Loss Report Endpoint Definition
 * GET — revenue vs. expenses for a date range
 */

import { dateSchema } from "next-vibe/core/definition/common.schema";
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

import { scopedTranslation } from "../../i18n";
import { accountingDateSchema } from "../../shared/calendar-date";

const ProfitLossWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.ProfitLossWidget })),
);

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["chart-of-accounts", "reports", "profit-loss"],
  aliases: ["coa-profit-loss"],
  ui: { kind: "report", scope: "company", job: "close-month" },
  allowedRoles: [UserRole.ADMIN, UserRole.PARTNER_ADMIN] as const,
  defaultWebPinned: [UserRole.ADMIN, UserRole.PARTNER_ADMIN] as const,

  title: "profitLoss.title" as const,
  titleShort: "profitLoss.titleShort" as const,
  description: "profitLoss.description" as const,
  icon: "trending-up",
  category: "accounting",
  subCategory: "Ledger",
  tags: ["tags.ledger", "tags.journal"],

  fields: customWidgetObject({
    usage: { request: "data", response: true },
    render: ProfitLossWidget,
    children: {
      companyId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.ENTITY_PICKER,
        includeInCacheKey: true,
        label: "profitLoss.companyId.label" as const,
        description: "profitLoss.companyId.description" as const,
        placeholder: "profitLoss.companyId.placeholder" as const,
        listEndpoint: async () =>
          (await import("@/companies/list/definition")).default.GET,
        labelField: "name",
        schema: z.string().uuid().optional(),
      }),
      currency: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "reports.currency",
        schema: z
          .string()
          .trim()
          .toUpperCase()
          .regex(/^(?:[A-Z]{3})?$/)
          .optional(),
      }),
      from: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.DATE,
        label: "profitLoss.from.label" as const,
        description: "profitLoss.from.description" as const,
        placeholder: "profitLoss.from.placeholder" as const,
        schema: accountingDateSchema.optional(),
      }),
      to: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.DATE,
        label: "profitLoss.to.label" as const,
        description: "profitLoss.to.description" as const,
        placeholder: "profitLoss.to.placeholder" as const,
        schema: accountingDateSchema.optional(),
      }),
      periodId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "profitLoss.periodId.label" as const,
        description: "profitLoss.periodId.description" as const,
        placeholder: "profitLoss.periodId.placeholder" as const,
        schema: z.string().uuid().optional(),
      }),

      reportCompanyId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "profitLoss.companyId.label",
        schema: z.string(),
      }),
      reportCompanyName: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "profitLoss.companyId.label",
        schema: z.string(),
      }),
      reportCurrency: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "reports.currency",
        schema: z.string(),
      }),

      fromResponse: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "profitLoss.response.from" as const,
        schema: dateSchema,
      }),
      toResponse: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "profitLoss.response.to" as const,
        schema: dateSchema,
      }),
      revenue: responseArrayField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        child: objectField(scopedTranslation, {
          type: WidgetType.CONTAINER,
          layoutType: LayoutType.GRID,
          usage: { response: true },
          children: {
            accountId: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "accountGet.accountId.label" as const,
              schema: z.string(),
            }),
            code: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "profitLoss.response.code" as const,
              schema: z.string(),
            }),
            name: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "profitLoss.response.name" as const,
              schema: z.string(),
            }),
            amount: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "profitLoss.response.amount" as const,
              schema: z.number(),
            }),
          },
        }),
      }),
      totalRevenue: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "profitLoss.response.totalRevenue" as const,
        schema: z.number(),
      }),
      expenses: responseArrayField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        child: objectField(scopedTranslation, {
          type: WidgetType.CONTAINER,
          layoutType: LayoutType.GRID,
          usage: { response: true },
          children: {
            accountId: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "accountGet.accountId.label" as const,
              schema: z.string(),
            }),
            code: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "profitLoss.response.code" as const,
              schema: z.string(),
            }),
            name: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "profitLoss.response.name" as const,
              schema: z.string(),
            }),
            amount: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "profitLoss.response.amount" as const,
              schema: z.number(),
            }),
          },
        }),
      }),
      totalExpenses: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "profitLoss.response.totalExpenses" as const,
        schema: z.number(),
      }),
      grossProfit: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "profitLoss.response.grossProfit" as const,
        schema: z.number(),
      }),
      operatingProfit: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "profitLoss.response.operatingProfit" as const,
        schema: z.number(),
      }),
      netProfit: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "profitLoss.response.netProfit" as const,
        schema: z.number(),
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "profitLoss.errors.unauthorized.title" as const,
      description: "profitLoss.errors.unauthorized.description" as const,
    },
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "profitLoss.errors.validation.title" as const,
      description: "profitLoss.errors.validation.description" as const,
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "profitLoss.errors.forbidden.title" as const,
      description: "profitLoss.errors.forbidden.description" as const,
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "profitLoss.errors.server.title" as const,
      description: "profitLoss.errors.server.description" as const,
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "profitLoss.errors.unknown.title" as const,
      description: "profitLoss.errors.unknown.description" as const,
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "profitLoss.errors.conflict.title" as const,
      description: "profitLoss.errors.conflict.description" as const,
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "profitLoss.errors.network.title" as const,
      description: "profitLoss.errors.network.description" as const,
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "profitLoss.errors.notFound.title" as const,
      description: "profitLoss.errors.notFound.description" as const,
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "profitLoss.errors.unsavedChanges.title" as const,
      description: "profitLoss.errors.unsavedChanges.description" as const,
    },
  },

  options: { formOptions: { autoSubmit: true, debounceMs: 300 } },

  successTypes: {
    title: "profitLoss.success.title" as const,
    description: "profitLoss.success.description" as const,
  },

  examples: {
    requests: {
      default: {
        companyId: "00000000-0000-4000-8000-000000000001",
        from: "2026-01-01",
        to: "2026-12-31",
      },
    },
    responses: {
      default: {
        reportCompanyId: "00000000-0000-4000-8000-000000000001",
        reportCompanyName: "Example company",
        reportCurrency: "EUR",
        fromResponse: "2026-01-01",
        toResponse: "2026-12-31",
        revenue: [],
        totalRevenue: 0,
        expenses: [],
        totalExpenses: 0,
        grossProfit: 0,
        operatingProfit: 0,
        netProfit: 0,
      },
    },
  },
});

export type ProfitLossRequestInput = typeof GET.types.RequestInput;
export type ProfitLossRequestOutput = typeof GET.types.RequestOutput;
export type ProfitLossResponseInput = typeof GET.types.ResponseInput;
export type ProfitLossResponseOutput = typeof GET.types.ResponseOutput;

const definitions = { GET } as const;
export default definitions;
