import { describe, expect, it } from "bun:test";
import type { ModelMessage } from "ai";

import { findUnansweredToolCalls } from "../loop/tool-pairing";
import { estimateModelMessageTokens } from "../core/token-estimator";
import {
  buildMidStreamCompactedMessages,
  MID_STREAM_SUMMARY_PREFIX,
  partitionForMidStreamCompacting,
  unansweredAfterCompacting,
} from "./mid-stream-partition";

function call(id: string): ModelMessage {
  return {
    role: "assistant",
    content: [
      { type: "tool-call", toolCallId: id, toolName: "execute-tool", input: {} },
    ],
  };
}

function result(id: string): ModelMessage {
  return {
    role: "tool",
    content: [
      {
        type: "tool-result",
        toolCallId: id,
        toolName: "execute-tool",
        output: { type: "text", value: "ok" },
      },
    ],
  };
}

/** A tool step: one assistant with N calls, then one tool message per result. */
function step(prefix: string, count: number): ModelMessage[] {
  const ids = Array.from({ length: count }, (_, i) => `${prefix}-${i}`);
  return [
    {
      role: "assistant",
      content: ids.map((id) => ({
        type: "tool-call" as const,
        toolCallId: id,
        toolName: "execute-tool",
        input: {},
      })),
    },
    ...ids.map(result),
  ];
}

describe("partitionForMidStreamCompacting", () => {
  // Prod 2026-11-25 (thread 5fa0b649): the history started at an earlier
  // compacting summary, and the next turn's first tool call was merged into
  // that summary assistant message. Mid-stream compacting kept that message
  // verbatim as the "task prompt" but summarized its tool result away ->
  // AI_MissingToolResultsError for chatcmpl-tool-bf3782eb1e6ff3b2.
  const history: ModelMessage[] = [
    { role: "system", content: "[Context: ...]" },
    {
      role: "assistant",
      content: [
        { type: "text", text: "Previous summary" },
        {
          type: "tool-call",
          toolCallId: "chatcmpl-tool-bf3782eb1e6ff3b2",
          toolName: "execute-tool",
          input: {},
        },
      ],
    },
    result("chatcmpl-tool-bf3782eb1e6ff3b2"),
    call("a34c"),
    result("a34c"),
    { role: "assistant", content: "earlier answer" },
    { role: "user", content: "next question" },
    ...step("s0", 10),
    ...step("s1", 8),
    ...step("s2", 7),
  ];

  it("keeps the tool results of a head message that carries tool calls", () => {
    const partition = partitionForMidStreamCompacting(history);
    expect(partition.head).toHaveLength(2);
    expect(partition.head[1]?.role).toBe("tool");
    expect(partition.middleTurns.length).toBeGreaterThan(0);
    expect(unansweredAfterCompacting(partition)).toEqual([]);
    const compacted = buildMidStreamCompactedMessages(partition, "summary");
    expect(findUnansweredToolCalls(compacted)).toEqual([]);
  });

  it("keeps a plain user task prompt as the only head message", () => {
    const partition = partitionForMidStreamCompacting([
      { role: "user", content: "task" },
      ...step("a", 2),
      ...step("b", 2),
      ...step("c", 2),
      ...step("d", 2),
    ]);
    expect(partition.head).toEqual([{ role: "user", content: "task" }]);
    expect(partition.recentTurns[0]?.role).toBe("assistant");
    expect(unansweredAfterCompacting(partition)).toEqual([]);
  });
});

// Prod 2026-12-04 (glm-5.3-uncensored, 32 steps): every step crossed the
// trigger, compacted, and still grew ~3k tokens - each summary was kept as a
// system message and the next compacting kept it AND added a new one.
describe("mid-stream compacting of a long turn", () => {
  const estimateTokens = (message: ModelMessage): number =>
    estimateModelMessageTokens([message]);

  /** A tool step whose call carries a large argument (a long file write). */
  function bigWrite(id: string, chars: number): ModelMessage[] {
    return [
      {
        role: "assistant",
        content: [
          {
            type: "tool-call",
            toolCallId: id,
            toolName: "execute-tool",
            input: { content: "x".repeat(chars) },
          },
        ],
      },
      result(id),
    ];
  }

  it("folds an earlier summary into the next one instead of stacking it", () => {
    const first = partitionForMidStreamCompacting([
      { role: "system", content: "[Context: cortex]" },
      { role: "user", content: "task" },
      ...step("a", 2),
      ...step("b", 2),
      ...step("c", 2),
      ...step("d", 2),
    ]);
    const afterFirst = [
      ...buildMidStreamCompactedMessages(first, "summary one"),
      ...step("e", 2),
      ...step("f", 2),
      ...step("g", 2),
    ];

    const second = partitionForMidStreamCompacting(afterFirst);
    expect(second.systemMessages).toEqual([
      { role: "system", content: "[Context: cortex]" },
    ]);
    expect(second.priorSummaries).toEqual([
      {
        role: "system",
        content: `${MID_STREAM_SUMMARY_PREFIX}summary one`,
      },
    ]);
    const afterSecond = buildMidStreamCompactedMessages(second, "summary two");
    const summaries = afterSecond.filter(
      (message) =>
        typeof message.content === "string" &&
        message.content.startsWith(MID_STREAM_SUMMARY_PREFIX),
    );
    expect(summaries).toHaveLength(1);
    expect(summaries[0]?.content).toBe(
      `${MID_STREAM_SUMMARY_PREFIX}summary two`,
    );
    expect(findUnansweredToolCalls(afterSecond)).toEqual([]);
  });

  it("moves large recent steps into the summary when the tail exceeds its budget", () => {
    const messages: ModelMessage[] = [
      { role: "user", content: "write the story" },
      ...bigWrite("w1", 36_000),
      ...bigWrite("w2", 36_000),
      ...step("s", 1),
      ...step("t", 1),
    ];

    const byCount = partitionForMidStreamCompacting(messages);
    // Count-based tail alone keeps both 36k-char writes verbatim.
    expect(byCount.middleTurns).toEqual([]);

    const byBudget = partitionForMidStreamCompacting(messages, {
      recentTokenBudget: 4_000,
      estimateTokens,
    });
    expect(byBudget.middleTurns).toHaveLength(4);
    expect(byBudget.recentTurns[0]?.role).toBe("assistant");
    expect(
      byBudget.recentTurns.reduce((sum, m) => sum + estimateTokens(m), 0),
    ).toBeLessThanOrEqual(4_000);
    expect(unansweredAfterCompacting(byBudget)).toEqual([]);
  });

  it("always keeps the newest step verbatim, even over budget", () => {
    const partition = partitionForMidStreamCompacting(
      [{ role: "user", content: "task" }, ...bigWrite("only", 36_000)],
      { recentTokenBudget: 100, estimateTokens },
    );
    expect(partition.recentTurns).toHaveLength(2);
    expect(partition.middleTurns).toEqual([]);
  });
});
