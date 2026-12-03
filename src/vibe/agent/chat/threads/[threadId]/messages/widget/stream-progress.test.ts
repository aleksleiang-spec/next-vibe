import { describe, expect, it } from "bun:test";

import type { ChatMessage } from "../../../../db";
import { ChatMessageRole, ThreadStreamingState } from "../../../../enum";
import { shouldShowStreamProgress } from "./stream-progress";

const user = { role: ChatMessageRole.USER, content: "Question", metadata: {} };
const assistant = {
  role: ChatMessageRole.ASSISTANT,
  content: "",
  metadata: {},
};
const tool = {
  role: ChatMessageRole.TOOL,
  content: null,
  metadata: { toolCall: { toolCallId: "call", toolName: "search", args: {} } },
};

function whileStreaming(
  ...messages: Pick<ChatMessage, "role" | "content" | "metadata">[]
): boolean {
  return shouldShowStreamProgress(messages, ThreadStreamingState.STREAMING);
}

describe("chat stream progress", () => {
  it("shows before the first output, including an optimistic send", () => {
    expect(whileStreaming()).toBe(true);
    expect(whileStreaming(user)).toBe(true);
    expect(whileStreaming(user, assistant)).toBe(true);
    expect(
      shouldShowStreamProgress(
        [
          user,
          {
            ...assistant,
            metadata: { isOptimistic: true, isStreaming: true },
          },
        ],
        ThreadStreamingState.IDLE,
      ),
    ).toBe(true);
  });

  it("keeps waiting through whitespace and a bare reasoning opener", () => {
    expect(whileStreaming(user, { ...assistant, content: " \n" })).toBe(true);
    expect(whileStreaming(user, { ...assistant, content: "<think>\n" })).toBe(
      true,
    );
  });

  it.each([
    "<think>Working",
    "<think>Working</think>",
    "Answer",
    "<think>Working</think>Answer",
  ])("hides as soon as the assistant renders %s", (content) => {
    // Real stream rows can have output before carrying isStreaming metadata.
    expect(whileStreaming(user, { ...assistant, content })).toBe(false);
  });

  it("hides for a tool row or result and resumes for an empty follow-up step", () => {
    const result = {
      ...tool,
      metadata: { toolCall: { ...tool.metadata.toolCall, result: "Found" } },
    };
    expect(whileStreaming(user, assistant, tool)).toBe(false);
    expect(whileStreaming(user, assistant, result)).toBe(false);
    expect(whileStreaming(user, assistant, result, assistant)).toBe(true);
    expect(
      whileStreaming(user, assistant, result, {
        ...assistant,
        content: "Found it",
      }),
    ).toBe(false);
  });

  it("distinguishes a new prompt from queued prompts and earlier replies", () => {
    const answer = { ...assistant, content: "Earlier reply" };
    expect(whileStreaming(user, answer, user)).toBe(true);
    expect(
      whileStreaming(user, answer, { ...user, metadata: { isQueued: true } }),
    ).toBe(false);
  });

  it("hides when idle or when compaction already has its own indicator", () => {
    expect(
      shouldShowStreamProgress([user, assistant], ThreadStreamingState.IDLE),
    ).toBe(false);
    expect(
      whileStreaming(user, { ...assistant, metadata: { isCompacting: true } }),
    ).toBe(false);
  });
});
