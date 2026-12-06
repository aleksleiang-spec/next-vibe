/**
 * Web proxy / WebSocket seam.
 *
 * ONE module owns every decision the built-in Bun HTTP+WebSocket proxy forces
 * on the web platform: reading VIBE_DISABLE_PROXY, the two port layouts it
 * selects between, and starting the Bun server itself.
 *
 * Before this file, that knowledge was duplicated inline in
 * ./dev/repository.ts and ./start/repository.ts — the same `disableProxy`
 * read, the same `NEXT_PORT_OFFSET` / `WS_SIDECAR_OFFSET` arithmetic, the same
 * dynamic `import("../../../realtime/server/server")`, twice. Both call sites
 * now ask this module instead, so the port layout is defined once and a
 * downstream build that ships without a realtime transport replaces exactly
 * this file (see `resolveWebProxyPorts` below for what a null implementation
 * has to return).
 *
 * Behaviour is unchanged from the inlined version:
 *
 *   proxy mode (default)              app server on port+NEXT_PORT_OFFSET
 *                                     Bun proxy on `port` (public)
 *   direct mode (VIBE_DISABLE_PROXY)  app server on `port`
 *                                     WS sidecar on port+WS_SIDECAR_OFFSET
 */

import "server-only";

import { join } from "node:path";

import type { EndpointLogger } from "../../logger/types";
import { realtimeEnv } from "../../realtime/server/env";
import { serverSystemEnv } from "./env";
import { NEXT_PORT_OFFSET } from "./pid";
import {
  startStartupPhase,
  trackStartupPhase,
} from "./start/startup-phases";

/**
 * Offset of the WebSocket sidecar in direct mode, where the app server already
 * owns the main port and the sidecar needs one of its own.
 */
export const WS_SIDECAR_OFFSET = 1000;

export interface WebProxyPorts {
  /** Port the app server (Next.js child / Vite) binds. */
  appPort: number;
  /** Port the Bun WebSocket server binds — the proxy port, or the sidecar. */
  wsPort: number;
  /** True when the built-in Bun proxy is opted out of. */
  disableProxy: boolean;
}

/**
 * Resolve the port layout for `port` (the port the user asked for).
 *
 * A build without a realtime transport substitutes
 * `{ appPort: port, wsPort: port, disableProxy: true }` — the app server takes
 * the public port directly and every `disableProxy` branch downstream folds to
 * the no-proxy side, which is exactly the shape those branches already had.
 */
export function resolveWebProxyPorts(port: number): Promise<WebProxyPorts> {
  // Resolve the layout without loading realtime or its database dependencies.
  const disableProxy = serverSystemEnv.VIBE_DISABLE_PROXY;
  return Promise.resolve({
    appPort: disableProxy ? port : port + NEXT_PORT_OFFSET,
    wsPort: disableProxy ? port + WS_SIDECAR_OFFSET : port,
    disableProxy,
  });
}

export interface WebProxyHandle {
  /** Stop the Bun server. */
  stop: () => void;
  /** Open /ws sockets (deploy drain status). */
  clientCount: () => { clients: number; connectors: number };
  /** Close every /ws socket with 1012 so clients reconnect (deploy drain). */
  closeClients: () => number;
}

/**
 * ioredis internals in dependency order (leaves first). One `import("ioredis")`
 * evaluates all of them in a single synchronous require chain: 94-142 ms of
 * main-thread CPU at 15-41 s uptime on prod (2026-11-25..27, hot frames
 * ioredis/built/{utils/lodash,DataHandler,Redis}.js under bound require).
 * The command table, error modules and RESP decoder also need their own
 * turns. Otherwise loading Command or DataHandler still evaluates several
 * cold dependencies in one slice. Paths moved by an ioredis update are
 * skipped and the final import loads whatever remains.
 */
export const IOREDIS_WARM_STEPS = [
  "@ioredis/commands/built/commands.json",
  "@ioredis/commands",
  "cluster-key-slot",
  "standard-as-callback",
  "redis-errors",
  "ioredis/built/utils/lodash.js",
  "debug",
  "ioredis/built/utils/debug.js",
  "ioredis/built/utils/index.js",
  "ioredis/built/Command.js",
  "ioredis/built/errors/index.js",
  "ioredis/built/SubscriptionSet.js",
  "ioredis/built/resp/decoder.js",
  "ioredis/built/DataHandler.js",
  "ioredis/built/redis/event_handler.js",
  "node:net",
  "node:tls",
  "node:dns",
  "denque",
  "ioredis/built/connectors/AbstractConnector.js",
  "ioredis/built/connectors/StandaloneConnector.js",
  "ioredis/built/connectors/SentinelConnector/SentinelIterator.js",
  "ioredis/built/connectors/SentinelConnector/FailoverDetector.js",
  "ioredis/built/ScanStream.js",
  "ioredis/built/redis/RedisOptions.js",
  "ioredis/built/tracing.js",
  "ioredis/built/autoPipelining.js",
  "ioredis/built/Script.js",
  "ioredis/built/utils/applyMixin.js",
  "ioredis/built/utils/Commander.js",
  "ioredis/built/himport/HimportCoordinator.js",
  "ioredis/built/Pipeline.js",
  "ioredis/built/transaction.js",
  "ioredis/built/errors/ClusterAllFailedError.js",
  "ioredis/built/cluster/ClusterOptions.js",
  "ioredis/built/cluster/DelayQueue.js",
  "ioredis/built/cluster/util.js",
  // Sentinel and cluster import Redis in a cycle. Warm the independent
  // modules above so the first entry into that cycle does less work.
  "ioredis/built/connectors/index.js",
  "ioredis/built/cluster/index.js",
  "ioredis/built/Redis.js",
  "ioredis",
] as const;

