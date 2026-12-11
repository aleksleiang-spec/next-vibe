/**
 * API Key management by id
 * PATCH  /api-keys/[id]  set or clear the key's monthly spend cap
 * DELETE /api-keys/[id]  revoke the key
 */

import { translatedValueSchema } from "next-vibe/core/definition/common.schema";
import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
  FieldDataType,
  LayoutType,
  Methods,
  WidgetType,
} from "next-vibe/core/definition/enums";
import { uiActionResultSchema } from "next-vibe/core/definition/ui-action-result";
import { UserRole } from "next-vibe/identity/roles/enum";
import { lazyWidget } from "next-vibe/unified-ui/_shared/lazy-widget";
import { customWidgetObject } from "next-vibe/unified-ui/_shared/utils";
import {
  objectField,
  requestField,
  requestUrlPathParamsField,
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { actionReviewRequestSchema } from "next-vibe/unified-ui/templates/action/quote-schema";
import { z } from "zod";

import { apiKeyReviewEndpoint } from "../action";
import {
  API_KEY_ERROR_TYPES,
  API_KEY_ROLES,
  apiKeySpendLimitSchema,
} from "../definition";
import { scopedTranslation } from "../i18n";

const ApiKeyRevokeWidget = lazyWidget(() =>
  import("../widget").then((m) => ({ default: m.ApiKeyRevokeWidget })),
);

const { DELETE } = createEndpoint({
  scopedTranslation,
  method: Methods.DELETE,
  path: ["api-keys", "[id]"],
  title: "revoke.title",
  titleShort: "revoke.titleShort",
  description: "revoke.description",
  icon: "trash",
  category: "account",
  tags: ["revoke.tag"],
  allowedRoles: API_KEY_ROLES,
  ui: {
    kind: "action",
    job: "my-account",
    scope: "self",
    recordOf: "apiKey",
    preview: { title: "revoke.title" },
    eligibility: { endpoint: apiKeyReviewEndpoint },
  },
  fields: customWidgetObject({
    render: ApiKeyRevokeWidget,
    usage: { request: "data&urlPathParams", response: true },
    children: {
      id: requestUrlPathParamsField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.UUID,
        label: "revoke.title",
        description: "revoke.description",
        schema: z.string().uuid(),
      }),
      review: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        hidden: true,
        schema: actionReviewRequestSchema.required().optional(),
      }),
      actionResult: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        schema: uiActionResultSchema.optional(),
      }),
      message: responseField(scopedTranslation, {
        type: WidgetType.ALERT,
        label: "revoke.response.message",
        schema: translatedValueSchema,
      }),
    },
  }),
  errorTypes: API_KEY_ERROR_TYPES,
  successTypes: {
    title: "revoke.success.title",
    description: "revoke.success.description",
  },
  examples: {
    requests: { default: {} },
    urlPathParams: { default: { id: "00000000-0000-0000-0000-000000000000" } },
    responses: { default: { message: "revoke.response.message" } },
  },
});

const ROLES = [
  UserRole.CUSTOMER,
  UserRole.ADMIN,
  UserRole.PARTNER_ADMIN,
  UserRole.PARTNER_EMPLOYEE,
  // Budgets are set by a human in the UI or CLI, never by an agent session.
  UserRole.AI_TOOL_OFF,
] as const;

const { PATCH } = createEndpoint({
  scopedTranslation,
  method: Methods.PATCH,
  path: ["api-keys", "[id]"],
  title: "limit.title",
  titleShort: "limit.titleShort",
  description: "limit.description",
  icon: "wallet",
  category: "account",
  tags: ["limit.tag"],
  allowedRoles: ROLES,
  fields: objectField(scopedTranslation, {
    type: WidgetType.CONTAINER,
    title: "limit.title",
    layoutType: LayoutType.GRID,
    columns: 12,
    usage: { request: "data&urlPathParams", response: true } as const,
    children: {
      id: requestUrlPathParamsField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.UUID,
        label: "limit.form.id",
        description: "limit.form.idDescription",
        schema: z.string().uuid(),
      }),
      monthlySpendLimit: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "limit.form.monthlySpendLimit",
        description: "limit.form.monthlySpendLimitDescription",
        schema: apiKeySpendLimitSchema,
      }),
      message: responseField(scopedTranslation, {
        type: WidgetType.ALERT,
        label: "limit.response.message",
        schema: translatedValueSchema,
      }),
    },
  }),
  errorTypes: API_KEY_ERROR_TYPES,
  successTypes: {
    title: "limit.success.title",
    description: "limit.success.description",
  },
  examples: {
    urlPathParams: {
      default: { id: "00000000-0000-0000-0000-000000000000" },
      clear: { id: "00000000-0000-0000-0000-000000000000" },
    },
    requests: {
      default: { monthlySpendLimit: 500 },
      clear: { monthlySpendLimit: null },
    },
    responses: {
      default: { message: "limit.response.set" },
      clear: { message: "limit.response.cleared" },
    },
  },
});

const apiKeyRevokeEndpoints = { PATCH, DELETE } as const;
export default apiKeyRevokeEndpoints;

export type ApiKeyDeleteResponseOutput = typeof DELETE.types.ResponseOutput;
export type ApiKeyPatchRequestOutput = typeof PATCH.types.RequestOutput;
export type ApiKeyPatchResponseOutput = typeof PATCH.types.ResponseOutput;
