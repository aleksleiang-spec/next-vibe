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
  backButton,
  requestField,
  responseField,
  submitButton,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import {
  PayoutCurrency,
  PayoutCurrencyDB,
  PayoutCurrencyOptions,
} from "../../../enum";
import { scopedTranslation } from "../../../i18n";
import { invalidateAdminPayoutLists } from "../definition";

const ManualPayoutWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.ManualPayoutWidget })),
);

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["referral", "admin", "payouts", "manual"],
  title: "admin.payouts.manual.title",
  titleShort: "admin.payouts.manual.submit",
  description: "admin.payouts.manual.description",
  category: "referral",
  subCategory: "Payouts",
  icon: "wallet",
  tags: ["tags.referral"],
  aliases: ["record-referral-payout"],
  allowedRoles: [UserRole.ADMIN],

  options: {
    mutationOptions: {
      onSuccess: ({ logger }) => invalidateAdminPayoutLists(logger),
    },
  },

  fields: customWidgetObject({
    render: ManualPayoutWidget,
    usage: { request: "data", response: true },
    children: {
      backButton: backButton(scopedTranslation, {
        usage: { request: "data" },
      }),
      submitButton: submitButton(scopedTranslation, {
        label: "admin.payouts.manual.submit",
        usage: { request: "data" },
      }),
      userId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "admin.payouts.manual.userId",
        schema: z.uuid(),
      }),
      amountCents: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "admin.payouts.manual.amountCents",
        schema: z.number().int().positive().max(2_147_483_647),
      }),
      currency: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "admin.payouts.manual.currency",
        options: PayoutCurrencyOptions,
        schema: z.enum(PayoutCurrencyDB),
      }),
      externalReference: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "admin.payouts.manual.reference",
        description: "admin.payouts.manual.referenceHelp",
        schema: z.string().trim().min(1).max(500),
      }),
      paidOn: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "admin.payouts.manual.paidOn",
        description: "admin.payouts.manual.paidOnHelp",
        schema: z.union([z.iso.date(), z.literal("")]).optional(),
      }),
      adminNotes: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "admin.payouts.manual.note",
        schema: z.string().trim().min(1).max(2000),
      }),
      allowBelowMinimum: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "admin.payouts.manual.allowBelowMinimum",
        schema: z.boolean().default(false),
      }),
      sendEmail: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "admin.payouts.manual.sendEmail",
        schema: z.boolean().default(false),
      }),
      payoutRequestId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "admin.payouts.manual.payoutId",
        schema: z.uuid(),
      }),
      alreadyRecorded: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        schema: z.boolean(),
      }),
    },
  }),

  examples: {
    requests: {
      default: {
        userId: "123e4567-e89b-12d3-a456-426614174000",
        amountCents: 5000,
        currency: PayoutCurrency.BTC,
        externalReference: "btc-transfer-123",
        adminNotes: "Manual settlement",
      },
    },
    responses: {
      default: {
        payoutRequestId: "123e4567-e89b-12d3-a456-426614174101",
        alreadyRecorded: false,
      },
    },
  },

  errorTypes: {
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "errors.validation.title",
      description: "errors.validation.description",
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "errors.notFound.title",
      description: "errors.notFound.description",
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "errors.serverError.title",
      description: "errors.serverError.description",
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "errors.network.title",
      description: "errors.network.description",
    },
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "errors.unauthorized.title",
      description: "errors.unauthorized.description",
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "errors.forbidden.title",
      description: "errors.forbidden.description",
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "errors.conflict.title",
      description: "errors.conflict.description",
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "errors.unknown.title",
      description: "errors.unknown.description",
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "errors.unsavedChanges.title",
      description: "errors.unsavedChanges.description",
    },
  },

  successTypes: {
    title: "admin.payouts.manual.recorded",
    description: "admin.payouts.manual.recorded",
  },
});

export type ManualPayoutRequest = typeof POST.types.RequestOutput;
export type ManualPayoutResponse = typeof POST.types.ResponseOutput;

export default { POST };
