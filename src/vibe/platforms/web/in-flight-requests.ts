/**
 * In-flight HTTP request counter for the deploy drain.
 *
 * A drain-based rolling deploy waits until the node's in-flight work reaches 0
 * before the container is recreated (`scripts/ha-node-drain.sh app-wait`,
 * `src/vibe/platforms/web/drain.ts`). AI runs and async tasks were counted, but
 * a plain long HTTP request (image generation POST: 30-120 s) was not, so the
 * recreate cut it off and the browser got a bare 502 from Caddy.
 *
 * The API handler brackets the request with {@link trackInFlightRequest}.
 * Streaming responses keep the counter open until their bodies settle. The
 * Next drain watcher reports {@link inFlightRequestCount} as the http counter.
 *
 * State lives on globalThis: instrumentation.ts and the route handlers can be
 * separate bundles in the Next server, and a module-local counter would then
 * be two counters.
 */

type HttpRequest = {
  endpoint: string;
  method: string;
  requestId: string | null;
};

type InFlightHttp = HttpRequest & {
  phase: "handler" | "response";
  startedAt: number;
  /** Start, then every body chunk a streaming response hands to the client. */
  lastProgressAt: number;
};

declare global {
  var __vibeInFlightHttp: Map<symbol, InFlightHttp> | undefined;
}

function state(): Map<symbol, InFlightHttp> {
  globalThis.__vibeInFlightHttp ??= new Map();
  return globalThis.__vibeInFlightHttp;
}

/** Count one request as in flight until the returned function is called. */
export function trackInFlightRequest(
  request: HttpRequest,
  phase: InFlightHttp["phase"] = "handler",
): () => void {
  return startTracking(request, phase).finish;
}

function startTracking(
  request: HttpRequest,
  phase: InFlightHttp["phase"],
): { finish: () => void; progress: () => void } {
  const active = state();
  const key = Symbol();
  const startedAt = performance.now();
  const entry: InFlightHttp = {
    ...request,
    phase,
    startedAt,
    lastProgressAt: startedAt,
  };
  active.set(key, entry);
  return {
    finish: (): void => {
      active.delete(key);
    },
    progress: (): void => {
      entry.lastProgressAt = performance.now();
    },
  };
}

/** API requests currently being handled by this process. */
export function inFlightRequestCount(): number {
  return state().size;
}

/** Give the operator a route and correlation ID for the oldest HTTP work. */
export function oldestInFlightRequest():
  | (HttpRequest & { phase: InFlightHttp["phase"]; ageMs: number })
  | undefined {
  const oldest = state().values().next().value;
  if (oldest) {
    const { endpoint, method, requestId, phase, startedAt } = oldest;
    return {
      endpoint,
      method,
      requestId,
      phase,
      ageMs: Math.round(performance.now() - startedAt),
    };
  }
  return undefined;
}

/**
 * The request that has gone longest without progress (handler start or last
 * streamed body chunk), for the deploy drain's stall check: an SSE response
 * that keeps streaming is alive however old it is.
 */
export function stalestInFlightRequest():
  | (HttpRequest & {
      phase: InFlightHttp["phase"];
      ageMs: number;
      idleMs: number;
    })
  | undefined {
  let stalest: InFlightHttp | undefined;
  for (const entry of state().values()) {
    if (!stalest || entry.lastProgressAt < stalest.lastProgressAt) {
      stalest = entry;
    }
  }
  if (!stalest) {
    return undefined;
  }
  const { endpoint, method, requestId, phase, startedAt, lastProgressAt } =
    stalest;
  const now = performance.now();
  return {
    endpoint,
    method,
    requestId,
    phase,
    ageMs: Math.round(now - startedAt),
    idleMs: Math.round(now - lastProgressAt),
  };
}

/** Hold the drain open after the handler has returned the stream's headers. */
export function trackStreamingResponse(
  response: Response,
  request: HttpRequest,
): Response {
  if (!response.body) {
    return response;
  }
  const reader = response.body.getReader();
  const { finish, progress } = startTracking(request, "response");
  const stream = new ReadableStream({
    async pull(controller): Promise<void> {
      try {
        const chunk = await reader.read();
        if (chunk.done) {
          finish();
          controller.close();
        } else {
          progress();
          controller.enqueue(chunk.value);
        }
      } catch (error) {
        finish();
        controller.error(error);
      }
    },
    async cancel(reason): Promise<void> {
      // Release the drain slot immediately on client cancel: an upstream
      // body whose cancel() promise stalls (e.g. a teed stream) must not
      // hold the HTTP drain counter open after the client has disconnected.
      finish();
      await reader.cancel(reason);
    },
  });
  return new Response(stream, response);
}
