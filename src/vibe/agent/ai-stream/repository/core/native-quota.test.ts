import { describe, expect, it } from "bun:test";

import { QuotaProvider } from "../../../coding-agent/usage/schema";
import { exhaustedWindow, nativeQuotaProvider } from "./native-quota";

const now = Date.parse("2026-12-07T12:00:00Z");
const later = "2026-12-07T15:00:00.000Z";
const earlier = "2026-12-07T09:00:00.000Z";

describe("native quota fail-fast", () => {
  it("maps native models to the subscription they spend", () => {
    expect(nativeQuotaProvider("claude:claude-haiku-5-5")).toBe(
      QuotaProvider.CLAUDE_CODE,
    );
    expect(nativeQuotaProvider("codex:gpt-6.2")).toBe(QuotaProvider.CODEX);
    expect(nativeQuotaProvider("agy:gemini-4-pro")).toBe(
      QuotaProvider.ANTIGRAVITY_GOOGLE,
    );
    expect(nativeQuotaProvider("agy:claude-sonnet-5-5")).toBe(
      QuotaProvider.ANTIGRAVITY_CLAUDE,
    );
    expect(nativeQuotaProvider("anthropic/claude-haiku")).toBeNull();
  });

  it("blocks only a used-up window whose reset is still ahead", () => {
    const provider = QuotaProvider.CLAUDE_CODE;
    expect(
      exhaustedWindow(
        provider,
        { weekly: { usedPercent: 100, resetsAt: later }, fiveHour: null },
        now,
      ),
    ).toEqual({ provider, window: "weekly", resetsAt: later });
    // The 5-hour window is reported first when both are used up.
    expect(
      exhaustedWindow(
        provider,
        {
          weekly: { usedPercent: 100, resetsAt: later },
          fiveHour: { usedPercent: 100, resetsAt: later },
        },
        now,
      )?.window,
    ).toBe("fiveHour");
    // Reset already passed (stale snapshot), unknown reset, or room left: no block.
    for (const quota of [
      { usedPercent: 100, resetsAt: earlier },
      { usedPercent: 100, resetsAt: null },
      { usedPercent: 99.9, resetsAt: later },
    ]) {
      expect(
        exhaustedWindow(provider, { weekly: quota, fiveHour: quota }, now),
      ).toBeNull();
    }
  });
});
