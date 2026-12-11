import type { Instrumentation } from "next";

import { REQUEST_ID_HEADER_NAME } from "@/env/constants";
import { routerStateRequestEvidence } from "@/vibe/platforms/web/router-state-request-evidence";
import { readEdgeRequestId } from "@/vibe/realtime/core/proxy-timing";

/**
 * Persist server render errors to the error log.
 *
 * Production React replaces a Server Components render error with the opaque
 * "Minified React error #441" on the client; only its digest reaches the
 * browser error report. The real message and stack exist only here, on the
 * server, and used to live only in docker stdout (lost on every restart).
 * Logging them with the same digest makes the client report traceable.
 * An exception escaping an API route (for example during module loading)
 * can bypass endpointsHandler entirely. Record the route template and the
 * proxy's incoming request ID, which is absent from such a 500 response.
 */
export const onRequestError: Instrumentation.onRequestError = async (
  error,
  request,
  context,
) => {
  if (process.env["NEXT_RUNTIME"] !== "nodejs") {
    return;
  }
  const { createEndpointLogger } = await import("@/vibe/logger/server");
  const { defaultLocale } = await import("@/vibe/core/i18n/core/config");
  const logger = createEndpointLogger(false, defaultLocale);
  const digest =
    error instanceof Error &&
    "digest" in error &&
    typeof error.digest === "string"
      ? error.digest
      : null;
  if (context.routeType === "route") {
    const forwardedRequestId = request.headers[REQUEST_ID_HEADER_NAME];
    const requestId = readEdgeRequestId(
      typeof forwardedRequestId === "string" ? forwardedRequestId : undefined,
    );
    logger.error(
      "API Error: Next route threw outside endpoint handling",
      error instanceof Error ? error : String(error),
      {
        requestId,
        digest,
        method: request.method,
        routePath: context.routePath,
        routerKind: context.routerKind,
      },
    );
    return;
  }
  const routerStateEvidence = routerStateRequestEvidence(
    error instanceof Error ? error.message : String(error),
    request.headers,
  );
  logger.error(
    "[Next] Server render error",
    error instanceof Error ? error : String(error),
    {
      digest,
      path: request.path,
      method: request.method,
      routePath: context.routePath,
      routeType: context.routeType,
      renderSource: context.renderSource ?? null,
      routerStateRequestEvidence: routerStateEvidence && {
        ...routerStateEvidence,
      },
    },
  );
};

/**
 * Stop accepting NEW connections on every listening server in this process
 * (Next's HTTP server). In-flight requests and open streams continue; Caddy
 * gets "connection refused" for new requests and retries them on the peer
 * node (lb_policy first), exactly like a stopped container, while this
 * process keeps running its AI loops to completion.
 */
async function closeListeningServers(): Promise<number> {
  const { Server } = await import("node:net");
  let closed = 0;
  for (const handle of process._getActiveHandles?.() ?? []) {
    if (handle instanceof Server && handle.listening) {
      handle.close();
      closed++;
    }
  }
  return closed;
}

/**
 * Next.js server-init hook (runs once in the Node server runtime).
 *
 * 1. DEPLOY DRAIN STATUS: while `scripts/ha-node-drain.sh` has asked this node
 *    to drain (see platforms/web/drain.ts), report the in-flight AI loops, AI
 *    runs (loop + finalization) and async tool tasks of this process, so the
 *    deploy recreates the container only once they reached 0.
 *
 * 2. GRACEFUL SHUTDOWN (G1). The `vibe start` server process forwards SIGTERM
 *    to this Next.js child, which runs with NEXT_MANUAL_SIG_HANDLE=true so
 *    Next's own handler (close + exit as soon as no HTTP request is open)
 *    does not cut the detached AI runs. This handler instead:
 *      a. stops accepting new connections (Caddy retries them on the peer),
 *      b. waits for every in-flight loop, run and async task up to
 *         STREAM_DRAIN_TIMEOUT_MS,
 *      c. on timeout aborts the stragglers and waits briefly for their abort
 *         handlers (partial content, credits, streaming state), cancels the
 *         async tasks (CANCELLED, not stuck RUNNING), then exits.
 *
 * Only the Node.js runtime gets this (the edge runtime has no AI loops).
 */