let realtimeWarmup: Promise<void> | undefined;
const requireDependency = process
  .getBuiltinModule("node:module")
  .createRequire(join(process.cwd(), "package.json"));
const SLOW_WARM_STEP_MS = 50;

function yieldToLoop(): Promise<void> {
  return new Promise((resolve) => {
    setImmediate(resolve);
  });
}

/**
 * Load the realtime server and its Redis client before the proxy binds its
 * port, in slices that let the event loop run in between. Memoized: boot
 * starts it early (overlapping the Next.js child startup) and
 * startWebProxy awaits the same promise right before Bun.serve.
 */
export function warmRealtimeModules(logger: EndpointLogger): Promise<void> {
  realtimeWarmup ??= (async (): Promise<void> => {
    if (realtimeEnv.WS_PUBSUB_TYPE === "redis" && realtimeEnv.REDIS_URL) {
      // Resolve transitive dependencies from ioredis so this also works with
      // an isolated package install or a second version in the app.
      let requireRedisDependency = requireDependency;
      try {
        requireRedisDependency = process
          .getBuiltinModule("node:module")
          .createRequire(requireDependency.resolve("ioredis"));
      } catch {
        // The per-step diagnostics below also report a missing installation.
      }
      const skipped: string[] = [];
      for (const step of IOREDIS_WARM_STEPS) {
        const cpuStarted = process.cpuUsage();
        const threadCpuStarted = process.threadCpuUsage?.();
        const startedAt = performance.now();
        const endPhase = startStartupPhase(`redis-import:${step}`);
        try {
          requireRedisDependency(step);
        } catch {
          skipped.push(step);
        } finally {
          endPhase();
        }
        const elapsedMs = Math.round(performance.now() - startedAt);
        if (elapsedMs >= SLOW_WARM_STEP_MS) {
          const cpu = process.cpuUsage(cpuStarted);
          const threadCpu = threadCpuStarted
            ? process.threadCpuUsage?.(threadCpuStarted)
            : undefined;
          logger.warn("[Proxy] Redis warm-up step held the event loop", {
            step,
            elapsedMs,
            processCpuMs: Math.round((cpu.user + cpu.system) / 1000),
            refusalDetail: {
              threadCpuMs: threadCpu
                ? Math.round((threadCpu.user + threadCpu.system) / 1000)
                : null,
              skippedDependencies: skipped.length,
            },
            uptimeSec: Math.round(process.uptime()),
          });
        }
        await yieldToLoop();
      }
      if (skipped.length > 0) {
        logger.warn(
          "[Proxy] ioredis warm-up paths not found - the remaining module load runs in one slice",
          { skipped: skipped.join(", ") },
        );
      }
    }
    await trackStartupPhase("realtime-server-import", () =>
      import("../../realtime/server/server"),
    );
    await yieldToLoop();
  })();
  return realtimeWarmup;
}

/**
 * Start the Bun proxy + WebSocket server on `port`.
 *
 * Returns `undefined` in a build with no realtime transport; every caller
 * already stores the result optionally and stops it with `?.stop()`.
 */
export async function startWebProxy({
  port,
  appPort,
  isRendererReady,
  isDevSsrPriming,
  reusePort,
  logger,
}: {
  port: number;
  appPort?: number;
  isRendererReady?: () => boolean;
  isDevSsrPriming?: () => boolean;
  reusePort?: boolean;
  logger: EndpointLogger;
}): Promise<WebProxyHandle | undefined> {
  await warmRealtimeModules(logger);
  const { startWebSocketServer } = await import("../../realtime/server/server");
  const endBind = startStartupPhase("realtime-listener-start");
  try {
    return startWebSocketServer({
      port,
      appPort,
      isRendererReady,
      isDevSsrPriming,
      reusePort,
      logger,
    });
  } finally {
    endBind();
  }
}
