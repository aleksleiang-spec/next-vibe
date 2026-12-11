/**
 * API Keys - endpoint definitions
 * GET  /api-keys  list the caller's keys (prefix + last used only) + API base URL
 * POST /api-keys  create a key (full key is returned ONCE)
 */

import { dateSchema } from "next-vibe/core/definition/common.schema";
import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
  EndpointErrorTypes,
  FieldDataType,
  Methods,
  WidgetType,
} from "next-vibe/core/definition/enums";
import { uiActionResultSchema } from "next-vibe/core/definition/ui-action-result";
import { UserRole } from "next-vibe/identity/roles/enum";
import { lazyWidget } from "next-vibe/unified-ui/_shared/lazy-widget";
import { customWidgetObject } from "next-vibe/unified-ui/_shared/utils";
import {
  requestField,
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { actionReviewRequestSchema } from "next-vibe/unified-ui/templates/action/quote-schema";
import { z } from "zod";

import {
  apiKeyNameSchema,
  apiKeyProviderPoliciesSchema,
  apiKeyReviewEndpoint,
} from "./action";
import {
  API_KEY_SPEND_LIMIT_MAX,
  API_KEY_SPEND_LIMIT_MIN,
  API_KEYS_ALIAS,
} from "./constants";
import { scopedTranslation } from "./i18n";
import { ApiUnlockSource } from "./unlock/enum";
import { apiUnlockStatusSchema } from "./unlock/schema";

const ApiKeysContainer = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.ApiKeysContainer })),
);

const ApiKeyCreateWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.ApiKeyCreateWidget })),
);

export const API_KEY_ROLES = [
  UserRole.CUSTOMER,
  UserRole.ADMIN,
  UserRole.PARTNER_ADMIN,
  UserRole.PARTNER_EMPLOYEE,
  // A key must be created by a human in the UI, never by an agent session.
  UserRole.AI_TOOL_OFF,
] as const;

/** Monthly per-key spend cap in credits; null clears it (no cap). */
export const apiKeySpendLimitSchema = z.coerce
  .number()
  .min(API_KEY_SPEND_LIMIT_MIN)
  .max(API_KEY_SPEND_LIMIT_MAX)
  .nullable();

export const API_KEY_ERROR_TYPES = {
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
    title: "errors.conflict.title",
    description: "errors.conflict.description",
  },
} as const;

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["api-keys"],
  aliases: [API_KEYS_ALIAS] as const,
  title: "list.title",
  titleShort: "list.titleShort",
  description: "list.description",
  icon: "key",
  category: "account",
  tags: ["list.tag"],
  allowedRoles: API_KEY_ROLES,
  fields: customWidgetObject({
    render: ApiKeysContainer,
    usage: { response: true } as const,
    children: {
      baseUrl: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "list.response.baseUrl",
        schema: z.string(),
      }),
      isPaid: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "list.response.isPaid",
        schema: z.boolean(),
      }),
      spendResetsAt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "list.response.spendResetsAt",
        schema: dateSchema,
      }),
      apiUnlock: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "list.response.apiUnlock",
        schema: apiUnlockStatusSchema,
      }),
      keys: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "list.response.keys",
        schema: z.array(
          z.object({
            id: z.string().uuid(),
            name: z.string(),
            keyPrefix: z.string(),
            lastUsedAt: dateSchema.nullable(),
            createdAt: dateSchema,
            revokedAt: dateSchema.nullable(),
            rateLimitPerMinute: z.number(),
            /** Monthly cap in credits; null = no cap. */
            monthlySpendLimit: z.number().nullable(),
            /** Credits billed through the key this UTC month. */
            spentThisMonth: z.number(),
            /** Credits billed through the key since creation. */
            spentTotal: z.number(),
          }),
        ),
      }),
    },
  }),
  errorTypes: API_KEY_ERROR_TYPES,
  successTypes: {
    title: "list.success.title",
    description: "list.success.description",
  },
  examples: {
    responses: {
      default: {
        baseUrl: "https://example.com/api/en-US/v1",
        isPaid: true,
        spendResetsAt: "2026-12-01T00:00:00.000Z",
        apiUnlock: {
          unlocked: true,
          source: ApiUnlockSource.WAITING_PERIOD,
          unlocksAt: null,
          unlocksInHours: null,
          hold: null,
          waitDays: 7,
          dailyCap: 800,
          spentToday: 0,
          trustedCreditsLeft: 0,
          idCheckEnabled: false,
          appealAllowed: false,
          appealAvailableAt: null,
          selfieCode: null,
          selfieCodeExpiresAt: null,
          verification: null,
        },
        keys: [
          {
            id: "00000000-0000-0000-0000-000000000000",
            name: "My app",
            keyPrefix: "sk-unb-exampl",
            lastUsedAt: "2026-11-20T10:00:00.000Z",
            createdAt: "2026-11-01T10:00:00.000Z",
            revokedAt: null,
            rateLimitPerMinute: 1200,
            monthlySpendLimit: 500,
            spentThisMonth: 125.5,
            spentTotal: 980.25,
          },
        ],
      },
    },
  },
});

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["api-keys"],
  title: "create.title",
  titleShort: "create.titleShort",
  description: "create.description",
  icon: "key",
  category: "account",
  tags: ["create.tag"],
  allowedRoles: API_KEY_ROLES,
  ui: {
    kind: "action",
    job: "my-account",
    scope: "self",
    recordOf: "apiKey",
    preview: { title: "create.title" },
    eligibility: { endpoint: apiKeyReviewEndpoint },
  },
  fields: customWidgetObject({
    render: ApiKeyCreateWidget,
    usage: { request: "data", response: true },
    children: {
      name: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "create.form.name",
        description: "create.form.namePlaceholder",
        schema: apiKeyNameSchema,
      }),
      monthlySpendLimit: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "create.form.monthlySpendLimit",
        description: "create.form.monthlySpendLimitDescription",
        schema: apiKeySpendLimitSchema.optional(),
      }),
      acceptProviderPolicies: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "create.form.acceptProviderPolicies",
        description: "create.form.acceptProviderPoliciesDescription",
        schema: apiKeyProviderPoliciesSchema,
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
      key: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "create.response.key",
        schema: z.string(),
      }),
      id: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "create.response.id",
        schema: z.string().uuid(),
      }),
      keyPrefix: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "create.response.keyPrefix",
        schema: z.string(),
      }),
    },
  }),
  errorTypes: API_KEY_ERROR_TYPES,
  successTypes: {
    title: "create.success.title",
    description: "create.success.description",
  },
  examples: {
    requests: {
      default: { name: "My app", acceptProviderPolicies: true },
      capped: {
        name: "Nightly batch",
        monthlySpendLimit: 500,
        acceptProviderPolicies: true,
      },
    },
    responses: {
      default: {
        key: "sk-unb-example",
        id: "00000000-0000-0000-0000-000000000000",
        keyPrefix: "sk-unb-example",
      },
    },
  },
});

const apiKeysEndpoints = { GET, POST } as const;
export default apiKeysEndpoints;

export type ApiKeysGetResponseOutput = typeof GET.types.ResponseOutput;
export type ApiKeysPostRequestOutput = typeof POST.types.RequestOutput;
export type ApiKeysPostResponseOutput = typeof POST.types.ResponseOutput;
