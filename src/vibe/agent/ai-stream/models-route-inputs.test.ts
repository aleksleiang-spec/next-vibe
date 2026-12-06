/**
 * Per-route input modalities.
 *
 * Prod 2026-11-30: the default vision bridge (DeepSeek V4.1 Flash
 * Uncensored) ran on its OpenUncensored route, which drops image parts. The
 * describe_image tool got the stored file as bytes, the route never passed it
 * on, and the model answered from the prompt alone. A route that cannot take
 * images declares `inputs: ["text"]`: chat turns on it gap-fill, and the
 * vision bridge never picks it. Pure catalogue tests, no network.
 */

import type { FilePart } from "ai";
import { describe, expect, it, spyOn } from "bun:test";
import {
  DefaultFolderId,
  rootlessToolExecutionContext,
} from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";

import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";

import { ChatMessageRole } from "../chat/enum";
import { createMessagesEmitter } from "../chat/threads/[threadId]/messages/emitter";
import * as agentAvailability from "../env-availability";
import type { AgentEnvAvailability } from "../env-availability";
import { ApiProvider } from "../models/models";
import {
  DEFAULT_IMAGE_VISION_MODEL_SELECTION,
  DEFAULT_VIDEO_VISION_MODEL_SELECTION,
} from "./constants";
import {
  chatModelDefinitions,
  ChatModelId,
  chatModelOptionsPool,
  getChatModelForUser,
} from "./models";
import { supportsAttachmentNatively } from "./repository/context/attachments";
import { attachmentPartOptions } from "./repository/context/bridged-attachment";
import { buildCurrentUserChatMessage } from "./repository/context/history";
import { MessageDbWriter } from "./repository/core/message-db-writer";
import { BridgeCall } from "./repository/handlers/bridge-call";
import { GapFillExecutor } from "./repository/handlers/gap-fill-executor";
import {
  getBestImageVisionModel,
  ImageVisionModelId,
  imageVisionModelOptions,
  videoVisionModelOptions,
  videoVisionModelSelectionSchema,
} from "./vision-models";

const publicUser: JwtPayloadType = {
  isPublic: true,
  leadId: "00000000-0000-4000-8000-000000000001",
  roles: [UserPermissionRole.PUBLIC],
};

const directOnly: AgentEnvAvailability = {
  openRouter: true,
  claudeCode: false,
  voice: false,
  braveSearch: false,
  mojeekSearch: false,
  yepSearch: false,
  kagiSearch: false,
  anySearch: false,
  uncensoredAI: false,
  freedomGPT: false,
  gabAI: false,
  veniceAI: true,
  nanoGPT: true,
  scrappey: false,
  openAiImages: false,
  openAiStt: false,
  replicate: false,
  falAi: false,
  modelsLab: false,
  edenAiStt: false,
  deepgram: false,
  openAiTts: false,
  edenAiTts: false,
  elevenlabs: false,
  unbottledSystem: false,
  unbottledForce: false,
};

const allUncensoredRoutes: AgentEnvAvailability = {
  ...directOnly,
  openUncensored: true,
  refuseless: true,
};

const TEXT_ONLY_ROUTES = new Set<ApiProvider>([
  ApiProvider.OPENUNCENSORED,
  ApiProvider.REFUSELESS,
]);

const png = { mimeType: "image/png" };

describe("route-level input modalities", () => {
  const modelId = ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED;

  it("keeps the model-level inputs on routes without an override", () => {
    const routes = chatModelOptionsPool.filter((o) => o.id === modelId);
    expect(routes.length).toBeGreaterThan(2);
    for (const option of routes) {
      const expected = TEXT_ONLY_ROUTES.has(option.apiProvider)
        ? ["text"]
        : chatModelDefinitions[modelId].inputs;
      expect(`${option.apiProvider} ${option.inputs.join(",")}`).toBe(
        `${option.apiProvider} ${expected.join(",")}`,
      );
    }
  });

  it("a chat turn on a text-only route bridges images instead of sending them raw", () => {
    const picked = getChatModelForUser(modelId, publicUser, allUncensoredRoutes);
    expect(TEXT_ONLY_ROUTES.has(picked.apiProvider)).toBe(true);
    expect(supportsAttachmentNatively(png, picked)).toBe(false);
  });

  it("the vision bridge pool never holds an image-dropping route", () => {
    for (const option of imageVisionModelOptions) {
      expect(
        TEXT_ONLY_ROUTES.has(option.apiProvider) &&
          String(option.id) === String(modelId),
      ).toBe(false);
      expect(option.inputs).toContain("image");
    }
  });

  it("the default vision bridge skips the cheaper text-only routes", () => {
    const vision = getBestImageVisionModel(
      DEFAULT_IMAGE_VISION_MODEL_SELECTION,
      publicUser,
      allUncensoredRoutes,
    );
    expect(vision).not.toBeNull();
    expect(vision?.id).toBe(ImageVisionModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED);
    expect(TEXT_ONLY_ROUTES.has(vision?.apiProvider ?? ApiProvider.OPENROUTER))
      .toBe(false);
    expect(vision?.inputs).toContain("image");
  });
});

