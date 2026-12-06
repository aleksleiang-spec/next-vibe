/**
 * Bridged attachment descriptions are cached per attachment and reused on
 * later turns (regression: the same audio was re-described every turn, the
 * new description contradicted the model's earlier answer, and each turn
 * paid for another bridge call).
 */

import { describe, expect, it } from "bun:test";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import {
  DefaultFolderId,
  rootlessToolExecutionContext,
} from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import type { ChatMessage } from "../../../chat/db";
import { ChatMessageRole } from "../../../chat/enum";
import { buildStorageFilePath } from "../../../chat/storage/storage-url";
import type { AgentEnvAvailability } from "../../../env-availability";
import { chatModelOptionsPool, getChatModelById } from "../../models";
import { ChatModelId } from "../../models-definitions";
import type { MessageVariant } from "../core/modality-resolver";
import {
  attachmentIdOfPart,
  attachmentPartOptions,
  cachedAttachmentDescription,
} from "./bridged-attachment";
import { supportsAttachmentNatively } from "./attachments";
import { toAiSdkMessage, toAiSdkMessages } from "./convert";

function variant(content: string, attachmentId?: string): MessageVariant {
  return {
    modality: "text",
    content,
    modelId: ChatModelId.DEEPSEEK_V4_1_FLASH,
    createdAt: "2026-11-16T00:00:00.000Z",
    bridgeType: "stt",
    ...(attachmentId ? { attachmentId } : {}),
  };
}

function userMessage(
  attachments: NonNullable<ChatMessage["metadata"]>["attachments"],
  variants: MessageVariant[],
): ChatMessage {
  return {
    id: "00000000-0000-4000-8000-0000000000a1",
    threadId: "00000000-0000-4000-8000-0000000000a0",
    role: ChatMessageRole.USER,
    content: "Describe the attachments.",
    parentId: null,
    sequenceId: null,
    authorId: null,
    authorName: null,
    isAI: false,
    model: null,
    skill: null,
    errorType: null,
    errorMessage: null,
    errorCode: null,
    metadata: { attachments, variants },
    upvotes: 0,
    downvotes: 0,
    createdAt: new Date(1_700_000_000_000),
    updatedAt: new Date(1_700_000_000_000),
  };
}

const audio = {
  id: "att-audio",
  url: "https://example.invalid/never-fetched.mp3",
  filename: "song.mp3",
  mimeType: "audio/mpeg",
  size: 10,
};
const video = {
  id: "att-video",
  url: "https://example.invalid/never-fetched.mp4",
  filename: "clip.mp4",
  mimeType: "video/mp4",
  size: 10,
};

describe("cachedAttachmentDescription", () => {
  it("picks the variant tagged with the attachment id", () => {
    const variants = [variant("audio text", "att-audio"), variant("video text", "att-video")];
    expect(cachedAttachmentDescription(variants, "att-video", 2)).toBe("video text");
    expect(cachedAttachmentDescription(variants, "att-other", 2)).toBeNull();
  });

  it("uses an untagged legacy variant only for a single attachment", () => {
    const variants = [variant("legacy text")];
    expect(cachedAttachmentDescription(variants, "att-audio", 1)).toBe("legacy text");
    expect(cachedAttachmentDescription(variants, "att-audio", 2)).toBeNull();
  });

  it("round-trips the attachment id through part options", () => {
    expect(
      attachmentIdOfPart({ providerOptions: attachmentPartOptions("att-x") }),
    ).toBe("att-x");
    expect(attachmentIdOfPart({})).toBeUndefined();
  });
});

describe("toAiSdkMessages reuses cached bridge descriptions", () => {
  it("injects each attachment's own description and never refetches the file", async () => {
    const textOnly = getChatModelById(ChatModelId.DEEPSEEK_V4_1_FLASH);
    expect(textOnly.inputs.includes("audio")).toBe(false);
    const result = await toAiSdkMessages(
      [
        userMessage(
          [audio, video],
          [variant("lo-fi hip-hop, 88 BPM", "att-audio"), variant("a spinning cube", "att-video")],
        ),
      ],
      createEndpointLogger(false, defaultLocale),
      "UTC",
      DefaultFolderId.PRIVATE,
      textOnly,
      false,
      rootlessToolExecutionContext(),
    );
    const serialized = JSON.stringify(result);
    expect(serialized).toContain(
      "[audio attachment - system-injected audio description (you cannot see the raw file)]:\\nlo-fi hip-hop, 88 BPM",
    );
    expect(serialized).toContain(
      "[video attachment - system-injected vision description (you cannot see the raw file)]:\\na spinning cube",
    );
    expect(serialized).not.toContain('"type":"file"');
  });
});

