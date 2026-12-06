/**
 * Server Start Repository
 * Handles production server startup operations with parallel task runner and Next.js server startup
 * Implements task system specification requirements for production environment
 */

// CLI output messages don't need internationalization
// Process environment access is required for server configuration

import type { ChildProcess } from "node:child_process";
import { spawn } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { loadavg } from "node:os";
import { monitorEventLoopDelay } from "node:perf_hooks";
import { setTimeout as waitForTimer } from "node:timers/promises";

// Also populates NEXT_PUBLIC_AGENT_* before runtime env patching.
import { agentEnv } from "../../../agent/env";
import { coreEnv } from "../../../core/env";
import type { CountryLanguage } from "../../../core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "../../../core/route/response.schema";
import { parseError } from "../../../core/utils/parse-error";
import { databaseEnv, usesPglite } from "../../../database/env";
import { readProcMeminfo } from "../../../database/health/repository";
import {
  enablePgResultDiagnostics,
  largePgDispatchesDuring,
  summarizePgResultDecodes,
} from "../../../database/pg-result-diagnostics";
import { PG_APP_NAME_ENV } from "../../../database/pool";
import { scopedTranslation as dockerOperationsScopedTranslation } from "../../../database/utils/docker-operations/i18n";
import { scopedTranslation as dbUtilsScopedTranslation } from "../../../database/utils/i18n";
import { isDevCommand } from "../../../env/detect";
import { Environment } from "../../../env/env-util";
import type { JwtPayloadType } from "../../../identity/auth/types";
import { formatLogPrefix } from "../../../logger/create-logger";
import { isErrorLogAlertEnabled } from "../../../logger/error-monitor/alert/task-runner";
import { recordOperationalOutcome } from "../../../logger/error-monitor/operational-outcome-counter";
import {
  appendRawToServerLog,
  truncateClientLogs,
  truncateServerLog,
  writeServerLogOfflineHint,
} from "../../../logger/file";
import {
  createNextjsFormatter,
  formatConfig,
  formatDatabase,
  formatDuration,
  formatError,
  formatHint,
  formatSkip,
  formatStartup,
  formatTask,
  formatWarning,
} from "../../../logger/formatters";
import { resolveLogTarget } from "../../../logger/log-target";
import { OperationalOutcome } from "../../../logger/operational-outcomes";
import type { EndpointLogger } from "../../../logger/types";
import { takeWsActivitySummary } from "../../../realtime/server/activity";
import {
  summarizeInFlightRequests,
  summarizeLargeResponses,
  summarizeNativeBodyReads,
  summarizeRecentRequests,
} from "../../../realtime/server/http-proxy";
import { PhaseProfiler } from "../../../tasks/watchdog/phase-profiler";
import { RunningTaskRegistry as SnapshotTaskRegistry } from "../../../tasks/watchdog/registry";
import { ServerFramework } from "../enum";
import {
  buildSupervisedChildEnv,
  formatHeapResolutionSummary,
  replaceNodeOptionsHeap,
  resolveStartNodeOptionsDetail,
} from "../node-options";
import {
  addPidToFile,
  cleanupPidFile,
  findAvailablePort,
  getPidOnPort,
  isPortOwnedByUs,
  killPreviousInstance,
  LOCAL_BASE_PORT,
  removePidFromFile,
  VIBE_START_PID_FILE,
  VIBE_SUPERVISOR_PID_FILE,
  writePidFile,
} from "../pid";
import type { WebProxyHandle } from "../proxy";
import type {
  ServerStartRequestOutput,
  ServerStartResponseOutput,
} from "./definition";
import { warmEmailRenderer } from "./email-renderer-warmup";
import {
  cgroupCpuUsageMs,
  cpuPressureWindow,
  cpuThrottleWindow,
  describeHostCpuSteal,
  describeSchedulerEvidence,
  hostCpuStealPercent,
  hostCpuWindow,
  isHostCpuStealLag,
  readCgroupCpuSample,
  readCpuPressureSample,
  readHostCpuSample,
  readSchedulerAfterStall,
  readThreadSchedulerSample,
  schedulerReadBeforeStall,
  schedulerReadWindow,
  schedulerStallBounds,
  threadSchedulerDelta,
} from "./event-loop-scheduler";
import { writeHealthSnapshot } from "./health-snapshot";
import type { ServerStartT } from "./i18n";
import { scopedTranslation as serverStartScopedTranslation } from "./i18n";
import { NextRendererWatchdog } from "./next-renderer-watchdog";
import { findPortHolders } from "./port-holders";
import { patchRuntimeEnvPlaceholders } from "./runtime-env-patch";
import { warmS3Sdk } from "./s3-sdk-warmup";
import {
  childPidsFromProcStat,
  CrashLoopTracker,
  NEXT_DOWN_ESCALATE_MS,
  NextUptimeTracker,
  OutputTail,
} from "./self-heal";
import { startupPhasesDuring, trackStartupPhase } from "./startup-phases";

/**
 * Signal the direct children of a process on Linux. The supervisor uses this
 * to clear orphans re-parented to PID 1. The renderer watchdog uses it to kill
 * the Node renderer spawned by `bun run next` before killing its wrapper.
 */
function signalChildProcesses(
  parentPid: number,
  signal: NodeJS.Signals,
): number[] {
  if (process.platform !== "linux") {
    return [];
  }
  const stats: { pid: number; stat: string }[] = [];
  let entries: string[] = [];
  try {
    entries = readdirSync("/proc");
  } catch {
    return [];
  }
  for (const entry of entries) {
    const pid = Number.parseInt(entry, 10);
    if (!Number.isInteger(pid) || String(pid) !== entry) {
      continue;
    }
    try {
      stats.push({ pid, stat: readFileSync(`/proc/${entry}/stat`, "utf-8") });
    } catch {
      // exited meanwhile
    }
  }
  const children = childPidsFromProcStat(stats, parentPid);
  for (const pid of children) {
    try {
      process.kill(pid, signal);
    } catch {
      // already gone
    }
  }
  return children;
}

/**
 * Server Start Repository
 */
/** Restart backoff delays in ms (doubles each attempt, capped at 30s) */
const NEXT_RESTART_DELAYS = [2000, 4000, 8000, 16000, 30000];
const NEXT_STARTUP_GRACE_MS = 30_000;
const NEXT_RESTART_GRACE_MS = 60_000;

/** Health snapshot file written every 60s so the supervisor can read pre-crash memory on OOM */
const HEALTH_SNAPSHOT_FILE = ".tmp/.vibe-health.json";

/** Supervisor restart backoff: 2s → 5s → 10s → 30s (stays at 30s) */
const SUPERVISOR_RESTART_DELAYS_MS = [2000, 5000, 10000, 30000];

/**
 * OOM-specific backoff: longer delays to let the OS reclaim memory before restarting.
 * Used when consecutive OOM kills are detected (signal === "SIGKILL").
 * 10s → 30s → 60s → 120s (stays at 120s)
 */
const SUPERVISOR_OOM_RESTART_DELAYS_MS = [10000, 30000, 60000, 120000];

/** How many consecutive OOMs before we switch to the longer OOM backoff */
const OOM_CONSECUTIVE_THRESHOLD = 2;

/** Task runner restart backoff: 5s → 10s → 30s → 60s (stays at 60s) */
const TASK_RESTART_DELAYS_MS = [5000, 10000, 30000, 60000];

/**
 * Delay after the web listener becomes ready before starting the in-process
 * task runner in combined (`mode=all`) processes. Lets readiness probes,
 * initial HTTP requests, and post-deploy WebSocket reconnects settle before
 * the first cron pulse warms task modules (prod [EventLoop] n2Mk2s/09gYt8/IkPlZi).
 */
const TASK_RUNNER_STARTUP_DELAY_MS = 5_000;

/**
 * Upper bound for the deferred task runner start when the web server never
 * reports ready: the task runner starts anyway so monitoring keeps working.
 */
const TASK_RUNNER_FALLBACK_START_MS = 90_000;

/**
 * Supervisor watchdog: max age of the health snapshot file in ms before we
 * consider the child frozen and force-kill it. 150s = 2.5x the 60s write interval.
 * Gives one full miss + half buffer to avoid false positives from slow I/O.
 */
const FREEZE_WATCHDOG_THRESHOLD_MS = 150_000;

/** How often the supervisor checks the health snapshot file for staleness */
const FREEZE_WATCHDOG_INTERVAL_MS = 30_000;

/** Event loop lag thresholds for the child process (microseconds → ms conversion) */
const EL_LAG_WARN_MS = 100;
const EL_LAG_HISTOGRAM_RESOLUTION_MS = 20;
const EL_LAG_ERROR_MS = 500;
const EL_LAG_CRITICAL_MS = 2000;

/**
 * Supervisor heap cap in MB. The supervisor only runs the watch loop — no app code.
 * Capping it low ensures it can never OOM even if the child is thrashing memory.
 * Strips any large --max-old-space-size inherited from the parent environment.
 */
const SUPERVISOR_MAX_HEAP_MB = 256;

/**
 * Sampled stack for a lag row. A low-activity sample and a missing profile
 * provide different evidence, so report which one the profiler returned.
 */
function describeStallProfile(
  stallMs: number,
  stallStartedAt: number,
):
  | {
      profiledHotFrames: string;
      hotStacks?: string;
      hotNative?: string;
      gcSamples?: number;
      totalSamples?: number;
      windowSampleCount?: number;
      sampledSpanMs?: number;
      phases?: string;
      streakMs?: number;
      earliestStreakStartMs?: number | null;
      latestStreakEndMs?: number | null;
      profileEvidence:
        | "streak-outside-stall"
        | "matching-streak"
        | "short-streak"
        | "no-js-samples"
        | "no-covering-sample";
      timerStallSamples?: number;
      timerStallHotStacks?: string;
      timerStallAlignment?: {
        possibleSamples: number;
        uncertaintyMs?: number;
      };
      profileWindowStartedAt?: string;
      profileWindowEndedAt?: string;
    }
  | undefined {
  const profile = PhaseProfiler.profileCovering(stallStartedAt);
  if (!profile) {
    return PhaseProfiler.isContinuous()
      ? {
          profileEvidence: "no-covering-sample",
          profiledHotFrames:
            "no completed profiler sample covered the start of the stall",
        }
      : undefined;
  }
  const timer =
    profile.timerStall?.startedAt === stallStartedAt
      ? profile.timerStall
      : undefined;
  return {
    timerStallSamples: timer?.samples,
    timerStallHotStacks: timer?.hotStacks || undefined,
    timerStallAlignment: timer && {
      possibleSamples: timer.possibleSamples,
      uncertaintyMs: timer.alignmentUncertaintyMs,
    },
    profileEvidence:
      profile.totalSamples === 0
        ? "no-js-samples"
        : (profile.latestStreakEndMs !== null &&
              profile.latestStreakEndMs < stallStartedAt) ||
            (profile.earliestStreakStartMs !== null &&
              profile.earliestStreakStartMs > stallStartedAt + stallMs)
          ? "streak-outside-stall"
          : profile.streakMs >= stallMs / 2
            ? "matching-streak"
            : "short-streak",
    profileWindowStartedAt: new Date(profile.sessionStartedAt).toISOString(),
    profileWindowEndedAt: new Date(profile.sessionEndedAt).toISOString(),
    profiledHotFrames: profile.hotFrames || "(no app frames)",
    hotStacks: profile.hotStacks || undefined,
    hotNative: profile.hotNative || undefined,
    gcSamples: profile.gcSamples,
    totalSamples: profile.totalSamples,
    windowSampleCount: profile.windowSampleCount,
    sampledSpanMs: profile.sampledSpanMs,
    phases: profile.phases || undefined,
    streakMs: profile.streakMs,
    earliestStreakStartMs: profile.earliestStreakStartMs,
    latestStreakEndMs: profile.latestStreakEndMs,
  };
}

export class ServerStartRepository {
  private static taskRunnerStarted = false;
  private static taskRunnerStartupScheduled = false;
  private static emailRendererWarmup: Promise<void> | null = null;
  /** Available during pre-listener warmup as well as scheduled task execution. */
  private static runningTasksProbe:
    | ((
        startedAt: number,
        endedAt: number,
      ) => {
        labels: string[];
        timings: string;
        overlaps: { label: string; overlapMs: number }[];
      })
    | null = null;
  private static nextServerProcess: ChildProcess | null = null;
  private static wsServerHandle: WebProxyHandle | null = null;
  private static runningProcesses: Map<string, ChildProcess> = new Map();
  /** Set to true when we intentionally stop Next.js (shutdown / SIGUSR1) - suppresses auto-restart */
  private static nextServerShuttingDown = false;
  /** Set to true during SIGUSR1-triggered restart to suppress the exit→restart handler */
  private static nextServerRestarting = false;
  private static nextRestartCount = 0;
  /** When the internal Next.js server stopped answering (self-heal escalation). */
  private static nextUptime = new NextUptimeTracker();
  private static lateReadinessProcess: ChildProcess | null = null;
  private static taskRunnerRestartCount = 0;
  /** The supervised child process (only set in supervisor mode) */
  private static supervisedChild: ChildProcess | null = null;
  /** The server-process deploy drain watcher runs once per process. */
  private static drainWatcherStarted = false;
  /** The resolved Next.js heap limit is logged once per process startup. */
  private static nextHeapLogged = false;
  /** Handle for the health-snapshot interval (only set in the child/server process) */
  private static healthSnapshotInterval: ReturnType<typeof setInterval> | null =
    null;

