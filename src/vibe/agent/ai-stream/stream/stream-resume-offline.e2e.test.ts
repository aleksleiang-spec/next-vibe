/**
 * E2E: the phone goes offline while the chat sits in the background
 * mid-answer, and comes back online on return. See stream-resume.e2e.test.ts.
 *
 * Replays the recording of stream.e2e.test.ts: no paid call.
 * Requires a server (Atlas dev by default): `vibe dev`.
 */

import { useE2E } from "next-vibe/tooling/testing/e2e/harness";
import { describe } from "vitest";

import { backgroundMidAnswerAndReturn } from "../testing/e2e-resume";

describe("E2E: chat stream resume (offline while away)", () => {
  const e2e = useE2E("vibe/agent/ai-stream/stream", { fixtures: true });
  e2e.it(
    "sends a message from the composer, frozen mid-answer while offline, shows the answer on return",
    (fixtures) => backgroundMidAnswerAndReturn(fixtures, "offline"),
  );
});
