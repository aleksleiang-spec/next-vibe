/**
 * Image Generation API Route Definition
 * Generates images from text prompts using various AI providers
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
import { IMAGE_ASPECT_RATIOS } from "./aspect-ratio";
import { IMAGE_GEN_ALIAS } from "./constants";
import {
  ImageQuality,
  ImageQualityOptions,
  ImageSize,
  ImageSizeOptions,
} from "./enum";
import { scopedTranslation } from "./i18n";
import { ImageGenModelId, ImageGenModelIdOptions } from "./models";

const ImageGenerationContainer = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.ImageGenerationContainer })),
);

/**
 * Image Generation Endpoint (POST)
 * Generates an image from a text prompt
 */
const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["vibe", "agent", "image-generation"],
  aliases: [IMAGE_GEN_ALIAS],
  allowedRoles: [UserRole.ADMIN, UserRole.CUSTOMER, UserRole.PUBLIC],
  defaultWebPinned: [UserRole.ADMIN, UserRole.CUSTOMER, UserRole.PUBLIC],

  title: "post.title",
  titleShort: "post.titleShort",
  description: "post.description",
  timeoutMs: 0,
  icon: "image",
  category: "ai",
  subCategory: "Generation",
  ui: { scope: "self", webPage: { path: "create/image" }, canvas: "workspace" },
  tags: ["tags.image", "tags.generation", "tags.ai"],
  dynamicTitle: ({ request }) => {
    const prompt = request?.prompt as string | undefined;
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
    render: ImageGenerationContainer,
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
        columns: 6,
        options: ImageGenModelIdOptions,
        schema: z.enum(ImageGenModelId).optional(),
      }),
      size: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "post.size.label",
        description: "post.size.description",
        columns: 6,
        options: ImageSizeOptions,
        hiddenForPlatforms: [Platform.AI, Platform.MCP],
        schema: z.enum(ImageSize).default(ImageSize.SQUARE_1024),
      }),
      quality: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "post.quality.label",
        description: "post.quality.description",
        columns: 6,
        options: ImageQualityOptions,
        hiddenForPlatforms: [Platform.AI, Platform.MCP],
        schema: z.enum(ImageQuality).default(ImageQuality.STANDARD),
      }),
      // Visible to the AI: it is the only way to ask for a landscape or
      // portrait image (size/quality stay UI-only). Each provider gets the
      // closest ratio it supports; the result reports the real pixel size.
      aspectRatio: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "post.aspectRatio.label",
        description: "post.aspectRatio.description",
        columns: 6,
        options: [],
        schema: z.enum(IMAGE_ASPECT_RATIOS).optional(),
      }),
      inputMediaUrl: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "post.inputMediaUrl.label",
        description: "post.inputMediaUrl.description",
        columns: 12,
        placeholder: "post.inputMediaUrl.placeholder",
        schema: mediaUrlSchema.optional(),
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
      refusal: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.errors.generationFailed",
        schema: z
          .object({
            kind: z.enum(["contentPolicy", "reference"]),
            message: z.string(),
          })
          .optional(),
      }),
      imageUrl: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.imageUrl",
        schema: z.string(),
      }),
      creditCost: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.creditCost",
        schema: z.number(),
      }),
      /** Real pixel size of the delivered file (read from its header). */
      width: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.width",
        schema: z.number().optional(),
      }),
      height: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.height",
        schema: z.number().optional(),
      }),
      /** Ratio of the delivered file, e.g. "16:9" (or the reduced W:H). */
      outputAspectRatio: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "post.response.outputAspectRatio",
        schema: z.string().optional(),
      }),
      /** Async job ID for polling (video generation only) */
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
        prompt: "A photorealistic sunset over a mountain lake",
        size: ImageSize.SQUARE_1024,
        quality: ImageQuality.STANDARD,
      },
      landscape: {
        prompt: "A wide cinematic shot of a bakery counter at dawn",
        aspectRatio: "16:9",
      },
    },
    responses: {
      default: {
        imageUrl: "https://example.com/generated-image.png",
        creditCost: 4,
        width: 1024,
        height: 1024,
        outputAspectRatio: "1:1",
      },
      landscape: {
        imageUrl: "https://example.com/generated-image-wide.png",
        creditCost: 4,
        width: 2048,
        height: 1152,
        outputAspectRatio: "16:9",
      },
    },
  },
});

// Extract types
export type ImageGenerationPostRequestInput = typeof POST.types.RequestInput;
export type ImageGenerationPostRequestOutput = typeof POST.types.RequestOutput;
export type ImageGenerationPostResponseInput = typeof POST.types.ResponseInput;
export type ImageGenerationPostResponseOutput =
  typeof POST.types.ResponseOutput;

/**
 * Export definitions
 */
const definitions = {
  POST,
} as const;
export default definitions;