  private static earlyExitOnInt(): void {
    cleanupPidFile(VIBE_START_PID_FILE);
    writeServerLogOfflineHint();
    process.exit(0);
  }

  private static earlyExitOnTerm(): void {
    cleanupPidFile(VIBE_START_PID_FILE);
    process.exit(0);
  }

  /** Extract port number from a URL string, returns undefined if not parseable */
  private static portFromUrl(url: string | undefined): number | undefined {
    if (!url) {
      return undefined;
    }
    try {
      const parsed = new URL(url);
      return parsed.port ? parseInt(parsed.port, 10) : undefined;
    } catch {
      return undefined;
    }
  }

  /**
   * Patch NEXT_PUBLIC_APP_URL in process.env so the running port is reflected.
   * Only patches localhost URLs - production URLs are left untouched.
   * Child processes inherit process.env so they automatically get the correct URL.
   */
  private static patchPublicUrlPort(port: number): void {
    const current = process.env["NEXT_PUBLIC_APP_URL"];
    // Use Object.assign to avoid Next.js inlining NEXT_PUBLIC_* vars at build time,
    // which would turn the assignment into `"literal string" = value` (invalid JS).
    if (!current) {
      Object.assign(process.env, {
        NEXT_PUBLIC_APP_URL: `http://localhost:${String(port)}`,
      });
      return;
    }
    try {
      const parsed = new URL(current);
      if (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") {
        parsed.port = String(port);
        Object.assign(process.env, { NEXT_PUBLIC_APP_URL: parsed.toString() });
      }
    } catch {
      // Not a valid URL - leave it as-is
    }
  }

  /** Mask credentials in a database URL: postgres://u***:p***@host:5432/db */
  private static maskDatabaseUrl(url: string | undefined): string {
    if (!url) {
      return "(not set)";
    }
    try {
      const parsed = new URL(url);
      const maskedUser = parsed.username
        ? `${parsed.username[0]}${"*".repeat(Math.max(2, parsed.username.length - 1))}`
        : "";
      const maskedPass = parsed.password
        ? `${parsed.password[0]}${"*".repeat(Math.max(2, parsed.password.length - 1))}`
        : "";
      const credentials =
        maskedUser && maskedPass
          ? `${maskedUser}:${maskedPass}@`
          : maskedUser
            ? `${maskedUser}@`
            : "";
      return `${parsed.protocol}//${credentials}${parsed.host}${parsed.pathname}${parsed.search}`;
    } catch {
      return "(invalid URL)";
    }
  }

  private static log(msg: string): void {
    // eslint-disable-next-line no-console
    console.log(msg);
    appendRawToServerLog(msg);
  }

  /**
   * Supervisor mode: spawn this process as a supervised child and restart it on any crash.
   * OOM kills (SIGKILL) are detected; the last known memory from the health snapshot file
   * is logged so there is always a record even when the child can't log itself.
   *
   * Called when VIBE_SUPERVISED is not set. The child inherits VIBE_SUPERVISED=1 and
   * skips this path, proceeding with normal server startup.
   */
  private static async runSupervisor(logger: EndpointLogger): Promise<never> {
    // Cap the supervisor's own heap so it can never OOM even if the child is
    // thrashing memory. Snapshot the caller's NODE_OPTIONS first so spawnChild
    // restores it verbatim (including any explicit --max-old-space-size).
    const inheritedNodeOptions = process.env["NODE_OPTIONS"];
    Object.assign(process.env, {
      NODE_OPTIONS: replaceNodeOptionsHeap(
        inheritedNodeOptions,
        SUPERVISOR_MAX_HEAP_MB,
      ),
    });

    // Kill any existing supervisor, then register our own PID.
    killPreviousInstance(VIBE_SUPERVISOR_PID_FILE, logger);
    writePidFile(VIBE_SUPERVISOR_PID_FILE, logger);

    // Remove supervisor PID file on any exit (best-effort - SIGKILL won't trigger this).
    process.on("exit", () => {
      cleanupPidFile(VIBE_SUPERVISOR_PID_FILE);
    });

    // Supervisor-level crash guard: any unhandled error in supervisor code must be
    // logged and cause the supervisor itself to exit so Docker restarts the whole stack.
    process.on("uncaughtException", (err) => {
      logger.error("[Supervisor] Uncaught exception in supervisor - exiting", {
        error: err.message,
        stack: err.stack,
      });
      void writeServerLogOfflineHint();
      process.exit(2);
    });
    process.on("unhandledRejection", (reason) => {
      const message = reason instanceof Error ? reason.message : String(reason);
      const stack = reason instanceof Error ? reason.stack : undefined;
      logger.error(
        "[Supervisor] Unhandled rejection in supervisor - continuing",
        {
          error: message,
          stack,
        },
      );
    });

    let supervisorShuttingDown = false;
    let restartCount = 0;
    let consecutiveOoms = 0;
    // When the current child was spawned - a health snapshot older than this was
    // written by a previous run and says nothing about this child.
    let childStartedAt = Date.now();
    // Set when the freeze watchdog SIGKILLs the child, so the exit is not
    // mistaken for an OOM kill.
    let killedByWatchdog = false;
    const crashLoop = new CrashLoopTracker();
    // PID 1 = we are the container's init: exiting makes Docker's restart
    // policy start a completely fresh process tree.
    const isContainerInit = process.pid === 1;

    const spawnChild = (): ChildProcess => {
      childStartedAt = Date.now();
      killedByWatchdog = false;
      // Restore the original caller NODE_OPTIONS verbatim for the supervised
      // child so the supervisor's 256 MB cap neither leaks into the child nor
      // strips an operator or container --max-old-space-size override.
      const childEnv = buildSupervisedChildEnv(
        process.env,
        inheritedNodeOptions,
      );

      const child = spawn(
        process.execPath,
        [...process.execArgv, ...process.argv.slice(1)],
        {
          // inherit: child stdout/stderr flow directly to terminal/log files
          stdio: "inherit",
          env: childEnv,
        },
      );

      logger.debug(
        `[Supervisor] Child started (PID ${String(child.pid)}, restart #${restartCount})`,
      );

      child.on("exit", (code, signal) => {
        ServerStartRepository.supervisedChild = null;

        if (supervisorShuttingDown || (code === 0 && signal === null)) {
          // Intentional shutdown (flag set) or clean exit (code 0, no signal = Ctrl+C or normal stop)
          process.exit(code ?? 0);
          return;
        }

        // Read last health snapshot - provides pre-crash memory even on SIGKILL.
        // Stored as a raw string to stay within LoggerMetadata bounds.
        let lastHealth: string | undefined;
        try {
          lastHealth = readFileSync(HEALTH_SNAPSHOT_FILE, "utf-8");
        } catch {
          // No snapshot yet (crashed before first write)
        }

        const likelyOom = signal === "SIGKILL" && !killedByWatchdog;

        // Track consecutive OOMs to detect a server that can't stay up due to
        // memory pressure. After OOM_CONSECUTIVE_THRESHOLD in a row, switch to
        // longer backoff and log a distinct critical alert.
        if (likelyOom) {
          consecutiveOoms++;
        } else {
          consecutiveOoms = 0;
        }

        const crashInfo = {
          timestamp: new Date().toISOString(),
          code,
          signal,
          restartCount,
          likelyOom,
          consecutiveOoms,
          lastHealth,
        };

        if (likelyOom && consecutiveOoms >= OOM_CONSECUTIVE_THRESHOLD) {
          logger.error(
            `[Supervisor] CRITICAL: ${consecutiveOoms} consecutive OOM kills - server cannot stay up. Waiting longer before restart.`,
            crashInfo,
          );
        } else {
          const crashMessage = killedByWatchdog
            ? "[Supervisor] Server killed by freeze watchdog - will restart"
            : likelyOom
              ? "[Supervisor] Server OOM-killed (SIGKILL) - will restart"
              : signal !== null
                ? `[Supervisor] Server killed by signal ${signal} - will restart`
                : `[Supervisor] Server crashed (exit code ${String(code)}) - will restart`;
          logger.error(crashMessage, crashInfo);
        }

        // Crash info already persisted via logger.error above (routes to VIBE_LOG_FILE)

        // The dead child's Next.js wrapper / next-server were re-parented to
        // us (container PID 1). SIGTERM now: next-server closes its listener
        // at once (port free) and drains; survivors get SIGKILL before the
        // respawn below.
        const orphans = signalChildProcesses(process.pid, "SIGTERM");
        if (orphans.length > 0) {
          logger.warn(
            "[Supervisor] Stopping processes orphaned by the crashed server",
            {
              pids: orphans.join(","),
            },
          );
        }

        if (crashLoop.recordCrash(Date.now()) && isContainerInit) {
          logger.error(
            "[Supervisor] Crash loop: exiting so the container restarts with a fresh process tree",
            { recentCrashes: crashLoop.recentCrashes, ...crashInfo },
          );
          void writeServerLogOfflineHint();
          // Give the error log row a moment to be written.
          setTimeout(() => {
            signalChildProcesses(process.pid, "SIGKILL");
            process.exit(1);
          }, 2000);
          return;
        }

        // OOM crashes use a longer backoff to let the OS reclaim memory.
        const delayTable =
          likelyOom && consecutiveOoms >= OOM_CONSECUTIVE_THRESHOLD
            ? SUPERVISOR_OOM_RESTART_DELAYS_MS
            : SUPERVISOR_RESTART_DELAYS_MS;
        const delay =
          delayTable[Math.min(restartCount, delayTable.length - 1)] ?? 30000;
        restartCount++;

        logger.warn(
          `[Supervisor] Restart #${restartCount} scheduled in ${Math.round(delay / 1000)}s`,
        );

        setTimeout(() => {
          if (supervisorShuttingDown) {
            return;
          }
          signalChildProcesses(process.pid, "SIGKILL");
          ServerStartRepository.supervisedChild = spawnChild();
        }, delay);
      });

      return child;
    };

    ServerStartRepository.supervisedChild = spawnChild();

    // Watchdog: detect frozen child (alive but event loop blocked, no health snapshot update).
    // The child writes .tmp/.vibe-health.json every 60s. If the file goes stale for
    // FREEZE_WATCHDOG_THRESHOLD_MS, we assume the child is frozen and force-kill it so the
    // supervisor can restart it. This catches hangs that don't trigger an exit event.
    const freezeWatchdog = setInterval(() => {
      if (supervisorShuttingDown || !ServerStartRepository.supervisedChild) {
        return;
      }
      try {
        const stat = statSync(HEALTH_SNAPSHOT_FILE);
        const ageMs = Date.now() - Math.max(stat.mtimeMs, childStartedAt);
        if (ageMs > FREEZE_WATCHDOG_THRESHOLD_MS) {
          let lastHealth: string | undefined;
          try {
            lastHealth = readFileSync(HEALTH_SNAPSHOT_FILE, "utf-8");
          } catch {
            // ignore
          }
          logger.error(
            `[Supervisor] Child appears frozen: health snapshot is ${Math.round(ageMs / 1000)}s stale (threshold: ${FREEZE_WATCHDOG_THRESHOLD_MS / 1000}s). Force-killing.`,
            {
              snapshotAgeMs: Math.round(ageMs),
              thresholdMs: FREEZE_WATCHDOG_THRESHOLD_MS,
              lastHealth,
              childPid: ServerStartRepository.supervisedChild?.pid,
            },
          );
          // Freeze info already logged via logger.error above (routes to VIBE_LOG_FILE)
          if (
            ServerStartRepository.supervisedChild &&
            !ServerStartRepository.supervisedChild.killed
          ) {
            killedByWatchdog = true;
            ServerStartRepository.supervisedChild.kill("SIGKILL");
          }
        }
      } catch {
        // Health snapshot doesn't exist yet (child still starting) - not a freeze
      }
    }, FREEZE_WATCHDOG_INTERVAL_MS);
    // Supervisor exits only via signal handlers (process.exit) - no need to unref.
    // The freezeWatchdog variable is intentionally unused after this point.
    void freezeWatchdog;

    // SIGINT arrives at the whole process group (child gets it too) - just set the flag.
    process.on("SIGINT", () => {
      supervisorShuttingDown = true;
      // Child handles its own graceful shutdown; supervisor exits when child exits.
    });

    // SIGTERM is sent to a specific PID - forward it to the child.
    process.on("SIGTERM", () => {
      supervisorShuttingDown = true;
      if (
        ServerStartRepository.supervisedChild &&
        !ServerStartRepository.supervisedChild.killed
      ) {
        ServerStartRepository.supervisedChild.kill("SIGTERM");
      }
    });

    // SIGUSR1 (vibe rebuild) - forward directly; child handles the hot-restart.
    process.on("SIGUSR1", () => {
      if (
        ServerStartRepository.supervisedChild &&
        !ServerStartRepository.supervisedChild.killed
      ) {
        ServerStartRepository.supervisedChild.kill("SIGUSR1");
      }
    });

    return new Promise<never>(() => {
      /* Supervisor runs forever - exits only via signal handlers above */
    });
  }

