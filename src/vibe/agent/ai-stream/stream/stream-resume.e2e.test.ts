/**
 * E2E: an Android phone puts the chat in the background mid-answer.
 *
 * Android Chrome (tab or installed PWA) freezes a hidden page and the OS can
 * kill its WebSocket without the page ever seeing a close. The answer
 * finishes on the server meanwhile. Back in front, the chat must show the
 * finished answer on its own: no manual reload (prod report 2026-12-06).
 *
 * Emulated over CDP on a mobile profile: Page.setWebLifecycleState
 * frozen/active, document hidden/visible, and a WebSocket that goes silent in
 * both directions without a close (routeWebSocket black hole).
 *
 * Replays the recording of stream.e2e.test.ts (same suite, same prompt and
 * model, same fixture folder): no paid call. The offline variant lives in
 * stream-resume-offline.e2e.test.ts (one Chromium per spec file).
 * Requires a server (Atlas dev by default): `vibe dev`.
 */

import { useE2E } from "next-vibe/tooling/testing/e2e/harness";
import { describe } from "vitest";

import { backgroundMidAnswerAndReturn } from "../testing/e2e-resume";

describe("E2E: chat stream resume (socket killed silently)", () => {
  const e2e = useE2E("vibe/agent/ai-stream/stream", { fixtures: true });
  e2e.it(
    "sends a message from the composer, frozen mid-answer with a silently dead socket, shows the answer on return",
    (fixtures) => backgroundMidAnswerAndReturn(fixtures, "silent-socket"),
  );
});
