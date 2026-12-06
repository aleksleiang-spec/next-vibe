import "server-only";

import type { WidgetData } from "next-vibe/core/utils/json";

/**
 * Active-loop registry — process-local set of in-flight {@link StreamLoop}s,
 * used by the graceful-shutdown drain (G1).
 *
 * WHY: a rolling / zero-downtime deploy sends the app SIGTERM. A naive handler
 * kills the process immediately, severing every in-flight AI stream (the user
 * sees a half-written answer vanish and is still billed for the tokens). The
 * drain instead STOPS accepting new streams, lets the live loops finish
 * naturally up to a bounded timeout, and only then exits. The load balancer
 * has already drained this node's new traffic (deregister → SIGTERM in the
 * rolling-deploy script), so no NEW stream should arrive during the window;
 * {@link isDraining} is the belt-and-suspenders guard for the race where one
 * slips in between deregister and SIGTERM.
 *
 * SCOPE: this registry is process-local. StreamLoops execute inside the
 * Next.js server process, so the SIGTERM handler that calls
 * {@link drainActiveLoops} must run in that same process — it is installed
 * from `src/instrumentation.ts` (Next's server-init hook). The `vibe start`
 * supervisor forwards SIGTERM to the Next child and waits for it to exit
 * (bounded) rather than hard-killing it, which is what gives this drain time
 * to run.
 */

export type ActiveLoopPhase =
  | "preparing"
  | "streaming"
  | "tool-persistence"
  | "step-finalization"
  | "speech"
  | "terminal"
  | "settling";
export type ActiveRunPhase =
  | "executing"
  | "finalizing"
  | "reviving"
  | "queued-message"
  | "syncing";

interface ActiveWork<Phase> {
  id: string;
  startedAt: number;
  phase: Phase;
  /**
   * performance.now() of the last real progress: registration and every
   * setPhase call. The loop calls setPhase("streaming") after EVERY provider
   * stream part (tokens, reasoning, tool input), so for a streaming loop this
   * is the time of its last part. The deploy drain keeps waiting while it is
   * recent and treats work silent for longer than its stall limit as a leak.
   */
  lastProgressAt: number;
}

interface ActiveLoop extends ActiveWork<ActiveLoopPhase> {
  abort: (reason: string) => void;
  creditHoldIds?: () => readonly string[];
  /**
   * Names of the tool calls this loop has dispatched and still awaits. A loop
   * blocked in a long tool (inline WAIT on a session) emits no stream parts,
   * so the drain reports the tool instead of calling the loop a leak.
   */
  pendingTools?: () => readonly string[];
}

interface ActiveRun extends ActiveWork<ActiveRunPhase> {
  kind: "headless" | "interactive" | "media";
}

export interface ActiveAiWork {
  loops: Array<{
    id: string;
    phase: ActiveLoopPhase;
    ageMs: number;
    /** Milliseconds since the loop's last progress (see lastProgressAt). */
    idleMs: number;
    creditHoldIds?: readonly string[];
    pendingTools?: readonly string[];
  }>;
  runs: Array<{
    id: string;
    kind: ActiveRun["kind"];
    phase: ActiveRunPhase;
    ageMs: number;
    /** Milliseconds since the run's own last phase change. */
    idleMs: number;
  }>;
}

interface ActiveState {
  loops: Set<ActiveLoop>;
  runs: Set<ActiveRun>;
  draining: boolean;
}

declare global {
  /**
   * Drain state shared by every copy of this module in the process. The
   * Next.js build inlines it into several bundle layers (route handlers vs
   * instrumentation.ts), each with its own module instance: with module-local
   * sets the drain watcher and the SIGTERM drain in instrumentation.ts saw 0
   * runs while route handlers were streaming (every 11-17 deploy drained with
   * busy=0 and cut live streams). globalThis is the one thing they share.
   */
  var __vibeActiveLoops: ActiveState | undefined;
}

function loopState(): ActiveState {
  globalThis.__vibeActiveLoops ??= {
    loops: new Set(),
    runs: new Set(),
    draining: false,
  };
  return globalThis.__vibeActiveLoops;
}

const activeLoops = loopState().loops;

/**
 * True once the drain has begun. Stream entrypoints check this and refuse to
 * start a NEW stream while the node is shutting down, so a request that slips
 * past LB deregistration is rejected cleanly instead of being killed mid-flight.
 */
export function isDraining(): boolean {
  return loopState().draining;
}

/** Track the full loop, including preparation and credit settlement. */
export async function trackActiveLoop<Result>(
  loop: Pick<ActiveLoop, "id" | "abort" | "creditHoldIds" | "pendingTools">,
  execute: (setPhase: (phase: ActiveLoopPhase) => void) => Promise<Result>,
): Promise<Result> {
  const startedAt = performance.now();
  const entry: ActiveLoop = {
    ...loop,
    phase: "preparing",
    startedAt,
    lastProgressAt: startedAt,
  };
  activeLoops.add(entry);
  try {
    return await execute((phase) => {
      entry.phase = phase;
      entry.lastProgressAt = performance.now();
    });
  } finally {
    activeLoops.delete(entry);
  }
}