  /**
   * Write a memory snapshot to HEALTH_SNAPSHOT_FILE every 60 seconds and log
   * memory pressure warnings as heap approaches the --max-old-space-size limit.
   *
   * Thresholds (% of heapTotal):
   *   ≥ 90% → error  (imminent OOM - log loudly)
   *   ≥ 80% → warn
   *   ≥ 70% → info
   *
   * The supervisor reads the snapshot on crash to report pre-OOM memory even
   * when the child process was SIGKILL-ed and could not log itself.
   */
  private static startHealthSnapshot(logger: EndpointLogger): void {
    if (ServerStartRepository.healthSnapshotInterval !== null) {
      return;
    }

    // Track which pressure level we last logged to avoid repeating the same
    // message on every tick when the server is consistently under pressure.
    let lastPressureLevel = 0;
    let writingSnapshot = false;
    ServerStartRepository.runningTasksProbe ??=
      SnapshotTaskRegistry.describeWindow;

    const writeSnapshot = async (): Promise<void> => {
      if (writingSnapshot) {
        return;
      }
      writingSnapshot = true;
      const endPhase = SnapshotTaskRegistry.beginPhase("health-snapshot");
      try {
        const mem = process.memoryUsage();
        const heapUsedMb = Math.round(mem.heapUsed / 1024 / 1024);
        const rssMb = Math.round(mem.rss / 1024 / 1024);
        const heapTotalMb = Math.round(mem.heapTotal / 1024 / 1024);
        // Bun runs on JavaScriptCore, not V8 - heapTotal does not carry V8's
        // "current heap capacity" meaning there, and heapUsed can legitimately
        // exceed it (observed: heapUsed=101MB, heapTotal=60MB in production).
        // A heapUsed/heapTotal ratio is therefore not a reliable OOM predictor
        // on this runtime. What actually predicts an OOM-kill is RSS against
        // the container's real memory ceiling, so read /proc/meminfo (same
        // proven approach as the db-health-check task) instead.
        const procMem = readProcMeminfo();
        const systemUsedPct = procMem
          ? Math.round(
              ((procMem.totalKb - procMem.availableKb) / procMem.totalKb) * 100,
            )
          : null;

        await writeHealthSnapshot(
          HEALTH_SNAPSHOT_FILE,
          JSON.stringify({
            heapUsedMb,
            rssMb,
            heapTotalMb,
            systemUsedPct,
            timestamp: new Date().toISOString(),
            uptime: Math.floor(process.uptime()),
            nextRestartCount: ServerStartRepository.nextRestartCount,
            taskRunnerRestartCount:
              ServerStartRepository.taskRunnerRestartCount,
            taskRunnerRunning: ServerStartRepository.taskRunnerStarted,
          }),
        );

        // Memory pressure warnings - only log when crossing a new threshold.
        // Skip the first 30s: memory metrics are unreliable during startup.
        const uptime = Math.floor(process.uptime());
        if (uptime < 30 || systemUsedPct === null) {
          // Suppress pressure warnings during startup, or when /proc/meminfo
          // is unavailable (non-Linux) - no reliable signal to act on.
        } else if (systemUsedPct >= 90 && lastPressureLevel < 3) {
          lastPressureLevel = 3;
          // Dynamic values go in metadata, not the message text - the error
          // fingerprint hashes the message, so a static string groups every
          // occurrence into one actionable row instead of one per exact %/MB.
          logger.error("[Memory] CRITICAL - OOM imminent", {
            systemUsedPct,
            heapUsedMb,
            rssMb,
            uptime,
          });
        } else if (systemUsedPct >= 80 && lastPressureLevel < 2) {
          lastPressureLevel = 2;
          logger.warn("[Memory] High pressure", {
            systemUsedPct,
            heapUsedMb,
            rssMb,
            uptime,
          });
        } else if (systemUsedPct >= 70 && lastPressureLevel < 1) {
          lastPressureLevel = 1;
          logger.info("[Memory] Elevated", {
            systemUsedPct,
            heapUsedMb,
            rssMb,
            uptime,
          });
        } else if (systemUsedPct < 60) {
          // Reset so warnings fire again if pressure rises
          lastPressureLevel = 0;
        }
      } catch (error) {
        logger.warn("[Memory] Could not write watchdog health snapshot", {
          errorType: parseError(error).name,
        });
      } finally {
        writingSnapshot = false;
        endPhase();
      }
    };

    // Store handle only to guard against double-initialization.
    // No unref() needed: all shutdown paths call process.exit() explicitly.
    ServerStartRepository.healthSnapshotInterval = setInterval(() => {
      void writeSnapshot();
    }, 60_000);

    // Write immediately so there is data even if the process crashes before 60s
    void writeSnapshot();

    // Event loop lag monitoring: detect when the event loop is blocked.
    // Uses perf_hooks histogram which samples lag every 20ms.
    // Thresholds: ≥100ms warn, ≥500ms error, ≥2000ms critical.
    // Critical lag is what causes server "freezes" from the user's perspective.
    try {
      const histogram = monitorEventLoopDelay({
        resolution: EL_LAG_HISTOGRAM_RESOLUTION_MS,
      });
      histogram.enable();
      enablePgResultDiagnostics();
      // Sample the JS thread all the time, so each lag row below names the
      // code that blocked the loop (most prod stalls ran outside any cron
      // phase, where the phase-only profiler saw nothing).
      PhaseProfiler.startContinuous(logger);

      // The histogram says HOW long the loop was blocked, not WHEN or by what.
      // A 50ms ticker records the longest stall of each 5s window with its
      // wall-clock start, plus what was in flight right after it (running
      // tasks, recent proxied requests), so a lag row can be matched against
      // task executions, chat messages and access logs.
      const STALL_TICK_MS = 50;
      // The histogram and ticker sample on different schedules. Capture
      // nearby ticker delays so borderline warnings can include a profile.
      const stallCaptureMs = EL_LAG_WARN_MS - STALL_TICK_MS;
      interface SchedulerSample {
        counters: Awaited<ReturnType<typeof readThreadSchedulerSample>>;
        /** Host /proc/stat totals used to measure steal between scheduler reads. */
        host: Awaited<ReturnType<typeof readHostCpuSample>>;
        readStartedAt: number;
        readElapsedMs: number;
      }
      let lastSchedulerSample: SchedulerSample | undefined;
      let precedingSchedulerSample: SchedulerSample | undefined;
      let schedulerRead: Promise<SchedulerSample> | undefined;
      const sampleScheduler = (): Promise<SchedulerSample> => {
        if (schedulerRead) {
          return schedulerRead;
        }
        const readStartedAt = performance.now();
        schedulerRead = Promise.all([
          readThreadSchedulerSample(),
          readHostCpuSample(),
        ]).then(([counters, host]) => {
          const readElapsedMs = performance.now() - readStartedAt;
          precedingSchedulerSample = lastSchedulerSample;
          lastSchedulerSample = {
            counters,
            host,
            readStartedAt,
            readElapsedMs,
          };
          maxSchedulerSampleMs = Math.max(maxSchedulerSampleMs, readElapsedMs);
          schedulerRead = undefined;
          return lastSchedulerSample;
        });
        return schedulerRead;
      };
      let lastTickAt = performance.now();
      let maxTickerDelayMs = 0;
      let maxSchedulerSampleMs = 0;
      void sampleScheduler();
      let tickerSamples = 0;
      let worstStall: {
        ms: number;
        startedAt: number;
        endedAt: number;
        scheduler: Promise<{
          counters: ReturnType<typeof threadSchedulerDelta>;
          readCoverage: ReturnType<typeof schedulerReadWindow>["coverage"];
          sampleIntervalMs: number | undefined;
          outsideStallMs: number | undefined;
          beforeReadMs: number | undefined;
          afterReadMs: number;
          afterStartedAfterStall: boolean;
          stallHostCpuStealPct: number | undefined;
        }>;
        runningTasks: string[];
        taskTimings: string;
        taskOverlaps: { label: string; overlapMs: number }[];
        webProxyBound: boolean;
        recentRequests: string;
        inFlightRequestsAtRecovery: string;
        largeResponses: string | undefined;
        nativeBodyReads: string | undefined;
        pgResultDecodes: ReturnType<typeof summarizePgResultDecodes>;
      } | null = null;
      const stallTicker = setInterval(() => {
        const now = performance.now();
        const stallMs = now - lastTickAt - STALL_TICK_MS;
        lastTickAt = now;
        maxTickerDelayMs = Math.max(maxTickerDelayMs, stallMs);
        tickerSamples++;
        const nextSchedulerSample = sampleScheduler();
        if (stallMs >= stallCaptureMs && stallMs > (worstStall?.ms ?? 0)) {
          const before = schedulerReadBeforeStall(
            lastSchedulerSample,
            precedingSchedulerSample,
            now - stallMs,
          );
          const endedAt = Date.now();
          const startedAt = endedAt - stallMs;
          // Running now, or finished up to 1 s before the stall began: the
          // probe runs only after the stall, when its cause may be done.
          const probed = ServerStartRepository.runningTasksProbe?.(
            startedAt,
            endedAt,
          );
          worstStall = {
            ms: stallMs,
            startedAt,
            endedAt,
            scheduler: readSchedulerAfterStall(
              nextSchedulerSample,
              sampleScheduler,
              now,
            ).then((sample) => {
              const readWindow = schedulerReadWindow(
                before,
                sample,
                now - stallMs,
                now,
              );
              const bracketed = readWindow.coverage === "bracketed";
              return {
                counters: bracketed
                  ? threadSchedulerDelta(before?.counters, sample.counters)
                  : undefined,
                readCoverage: readWindow.coverage,
                sampleIntervalMs: before
                  ? Math.round(sample.readStartedAt - before.readStartedAt)
                  : undefined,
                outsideStallMs: readWindow.outsideStallMs,
                beforeReadMs: before
                  ? Math.round(before.readElapsedMs)
                  : undefined,
                afterReadMs: Math.round(sample.readElapsedMs),
                afterStartedAfterStall: sample.readStartedAt >= now,
                // The read interval can include time outside the stall. It
                // can still reveal bursts diluted by the five-second average.
                stallHostCpuStealPct: bracketed
                  ? hostCpuStealPercent(before?.host, sample.host)
                  : undefined,
              };
            }),
            runningTasks: probed?.labels ?? [],
            taskTimings: probed?.timings ?? "",
            taskOverlaps: probed?.overlaps ?? [],
            webProxyBound: ServerStartRepository.wsServerHandle !== null,
            recentRequests: summarizeRecentRequests(),
            inFlightRequestsAtRecovery: summarizeInFlightRequests(),
            largeResponses: summarizeLargeResponses(startedAt, endedAt),
            nativeBodyReads: summarizeNativeBodyReads(startedAt, endedAt),
            pgResultDecodes: summarizePgResultDecodes(startedAt, endedAt),
          };
          // Close the sampling window that covered the stall now, so its
          // stack is summarized before the lag row below is written.
          void PhaseProfiler.flush(startedAt, endedAt);
        }
      }, STALL_TICK_MS);
      void stallTicker;

      const reportsHostCpuSteal =
        resolveLogTarget() === "db" &&
        isErrorLogAlertEnabled(
          coreEnv.NODE_ENV,
          coreEnv.IS_PREVIEW_MODE,
          isDevCommand,
          coreEnv.NEXT_PUBLIC_APP_URL,
        );
      let lastLagLevel = 0;
      // CPU this process burned in the window. A stall with high own CPU is
      // in-process work (sync code, GC); a stall with ~0 own CPU means the
      // process was not scheduled (box CPU contention / swap, e.g. the Next.js
      // child or a docker build hogging the cores). Prod 2026-11-14/15 showed
      // stalls ~645 s after every boot with no task running, which only this
      // split can attribute.
      let lastCpu = process.cpuUsage();
      // Heap of the previous 5 s window: a large drop next to a stall with
      // high own CPU points at a major GC rather than application code.
      let lastHeapMb: number | undefined;
      // Kernel-side counters of the window. Prod stalls carry ~0.9 s of SYSTEM
      // CPU next to a ~40 MB heap jump: minor faults = fresh memory being
      // committed (heap growth / GC), major faults = pages read back from
      // disk, fs ops = sync file IO, involuntary switches = CPU contention.
      let lastRusage = process.resourceUsage();
      let lastCpuPressure = readCpuPressureSample();
      let lastCgroupCpu = readCgroupCpuSample();
      let lastHostCpu = readHostCpuSample(true);
      let lagWindowStartedAt = Date.now();
      let collectingLagWindow = false;
      const logLagWindow = async (): Promise<void> => {
        if (collectingLagWindow) {
          return;
        }
        collectingLagWindow = true;
        try {
          const windowStartedAt = lagWindowStartedAt;
          const windowEndedAt = Date.now();
          lagWindowStartedAt = windowEndedAt;
          // histogram.mean is in nanoseconds
          const meanMs = histogram.mean / 1e6;
          const maxMs = histogram.max / 1e6;
          histogram.reset();
          const cpuDelta = process.cpuUsage(lastCpu);
          lastCpu = process.cpuUsage();
          const rusage = process.resourceUsage();
          const rusageDelta = {
            minorFaults: rusage.minorPageFault - lastRusage.minorPageFault,
            majorFaults: rusage.majorPageFault - lastRusage.majorPageFault,
            fsReads: rusage.fsRead - lastRusage.fsRead,
            fsWrites: rusage.fsWrite - lastRusage.fsWrite,
            involuntarySwitches:
              rusage.involuntaryContextSwitches -
              lastRusage.involuntaryContextSwitches,
          };
          lastRusage = rusage;
          // Flush the ticker and activity counters at the same boundary as the
          // histogram. The async procfs reads below can finish in the next window.
          const stall = worstStall;
          worstStall = null;
          const tickerEvidence = {
            tickerSamples,
            maxTickerDelayMs: Math.round(maxTickerDelayMs),
            maxSchedulerSampleMs: Math.round(maxSchedulerSampleMs),
            schedulerReadMode: "async",
            tickerCaptureThresholdMs: stallCaptureMs,
            lagWindowStartedAt: new Date(windowStartedAt).toISOString(),
            lagWindowEndedAt: new Date(windowEndedAt).toISOString(),
          };
          tickerSamples = 0;
          maxTickerDelayMs = 0;
          maxSchedulerSampleMs = 0;
          const wsActivity = takeWsActivitySummary();
          const [
            cpuPressure,
            previousCpuPressure,
            cgroupCpu,
            previousCgroupCpu,
            hostCpu,
            previousHostCpu,
          ] = await Promise.all([
            readCpuPressureSample(),
            lastCpuPressure,
            readCgroupCpuSample(),
            lastCgroupCpu,
            readHostCpuSample(true),
            lastHostCpu,
          ]);
          const windowCpuPressure = cpuPressureWindow(
            previousCpuPressure,
            cpuPressure,
          );
          lastCpuPressure = Promise.resolve(cpuPressure);
          const windowCpuThrottle = cpuThrottleWindow(
            previousCgroupCpu?.quota,
            cgroupCpu?.quota,
          );
          const windowCgroupCpuMs = cgroupCpuUsageMs(
            previousCgroupCpu,
            cgroupCpu,
          );
          lastCgroupCpu = Promise.resolve(cgroupCpu);
          const windowHostCpuStealPct = hostCpuStealPercent(
            previousHostCpu,
            hostCpu,
          );
          const windowHostCpu = hostCpuWindow(previousHostCpu, hostCpu);
          lastHostCpu = Promise.resolve(hostCpu);

          const uptime2 = Math.floor(process.uptime());
          const mem = process.memoryUsage();
          const heapMb = Math.round(mem.heapUsed / 1024 / 1024);
          const prevHeapMb = lastHeapMb;
          lastHeapMb = heapMb;
          if (stall) {
            await PhaseProfiler.flush(stall.startedAt);
          }
          const scheduler = await stall?.scheduler;
          const stallProfile = stall
            ? describeStallProfile(stall.ms, stall.startedAt)
            : {
                profiledHotFrames:
                  "histogram delay had no matching timer sample in this window",
              };
          const pgResultDecodes = stall
            ? (summarizePgResultDecodes(
                stall.startedAt,
                stall.startedAt + stall.ms,
              ) ?? stall.pgResultDecodes)
            : maxMs >= EL_LAG_WARN_MS
              ? summarizePgResultDecodes(windowStartedAt, windowEndedAt)
              : undefined;
          const stallHostCpuStealPct = scheduler?.stallHostCpuStealPct;
          const hostCpuStealEvidence = describeHostCpuSteal(
            windowHostCpuStealPct,
            stallHostCpuStealPct,
          );
          const schedulerEvidence = stall
            ? describeSchedulerEvidence(
                scheduler?.counters,
                stall.ms,
                scheduler?.outsideStallMs,
              )
            : "no-timer-sample";
          const hostCpuStealLag = isHostCpuStealLag(
            hostCpuStealEvidence,
            schedulerEvidence,
          );
          const lagSuffix = hostCpuStealLag ? " while the host stole CPU" : "";
          // Keep the 500 ms service-impact threshold when the ticker measures
          // a longer stall than the histogram. Shorter external observations
          // are counted separately from application warnings.
          const observedLagMs = hostCpuStealLag
            ? Math.max(maxMs, stall?.ms ?? 0)
            : maxMs;
          if (
            reportsHostCpuSteal &&
            hostCpuStealLag &&
            observedLagMs >= EL_LAG_WARN_MS
          ) {
            void recordOperationalOutcome(
              OperationalOutcome.HOST_CPU_STEAL,
              1,
              stall?.endedAt ?? windowEndedAt,
            );
            if (observedLagMs < EL_LAG_ERROR_MS) {
              return;
            }
          }
          // Shared context for every lag level: when, how big the heap was
          // (a full GC on a large heap is one candidate), what ran.
          const lagContext = {
            ...tickerEvidence,
            windowCpuPressure,
            windowCpuThrottle,
            // Compare total container CPU with the process's own counters.
            // This is window context, not a measurement of the stall itself.
            windowCgroupCpuMs,
            windowHostCpuStealPct,
            windowHostCpu,
            stallHostCpuStealPct,
            // The watchdog's own profiler close, when it fell inside the stall
            profilerCloses: stall
              ? PhaseProfiler.closesDuring(stall.startedAt, stall.endedAt)
              : undefined,
            hostCpuStealEvidence,
            heapMb,
            prevHeapMb,
            rssMb: Math.round(mem.rss / 1024 / 1024),
            uptime: uptime2,
            startupPhaseOverlaps: hostCpuStealLag
              ? undefined
              : startupPhasesDuring(
                  stall?.startedAt ?? windowStartedAt,
                  stall?.endedAt ?? windowEndedAt,
                ),
            taskRunnerRunning: ServerStartRepository.taskRunnerStarted,
            nextRestartCount: ServerStartRepository.nextRestartCount,
            stallMs: stall ? Math.round(stall.ms) : undefined,
            // Main-thread CPU and runnable wait between the delayed ticker's
            // callbacks. Process CPU below covers all threads over five seconds.
            ...scheduler?.counters,
            schedulerSampleIntervalMs: scheduler?.sampleIntervalMs,
            schedulerBeforeReadMs: scheduler?.beforeReadMs,
            schedulerAfterReadMs: scheduler?.afterReadMs,
            schedulerAfterStartedAfterStall: scheduler?.afterStartedAfterStall,
            schedulerReadCoverage: scheduler?.readCoverage,
            schedulerStallBounds:
              stall && scheduler?.outsideStallMs !== undefined
                ? schedulerStallBounds(
                    scheduler.counters,
                    stall.ms,
                    scheduler.outsideStallMs,
                  )
                : undefined,
            schedulerEvidence,
            stallStartedAt: stall
              ? new Date(stall.startedAt).toISOString()
              : undefined,
            stallEndedAt: stall
              ? new Date(stall.endedAt).toISOString()
              : undefined,
            stallTaskOverlaps: stall?.taskOverlaps,
            stallWebProxyBound: stall?.webProxyBound,
            runningTasks: stall?.runningTasks.join(", ") || undefined,
            // Per run: start/end wall clock, to place it against stallStartedAt
            taskTimings: stall?.taskTimings || undefined,
            recentRequests: stall?.recentRequests,
            // Multi-MB proxied bodies near the stall (route + bytes, no URL)
            largeResponses: stall?.largeResponses,
            nativeBodyReads: stall?.nativeBodyReads,
            largePgDispatches: stall
              ? largePgDispatchesDuring(stall.startedAt, stall.endedAt)
              : undefined,
            pgResultDecodes,
            pgResultDecodeWindow: pgResultDecodes
              ? stall
                ? "stall"
                : "histogram-window"
              : undefined,
            // Prod hub serves only WS (Next.js has its own port), so this is
            // the in-process traffic a no-task stall can come from
            wsActivity,
            cpuUserMs: Math.round(cpuDelta.user / 1000),
            cpuSystemMs: Math.round(cpuDelta.system / 1000),
            loadAvg1m: Math.round(loadavg()[0] * 100) / 100,
            ...rusageDelta,
            // Sampled stack of the stall (PhaseProfiler samples continuously
            // here); a profiled cron phase also logs its own row.
            ...stallProfile,
          };
          const lagMeasurements = {
            maxMs: Math.round(maxMs),
            meanMs: Math.round(meanMs),
            ...lagContext,
          };
          // Host capacity incidents group by severity. Keep the latest
          // measurements with the row for comparison with the host logs.
          const lagLogMetadata = hostCpuStealLag
            ? {
                windowHostCpuStealPct,
                stallHostCpuStealPct,
                hostCpuStealEvidence,
                hostLagMeasurements: lagMeasurements,
              }
            : {
                ...lagMeasurements,
                inFlightRequestsAtRecovery: stall?.inFlightRequestsAtRecovery,
              };
          // Dynamic values go in metadata, not the message text - see the
          // [Memory] logging above for why (fingerprint groups on message).
          if (observedLagMs >= EL_LAG_CRITICAL_MS && lastLagLevel < 3) {
            lastLagLevel = 3;
            logger.error(
              `[EventLoop] CRITICAL lag - server may appear frozen${lagSuffix}`,
              lagLogMetadata,
            );
          } else if (observedLagMs >= EL_LAG_ERROR_MS && lastLagLevel < 2) {
            lastLagLevel = 2;
            logger.error(
              `[EventLoop] High lag - requests may be timing out${lagSuffix}`,
              lagLogMetadata,
            );
          } else if (observedLagMs >= EL_LAG_WARN_MS && lastLagLevel < 1) {
            lastLagLevel = 1;
            logger.warn(`[EventLoop] Elevated lag${lagSuffix}`, lagLogMetadata);
          } else if (maxMs < EL_LAG_WARN_MS / 2) {
            lastLagLevel = 0;
          }
        } catch {
          // ignore
        } finally {
          collectingLagWindow = false;
        }
      };
      const lagInterval = setInterval(() => {
        void logLagWindow();
      }, 5_000);
      // Child exits only via process.exit() in signal handlers - no need to unref.
      void lagInterval;
    } catch {
      // perf_hooks.monitorEventLoopDelay may not be available in all runtimes
      logger.debug(
        "[EventLoop] monitorEventLoopDelay not available in this runtime",
      );
    }
  }

