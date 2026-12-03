/**
 * Pure mapping pieces of the native agent provider: NativeEvents to stream parts, the seed transcript and
 * the bounded history text of native tool rows.
 */

import { describe, expect, it } from "bun:test";

import type { ToolCall } from "../../../../chat/db";
import {
  isNativeToolCall,
  nativeToolCallText,
} from "../../../repository/context/native-tool-text";
import { NativePartsMapper } from "../parts-mapper";
import { buildNativeSeed, NATIVE_AGENT_NOTE } from "../seed-transcript";

describe("NativePartsMapper", () => {
  it("sums request usage, lets the turn total win and ends once", () => {
    const mapper = new NativePartsMapper("claude");
    const usage = {
      inputTokens: 1,
      outputTokens: 2,
      cacheReadTokens: 3,
      cacheWriteTokens: 4,
    };
    expect(mapper.push({ type: "session", sessionId: "s1" })).toEqual([]);
    expect(mapper.push({ type: "reasoning-delta", blockId: "r", text: "hm" })).toEqual([
      { type: "reasoning-start", id: "r" },
      { type: "reasoning-delta", id: "r", delta: "hm" },
    ]);
    mapper.push({ type: "usage", scope: "request", usage });
    mapper.push({ type: "usage", scope: "request", usage });
    const end = mapper.push({
      type: "turn-end",
      status: "completed",
      finalText: "",
    });
    expect(end[0]).toEqual({ type: "reasoning-end", id: "r" });
    expect(end.at(-1)).toMatchObject({
      type: "finish",
      usage: {
        inputTokens: { total: 16, noCache: 2, cacheRead: 6, cacheWrite: 8 },
        outputTokens: { total: 4 },
      },
      providerMetadata: { "native-agent": { cli: "claude", sessionId: "s1" } },
    });
    expect(mapper.done).toBe(true);
    expect(mapper.push({ type: "text-delta", blockId: "x", text: "late" })).toEqual([]);
  });

  it("keeps gateway echoes out and names MCP tools by server", () => {
    const mapper = new NativePartsMapper("claude");
    expect(
      mapper.push({
        type: "tool-start",
        callId: "g",
        tool: "web-search",
        input: {},
        mcpServer: "vibe",
      }),
    ).toEqual([]);
    expect(
      mapper.push({
        type: "tool-start",
        callId: "m",
        tool: "fetch",
        input: { url: "u" },
        mcpServer: "other",
      }),
    ).toMatchObject([{ toolName: "native:claude:mcp:other:fetch" }]);
    expect(mapper.push({ type: "tool-end", callId: "g", output: "x", isError: false })).toEqual([]);
  });
});

describe("buildNativeSeed", () => {
  const noFiles = (): string => "unused";

  it("sends a lone user message as is", () => {
    const seed = buildNativeSeed(
      [
        { role: "system", content: "Persona" },
        { role: "user", content: [{ type: "text", text: "Hello" }] },
      ],
      noFiles,
    );
    expect(seed).toEqual({ system: `Persona\n\n${NATIVE_AGENT_NOTE}`, prompt: "Hello" });
  });

  it("saves inline attachments and continues when the thread ends on the assistant", () => {
    const saved: string[] = [];
    const seed = buildNativeSeed(
      [
        {
          role: "user",
          content: [
            { type: "text", text: "Look" },
            {
              type: "file",
              filename: "a.png",
              mediaType: "image/png",
              data: { type: "data", data: new Uint8Array([1, 2]) },
            },
          ],
        },
        {
          role: "assistant",
          content: [
            { type: "reasoning", text: "secret" },
            { type: "text", text: "Seen" },
          ],
        },
      ],
      (attachment) => {
        saved.push(attachment.name);
        return `/ws/${attachment.name}`;
      },
    );
    expect(saved).toEqual(["a.png"]);
    expect(seed.prompt).toContain("[Attachment a.png (image/png) saved at /ws/a.png]");
    expect(seed.prompt).not.toContain("secret");
    expect(seed.prompt).toEndWith("Continue the conversation from the last assistant turn.");
  });
});

describe("native tool rows in history", () => {
  const row: ToolCall = {
    toolCallId: "tu1",
    toolName: "native:claude:Bash",
    args: { command: "ls" },
    result: "x".repeat(5000),
  };

  it("render as bounded text", () => {
    expect(isNativeToolCall(row)).toBe(true);
    expect(isNativeToolCall({ ...row, toolName: "web-search" })).toBe(false);
    const text = nativeToolCallText(row);
    expect(text).toStartWith('[Native agent tool claude:Bash] input: {"command":"ls"}');
    expect(text.length).toBeLessThan(2_200);
  });
});
