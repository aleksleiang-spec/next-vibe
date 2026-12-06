/**
 * API unlock appeal - endpoint definition
 * POST /api-keys/unlock/appeal  after a rejected ID check: ask for a second
 *                               look with a short message and, while ID
 *                               checks are switched on, an optional new
 *                               document photo with the mandatory selfie
 *                               and code (mail only, never stored).
 *                               One open appeal at a time; a further one
 *                               only 7 days after the last decision.
 */

import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
  FieldDataType,
  Methods,
  WidgetType,
} from "next-vibe/core/definition/enums";
import { lazyWidget } from "next-vibe/unified-ui/_shared/lazy-widget";
import { customWidgetObject } from "next-vibe/unified-ui/_shared/utils";
import {
  backButton,
  requestField,
  responseField,
  submitButton,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { apiClient } from "next-vibe/unified-ui/hooks/store";
import { z } from "zod";

import { API_KEY_ROLES } from "../../definition";
import {
  API_UNLOCK_APPEAL_ALIAS,
  API_UNLOCK_APPEAL_MESSAGE_MAX,
  API_UNLOCK_APPEAL_MESSAGE_MIN,
  API_UNLOCK_MAX_FILE_BASE64_CHARS,
} from "../constants";
import { API_UNLOCK_ERROR_TYPES } from "../definition";
import {
  ApiVerificationStatus,
  ApiVerificationStatusDB,
  IdDocumentTypeDB,
  IdDocumentTypeOptions,
} from "../enum";
import { scopedTranslation } from "../i18n";

const ApiUnlockAppealWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.ApiUnlockAppealWidget })),
);

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["api-keys", "unlock", "appeal"],
  aliases: [API_UNLOCK_APPEAL_ALIAS] as const,
  title: "appeal.title",
  titleShort: "appeal.titleShort",
  description: "appeal.description",
  icon: "shield",
  category: "account",
  tags: ["tag"],
  allowedRoles: API_KEY_ROLES,
  options: {
    mutationOptions: {
      onSuccess: async (data) => {
        const unlockDefinition = await import("../definition");
        const apiKeysDefinition = await import("../../definition");
        await apiClient.refetchEndpoint(
          unlockDefinition.default.GET,
          data.logger,
        );
        await apiClient.refetchEndpoint(
          apiKeysDefinition.default.GET,
          data.logger,
        );
      },
    },
  },
  fields: customWidgetObject({
    render: ApiUnlockAppealWidget,
    usage: { request: "data", response: true } as const,
    children: {
      message: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXTAREA,
        label: "appeal.fields.message.label",
        description: "appeal.fields.message.description",
        placeholder: "appeal.fields.message.placeholder",
        schema: z
          .string()
          .trim()
          .min(API_UNLOCK_APPEAL_MESSAGE_MIN, {
            message: "appeal.fields.message.validation.tooShort",
          })
          .max(API_UNLOCK_APPEAL_MESSAGE_MAX, {
            message: "appeal.fields.message.validation.tooLong",
          }),
      }),
      documentType: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "appeal.fields.documentType.label",
        description: "appeal.fields.documentType.description",
        options: IdDocumentTypeOptions,
        schema: z.enum(IdDocumentTypeDB).optional(),
      }),
      document: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.FILE,
        label: "appeal.fields.document.label",
        description: "appeal.fields.document.description",
        accept: "image/jpeg,image/png,image/webp,image/heic,application/pdf",
        schema: z
          .string()
          .max(API_UNLOCK_MAX_FILE_BASE64_CHARS, {
            message: "submit.fields.document.validation.tooLarge",
          })
          .optional(),
      }),
      selfie: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.FILE,
        label: "submit.fields.selfie.label",
        description: "submit.fields.selfie.description",
        accept: "image/jpeg,image/png,image/webp,image/heic",
        schema: z
          .string()
          .max(API_UNLOCK_MAX_FILE_BASE64_CHARS, {
            message: "submit.fields.document.validation.tooLarge",
          })
          .optional(),
      }),
      consent: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "appeal.fields.consent.label",
        description: "appeal.fields.consent.description",
        schema: z.boolean().optional(),
      }),
      biometricConsent: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "submit.fields.biometricConsent.label",
        description: "appeal.fields.consent.description",
        schema: z.boolean().optional(),
      }),
      verificationId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "appeal.response.verificationId",
        schema: z.string().uuid(),
      }),
      verificationStatus: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "appeal.response.status",
        schema: z.enum(ApiVerificationStatusDB),
      }),
      backButton: backButton(scopedTranslation, {
        label: "appeal.backButton",
        icon: "arrow-left",
        variant: "outline",
        usage: { request: "data" },
      }),
      submitButton: submitButton(scopedTranslation, {
        label: "appeal.submitButton.label",
        loadingText: "appeal.submitButton.loading",
        icon: "send",
        variant: "primary",
        className: "ml-auto",
        usage: { request: "data" },
      }),
    },
  }),
  errorTypes: API_UNLOCK_ERROR_TYPES,
  successTypes: {
    title: "appeal.success.title",
    description: "appeal.success.description",
  },
  examples: {
    requests: {
      default: {
        message:
          "The card belongs to my partner, we share the account. I can send a photo of their ID too.",
      },
    },
    responses: {
      default: {
        verificationId: "00000000-0000-0000-0000-000000000000",
        verificationStatus: ApiVerificationStatus.PENDING,
      },
    },
  },
});

const apiUnlockAppealEndpoints = { POST } as const;
export default apiUnlockAppealEndpoints;

export type ApiUnlockAppealPostRequestOutput = typeof POST.types.RequestOutput;
export type ApiUnlockAppealPostResponseOutput =
  typeof POST.types.ResponseOutput;