  private static logStartupInfo(
    port: number,
    data: ServerStartRequestOutput,
    runDb: boolean,
    runTasks: boolean,
    runSeed: boolean,
    runNext: boolean,
  ): void {
    const currentEnv = coreEnv.NODE_ENV;
    const mode = data.mode ?? "all";
    ServerStartRepository.log(
      `${formatLogPrefix()}${formatStartup("Starting Production Server", "🚀")}`,
    );
    ServerStartRepository.log("");
    ServerStartRepository.log(
      `  ${formatConfig("Port", port)}  ${formatHint("(--port=N)")}`,
    );
    ServerStartRepository.log(`  ${formatConfig("Env", currentEnv)}`);
    ServerStartRepository.log(
      `  ${formatConfig("Mode", mode)}  ${formatHint("(--mode=all|web|tasks)")}`,
    );
    ServerStartRepository.log(
      `  ${formatConfig("Framework", data.framework === ServerFramework.TANSTACK ? "TanStack/Vite" : "Next.js")}  ${formatHint("(--framework=next|tanstack)")}`,
    );
    ServerStartRepository.log("");
    if (runDb) {
      ServerStartRepository.log(
        `  ${formatConfig("Database", "ENABLED")}  ${formatHint(`(${ServerStartRepository.maskDatabaseUrl(databaseEnv.DATABASE_URL)})`)}`,
      );
      ServerStartRepository.log(`    ${formatConfig("Migrations", "YES")}`);
      ServerStartRepository.log(
        `    ${formatConfig("Seeding", runSeed ? "YES" : "NO")}`,
      );
    } else {
      ServerStartRepository.log(
        `  ${formatConfig("Database", "DISABLED")}  ${formatHint(`(--mode=${mode})`)}`,
      );
    }
    ServerStartRepository.log(
      `  ${formatConfig("Task Runner", runTasks ? "ENABLED" : "DISABLED")}`,
    );
    ServerStartRepository.log(
      `  ${formatConfig("Next.js", runNext ? "ENABLED" : "DISABLED")}`,
    );
    ServerStartRepository.log("");
  }