describe("text-only models never get raw images", () => {
  // Prod 2026-11-30: Artemis 31B was flagged image-capable (NanoGPT lists its
  // Gemma 4 base as vision), so a later turn in a thread whose first turn had
  // already bridged the image sent the raw image instead, and NanoGPT failed
  // with "No available route for this model supports non-text media input".
  const image = {
    id: "att-image",
    url: "https://example.invalid/never-fetched.png",
    filename: "picture.png",
    mimeType: "image/png",
    size: 10,
  };

  it("retired Artemis 31B has no active route", () => {
    const routes = chatModelOptionsPool.filter(
      (option) => option.id === ChatModelId.DRUMMER_ARTEMIS_31B,
    );
    expect(routes).toHaveLength(0);
  });

  it("Artemis 31B is never picked as a vision bridge", async () => {
    const { filterImageVisionModels } = await import("../../vision-models");
    const everything: AgentEnvAvailability = {
      openRouter: true,
      claudeCode: false,
      voice: false,
      braveSearch: false,
      mojeekSearch: false,
      yepSearch: false,
      kagiSearch: false,
      anySearch: false,
      uncensoredAI: true,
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
      unbottledSystem: true,
      unbottledForce: false,
    };
    const pool = filterImageVisionModels(
      null,
      {
        isPublic: true,
        leadId: "00000000-0000-4000-8000-000000000001",
        roles: [UserPermissionRole.PUBLIC],
      },
      everything,
    );
    expect(pool.length).toBeGreaterThan(0);
    expect(pool.map((option) => String(option.id))).not.toContain(
      ChatModelId.DRUMMER_ARTEMIS_31B,
    );
  });

  it("an earlier image reaches a text-only model as the stored vision description", async () => {
    const textOnly = getChatModelById(ChatModelId.UNCENSORED_LM_V1_2);
    expect(supportsAttachmentNatively(image, textOnly)).toBe(false);
    const visionVariant: MessageVariant = {
      ...variant("a red bicycle against a brick wall"),
      bridgeType: "vision",
    };
    const result = await toAiSdkMessages(
      [userMessage([image], [visionVariant])],
      createEndpointLogger(false, defaultLocale),
      "UTC",
      DefaultFolderId.PRIVATE,
      textOnly,
      false,
      rootlessToolExecutionContext(),
    );
    const serialized = JSON.stringify(result);
    expect(serialized).toContain(
      "[image attachment - system-injected vision description (you cannot see the raw file)]:\\na red bicycle against a brick wall",
    );
    expect(serialized).not.toContain('"type":"image"');
    expect(serialized).not.toContain('"type":"file"');
  });
});

it("supplies the exact stored reference for each attached image on the Qwen tool route", async () => {
  const threadId = "00000000-0000-4000-8000-0000000000a0";
  const firstUrl = buildStorageFilePath(threadId, "first.png");
  const secondUrl = buildStorageFilePath(threadId, "second.png");
  const png = "iVBORw0KGgo=";
  const attachments = [
    { ...imageAttachment("first.png", png), url: `https://storage.invalid${firstUrl}?credential=fixture` },
    { ...imageAttachment("second.png", png), url: secondUrl },
    imageAttachment("pending.png", png),
  ];
  const model = getChatModelById(ChatModelId.QWEN_3_8_27B_UNCENSORED);
  const converted = await toAiSdkMessage(
    userMessage(attachments, []),
    createEndpointLogger(false, defaultLocale),
    model,
  );

  expect(converted).toMatchObject({
    role: "user",
    content: [
      expect.objectContaining({ type: "text" }),
      { type: "text", text: expect.stringContaining(firstUrl) },
      { type: "image", image: expect.stringContaining(png) },
      { type: "text", text: expect.stringContaining(secondUrl) },
      { type: "image", image: expect.stringContaining(png) },
      { type: "text", text: expect.stringContaining("Do not construct /uploads/<filename>") },
      { type: "image", image: expect.stringContaining(png) },
    ],
  });
  const serialized = JSON.stringify(converted);
  expect(serialized).not.toContain("storage.invalid");
  expect(serialized).not.toContain("credential=fixture");
});

function imageAttachment(filename: string, data: string): {
  id: string;
  filename: string;
  url: string;
  mimeType: string;
  size: number;
  data: string;
} {
  return { id: filename, filename, url: "", mimeType: "image/png", size: 8, data };
}
