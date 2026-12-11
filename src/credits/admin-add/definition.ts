/**
 * Admin Add Credits API Definition
 * POST endpoint to add credit packs to a user account (admin only)
 */

import { dateSchema } from "next-vibe/core/definition/common.schema";
import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
  EndpointErrorTypes,
  FieldDataType,
  Methods,
  WidgetType,
} from "next-vibe/core/definition/enums";
import {
  uiActionEvaluationSchema,
  uiActionResultSchema,
} from "next-vibe/core/definition/ui-action-result";
import { UserRole } from "next-vibe/identity/roles/enum";
import { lazyWidget } from "next-vibe/unified-ui/_shared/lazy-widget";
import { customWidgetObject } from "next-vibe/unified-ui/_shared/utils";
import {
  backButton,
  requestField,
  responseField,
  submitButton,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { actionReviewRequestSchema } from "next-vibe/unified-ui/templates/action/quote-schema";
import { z } from "zod";

import { SubscriptionPlan, SubscriptionStatus } from "@/subscription/enum";

import { CreditGrantReason, CreditGrantReasonOptions } from "../enum";
import { scopedTranslation } from "../i18n";
import { grantEvaluationInputSchema } from "./action";

const wholeCreditAmount = z.number().int().positive().max(9_999_999_999);

export const creditGrantAmountSchema = z.union([
  wholeCreditAmount,
  z
    .string()
    .regex(/^[0-9]+$/)
    .transform(Number)
    .pipe(wholeCreditAmount),
]);

const AdminAddCreditsContainer = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.AdminAddCreditsContainer })),
);

const errorTypes = {
  [EndpointErrorTypes.UNAUTHORIZED]: {
    title: "adminAdd.post.errors.unauthorized.title" as const,
    description: "adminAdd.post.errors.unauthorized.description" as const,
  },
  [EndpointErrorTypes.VALIDATION_FAILED]: {
    title: "adminAdd.post.errors.validation.title" as const,
    description: "adminAdd.post.errors.validation.description" as const,
  },
  [EndpointErrorTypes.FORBIDDEN]: {
    title: "adminAdd.post.errors.forbidden.title" as const,
    description: "adminAdd.post.errors.forbidden.description" as const,
  },
  [EndpointErrorTypes.NOT_FOUND]: {
    title: "adminAdd.post.errors.notFound.title" as const,
    description: "adminAdd.post.errors.notFound.description" as const,
  },
  [EndpointErrorTypes.CONFLICT]: {
    title: "adminAdd.post.errors.conflict.title" as const,
    description: "adminAdd.post.errors.conflict.description" as const,
  },
  [EndpointErrorTypes.NETWORK_ERROR]: {
    title: "adminAdd.post.errors.network.title" as const,
    description: "adminAdd.post.errors.network.description" as const,
  },
  [EndpointErrorTypes.UNSAVED_CHANGES]: {
    title: "adminAdd.post.errors.unsavedChanges.title" as const,
    description: "adminAdd.post.errors.unsavedChanges.description" as const,
  },
  [EndpointErrorTypes.SERVER_ERROR]: {
    title: "adminAdd.post.errors.server.title" as const,
    description: "adminAdd.post.errors.server.description" as const,
  },
  [EndpointErrorTypes.UNKNOWN_ERROR]: {
    title: "adminAdd.post.errors.unknown.title" as const,
    description: "adminAdd.post.errors.unknown.description" as const,
  },
};

