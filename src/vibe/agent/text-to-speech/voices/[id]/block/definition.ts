/**
 * Block a cloned voice (admin)
 * POST /vibe/agent/text-to-speech/voices/[id]/block  block or unblock; the owner sees the reason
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
import {
  objectField,
  requestField,
  requestUrlPathParamsField,
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import { VOICE_BLOCK_ALIAS } from "../../constants";
import { VOICE_ERROR_TYPES } from "../../definition";
import { scopedTranslation } from "../../i18n";

const EXAMPLE_ID = "7b1f3c2e-4d5a-4e6f-8a9b-0c1d2e3f4a5b";

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["vibe", "agent", "text-to-speech", "voices", "[id]", "block"],
  aliases: [VOICE_BLOCK_ALIAS] as const,
  title: "block.title",
  titleShort: "block.titleShort",
  description: "block.description",
  icon: "shield-off",
  category: "ai",
  subCategory: "Generation",
  tags: ["tags.voices", "tags.voiceClone"],
  allowedRoles: [UserRole.ADMIN, UserRole.AI_TOOL_OFF] as const,
  fields: objectField(scopedTranslation, {
    type: WidgetType.CONTAINER,
    title: "block.title",
    description: "block.description",
    layoutType: LayoutType.GRID,
    columns: 12,
    usage: { request: "data&urlPathParams", response: true } as const,
    children: {
      id: requestUrlPathParamsField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.UUID,
        label: "block.fields.id.label",
        description: "block.fields.id.description",
        schema: z.uuid(),
      }),
      blocked: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "block.fields.blocked.label",
        description: "block.fields.blocked.description",
        columns: 12,
        schema: z.boolean().default(true),
      }),
      reason: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXTAREA,
        label: "block.fields.reason.label",
        description: "block.fields.reason.description",
        placeholder: "block.fields.reason.placeholder",
        columns: 12,
        schema: z.string().trim().max(500).optional(),
      }),
      message: responseField(scopedTranslation, {
        type: WidgetType.ALERT,
        label: "block.response.message",
        schema: translatedValueSchema,
      }),
    },
  }),
  errorTypes: VOICE_ERROR_TYPES,
  successTypes: {
    title: "block.success.title",
    description: "block.success.description",
  },
  examples: {
    urlPathParams: { default: { id: EXAMPLE_ID }, lift: { id: EXAMPLE_ID } },
    requests: {
      default: { blocked: true, reason: "Reported as impersonation" },
      lift: { blocked: false },
    },
    responses: {
      default: { message: "block.blockedDone" },
      lift: { message: "block.unblockedDone" },
    },
  },
});

const voiceBlockEndpoints = { POST } as const;
export default voiceBlockEndpoints;

export type VoiceBlockRequestOutput = typeof POST.types.RequestOutput;
export type VoiceBlockResponseOutput = typeof POST.types.ResponseOutput;