  private static async setupDatabase(
    locale: CountryLanguage,
    logger: EndpointLogger,
    runSeed: boolean,
  ): Promise<void> {
    try {
      const { t: dbUtilsT } = dbUtilsScopedTranslation.scopedT(locale);
      const { DbUtilsRepository } =
        await import("../../../database/utils/repository");
      const isPglite = usesPglite();
      const dockerCheckResult = isPglite
        ? undefined
        : await DbUtilsRepository.isDockerAvailable(dbUtilsT, logger);

      if (isPglite) {
        logger.vibe(formatDatabase("PGlite mode — skipping Docker", "🐘"));
      } else if (!dockerCheckResult?.success || !dockerCheckResult.data) {
        logger.vibe(
          formatWarning("Docker unavailable (continuing without managed DB)"),
        );
      } else {
        const dbStart = Date.now();
        const { DockerOperationsRepository } =
          await import("../../../database/utils/docker-operations/repository");
        const { t: dockerOpsT } =
          dockerOperationsScopedTranslation.scopedT(locale);
        const { basename } = await import("node:path");
        const projectSlug = basename(coreEnv.PROJECT_ROOT ?? process.cwd());
        const dbStartResult = await DockerOperationsRepository.dockerComposeUp(
          logger,
          dockerOpsT,
          "docker-compose.preview.yml",
          60000,
          `${projectSlug}-hermes`,
        );

        if (dbStartResult.success) {
          logger.info(
            formatDatabase(
              `Started PostgreSQL using: 'docker-compose.preview.yml' (port ${databaseEnv.PREVIEW_DB_PORT}) in ${formatDuration(Date.now() - dbStart)}`,
              "🐘",
            ),
          );
        } else {
          logger.vibe(formatWarning("PostgreSQL start failed, continuing"));
          logger.warn("Failed to start preview postgres", {
            error: dbStartResult.message,
          });
        }

        await ServerStartRepository.waitForDatabaseConnection(logger);
      }

      // Run migrations
      const { DatabaseMigrationRepository } =
        await import("../../../database/migrate/repository");
      const migrateResult = await DatabaseMigrationRepository.migrate(logger);
      if (!migrateResult.success) {
        logger.vibe(
          formatError(
            `Migration failed: ${migrateResult.message ?? "unknown error"}`,
          ),
        );
        logger.error("Migration failed during start", {
          error: migrateResult.message,
        });
      }

      // Deploy db-functions (idempotent - runs after every migration)
      const { deployDbFunctions } =
        await import("../../../database/db-functions/deploy");
      await deployDbFunctions(logger);

      // Seed database if enabled
      if (runSeed) {
        const { SeedRepository } =
          await import("../../../database/seed/repository");
        await SeedRepository.seed("prod", logger);
      } else {
        logger.vibe(formatSkip("Database seeding skipped"));
      }

      logger.info(formatDatabase("Database ready", "🗄️ "));

      // Auto-open all active reverse-ws connectors so cross-instance sync works
      // after server restart without requiring the user to reconnect manually.
      void trackStartupPhase("reverse-ws-connectors", () =>
        ServerStartRepository.openReverseWsConnectors(logger),
      );
    } catch (error) {
      const parsedError = parseError(error);
      logger.vibe(formatError("Database setup failed (continuing anyway)"));
      logger.error("Database setup error details", parsedError);
    }
  }

