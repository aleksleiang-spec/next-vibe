/**
 * Admin Revoke Credits API Definition
 * POST (admin only): take credits back from an account, either everything
 * left in one pack or an amount drained from its packs newest first.
 * Counterpart of grant-credits (credits/admin-add).
 * Client+server safe. No server imports.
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
  backButton,
  requestField,
  responseField,
  submitButton,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import { REVOKE_CREDITS_ALIAS, REVOKE_CREDITS_MAX } from "./constants";
import { CreditRevokeReason, CreditRevokeReasonOptions } from "./enum";
import { scopedTranslation } from "./i18n";

const AdminRevokeCreditsWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.AdminRevokeCreditsWidget })),
);

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["credits", "admin-revoke"],
  aliases: [REVOKE_CREDITS_ALIAS],
  title: "post.title",
  titleShort: "post.titleShort",
  description: "post.description",
  category: "credits",
  subCategory: "Management",
  icon: "coins",
  tags: ["tags.credits", "tags.admin"],
  // Never an AI tool, same as grant-credits: a model can be talked into
  // moving credits. Admins revoke from the web UI, CLI or MCP.
  allowedRoles: [UserRole.ADMIN, UserRole.AI_TOOL_OFF] as const,

  options: {
    mutationOptions: {
      onSuccess: async (data) => {
        // The admin user detail shows the wallet: refresh it after a revoke
        const { apiClient } = await import("next-vibe/unified-ui/hooks/store");
        const viewDefinition = await import("@/users/view/definition");
        await apiClient.refetchEndpoint(viewDefinition.GET, data.logger, {
          requestData: { userId: data.requestData.userId },
        });
      },
    },
  },

  fields: customWidgetObject({
    render: AdminRevokeCreditsWidget,
    usage: { request: "data", response: true } as const,
    children: {
      userId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.UUID,
        label: "post.fields.userId.label",
        description: "post.fields.userId.description",
        placeholder: "post.fields.userId.placeholder",
        columns: 12,
        schema: z.uuid(),
      }),
      packId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.UUID,
        label: "post.fields.packId.label",
        description: "post.fields.packId.description",
        placeholder: "post.fields.packId.placeholder",
        columns: 6,
        schema: z.uuid().optional(),
      }),
      amount: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "post.fields.amount.label",
        description: "post.fields.amount.description",
        placeholder: "post.fields.amount.placeholder",
        columns: 6,
        schema: z.coerce.number().positive().max(REVOKE_CREDITS_MAX).optional(),
      }),
      reason: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "post.fields.reason.label",
        description: "post.fields.reason.description",
        options: CreditRevokeReasonOptions,
        columns: 12,
        schema: z.enum(CreditRevokeReason),
      }),
      note: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXTAREA,
        label: "post.fields.note.label",
        description: "post.fields.note.description",
        placeholder: "post.fields.note.placeholder",
        columns: 12,
        schema: z.string().trim().max(500).optional(),
      }),

      recipientId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        schema: z.uuid(),
      }),
      requestedCredits: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.requestedCredits",
        schema: z.number(),
      }),
      revokedCredits: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.revokedCredits",
        schema: z.number(),
      }),
      unrecoveredCredits: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.unrecoveredCredits",
        schema: z.number(),
      }),
      balanceAfter: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.balanceAfter",
        schema: z.number(),
      }),
      packs: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.packs",
        schema: z.array(
          z.object({
            packId: z.uuid(),
            revoked: z.number(),
            remaining: z.number(),
            transactionId: z.uuid(),
          }),
        ),
      }),
      message: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.message",
        schema: z.string(),
      }),
      backButton: backButton(scopedTranslation, {
        label: "post.widget.back",
        icon: "arrow-left",
        variant: "outline",
        usage: { request: "data" },
      }),
      submitButton: submitButton(scopedTranslation, {
        label: "post.widget.submit",
        icon: "send",
        variant: "destructive",
        className: "w-full",
        usage: { request: "data" },
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "errors.validation.title",
      description: "errors.validation.description",
    },
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "errors.unauthorized.title",
      description: "errors.unauthorized.description",
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "errors.forbidden.title",
      description: "errors.forbidden.description",
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "errors.notFound.title",
      description: "errors.notFound.description",
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "errors.conflict.title",
      description: "errors.conflict.description",
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "errors.server.title",
      description: "errors.server.description",
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "errors.network.title",
      description: "errors.network.description",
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
    title: "success.title",
    description: "success.description",
  },

  examples: {
    requests: {
      default: {
        userId: "c457d93b-9800-4992-81e6-63870bacc56d",
        packId: "4f00f796-dcdd-40ce-a8da-623322c78696",
        reason: CreditRevokeReason.FRAUD_REFUND,
        note: "Whop refund r_123",
      },
      byAmount: {
        userId: "c457d93b-9800-4992-81e6-63870bacc56d",
        amount: 1500,
        reason: CreditRevokeReason.DUPLICATE_GRANT,
      },
    },
    responses: {
      default: {
        recipientId: "c457d93b-9800-4992-81e6-63870bacc56d",
        requestedCredits: 2000,
        revokedCredits: 2000,
        unrecoveredCredits: 0,
        balanceAfter: 350,
        packs: [
          {
            packId: "4f00f796-dcdd-40ce-a8da-623322c78696",
            revoked: 2000,
            remaining: 0,
            transactionId: "0b7c6f0e-4d1a-4a8e-9a43-2f3c1d5e6a7b",
          },
        ],
        message: "Revoked 2,000 of 2,000 credits. Balance now 350.",
      },
    },
  },
});

export type AdminRevokeCreditsPostRequestOutput =
  typeof POST.types.RequestOutput;
export type AdminRevokeCreditsPostResponseOutput =
  typeof POST.types.ResponseOutput;

const definitions = { POST };
export default definitions;