export async function register(): Promise<void> {
  if (process.env["NEXT_RUNTIME"] !== "nodejs") {
    return;
  }

  // Evaluate the debug request logging policy before the first AI request.
  await import("@/vibe/agent/ai-stream/providers/shared/debug-file-logger");

  // Bounded drain window. Long enough for a typical multi-step agent turn to
  // land, short enough that a deploy never stalls. Overridable via env.
  const parsed = Number.parseInt(
    process.env["STREAM_DRAIN_TIMEOUT_MS"] ?? "",
    10,
  );
  const STREAM_DRAIN_TIMEOUT_MS =
    Number.isFinite(parsed) && parsed > 0 ? parsed : 90_000;

  const { drainActiveLoops, activeLoopCount, activeRunCount } =
    await import("@/vibe/agent/ai-stream/repository/loop/active-loops");
  const { RunningTaskRegistry } =
    await import("@/vibe/tasks/watchdog/registry");
  const { startDrainWatcher } = await import("@/vibe/platforms/web/drain");
  const { inFlightRequestCount, oldestInFlightRequest } =
    await import("@/vibe/platforms/web/in-flight-requests");

  startDrainWatcher({
    role: "next",
    counts: () => ({
      loops: activeLoopCount(),
      runs: activeRunCount(),
      tasks: RunningTaskRegistry.size(),
      // Long plain HTTP requests (image generation POST) are work too: a
      // recreate while one runs hands the browser a bare 502.
      http: inFlightRequestCount(),
    }),
  });

  let draining = false;
  const onSignal = (signal: NodeJS.Signals): void => {
    if (draining) {
      return;
    }
    draining = true;
    const started = Date.now();
    void closeListeningServers()
      .catch(() => 0)
      .then((closedServers) => {
        // eslint-disable-next-line no-console
        console.log(
          `[shutdown] ${signal} received: closed ${String(closedServers)} listener(s), draining ${String(activeRunCount())} AI run(s), ${String(RunningTaskRegistry.size())} async task(s) (timeout ${String(STREAM_DRAIN_TIMEOUT_MS)}ms)`,
        );
        return drainActiveLoops(
          STREAM_DRAIN_TIMEOUT_MS,
          (remaining) => {
            // eslint-disable-next-line no-console
            console.log(`[shutdown] still draining: ${String(remaining)} busy`);
          },
          () => RunningTaskRegistry.size() + inFlightRequestCount(),
        );
      })
      .then(async (remaining) => {
        if (remaining > 0 && RunningTaskRegistry.cancelAll("server-shutdown")) {
          // Let the cancelled tasks write their CANCELLED rows.
          const deadline = Date.now() + 5000;
          while (RunningTaskRegistry.size() > 0 && Date.now() < deadline) {
            await new Promise<void>((resolve) => {
              setTimeout(resolve, 250);
            });
          }
        }
        const secs = ((Date.now() - started) / 1000).toFixed(1);
        // eslint-disable-next-line no-console
        console.log(
          remaining > 0
            ? `[shutdown] drain window elapsed after ${secs}s: aborted ${String(remaining)} straggler(s), exiting`
            : `[shutdown] all AI work drained cleanly in ${secs}s, exiting`,
        );
        process.exit(0);
      })
      .catch(() => process.exit(0));
  };

  process.once("SIGTERM", () => onSignal("SIGTERM"));
  process.once("SIGINT", () => onSignal("SIGINT"));

  // 3. PROTOTYPE POLLUTION TRIPWIRE (outage 2026-11-29). A polluted
  //    Object.prototype breaks every page render and can inject identity into
  //    any object. The generic handler already refuses every request; here the
  //    renderer stops accepting (the Bun proxy's renderer probe and the HA
  //    readiness check fail, so the edge sends traffic to the peer), drains
  //    and exits, and `vibe start` spawns a clean child.
  const [
    { startPrototypeTripwire },
    { createEndpointLogger },
    { defaultLocale },
  ] = await Promise.all([
    import("@/vibe/core/utils/prototype-guard"),
    import("@/vibe/logger/server"),
    import("@/vibe/core/i18n/core/config"),
  ]);
  const logger = createEndpointLogger(false, defaultLocale);
  startPrototypeTripwire({
    logger,
    onPolluted: () => {
      if (process.env["NODE_ENV"] === "production") {
        onSignal("SIGTERM");
      }
    },
  });

  // The managed renderer gets this flag at runtime. Build workers do not
  // listen for uncaught exceptions or need the geo table.
  if (process.env["NEXT_MANUAL_SIG_HANDLE"] === "true") {
    // Next's console formatter may omit all frames. Persist the original error
    // through the monitor so the renderer's normal error handling still runs.
    process.on("uncaughtExceptionMonitor", (error, origin) => {
      const code = "code" in error ? error.code : undefined;
      logger.error("[Next] Uncaught renderer exception", error, {
        origin,
        errorCode:
          typeof code === "string" && /^[A-Z_][A-Z0-9_]{0,47}$/.test(code)
            ? code
            : null,
        refusalDetail: {
          rendererUptimeMs: Math.round(process.uptime() * 1000),
          draining,
          activeRuns: activeRunCount(),
          activeHttpRequests: inFlightRequestCount(),
          oldestInFlightRequest: oldestInFlightRequest(),
        },
      });
    });
    void import("@/leads/geo/lookup")
      .then(({ geoTableNow }) => geoTableNow(logger))
      .catch((error: Error) => {
        logger.error("Guest geo startup warmup failed", error);
      });
  }
}
