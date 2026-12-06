/**
 * API unlock - endpoint definitions
 * GET  /api-keys/unlock  the caller's unlock status (why the API is limited,
 *                        when it unlocks, today's cap, the newest ID check)
 * POST /api-keys/unlock  submit an ID check (document photo plus a selfie
 *                        holding the document and a handwritten slip with the
 *                        one-time code from the status). The files go to a
 *                        reviewer by mail and are never stored on our servers.
 */

import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
  EndpointErrorTypes,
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

import { API_KEY_ROLES } from "../definition";
import {
  API_UNLOCK_ALIAS,
  API_UNLOCK_MAX_FILE_BASE64_CHARS,
  API_UNLOCK_SUBMIT_ALIAS,
} from "./constants";
import {
  ApiUnlockSource,
  ApiVerificationStatus,
  ApiVerificationStatusDB,
  IdDocumentType,
  IdDocumentTypeDB,
  IdDocumentTypeOptions,
} from "./enum";
import { scopedTranslation } from "./i18n";
import { apiUnlockStatusSchema } from "./schema";

const ApiUnlockStatusWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.ApiUnlockStatusWidget })),
);

const ApiUnlockSubmitWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.ApiUnlockSubmitWidget })),
);

/** Base64 file content as the file field sends it. */
const fileSchema = z
  .string()
  .min(16, { message: "submit.fields.document.validation.required" })
  .max(API_UNLOCK_MAX_FILE_BASE64_CHARS, {
    message: "submit.fields.document.validation.tooLarge",
  });

export const API_UNLOCK_ERROR_TYPES = {
  [EndpointErrorTypes.VALIDATION_FAILED]: {
    title: "errors.validation.title",
    description: "errors.validation.description",
  },
  [EndpointErrorTypes.UNAUTHORIZED]: {
    title: "errors.unauthorized.title",
    description: "errors.unauthorized.description",
  },
  [EndpointErrorTypes.SERVER_ERROR]: {
    title: "errors.server.title",
    description: "errors.server.description",
  },
  [EndpointErrorTypes.UNKNOWN_ERROR]: {
    title: "errors.unknown.title",
    description: "errors.unknown.description",
  },
  [EndpointErrorTypes.NETWORK_ERROR]: {
    title: "errors.network.title",
    description: "errors.network.description",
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
  [EndpointErrorTypes.UNSAVED_CHANGES]: {
    title: "errors.unsaved.title",
    description: "errors.unsaved.description",
  },
} as const;

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["api-keys", "unlock"],
  aliases: [API_UNLOCK_ALIAS] as const,
  title: "status.title",
  titleShort: "status.titleShort",
  description: "status.description",
  icon: "shield",
  category: "account",
  tags: ["tag"],
  allowedRoles: API_KEY_ROLES,
  fields: customWidgetObject({
    render: ApiUnlockStatusWidget,
    usage: { response: true } as const,
    children: {
      status: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "status.response.status",
        schema: apiUnlockStatusSchema,
      }),
    },
  }),
  errorTypes: API_UNLOCK_ERROR_TYPES,
  successTypes: {
    title: "status.success.title",
    description: "status.success.description",
  },
  examples: {
    responses: {
      default: {
        status: {
          unlocked: false,
          source: ApiUnlockSource.LOCKED,
          unlocksAt: "2026-12-11T10:00:00.000Z",
          unlocksInHours: 166,
          hold: null,
          waitDays: 7,
          dailyCap: 800,
          spentToday: 35.5,
          trustedCreditsLeft: 0,
          idCheckEnabled: false,
          appealAllowed: false,
          appealAvailableAt: null,
          selfieCode: null,
          selfieCodeExpiresAt: null,
          verification: null,
        },
      },
    },
  },
});

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["api-keys", "unlock"],
  aliases: [API_UNLOCK_SUBMIT_ALIAS] as const,
  title: "submit.title",
  titleShort: "submit.titleShort",
  description: "submit.description",
  icon: "shield",
  category: "account",
  tags: ["tag"],
  // A human uploads their own ID in the UI; never an agent session.
  allowedRoles: API_KEY_ROLES,
  options: {
    mutationOptions: {
      onSuccess: async (data) => {
        const apiKeysDefinition = await import("../definition");
        await apiClient.refetchEndpoint(GET, data.logger);
        await apiClient.refetchEndpoint(
          apiKeysDefinition.default.GET,
          data.logger,
        );
      },
    },
  },
  fields: customWidgetObject({
    render: ApiUnlockSubmitWidget,
    usage: { request: "data", response: true } as const,
    children: {
      documentType: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "submit.fields.documentType.label",
        description: "submit.fields.documentType.description",
        options: IdDocumentTypeOptions,
        schema: z.enum(IdDocumentTypeDB),
      }),
      document: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.FILE,
        label: "submit.fields.document.label",
        description: "submit.fields.document.description",
        accept: "image/jpeg,image/png,image/webp,image/heic,application/pdf",
        schema: fileSchema,
      }),
      selfie: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.FILE,
        label: "submit.fields.selfie.label",
        description: "submit.fields.selfie.description",
        accept: "image/jpeg,image/png,image/webp,image/heic",
        schema: z
          .string()
          .min(16, { message: "submit.fields.selfie.validation.required" })
          .max(API_UNLOCK_MAX_FILE_BASE64_CHARS, {
            message: "submit.fields.document.validation.tooLarge",
          }),
      }),
      consent: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "submit.fields.consent.label",
        description: "submit.fields.consent.description",
        schema: z.boolean().refine((value) => value, {
          message: "submit.fields.consent.validation.required",
        }),
      }),
      biometricConsent: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "submit.fields.biometricConsent.label",
        description: "submit.fields.biometricConsent.description",
        schema: z.boolean().refine((value) => value, {
          message: "submit.fields.biometricConsent.validation.required",
        }),
      }),
      verificationId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "submit.response.verificationId",
        schema: z.string().uuid(),
      }),
      verificationStatus: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "submit.response.status",
        schema: z.enum(ApiVerificationStatusDB),
      }),
      backButton: backButton(scopedTranslation, {
        label: "submit.backButton",
        icon: "arrow-left",
        variant: "outline",
        usage: { request: "data" },
      }),
      submitButton: submitButton(scopedTranslation, {
        label: "submit.submitButton.label",
        loadingText: "submit.submitButton.loading",
        icon: "upload",
        variant: "primary",
        className: "ml-auto",
        usage: { request: "data" },
      }),
    },
  }),
  errorTypes: API_UNLOCK_ERROR_TYPES,
  successTypes: {
    title: "submit.success.title",
    description: "submit.success.description",
  },
  examples: {
    requests: {
      default: {
        documentType: IdDocumentType.PASSPORT,
        document:
          "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGNgYGD4DwABBAEAwS2OUAAAAABJRU5ErkJggg==",
        selfie:
          "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGNgYGD4DwABBAEAwS2OUAAAAABJRU5ErkJggg==",
        consent: true,
        biometricConsent: true,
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

const apiUnlockEndpoints = { GET, POST } as const;
export default apiUnlockEndpoints;

export type ApiUnlockGetResponseOutput = typeof GET.types.ResponseOutput;
export type ApiUnlockPostRequestOutput = typeof POST.types.RequestOutput;
export type ApiUnlockPostResponseOutput = typeof POST.types.ResponseOutput;
