/**
 * Video Generation API Route Definition
 * Generates videos from text prompts using various AI providers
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

import { mediaUrlSchema } from "../chat/storage/storage-url";
import { VIDEO_GEN_ALIAS } from "./constants";
import { scopedTranslation } from "./i18n";
import { VideoGenModelId } from "./models";

const VideoGenerationContainer = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.VideoGenerationContainer })),
);

/**
 * Video Generation Endpoint (POST)
 * Generates a video from a text prompt
 */
const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["vibe", "agent", "video-generation"],
  aliases: [VIDEO_GEN_ALIAS],
  allowedRoles: [UserRole.ADMIN, UserRole.CUSTOMER, UserRole.PUBLIC],
  defaultWebPinned: [UserRole.ADMIN, UserRole.CUSTOMER, UserRole.PUBLIC],

  title: "post.title",
  titleShort: "post.titleShort",
  description: "post.description",
  timeoutMs: 0,
  icon: "video",
  category: "ai",
  ui: { scope: "self", webPage: { path: "create/video" } },
  subCategory: "Generation",
  tags: ["tags.video", "tags.generation", "tags.ai"],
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
    render: VideoGenerationContainer,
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
        columns: 12,
        placeholder: "post.prompt.placeholder",
        schema: z.string().min(1).max(2000),
      }),
      model: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "post.model.label",
        description: "post.model.description",
        columns: 12,
        options: [],
        schema: z.enum(VideoGenModelId).optional(),
      }),
      duration: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "post.duration.label",
        description: "post.duration.description",
        columns: 12,
        options: [],
        // Offered to AI and MCP callers too: models kept sending it while it
        // was hidden and the strict check rejected the whole call (prod
        // 2026-12-06, AB_fTIGfcL2haOX3, GLM "duration": 5). The repository
        // snaps any value to the nearest length the route supports.
        schema: z.number().int().min(1).max(120).optional(),
      }),
      aspectRatio: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "post.aspectRatio.label",
        description: "post.aspectRatio.description",
        columns: 12,
        options: [],
        hiddenForPlatforms: [Platform.AI, Platform.MCP],
        schema: z
          .enum([
            "16:9",
            "9:16",
            "1:1",
            "4:3",
            "3:4",
            "3:2",
            "2:3",
            "21:9",
            "9:21",
          ])
          .optional(),
      }),
      resolution: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "post.resolution.label",
        description: "post.resolution.description",
        columns: 12,
        options: [],
        hiddenForPlatforms: [Platform.AI, Platform.MCP],
        schema: z.string().optional(),
      }),
      frameReferences: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "post.frameReferences.label",
        description: "post.frameReferences.description",
        columns: 12,
        placeholder: "post.frameReferences.placeholder",
        schema: z
          .array(
            z.object({
              url: mediaUrlSchema,
              role: z.enum(["first", "last", "reference"]).optional(),
            }),
          )
          .max(8)
          .optional(),
      }),
      negativePrompt: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXTAREA,
        label: "post.negativePrompt.label",
        description: "post.negativePrompt.description",
        columns: 12,
        placeholder: "post.negativePrompt.placeholder",
        schema: z.string().max(1000).optional(),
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
        icon: "send",
        variant: "primary",
        className: "w-full",
        usage: { request: "data" },
      }),

      // === RESPONSE FIELDS ===
      videoUrl: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.videoUrl",
        schema: z.string(),
      }),
      creditCost: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.creditCost",
        schema: z.number(),
      }),
      durationSeconds: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.durationSeconds",
        schema: z.number().optional(),
      }),
      /** Async job ID for polling */
      jobId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.jobId",
        schema: z.string().optional(),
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
        prompt: "A cinematic shot of a mountain lake at sunset",
        duration: 5,
      },
    },
    responses: {
      default: {
        videoUrl: "https://example.com/generated-video.mp4",
        creditCost: 20,
      },
    },
  },
});

// Extract types
export type VideoGenerationPostRequestInput = typeof POST.types.RequestInput;
export type VideoGenerationPostRequestOutput = typeof POST.types.RequestOutput;
export type VideoGenerationPostResponseInput = typeof POST.types.ResponseInput;
export type VideoGenerationPostResponseOutput =
  typeof POST.types.ResponseOutput;

/**
 * Export definitions
 */
const definitions = {
  POST,
} as const;
export default definitions;
