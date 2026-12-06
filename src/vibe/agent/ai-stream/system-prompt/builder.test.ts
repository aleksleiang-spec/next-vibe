import { describe, expect, it, mock } from "bun:test";
import {
  DefaultFolderId,
  rootlessToolExecutionContext,
} from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import {
  buildSystemPrompt,
  formatAbsoluteTimestamp,
  type SystemPromptParams,
} from "./builder";

// Prompt rendering uses the model catalog without any remote inference connections.
mock.module("next-vibe/remote-connection/inference-state", () => ({
  getInstanceInferenceState: async (): Promise<{
    hasSystem: boolean;
    forceSystem: boolean;
  }> => ({ hasSystem: false, forceSystem: false }),
  invalidateInstanceInferenceState: (): void => undefined,
}));

const params: SystemPromptParams = {
  toolExecutionContext: rootlessToolExecutionContext(),
  skillId: null,
  user: { isPublic: true, leadId: crypto.randomUUID(), roles: [] },
  logger: createEndpointLogger(false, defaultLocale),
  locale: defaultLocale,
  rootFolderId: DefaultFolderId.INCOGNITO,
  subFolderId: null,
  callMode: false,
  subAgentDepth: 0,
  threadId: crypto.randomUUID(),
  incognitoThreadTitle: "New Chat",
  mediaCapabilities: {
    nativeOutputs: ["text", "image"],
    imageGenModelName: "FLUX.2",
    musicGenModelName: null,
    videoGenModelName: null,
    imageGenIsSameAsChatModel: false,
    musicGenIsSameAsChatModel: false,
    videoGenIsSameAsChatModel: false,
    videoGenCapabilities: null,
  },
};

it("formats successive history timestamps in the current turn's timezone", () => {
  const winter = new Date("2026-11-29T03:00:00Z");
  const summer = new Date("2026-06-29T03:15:00Z");
  expect(formatAbsoluteTimestamp(winter, "Europe/Vienna", params.logger)).toBe("Nov 29, 04:00");
  expect(formatAbsoluteTimestamp(summer, "Europe/Vienna", params.logger)).toBe("Jun 29, 05:15");
  expect(formatAbsoluteTimestamp(winter, "UTC", params.logger)).toBe("Nov 29, 03:00");
});

describe("system prompt tool availability", () => {
  it("asks a tool-free image model for native output without advertising tools", async () => {
    const { systemPrompt, trailingSystemMessage } = await buildSystemPrompt({
      ...params,
      toolsDisabled: true,
    });

    expect(systemPrompt).toContain("Native output formats: image");
    expect(systemPrompt).not.toContain("generate_image");
    expect(systemPrompt).not.toContain("tool-help");
    expect(systemPrompt).not.toContain("## Web");
    expect(trailingSystemMessage).not.toContain("rename-thread");
  });

  it("advertises configured tools and renaming when tools are available", async () => {
    const { systemPrompt, trailingSystemMessage } = await buildSystemPrompt(params);

    expect(systemPrompt).toContain("generate_image");
    expect(systemPrompt).toContain("tool-help");
    expect(systemPrompt).toContain("## Web");
    expect(systemPrompt).toContain('{"query":"search terms"}');
    expect(systemPrompt).toContain('{"url":"https://example.com/article"}');
    expect(systemPrompt).toContain(
      "For a chat attachment, use the attachment in the conversation.",
    );
    expect(systemPrompt).toContain('{"prompt":"a description of the image"}');
    expect(systemPrompt).toContain(
      "For Venice image creation, including Chroma, keep the prompt within 1500 characters.",
    );
    expect(systemPrompt).toContain(
      "set `inputMediaUrl` to its exact returned `imageUrl`",
    );
    expect(systemPrompt).toContain('{"prompt":"a description of the video"}');
    expect(systemPrompt).toContain('{"fileUrl":"<image address>"}');
    expect(systemPrompt).toContain(
      "Use `context` for what to inspect. This tool uses the session's configured vision model.",
    );
    expect(systemPrompt).toContain("only if that tool's schema includes the field");
    expect(systemPrompt).toContain("Copy the exact attachment path or direct HTTP(S) image URL");
    expect(systemPrompt).toContain('`text-to-speech`');
    expect(systemPrompt).toContain('{"text":"what to say"}');
    expect(systemPrompt).not.toContain("transcribe_audio");
    expect(trailingSystemMessage).toContain("rename-thread");
  });

  it("keeps unsupported dispatch modes out of the guest rename prompt", async () => {
    const { systemPrompt, trailingSystemMessage } = await buildSystemPrompt(params);

    expect(systemPrompt).not.toContain("callbackMode");
    expect(trailingSystemMessage).toContain("include only toolName and input");
    expect(trailingSystemMessage).not.toContain("endLoop");
  });
});