  private static async openReverseWsConnectors(
    logger: EndpointLogger,
  ): Promise<void> {
    try {
      const { RemoteConnectionRepository } =
        await import("../../../remote-connection/repository");
      const { openConnection } =
        await import("../../../realtime/server/connector");
      const connections =
        await RemoteConnectionRepository.getAllActiveConnectionsForSync();
      let opened = 0;
      for (const conn of connections) {
        // openConnection runs the ONE HTTP pull-on-connect for EVERY transport
        // and opens a persistent socket only for a reverse-ws leg — so every
        // active connection re-syncs on boot, direct-http included, and only
        // reverse-ws legs get a socket.
        openConnection({
          id: conn.id,
          instanceId: conn.instanceId,
          remoteUrl: conn.remoteUrl,
          token: conn.token,
          leadId: conn.leadId,
          userId: conn.userId,
          remoteUserId: conn.remoteUserId,
          capabilitiesVersion: conn.capabilitiesVersion,
          sentCapabilitiesVersion: conn.sentCapabilitiesVersion,
          syncScope: conn.syncScope,
          syncCursors: conn.syncCursors,
          pushCursors: null,
          transportMode: conn.transportMode,
          remoteTransportMode: conn.remoteTransportMode,
        });
        opened++;
      }
      if (opened > 0) {
        logger.info(
          `[Connector] Re-synced ${String(opened)} connection(s) on startup`,
        );
      }
    } catch (err) {
      logger.warn("[Connector] Failed to auto-open reverse-ws connectors", {
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }

  private static warmEmailRendererOnce(logger: EndpointLogger): Promise<void> {
    ServerStartRepository.emailRendererWarmup ??= Promise.resolve()
      .then(async () => {
        if (ServerStartRepository.nextServerShuttingDown) {
          return undefined;
        }
        const { RunningTaskRegistry } =
          await import("../../../tasks/watchdog/registry");
        ServerStartRepository.runningTasksProbe ??= (
          startedAt,
          endedAt,
        ): ReturnType<typeof RunningTaskRegistry.describeWindow> =>
          RunningTaskRegistry.describeWindow(startedAt, endedAt);
        return warmEmailRenderer(
          coreEnv.NODE_ENV === Environment.PRODUCTION
            ? Environment.PRODUCTION
            : Environment.DEVELOPMENT,
          (label) => RunningTaskRegistry.beginPhase(label),
        );
      })
      .catch((error) => {
        logger.warn("Email renderer warmup failed", {
          error: parseError(error).message,
        });
      });
    return ServerStartRepository.emailRendererWarmup;
  }

  private static async startTaskRunnerIfEnabled(
    user: JwtPayloadType,
    locale: CountryLanguage,
    logger: EndpointLogger,
    skipTanstack: boolean,
    skipDataflowSeed = false,
  ): Promise<void> {
    try {
      logger.debug(formatTask("Starting task runner"));
      const { UnifiedTaskRunnerRepository } = await trackStartupPhase(
        "task-runner-import",
        () => import("../../../tasks/unified-runner/repository"),
      );

      UnifiedTaskRunnerRepository.environment = "production";
      const { RunningTaskRegistry } =
        await import("../../../tasks/watchdog/registry");
      // What this process was executing at a stall. The pulse runner itself is
      // a permanent task-runner (always "running"), so it names nothing; the
      // cron tasks it dispatches and async tool runs live in the registry.
      ServerStartRepository.runningTasksProbe = (
        startedAt,
        endedAt,
      ): ReturnType<typeof RunningTaskRegistry.describeWindow> =>
        RunningTaskRegistry.describeWindow(
          startedAt,
          endedAt,
          UnifiedTaskRunnerRepository.getRunningTasks("cron"),
        );

      // Closure so the restart loop can call itself recursively with backoff.
      const runRunner = (): void => {
        void UnifiedTaskRunnerRepository.manageRunner(
          { action: "start", taskFilter: "cron", dryRun: false },
          user,
          locale,
          logger,
          skipTanstack,
          skipDataflowSeed,
        ).catch((catchError) => {
          if (ServerStartRepository.nextServerShuttingDown) {
            return; // Intentional shutdown - do not restart
          }

          ServerStartRepository.taskRunnerStarted = false;

          const delay =
            TASK_RESTART_DELAYS_MS[
              Math.min(
                ServerStartRepository.taskRunnerRestartCount,
                TASK_RESTART_DELAYS_MS.length - 1,
              )
            ] ?? 60000;
          ServerStartRepository.taskRunnerRestartCount++;

          logger.error(
            `[TaskRunner] Exited unexpectedly - restart #${ServerStartRepository.taskRunnerRestartCount} in ${Math.round(delay / 1000)}s`,
            { error: parseError(catchError).message },
          );

          setTimeout(() => {
            if (ServerStartRepository.nextServerShuttingDown) {
              return;
            }
            logger.info(
              `[TaskRunner] Restarting (attempt #${ServerStartRepository.taskRunnerRestartCount})...`,
            );
            runRunner();
          }, delay);
        });
      };

      runRunner();

      // Poll until running or timeout
      const pollStart = Date.now();
      const POLL_TIMEOUT_MS = 10_000;
      const POLL_INTERVAL_MS = 200;
      while (
        !UnifiedTaskRunnerRepository.isRunning &&
        Date.now() - pollStart < POLL_TIMEOUT_MS
      ) {
        await new Promise<void>((resolve) => {
          setTimeout(resolve, POLL_INTERVAL_MS);
        });
      }

      const status = UnifiedTaskRunnerRepository.getStatus();
      if (status.running) {
        ServerStartRepository.taskRunnerStarted = true;
        logger.debug(formatTask("Task runner started"));
      } else {
        logger.vibe(
          formatWarning("Task runner startup failed (continuing anyway)"),
        );
        logger.error("Task runner did not reach running state", {});
      }
    } catch (error) {
      const parsedError = parseError(error);
      logger.vibe(
        formatWarning("Task runner startup failed (continuing anyway)"),
      );
      logger.error("Task runner startup error details", parsedError);
    }
  }

  static async startServer(
    data: ServerStartRequestOutput,
    user: JwtPayloadType,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<ResponseType<ServerStartResponseOutput>> {
    // Enter supervisor mode unless we are already the supervised child.
    // The supervisor is a thin wrapper that restarts this process on any crash,
    // including OOM kills (SIGKILL) where the process itself cannot log anything.
    if (!process.env["VIBE_SUPERVISED"]) {
      return ServerStartRepository.runSupervisor(logger);
    }

    const { t } = serverStartScopedTranslation.scopedT(locale);

    // Derive port: explicit --port > NEXT_PUBLIC_APP_URL port > default 3000
    const basePort =
      data.port ??
      ServerStartRepository.portFromUrl(coreEnv.NEXT_PUBLIC_APP_URL) ??
      3000;

    // Inject vibeMode into process.env so child processes and runtime-env-patch inherit it.
    if (data.vibeMode) {
      Object.assign(process.env, { NEXT_PUBLIC_VIBE_MODE: data.vibeMode });
    }

    // Mode-based process splitting: "all" (default), "web", "tasks"
    const mode = data.mode ?? "all";
    const runDb = data.dbSetup && (mode === "all" || mode === "tasks");
    const runTasks = data.taskRunner && (mode === "all" || mode === "tasks");
    const runSeed = data.seed && (mode === "all" || mode === "tasks");
    const runNext = data.nextServer && (mode === "all" || mode === "web");

    // Attribute Postgres connections from this parent process (pre-tasks +
    // task runner) distinctly from the spawned Next.js/TanStack web server.
    if (!process.env[PG_APP_NAME_ENV]) {
      process.env[PG_APP_NAME_ENV] = runTasks ? "vibe-tasks" : "vibe-start";
    }

    // Write offline hint on behalf of the previous instance BEFORE truncating —
    // prevents the old process's own shutdown handler from appending the hint
    // after the new session has already cleared the log.
    writeServerLogOfflineHint();
    // Truncate log files at session start (VIBE_LOG_PATH controls whether file logging is active)
    truncateServerLog();
    truncateClientLogs();

    // Kill any previous vibe start instance first so its port is freed before we probe.
    // Pass basePort so same-cwd orphans on the internal port are killed even without a pid file.
    killPreviousInstance(VIBE_START_PID_FILE, logger, basePort);

    // Resolve the actual port after the previous instance is gone.
    // If basePort is still occupied (another repo clone, manual process), bump to the
    // next free pair. LOCAL_BASE_PORT (dev server default) is skipped when bumping.
    const port = findAvailablePort(
      basePort,
      VIBE_START_PID_FILE,
      LOCAL_BASE_PORT,
    );

    // Patch NEXT_PUBLIC_APP_URL to reflect the actual port so child processes see the right URL.
    ServerStartRepository.patchPublicUrlPort(port);

    // Print config summary immediately, before any async work
    ServerStartRepository.logStartupInfo(
      port,
      data,
      runDb,
      runTasks,
      runSeed,
      runNext,
    );

    // Write our PID file with the resolved port.
    writePidFile(VIBE_START_PID_FILE, logger, [], port);
    // Any exit (also a drained event loop, which runs no signal handler) drops
    // our pid file, so a restarted container never reads a pid of ours that
    // the new PID namespace has reused. Owner-checked, so a newer server's
    // file is left alone.
    process.on("exit", () => {
      cleanupPidFile(VIBE_START_PID_FILE);
    });

    // Register early SIGINT/SIGTERM so Ctrl+C during setup exits immediately.
    // Use stable named functions so process.off() can remove them precisely.
    process.on("SIGINT", ServerStartRepository.earlyExitOnInt);
    process.on("SIGTERM", ServerStartRepository.earlyExitOnTerm);

    // Setup database if enabled
    if (runDb) {
      await ServerStartRepository.setupDatabase(locale, logger, runSeed);
    } else {
      logger.vibe(formatSkip("Database setup skipped"));
    }

    if (!runTasks) {
      logger.vibe(formatSkip("Task runner skipped"));
    }

    // In combined mode (`runNext && runTasks`), defer the task runner until
    // AFTER the web listener is ready and serving initial requests so cold
    // pulse/cron imports never contend with runtime-env patching, Next.js
    // spawn, or initial post-deploy traffic. In tasks-only mode (`!runNext`),
    // start immediately.
    const skipDataflowSeed = runDb && runSeed;
    const startTasksAndWarmup = (delayMs: number): void => {
      if (!runTasks || ServerStartRepository.taskRunnerStartupScheduled) {
        return;
      }
      ServerStartRepository.taskRunnerStartupScheduled = true;
      const launch = async (): Promise<void> => {
        if (delayMs > 0) {
          await waitForTimer(delayMs, undefined, { ref: false });
        }
        if (ServerStartRepository.nextServerShuttingDown) {
          return;
        }
        await trackStartupPhase("task-runner-start", () =>
          ServerStartRepository.startTaskRunnerIfEnabled(
            user,
            locale,
            logger,
            data.framework !== ServerFramework.TANSTACK,
            skipDataflowSeed,
          ),
        );
        if (
          ServerStartRepository.taskRunnerStarted &&
          !ServerStartRepository.nextServerShuttingDown &&
          !ServerStartRepository.emailRendererWarmup
        ) {
          void waitForTimer(1000, undefined, { ref: false }).then(() =>
            trackStartupPhase("deferred-email-renderer-warmup", () =>
              ServerStartRepository.warmEmailRendererOnce(logger),
            ),
          );
        }
      };
      void launch().catch((error) => {
        logger.error("Deferred task runner startup failed", {
          error: parseError(error).message,
        });
      });
    };

    const onServerReady = (): void => {
      startTasksAndWarmup(runNext ? TASK_RUNNER_STARTUP_DELAY_MS : 0);
    };

    // The web server may never become ready (missing build, crash loop, slow
    // start). The pulse, watchdog and alert runners must still run then, since
    // they are what detects and reports exactly that.
    if (runTasks && runNext) {
      void waitForTimer(TASK_RUNNER_FALLBACK_START_MS, undefined, {
        ref: false,
      }).then(() => {
        startTasksAndWarmup(0);
        return undefined;
      });
    }

    // Start Next.js / TanStack and wait forever
    if (!runNext) {
      logger.vibe(formatSkip("Next.js server skipped"));
      ServerStartRepository.startHealthSnapshot(logger);
      onServerReady();
      // Replace early exit handler with graceful shutdown
      process.off("SIGINT", ServerStartRepository.earlyExitOnInt);
      process.off("SIGTERM", ServerStartRepository.earlyExitOnTerm);
      const handleShutdown = (): void => {
        ServerStartRepository.stopAllProcesses();
        process.exit(0);
      };
      process.on("SIGINT", handleShutdown);
      process.on("SIGTERM", handleShutdown);
      return await new Promise<never>(() => {
        /* runs forever - only signal handlers exit */
      });
    }

    // Patch Docker-build runtime-env placeholders with real values BEFORE
    // Next.js starts serving and BEFORE the task runner boots (no contention).
    // TanStack inlines NEXT_PUBLIC_APP_URL via Vite's `define` at build time
    // instead - no sentinel involved there.
    if (data.framework !== ServerFramework.TANSTACK) {
      await trackStartupPhase("runtime-env-patch", () =>
        patchRuntimeEnvPlaceholders(logger),
      );
    }

    if (data.framework === ServerFramework.TANSTACK) {
      try {
        ServerStartRepository.startHealthSnapshot(logger);
        const tanstackResult = await ServerStartRepository.startTanstackServer(
          port,
          logger,
          t,
        );
        if (tanstackResult.success) {
          onServerReady();
        } else {
          logger.vibe(
            formatError(
              `TanStack start failed: ${tanstackResult.message ?? "unknown error"}`,
            ),
          );
        }
      } catch (error) {
        const parsedError = parseError(error);
        logger.vibe(
          formatError(`TanStack startup failed: ${parsedError.message}`),
        );
        logger.error("TanStack server startup failed", parsedError);
      }
    } else {
      try {
        const nextServerResult = await ServerStartRepository.startNextServer(
          port,
          logger,
          t,
          data.profile,
          onServerReady,
          runTasks,
        );
        if (!nextServerResult.success) {
          logger.vibe(
            formatError(
              `Next.js start failed: ${nextServerResult.message ?? "unknown error"}`,
            ),
          );
        }
      } catch (error) {
        const parsedError = parseError(error);
        logger.vibe(
          formatError(`Next.js startup failed: ${parsedError.message}`),
        );
        logger.error("Next.js server startup failed", parsedError);
      }
    }

    // Replace early exit handler with full graceful shutdown
    process.off("SIGINT", ServerStartRepository.earlyExitOnInt);
    process.off("SIGTERM", ServerStartRepository.earlyExitOnTerm);

    const handleShutdownOnInt = (): void => {
      void ServerStartRepository.gracefulShutdown(logger).then(() => {
        writeServerLogOfflineHint();
        process.exit(0);
      });
    };
    const handleShutdownOnTerm = (): void => {
      // On SIGTERM the new vibe start process already wrote the offline hint.
      void ServerStartRepository.gracefulShutdown(logger).then(() => {
        process.exit(0);
      });
    };

    process.on("SIGINT", handleShutdownOnInt);
    process.on("SIGTERM", handleShutdownOnTerm);

    // SIGUSR1: hot-restart Next.js (triggered by `vibe rebuild`)
    process.on("SIGUSR1", () => {
      logger.info("🔄 Received SIGUSR1 - restarting server...");

      // Suppress auto-restart while we intentionally kill the old process.
      // nextServerRestarting stays true until the new process is spawned so the
      // exit handler (which fires asynchronously after the kill) doesn't queue
      // a second restart that would race with ours and hit EADDRINUSE.
      ServerStartRepository.nextServerRestarting = true;

      if (ServerStartRepository.wsServerHandle) {
        ServerStartRepository.wsServerHandle.stop();
        ServerStartRepository.wsServerHandle = null;
      }
      if (
        ServerStartRepository.nextServerProcess &&
        !ServerStartRepository.nextServerProcess.killed
      ) {
        ServerStartRepository.nextServerProcess.kill("SIGTERM");
        ServerStartRepository.nextServerProcess = null;
      }

      ServerStartRepository.nextRestartCount = 0;

      ServerStartRepository.startNextServer(
        port,
        logger,
        t,
        data.profile,
        onServerReady,
      )
        .then((result) => {
          // New process is up - allow auto-restart to work again if it crashes
          ServerStartRepository.nextServerRestarting = false;
          if (result.success) {
            logger.info("Server restarted via SIGUSR1");
          } else {
            ServerStartRepository.nextServerRestarting = false;
            logger.error("Server restart failed", { message: result.message });
          }
          return result;
        })
        .catch((error) => {
          ServerStartRepository.nextServerRestarting = false;
          logger.error("Server restart error after SIGUSR1", {
            error: parseError(error).message,
          });
        });
    });

    // Catch unhandled errors so crashes are never silent
    process.on("uncaughtException", (err) => {
      const mem = process.memoryUsage();
      logger.error("[Start] Uncaught exception - shutting down", {
        error: err.message,
        stack: err.stack,
        uptime: Math.floor(process.uptime()),
        heapUsedMb: Math.round(mem.heapUsed / 1024 / 1024),
        rssMb: Math.round(mem.rss / 1024 / 1024),
      });
      // Stop Next.js (SIGTERM: it closes its listener at once and drains)
      // instead of orphaning it with the port; the supervisor restarts us.
      ServerStartRepository.nextServerShuttingDown = true;
      ServerStartRepository.stopAllProcesses();
      process.exit(1);
    });
    process.on("unhandledRejection", (reason) => {
      const mem = process.memoryUsage();
      const message = reason instanceof Error ? reason.message : String(reason);
      const stack = reason instanceof Error ? reason.stack : undefined;
      logger.error("[Start] Unhandled promise rejection", {
        error: message,
        stack,
        uptime: Math.floor(process.uptime()),
        heapUsedMb: Math.round(mem.heapUsed / 1024 / 1024),
        rssMb: Math.round(mem.rss / 1024 / 1024),
      });
    });

    // Profiling keypress: 'p' → stop server and open CPU profile
    if (data.profile && process.stdin.isTTY) {
      process.stdin.setRawMode(true);
      process.stdin.resume();
      process.stdin.setEncoding("utf8");
      process.stdin.on("data", (key: string) => {
        if (key === "\u0003") {
          handleShutdownOnInt();
          return;
        }
        if (key === "p" || key === "P") {
          process.stdout.write(
            // eslint-disable-next-line i18next/no-literal-string
            "\n⏹  Stopping server to collect CPU profile…\n",
          );
          ServerStartRepository.stopAllProcesses();

          setTimeout((): void => {
            void (async (): Promise<void> => {
              const { default: open } = await import("open");
              const { resolve } = await import("node:path");

              const cpuProfiles = readdirSync(process.cwd()).filter(
                (f: string) => f.endsWith(".cpuprofile"),
              );
              if (cpuProfiles.length > 0) {
                const latest = cpuProfiles.toSorted().at(-1)!;
                // eslint-disable-next-line i18next/no-literal-string
                process.stdout.write(`🔥 Opening CPU profile: ${latest}\n`);
                await open(resolve(latest));
              } else {
                process.stdout.write(
                  // eslint-disable-next-line i18next/no-literal-string
                  "⚠️  No .cpuprofile found - try running with --profile again\n",
                );
              }

              // eslint-disable-next-line i18next/no-literal-string
              process.stdout.write("\n✅ Done. Goodbye!\n");
              process.exit(0);
            })();
          }, 1500);
        }
      });
    }

    // Keep the process alive indefinitely - only signal handlers exit
    return await new Promise<never>(() => {
      /* runs forever - only signal handlers exit */
    });
  }

  /**
   * Wait for database connection to be ready
   */
  private static async waitForDatabaseConnection(
    logger: EndpointLogger,
  ): Promise<void> {
    const maxAttempts = 60;
    const delayMs = 500;

    logger.debug("Waiting for database to be ready...");

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, delayMs);
      });

      try {
        const { Pool } = await import("pg");
        const pool = new Pool({
          connectionString: databaseEnv.DATABASE_URL,
          application_name: "vibe-start-probe",
          connectionTimeoutMillis: 5000,
        });

        try {
          await pool.query("SELECT 1");
          await pool.end();
          logger.debug(
            `Database connection ready after ${attempt} attempts (${(attempt * delayMs) / 1000}s)`,
          );
          return;
        } catch {
          // oxlint-disable-next-line no-empty-function
          await pool.end().catch(() => {});
          if (attempt % 10 === 0) {
            logger.debug(
              `Still waiting for database... (${attempt}/${maxAttempts})`,
            );
          }
        }
      } catch {
        if (attempt === maxAttempts) {
          logger.warn("Database connection timeout - continuing anyway");
          return;
        }
      }
    }
  }

