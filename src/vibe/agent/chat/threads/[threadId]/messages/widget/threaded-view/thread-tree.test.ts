import { describe, expect, it } from "bun:test";

import type { ChatMessage } from "../../../../../db";
import { ChatMessageRole } from "../../../../../enum";
import type { ThreadSegment } from "./thread-tree";
import { buildThreadSegments } from "./thread-tree";

let clock = Date.parse("2026-12-04T10:00:00Z");

function msg(
  id: string,
  role: ChatMessageRole,
  parentId: string | null,
  sequenceId: string | null = null,
  isOptimistic = false,
): ChatMessage {
  clock += 1000;
  return {
    id,
    threadId: "thread",
    role,
    content: id,
    parentId,
    sequenceId,
    authorId: null,
    authorName: null,
    isAI: role !== ChatMessageRole.USER,
    model: null,
    skill: null,
    errorType: null,
    errorMessage: null,
    errorCode: null,
    metadata: isOptimistic ? { isOptimistic: true } : {},
    upvotes: 0,
    downvotes: 0,
    createdAt: new Date(clock),
    updatedAt: new Date(clock),
  };
}

const { USER, ASSISTANT, TOOL } = ChatMessageRole;

/** Primary ids per segment, forks nested: compact shape for assertions */
interface Shape {
  run: string[];
  forks: Shape[];
}
function shape(segment: ThreadSegment): Shape {
  return {
    run: segment.groups.map((g) => g.primary.id),
    forks: segment.forks.map(shape),
  };
}

describe("buildThreadSegments", () => {
  it("renders a linear chat with tool-call turns as one full run", () => {
    // u1 -> a1 (tool turn: a1 -> t1 -> a1b) -> u2 hangs off the LAST continuation
    const messages = [
      msg("u1", USER, null),
      msg("a1", ASSISTANT, "u1", "s1"),
      msg("t1", TOOL, "a1", "s1"),
      msg("a1b", ASSISTANT, "t1", "s1"),
      msg("u2", USER, "a1b"),
      msg("a2", ASSISTANT, "u2", "s2"),
      msg("u3", USER, "a2"),
      msg("a3", ASSISTANT, "u3", "s3"),
      msg("t3", TOOL, "a3", "s3"),
    ];

    const segments = buildThreadSegments(messages);

    expect(segments.map(shape)).toEqual([
      { run: ["u1", "a1", "u2", "a2", "u3", "a3"], forks: [] },
    ]);
    const a1 = segments[0]?.groups[1];
    expect(a1?.continuations.map((m) => m.id)).toEqual(["t1", "a1b"]);
  });

  it("keeps a chat longer than the old nesting limit in one run", () => {
    const messages: ChatMessage[] = [];
    let parent: string | null = null;
    for (let i = 0; i < 40; i++) {
      const id = `${i % 2 === 0 ? "u" : "a"}${i}`;
      messages.push(msg(id, i % 2 === 0 ? USER : ASSISTANT, parent));
      parent = id;
    }
    const segments = buildThreadSegments(messages);
    expect(segments).toHaveLength(1);
    expect(segments[0]?.groups).toHaveLength(40);
    expect(segments[0]?.forks).toEqual([]);
  });

  it("nests only at real branch points", () => {
    // u1 -> a1 -> { u2 -> a2 -> u4 -> a4 , u3 (edit) -> a3 (retry: a3, a3r) }
    const messages = [
      msg("u1", USER, null),
      msg("a1", ASSISTANT, "u1", "s1"),
      msg("u2", USER, "a1"),
      msg("a2", ASSISTANT, "u2", "s2"),
      msg("t2", TOOL, "a2", "s2"),
      msg("u3", USER, "a1"),
      msg("a3", ASSISTANT, "u3", "s3"),
      msg("a3r", ASSISTANT, "u3", "s3r"),
      msg("u4", USER, "t2"),
      msg("a4", ASSISTANT, "u4", "s4"),
    ];

    expect(buildThreadSegments(messages).map(shape)).toEqual([
      {
        run: ["u1", "a1"],
        forks: [
          { run: ["u2", "a2", "u4", "a4"], forks: [] },
          {
            run: ["u3"],
            forks: [
              { run: ["a3"], forks: [] },
              { run: ["a3r"], forks: [] },
            ],
          },
        ],
      },
    ]);
  });

  it("treats messages whose parent is outside the loaded window as roots", () => {
    const messages = [
      msg("u5", USER, "not-loaded"),
      msg("a5", ASSISTANT, "u5", "s5"),
      msg("u6", USER, "a5"),
    ];
    expect(buildThreadSegments(messages).map(shape)).toEqual([
      { run: ["u5", "a5", "u6"], forks: [] },
    ]);
  });

  it("does not fork on an optimistic placeholder next to its real message", () => {
    const messages = [
      msg("u1", USER, null),
      msg("a1-optimistic", ASSISTANT, "u1", null, true),
      msg("a1", ASSISTANT, "u1", "s1"),
    ];
    expect(buildThreadSegments(messages).map(shape)).toEqual([
      { run: ["u1", "a1"], forks: [] },
    ]);
  });

  it("still renders messages caught in a parentId cycle", () => {
    const messages = [msg("x", USER, "y"), msg("y", ASSISTANT, "x")];
    const ids = buildThreadSegments(messages).flatMap((s) =>
      s.groups.map((g) => g.primary.id),
    );
    expect(ids.toSorted()).toEqual(["x", "y"]);
  });
});