describe("GLM 5.3 Flash Uncensored on OpenUncensored", () => {
  // Prod 2026-12-03: as the describe-image fallback this route answered 4 of 4
  // times without the image ("the image data wasn't included").
  const modelId = ChatModelId.GLM_5_3_FLASH_UNCENSORED;

  it("is text-only and stays out of the vision bridge pool", () => {
    const route = chatModelOptionsPool.find(
      (o) => o.id === modelId && o.apiProvider === ApiProvider.OPENUNCENSORED,
    );
    expect(route?.inputs).toEqual(["text"]);
    expect(
      imageVisionModelOptions.some(
        (option) =>
          String(option.id) === String(modelId) &&
          option.apiProvider === ApiProvider.OPENUNCENSORED,
      ),
    ).toBe(false);
    expect(
      imageVisionModelOptions.some(
        (option) => String(option.id) === String(modelId),
      ),
    ).toBe(true);
  });
});

describe("Gab Arya video attachments", () => {
  const availability = { ...directOnly, gabAI: true };

  it("uses the video bridge before the Gab Chat adapter sees an MP4", async () => {
    const modelId = ChatModelId.GAB_AI_ARYA;
    const activeModel = getChatModelForUser(modelId, publicUser, availability);
    expect(activeModel.apiProvider).toBe(ApiProvider.GAB_AI);
    const routes = chatModelOptionsPool.filter((option) => option.id === modelId);
    expect(routes.map((option) => option.apiProvider)).toContain(
      ApiProvider.UNBOTTLED,
    );
    for (const route of routes) {
      expect(supportsAttachmentNatively(png, route)).toBe(true);
      expect(supportsAttachmentNatively({ mimeType: "video/mp4" }, route)).toBe(
        false,
      );
    }
    expect(
      videoVisionModelOptions.some((option) => String(option.id) === modelId),
    ).toBe(false);

    const logger = createEndpointLogger(false, defaultLocale);
    const toolExecutionContext = rootlessToolExecutionContext();
    const dbWriter = new MessageDbWriter(
      true,
      logger,
      creditsScopedTranslation.scopedT(defaultLocale).t,
      defaultLocale,
      createMessagesEmitter(logger, publicUser, {
        threadId: "00000000-0000-4000-8000-000000000002",
        rootFolderId: DefaultFolderId.PRIVATE,
      }),
      () => undefined,
      toolExecutionContext,
    );
    const loadAvailability = spyOn(
      agentAvailability,
      "getEnvAvailability",
    ).mockResolvedValue(availability);
    const bridge = spyOn(BridgeCall, "bridgeAttachment").mockResolvedValue(
      "A red cube spins on a table.",
    );
    try {
      const attachment = {
        id: "fixture-video",
        url: "https://example.invalid/video.mp4",
        filename: "video.mp4",
        mimeType: "video/mp4",
        size: 1,
      };
      const olderMessage = buildCurrentUserChatMessage({
        id: "older-video",
        threadId: "fixture-thread",
        parentId: null,
        role: ChatMessageRole.USER,
        authorId: null,
        content: "Describe this.",
        metadata: { attachments: [{ ...attachment, id: "older-attachment" }] },
      });
      const attachedMessage = {
        ...olderMessage,
        id: "fixture-message",
        metadata: { attachments: [attachment] },
      };
      const file: FilePart = {
        type: "file",
        mediaType: "video/mp4",
        data: "AA==",
        providerOptions: attachmentPartOptions(attachment.id),
      };
      const messages = await GapFillExecutor.runGapFill({
        messages: [
          { role: "user", content: [{ type: "text", text: "Describe this." }, file] },
        ],
        chatHistory: [olderMessage, attachedMessage],
        activeModel,
        bridgeContext: { skill: null, favorite: null },
        dbWriter,
        abortSignal: new AbortController().signal,
        isIncognito: true,
        logger,
        user: publicUser,
        locale: defaultLocale,
        toolExecutionContext,
      });
      expect(bridge).toHaveBeenCalledTimes(1);
      expect(bridge.mock.calls[0]?.[0].part).toEqual(file);
      expect(bridge.mock.calls[0]?.[0].chatMessageId).toBe(attachedMessage.id);
      expect(messages).toEqual([
        {
          role: "user",
          content: [
            { type: "text", text: "Describe this." },
            {
              type: "text",
              text: "[video attachment - system-injected vision description (you cannot see the raw file)]:\nA red cube spins on a table.",
            },
          ],
        },
      ]);
    } finally {
      bridge.mockRestore();
      loadAvailability.mockRestore();
    }
  });

  it("restores saved Arya video preferences as the default video bridge", () => {
    expect(
      videoVisionModelSelectionSchema.parse({
        ...DEFAULT_VIDEO_VISION_MODEL_SELECTION,
        manualModelId: ChatModelId.GAB_AI_ARYA,
      }),
    ).toEqual(DEFAULT_VIDEO_VISION_MODEL_SELECTION);
  });
});
