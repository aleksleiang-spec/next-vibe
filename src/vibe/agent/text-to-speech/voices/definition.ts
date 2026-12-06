/**
 * My voices (voice cloning)
 * GET  /vibe/agent/text-to-speech/voices  the caller's cloned voices + consent status
 * POST /vibe/agent/text-to-speech/voices  save a voice from a reference clip
 */

import { dateSchema } from "next-vibe/core/definition/common.schema";
import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
  EndpointErrorTypes,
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
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { apiClient } from "next-vibe/unified-ui/hooks/store";
import { z } from "zod";

import {
  isAcceptedVoiceSampleType,
  VOICE_NAME_MAX_LENGTH,
  VOICE_SAMPLE_ACCEPT,
  VOICE_SAMPLE_MAX_BYTES,
  VOICE_SAMPLE_MAX_SECONDS,
  VOICE_SAMPLE_MIN_SECONDS,
  VOICE_TRANSCRIPT_MAX_LENGTH,
  VOICE_UPLOAD_ALIAS,
  VOICES_ALIAS,
} from "./constants";
import { scopedTranslation } from "./i18n";

const MyVoicesWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.MyVoicesWidget })),
);
const VoiceUploadWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.VoiceUploadWidget })),
);

/** Accounts only: every voice needs an owner who confirmed the consent. */
export const VOICE_ROLES = [UserRole.CUSTOMER, UserRole.ADMIN] as const;

export const VOICE_ERROR_TYPES = {
  [EndpointErrorTypes.VALIDATION_FAILED]: {
    title: "errors.validation.title",
    description: "errors.validation.description",
  },
  [EndpointErrorTypes.UNAUTHORIZED]: {
    title: "errors.unauthorized.title",
    description: "errors.unauthorized.description",
  },
  [EndpointErrorTypes.FORBIDDEN]: {
    title: "errors.forbidden.title",
    description: "errors.forbidden.description",
  },
  [EndpointErrorTypes.NOT_FOUND]: {
    title: "errors.notFound.title",
    description: "errors.notFound.description",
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
  [EndpointErrorTypes.CONFLICT]: {
    title: "errors.conflict.title",
    description: "errors.conflict.description",
  },
  [EndpointErrorTypes.UNSAVED_CHANGES]: {
    title: "errors.unsavedChanges.title",
    description: "errors.unsavedChanges.description",
  },
} as const;

const voiceSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  sampleUrl: z.string(),
  sampleSeconds: z.number(),
  transcript: z.string().nullable(),
  readAloud: z.boolean(),
  blocked: z.boolean(),
  blockedReason: z.string().nullable(),
  createdAt: dateSchema,
  lastUsedAt: dateSchema.nullable(),
});
export type CustomVoiceItem = z.output<typeof voiceSchema>;

