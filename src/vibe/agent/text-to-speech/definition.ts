/**
 * Text-to-Speech API Route Definition
 * Converts text to speech using AI providers (OpenAI TTS, ElevenLabs, Eden AI)
 */

import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
  EndpointErrorTypes,
  FieldDataType,
  Methods,
  WidgetType,
} from "next-vibe/core/definition/enums";
import { UserRole } from "next-vibe/identity/roles/enum";
import { Platform } from "next-vibe/platforms/platforms";
import { lazyWidget } from "next-vibe/unified-ui/_shared/lazy-widget";
import { customWidgetObject } from "next-vibe/unified-ui/_shared/utils";
import {
  requestField,
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import { ttsLanguageSchema } from "../shared/speech-language";
import { DEFAULT_TTS_VOICE_ID, TEXT_TO_SPEECH_ALIAS } from "./constants";
import { scopedTranslation } from "./i18n";
import { TtsModelId, TtsModelIdOptions } from "./models";

const TextToSpeechContainer = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.TextToSpeechContainer })),
);

/**
 * Text-to-Speech Endpoint (POST)
 * Converts text to speech audio using model-based provider routing
 */
const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["vibe", "agent", "text-to-speech"],
  allowedRoles: [UserRole.ADMIN, UserRole.CUSTOMER, UserRole.PUBLIC],
  defaultWebPinned: [UserRole.ADMIN, UserRole.CUSTOMER, UserRole.PUBLIC],
  timeoutMs: 0,
  title: "post.title",
  titleShort: "post.titleShort",
  description: "post.description",
  dynamicTitle: ({ request }) => {
    const text = request?.text;
    if (!text?.trim()) {
      return undefined;
    }
    const short = text.length > 50 ? `${text.slice(0, 50)}...` : text;
    return {
      message: "post.dynamicTitle" as const,
      messageParams: { text: short },
    };
  },
  aliases: [TEXT_TO_SPEECH_ALIAS],
  icon: "volume-2",
  category: "ai",
  ui: { scope: "self", webPage: { path: "create/speech" } },
  subCategory: "Generation",
  tags: ["tags.speech", "tags.tts", "tags.ai"],
  dynamicCredits: ({ response }) => response?.creditCost,

  fields: customWidgetObject({
    render: TextToSpeechContainer,
    usage: { request: "data", response: true } as const,
    children: {
      saveToStudio: requestField(scopedTranslation, {
        hidden: true,
        hiddenForPlatforms: [Platform.AI, Platform.MCP, Platform.CRON],
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        schema: z.boolean().optional(),
      }),

      // === REQUEST FIELDS ===
      text: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXTAREA,
        label: "post.text.label",
        description: "post.text.description",
        columns: 12,
        placeholder: "post.text.placeholder",
        schema: z.string().min(1).max(5000),
      }),
      voiceId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "post.voice.label",
        description: "post.voice.description",
        columns: 12,
        options: TtsModelIdOptions,
        schema: z.enum(TtsModelId).default(DEFAULT_TTS_VOICE_ID),
      }),
      customVoiceId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.UUID,
        label: "post.customVoice.label",
        description: "post.customVoice.description",
        columns: 12,
        schema: z.uuid().optional(),
      }),

      language: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "post.language.label",
        description: "post.language.description",
        schema: ttsLanguageSchema.optional(),
      }),
      audioUrl: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.audioUrl",
        schema: z.string(),
      }),
      creditCost: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.creditCost",
        schema: z.number().optional(),
      }),
      clonedVoiceId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.clonedVoiceId",
        schema: z.uuid().optional(),
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "post.errors.validation_failed.title",
      description: "post.errors.validation_failed.description",
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "post.errors.network_error.title",
      description: "post.errors.network_error.description",
    },
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "post.errors.unauthorized.title",
      description: "post.errors.unauthorized.description",
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "post.errors.forbidden.title",
      description: "post.errors.forbidden.description",
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "post.errors.not_found.title",
      description: "post.errors.not_found.description",
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "post.errors.server_error.title",
      description: "post.errors.server_error.description",
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "post.errors.unknown_error.title",
      description: "post.errors.unknown_error.description",
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "post.errors.unsaved_changes.title",
      description: "post.errors.unsaved_changes.description",
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "post.errors.conflict.title",
      description: "post.errors.conflict.description",
    },
  },

  successTypes: {
    title: "post.success.title",
    description: "post.success.description",
  },

  examples: {
    requests: {
      default: {
        text: "Hello, this is a test of the text to speech system.",
        voiceId: TtsModelId.OPENAI_NOVA,
      },
    },
    responses: {
      default: {
        audioUrl: "https://example.com/audio.mp3",
      },
    },
  },
});

// Extract types
export type TextToSpeechPostRequestInput = typeof POST.types.RequestInput;
export type TextToSpeechPostRequestOutput = typeof POST.types.RequestOutput;
export type TextToSpeechPostResponseInput = typeof POST.types.ResponseInput;
export type TextToSpeechPostResponseOutput = typeof POST.types.ResponseOutput;

/**
 * Export definitions
 */
const definitions = {
  POST,
} as const;
export default definitions;
