import { expect, test } from "bun:test";

import {
  startStartupPhase,
  startupPhasesDuring,
  trackStartupPhase,
} from "./startup-phases";

test("records overlapping startup work and distinguishes in-flight phases", async () => {
  const beganAt = Date.now();
  const finish = startStartupPhase("test-open");
  expect(startupPhasesDuring(beganAt, Date.now())).toEqual([
    expect.objectContaining({ phase: "test-open", endedAt: null }),
  ]);
  finish();

  await expect(
    trackStartupPhase("test-rejected", () => Promise.reject(new Error("test"))),
  ).rejects.toThrow("test");

  const endedAt = Date.now();
  expect(startupPhasesDuring(beganAt, endedAt)).toEqual([
    expect.objectContaining({
      phase: "test-open",
      endedAt: expect.any(String),
    }),
    expect.objectContaining({
      phase: "test-rejected",
      endedAt: expect.any(String),
    }),
  ]);
  expect(startupPhasesDuring(endedAt + 1, endedAt + 2)).toBeUndefined();
});