const EXAMPLE_VOICE = {
  id: "7b1f3c2e-4d5a-4e6f-8a9b-0c1d2e3f4a5b",
  name: "My narrator voice",
  sampleUrl:
    "/api/en-GLOBAL/vibe/agent/chat/files/7b1f3c2e-4d5a-4e6f-8a9b-0c1d2e3f4a5b/voice-sample.mp3",
  sampleSeconds: 18.4,
  transcript: null,
  readAloud: false,
  blocked: false,
  blockedReason: null,
  createdAt: "2026-12-06T18:30:00.000Z",
  lastUsedAt: null,
};

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["vibe", "agent", "text-to-speech", "voices"],
  aliases: [VOICES_ALIAS] as const,
  title: "list.title",
  titleShort: "list.titleShort",
  description: "list.description",
  icon: "mic",
  category: "ai",
  subCategory: "Generation",
  tags: ["tags.voices", "tags.voiceClone"],
  allowedRoles: VOICE_ROLES,
  fields: customWidgetObject({
    render: MyVoicesWidget,
    usage: { response: true } as const,
    children: {
      consent: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "list.response.consent",
        schema: z.object({
          accepted: z.boolean(),
          textVersion: z.number(),
          acceptedAt: dateSchema.nullable(),
        }),
      }),
      voices: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "list.response.voices",
        schema: z.array(voiceSchema),
      }),
      readAloudVoiceId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "list.response.readAloudVoiceId",
        schema: z.uuid().nullable(),
      }),
      creditsPer1000Characters: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "list.response.creditsPer1000Characters",
        schema: z.number(),
      }),
    },
  }),
  errorTypes: VOICE_ERROR_TYPES,
  successTypes: {
    title: "list.success.title",
    description: "list.success.description",
  },
  examples: {
    responses: {
      default: {
        consent: {
          accepted: true,
          textVersion: 1,
          acceptedAt: "2026-12-06T18:29:00.000Z",
        },
        voices: [EXAMPLE_VOICE],
        readAloudVoiceId: null,
        creditsPer1000Characters: 3.1,
      },
    },
  },
});

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["vibe", "agent", "text-to-speech", "voices"],
  aliases: [VOICE_UPLOAD_ALIAS] as const,
  title: "upload.title",
  titleShort: "upload.titleShort",
  description: "upload.description",
  icon: "mic",
  category: "ai",
  subCategory: "Generation",
  tags: ["tags.voices", "tags.voiceClone"],
  // The consent is a human decision: never an AI tool.
  allowedRoles: [...VOICE_ROLES, UserRole.AI_TOOL_OFF] as const,
  fields: customWidgetObject({
    render: VoiceUploadWidget,
    usage: { request: "data", response: true } as const,
    children: {
      name: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "upload.fields.name.label",
        description: "upload.fields.name.description",
        placeholder: "upload.fields.name.placeholder",
        columns: 12,
        schema: z.string().trim().min(1).max(VOICE_NAME_MAX_LENGTH),
      }),
      fileUpload: objectField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        title: "upload.fields.fileUpload.title",
        description: "upload.fields.fileUpload.description",
        layoutType: LayoutType.GRID,
        columns: 12,
        usage: { request: "data" },
        children: {
          files: requestField(scopedTranslation, {
            type: WidgetType.FORM_FIELD,
            fieldType: FieldDataType.FILE,
            label: "upload.fields.files.label",
            description: "upload.fields.files.description",
            accept: VOICE_SAMPLE_ACCEPT,
            columns: 12,
            schema: z
              .array(
                z
                  .instanceof(File)
                  .refine((file) => file.size <= VOICE_SAMPLE_MAX_BYTES, {
                    message: "errors.fileTooLarge",
                  })
                  .refine((file) => isAcceptedVoiceSampleType(file.type), {
                    message: "errors.unsupportedType",
                  }),
              )
              .min(1)
              .max(1),
          }),
        },
      }),
      sampleSeconds: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "upload.fields.sampleSeconds.label",
        description: "upload.fields.sampleSeconds.description",
        columns: 6,
        schema: z.coerce
          .number()
          .min(VOICE_SAMPLE_MIN_SECONDS)
          .max(VOICE_SAMPLE_MAX_SECONDS),
      }),
      transcript: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXTAREA,
        label: "upload.fields.transcript.label",
        description: "upload.fields.transcript.description",
        placeholder: "upload.fields.transcript.placeholder",
        columns: 12,
        schema: z.string().trim().max(VOICE_TRANSCRIPT_MAX_LENGTH).optional(),
      }),
      consent: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "upload.fields.consent.label",
        description: "upload.fields.consent.description",
        columns: 12,
        schema: z.boolean().optional(),
      }),
      id: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "upload.response.id",
        schema: z.uuid(),
      }),
      voiceName: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "upload.response.name",
        schema: z.string(),
      }),
    },
  }),
  errorTypes: VOICE_ERROR_TYPES,
  successTypes: {
    title: "upload.success.title",
    description: "upload.success.description",
  },
  options: {
    mutationOptions: {
      // The voice list and every voice picker read the GET cache.
      onSuccess: async ({ logger }) => {
        await apiClient.refetchEndpoint(GET, logger);
      },
    },
  },
  examples: {
    requests: {
      default: {
        name: "My narrator voice",
        fileUpload: {
          files: [new File([""], "voice.mp3", { type: "audio/mpeg" })],
        },
        sampleSeconds: 18.4,
        consent: true,
      },
    },
    responses: {
      default: {
        id: "7b1f3c2e-4d5a-4e6f-8a9b-0c1d2e3f4a5b",
        voiceName: "My narrator voice",
      },
    },
  },
});

const voicesEndpoints = { GET, POST } as const;
export default voicesEndpoints;

export type VoicesGetResponseOutput = typeof GET.types.ResponseOutput;
export type VoicesPostRequestOutput = typeof POST.types.RequestOutput;
export type VoicesPostResponseOutput = typeof POST.types.ResponseOutput;
