/**
 * Deploy drain contract (drain.ts + loop/active-loops.ts): the files the
 * deploy script reads and writes, and the run tracking the wait relies on.
 * Filesystem, timers and a synthetic provider stream: no server, no DB.
 */

import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, describe, expect, it } from "bun:test";

import { openCancellableStreamReader } from "../../agent/ai-stream/providers/shared/cancellable-reader";
import {
  activeAiWork,
  activeLoopCount,
  activeRunCount,
  drainActiveLoops,
  formatPendingToolLabel,
  trackActiveLoop,
  trackActiveRun,
} from "../../agent/ai-stream/repository/loop/active-loops";
import { isWebSocketDrainActive, startDrainWatcher } from "./drain";

const dirs: string[] = [];
const stops: Array<() => void> = [];

function tempDir(): string {
  const dir = mkdtempSync(join(tmpdir(), "vibe-drain-"));
  dirs.push(dir);
  return dir;
}

async function sleep(ms: number): Promise<void> {
  await new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}

afterEach(() => {
  for (const stop of stops.splice(0)) {
    stop();
  }
  for (const dir of dirs.splice(0)) {
    rmSync(dir, { recursive: true, force: true });
  }
});

describe("drain watcher", () => {
  it("stays silent until a drain is requested, then reports counts", async () => {
    const dir = tempDir();
    const pending = Promise.withResolvers<void>();
    const run = trackActiveRun(
      { id: "run-status-test", kind: "headless" },
      async (setPhase) => {
        setPhase("reviving");
        await pending.promise;
      },
    );
    stops.push(pending.resolve);
    stops.push(
      startDrainWatcher({
        role: "next",
        counts: () => ({ runs: activeRunCount() }),
        intervalMs: 20,
        dir,
      }),
    );
    const status = join(dir, "status-next.json");
    await sleep(80);
    expect(existsSync(status)).toBe(false);

    writeFileSync(join(dir, "request"), "test");
    await sleep(80);
    expect(JSON.parse(readFileSync(status, "utf8"))).toMatchObject({
      role: "next",
      counts: { runs: 1 },
      wsClosed: false,
      activeAiWork: {
        loops: [],
        runs: [{ id: "run-status-test", kind: "headless", phase: "reviving" }],
      },
    });

    pending.resolve();
    await run;
    await sleep(80);
    expect(JSON.parse(readFileSync(status, "utf8"))).toMatchObject({
      counts: { runs: 0 },
      activeAiWork: { runs: [] },
    });
  });

  it("closes WebSockets once on ws-close and cleans up on undrain", async () => {
    const dir = tempDir();
    let closeCalls = 0;
    let activeDuringClose = false;
    stops.push(
      startDrainWatcher({
        role: "server",
        counts: () => ({ wsClients: 3 }),
        onWsClose: () => {
          closeCalls++;
          activeDuringClose = isWebSocketDrainActive();
          return 3;
        },
        intervalMs: 20,
        dir,
      }),
    );
    writeFileSync(join(dir, "request"), "test");
    await sleep(60);
    expect(closeCalls).toBe(0);
    expect(isWebSocketDrainActive()).toBe(false);

    writeFileSync(join(dir, "ws-close"), "test");
    await sleep(120);
    expect(closeCalls).toBe(1);
    expect(activeDuringClose).toBe(true);
    expect(isWebSocketDrainActive()).toBe(true);
    const status = join(dir, "status-server.json");
    expect(JSON.parse(readFileSync(status, "utf8"))).toMatchObject({
      wsClosed: true,
    });

    rmSync(join(dir, "request"));
    await sleep(80);
    expect(existsSync(status)).toBe(false);
    expect(isWebSocketDrainActive()).toBe(false);
  });
});