/** Current count of in-flight loops (diagnostics / health). */
export function activeLoopCount(): number {
  return activeLoops.size;
}

/**
 * Whole AI runs (the loop PLUS its finalization: credits, streaming-state
 * clear, stream-finished emit, the next queued message). A StreamLoop
 * deregisters before finalization runs, and an interactive run is detached
 * from its HTTP request, so the loop registry alone lets a drain exit while a
 * turn is still settling.
 */
const activeRuns = loopState().runs;

/** Run detached or awaited AI work with identical accounting on every exit. */
export async function trackActiveRun(
  run: Pick<ActiveRun, "id" | "kind">,
  execute: (setPhase: (phase: ActiveRunPhase) => void) => Promise<void>,
): Promise<void> {
  const startedAt = performance.now();
  const entry: ActiveRun = {
    ...run,
    phase: "executing",
    startedAt,
    lastProgressAt: startedAt,
  };
  activeRuns.add(entry);
  try {
    await execute((phase) => {
      entry.phase = phase;
      entry.lastProgressAt = performance.now();
    });
  } finally {
    activeRuns.delete(entry);
  }
}

/** Current count of AI runs that have not settled yet. */
export function activeRunCount(): number {
  return activeRuns.size;
}

/** IDs and current phases of the work this process is waiting for. */
export function activeAiWork(): ActiveAiWork {
  const now = performance.now();
  return {
    loops: Array.from(
      activeLoops,
      ({
        id,
        phase,
        startedAt,
        lastProgressAt,
        creditHoldIds,
        pendingTools,
      }) => {
        const holds = creditHoldIds?.();
        const tools = pendingTools?.();
        return {
          id,
          phase,
          ageMs: Math.round(now - startedAt),
          idleMs: Math.round(now - lastProgressAt),
          ...(holds?.length ? { creditHoldIds: [...holds] } : {}),
          ...(tools?.length ? { pendingTools: [...tools] } : {}),
        };
      },
    ),
    runs: Array.from(
      activeRuns,
      ({ id, kind, phase, startedAt, lastProgressAt }) => ({
        id,
        kind,
        phase,
        ageMs: Math.round(now - startedAt),
        idleMs: Math.round(now - lastProgressAt),
      }),
    ),
  };
}

/** How long aborted stragglers get to persist partial content and settle. */
const ABORT_SETTLE_MS = 10_000;

/**
 * Begin draining: flip the flag so new streams are refused, then wait for every
 * in-flight loop and run (plus `extraBusy`, e.g. async tool tasks) to finish,
 * up to `timeoutMs`. On timeout, abort whatever is still running and give the
 * abort handlers up to {@link ABORT_SETTLE_MS} to save partial content, settle
 * credits and clear streaming state before resolving.
 *
 * Returns the busy count when the wait ended (0 = clean).
 * Idempotent: a second call just waits again on whatever remains.
 */
export async function drainActiveLoops(
  timeoutMs: number,
  onProgress?: (remaining: number) => void,
  extraBusy?: () => number,
): Promise<number> {
  loopState().draining = true;

  const busy = (): number =>
    activeLoops.size + activeRuns.size + (extraBusy?.() ?? 0);
  const deadline = Date.now() + Math.max(0, timeoutMs);
  const pollMs = 250;
  let lastReport = 0;

  while (busy() > 0 && Date.now() < deadline) {
    if (Date.now() - lastReport >= 5000) {
      lastReport = Date.now();
      onProgress?.(busy());
    }
    await new Promise<void>((resolve) => {
      setTimeout(resolve, pollMs);
    });
  }

  const remaining = busy();
  if (remaining > 0) {
    // Timed out — abort the stragglers so the process can exit. Their abort
    // handlers persist partial content + settle credits (idempotent), same as
    // a user-initiated stop; wait for them so that work is not cut too.
    for (const loop of activeLoops) {
      try {
        loop.abort("shutdown-drain-timeout");
      } catch {
        // best-effort; we are exiting regardless
      }
    }
    const settleDeadline = Date.now() + ABORT_SETTLE_MS;
    while (
      activeLoops.size + activeRuns.size > 0 &&
      Date.now() < settleDeadline
    ) {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, pollMs);
      });
    }
  }
  return remaining;
}

/**
 * Format a pending tool call for drain diagnostics. Unwraps `execute-tool` to
 * include the dispatched target (`execute-tool:<toolName>`) so operators can
 * immediately see which tool is holding the loop open during a deploy drain.
 */
export function formatPendingToolLabel(
  toolName: string,
  args: WidgetData,
): string {
  if (
    toolName === "execute-tool" &&
    args !== null &&
    typeof args === "object" &&
    !Array.isArray(args) &&
    !(args instanceof Date) &&
    Object.hasOwn(args, "toolName")
  ) {
    const target = args.toolName;
    if (typeof target === "string" && target.length > 0) {
      return `${toolName}:${target}`;
    }
  }
  return toolName;
}
