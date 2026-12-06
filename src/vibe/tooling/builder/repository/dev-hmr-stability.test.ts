import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

import { afterEach, describe, expect, it } from "bun:test";

import {
  buildNitroReloadPayload,
  createCoalescedSsrEvictor,
  type NitroReloadPayload,
  patchNitroWorkerStability,
  patchNitroWorkerStabilitySource,
  runBoundedRestart,
  shouldSkipRedundantNitroReload,
  type SsrEvictBatch,
} from "./dev-hmr-stability";

const tempDirs: string[] = [];

function makeTempDir(): string {
  const dir = mkdtempSync(join(tmpdir(), "vibe-hmr-stability-"));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir) {
      rmSync(dir, { recursive: true, force: true });
    }
  }
});

describe("dev-hmr-stability", () => {
  it("coalesces bursty multi-file SSR edits into one reload batch per environment", async () => {
    const flushed: { envName: string; batch: SsrEvictBatch }[] = [];
    const evictor = createCoalescedSsrEvictor({
      debounceMs: 30,
      maxWaitMs: 120,
      onFlush(envName, batch) {
        flushed.push({ envName, batch });
      },
    });

    try {
      for (const lang of ["de", "pl", "fr", "it", "es", "sk", "hi", "pt", "id"]) {
        evictor.schedule("ssr", {
          scoped: true,
          triggeredByFiles: ["/repo/src/demo/i18n/en/index.ts"],
          displayFile: `src/demo/i18n/${lang}/index.ts`,
        });
      }
      evictor.schedule("ssr", {
        scoped: true,
        triggeredByFiles: ["/repo/src/demo/widget.tsx"],
        displayFile: "src/demo/widget.tsx",
      });

      expect(flushed).toHaveLength(0);
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 60);
      });

      expect(flushed).toHaveLength(1);
      expect(flushed[0]?.envName).toBe("ssr");
      expect(flushed[0]?.batch.scoped).toBe(true);
      expect(flushed[0]?.batch.triggeredByFiles).toEqual([
        "/repo/src/demo/i18n/en/index.ts",
        "/repo/src/demo/widget.tsx",
      ]);
      expect(flushed[0]?.batch.displayFiles).toHaveLength(10);
    } finally {
      evictor.dispose();
    }
  });

  it("collapses a batch to unscoped full-reload if any update exceeds the eviction limit", () => {
    const flushed: SsrEvictBatch[] = [];
    const evictor = createCoalescedSsrEvictor({
      debounceMs: 100,
      maxWaitMs: 500,
      onFlush(_envName, batch) {
        flushed.push(batch);
      },
    });

    try {
      evictor.schedule("ssr", {
        scoped: true,
        triggeredByFiles: ["/repo/src/a.ts"],
        displayFile: "src/a.ts",
      });
      evictor.schedule("ssr", {
        scoped: false,
        triggeredByFiles: [],
        displayFile: "src/vibe/core/route/response.schema.ts",
      });
      evictor.schedule("ssr", {
        scoped: true,
        triggeredByFiles: ["/repo/src/b.ts"],
        displayFile: "src/b.ts",
      });

      evictor.flush("ssr");
      expect(flushed).toEqual([
        {
          scoped: false,
          triggeredByFiles: [],
          displayFiles: [
            "src/a.ts",
            "src/vibe/core/route/response.schema.ts",
            "src/b.ts",
          ],
        },
      ]);
    } finally {
      evictor.dispose();
    }
  });

  it("flushes within maxWaitMs under continuous trickle edits and cancels cleanly on dispose", async () => {
    const flushed: SsrEvictBatch[] = [];
    const evictor = createCoalescedSsrEvictor({
      debounceMs: 40,
      maxWaitMs: 70,
      onFlush(_envName, batch) {
        flushed.push(batch);
      },
    });

    try {
      evictor.schedule("ssr", {
        scoped: true,
        triggeredByFiles: ["/repo/src/1.ts"],
        displayFile: "src/1.ts",
      });
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 25);
      });
      evictor.schedule("ssr", {
        scoped: true,
        triggeredByFiles: ["/repo/src/2.ts"],
        displayFile: "src/2.ts",
      });
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 25);
      });
      evictor.schedule("ssr", {
        scoped: true,
        triggeredByFiles: ["/repo/src/3.ts"],
        displayFile: "src/3.ts",
      });
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 40);
      });
      expect(flushed).toHaveLength(1);
      expect(flushed[0]?.triggeredByFiles).toEqual([
        "/repo/src/1.ts",
        "/repo/src/2.ts",
        "/repo/src/3.ts",
      ]);

      evictor.schedule("ssr", {
        scoped: true,
        triggeredByFiles: ["/repo/src/4.ts"],
        displayFile: "src/4.ts",
      });
      evictor.dispose();
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 90);
      });
      expect(flushed).toHaveLength(1);
    } finally {
      evictor.dispose();
    }
  });

  it("skips duplicate Nitro reload only when Nitro already emitted a scoped server-only reload", () => {
    expect(
      shouldSkipRedundantNitroReload({
        isRunnable: false,
        type: "update",
        hookModulesCount: 0,
        hasDirectFileModules: true,
        scoped: true,
      }),
    ).toBe(true);

    // Non-English locale file (no direct moduleGraph entry) must NOT be skipped
    expect(
      shouldSkipRedundantNitroReload({
        isRunnable: false,
        type: "update",
        hookModulesCount: 0,
        hasDirectFileModules: false,
        scoped: true,
      }),
    ).toBe(false);

    // Shared module (present in client + SSR) must NOT be skipped
    expect(
      shouldSkipRedundantNitroReload({
        isRunnable: false,
        type: "update",
        hookModulesCount: 2,
        hasDirectFileModules: true,
        scoped: true,
      }),
    ).toBe(false);

    // Unscoped eviction (exceeded SSR_EVICT_LIMIT) must NOT be skipped
    expect(
      shouldSkipRedundantNitroReload({
        isRunnable: false,
        type: "update",
        hookModulesCount: 0,
        hasDirectFileModules: true,
        scoped: false,
      }),
    ).toBe(false);

    // Structural file create/delete must NOT be skipped
    expect(
      shouldSkipRedundantNitroReload({
        isRunnable: false,
        type: "create",
        hookModulesCount: 0,
        hasDirectFileModules: true,
        scoped: true,
      }),
    ).toBe(false);
  });

  it("completes restart even when previous server.close() hangs forever and retries transient EADDRINUSE", async () => {
    let closeTimedOutMs: number | undefined;
    let prepared = false;
    let startAttempts = 0;

    const outcome = await runBoundedRestart({
      graceDelayMs: 5,
      closeTimeoutMs: 30,
      bindRetryAttempts: 3,
      bindRetryDelayMs: 10,
      isAborted: () => false,
      // Simulate a wedged Nitro dev worker whose server.close() never resolves
      closePrevious: () => new Promise<void>(() => undefined),
      onCloseTimeout: (ms) => {
        closeTimedOutMs = ms;
      },
      prepareReplacement: () => {
        prepared = true;
      },
      startReplacement: async () => {
        startAttempts++;
        if (startAttempts < 2) {
          return {
            success: false,
            message: "listen EADDRINUSE: address already in use 127.0.0.1:3100",
          };
        }
        return {
          success: true,
          reportReady: () => undefined,
        };
      },
    });

    expect(closeTimedOutMs).toBe(30);
    expect(prepared).toBe(true);
    expect(startAttempts).toBe(2);
    expect(outcome.status).toBe("restarted");
  });

  it("emits a single IPC payload for single-file, multi-file distinct-target, and unscoped batches", async () => {
    const sentPayloads: NitroReloadPayload[] = [];
    const evictor = createCoalescedSsrEvictor({
      debounceMs: 25,
      maxWaitMs: 100,
      onFlush(_envName, batch) {
        sentPayloads.push(buildNitroReloadPayload(batch));
      },
    });

    try {
      // Multi-file burst with 3 DISTINCT targets -> ONE nitro:batch-reload payload
      evictor.schedule("ssr", {
        scoped: true,
        triggeredByFiles: ["/repo/src/a.ts"],
        displayFile: "src/a.ts",
      });
      evictor.schedule("ssr", {
        scoped: true,
        triggeredByFiles: ["/repo/src/b.ts"],
        displayFile: "src/b.ts",
      });
      evictor.schedule("ssr", {
        scoped: true,
        triggeredByFiles: ["/repo/src/c.ts", "/repo/src/a.ts"],
        displayFile: "src/c.ts",
      });

      await new Promise<void>((resolve) => {
        setTimeout(resolve, 50);
      });

      expect(sentPayloads).toEqual([
        {
          type: "custom",
          event: "nitro:batch-reload",
          data: {
            files: ["/repo/src/a.ts", "/repo/src/b.ts", "/repo/src/c.ts"],
          },
        },
      ]);

      // Single-target batch keeps the standard full-reload payload
      expect(
        buildNitroReloadPayload({
          scoped: true,
          triggeredByFiles: ["/repo/src/only.ts"],
          displayFiles: ["src/only.ts"],
        }),
      ).toEqual({
        type: "full-reload",
        triggeredBy: "/repo/src/only.ts",
      });

      // Unscoped batch sends plain full-reload
      expect(
        buildNitroReloadPayload({
          scoped: false,
          triggeredByFiles: [],
          displayFiles: ["src/core.ts"],
        }),
      ).toEqual({
        type: "full-reload",
      });
    } finally {
      evictor.dispose();
    }
  });

  it("patches Nitro dev-worker idempotently for batch reloads and waitForEntry anti-starvation", async () => {
    const workerPath = join(
      dirname(createRequire(import.meta.url).resolve("nitro/package.json")),
      "dist/runtime/internal/vite/dev-worker.mjs",
    );
    const installedSource = readFileSync(workerPath, "utf8");
    const patchedOnce = patchNitroWorkerStabilitySource(installedSource);
    expect(patchedOnce).toContain("if (this.entry && !this.entryError) {");
    expect(patchedOnce).toContain("if (Array.isArray(file)) {");
    expect(patchedOnce).toContain('message.event === "nitro:batch-reload"');
    // Second application is a no-op (idempotent)
    expect(patchNitroWorkerStabilitySource(patchedOnce)).toBe(patchedOnce);

    // Verify file-level atomic patching on a temp unpatched fixture copy
    const dir = makeTempDir();
    const tempWorker = join(dir, "dev-worker.mjs");
    const unpatchedFixture = [
      "    if (file) {",
      "      pending.files.add(file);",
      "    } else {",
      "      pending.all = true;",
      "    }",
      "      if (await withTimeout(reloadPromise, deadline - Date.now())) {",
      "        console.warn(",
      "          `Vite environment \"${this.name}\" did not finish reloading within ${reloadWaitTimeout}ms. Set \\`NITRO_DEV_RELOAD_TIMEOUT\\` (in ms) to wait longer.`",
      "        );",
      "        break;",
      "      }",
      "    }",
      "    // Vite sends platform paths, the evaluated modules are keyed by posix ones.",
      "    const triggeredBy = payload?.triggeredBy?.replace(/\\\\/g, \"/\");",
      "    const targets = Object.values(envs).filter(",
      "      (env) => env && (!viteEnv || env.name === viteEnv || env.hasEvaluated(triggeredBy))",
      "    );",
      "    await Promise.all(targets.map((env) => env.reload(triggeredBy)));",
      "        sendMessage?.({ type: \"custom\", event: \"nitro:invalidated\", data: { id } });",
      "        return;",
      "      }",
      "    }",
    ].join("\n");
    writeFileSync(tempWorker, unpatchedFixture);
    expect(patchNitroWorkerStability(tempWorker)).toBe(true);
    expect(patchNitroWorkerStability(tempWorker)).toBe(false);
    const onDisk = readFileSync(tempWorker, "utf8");
    expect(onDisk).toContain("if (this.entry && !this.entryError) {");
    expect(onDisk).toContain('message.event === "nitro:batch-reload"');

    // Simulate worker-side multi-file batch reload: 3 distinct files delivered
    // in one nitro:batch-reload trigger ONE invalidateFiles + ONE import pass.
    const invalidatedBatches: string[][] = [];
    let importCount = 0;
    const pendingReload = { files: new Set<string>(), all: false };
    const applyBatch = (files: string[]): void => {
      for (const entry of files) {
        pendingReload.files.add(entry.replaceAll("\\", "/"));
      }
      invalidatedBatches.push([...pendingReload.files]);
      pendingReload.files.clear();
      importCount++;
    };
    applyBatch(["C:\\repo\\src\\a.ts", "/repo/src/b.ts", "/repo/src/c.ts"]);
    expect(importCount).toBe(1);
    expect(invalidatedBatches).toEqual([
      ["C:/repo/src/a.ts", "/repo/src/b.ts", "/repo/src/c.ts"],
    ]);

    // Behavioral simulation: request arrives during Reload #1 while Reload #2
    // is queued behind Reload #1. Patched waitForEntry serves Reload #1's live
    // entry immediately instead of starving behind Reload #2, while still
    // waiting for Reload #2 if Reload #1 failed with entryError.
    let resolveReload1!: () => void;
    let resolveReload2!: () => void;
    const reload1 = new Promise<void>((r) => {
      resolveReload1 = r;
    });
    const reload2 = new Promise<void>((r) => {
      resolveReload2 = r;
    });

    interface SimulatedRunner {
      entry: string | undefined;
      entryError: Error | undefined;
      reloadPromise: Promise<void>;
      waitForEntry: () => Promise<string>;
    }

    const makeRunner = (): SimulatedRunner => ({
      entry: "entry-v0",
      entryError: undefined,
      reloadPromise: reload1,
      async waitForEntry(): Promise<string> {
        let current: Promise<void> | undefined;
        while (current !== this.reloadPromise) {
          current = this.reloadPromise;
          await current;
          if (this.entry && !this.entryError) {
            break;
          }
        }
        return this.entry ?? "missing";
      },
    });

    // Case 1: Reload #1 succeeds while Reload #2 is already queued
    const healthyRunner = makeRunner();
    const waitHealthy = healthyRunner.waitForEntry();
    healthyRunner.entry = "entry-v1";
    healthyRunner.reloadPromise = reload2;
    resolveReload1();
    // Resolves immediately with entry-v1 without waiting for reload2!
    expect(await waitHealthy).toBe("entry-v1");

    // Case 2: Reload #1 fails with syntax error while Reload #2 fixes it
    let resolveFail1!: () => void;
    let resolveFix2!: () => void;
    const fail1 = new Promise<void>((r) => {
      resolveFail1 = r;
    });
    const fix2 = new Promise<void>((r) => {
      resolveFix2 = r;
    });
    const recoveringRunner = makeRunner();
    recoveringRunner.reloadPromise = fail1;
    const waitRecover = recoveringRunner.waitForEntry();
    recoveringRunner.entryError = new Error("SyntaxError");
    recoveringRunner.reloadPromise = fix2;
    resolveFail1();

    let settledEarly = false;
    void waitRecover.then(() => {
      settledEarly = true;
    });
    await new Promise<void>((r) => {
      setTimeout(r, 10);
    });
    expect(settledEarly).toBe(false);

    recoveringRunner.entryError = undefined;
    recoveringRunner.entry = "entry-v2-fixed";
    resolveFix2();
    expect(await waitRecover).toBe("entry-v2-fixed");
    resolveReload2();
  });
});