describe("active run tracking", () => {
  it("keeps overlapping entries for the same ID and removes each on settlement", async () => {
    const before = activeRunCount();
    const ok = Promise.withResolvers<void>();
    const ready = trackActiveRun(
      { id: "same-run", kind: "headless" },
      () => ok.promise,
    );
    const bad = trackActiveRun({ id: "same-run", kind: "interactive" }, () =>
      Promise.reject(new Error("run failed")),
    );
    expect(activeRunCount()).toBe(before + 2);
    await expect(bad).rejects.toThrow("run failed");
    expect(activeRunCount()).toBe(before + 1);
    ok.resolve();
    await ready;
    expect(activeRunCount()).toBe(before);
  });

  it("drain waits for runs and extra work, then reports clean", async () => {
    let tasks = 1;
    const run = trackActiveRun({ id: "media-job", kind: "media" }, () =>
      sleep(150),
    );
    setTimeout(() => {
      tasks = 0;
    }, 300);
    const started = Date.now();
    const remaining = await drainActiveLoops(5000, undefined, () => tasks);
    await run;
    expect(remaining).toBe(0);
    expect(Date.now() - started).toBeGreaterThanOrEqual(280);
  });

  it("drain gives up after the timeout and reports what was left", async () => {
    const remaining = await drainActiveLoops(100, undefined, () => 1);
    expect(remaining).toBe(1);
  });

  it("releases the loop and the run after an abort even if provider cancellation is pending", async () => {
    const abort = new AbortController();
    let cancelCalls = 0;
    const pendingCancel = Promise.withResolvers<void>();
    const provider = new ReadableStream<string>({
      cancel: (): Promise<void> => {
        cancelCalls++;
        return pendingCancel.promise;
      },
    });
    const cancelErrors: Error[] = [];
    const phases: string[] = [];
    const run = trackActiveRun(
      { id: "stalled-run", kind: "headless" },
      async (setPhase) => {
        try {
          await trackActiveLoop(
            { id: "stalled-run", abort: () => abort.abort() },
            async (setLoopPhase) => {
              setLoopPhase("streaming");
              const reader = openCancellableStreamReader(
                provider,
                abort.signal,
                (error) => {
                  cancelErrors.push(error);
                },
              );
              try {
                expect(await reader.read()).toEqual({
                  done: true,
                  value: undefined,
                });
              } finally {
                reader.close();
                phases.push("loop-cleanup");
              }
            },
          );
        } finally {
          setPhase("finalizing");
          phases.push("run-finalization");
        }
      },
    );

    try {
      expect(activeAiWork()).toMatchObject({
        loops: [{ id: "stalled-run", phase: "streaming" }],
        runs: [{ id: "stalled-run", kind: "headless", phase: "executing" }],
      });
      expect(await drainActiveLoops(0)).toBe(2);
      await run;
      expect(phases).toEqual(["loop-cleanup", "run-finalization"]);
      expect(activeLoopCount()).toBe(0);
      expect(activeRunCount()).toBe(0);
      expect(cancelCalls).toBe(1);
      expect(cancelErrors).toEqual([]);
      expect(provider.locked).toBe(false);
    } finally {
      pendingCancel.resolve();
      await run;
    }
  });

  it("reports time since the last progress and the tools a loop awaits", async () => {
    const pending = Promise.withResolvers<void>();
    const progressed = Promise.withResolvers<void>();
    const tools: string[] = [];
    const run = trackActiveRun(
      { id: "progress-run", kind: "interactive" },
      async () => {
        await trackActiveLoop(
          {
            id: "progress-run",
            abort: () => undefined,
            pendingTools: () => tools,
          },
          async (setPhase) => {
            await sleep(60);
            // One provider stream part: the loop calls setPhase per part.
            setPhase("streaming");
            progressed.resolve();
            await pending.promise;
          },
        );
      },
    );
    try {
      await progressed.promise;
      const work = activeAiWork();
      const loop = work.loops.find((entry) => entry.id === "progress-run");
      const tracked = work.runs.find((entry) => entry.id === "progress-run");
      expect(loop?.ageMs).toBeGreaterThanOrEqual(50);
      expect(loop?.idleMs).toBeLessThan(40);
      expect(loop?.pendingTools).toBeUndefined();
      // The run's own phase never changed: the drain judges it via its loop.
      expect(tracked?.idleMs).toBeGreaterThanOrEqual(50);

      tools.push("coding-agent");
      await sleep(30);
      const waiting = activeAiWork().loops.find(
        (entry) => entry.id === "progress-run",
      );
      expect(waiting?.pendingTools).toEqual(["coding-agent"]);
      expect(waiting?.idleMs).toBeGreaterThanOrEqual(25);
    } finally {
      pending.resolve();
      await run;
    }
  });

  it("removes a loop that rejects before reaching the provider stream", async () => {
    const failed = trackActiveLoop(
      { id: "failed-setup", abort: () => undefined },
      () => Promise.reject(new Error("preparation failed")),
    );
    expect(activeAiWork().loops).toMatchObject([
      { id: "failed-setup", phase: "preparing" },
    ]);
    await expect(failed).rejects.toThrow("preparation failed");
    expect(activeAiWork().loops).toEqual([]);
  });

  it("includes the target tool name for pending execute-tool calls", () => {
    expect(
      formatPendingToolLabel("execute-tool", { toolName: "generate_image" }),
    ).toBe("execute-tool:generate_image");
    expect(formatPendingToolLabel("execute-tool", { toolName: "" })).toBe(
      "execute-tool",
    );
    expect(formatPendingToolLabel("execute-tool", null)).toBe("execute-tool");
    expect(formatPendingToolLabel("execute-tool", ["generate_image"])).toBe(
      "execute-tool",
    );
    expect(
      formatPendingToolLabel("web-search", { toolName: "ignored" }),
    ).toBe("web-search");
  });
});
