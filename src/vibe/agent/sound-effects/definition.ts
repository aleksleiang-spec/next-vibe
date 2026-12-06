/**
 * Sound Effect Generation API Route Definition
 * Generates a short sound effect from a text description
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
  backButton,
  requestField,
  responseField,
  submitButton,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import { SOUND_EFFECT_ALIAS } from "./constants";
import { scopedTranslation } from "./i18n";
import {
  SOUND_EFFECT_MAX_SECONDS,
  SoundEffectModelId,
  SoundEffectModelIdOptions,
} from "./models";

const SoundEffectContainer = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.SoundEffectContainer })),
);

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["vibe", "agent", "sound-effects"],
  aliases: [SOUND_EFFECT_ALIAS],
  allowedRoles: [UserRole.ADMIN, UserRole.CUSTOMER, UserRole.PUBLIC],

  title: "post.title",
  titleShort: "post.titleShort",
  description: "post.description",
  timeoutMs: 0,
  icon: "volume-2",
  category: "ai",
  subCategory: "Generation",
  ui: { scope: "self", webPage: { path: "create/sound" } },
  tags: ["tags.soundEffects", "tags.audio", "tags.generation", "tags.ai"],
  dynamicTitle: ({ request }) => {
    const prompt = request?.prompt;
    if (!prompt?.trim()) {
      return undefined;
    }
    const short = prompt.length > 50 ? `${prompt.slice(0, 50)}...` : prompt;
    return {
      message: "post.dynamicTitle" as const,
      messageParams: { prompt: short },
    };
  },

  defaultExpanded: true,
  dynamicCredits: ({ response }) => response?.creditCost,

  fields: customWidgetObject({
    render: SoundEffectContainer,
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
      prompt: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXTAREA,
        label: "post.prompt.label",
        description: "post.prompt.description",
        placeholder: "post.prompt.placeholder",
        columns: 12,
        schema: z.string().trim().min(1).max(4096),
      }),
      model: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "post.model.label",
        description: "post.model.description",
        columns: 6,
        options: SoundEffectModelIdOptions,
        schema: z.enum(SoundEffectModelId).optional(),
      }),
      durationSeconds: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.INT,
        label: "post.durationSeconds.label",
        description: "post.durationSeconds.description",
        columns: 6,
        schema: z.coerce
          .number()
          .int()
          .min(1)
          .max(SOUND_EFFECT_MAX_SECONDS)
          .optional(),
      }),
      loop: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "post.loop.label",
        description: "post.loop.description",
        columns: 6,
        schema: z.boolean().optional(),
      }),
      backButton: backButton(scopedTranslation, {
        label: "post.backButton.label" as const,
        icon: "arrow-left",
        variant: "outline",
        usage: { request: "data" },
      }),
      submitButton: submitButton(scopedTranslation, {
        label: "post.submitButton.label" as const,
        loadingText: "post.submitButton.loadingText" as const,
        icon: "volume-2",
        variant: "primary",
        className: "w-full",
        usage: { request: "data" },
      }),

      // === RESPONSE FIELDS ===
      audioUrl: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.audioUrl",
        schema: z.string(),
      }),
      creditCost: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.creditCost",
        schema: z.number(),
      }),
      generatedSeconds: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.generatedSeconds",
        schema: z.number(),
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
        prompt: "Heavy rain on a tin roof with distant thunder",
        durationSeconds: 8,
      },
      loop: {
        prompt: "Crackling campfire, close up",
        model: SoundEffectModelId.ELEVENLABS_SFX_V2,
        durationSeconds: 10,
        loop: true,
      },
    },
    responses: {
      default: {
        audioUrl: "https://example.com/files/sound-effect.mp3",
        creditCost: 3,
        generatedSeconds: 8,
      },
      loop: {
        audioUrl: "https://example.com/files/campfire-loop.mp3",
        creditCost: 3.7,
        generatedSeconds: 10,
      },
    },
  },
});

export type SoundEffectPostRequestInput = typeof POST.types.RequestInput;
export type SoundEffectPostRequestOutput = typeof POST.types.RequestOutput;
export type SoundEffectPostResponseInput = typeof POST.types.ResponseInput;
export type SoundEffectPostResponseOutput = typeof POST.types.ResponseOutput;

const definitions = {
  POST,
} as const;
export default definitions;
