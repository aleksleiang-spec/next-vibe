/**
 * One cloned voice
 * PATCH  /vibe/agent/text-to-speech/voices/[id]  rename, choose for reading chat replies
 * DELETE /vibe/agent/text-to-speech/voices/[id]  delete the voice and its reference clip
 */

import { translatedValueSchema } from "next-vibe/core/definition/common.schema";
import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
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
  requestUrlPathParamsField,
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { apiClient } from "next-vibe/unified-ui/hooks/store";
import { z } from "zod";

import {
  VOICE_DELETE_ALIAS,
  VOICE_NAME_MAX_LENGTH,
  VOICE_UPDATE_ALIAS,
} from "../constants";
import voicesEndpoints, { VOICE_ERROR_TYPES, VOICE_ROLES } from "../definition";
import { scopedTranslation } from "../i18n";

const VoiceDeleteWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.VoiceDeleteWidget })),
);

const EXAMPLE_ID = "7b1f3c2e-4d5a-4e6f-8a9b-0c1d2e3f4a5b";

const { PATCH } = createEndpoint({
  scopedTranslation,
  method: Methods.PATCH,
  path: ["vibe", "agent", "text-to-speech", "voices", "[id]"],
  aliases: [VOICE_UPDATE_ALIAS] as const,
  title: "update.title",
  titleShort: "update.titleShort",
  description: "update.description",
  icon: "mic",
  category: "ai",
  subCategory: "Generation",
  tags: ["tags.voices"],
  allowedRoles: VOICE_ROLES,
  fields: objectField(scopedTranslation, {
    type: WidgetType.CONTAINER,
    title: "update.title",
    layoutType: LayoutType.GRID,
    columns: 12,
    usage: { request: "data&urlPathParams", response: true } as const,
    children: {
      id: requestUrlPathParamsField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.UUID,
        label: "update.fields.id.label",
        description: "update.fields.id.description",
        schema: z.uuid(),
      }),
      name: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "update.fields.name.label",
        description: "update.fields.name.description",
        columns: 12,
        schema: z.string().trim().min(1).max(VOICE_NAME_MAX_LENGTH).optional(),
      }),
      readAloud: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "update.fields.readAloud.label",
        description: "update.fields.readAloud.description",
        columns: 12,
        schema: z.boolean().optional(),
      }),
      message: responseField(scopedTranslation, {
        type: WidgetType.ALERT,
        label: "update.response.message",
        schema: translatedValueSchema,
      }),
    },
  }),
  errorTypes: VOICE_ERROR_TYPES,
  successTypes: {
    title: "update.success.title",
    description: "update.success.description",
  },
  options: {
    mutationOptions: {
      onSuccess: async ({ logger }) => {
        await apiClient.refetchEndpoint(voicesEndpoints.GET, logger);
      },
    },
  },
  examples: {
    urlPathParams: { default: { id: EXAMPLE_ID }, rename: { id: EXAMPLE_ID } },
    requests: {
      default: { readAloud: true },
      rename: { name: "Story voice" },
    },
    responses: {
      default: { message: "update.saved" },
      rename: { message: "update.saved" },
    },
  },
});

const { DELETE } = createEndpoint({
  scopedTranslation,
  method: Methods.DELETE,
  path: ["vibe", "agent", "text-to-speech", "voices", "[id]"],
  aliases: [VOICE_DELETE_ALIAS] as const,
  title: "remove.title",
  titleShort: "remove.titleShort",
  description: "remove.description",
  icon: "trash",
  category: "ai",
  subCategory: "Generation",
  tags: ["tags.voices"],
  // Deleting a voice is a human decision: never an AI tool.
  allowedRoles: [...VOICE_ROLES, UserRole.AI_TOOL_OFF] as const,
  fields: customWidgetObject({
    render: VoiceDeleteWidget,
    usage: { request: "urlPathParams", response: true } as const,
    children: {
      id: requestUrlPathParamsField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.UUID,
        label: "remove.fields.id.label",
        description: "remove.fields.id.description",
        schema: z.uuid(),
      }),
      message: responseField(scopedTranslation, {
        type: WidgetType.ALERT,
        label: "remove.response.message",
        schema: translatedValueSchema,
      }),
    },
  }),
  errorTypes: VOICE_ERROR_TYPES,
  successTypes: {
    title: "remove.success.title",
    description: "remove.success.description",
  },
  options: {
    mutationOptions: {
      onSuccess: async ({ logger }) => {
        await apiClient.refetchEndpoint(voicesEndpoints.GET, logger);
      },
    },
  },
  examples: {
    urlPathParams: { default: { id: EXAMPLE_ID } },
    responses: { default: { message: "remove.deleted" } },
  },
});

const voiceEndpoints = { PATCH, DELETE } as const;
export default voiceEndpoints;

export type VoicePatchRequestOutput = typeof PATCH.types.RequestOutput;
export type VoicePatchResponseOutput = typeof PATCH.types.ResponseOutput;
export type VoiceDeleteResponseOutput = typeof DELETE.types.ResponseOutput;
