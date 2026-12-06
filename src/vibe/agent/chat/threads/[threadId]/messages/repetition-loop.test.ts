import { describe, expect, it } from "bun:test";

import {
  collapseRepetitionLoops,
  findTrailingRepetitionLoop,
} from "./repetition-loop";

const intro = "The rename is not needed in the visible answer. ";

describe("findTrailingRepetitionLoop", () => {
  it("cuts a looping phrase back to one occurrence (prod 2026-12-06)", () => {
    const content = `<think>plan</think>${intro}${"Done. ".repeat(60)}`;
    const loop = findTrailingRepetitionLoop(content, "Next picture please");
    expect(loop).not.toBeNull();
    expect(content.slice(0, loop?.keepLength)).toBe(
      `<think>plan</think>${intro}Done. `,
    );
    expect(loop?.repeats).toBe(60);
  });

  it("waits until the run is long enough", () => {
    expect(
      findTrailingRepetitionLoop(`${intro}${"Done. ".repeat(20)}`, ""),
    ).toBeNull();
  });

  it("leaves data, code and requested repetition alone", () => {
    expect(
      findTrailingRepetitionLoop(`\`\`\`\n${"0xff, ".repeat(80)}`, ""),
    ).toBeNull();
    expect(findTrailingRepetitionLoop("QUJD".repeat(100), "")).toBeNull();
    expect(
      findTrailingRepetitionLoop(`${"| a | b |\n".repeat(40)}`, ""),
    ).toBeNull();
    expect(
      findTrailingRepetitionLoop(
        "I love you. ".repeat(50),
        "Write 'I love you' 50 times",
      ),
    ).toBeNull();
  });
});

describe("collapseRepetitionLoops", () => {
  it("collapses a stored loop and keeps the real text", () => {
    const text = `${intro}${"Done. ".repeat(4173)}`;
    expect(collapseRepetitionLoops(text)).toBe(`${intro}Done. `);
  });

  it("keeps short repeats and code blocks untouched", () => {
    const short = `Yes. ${"Ha ha ".repeat(5)}`;
    expect(collapseRepetitionLoops(short)).toBe(short);
    const code = `x\n\`\`\`\n${"Done. ".repeat(80)}\n\`\`\`\n`;
    expect(collapseRepetitionLoops(code)).toBe(code);
  });
});
