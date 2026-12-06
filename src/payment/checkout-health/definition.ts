/**
 * Checkout Health - Definition
 * POST (admin, cron): mails hi@ and thea@ (finance alert recipients,
 * production only) when 5+ checkouts start in 12 h and none is paid, or when
 * no checkout was paid for 24 h. At most one alert per 12 h.
 * Client+server safe. No server imports.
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

import { scopedTranslation } from "./i18n";

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["payment", "checkout-health"],
  title: "post.title",
  titleShort: "post.titleShort",
  description: "post.description",
  category: "payments",
  subCategory: "Management",
  icon: "bell",
  tags: ["post.tag"],
  allowedRoles: [UserRole.ADMIN, UserRole.AI_TOOL_OFF],

  fields: objectField(scopedTranslation, {
    type: WidgetType.CONTAINER,
    title: "post.container.title",
    description: "post.container.description",
    layoutType: LayoutType.GRID,
    columns: 12,
    usage: { request: "data", response: true },
    children: {
      dryRun: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "post.fields.dryRun.label",
        description: "post.fields.dryRun.description",
        columns: 12,
        schema: z.boolean().optional().default(false),
      }),

      checkoutsStarted: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.checkoutsStarted",
        schema: z.number().int().min(0),
      }),
      checkoutsPaid: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.checkoutsPaid",
        schema: z.number().int().min(0),
      }),
      hoursSinceLastPaid: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.hoursSinceLastPaid",
        schema: z.number().nullable(),
      }),
      alertDelivery: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.alertDelivery",
        schema: z.string(),
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "post.errors.unauthorized.title",
      description: "post.errors.unauthorized.description",
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "post.errors.forbidden.title",
      description: "post.errors.forbidden.description",
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "post.errors.server.title",
      description: "post.errors.server.description",
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "post.errors.unknown.title",
      description: "post.errors.unknown.description",
    },
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "post.errors.validation.title",
      description: "post.errors.validation.description",
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "post.errors.unknown.title",
      description: "post.errors.unknown.description",
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "post.errors.unknown.title",
      description: "post.errors.unknown.description",
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "post.errors.unknown.title",
      description: "post.errors.unknown.description",
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "post.errors.unknown.title",
      description: "post.errors.unknown.description",
    },
  },

  successTypes: {
    title: "post.success.title",
    description: "post.success.description",
  },

  examples: {
    requests: { default: { dryRun: true } },
    responses: {
      default: {
        checkoutsStarted: 7,
        checkoutsPaid: 0,
        hoursSinceLastPaid: 14.5,
        alertDelivery: "dry-run",
      },
      healthy: {
        checkoutsStarted: 12,
        checkoutsPaid: 5,
        hoursSinceLastPaid: 0.4,
        alertDelivery: "none",
      },
    },
  },
});

export type PaymentCheckoutHealthRequestOutput =
  typeof POST.types.RequestOutput;
export type PaymentCheckoutHealthResponseOutput =
  typeof POST.types.ResponseOutput;

const definitions = { POST } as const;
export default definitions;
