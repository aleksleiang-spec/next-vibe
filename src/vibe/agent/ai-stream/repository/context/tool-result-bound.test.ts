import { describe, expect, it } from "bun:test";

import {
  boundToolResultForModel,
  TOOL_RESULT_MAX_CHARS,
  toolResultCharLimit,
} from "./tool-result-bound";

describe("boundToolResultForModel", () => {
  it("passes a result that fits through unchanged", () => {
    const output = { type: "json" as const, value: { hits: ["a", "b"] } };
    expect(boundToolResultForModel(output, 1_000)).toBe(output);
  });

  it("cuts an oversized JSON result to text with a note for the model", () => {
    const value = { hits: Array.from({ length: 2_000 }, (_, i) => `hit ${i}`) };
    const total = JSON.stringify(value).length;
    const bounded = boundToolResultForModel({ type: "json", value }, 1_000);
    if (bounded.type !== "text") {
      expect.unreachable("Expected an oversized JSON result to become text");
    }
    expect(bounded.value.startsWith(JSON.stringify(value).slice(0, 1_000))).toBe(
      true,
    );
    expect(bounded.value).toContain("Tool result truncated");
    expect(bounded.value).toContain(total.toLocaleString("en-US"));
    expect(bounded.value.length).toBeLessThan(1_000 + 400);
  });

  it("keeps an error an error when it is cut", () => {
    const bounded = boundToolResultForModel(
      { type: "error-text", value: "e".repeat(5_000) },
      1_000,
    );
    expect(bounded.type).toBe("error-text");
  });

  it("cuts only the text of a content result and keeps its media", () => {
    const bounded = boundToolResultForModel(
      {
        type: "content",
        value: [
          { type: "text", text: "a".repeat(800) },
          { type: "image-data", data: "AAAA", mediaType: "image/png" },
          { type: "text", text: "b".repeat(800) },
        ],
      },
      1_000,
    );
    if (bounded.type !== "content") {
      expect.unreachable("Expected a content result");
    }
    expect(bounded.value[1]).toEqual({
      type: "image-data",
      data: "AAAA",
      mediaType: "image/png",
    });
    const last = bounded.value[2];
    expect(last?.type === "text" && last.text.startsWith("b".repeat(200))).toBe(
      true,
    );
    expect(last?.type === "text" && last.text.includes("truncated")).toBe(true);
  });

  it("keeps truncated text well-formed when the cut bisects an emoji", () => {
    const textCut = boundToolResultForModel(
      { type: "text", value: `${"a".repeat(999)}👍more` },
      1_000,
    );
    if (textCut.type !== "text") {
      expect.unreachable("Expected text output");
    }
    expect(textCut.value.isWellFormed()).toBe(true);

    const contentCut = boundToolResultForModel(
      {
        type: "content",
        value: [{ type: "text", text: `${"a".repeat(999)}👍more` }],
      },
      1_000,
    );
    if (contentCut.type !== "content") {
      expect.unreachable("Expected content output");
    }
    const part = contentCut.value[0];
    expect(part?.type === "text" && part.text.isWellFormed()).toBe(true);
  });
});

describe("toolResultCharLimit", () => {
  it("scales with the context window between its floor and ceiling", () => {
    expect(toolResultCharLimit(undefined)).toBe(TOOL_RESULT_MAX_CHARS);
    expect(toolResultCharLimit(1_048_576)).toBe(TOOL_RESULT_MAX_CHARS);
    expect(toolResultCharLimit(32_000)).toBe(12_800);
    expect(toolResultCharLimit(8_000)).toBe(8_000);
  });
});
