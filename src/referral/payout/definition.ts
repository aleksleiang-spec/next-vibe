/**
 * Referral Payout Endpoint Definition
 * GET: user's earned balance + payout history
 * POST: submit a payout request
 */

import { translatedValueSchema } from "next-vibe/core/definition/common.schema";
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
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import { REFERRAL_CONFIG } from "../config";
import {
  PayoutCurrency,
  PayoutCurrencyDB,
  PayoutCurrencyOptions,
  PayoutStatusDB,
  RequestedPayoutCurrencies,
} from "../enum";
import { scopedTranslation } from "../i18n";

const ReferralPayoutContainer = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.ReferralPayoutContainer })),
);

const allowedRoles = [
  UserRole.CUSTOMER,
  UserRole.ADMIN,
  UserRole.PARTNER_ADMIN,
  UserRole.PARTNER_EMPLOYEE,
] as const;

/**
 * GET: earned balance + payout history
 */
export const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["referral", "payout"],
  title: "payout.get.title" as const,
  titleShort: "payout.get.titleShort" as const,
  description: "payout.get.description" as const,
  category: "referral" as const,
  subCategory: "Payouts" as const,
  icon: "wallet" as const,
  tags: ["tags.referral", "tags.get"],
  allowedRoles,

  fields: customWidgetObject({
    render: ReferralPayoutContainer,
    usage: { response: true } as const,
    children: {
      earnedCreditsTotal: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        schema: z.coerce.number(),
      }),
      earnedCreditsAvailable: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        schema: z.coerce.number(),
      }),
      earnedCreditsLocked: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        schema: z.coerce.number(),
      }),
      earnedCreditsPending: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        schema: z.coerce.number(),
      }),
      payoutHistory: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        schema: z.array(
          z.object({
            id: z.string(),
            amountCents: z.coerce.number(),
            currency: z.enum(PayoutCurrencyDB),
            status: z.enum(PayoutStatusDB),
            walletAddress: z.string().nullable(),
            rejectionReason: z.string().nullable(),
            createdAt: z.string(),
            processedAt: z.string().nullable(),
          }),
        ),
      }),
    },
  }),

  examples: {
    responses: {
      default: {
        earnedCreditsTotal: 500,
        earnedCreditsAvailable: 500,
        earnedCreditsLocked: 0,
        earnedCreditsPending: 120,
        payoutHistory: [],
      },
    },
  },

  errorTypes: {
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "errors.validation.title" as const,
      description: "errors.validation.description" as const,
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "errors.notFound.title" as const,
      description: "errors.notFound.description" as const,
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "errors.serverError.title" as const,
      description: "errors.serverError.description" as const,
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
    [EndpointErrorTypes.CONFLICT]: {
      title: "errors.conflict.title" as const,
      description: "errors.conflict.description" as const,
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "errors.unknown.title" as const,
      description: "errors.unknown.description" as const,
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "errors.unsavedChanges.title" as const,
      description: "errors.unsavedChanges.description" as const,
    },
  },

  successTypes: {
    title: "success.title" as const,
    description: "success.description" as const,
  },
});

/**
 * POST: submit payout request
 */
export const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["referral", "payout"],
  title: "payout.post.title" as const,
  titleShort: "payout.post.titleShort" as const,
  description: "payout.post.description" as const,
  category: "referral" as const,
  subCategory: "Payouts" as const,
  icon: "wallet" as const,
  tags: ["tags.referral"],
  allowedRoles,

  fields: objectField(scopedTranslation, {
    type: WidgetType.CONTAINER,
    noCard: true,
    layoutType: LayoutType.STACKED,
    usage: { request: "data", response: true },
    children: {
      amountCents: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "payout.fields.amountCents.label" as const,
        description: "payout.fields.amountCents.description" as const,
        placeholder: "payout.fields.amountCents.placeholder" as const,
        schema: z.number().min(REFERRAL_CONFIG.MIN_PAYOUT_CENTS),
      }),
      currency: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "payout.fields.currency.label" as const,
        description: "payout.fields.currency.description" as const,
        options: PayoutCurrencyOptions.filter(
          ({ value }) => value !== PayoutCurrency.PAYPAL,
        ),
        schema: z.enum(RequestedPayoutCurrencies),
      }),
      walletAddress: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "payout.fields.walletAddress.label" as const,
        description: "payout.fields.walletAddress.description" as const,
        placeholder: "payout.fields.walletAddress.placeholder" as const,
        schema: z.string().optional(),
      }),
      payoutRequestId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        schema: z.string(),
      }),
      message: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        schema: translatedValueSchema,
      }),
    },
  }),

  examples: {
    requests: {
      default: {
        amountCents: 5000,
        currency: PayoutCurrency.CREDITS,
      },
    },
    responses: {
      default: {
        payoutRequestId: "123e4567-e89b-12d3-a456-426614174000",
        message: "Payout request submitted successfully",
      },
    },
  },

  errorTypes: {
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "errors.validation.title" as const,
      description: "errors.validation.description" as const,
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "errors.notFound.title" as const,
      description: "errors.notFound.description" as const,
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "errors.serverError.title" as const,
      description: "errors.serverError.description" as const,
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
    [EndpointErrorTypes.CONFLICT]: {
      title: "errors.conflict.title" as const,
      description: "errors.conflict.description" as const,
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "errors.unknown.title" as const,
      description: "errors.unknown.description" as const,
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "errors.unsavedChanges.title" as const,
      description: "errors.unsavedChanges.description" as const,
    },
  },

  successTypes: {
    title: "success.title" as const,
    description: "success.description" as const,
  },
});

export type PayoutGetResponseOutput = typeof GET.types.ResponseOutput;
export type PayoutPostRequestOutput = typeof POST.types.RequestOutput;
export type PayoutPostResponseOutput = typeof POST.types.ResponseOutput;

export default { GET, POST } as const;
