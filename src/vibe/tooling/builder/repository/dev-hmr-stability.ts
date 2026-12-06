/**
 * Dev server HMR & restart stability helpers for TanStack Start (Vite + Nitro).
 *
 * Addresses three evidenced 2026-12-06 Atlas dev failure modes:
 * 1. `.env` in-process restart hanging forever inside `server.close()` after
 *    unbinding the internal Vite port (leaving port 3100 ECONNREFUSED for hours).
 * 2. Bursty multi-file agent edits & redundant Nitro `full-reload` messages
 *    flooding the Nitro dev worker with back-to-back reloads.
 * 3. `ViteEnvRunner.waitForEntry()` looping across newly queued reloads while
 *    in-flight HTTP requests starve past the proxy's 30s 504 budget.
 */

import { readFileSync, renameSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

import { parseError } from "../../../core/utils/parse-error";

export interface SsrEvictUpdate {
  scoped: boolean;
  triggeredByFiles: string[];
  displayFile: string;
}

export interface SsrEvictBatch {
  scoped: boolean;
  triggeredByFiles: string[];
  displayFiles: string[];
}

export type NitroReloadPayload =
  | { type: "full-reload"; triggeredBy?: string }
  | {
      type: "custom";
      event: "nitro:batch-reload";
      data: { files: string[] };
    };

/**
 * Build a single Vite HotChannel payload for a coalesced SSR eviction batch:
 * - unscoped -> `{ type: "full-reload" }`
 * - single file -> `{ type: "full-reload", triggeredBy }`
 * - multiple distinct files -> ONE `{ type: "custom", event: "nitro:batch-reload", data: { files } }`
 *   so Nitro's dev worker invalidates all changed files in one atomic reload
 *   instead of risking back-to-back reloads across separate IPC packets.
 */
export function buildNitroReloadPayload(
  batch: SsrEvictBatch,
): NitroReloadPayload {
  if (!batch.scoped || batch.triggeredByFiles.length === 0) {
    return { type: "full-reload" };
  }
  if (batch.triggeredByFiles.length === 1) {
    return { type: "full-reload", triggeredBy: batch.triggeredByFiles[0] };
  }
  return {
    type: "custom",
    event: "nitro:batch-reload",
    data: { files: batch.triggeredByFiles },
  };
}

export interface CoalescedSsrEvictor {
  schedule: (envName: string, update: SsrEvictUpdate) => void;
  flush: (envName?: string) => void;
  dispose: () => void;
}

interface PendingEnvBatch {
  scoped: boolean;
  triggeredByFiles: Set<string>;
  displayFiles: Set<string>;
  debounceTimer?: ReturnType<typeof setTimeout>;
  maxWaitTimer?: ReturnType<typeof setTimeout>;
}

const DEFAULT_DEBOUNCE_MS = 120;
const DEFAULT_MAX_WAIT_MS = 400;

/**
 * Coalesce bursty SSR HMR invalidations per environment into a single reload
 * batch so multi-file saves (e.g. 10 locale files or `vibe gen` meta writes)
 * trigger one Nitro worker reload instead of serializing back-to-back reloads.
 */
export function createCoalescedSsrEvictor(options: {
  debounceMs?: number;
  maxWaitMs?: number;
  onFlush: (envName: string, batch: SsrEvictBatch) => void;
}): CoalescedSsrEvictor {
  const debounceMs = options.debounceMs ?? DEFAULT_DEBOUNCE_MS;
  const maxWaitMs = options.maxWaitMs ?? DEFAULT_MAX_WAIT_MS;
  const pending = new Map<string, PendingEnvBatch>();

  const flushEnv = (envName: string): void => {
    const entry = pending.get(envName);
    if (!entry) {
      return;
    }
    if (entry.debounceTimer !== undefined) {
      clearTimeout(entry.debounceTimer);
    }
    if (entry.maxWaitTimer !== undefined) {
      clearTimeout(entry.maxWaitTimer);
    }
    pending.delete(envName);
    options.onFlush(envName, {
      scoped: entry.scoped,
      triggeredByFiles: entry.scoped ? [...entry.triggeredByFiles] : [],
      displayFiles: [...entry.displayFiles],
    });
  };

  return {
    schedule(envName: string, update: SsrEvictUpdate): void {
      let entry = pending.get(envName);
      if (!entry) {
        entry = {
          scoped: true,
          triggeredByFiles: new Set<string>(),
          displayFiles: new Set<string>(),
        };
        pending.set(envName, entry);
      }

      if (!update.scoped) {
        entry.scoped = false;
        entry.triggeredByFiles.clear();
      } else if (entry.scoped) {
        for (const file of update.triggeredByFiles) {
          entry.triggeredByFiles.add(file);
        }
      }
      entry.displayFiles.add(update.displayFile);

      if (entry.debounceTimer !== undefined) {
        clearTimeout(entry.debounceTimer);
      }
      entry.debounceTimer = setTimeout(() => {
        flushEnv(envName);
      }, debounceMs);

      if (entry.maxWaitTimer === undefined) {
        entry.maxWaitTimer = setTimeout(() => {
          flushEnv(envName);
        }, maxWaitMs);
      }
    },

    flush(envName?: string): void {
      if (envName !== undefined) {
        flushEnv(envName);
        return;
      }
      for (const name of pending.keys()) {
        flushEnv(name);
      }
    },

    dispose(): void {
      for (const entry of pending.values()) {
        if (entry.debounceTimer !== undefined) {
          clearTimeout(entry.debounceTimer);
        }
        if (entry.maxWaitTimer !== undefined) {
          clearTimeout(entry.maxWaitTimer);
        }
      }
      pending.clear();
    },
  };
}

/**
 * Nitro's own `hotUpdate` hook runs before `order: "post"` plugins. When an
 * edit only hits server-only modules, Nitro immediately sends a scoped
 * `full-reload` and returns `[]` (`sharedModules`). Skipping the redundant
 * post-hook send avoids doubling reload IPC traffic per server-only edit.
 */
export function shouldSkipRedundantNitroReload(params: {
  isRunnable: boolean;
  type: "create" | "update" | "delete";
  hookModulesCount: number;
  hasDirectFileModules: boolean;
  scoped: boolean;
}): boolean {
  return (
    !params.isRunnable &&
    params.type === "update" &&
    params.hookModulesCount === 0 &&
    params.hasDirectFileModules &&
    params.scoped
  );
}

export type BoundedRestartStartResult =
  | { success: true; reportReady: () => void }
  | { success: false; message: string };

export type BoundedRestartResult =
  | { status: "restarted"; reportReady: () => void }
  | { status: "aborted" }
  | { status: "failed"; message: string };

const DEFAULT_GRACE_DELAY_MS = 1000;
const DEFAULT_CLOSE_TIMEOUT_MS = 5000;
const DEFAULT_BIND_RETRY_ATTEMPTS = 5;
const DEFAULT_BIND_RETRY_DELAY_MS = 250;

function sleep(ms: number): Promise<void> {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}

function isTransientPortInUseError(message: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes("eaddrinuse") || lower.includes("address already in use")
  );
}

