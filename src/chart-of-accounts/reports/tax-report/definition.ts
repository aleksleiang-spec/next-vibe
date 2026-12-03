/**
 * Chart of Accounts — Tax Report Endpoint Definition
 * GET — VAT collected vs. reclaimable for a period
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

const TaxReportWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.TaxReportWidget })),
);

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["chart-of-accounts", "reports", "tax-report"],
  aliases: ["coa-tax-report"],
  allowedRoles: [UserRole.ADMIN, UserRole.PARTNER_ADMIN] as const,
  defaultWebPinned: [UserRole.ADMIN, UserRole.PARTNER_ADMIN] as const,

  title: "taxReport.title" as const,
  titleShort: "taxReport.titleShort" as const,
  description: "taxReport.description" as const,
  icon: "receipt",
  category: "accounting",
  subCategory: "Ledger",
  tags: ["tags.ledger", "tags.journal"],

  fields: customWidgetObject({
    usage: { request: "data", response: true },
    render: TaxReportWidget,
    children: {
      companyId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.ENTITY_PICKER,
        includeInCacheKey: true,
        label: "taxReport.companyId.label" as const,
        description: "taxReport.companyId.description" as const,
        placeholder: "taxReport.companyId.placeholder" as const,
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
        label: "taxReport.from.label" as const,
        description: "taxReport.from.description" as const,
        placeholder: "taxReport.from.placeholder" as const,
        schema: accountingDateSchema.optional(),
      }),
      to: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.DATE,
        label: "taxReport.to.label" as const,
        description: "taxReport.to.description" as const,
        placeholder: "taxReport.to.placeholder" as const,
        schema: accountingDateSchema.optional(),
      }),

      reportCompanyId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "taxReport.companyId.label",
        schema: z.string(),
      }),
      reportCompanyName: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "taxReport.companyId.label",
        schema: z.string(),
      }),
      reportCurrency: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "reports.currency",
        schema: z.string(),
      }),

      fromResponse: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "taxReport.response.from" as const,
        schema: dateSchema,
      }),
      toResponse: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "taxReport.response.to" as const,
        schema: dateSchema,
      }),
      vatCollected: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "taxReport.response.vatCollected" as const,
        schema: z.number(),
      }),
      vatReclaimable: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "taxReport.response.vatReclaimable" as const,
        schema: z.number(),
      }),
      netVatPayable: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "taxReport.response.netVatPayable" as const,
        schema: z.number(),
      }),
      lines: responseArrayField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        child: objectField(scopedTranslation, {
          type: WidgetType.CONTAINER,
          layoutType: LayoutType.GRID,
          usage: { response: true },
          children: {
            accountId: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              hidden: true,
              schema: z.uuid(),
            }),
            direction: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              hidden: true,
              schema: z.enum(["input", "output"]),
            }),
            taxRateCode: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "taxReport.response.taxRateCode" as const,
              schema: z.string(),
            }),
            taxRateName: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "taxReport.response.taxRateName" as const,
              schema: z.string(),
            }),
            netAmount: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "taxReport.response.netAmount" as const,
              schema: z.number().nullable(),
            }),
            taxAmount: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "taxReport.response.taxAmount" as const,
              schema: z.number(),
            }),
            rate: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "taxReport.response.rate" as const,
              schema: z.number().nullable(),
            }),
          },
        }),
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "taxReport.errors.unauthorized.title" as const,
      description: "taxReport.errors.unauthorized.description" as const,
    },
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "taxReport.errors.validation.title" as const,
      description: "taxReport.errors.validation.description" as const,
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "taxReport.errors.forbidden.title" as const,
      description: "taxReport.errors.forbidden.description" as const,
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "taxReport.errors.server.title" as const,
      description: "taxReport.errors.server.description" as const,
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "taxReport.errors.unknown.title" as const,
      description: "taxReport.errors.unknown.description" as const,
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "taxReport.errors.conflict.title" as const,
      description: "taxReport.errors.conflict.description" as const,
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "taxReport.errors.network.title" as const,
      description: "taxReport.errors.network.description" as const,
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "taxReport.errors.notFound.title" as const,
      description: "taxReport.errors.notFound.description" as const,
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "taxReport.errors.unsavedChanges.title" as const,
      description: "taxReport.errors.unsavedChanges.description" as const,
    },
  },

  options: { formOptions: { autoSubmit: true, debounceMs: 300 } },

  successTypes: {
    title: "taxReport.success.title" as const,
    description: "taxReport.success.description" as const,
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
        vatCollected: 0,
        vatReclaimable: 0,
        netVatPayable: 0,
        lines: [],
      },
    },
  },
});

export type TaxReportRequestInput = typeof GET.types.RequestInput;
export type TaxReportRequestOutput = typeof GET.types.RequestOutput;
export type TaxReportResponseInput = typeof GET.types.ResponseInput;
export type TaxReportResponseOutput = typeof GET.types.ResponseOutput;

const definitions = { GET } as const;
export default definitions;