  /**
   * Start TanStack Start production server (.dist-tanstack/server/index.mjs).
   * Spawns the Nitro server output produced by `vibe build --tanstack`.
   * NEXT_PUBLIC_APP_URL is inlined at build time via Vite's `define` config,
   * so no runtime patching is needed here.
   */
  private static async startTanstackServer(
    port: number,
    logger: EndpointLogger,
    t: ServerStartT,
  ): Promise<ResponseType<void>> {
    ServerStartRepository.killProcessOnPort(port, logger);

    const { existsSync: fsExistsSync } = await import("node:fs");
    // Use join to prevent Turbopack from statically analyzing this as a module import
    const distDir = [".dist-tanstack"].join("");
    const outputFile = [distDir, "server", "index.mjs"].join("/");
    if (!fsExistsSync(outputFile)) {
      return fail({
        message: t("post.errors.tanstackBuildNotFound"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }

    const tanstackProcess = spawn(
      "bun",
      [
        "--preload",
        "./src/vibe/agent/ai-stream/providers/shared/debug-file-logger.ts",
        outputFile,
      ],
      {
        stdio: "pipe",
        env: {
          ...process.env,
          PORT: String(port),
          NODE_ENV: "production",
          VIBE_LOG_TARGET: resolveLogTarget(),
          [PG_APP_NAME_ENV]: "vibe-app",
        },
      },
    );

    ServerStartRepository.runningProcesses.set("tanstack", tanstackProcess);
    // Record the child in the prod PID file, exactly as the Next.js branch does.
    // Without this the Nitro process is invisible to killPreviousInstance() and
    // killProcessOnPort(), so the next start cannot reclaim its port and dies on
    // EADDRINUSE while the orphan keeps serving a stale build.
    addPidToFile(VIBE_START_PID_FILE, tanstackProcess.pid ?? 0);

    tanstackProcess.stdout?.on("data", (data: Buffer) => {
      const formatted = data.toString();
      process.stdout.write(formatted);
      appendRawToServerLog(formatted);
    });
    tanstackProcess.stderr?.on("data", (data: Buffer) => {
      const formatted = data.toString();
      process.stderr.write(formatted);
      appendRawToServerLog(formatted);
    });

    tanstackProcess.on("exit", (code, signal) => {
      ServerStartRepository.runningProcesses.delete("tanstack");
      removePidFromFile(VIBE_START_PID_FILE, tanstackProcess.pid ?? 0);
      if (code !== 0 && code !== null) {
        logger.error(
          `TanStack Start server exited unexpectedly with code ${String(code)} - shutting down`,
        );
        process.exit(1);
      } else if (signal && signal !== "SIGTERM") {
        logger.error(
          `TanStack Start server killed by signal ${signal} - shutting down`,
        );
        process.exit(1);
      } else {
        logger.info(`TanStack Start server exited with code ${String(code)}`);
      }
    });

    // Give it a moment to start
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 1500);
    });

    if (tanstackProcess.exitCode !== null) {
      return fail({
        message: t("post.errors.tanstackServerExited"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }

    logger.info(`TanStack Start production server started on port ${port}`);
    return success(undefined);
  }

  /**
   * Kill any process occupying the given port ONLY if its PID is in our PID file.
   * This prevents killing processes from other project instances running on the same port.
   */
  private static killProcessOnPort(port: number, logger: EndpointLogger): void {
    const pidOnPort = getPidOnPort(port);
    if (!pidOnPort) {
      return;
    }

    if (!isPortOwnedByUs(port, VIBE_START_PID_FILE)) {
      logger.debug(
        `Port ${port} in use by PID ${pidOnPort} (not ours - leaving it alone)`,
      );
      return;
    }

    try {
      process.kill(pidOnPort, "SIGTERM");
      logger.debug(`Killed stale process on port ${port}`);
    } catch {
      // Already dead
    }

    // Wait up to 2s for graceful shutdown, then SIGKILL
    const gracePeriod = Date.now() + 2000;
    while (Date.now() < gracePeriod) {
      if (getPidOnPort(port) === undefined) {
        return;
      }
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100);
    }

    // Still alive - force kill
    try {
      process.kill(pidOnPort, "SIGKILL");
    } catch {
      // Already dead
    }

    // Wait up to 3 more seconds for port release after SIGKILL
    const deadline = Date.now() + 3000;
    while (Date.now() < deadline) {
      if (getPidOnPort(port) === undefined) {
        return;
      }
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100);
    }

    logger.warn(`Port ${port} did not free up within 5 seconds`);
  }

  /**
   * Start Next.js production server as a child process
   */
  private static async startNextServer(
    port: number,
    logger: EndpointLogger,
    t: ServerStartT,
    profile = false,
    onReady?: () => void,
    warmEmailBeforeProxy = false,
  ): Promise<ResponseType<void>> {
    try {
      // Port layout and the Bun proxy itself live behind ../proxy — see that
      // module for the two modes (proxy / VIBE_DISABLE_PROXY) this selects.
      const { resolveWebProxyPorts, startWebProxy, warmRealtimeModules } =
        await import("../proxy");
      const {
        appPort: nextPort,
        wsPort,
        disableProxy,
      } = await resolveWebProxyPorts(port);
      // Load the WS server + Redis client now, in slices, while the Next.js
      // child boots; startWebProxy awaits the same promise before it binds.
      void warmRealtimeModules(logger);

      // Kill any stale processes on both ports
      ServerStartRepository.killProcessOnPort(nextPort, logger);
      if (disableProxy) {
        ServerStartRepository.killProcessOnPort(wsPort, logger);
      }

      const profilingEnv = profile ? { NEXT_CPU_PROF: "1" } : {};
      if (profile) {
        // eslint-disable-next-line i18next/no-literal-string
        const profilingBanner = `
┌─────────────────────────────────────────────────────────────────┐
│  🔬  PROFILING MODE ACTIVE                                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Use the app, exercise the slow paths, then press:             │
│                                                                 │
│    p  →  stop server, collect CPU profile, open it             │
│    Ctrl+C  →  stop server normally (no auto-open)              │
│                                                                 │
│  For compile-time traces, use:  vibe dev --profile             │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
`;
        process.stdout.write(profilingBanner);
        appendRawToServerLog(profilingBanner);
      }

      // --- Start Next.js ---
      const { existsSync: fsExistsSync } = await import("node:fs");
      const distExists = fsExistsSync(".next-prod");
      logger.debug(
        `Next.js dist dir: .next-prod (exists: ${String(distExists)})`,
      );
      if (!distExists) {
        logger.error(
          "No .next-prod build found - did 'vibe build' run during Docker build?",
        );
        return fail({
          message: t("post.errors.nextBuildNotFound"),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }
      const formatNextjs = createNextjsFormatter(nextPort, port);
      let proxyStarted = false;
      let proxyOpening: Promise<void> | null = null;
      let rendererWatchdog: NextRendererWatchdog | undefined;
      const openProxy = async (): Promise<void> => {
        rendererWatchdog?.markStarted();
        if (proxyStarted || ServerStartRepository.nextServerShuttingDown) {
          return;
        }
        if (proxyOpening) {
          return proxyOpening;
        }
        proxyOpening = trackStartupPhase("web-proxy-open", async () => {
          if (!disableProxy && agentEnv.CHAT_STORAGE_TYPE === "s3") {
            // Prime the modules before this process can serve requests. The
            // first live S3 import otherwise blocks HTTP and WS together.
            await warmS3Sdk().catch((error: Error) => {
              logger.warn("S3 SDK warmup failed", {
                errorType: parseError(error).name,
              });
            });
          }
          if (warmEmailBeforeProxy && !disableProxy) {
            // A cold React DOM require can stall the Bun proxy after the
            // node joins rotation. Keep the profiler running and warm before binding.
            await trackStartupPhase("email-renderer-warmup", () =>
              ServerStartRepository.warmEmailRendererOnce(logger),
            );
          }
          if (ServerStartRepository.nextServerShuttingDown) {
            return;
          }
          const wsHandle = await startWebProxy({
            port: wsPort,
            isRendererReady: (): boolean =>
              rendererWatchdog?.isReady() ?? false,
            logger,
          });
          ServerStartRepository.wsServerHandle = wsHandle ?? null;
          proxyStarted = true;
          onReady?.();
        });
        try {
          await proxyOpening;
        } finally {
          proxyOpening = null;
        }
      };

      const resolvedNodeOptions = resolveStartNodeOptionsDetail(
        process.env["NODE_OPTIONS"],
      );
      if (!ServerStartRepository.nextHeapLogged) {
        ServerStartRepository.nextHeapLogged = true;
        logger.info(
          `Next.js heap limit: ${formatHeapResolutionSummary(resolvedNodeOptions)}`,
          {
            heapMb: resolvedNodeOptions.heapMb,
            source: resolvedNodeOptions.source,
            cgroupLimitMb: resolvedNodeOptions.cgroupLimitMb,
          },
        );
      }

      /** Spawn Next.js, wire stdio, register exit→restart handler. Returns the child process. */
      const spawnNextProcess = (startupGraceMs: number): ChildProcess => {
        const proc = spawn(
          "bun",
          [
            "run",
            "next",
            "start",
            "--port",
            String(nextPort),
            ...(process.env["VIBE_POD"] === "true"
              ? ["--hostname", "127.0.0.1"]
              : []),
          ],
          {
            stdio: "pipe",
            env: {
              ...process.env,
              NODE_ENV: "production",
              NEXT_DIST_DIR: ".next-prod",
              PORT: String(nextPort),
              // Explicit, so the Next.js process persists warn/error rows to
              // error_logs from its first request (it never loads
              // logger/env.ts itself, see logger/log-target.ts).
              VIBE_LOG_TARGET: resolveLogTarget(),
              [PG_APP_NAME_ENV]: "vibe-app",
              // Next's own SIGTERM handler exits as soon as no HTTP request is
              // open, which kills the detached AI runs (tokens go over WS, not
              // the request). src/instrumentation.ts owns shutdown instead:
              // stop accepting, drain the runs, then exit.
              NEXT_MANUAL_SIG_HANDLE: "true",
              // Respect any operator/container --max-old-space-size in NODE_OPTIONS;
              // otherwise use the cgroup-derived heap cap (capped at 8192 MB when unlimited).
              NODE_OPTIONS: resolvedNodeOptions.nodeOptions,
              ...profilingEnv,
            } as NodeJS.ProcessEnv,
          },
        );
        const watchdog = new NextRendererWatchdog({
          child: proc,
          signalChild: (signal): boolean => {
            const signaled =
              proc.pid === undefined
                ? []
                : signalChildProcesses(proc.pid, signal);
            return proc.kill(signal) || signaled.length > 0;
          },
          nextPort,
          startupGraceMs,
          isCurrent: (): boolean =>
            ServerStartRepository.nextServerProcess === proc &&
            !ServerStartRepository.nextServerShuttingDown &&
            !ServerStartRepository.nextServerRestarting,
          summarizeInFlight: summarizeInFlightRequests,
          logger,
        });
        rendererWatchdog = watchdog;

        // Last output lines go into the exit log: the reason Next.js died
        // must reach the error log, not only docker stdout.
        const outputTail = new OutputTail();
        proc.stdout?.on("data", (chunk: Buffer) => {
          const text = chunk.toString();
          outputTail.push(text);
          const formatted = formatNextjs(text);
          process.stdout.write(formatted);
          void appendRawToServerLog(formatted);
        });
        proc.stderr?.on("data", (chunk: Buffer) => {
          const text = chunk.toString();
          outputTail.push(text);
          const formatted = formatNextjs(text);
          process.stderr.write(formatted);
          void appendRawToServerLog(formatted);
        });

        proc.on("exit", (code, signal) => {
          watchdog.stop();
          removePidFromFile(VIBE_START_PID_FILE, proc.pid ?? 0);
          if (ServerStartRepository.nextServerProcess !== proc) {
            return;
          }
          ServerStartRepository.nextServerProcess = null;

          // Intentional shutdown or SIGUSR1-triggered restart - do not queue a second restart
          if (
            ServerStartRepository.nextServerShuttingDown ||
            ServerStartRepository.nextServerRestarting
          ) {
            return;
          }

          const mem = process.memoryUsage();
          const now = Date.now();
          ServerStartRepository.nextUptime.markDown(now);
          const diag = {
            code,
            signal,
            restartCount: ServerStartRepository.nextRestartCount,
            uptime: Math.floor(process.uptime()),
            heapUsedMb: Math.round(mem.heapUsed / 1024 / 1024),
            rssMb: Math.round(mem.rss / 1024 / 1024),
            nextPort,
            nextDownForS: Math.round(
              ServerStartRepository.nextUptime.downForMs(now) / 1000,
            ),
            lastOutput: outputTail.text(),
            // Who still listens on the port (an orphan of a crashed server,
            // a second instance) - only looked up when bind failed.
            portHolders: outputTail.text().includes("EADDRINUSE")
              ? JSON.stringify(findPortHolders(nextPort))
              : undefined,
          };

          const isCleanExit = code === 0 || signal === "SIGTERM";
          const likelyOom = signal === "SIGKILL" && !watchdog.wasKilled();
          if (watchdog.wasKilled()) {
            logger.info("[Start] Unresponsive Next.js child exited", diag);
          } else if (isCleanExit) {
            // clean exit without shuttingDown flag = unexpected (e.g. Next.js self-exited 0)
            logger.warn(
              "Next.js exited cleanly but unexpectedly - restarting",
              diag,
            );
          } else {
            logger.error(
              likelyOom
                ? "Next.js killed by SIGKILL (likely OOM) - restarting"
                : signal !== null
                  ? `Next.js killed by signal ${signal} - restarting`
                  : `Next.js exited with code ${String(code)} - restarting`,
              { ...diag, likelyOom },
            );
          }

          // Next.js has not answered for too long while restarting: restarting
          // it again in this process has stopped helping (2026-11-17: ~980
          // restarts over 1.5 h). Exit so the supervisor starts a fresh server
          // process (and, in a container crash loop, Docker a fresh container).
          if (ServerStartRepository.nextUptime.shouldEscalate(now)) {
            logger.error(
              "[Start] Next.js unreachable too long while restarting - exiting so the supervisor starts a fresh server",
              diag,
            );
            ServerStartRepository.nextServerShuttingDown = true;
            ServerStartRepository.stopAllProcesses();
            // Let the error log row be written before exiting.
            setTimeout(() => {
              process.exit(1);
            }, 2000);
            return;
          }

          const attempt = ServerStartRepository.nextRestartCount;
          const delay =
            NEXT_RESTART_DELAYS[
              Math.min(attempt, NEXT_RESTART_DELAYS.length - 1)
            ] ?? 30000;
          ServerStartRepository.nextRestartCount++;

          logger.warn(
            `Next.js restart #${ServerStartRepository.nextRestartCount} in ${delay}ms`,
          );

          setTimeout(() => {
            if (
              ServerStartRepository.nextServerShuttingDown ||
              ServerStartRepository.nextServerRestarting ||
              ServerStartRepository.nextServerProcess !== null
            ) {
              return;
            }
            // Reclaim the port first: a leftover next-server (orphaned by a
            // crashed generation, or whose wrapper died) holding it makes
            // every new start exit 1 on EADDRINUSE, forever.
            ServerStartRepository.killProcessOnPort(nextPort, logger);
            logger.info(
              `Restarting Next.js (attempt #${ServerStartRepository.nextRestartCount})...`,
            );
            const newProc = spawnNextProcess(NEXT_RESTART_GRACE_MS);
            ServerStartRepository.nextServerProcess = newProc;
            addPidToFile(VIBE_START_PID_FILE, newProc.pid ?? 0);
            // Wait for it to be ready so proxy stops returning 503
            void ServerStartRepository.waitForNextServer(
              `http://127.0.0.1:${nextPort}`,
              NEXT_RESTART_GRACE_MS,
              logger,
            )
              .then(async (up) => {
                if (
                  ServerStartRepository.nextServerProcess !== newProc ||
                  newProc.killed
                ) {
                  return undefined;
                }
                if (up) {
                  // Reset restart counter only on a real recovery
                  ServerStartRepository.nextRestartCount = 0;
                  ServerStartRepository.nextUptime.markUp();
                  await openProxy();
                  logger.info("Next.js recovered successfully");
                } else {
                  ServerStartRepository.trackLateNextReadiness(
                    newProc,
                    nextPort,
                    logger,
                    openProxy,
                  );
                }
                return undefined;
              })
              .catch((error) => {
                logger.error(
                  "Failed to open the proxy after Next.js recovered",
                  {
                    error: parseError(error).message,
                  },
                );
              });
          }, delay);
        });

        return proc;
      };

      const nextProcess = spawnNextProcess(NEXT_STARTUP_GRACE_MS);
      ServerStartRepository.nextServerProcess = nextProcess;
      addPidToFile(VIBE_START_PID_FILE, nextProcess.pid ?? 0);

      // Deploy drain status of THIS process (WS hub + in-process task runner);
      // the Next child reports its AI loops itself (src/instrumentation.ts).
      if (!ServerStartRepository.drainWatcherStarted) {
        ServerStartRepository.drainWatcherStarted = true;
        await trackStartupPhase("server-drain-watcher-start", () =>
          ServerStartRepository.startServerDrainWatcher(logger),
        );
      }

      // Start writing periodic health snapshots so the supervisor has pre-crash memory data
      ServerStartRepository.startHealthSnapshot(logger);

      // Wait for Next.js to be ready on its port
      const nextUp = await trackStartupPhase("renderer-readiness-wait", () =>
        ServerStartRepository.waitForNextServer(
          `http://127.0.0.1:${nextPort}`,
          NEXT_STARTUP_GRACE_MS,
          logger,
        ),
      );
      if (
        ServerStartRepository.nextServerProcess !== nextProcess ||
        nextProcess.killed
      ) {
        return success(undefined);
      }
      if (nextUp) {
        ServerStartRepository.nextUptime.markUp();
        await openProxy();
      } else {
        ServerStartRepository.trackLateNextReadiness(
          nextProcess,
          nextPort,
          logger,
          openProxy,
        );
      }

      return success(undefined);
    } catch (error) {
      logger.error("Failed to start server", {
        error: parseError(error).message,
      });
      return fail({
        message: t("post.errors.startFailed"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Wait for Next.js to respond on the given URL.
   */
  /**
   * Next.js missed its start window: count it as down, but keep polling so a
   * slow start that comes up later is recorded as up (otherwise its first
   * later crash would look like a long outage and escalate at once).
   */
  private static trackLateNextReadiness(
    proc: ChildProcess,
    nextPort: number,
    logger: EndpointLogger,
    onReady: () => Promise<void>,
  ): void {
    ServerStartRepository.nextUptime.markDown(Date.now());
    if (ServerStartRepository.lateReadinessProcess === proc) {
      return;
    }
    ServerStartRepository.lateReadinessProcess = proc;
    void ServerStartRepository.waitForNextServer(
      `http://127.0.0.1:${nextPort}`,
      NEXT_DOWN_ESCALATE_MS,
      logger,
    )
      .then(async (up) => {
        if (ServerStartRepository.lateReadinessProcess === proc) {
          ServerStartRepository.lateReadinessProcess = null;
        }
        if (
          up &&
          ServerStartRepository.nextServerProcess === proc &&
          !proc.killed
        ) {
          ServerStartRepository.nextUptime.markUp();
          await onReady();
          logger.info("Next.js answered after a slow start");
        }
        return undefined;
      })
      .catch((error) => {
        logger.error("Failed to open the proxy after a slow Next.js start", {
          error: parseError(error).message,
        });
      });
  }

  private static async waitForNextServer(
    url: string,
    timeoutMs: number,
    logger: EndpointLogger,
  ): Promise<boolean> {
    const start = Date.now();
    const pollInterval = 500;

    while (Date.now() - start < timeoutMs) {
      try {
        // oxlint-disable-next-line restricted/no-raw-fetch -- server-liveness probe (waits for the just-started server to accept requests)
        const response = await fetch(`${url}/robots.txt`, {
          method: "HEAD",
          // A wedged listener must not stall the poll loop past the timeout.
          signal: AbortSignal.timeout(5000),
        });
        if (response.status === 200) {
          return true;
        }
      } catch {
        // Connection refused - server not ready yet
      }

      await new Promise<void>((resolve) => {
        setTimeout(resolve, pollInterval);
      });

      if ((Date.now() - start) % 5000 < pollInterval) {
        logger.debug(`Still waiting for Next.js on ${url}...`);
      }
    }

    logger.warn(
      `Next.js did not respond within ${timeoutMs}ms - continuing anyway`,
    );
    return false;
  }

  /**
   * Stop all running processes
   */
  /**
   * Graceful shutdown (G1): forward SIGTERM to the Next.js child and WAIT for
   * it to exit so its in-process drain (src/instrumentation.ts) can let every
   * in-flight AI stream finish before the process dies. Only if the child
   * overruns the bounded window do we SIGKILL it. Stops the WS sidecar + aux
   * children too. Leaves the pid file intact (next startup kills orphans).
   *
   * Timeout budget = STREAM_DRAIN_TIMEOUT_MS (the child's drain window) + a
   * margin for the child to flush and exit. Rolling-deploy / docker stop must
   * allow at least this long (compose `stop_grace_period`, deploy script wait).
   */
  private static async gracefulShutdown(logger: EndpointLogger): Promise<void> {
    // Signal auto-restart loop not to re-spawn after we kill Next.js.
    ServerStartRepository.nextServerShuttingDown = true;
    // Stop the cron pulse from claiming new work while we shut down.
    const { markShuttingDown } = await import("../drain");
    markShuttingDown();

    const drainMs = Number.parseInt(
      process.env["STREAM_DRAIN_TIMEOUT_MS"] ?? "",
      10,
    );
    const drainTimeout =
      Number.isFinite(drainMs) && drainMs > 0 ? drainMs : 90_000;
    const graceMs = drainTimeout + 15_000;

    // Stop the health snapshot interval + WS sidecar immediately (new traffic
    // is already drained at the LB; the child owns the in-flight streams).
    if (ServerStartRepository.healthSnapshotInterval !== null) {
      clearInterval(ServerStartRepository.healthSnapshotInterval);
      ServerStartRepository.healthSnapshotInterval = null;
    }

    const child = ServerStartRepository.nextServerProcess;
    if (child && !child.killed) {
      logger.info(
        `🛑 Graceful shutdown — draining Next.js (up to ${Math.round(graceMs / 1000)}s)`,
      );
      await new Promise<void>((resolve) => {
        let settled = false;
        const done = (): void => {
          if (settled) {
            return;
          }
          settled = true;
          resolve();
        };
        child.once("exit", done);
        try {
          child.kill("SIGTERM");
        } catch {
          done();
          return;
        }
        // Hard-kill fallback if the child overruns the drain window.
        setTimeout(() => {
          try {
            if (!child.killed) {
              logger.warn(
                "Next.js did not drain within the shutdown window - SIGKILL",
              );
              child.kill("SIGKILL");
            }
          } catch {
            // already dead
          }
          done();
        }, graceMs);
      });
    }
    ServerStartRepository.nextServerProcess = null;

    // Work running in THIS process (cron AI runs, pulse attempts) gets a short
    // window too; the deploy drain normally waited for it already.
    await ServerStartRepository.waitForLocalWork(10_000, logger);

    // WS sidecar + aux children last (after the app has drained its streams).
    ServerStartRepository.stopAllProcesses();
  }

  /** In-flight AI runs + task attempts held by this (server) process. */
  private static async localBusyCount(): Promise<number> {
    const { activeLoopCount, activeRunCount } =
      await import("../../../agent/ai-stream/repository/loop/active-loops");
    const { RunningTaskRegistry } =
      await import("../../../tasks/watchdog/registry");
    return activeLoopCount() + activeRunCount() + RunningTaskRegistry.size();
  }

  private static async waitForLocalWork(
    timeoutMs: number,
    logger: EndpointLogger,
  ): Promise<void> {
    const deadline = Date.now() + timeoutMs;
    let busy = await ServerStartRepository.localBusyCount();
    if (busy > 0) {
      logger.info(`Waiting for ${String(busy)} in-process run(s)/task(s)`);
    }
    while (busy > 0 && Date.now() < deadline) {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 250);
      });
      busy = await ServerStartRepository.localBusyCount();
    }
    if (busy > 0) {
      logger.warn(`Shutting down with ${String(busy)} in-process run(s) left`);
    }
  }

  /**
   * Report this process's in-flight work while a deploy drains the node, and
   * close every client WebSocket with 1012 when the deploy asks for it (after
   * the AI work finished), so browsers reconnect to the peer.
   */
  private static async startServerDrainWatcher(
    logger: EndpointLogger,
  ): Promise<void> {
    const { startDrainWatcher } = await import("../drain");
    const { activeLoopCount, activeRunCount } =
      await import("../../../agent/ai-stream/repository/loop/active-loops");
    const { RunningTaskRegistry } =
      await import("../../../tasks/watchdog/registry");
    startDrainWatcher({
      role: "server",
      counts: () => {
        const ws = ServerStartRepository.wsServerHandle?.clientCount() ?? {
          clients: 0,
          connectors: 0,
        };
        return {
          loops: activeLoopCount(),
          runs: activeRunCount(),
          tasks: RunningTaskRegistry.size(),
          wsClients: ws.clients,
          wsConnectors: ws.connectors,
        };
      },
      onDrainStart: () => {
        logger.info("Deploy drain requested: reporting in-flight work");
      },
      onWsClose: () => {
        const closed =
          ServerStartRepository.wsServerHandle?.closeClients() ?? 0;
        logger.info(
          `Deploy drain: closed ${String(closed)} WebSocket client(s) with 1012`,
        );
        return closed;
      },
    });
  }

  private static stopAllProcesses(): void {
    // Stop the health snapshot interval
    if (ServerStartRepository.healthSnapshotInterval !== null) {
      clearInterval(ServerStartRepository.healthSnapshotInterval);
      ServerStartRepository.healthSnapshotInterval = null;
    }

    // Stop the WS sidecar
    if (ServerStartRepository.wsServerHandle) {
      try {
        ServerStartRepository.wsServerHandle.stop();
      } catch {
        // Ignore errors when stopping WS server
      }
      ServerStartRepository.wsServerHandle = null;
    }

    // Stop Next.js child process
    if (
      ServerStartRepository.nextServerProcess &&
      !ServerStartRepository.nextServerProcess.killed
    ) {
      try {
        ServerStartRepository.nextServerProcess.kill("SIGTERM");
      } catch {
        // Ignore
      }
    }
    ServerStartRepository.nextServerProcess = null;

    // Stop any remaining child processes (task runner etc.)
    for (const [, process] of ServerStartRepository.runningProcesses) {
      try {
        if (process && !process.killed) {
          process.kill("SIGTERM");
          // SIGKILL fallback after 5s if SIGTERM didn't work.
          // All callers invoke process.exit() immediately after stopAllProcesses(),
          // so this timer only fires if the process stays alive (e.g. tasks-only mode).
          setTimeout(() => {
            try {
              if (!process.killed) {
                process.kill("SIGKILL");
              }
            } catch {
              // Already dead
            }
          }, 5000);
        }
      } catch {
        // Ignore errors when stopping processes
      }
    }
    ServerStartRepository.runningProcesses.clear();
  }
}
