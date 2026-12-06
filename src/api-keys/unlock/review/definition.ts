/**
 * API unlock review (admin) - endpoint definitions
 * GET  /api-keys/unlock/review  ID checks and appeals waiting for a decision
 * POST /api-keys/unlock/review  approve or reject one (an approved appeal
 *                               unlocks, a rejected one keeps the account
 *                               limited). Deletes the review mail (the only
 *                               copy of any images) from the review mailbox
 *                               right away.
 */

import { dateSchema } from "next-vibe/core/definition/common.schema";
import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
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
import { apiClient } from "next-vibe/unified-ui/hooks/store";
import { z } from "zod";

import { API_UNLOCK_DECIDE_ALIAS, API_UNLOCK_REVIEW_ALIAS } from "../constants";
import { API_UNLOCK_ERROR_TYPES } from "../definition";
import {
  ApiVerificationDecision,
  ApiVerificationDecisionDB,
  ApiVerificationDecisionOptions,
  ApiVerificationKind,
  ApiVerificationKindDB,
  ApiVerificationRejectReason,
  ApiVerificationRejectReasonDB,
  ApiVerificationRejectReasonOptions,
  ApiVerificationStatus,
  ApiVerificationStatusDB,
  IdDocumentType,
  IdDocumentTypeDB,
} from "../enum";
import { scopedTranslation } from "../i18n";

const ApiUnlockReviewListWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.ApiUnlockReviewListWidget })),
);

const ApiUnlockReviewDecideWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.ApiUnlockReviewDecideWidget })),
);

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["api-keys", "unlock", "review"],
  aliases: [API_UNLOCK_REVIEW_ALIAS] as const,
  title: "review.list.title",
  titleShort: "review.list.titleShort",
  description: "review.list.description",
  icon: "shield",
  category: "account",
  tags: ["tag"],
  allowedRoles: [UserRole.ADMIN] as const,
  fields: customWidgetObject({
    render: ApiUnlockReviewListWidget,
    usage: { response: true } as const,
    children: {
      pending: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "review.list.response.pending",
        schema: z.array(
          z.object({
            id: z.string().uuid(),
            kind: z.enum(ApiVerificationKindDB),
            userId: z.string().uuid(),
            email: z.string(),
            /** The user's appeal message; null for ID checks. */
            message: z.string().nullable(),
            /** Code the selfie must show; null = no document. */
            selfieCode: z.string().nullable(),
            /** Null = an appeal without a document. */
            documentType: z.enum(IdDocumentTypeDB).nullable(),
            hasSelfie: z.boolean(),
            submittedAt: dateSchema,
            /** Other accounts that submitted the very same file. */
            sameDocumentAccounts: z.number(),
          }),
        ),
      }),
    },
  }),
  errorTypes: API_UNLOCK_ERROR_TYPES,
  successTypes: {
    title: "review.list.success.title",
    description: "review.list.success.description",
  },
  examples: {
    responses: {
      default: {
        pending: [
          {
            id: "00000000-0000-0000-0000-000000000000",
            kind: ApiVerificationKind.ID_CHECK,
            userId: "00000000-0000-0000-0000-000000000001",
            email: "buyer@example.com",
            message: null,
            selfieCode: "UB-4821",
            documentType: IdDocumentType.PASSPORT,
            hasSelfie: true,
            submittedAt: "2026-12-04T10:00:00.000Z",
            sameDocumentAccounts: 0,
          },
          {
            id: "00000000-0000-0000-0000-000000000002",
            kind: ApiVerificationKind.APPEAL,
            userId: "00000000-0000-0000-0000-000000000003",
            email: "partner@example.com",
            message: "The card belongs to my partner, we share the account.",
            selfieCode: null,
            documentType: null,
            hasSelfie: false,
            submittedAt: "2026-12-04T12:00:00.000Z",
            sameDocumentAccounts: 0,
          },
        ],
      },
    },
  },
});

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["api-keys", "unlock", "review"],
  aliases: [API_UNLOCK_DECIDE_ALIAS] as const,
  title: "review.decide.title",
  titleShort: "review.decide.titleShort",
  description: "review.decide.description",
  icon: "shield",
  category: "account",
  tags: ["tag"],
  allowedRoles: [UserRole.ADMIN] as const,
  options: {
    mutationOptions: {
      onSuccess: async (data) => {
        await apiClient.refetchEndpoint(GET, data.logger);
      },
    },
  },
  fields: customWidgetObject({
    render: ApiUnlockReviewDecideWidget,
    usage: { request: "data", response: true } as const,
    children: {
      verificationId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.UUID,
        label: "review.decide.fields.verificationId.label",
        description: "review.decide.fields.verificationId.description",
        schema: z.string().uuid(),
      }),
      decision: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "review.decide.fields.decision.label",
        description: "review.decide.fields.decision.description",
        options: ApiVerificationDecisionOptions,
        schema: z.enum(ApiVerificationDecisionDB),
      }),
      rejectReason: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "review.decide.fields.rejectReason.label",
        description: "review.decide.fields.rejectReason.description",
        options: ApiVerificationRejectReasonOptions,
        schema: z.enum(ApiVerificationRejectReasonDB).optional(),
      }),
      status: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "review.decide.response.status",
        schema: z.enum(ApiVerificationStatusDB),
      }),
      decidedAt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "review.decide.response.decidedAt",
        schema: dateSchema,
      }),
      /** The review mail with the images is gone from the mailbox. */
      documentDeleted: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "review.decide.response.documentDeleted",
        schema: z.boolean(),
      }),
      backButton: backButton(scopedTranslation, {
        label: "review.decide.backButton",
        icon: "arrow-left",
        variant: "outline",
        usage: { request: "data" },
      }),
      submitButton: submitButton(scopedTranslation, {
        label: "review.decide.submitButton.label",
        loadingText: "review.decide.submitButton.loading",
        icon: "check",
        variant: "primary",
        className: "ml-auto",
        usage: { request: "data" },
      }),
    },
  }),
  errorTypes: API_UNLOCK_ERROR_TYPES,
  successTypes: {
    title: "review.decide.success.title",
    description: "review.decide.success.description",
  },
  examples: {
    requests: {
      default: {
        verificationId: "00000000-0000-0000-0000-000000000000",
        decision: ApiVerificationDecision.APPROVE,
      },
      reject: {
        verificationId: "00000000-0000-0000-0000-000000000000",
        decision: ApiVerificationDecision.REJECT,
        rejectReason: ApiVerificationRejectReason.NAME_MISMATCH,
      },
    },
    responses: {
      default: {
        status: ApiVerificationStatus.APPROVED,
        decidedAt: "2026-12-04T11:00:00.000Z",
        documentDeleted: true,
      },
    },
  },
});

const apiUnlockReviewEndpoints = { GET, POST } as const;
export default apiUnlockReviewEndpoints;

export type ApiUnlockReviewGetResponseOutput = typeof GET.types.ResponseOutput;
export type ApiUnlockReviewPostRequestOutput = typeof POST.types.RequestOutput;
export type ApiUnlockReviewPostResponseOutput =
  typeof POST.types.ResponseOutput;
