import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
  FieldDataType,
  Methods,
  WidgetType,
} from "next-vibe/core/definition/enums";
import { uiActionEvaluationSchema } from "next-vibe/core/definition/ui-action-result";
import { lazyWidget } from "next-vibe/unified-ui/_shared/lazy-widget";
import { customWidgetObject } from "next-vibe/unified-ui/_shared/utils";
import {
  requestField,
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";

import { apiKeyEvaluateInputSchema, revokeKeyInputSchema } from "../action";
import { API_KEY_ERROR_TYPES, API_KEY_ROLES } from "../definition";
import { scopedTranslation } from "../i18n";

const ReviewWidget = lazyWidget(() =>
  import("../widget").then((module) => ({
    default: module.ApiKeyReviewWidget,
  })),
);

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["api-keys", "review"],
  aliases: ["review-api-key-action"],
  title: "create.title",
  titleShort: "create.titleShort",
  description: "create.description",
  icon: "key",
  category: "account",
  tags: ["create.tag", "revoke.tag"],
  allowedRoles: API_KEY_ROLES,
  navigation: { web: false },
  ui: { kind: "record", job: "my-account", scope: "self" },
  fields: customWidgetObject({
    render: ReviewWidget,
    usage: { request: "data", response: true },
    children: {
      review: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        schema: apiKeyEvaluateInputSchema,
      }),
      evaluation: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        schema: uiActionEvaluationSchema,
      }),
      key: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        schema: revokeKeyInputSchema.optional(),
      }),
    },
  }),
  errorTypes: API_KEY_ERROR_TYPES,
  successTypes: {
    title: "list.success.title",
    description: "list.success.description",
  },
  examples: {
    requests: {
      default: {
        review: {
          kind: "create",
          name: "Fixture",
          requestRevision: "00000000-0000-4000-8000-000000000001",
        },
      },
    },
    responses: {
      default: {
        evaluation: {
          version: 1,
          action: { method: Methods.POST, path: ["api-keys"] },
          selection: {
            scope: {
              kind: "self",
              instanceId: "example",
              userId: "00000000-0000-4000-8000-000000000002",
            },
            requestRevision: "00000000-0000-4000-8000-000000000001",
            records: [
              {
                recordOf: "account",
                id: "00000000-0000-4000-8000-000000000002",
              },
            ],
          },
          outcome: { status: "ineligible", reason: "keyIneligible" },
        },
      },
    },
  },
});

export type ApiKeyEvaluationOutput = typeof GET.types.ResponseOutput;
export default { GET };
