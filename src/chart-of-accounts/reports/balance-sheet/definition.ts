/**
 * Chart of Accounts — Balance Sheet Report Endpoint Definition
 * GET — assets, liabilities, equity as of a date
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

const BalanceSheetWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.BalanceSheetWidget })),
);

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["chart-of-accounts", "reports", "balance-sheet"],
  aliases: ["coa-balance-sheet"],
  ui: { kind: "report", scope: "company", job: "close-month" },
  allowedRoles: [UserRole.ADMIN, UserRole.PARTNER_ADMIN] as const,
  defaultWebPinned: [UserRole.ADMIN, UserRole.PARTNER_ADMIN] as const,

  title: "balanceSheet.title" as const,
  titleShort: "balanceSheet.titleShort" as const,
  description: "balanceSheet.description" as const,
  icon: "list",
  category: "accounting",
  subCategory: "Ledger",
  tags: ["tags.ledger", "tags.journal"],

  fields: customWidgetObject({
    usage: { request: "data", response: true },
    render: BalanceSheetWidget,
    children: {
      companyId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.ENTITY_PICKER,
        includeInCacheKey: true,
        label: "balanceSheet.companyId.label" as const,
        description: "balanceSheet.companyId.description" as const,
        placeholder: "balanceSheet.companyId.placeholder" as const,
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
      asOfDate: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.DATE,
        label: "balanceSheet.asOfDate.label" as const,
        description: "balanceSheet.asOfDate.description" as const,
        placeholder: "balanceSheet.asOfDate.placeholder" as const,
        schema: accountingDateSchema.optional(),
      }),

      reportCompanyId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "balanceSheet.companyId.label",
        schema: z.string(),
      }),
      reportCompanyName: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "balanceSheet.companyId.label",
        schema: z.string(),
      }),
      reportCurrency: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "reports.currency",
        schema: z.string(),
      }),

      asOfDateResponse: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "balanceSheet.response.asOfDate" as const,
        schema: dateSchema,
      }),
      assets: responseArrayField(scopedTranslation, {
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
              label: "balanceSheet.response.code" as const,
              schema: z.string(),
            }),
            name: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "balanceSheet.response.name" as const,
              schema: z.string(),
            }),
            subtype: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "balanceSheet.response.subtype" as const,
              schema: z.string(),
            }),
            balance: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "balanceSheet.response.balance" as const,
              schema: z.number(),
            }),
          },
        }),
      }),
      totalAssets: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "balanceSheet.response.totalAssets" as const,
        schema: z.number(),
      }),
      liabilities: responseArrayField(scopedTranslation, {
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
              label: "balanceSheet.response.code" as const,
              schema: z.string(),
            }),
            name: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "balanceSheet.response.name" as const,
              schema: z.string(),
            }),
            subtype: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "balanceSheet.response.subtype" as const,
              schema: z.string(),
            }),
            balance: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "balanceSheet.response.balance" as const,
              schema: z.number(),
            }),
          },
        }),
      }),
      totalLiabilities: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "balanceSheet.response.totalLiabilities" as const,
        schema: z.number(),
      }),
      equity: responseArrayField(scopedTranslation, {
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
              label: "balanceSheet.response.code" as const,
              schema: z.string(),
            }),
            name: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "balanceSheet.response.name" as const,
              schema: z.string(),
            }),
            subtype: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "balanceSheet.response.subtype" as const,
              schema: z.string(),
            }),
            balance: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "balanceSheet.response.balance" as const,
              schema: z.number(),
            }),
          },
        }),
      }),
      unclosedEarnings: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "balanceSheet.response.unclosedEarnings",
        schema: z.number(),
      }),
      totalEquity: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "balanceSheet.response.totalEquity" as const,
        schema: z.number(),
      }),
      isBalanced: responseField(scopedTranslation, {
        type: WidgetType.BADGE,
        text: "balanceSheet.response.isBalanced" as const,
        schema: z.boolean(),
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "balanceSheet.errors.unauthorized.title" as const,
      description: "balanceSheet.errors.unauthorized.description" as const,
    },
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "balanceSheet.errors.validation.title" as const,
      description: "balanceSheet.errors.validation.description" as const,
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "balanceSheet.errors.forbidden.title" as const,
      description: "balanceSheet.errors.forbidden.description" as const,
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "balanceSheet.errors.server.title" as const,
      description: "balanceSheet.errors.server.description" as const,
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "balanceSheet.errors.unknown.title" as const,
      description: "balanceSheet.errors.unknown.description" as const,
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "balanceSheet.errors.conflict.title" as const,
      description: "balanceSheet.errors.conflict.description" as const,
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "balanceSheet.errors.network.title" as const,
      description: "balanceSheet.errors.network.description" as const,
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "balanceSheet.errors.notFound.title" as const,
      description: "balanceSheet.errors.notFound.description" as const,
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "balanceSheet.errors.unsavedChanges.title" as const,
      description: "balanceSheet.errors.unsavedChanges.description" as const,
    },
  },

  options: { formOptions: { autoSubmit: true, debounceMs: 300 } },

  successTypes: {
    title: "balanceSheet.success.title" as const,
    description: "balanceSheet.success.description" as const,
  },

  examples: {
    requests: {
      default: {
        companyId: "00000000-0000-4000-8000-000000000001",
        asOfDate: "2026-12-31",
      },
    },
    responses: {
      default: {
        reportCompanyId: "00000000-0000-4000-8000-000000000001",
        reportCompanyName: "Example company",
        reportCurrency: "EUR",
        asOfDateResponse: "2026-12-31",
        assets: [],
        totalAssets: 0,
        liabilities: [],
        totalLiabilities: 0,
        equity: [],
        unclosedEarnings: 0,
        totalEquity: 0,
        isBalanced: true,
      },
    },
  },
});

export type BalanceSheetRequestInput = typeof GET.types.RequestInput;
export type BalanceSheetRequestOutput = typeof GET.types.RequestOutput;
export type BalanceSheetResponseInput = typeof GET.types.ResponseInput;
export type BalanceSheetResponseOutput = typeof GET.types.ResponseOutput;

const definitions = { GET } as const;
export default definitions;
