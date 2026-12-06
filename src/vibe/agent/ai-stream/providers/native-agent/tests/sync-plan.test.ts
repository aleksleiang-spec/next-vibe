/**
 * Native session selection: resume only an idle, matching session whose head is on the chain before the tip.
 */

import { describe, expect, it } from "bun:test";

import { claudeNativeArgs } from "../provider";
import {
  type NativeSeedReason,
  type NativeSessionRow,
  planNativeSync,
} from "../sync-plan";

const row: NativeSessionRow = {
  sessionId: "s1",
  cli: "claude",
  model: "claude-sonnet-5-5",
  workspace: "/ws/t1",
  headMessageId: "m2",
  compactionGeneration: null,
  status: "idle",
};
const base = {
  chainMessageIds: ["m1", "m2", "m3", "m4"],
  cli: "claude",
  model: "claude-sonnet-5-5",
  workspace: "/ws/t1",
  compactionGeneration: null,
};

describe("planNativeSync", () => {
  it("resumes with the delta after the head", () => {
    expect(planNativeSync({ ...base, row })).toEqual({
      kind: "resume",
      sessionId: "s1",
      deltaFrom: 2,
    });
  });

  it("seeds on every mismatch", () => {
    const cases: [
      Partial<NativeSessionRow> | null,
      Partial<typeof base>,
      NativeSeedReason,
    ][] = [
      [null, {}, "no-session"],
      [{ status: "dirty" }, {}, "dirty"],
      [{ status: "running" }, {}, "dirty"],
      [{ model: "claude-opus-5-5" }, {}, "switched"],
      [{ workspace: "/repo" }, {}, "switched"],
      [{ compactionGeneration: "compacted-m1" }, {}, "compacted"],
      [{ headMessageId: "other" }, {}, "branched"],
      [{ headMessageId: "m4" }, {}, "branched"],
    ];
    for (const [patch, params, reason] of cases) {
      expect(
        planNativeSync({
          ...base,
          ...params,
          row: patch === null ? null : { ...row, ...patch },
        }),
      ).toEqual({ kind: "seed", reason });
    }
  });
});

describe("claudeNativeArgs", () => {
  const args = {
    model: "claude-haiku-5-5",
    sessionId: "s1",
    systemPromptFile: "/run/system.md",
    budgetUsd: null,
  };

  it("starts or resumes a session and keeps the prompt system-level", () => {
    expect(claudeNativeArgs(args)).toContain("--session-id");
    const resumed = claudeNativeArgs({ ...args, resume: true });
    expect(
      resumed.slice(
        resumed.indexOf("--resume"),
        resumed.indexOf("--resume") + 2,
      ),
    ).toEqual(["--resume", "s1"]);
    expect(resumed).not.toContain("--session-id");
    expect(resumed).toContain("--append-system-prompt-file");
    expect(resumed).not.toContain("--max-budget-usd");
  });
});