/**
 * Run an in-process `.env` restart with a hard deadline on closing the
 * previous Vite/Nitro server and brief retries on transient `EADDRINUSE`,
 * preventing a hung Nitro worker close from stranding the internal port.
 */
export async function runBoundedRestart(options: {
  graceDelayMs?: number;
  closeTimeoutMs?: number;
  bindRetryAttempts?: number;
  bindRetryDelayMs?: number;
  isAborted: () => boolean;
  closePrevious: () => Promise<void>;
  onCloseTimeout?: (timeoutMs: number) => void;
  onCloseError?: (error: Error) => void;
  prepareReplacement: () => void;
  startReplacement: () => Promise<BoundedRestartStartResult>;
}): Promise<BoundedRestartResult> {
  const graceDelayMs = options.graceDelayMs ?? DEFAULT_GRACE_DELAY_MS;
  const closeTimeoutMs = options.closeTimeoutMs ?? DEFAULT_CLOSE_TIMEOUT_MS;
  const bindRetryAttempts =
    options.bindRetryAttempts ?? DEFAULT_BIND_RETRY_ATTEMPTS;
  const bindRetryDelayMs =
    options.bindRetryDelayMs ?? DEFAULT_BIND_RETRY_DELAY_MS;

  if (graceDelayMs > 0) {
    await sleep(graceDelayMs);
  }
  if (options.isAborted()) {
    return { status: "aborted" };
  }

  let closeTimer: ReturnType<typeof setTimeout> | undefined;
  let closeTimedOut = false;
  const closeTask = options.closePrevious().catch((error) => {
    options.onCloseError?.(parseError(error));
  });
  const timeoutTask = new Promise<void>((resolve) => {
    closeTimer = setTimeout(() => {
      closeTimedOut = true;
      resolve();
    }, closeTimeoutMs);
  });
  await Promise.race([closeTask, timeoutTask]);
  if (closeTimer !== undefined) {
    clearTimeout(closeTimer);
  }
  if (closeTimedOut) {
    options.onCloseTimeout?.(closeTimeoutMs);
  }

  options.prepareReplacement();

  let lastMessage = "TanStack dev server failed to restart";
  for (let attempt = 1; attempt <= bindRetryAttempts; attempt++) {
    const started = await options.startReplacement();
    if (started.success) {
      return { status: "restarted", reportReady: started.reportReady };
    }
    lastMessage = started.message;
    if (
      attempt < bindRetryAttempts &&
      isTransientPortInUseError(started.message)
    ) {
      await sleep(bindRetryDelayMs);
      continue;
    }
    break;
  }

  return { status: "failed", message: lastMessage };
}

