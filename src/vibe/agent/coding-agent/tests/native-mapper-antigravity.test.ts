import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { AntigravityNativeMapper } from "../providers/antigravity/native-mapper";
import type { JsonObject } from "../providers/codex/protocol";

const update = (fields: JsonObject): JsonObject => ({
  sessionId: "s-1",
  update: fields,
});

describe("AntigravityNativeMapper", () => {
  it("maps chunks, tool calls and the prompt result", () => {
    const mapper = new AntigravityNativeMapper();
    const events = [
      ...mapper.session("s-1"),
      ...mapper.push(
        "session/update",
        update({
          sessionUpdate: "agent_thought_chunk",
          content: { type: "text", text: "think" },
        }),
      ),
      ...mapper.push(
        "session/update",
        update({
          sessionUpdate: "agent_message_chunk",
          content: { type: "text", text: "Let me look." },
        }),
      ),
      ...mapper.push(
        "session/update",
        update({
          sessionUpdate: "tool_call",
          toolCallId: "k-1",
          title: "ls",
          kind: "execute",
          status: "in_progress",
          rawInput: { command: "ls" },
        }),
      ),
      ...mapper.push(
        "session/update",
        update({
          sessionUpdate: "tool_call_update",
          toolCallId: "k-1",
          status: "completed",
          content: [{ type: "content", content: { type: "text", text: "a" } }],
        }),
      ),
      ...mapper.push(
        "session/update",
        update({
          sessionUpdate: "agent_message_chunk",
          content: { type: "text", text: "Done" },
        }),
      ),
      ...mapper.push("other/method", {}),
      ...mapper.finish(
        {
          stopReason: "end_turn",
          usage: { inputTokens: 50, cachedReadTokens: 30, outputTokens: 4 },
        },
        false,
      ),
    ];
    assert.deepEqual(events, [
      { type: "session", sessionId: "s-1" },
      { type: "reasoning-delta", blockId: "reasoning-1", text: "think" },
      { type: "reasoning-end", blockId: "reasoning-1" },
      { type: "text-delta", blockId: "text-2", text: "Let me look." },
      { type: "text-end", blockId: "text-2" },
      {
        type: "tool-start",
        callId: "k-1",
        tool: "execute",
        input: { title: "ls", command: "ls" },
      },
      { type: "tool-end", callId: "k-1", output: "a", isError: false },
      { type: "text-delta", blockId: "text-3", text: "Done" },
      { type: "text-end", blockId: "text-3" },
      {
        type: "usage",
        scope: "request",
        usage: {
          inputTokens: 20,
          outputTokens: 4,
          cacheReadTokens: 30,
          cacheWriteTokens: 0,
        },
      },
      { type: "turn-end", status: "completed", finalText: "Done" },
    ]);
    assert.deepEqual(mapper.finish({}, false), []);
  });

  it("reports interrupts and lost processes", () => {
    const interrupted = new AntigravityNativeMapper().finish(
      { stopReason: "cancelled" },
      false,
    );
    const last = interrupted.at(-1);
    assert.equal(last?.type === "turn-end" ? last.status : "", "interrupted");

    const lost = new AntigravityNativeMapper();
    lost.push(
      "session/update",
      update({
        sessionUpdate: "agent_message_chunk",
        content: { type: "text", text: "half" },
      }),
    );
    assert.deepEqual(lost.close("acp exited"), [
      { type: "text-end", blockId: "text-1" },
      {
        type: "turn-end",
        status: "failed",
        finalText: "half",
        error: "acp exited",
      },
    ]);
  });
});
