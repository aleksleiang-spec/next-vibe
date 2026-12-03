import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { CodexNativeMapper } from "../providers/codex/native-mapper";
import type { JsonObject } from "../providers/codex/protocol";
import type { NativeEvent } from "../runtime/native-events";

function run(notifications: [string, JsonObject][]): NativeEvent[] {
  const mapper = new CodexNativeMapper();
  return notifications.flatMap(([method, params]) =>
    mapper.push(method, params),
  );
}

const breakdown = {
  totalTokens: 130,
  inputTokens: 120,
  cachedInputTokens: 100,
  cacheWriteInputTokens: 0,
  outputTokens: 10,
  reasoningOutputTokens: 2,
};

describe("CodexNativeMapper", () => {
  it("maps a turn with a command, streamed text and usage", () => {
    const events = run([
      ["thread/started", { thread: { id: "th-1" } }],
      ["turn/started", { threadId: "th-1", turn: { id: "turn-1" } }],
      [
        "item/started",
        {
          item: {
            type: "commandExecution",
            id: "c-1",
            command: "ls",
            cwd: "/w",
            status: "inProgress",
          },
        },
      ],
      [
        "item/completed",
        {
          item: {
            type: "commandExecution",
            id: "c-1",
            command: "ls",
            aggregatedOutput: "a",
            exitCode: 2,
            status: "failed",
          },
        },
      ],
      ["item/agentMessage/delta", { itemId: "m-1", delta: "Do" }],
      ["item/agentMessage/delta", { itemId: "m-1", delta: "ne" }],
      [
        "item/completed",
        {
          item: {
            type: "agentMessage",
            id: "m-1",
            text: "Done",
            phase: "final_answer",
          },
        },
      ],
      [
        "thread/tokenUsage/updated",
        { turnId: "turn-0", tokenUsage: { last: breakdown, total: breakdown } },
      ],
      [
        "thread/tokenUsage/updated",
        { turnId: "turn-1", tokenUsage: { last: breakdown, total: breakdown } },
      ],
      ["turn/completed", { turn: { id: "turn-1", status: "completed" } }],
      ["item/agentMessage/delta", { itemId: "m-2", delta: "late" }],
    ]);
    assert.deepEqual(events, [
      { type: "session", sessionId: "th-1" },
      {
        type: "tool-start",
        callId: "c-1",
        tool: "shell",
        input: { command: "ls", cwd: "/w" },
      },
      { type: "tool-end", callId: "c-1", output: "a", isError: true },
      { type: "text-delta", blockId: "m-1", text: "Do" },
      { type: "text-delta", blockId: "m-1", text: "ne" },
      { type: "text-end", blockId: "m-1" },
      {
        type: "usage",
        scope: "request",
        usage: {
          inputTokens: 20,
          outputTokens: 10,
          cacheReadTokens: 100,
          cacheWriteTokens: 0,
        },
      },
      {
        type: "turn-end",
        status: "completed",
        finalText: "Done",
        cursor: "turn-1",
      },
    ]);
  });

  it("emits unstreamed items whole and maps MCP calls", () => {
    const events = run([
      [
        "item/completed",
        {
          item: {
            type: "reasoning",
            id: "r-1",
            summary: ["plan"],
            content: [],
          },
        },
      ],
      [
        "item/completed",
        {
          item: {
            type: "mcpToolCall",
            id: "x-1",
            server: "vibe",
            tool: "web-search",
            arguments: { query: "q" },
            status: "completed",
            result: { content: [{ type: "text", text: "hit" }] },
          },
        },
      ],
      [
        "turn/completed",
        {
          turn: {
            id: "t",
            status: "interrupted",
            error: { message: "stopped" },
          },
        },
      ],
    ]);
    assert.deepEqual(events, [
      { type: "reasoning-delta", blockId: "r-1", text: "plan" },
      { type: "reasoning-end", blockId: "r-1" },
      {
        type: "tool-start",
        callId: "x-1",
        tool: "web-search",
        input: { query: "q" },
        mcpServer: "vibe",
      },
      { type: "tool-end", callId: "x-1", output: "hit", isError: false },
      {
        type: "turn-end",
        status: "interrupted",
        finalText: "",
        cursor: "t",
        error: "stopped",
      },
    ]);
  });

  it("fails the turn when the server goes away", () => {
    const mapper = new CodexNativeMapper();
    assert.deepEqual(mapper.close("app-server exited"), [
      {
        type: "turn-end",
        status: "failed",
        finalText: "",
        error: "app-server exited",
      },
    ]);
    assert.deepEqual(mapper.close("again"), []);
  });
});