const RELOAD_ARRAY_PATCH_MARKER = "if (Array.isArray(file)) {";
const RELOAD_ARRAY_ANCHOR = `    if (file) {
      pending.files.add(file);
    } else {
      pending.all = true;
    }`;
const RELOAD_ARRAY_REPLACEMENT = `    if (Array.isArray(file)) {
      for (const entry of file) {
        pending.files.add(entry);
      }
    } else if (file) {
      pending.files.add(file);
    } else {
      pending.all = true;
    }`;

const WAIT_FOR_ENTRY_PATCH_MARKER = "if (this.entry && !this.entryError) {";
const WAIT_FOR_ENTRY_ANCHOR = `      if (await withTimeout(reloadPromise, deadline - Date.now())) {
        console.warn(
          \`Vite environment "\${this.name}" did not finish reloading within \${reloadWaitTimeout}ms. Set \\\`NITRO_DEV_RELOAD_TIMEOUT\\\` (in ms) to wait longer.\`
        );
        break;
      }
    }`;
const WAIT_FOR_ENTRY_REPLACEMENT = `      if (await withTimeout(reloadPromise, deadline - Date.now())) {
        console.warn(
          \`Vite environment "\${this.name}" did not finish reloading within \${reloadWaitTimeout}ms. Set \\\`NITRO_DEV_RELOAD_TIMEOUT\\\` (in ms) to wait longer.\`
        );
        break;
      }
      // Once a live entry exists, serve the snapshot that includes the reload
      // this request waited on instead of starving behind subsequent edits.
      if (this.entry && !this.entryError) {
        break;
      }
    }`;

const BATCH_RELOAD_TOP_MARKER =
  "const rawFiles = Array.isArray(payload?.triggeredByFiles)";
const BATCH_RELOAD_TOP_ANCHOR = `    // Vite sends platform paths, the evaluated modules are keyed by posix ones.
    const triggeredBy = payload?.triggeredBy?.replace(/\\\\/g, "/");
    const targets = Object.values(envs).filter(
      (env) => env && (!viteEnv || env.name === viteEnv || env.hasEvaluated(triggeredBy))
    );
    await Promise.all(targets.map((env) => env.reload(triggeredBy)));`;