const GrantRecipientContainer = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.GrantRecipientContainer })),
);

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["credits", "admin-add"],
  aliases: ["verify-credit-grant"],
  title: "adminAdd.recipient.title",
  titleShort: "adminAdd.recipient.grant",
  description: "adminAdd.recipient.description",
  category: "credits",
  subCategory: "Management",
  icon: "user",
  tags: ["adminAdd.post.tag"],
  allowedRoles: [UserRole.ADMIN],
  fields: customWidgetObject({
    render: GrantRecipientContainer,
    usage: { request: "data", response: true },
    children: {
      targetUserId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "adminAdd.recipient.lookup",
        description: "adminAdd.recipient.lookupDescription",
        schema: z
          .string()
          .trim()
          .pipe(z.union([z.uuid(), z.email()])),
        includeInCacheKey: true,
      }),
      review: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        hidden: true,
        schema: grantEvaluationInputSchema.optional(),
      }),
      evaluation: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: uiActionEvaluationSchema.optional(),
      }),
      id: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "adminAdd.recipient.accountId",
        schema: z.uuid(),
      }),
      email: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "adminAdd.recipient.email",
        schema: z.string(),
      }),
      name: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "adminAdd.recipient.name",
        schema: z.string().nullable(),
      }),
      balance: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "adminAdd.recipient.balance",
        schema: z.number(),
      }),
      freeBalance: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "adminAdd.recipient.freeBalance",
        schema: z.number(),
      }),
      joinedAt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "adminAdd.recipient.joinedAt",
        schema: dateSchema,
      }),
      subscription: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "adminAdd.recipient.subscription",
        schema: z
          .object({
            planId: z.enum(SubscriptionPlan),
            status: z.enum(SubscriptionStatus),
            currentPeriodEnd: dateSchema.nullable(),
            cancelAtPeriodEnd: z.boolean(),
            lastChargeAmount: z.number().nullable(),
            lastChargeCurrency: z.string().nullable(),
          })
          .nullable(),
      }),
      linkedDevices: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "adminAdd.recipient.linkedDevices",
        schema: z.number(),
      }),
      recentGrants: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "adminAdd.recipient.recentGrants",
        schema: z.array(
          z.object({
            amount: z.number(),
            createdAt: dateSchema,
            reason: z.enum(CreditGrantReason).nullable(),
          }),
        ),
      }),
    },
  }),
  errorTypes,
  successTypes: {
    title: "adminAdd.recipient.title",
    description: "adminAdd.recipient.description",
  },
  examples: {
    requests: {
      default: { targetUserId: "123e4567-e89b-12d3-a456-426614174000" },
    },
    responses: {
      default: {
        id: "123e4567-e89b-12d3-a456-426614174000",
        email: "customer@example.test",
        name: "Customer Example",
        balance: 1250,
        freeBalance: 10,
        joinedAt: "2026-10-02T09:00:00.000Z",
        subscription: {
          planId: SubscriptionPlan.PLUS,
          status: SubscriptionStatus.ACTIVE,
          currentPeriodEnd: "2026-12-02T09:00:00.000Z",
          cancelAtPeriodEnd: false,
          lastChargeAmount: 20,
          lastChargeCurrency: "EUR",
        },
        linkedDevices: 2,
        recentGrants: [
          {
            amount: 3000,
            createdAt: "2026-11-17T10:00:00.000Z",
            reason: CreditGrantReason.TESTER,
          },
        ],
      },
    },
  },
});

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["credits", "admin-add"],
  aliases: ["grant-credits"],
  title: "adminAdd.post.title" as const,
  titleShort: "adminAdd.post.titleShort" as const,
  description: "adminAdd.post.description" as const,
  category: "credits",
  subCategory: "Management",
  icon: "coins" as const,
  tags: ["adminAdd.post.tag" as const],
  // Never an AI tool: a model can be talked into granting credits (prompt
  // injection) and a forged tool confirmation replays any tool call. Admins
  // grant from the web UI, CLI or MCP, where a person issues the call.
  allowedRoles: [UserRole.ADMIN, UserRole.AI_TOOL_OFF] as const,
  ui: {
    kind: "action",
    job: "help-customer",
    scope: "platform",
    recordOf: "customer",
    preview: { title: "adminAdd.post.title" },
    eligibility: {
      endpoint: { method: Methods.GET, path: ["credits", "admin-add"] },
    },
  },

  options: {
    mutationOptions: {
      onSuccess: async (data) => {
        // The admin user detail shows the wallet: refresh it after a grant
        const { apiClient } = await import("next-vibe/unified-ui/hooks/store");
        const viewDefinition = await import("@/users/view/definition");
        await apiClient.refetchEndpoint(viewDefinition.GET, data.logger, {
          requestData: { userId: data.requestData.targetUserId },
        });
      },
    },
  },

  fields: customWidgetObject({
    render: AdminAddCreditsContainer,
    usage: { request: "data", response: true } as const,
    children: {
      targetUserId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.ENTITY_PICKER,
        listEndpoint: async () =>
          (await import("@/users/list/definition")).default.GET,
        labelField: "email",
        label: "adminAdd.post.targetUserId.label" as const,
        description: "adminAdd.post.targetUserId.description" as const,
        columns: 12,
        hidden: true,
        schema: z.string().uuid(),
      }),
      amount: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "adminAdd.post.amount.label" as const,
        description: "adminAdd.post.amount.description" as const,
        placeholder: "adminAdd.post.amount.placeholder" as const,
        columns: 12,
        schema: creditGrantAmountSchema,
      }),
      reason: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "adminAdd.post.reason.label" as const,
        description: "adminAdd.post.reason.description" as const,
        options: CreditGrantReasonOptions,
        columns: 12,
        schema: z.enum(CreditGrantReason),
      }),
      review: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        hidden: true,
        schema: actionReviewRequestSchema.required().optional(),
      }),
      actionResult: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        hidden: true,
        schema: uiActionResultSchema.optional(),
      }),
      recipientId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        schema: z.uuid().optional(),
      }),
      packId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "history.get.packId",
        schema: z.uuid().optional(),
      }),
      message: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "adminAdd.post.response.message.content" as const,
        schema: z.string(),
      }),
      backButton: backButton(scopedTranslation, {
        label: "adminAdd.post.backButton.label" as const,
        icon: "arrow-left",
        variant: "outline",
        usage: { request: "data" },
      }),
      submitButton: submitButton(scopedTranslation, {
        label: "adminAdd.post.submitButton.label" as const,
        loadingText: "adminAdd.post.submitButton.loadingText" as const,
        icon: "send",
        variant: "primary",
        className: "w-full",
        usage: { request: "data" },
      }),
    },
  }),

  errorTypes,

  successTypes: {
    title: "adminAdd.post.success.title" as const,
    description: "adminAdd.post.success.description" as const,
  },

  examples: {
    requests: {
      default: {
        targetUserId: "123e4567-e89b-12d3-a456-426614174000",
        amount: 100,
        reason: CreditGrantReason.FEEDBACK,
      },
      exactAmount: {
        targetUserId: "123e4567-e89b-12d3-a456-426614174000",
        amount: 137,
        reason: CreditGrantReason.COMPENSATION,
      },
      large: {
        targetUserId: "123e4567-e89b-12d3-a456-426614174000",
        amount: 500,
        reason: CreditGrantReason.GIFT_CREATOR,
      },
    },
    responses: {
      default: {
        recipientId: "123e4567-e89b-12d3-a456-426614174000",
        message: "Successfully added 100 bonus credits",
      },
    },
  },
});

export type GrantRecipientGetRequestOutput = typeof GET.types.RequestOutput;
export type GrantRecipientGetResponseOutput = typeof GET.types.ResponseOutput;
export type AdminAddCreditsPostRequestOutput = typeof POST.types.RequestOutput;
export type AdminAddCreditsPostResponseOutput =
  typeof POST.types.ResponseOutput;

const definitions = { GET, POST };
export default definitions;
