/**
 * Image Upscale API Route Definition
 * Upscales an image 2x or 4x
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
import { UPSCALE_IMAGE_ALIAS } from "./constants";
import { scopedTranslation } from "./i18n";

const ImageUpscaleContainer = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.ImageUpscaleContainer })),
);

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["vibe", "agent", "image-upscale"],
  aliases: [UPSCALE_IMAGE_ALIAS],
  allowedRoles: [UserRole.ADMIN, UserRole.CUSTOMER, UserRole.PUBLIC],

  title: "post.title",
  titleShort: "post.titleShort",
  description: "post.description",
  timeoutMs: 0,
  icon: "maximize",
  category: "ai",
  subCategory: "Generation",
  ui: { scope: "self" },
  tags: ["tags.image", "tags.upscale", "tags.ai"],
  dynamicTitle: ({ request }) => {
    const scale = request?.scale;
    if (scale === undefined) {
      return undefined;
    }
    return {
      message: "post.dynamicTitle" as const,
      messageParams: { scale: String(scale) },
    };
  },

  defaultExpanded: true,
  dynamicCredits: ({ response }) => response?.creditCost,

  fields: customWidgetObject({
    render: ImageUpscaleContainer,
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
      inputMediaUrl: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "post.inputMediaUrl.label",
        description: "post.inputMediaUrl.description",
        placeholder: "post.inputMediaUrl.placeholder",
        columns: 12,
        schema: mediaUrlSchema,
      }),
      scale: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.INT,
        label: "post.scale.label",
        description: "post.scale.description",
        columns: 6,
        schema: z.coerce
          .number()
          .pipe(z.union([z.literal(2), z.literal(4)]))
          .optional(),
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
        icon: "maximize",
        variant: "primary",
        className: "w-full",
        usage: { request: "data" },
      }),

      // === RESPONSE FIELDS ===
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
        inputMediaUrl: "https://example.com/files/portrait.png",
        scale: 2,
      },
      large: {
        inputMediaUrl: "https://example.com/files/landscape.webp",
        scale: 4,
      },
    },
    responses: {
      default: {
        imageUrl: "https://example.com/files/portrait-2x.png",
        creditCost: 3.3,
        width: 2048,
        height: 2048,
      },
      large: {
        imageUrl: "https://example.com/files/landscape-4x.png",
        creditCost: 12.9,
        width: 4096,
        height: 2304,
      },
    },
  },
});

export type ImageUpscalePostRequestInput = typeof POST.types.RequestInput;
export type ImageUpscalePostRequestOutput = typeof POST.types.RequestOutput;
export type ImageUpscalePostResponseInput = typeof POST.types.ResponseInput;
export type ImageUpscalePostResponseOutput = typeof POST.types.ResponseOutput;

const definitions = {
  POST,
} as const;
export default definitions;