const BATCH_RELOAD_TOP_REPLACEMENT = `    // Vite sends platform paths, the evaluated modules are keyed by posix ones.
    const rawFiles = Array.isArray(payload?.triggeredByFiles)
      ? payload.triggeredByFiles
      : payload?.triggeredBy
        ? [payload.triggeredBy]
        : [];
    const triggeredByFiles = rawFiles.map((file) => file.replace(/\\\\/g, "/"));
    const targets = Object.values(envs).filter(
      (env) =>
        env &&
        (!viteEnv ||
          env.name === viteEnv ||
          triggeredByFiles.some((file) => env.hasEvaluated(file)))
    );
    await Promise.all(
      targets.map((env) =>
        env.reload(triggeredByFiles.length ? triggeredByFiles : undefined)
      )
    );`;

const BATCH_RELOAD_IPC_MARKER = 'message.event === "nitro:batch-reload"';
const BATCH_RELOAD_IPC_ANCHOR = `        sendMessage?.({ type: "custom", event: "nitro:invalidated", data: { id } });
        return;
      }
    }`;
const BATCH_RELOAD_IPC_REPLACEMENT = `        sendMessage?.({ type: "custom", event: "nitro:invalidated", data: { id } });
        return;
      }
      if (message.event === "nitro:batch-reload") {
        reload({
          viteEnv: message.viteEnv,
          triggeredByFiles: message.data?.files,
        });
        return;
      }
    }`;

/**
 * Patch Nitro's dev worker source with two stability fixes:
 * 1. `waitForEntry()` returns once the awaited reload produces a healthy entry,
 *    preventing starvation behind subsequent agent edits.
 * 2. `nitro:batch-reload` invalidates a coalesced multi-file burst in one
 *    atomic worker reload rather than separate per-file IPC messages.
 */
export function patchNitroWorkerStabilitySource(source: string): string {
  let out = source;
  if (
    !out.includes(RELOAD_ARRAY_PATCH_MARKER) &&
    out.includes(RELOAD_ARRAY_ANCHOR)
  ) {
    out = out.replace(RELOAD_ARRAY_ANCHOR, RELOAD_ARRAY_REPLACEMENT);
  }
  if (
    !out.includes(WAIT_FOR_ENTRY_PATCH_MARKER) &&
    out.includes(WAIT_FOR_ENTRY_ANCHOR)
  ) {
    out = out.replace(WAIT_FOR_ENTRY_ANCHOR, WAIT_FOR_ENTRY_REPLACEMENT);
  }
  if (
    !out.includes(BATCH_RELOAD_TOP_MARKER) &&
    out.includes(BATCH_RELOAD_TOP_ANCHOR)
  ) {
    out = out.replace(BATCH_RELOAD_TOP_ANCHOR, BATCH_RELOAD_TOP_REPLACEMENT);
  }
  if (
    !out.includes(BATCH_RELOAD_IPC_MARKER) &&
    out.includes(BATCH_RELOAD_IPC_ANCHOR)
  ) {
    out = out.replace(BATCH_RELOAD_IPC_ANCHOR, BATCH_RELOAD_IPC_REPLACEMENT);
  }
  return out;
}

/**
 * Idempotently apply the dev-worker stability patches to the installed Nitro
 * dev worker before Nitro imports evaluate it. Uses an atomic temp-file rename
 * so Bun hard-linked package files in other checkouts stay isolated.
 */
export function patchNitroWorkerStability(
  explicitWorkerPath?: string,
): boolean {
  try {
    const workerPath =
      explicitWorkerPath ??
      join(
        dirname(createRequire(import.meta.url).resolve("nitro/package.json")),
        "dist/runtime/internal/vite/dev-worker.mjs",
      );
    const source = readFileSync(workerPath, "utf8");
    const patched = patchNitroWorkerStabilitySource(source);
    if (patched === source) {
      return false;
    }
    const updatedPath = `${workerPath}.${String(process.pid)}.next-vibe`;
    writeFileSync(updatedPath, patched);
    renameSync(updatedPath, workerPath);
    return true;
  } catch {
    // nitro not installed or not resolvable — nothing to patch.
    return false;
  }
}
