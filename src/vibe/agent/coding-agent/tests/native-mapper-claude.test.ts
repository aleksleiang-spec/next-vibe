import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { ClaudeNativeMapper } from "../providers/claude-code/native-mapper";
import type { NativeEvent } from "../runtime/native-events";

const line = (
  frame: Record<string, string | number | boolean | null | object>,
): string => JSON.stringify({ session_id: "s-1", ...frame });

function run(lines: string[]): NativeEvent[] {
  const mapper = new ClaudeNativeMapper();
  return lines.flatMap((entry) => mapper.push(entry));
}

const usage = {
  input_tokens: 10,
  output_tokens: 5,
  cache_read_input_tokens: 100,
  cache_creation_input_tokens: 7,
  cache_creation: { ephemeral_1h_input_tokens: 3 },
};

describe("ClaudeNativeMapper", () => {
  it("maps a turn without partial messages", () => {
    const events = run([
      line({ type: "system", subtype: "init", model: "claude-opus-5-5" }),
      line({
        type: "assistant",
        uuid: "u-1",
        message: {
          id: "m-1",
          usage,
          content: [
            { type: "text", text: "Looking." },
            {
              type: "tool_use",
              id: "t-1",
              name: "Bash",
              input: { command: "ls" },
            },
          ],
        },
      }),
      line({
        type: "user",
        uuid: "u-2",
        message: {
          content: [
            { type: "tool_result", tool_use_id: "t-1", content: "a\nb" },
          ],
        },
      }),
      line({
        type: "assistant",
        uuid: "u-3",
        message: {
          id: "m-2",
          usage,
          content: [{ type: "text", text: "Done." }],
        },
      }),
      line({
        type: "result",
        subtype: "success",
        is_error: false,
        result: "Done.",
        total_cost_usd: 0.25,
        usage,
      }),
    ]);
    assert.deepEqual(
      events.map((event) => event.type),
      [
        "session",
        "text-delta",
        "text-end",
        "tool-start",
        "usage",
        "tool-end",
        "text-delta",
        "text-end",
        "usage",
        "usage",
        "turn-end",
      ],
    );
    assert.deepEqual(events[0], {
      type: "session",
      sessionId: "s-1",
      model: "claude-opus-5-5",
    });
    assert.deepEqual(events[3], {
      type: "tool-start",
      callId: "t-1",
      tool: "Bash",
      input: { command: "ls" },
    });
    assert.deepEqual(events[5], {
      type: "tool-end",
      callId: "t-1",
      output: "a\nb",
      isError: false,
    });
    const end = events.at(-1);
    assert.equal(end?.type, "turn-end");
    if (end?.type === "turn-end") {
      assert.equal(end.status, "completed");
      assert.equal(end.finalText, "Done.");
      assert.equal(end.costUsd, 0.25);
      assert.equal(end.cursor, "u-3");
    }
    const turnUsage = events.at(-2);
    assert.equal(turnUsage?.type, "usage");
    if (turnUsage?.type === "usage") {
      assert.equal(turnUsage.scope, "turn");
      assert.equal(turnUsage.usage.cacheWrite1hTokens, 3);
    }
  });

  it("streams partial messages and counts usage once per message", () => {
    const events = run([
      line({ type: "stream_event", event: { type: "message_start" } }),
      line({
        type: "stream_event",
        event: {
          type: "content_block_start",
          index: 0,
          content_block: { type: "thinking" },
        },
      }),
      line({
        type: "stream_event",
        event: {
          type: "content_block_delta",
          index: 0,
          delta: { type: "thinking_delta", thinking: "hm" },
        },
      }),
      line({
        type: "stream_event",
        event: { type: "content_block_stop", index: 0 },
      }),
      line({
        type: "stream_event",
        event: {
          type: "content_block_start",
          index: 1,
          content_block: { type: "text" },
        },
      }),
      line({
        type: "stream_event",
        event: {
          type: "content_block_delta",
          index: 1,
          delta: { type: "text_delta", text: "Hi" },
        },
      }),
      line({
        type: "stream_event",
        event: { type: "content_block_stop", index: 1 },
      }),
      line({
        type: "assistant",
        uuid: "u-1",
        message: {
          id: "m-1",
          usage,
          content: [{ type: "thinking", thinking: "hm" }],
        },
      }),
      line({
        type: "assistant",
        uuid: "u-2",
        message: { id: "m-1", usage, content: [{ type: "text", text: "Hi" }] },
      }),
    ]);
    assert.deepEqual(
      events.map((event) => event.type),
      [
        "session",
        "reasoning-delta",
        "reasoning-end",
        "text-delta",
        "text-end",
        "usage",
      ],
    );
  });

  it("marks MCP tools and skips sub-agent frames", () => {
    const events = run([
      line({
        type: "assistant",
        message: {
          content: [
            {
              type: "tool_use",
              id: "t-2",
              name: "mcp__vibe__web-search",
              input: { query: "x" },
            },
          ],
        },
      }),
      line({
        type: "assistant",
        parent_tool_use_id: "t-9",
        message: { content: [{ type: "text", text: "sub-agent chatter" }] },
      }),
    ]);
    assert.deepEqual(events.slice(1), [
      {
        type: "tool-start",
        callId: "t-2",
        tool: "web-search",
        input: { query: "x" },
        mcpServer: "vibe",
      },
    ]);
  });

  it("reports failures and process ends without a result", () => {
    const failed = run([
      line({ type: "result", subtype: "error_max_turns", is_error: true }),
    ]).at(-1);
    assert.equal(failed?.type === "turn-end" && failed.status, "failed");

    const mapper = new ClaudeNativeMapper();
    mapper.push(
      line({
        type: "assistant",
        message: { content: [{ type: "text", text: "partial" }] },
      }),
    );
    const closed = mapper.close("interrupted");
    assert.deepEqual(closed.at(-1), {
      type: "turn-end",
      status: "interrupted",
      finalText: "partial",
    });
    assert.deepEqual(mapper.close("failed"), []);
  });
});
