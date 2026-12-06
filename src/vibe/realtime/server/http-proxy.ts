/**
 * HTTP proxy to the internal Next.js server.
 *
 * The Bun server on the public port terminates WebSockets in-process (server.ts)
 * and proxies all other HTTP traffic here to Next.js on port + NEXT_PORT_OFFSET.
 *
 * Kept separate from the WS concern: this module knows nothing about sockets,
 * channels, or events — it is a pure reverse proxy with retry/backoff and
 * streaming, used by server.ts as the fallback when a request is not a WS concern.
 *
 * GET/HEAD go upstream through native fetch with `decompress: false` (Bun's
 * default fetch inflates bodies but keeps content-encoding, which breaks
 * compressed assets). Large known-length bodies (chat files) are handed to the
 * client as the native upstream stream, so no chunk is ever touched in JS; that
 * is what stops them blocking the event loop. Every other method keeps a raw
 * Node http pipe so request bodies stream straight through.
 *
 * NOTE: Bun runtime context only (imported from server.ts).
 */

/// <reference types="bun-types" />

import { lookup } from "node:dns/promises";
import http from "node:http";

import { LEAD_ID_COOKIE_NAME, REQUEST_ID_HEADER_NAME } from "@/env/constants";

import { parseError } from "../../core/utils/parse-error";
import { sanitizeRoutePath } from "../../logger/client-context";
import {
  getVisitorTelemetryEndpoint,
  TELEMETRY_PROXY_COOKIE_HEADER,
} from "../../logger/document-lead-timing";
import {
  HTTP_CALLER_ADDRESS_HEADER,
  normalizeClientIp,
  proxyCallerAddress,
} from "../../logger/http-client-address";
import { OperationalOutcome } from "../../logger/operational-outcomes";
import type { EndpointLogger } from "../../logger/types";
import { mintRequestId } from "../../logger/with-log-context";
import { serverSystemEnv } from "../../platforms/web/env";
import {
  isToolsDocument,
  toolsDocumentHeaders,
  toolsDocumentHtml,
  toolsDocumentLocale,
} from "../../platforms/web/middleware/tools-document";
import {
  proxyTimingHeader,
  readLeadFailureTimingHeader,
  readProxyTimingHeader,
} from "../core/proxy-timing";
import { databaseAdmission, databaseUnavailable } from "./database-admission";
import { PROXY_LOADING_HTML } from "./proxy-loading-page";

// ─── Recent-request tracker (diagnoses Next.js crashes) ─────────────────────────

interface RecentRequest {
  method: string;
  path: string;
  ts: number;
  /** Response body bytes streamed to the client so far */
  bytes?: number;
  /** Upstream Content-Length, when sent */
  contentLength?: number;
  /** Start of an outstanding read from Bun's native response stream. */
  nativeReadStartedAt?: number;
  /**
   * Body handed to the client as the native upstream stream: `bytes` is the
   * declared length, not a count (the proxy never touches the chunks).
   */
  passthrough?: boolean;
}

/**
 * Responses that streamed >= 1 MB, kept briefly after they end. Event-loop
 * lag rows attach them: proxied multi-MB bodies (chat thread files) showed
 * up only as native `#getInternalBuffer` frames with no route (prod
 * 2026-11-26/27, 11 rows, up to 736 ms).
 */
const LARGE_RESPONSE_BYTES = 1024 * 1024;
/**
 * Known-length bodies at least this big are handed over as the native fetch
 * stream. Any JS in the chunk path (a wrapping ReadableStream, a tee) makes Bun
 * copy and queue every chunk on the main thread: benchmark, 8 x 128 MB
 * concurrent, event-loop max 1.3 s and 1.7 GB RSS versus 3 ms and 135 MB.
 * Smaller and chunked bodies (SSR, SSE, small assets) keep the observable
 * wrapper: byte tracking and mid-body failure logging.
 */
const PASSTHROUGH_DIRECT_BYTES = LARGE_RESPONSE_BYTES;
const LARGE_RESPONSE_KEEP_MS = 5_000;
const finishedLargeResponses: (RecentRequest & { endedAt: number })[] = [];
const SLOW_NATIVE_READ_MS = 50;
const MAX_RECENT_NATIVE_READS = 12;
const recentNativeReads: {
  method: string;
  path: string;
  startedAt: number;
  endedAt: number;
  bytesRead: number;
}[] = [];

/** Route without ids or opaque tokens (the query is never stored). */
function routeClass(path: string): string {
  return sanitizeRoutePath(path).replaceAll(
    /\/[\w-]{16,}(?=\/|\.|$)/g,
    "/:seg",
  );
}

function formatMb(bytes: number): string {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

/**
 * Proxied responses that streamed >= 1 MB and were active within
 * [from - 1 s, to]: route (sanitized, no tokens or query), bytes sent of the
 * declared length, and age. Undefined when none qualify.
 */
export function summarizeLargeResponses(
  from: number,
  to: number,
): string | undefined {
  const now = Date.now();
  const describe = (entry: RecentRequest, state: string): string =>
    `${entry.method} ${routeClass(entry.path)} ${formatMb(entry.bytes ?? 0)}${
      entry.contentLength ? ` of ${formatMb(entry.contentLength)}` : ""
    } ${entry.passthrough ? "passthrough" : state} (${String(now - entry.ts)}ms old)`;
  const shown: string[] = [];
  for (const entry of inFlightRequests.values()) {
    if ((entry.bytes ?? 0) >= LARGE_RESPONSE_BYTES) {
      shown.push(describe(entry, "streaming"));
    }
  }
  for (const entry of finishedLargeResponses) {
    if (entry.endedAt >= from - 1000 && entry.ts <= to) {
      shown.push(describe(entry, "finished"));
    }
  }
  return shown.length > 0 ? shown.slice(0, 6).join("; ") : undefined;
}

/**
 * Native body reads overlapping a timer stall, including small and chunked
 * responses that do not qualify for the large response report. The read
 * window includes upstream wait and is not a measure of CPU time.
 */
export function summarizeNativeBodyReads(
  from: number,
  to: number,
): string | undefined {
  const reads: { overlapMs: number; detail: string }[] = [];
  for (const read of recentNativeReads) {
    const overlapMs =
      Math.min(read.endedAt, to) - Math.max(read.startedAt, from);
    if (overlapMs > 0) {
      reads.push({
        overlapMs,
        detail: `${read.method} ${read.path} ${String(read.endedAt - read.startedAt)}ms read (${String(read.bytesRead)} bytes)`,
      });
    }
  }
  for (const entry of inFlightRequests.values()) {
    const startedAt = entry.nativeReadStartedAt;
    if (startedAt !== undefined && to - startedAt >= SLOW_NATIVE_READ_MS) {
      reads.push({
        overlapMs: to - Math.max(startedAt, from),
        detail: `${entry.method} ${routeClass(entry.path)} ${String(to - startedAt)}ms pending read`,
      });
    }
  }
  return reads.length > 0
    ? reads
        .toSorted((a, b) => b.overlapMs - a.overlapMs)
        .slice(0, 4)
        .map((read) => read.detail)
        .join("; ")
    : undefined;
}

/** Rolling log of the last N proxied requests — dumped on first ECONNREFUSED. */
const recentRequests: RecentRequest[] = [];
const RECENT_REQUESTS_MAX = 20;

function trackRequest(method: string, path: string): void {
  recentRequests.push({ method, path, ts: Date.now() });
  if (recentRequests.length > RECENT_REQUESTS_MAX) {
    recentRequests.shift();
  }
}

/**
 * Compact one-line summary of the recent-request ring buffer for logging.
 * Keeps the last few entries (newest last) as `METHOD path (Nms ago)` and
 * prefixes a `+N older` count, so a crash dump is a readable line instead of a
 * giant nested array.
 */
export function summarizeRecentRequests(): string {
  if (recentRequests.length === 0) {
    return "none";
  }
  const now = Date.now();
  const shown = recentRequests.slice(-4);
  const older = recentRequests.length - shown.length;
  const parts = shown.map(
    (r) => `${r.method} ${r.path} (${String(now - r.ts)}ms ago)`,
  );
  return `${older > 0 ? `+${String(older)} older, ` : ""}${parts.join(", ")}`;
}

/**
 * Last time Next.js answered a proxied request (0 = never in this process).
 * Tells a Next.js crash (it was serving, now refuses connections) apart from a
 * request that arrived while the node was still booting (health probes from the
 * deploy script / Caddy hit /robots.txt seconds after the container starts).
 */
let lastUpstreamOkAt = 0;

const inFlightRequests = new Map<symbol, RecentRequest>();

export function summarizeInFlightRequests(): string {
  const shown: string[] = [];
  const now = Date.now();
  for (const { method, path, ts } of inFlightRequests.values()) {
    shown.push(`${method} ${sanitizeRoutePath(path)} (${String(now - ts)}ms)`);
    if (shown.length === 8) {
      break;
    }
  }
  const remaining = inFlightRequests.size - shown.length;
  return shown.length === 0
    ? "none"
    : `${shown.join(", ")}${remaining > 0 ? `, +${String(remaining)} more` : ""}`;
}

// Caddy can replay a 504 for GET/HEAD until we commit upstream headers.
const PAGE_RENDER_TIMEOUT_MS = 30_000;
const COLD_DEV_PAGE_RENDER_TIMEOUT_MS = 60_000;
// Long-running endpoint calls retain the app's own deadline.
const PROXY_REQUEST_TIMEOUT_MS = 600_000;
const NON_PAGE_PATH =
  /^\/(?:api|_next|_ha|(?:(?:[a-z]{2}-[a-z]+)\/)?(?:media|uploads?|streams?|streaming|ws|static|images))(?:\/|$)/i;
const ASSET_EXTENSION =
  /\.(?:avif|webp|png|jpe?g|gif|svg|ico|bmp|tiff?|mp[34]|m4[av]|webm|mov|avi|mkv|wav|aac|flac|og[agv]|opus|m3u8|mpd|m4s|ts|vtt|pdf|woff2?|ttf|otf|eot|css|js|map|xml|txt|json|gz|zip|md)$/i;

function hopByHopHeaders(connection: string | null | undefined): Set<string> {
  return new Set([
    "connection",
    "keep-alive",
    "proxy-authenticate",
    "proxy-authorization",
    "proxy-connection",
    "te",
    "trailer",
    "transfer-encoding",
    "upgrade",
    ...(connection
      ?.toLowerCase()
      .split(",")
      .map((name) => name.trim()) ?? []),
  ]);
}

function isPageRender(req: Request, pathname: string): boolean {
  return (
    (req.method === "GET" || req.method === "HEAD") &&
    !NON_PAGE_PATH.test(pathname) &&
    !ASSET_EXTENSION.test(pathname) &&
    !req.headers.has("upgrade") &&
    !req.headers.has("range") &&
    !req.headers.get("accept")?.toLowerCase().includes("text/event-stream")
  );
}

interface HttpProxyContext {
  nextPort: number;
  peerAddress?: string;
  isRendererReady?: () => boolean;
  isDevSsrPriming?: () => boolean;
  pageRenderTimeoutMs?: number;
  databaseReadiness?: (requireReady?: boolean) => Promise<AbortSignal>;
  logger: EndpointLogger;
  /** True once the server is stopping — suppresses retries and expected errors. */
  isShuttingDown: () => boolean;
}

const EDGE_PEER_REFRESH_MS = 15_000;
let edgePeerRefreshAt = 0;
let edgePeers: ReadonlySet<string> = new Set();

function haEdgePeers(): ReadonlySet<string> {
  const now = Date.now();
  if (now >= edgePeerRefreshAt) {
    edgePeerRefreshAt = now + EDGE_PEER_REFRESH_MS;
    // Both app containers share the private caddy_internal network with this alias.
    void lookup("caddy", { all: true }).then(
      (addresses) => {
        edgePeers = new Set(addresses.map(({ address }) => address));
        return edgePeers;
      },
      () => {
        edgePeers = new Set();
        return edgePeers;
      },
    );
  }
  return edgePeers;
}

/**
 * Proxy a non-WebSocket request to the internal Next.js server.
 *
 * Idempotent methods retry with backoff across an ECONNREFUSED window (Next.js
 * restarting); non-idempotent methods return 503 immediately so their bodies are
 * never buffered across a retry. Returns the (streamed) upstream response, or a
 * loading page once retries are exhausted.
 */
export async function handleHttpProxy(
  req: Request,
  ctx: HttpProxyContext,
): Promise<Response> {
  const url = new URL(req.url);
  const response = await forwardHttpRequest(req, url, ctx);
  if (
    response.status < 500 ||
    !isToolsDocument(req, url.pathname) ||
    response.headers.get("content-type")?.toLowerCase().includes("text/html")
  ) {
    return response;
  }
  const headers = new Headers(toolsDocumentHeaders);
  for (const name of [REQUEST_ID_HEADER_NAME, "retry-after", "server-timing"]) {
    const value = response.headers.get(name);
    if (value) {
      headers.set(name, value);
    }
  }
  for (const cookie of response.headers.getSetCookie()) {
    headers.append("set-cookie", cookie);
  }
  await response.body?.cancel();
  return new Response(
    req.method === "HEAD"
      ? null
      : toolsDocumentHtml(toolsDocumentLocale(url.pathname)),
    {
      status: response.status,
      headers,
    },
  );
}

function endTracking(inFlight: symbol): void {
  const entry = inFlightRequests.get(inFlight);
  inFlightRequests.delete(inFlight);
  if (entry && (entry.bytes ?? 0) >= LARGE_RESPONSE_BYTES) {
    const endedAt = Date.now();
    finishedLargeResponses.push({ ...entry, endedAt });
    while (
      finishedLargeResponses.length > 0 &&
      (finishedLargeResponses[0]?.endedAt ?? endedAt) <
        endedAt - LARGE_RESPONSE_KEEP_MS
    ) {
      finishedLargeResponses.shift();
    }
    if (finishedLargeResponses.length > 20) {
      finishedLargeResponses.shift();
    }
  }
}

/**
 * On first ECONNREFUSED, dump recent request history. Before Next.js has ever
 * answered, this is the boot window (it never went down); that is reported
 * separately so a real crash stays an unambiguous signal. Both carry uptime.
 */
function logFirstRefusal(
  logger: EndpointLogger,
  requestId: string,
  path: string,
  method: string,
): void {
  if (lastUpstreamOkAt === 0) {
    logger.warn("[Proxy] Request arrived before Next.js was up", {
      requestId,
      path,
      method,
      uptime: Math.floor(process.uptime()),
      recent: summarizeRecentRequests(),
    });
  } else {
    logger.error("[Proxy] Next.js went down before crash", {
      requestId,
      path,
      method,
      uptime: Math.floor(process.uptime()),
      lastUpstreamOkMsAgo: Date.now() - lastUpstreamOkAt,
      recent: summarizeRecentRequests(),
    });
  }
}

interface UpstreamHeadersReport {
  logger: EndpointLogger;
  req: Request;
  url: URL;
  requestId: string;
  retryRequestId: string | undefined;
  attempt: number;
  status: number;
  /** Response headers already stripped of hop-by-hop entries. Mutated. */
  headers: Headers;
  isApi: boolean;
  isSourceScript: boolean;
  nextPort: number;
  proxyStartMs: number;
  previousUpstreamResponseAt: number;
  transport: "native-fetch" | "node-http";
}

/**
 * Shared by both upstream transports: logs an upstream HTTP failure, the
 * "answered after retry" line, and adds the request id / proxy timing headers.
 */
function finishUpstreamHeaders(r: UpstreamHeadersReport): void {
  const { logger, req, url, requestId, status, headers } = r;
  const responseContentType = headers.get("content-type") ?? undefined;
  const unexpectedApiNotFound =
    status === 404 &&
    r.isApi &&
    req.headers.get("accept")?.includes("application/json") &&
    responseContentType?.includes("text/html");
  const unexpectedSourceResponse =
    r.isSourceScript &&
    (status >= 400 ||
      (status >= 200 &&
        status < 300 &&
        responseContentType?.includes("text/html")));
  if (status >= 500 || unexpectedApiNotFound || unexpectedSourceResponse) {
    const retryAfter = headers.get("retry-after");
    const leadFailurePhase = readLeadFailureTimingHeader(
      headers.get("server-timing"),
    );
    const upstreamRequestIdMatched =
      headers.get(REQUEST_ID_HEADER_NAME) === requestId;
    logger.error("[Proxy] Upstream returned an HTTP failure", {
      requestId,
      path: sanitizeRoutePath(url.pathname),
      method: req.method,
      status,
      transport: r.transport,
      failureKind:
        status >= 500
          ? "server-status"
          : unexpectedApiNotFound
            ? "html-api-not-found"
            : "source-script-response",
      upstreamRequestIdMatched,
      upstreamRequestIdPresent: headers.has(REQUEST_ID_HEADER_NAME),
      requestKind: r.isApi
        ? "api"
        : r.isSourceScript
          ? "source-script"
          : req.headers.get("rsc") === "1"
            ? "flight"
            : req.headers.get("sec-fetch-dest") === "document"
              ? "document"
              : "other",
      contentType: responseContentType,
      leadFailurePhase,
      upstreamFailureBoundary: leadFailurePhase
        ? "lead-middleware"
        : upstreamRequestIdMatched
          ? "correlated-upstream-response"
          : "uncorrelated-upstream-response",
      elapsedMs: lastUpstreamOkAt - r.proxyStartMs,
      previousUpstreamResponseAgeMs:
        r.previousUpstreamResponseAt > 0
          ? lastUpstreamOkAt - r.previousUpstreamResponseAt
          : undefined,
      retryAfterSeconds:
        retryAfter && /^\d{1,6}$/.test(retryAfter)
          ? Number(retryAfter)
          : undefined,
      targetPort: r.nextPort,
    });
  }
  if (r.retryRequestId) {
    logger.info("[Proxy] Upstream answered after retry", {
      requestId: r.retryRequestId,
      path: url.pathname,
      method: req.method,
      retries: r.attempt,
      status,
      elapsedMs: lastUpstreamOkAt - r.proxyStartMs,
    });
  }
  if (
    (r.isApi ||
      r.isSourceScript ||
      (status >= 500 && isToolsDocument(req, url.pathname))) &&
    !headers.has(REQUEST_ID_HEADER_NAME)
  ) {
    headers.set(REQUEST_ID_HEADER_NAME, requestId);
  }
  if (
    (r.isApi ||
      r.isSourceScript ||
      url.pathname.startsWith("/_next/static/")) &&
    readProxyTimingHeader(headers.get("server-timing")) === null
  ) {
    headers.append("server-timing", proxyTimingHeader("upstream-response"));
  }
}

interface FetchUpstreamArgs {
  req: Request;
  url: URL;
  nextPort: number;
  logger: EndpointLogger;
  isShuttingDown: () => boolean;
  requestId: string;
  outHeaders: Record<string, string>;
  db: AbortSignal | undefined;
  attempt: number;
  retryRequestId: string | undefined;
  proxyStartMs: number;
  timeoutMs: number;
  isApi: boolean;
  isSourceScript: boolean;
  upstreamTimeout: (phase: "response-headers") => Response;
  clientClosed: () => Response;
  /** Called with the error code when the connection was refused (retry). */
  onRefused: (code: string) => void;
}

function isConnectionRefused(error: Error): boolean {
  const code = "code" in error ? String(error.code) : "";
  return code === "ECONNREFUSED" || code === "ConnectionRefused";
}

/**
 * GET/HEAD passthrough via native fetch. Large known-length bodies are the
 * native stream itself (zero JS per chunk); smaller or chunked bodies go
 * through a pull-based wrapper so bytes and mid-body failures stay visible.
 * Headers and framing
 * (content-length, content-range, content-encoding) are preserved byte for byte:
 * `decompress: false` stops Bun from inflating the body while keeping the
 * encoding header, and redirects are the client's business.
 *
 * Returns the response, or null when the upstream refused the connection and
 * the caller should retry with backoff.
 */
async function fetchUpstream(a: FetchUpstreamArgs): Promise<Response | null> {
  const { req, url, logger, requestId } = a;
  if (req.signal.aborted) {
    return a.clientClosed();
  }
  const controller = new AbortController();
  let early: Response | undefined;
  let headersReceived = false;
  const abortWith = (response: Response): void => {
    if (early === undefined && !headersReceived) {
      early = response;
      controller.abort();
    }
  };
  const onDatabaseLoss = (): void => {
    abortWith(databaseUnavailable(requestId));
  };
  const onClientClose = (): void => {
    abortWith(a.clientClosed());
  };
  const timeoutHandle = setTimeout(() => {
    abortWith(a.upstreamTimeout("response-headers"));
  }, a.timeoutMs);
  const detach = (): void => {
    a.db?.removeEventListener("abort", onDatabaseLoss);
    req.signal.removeEventListener("abort", onClientClose);
    clearTimeout(timeoutHandle);
  };
  a.db?.addEventListener("abort", onDatabaseLoss, { once: true });
  req.signal.addEventListener("abort", onClientClose, { once: true });

  const inFlight = Symbol();
  inFlightRequests.set(inFlight, {
    method: req.method,
    path: url.pathname,
    ts: Date.now(),
  });
  // GET/HEAD forward no body: drop a stray content-length.
  const headers = Object.fromEntries(
    Object.entries(a.outHeaders).filter(([name]) => name !== "content-length"),
  );

  let upstream: Response;
  try {
    // oxlint-disable-next-line restricted/no-raw-fetch -- reverse-proxy transport to the internal Next.js server, not an endpoint call
    upstream = await fetch(
      `http://127.0.0.1:${String(a.nextPort)}${url.pathname}${url.search}`,
      {
        method: req.method,
        headers,
        redirect: "manual",
        decompress: false,
        // Fresh connection per request: same stale keep-alive reasoning as the
        // Node pipe (`agent: false`).
        keepalive: false,
        signal: controller.signal,
      },
    );
  } catch (error) {
    detach();
    endTracking(inFlight);
    if (early !== undefined) {
      return early;
    }
    const err = parseError(error);
    const refused = error instanceof Error && isConnectionRefused(error);
    const shuttingDown = a.isShuttingDown();
    if (refused && !shuttingDown) {
      if (a.attempt === 0) {
        logFirstRefusal(logger, requestId, url.pathname, req.method);
      }
      a.onRefused("ECONNREFUSED");
      return null;
    }
    if (!shuttingDown) {
      logger.error("[Proxy] Server unreachable", {
        requestId,
        errorCode: refused ? "ECONNREFUSED" : "UNKNOWN",
        error: err.message,
        path: url.pathname,
        method: req.method,
        elapsedMs: Date.now() - a.proxyStartMs,
      });
    }
    return new Response("Bad Gateway", {
      status: 502,
      headers: {
        [REQUEST_ID_HEADER_NAME]: requestId,
        "server-timing": proxyTimingHeader("upstream-unavailable"),
      },
    });
  }
  headersReceived = true;
  detach();
  // Bun's fetch body does not close the connection when the reader is
  // cancelled (the upstream keeps streaming into a native buffer); only the
  // abort signal does. The client leaving mid-body must abort the fetch.
  req.signal.addEventListener("abort", () => controller.abort(), {
    once: true,
  });

  const status = upstream.status;
  const tracked = inFlightRequests.get(inFlight);
  const declaredLength = Number(upstream.headers.get("content-length"));
  if (tracked) {
    tracked.bytes = 0;
    tracked.contentLength =
      Number.isSafeInteger(declaredLength) && declaredLength > 0
        ? declaredLength
        : undefined;
  }
  const previousUpstreamResponseAt = lastUpstreamOkAt;
  lastUpstreamOkAt = Date.now();
  const resHeaders = new Headers();
  const hop = hopByHopHeaders(upstream.headers.get("connection"));
  upstream.headers.forEach((value, key) => {
    // Set-Cookie is appended entry by entry below (forEach may fold it).
    if (!hop.has(key) && key !== "set-cookie") {
      resHeaders.append(key, value);
    }
  });
  for (const cookie of upstream.headers.getSetCookie()) {
    resHeaders.append("set-cookie", cookie);
  }
  finishUpstreamHeaders({
    logger,
    req,
    url,
    requestId,
    retryRequestId: a.retryRequestId,
    attempt: a.attempt,
    status,
    headers: resHeaders,
    isApi: a.isApi,
    isSourceScript: a.isSourceScript,
    nextPort: a.nextPort,
    proxyStartMs: a.proxyStartMs,
    previousUpstreamResponseAt,
    transport: "native-fetch",
  });

  if (
    req.method === "HEAD" ||
    status === 204 ||
    status === 205 ||
    status === 304 ||
    upstream.body === null
  ) {
    // Fetch responses with these statuses reject a non-null body.
    endTracking(inFlight);
    await upstream.body?.cancel();
    return new Response(null, { status, headers: resHeaders });
  }

  if (
    Number.isSafeInteger(declaredLength) &&
    declaredLength >= PASSTHROUGH_DIRECT_BYTES
  ) {
    // Native stream straight to the client. Bytes cannot be counted without
    // touching the chunks, so the entry records the declared length once, as a
    // large response, for the event-loop lag diagnostics.
    if (tracked) {
      tracked.bytes = declaredLength;
      tracked.passthrough = true;
    }
    endTracking(inFlight);
    return new Response(upstream.body, { status, headers: resHeaders });
  }

  const reader = upstream.body.getReader();
  let finished = false;
  const stream = new ReadableStream<Uint8Array>(
    {
      // Pull-based with a zero high-water mark: the next upstream chunk is
      // only read when the client has drained the previous one.
      async pull(streamController): Promise<void> {
        const startedAt = Date.now();
        if (tracked) {
          tracked.nativeReadStartedAt = startedAt;
        }
        let bytesRead = 0;
        try {
          const { done, value } = await reader.read();
          // cancel() can run while this pull awaits the upstream.
          if (finished) {
            return;
          }
          if (done) {
            streamController.close();
            finished = true;
            endTracking(inFlight);
            return;
          }
          if (tracked) {
            tracked.bytes = (tracked.bytes ?? 0) + value.byteLength;
          }
          bytesRead = value.byteLength;
          streamController.enqueue(value);
        } catch (error) {
          if (finished) {
            return;
          }
          finished = true;
          endTracking(inFlight);
          // Upstream died mid-body: the browser gets a truncated response
          // with the upstream status (client-side ChunkLoadError / failed
          // resource), so the proxy must say why.
          const err = parseError(error);
          logger.error("[Proxy] Upstream response failed mid-body", {
            requestId,
            path: url.pathname,
            method: req.method,
            status,
            transport: "native-fetch",
            clientAborted: req.signal.aborted,
            error: err.message,
            errorCode:
              error instanceof Error && "code" in error
                ? String(error.code)
                : undefined,
            elapsedMs: Date.now() - a.proxyStartMs,
          });
          streamController.error(error);
        } finally {
          if (tracked) {
            delete tracked.nativeReadStartedAt;
            const endedAt = Date.now();
            if (endedAt - startedAt >= SLOW_NATIVE_READ_MS) {
              recentNativeReads.push({
                method: tracked.method,
                path: routeClass(tracked.path),
                startedAt,
                endedAt,
                bytesRead,
              });
              if (recentNativeReads.length > MAX_RECENT_NATIVE_READS) {
                recentNativeReads.shift();
              }
            }
          }
        }
      },
      async cancel(reason): Promise<void> {
        if (finished) {
          return;
        }
        finished = true;
        endTracking(inFlight);
        // The browser went away: stop reading from Next.js.
        logger.debug("[Proxy] Client closed response mid-body", {
          requestId,
          path: sanitizeRoutePath(url.pathname),
          method: req.method,
          status,
          reason: String(reason),
          elapsedMs: Date.now() - a.proxyStartMs,
        });
        controller.abort();
        await reader.cancel(reason).catch(() => undefined);
      },
    },
    { highWaterMark: 0 },
  );
  return new Response(stream, { status, headers: resHeaders });
}

async function forwardHttpRequest(
  req: Request,
  url: URL,
  ctx: HttpProxyContext,
): Promise<Response> {
  const { nextPort, logger, isShuttingDown } = ctx;
  const isApi = url.pathname.startsWith("/api/");
  const isSourceScript =
    url.pathname.startsWith("/src/") &&
    req.headers.get("sec-fetch-dest") === "script";
  const clientRequestId = req.headers.get(REQUEST_ID_HEADER_NAME);
  const requestId =
    clientRequestId && /^[A-Za-z0-9_-]{8,64}$/.test(clientRequestId)
      ? clientRequestId
      : mintRequestId();
  // The readiness companion uses robots.txt to check the renderer independently.
  const readiness =
    ctx.databaseReadiness ??
    (serverSystemEnv.HA_DB_ADMISSION ? databaseAdmission : undefined);
  const strictProbe = url.pathname === "/_ha/ready";
  const trustedPeers =
    serverSystemEnv.HA_DB_ADMISSION && (isApi || strictProbe)
      ? haEdgePeers()
      : undefined;
  const db =
    url.pathname === "/robots.txt" ? undefined : await readiness?.(strictProbe);
  if (
    (strictProbe || url.pathname === "/robots.txt") &&
    ctx.isRendererReady?.() === false
  ) {
    return new Response(
      req.method === "HEAD" ? null : "Renderer unavailable\n",
      {
        status: 503,
        headers: {
          "cache-control": "no-store",
          "retry-after": "1",
          "x-ha-readiness": "v1-renderer-unavailable",
        },
      },
    );
  }
  if (db?.aborted) {
    return databaseUnavailable(requestId);
  }
  if (db && strictProbe) {
    return new Response("ready\n", {
      headers: { "cache-control": "no-store", "x-ha-readiness": "v1-ready" },
    });
  }
  const clientIp =
    req.headers.get("x-forwarded-for") ??
    req.headers.get("x-real-ip") ??
    "127.0.0.1";
  const outHeaders: Record<string, string> = {};
  const requestHopHeaders = hopByHopHeaders(req.headers.get("connection"));
  req.headers.forEach((value, key) => {
    if (!requestHopHeaders.has(key)) {
      outHeaders[key] = value;
    }
  });
  outHeaders[REQUEST_ID_HEADER_NAME] = requestId;
  // The HTTP proxy owns this diagnostic. Only carry the cookie state, never
  // its value, so a middleware refusal can locate the forwarding boundary.
  delete outHeaders[TELEMETRY_PROXY_COOKIE_HEADER];
  if (isApi && getVisitorTelemetryEndpoint(req.method, url.pathname)) {
    const cookie = req.headers.get("cookie");
    const hasLeadCookie = cookie
      ?.split(";")
      .some((pair) => pair.trimStart().startsWith(`${LEAD_ID_COOKIE_NAME}=`));
    outHeaders[TELEMETRY_PROXY_COOKIE_HEADER] =
      cookie === null
        ? "absent"
        : !Object.hasOwn(outHeaders, "cookie")
          ? "removed"
          : hasLeadCookie
            ? "forwarded-lead"
            : "forwarded-without-lead";
  }
  delete outHeaders[HTTP_CALLER_ADDRESS_HEADER];
  if (isApi && trustedPeers) {
    outHeaders[HTTP_CALLER_ADDRESS_HEADER] = proxyCallerAddress(
      req.headers,
      normalizeClientIp(ctx.peerAddress),
      trustedPeers,
    );
  }
  outHeaders["host"] = `127.0.0.1:${String(nextPort)}`;
  outHeaders["x-forwarded-for"] = clientIp;
  // Keep what an upstream TLS edge (Caddy) already set: this proxy only sees
  // plain http, so overwriting the proto made every middleware redirect on a
  // same-port node (HA S2) point to http:// instead of https://.
  outHeaders["x-forwarded-proto"] =
    req.headers.get("x-forwarded-proto") ?? url.protocol.replace(":", "");
  // Forward the original public host so Nitro builds redirect URLs using the
  // proxy port (e.g. 3000) rather than the internal Vite port (3100).
  outHeaders["x-forwarded-host"] =
    req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? url.host;

  // Only idempotent methods get retry logic. Non-idempotent methods are proxied
  // fire-and-forget (no body buffering, no retry on ECONNREFUSED).
  const isRead = req.method === "GET" || req.method === "HEAD";
  const isIdempotent = isRead || req.method === "OPTIONS";
  const PROXY_RETRY_DELAYS = isIdempotent ? [500, 1000, 2000, 4000, 8000] : [];

  let lastProxyError: string | undefined;
  let retryRequestId: string | undefined;
  const proxyStartMs = Date.now();
  trackRequest(req.method, url.pathname);
  const pageRender = !isSourceScript && isPageRender(req, url.pathname);
  const coldDevRender = pageRender && ctx.isDevSsrPriming?.() === true;
  const pageRenderBudgetMs = pageRender
    ? (ctx.pageRenderTimeoutMs ??
      (coldDevRender
        ? COLD_DEV_PAGE_RENDER_TIMEOUT_MS
        : PAGE_RENDER_TIMEOUT_MS))
    : undefined;
  const pageDeadline =
    pageRenderBudgetMs === undefined
      ? undefined
      : performance.now() + pageRenderBudgetMs;
  const remainingPageTime = (): number =>
    pageDeadline === undefined
      ? Infinity
      : Math.max(0, pageDeadline - performance.now());
  const upstreamTimeout = (
    phase: "retry-budget" | "connect" | "response-headers" = "retry-budget",
  ): Response => {
    if (!isShuttingDown()) {
      const now = Date.now();
      logger.error("[Proxy] Upstream request timed out", {
        requestId,
        path: sanitizeRoutePath(url.pathname),
        method: req.method,
        phase,
        transport: isRead ? "native-fetch" : "node-http",
        rendererReady: ctx.isRendererReady?.(),
        attemptError: lastProxyError,
        pageRenderBudgetMs,
        coldDevRender,
        clientAborted: req.signal.aborted,
        targetPort: nextPort,
        elapsedMs: now - proxyStartMs,
        previousUpstreamResponseAgeMs:
          lastUpstreamOkAt > 0 ? now - lastUpstreamOkAt : null,
        inFlightCount: inFlightRequests.size,
      });
    }
    return new Response(req.method === "HEAD" ? null : "Gateway Timeout", {
      status: 504,
      headers: {
        [REQUEST_ID_HEADER_NAME]: requestId,
        "server-timing": proxyTimingHeader("upstream-timeout"),
      },
    });
  };
  const clientClosed = (): Response => {
    logger.info("[Proxy] Client closed before response headers", {
      requestId,
      path: sanitizeRoutePath(url.pathname),
      method: req.method,
      elapsedMs: Date.now() - proxyStartMs,
    });
    return new Response(null, {
      status: 499,
      headers: { [REQUEST_ID_HEADER_NAME]: requestId },
    });
  };

  // Bun's internal idle timeout can fire mid-stream and truncate the body before
  // all bytes reach the proxy. Buffer multipart (file uploads) and JSON bodies
  // (large sync payloads) upfront so Bun fully receives them before we open the
  // proxy connection. Safe for non-idempotent POSTs (no retry).
  let bufferedBody: Buffer | null = null;
  const contentType = req.headers.get("content-type") ?? "";
  const shouldBufferBody =
    contentType.includes("multipart/form-data") ||
    contentType.includes("application/json");
  if (!isIdempotent && shouldBufferBody && req.body) {
    const bodyReadFailed = (clientDisconnected: boolean): Response =>
      new Response(clientDisconnected ? null : "Request body read failed", {
        status: clientDisconnected ? 499 : 400,
        headers: {
          [REQUEST_ID_HEADER_NAME]: requestId,
          "server-timing": proxyTimingHeader("request-body-read-failed"),
        },
      });
    const bodyStartedAt = Date.now();
    let receivedBytes = 0;
    let firstChunkAt: number | undefined;
    let lastChunkAt: number | undefined;
    const countedBody = req.body.pipeThrough(
      new TransformStream<Uint8Array, Uint8Array>({
        transform(chunk, controller): void {
          const now = Date.now();
          firstChunkAt ??= now;
          lastChunkAt = now;
          receivedBytes += chunk.byteLength;
          controller.enqueue(chunk);
        },
      }),
    );
    try {
      bufferedBody = Buffer.from(await new Response(countedBody).arrayBuffer());
    } catch (error) {
      const failedAt = Date.now();
      const clientDisconnected = req.signal.aborted;
      const bodyMetadata = {
        requestId,
        path: sanitizeRoutePath(url.pathname),
        method: req.method,
        contentLength: req.headers.get("content-length"),
        clientDisconnected,
        error: parseError(error).message,
        elapsedMs: failedAt - proxyStartMs,
        refusalDetail: {
          receivedBytes,
          firstChunkAfterMs:
            firstChunkAt === undefined ? null : firstChunkAt - bodyStartedAt,
          lastChunkBeforeFailureMs:
            lastChunkAt === undefined ? null : failedAt - lastChunkAt,
        },
      };
      if (clientDisconnected) {
        logger.info(
          OperationalOutcome.PROXY_CLIENT_DISCONNECTED_BODY,
          bodyMetadata,
        );
      } else {
        logger.error("[Proxy] Failed to read request body", bodyMetadata);
      }
      return bodyReadFailed(clientDisconnected);
    }
    const advertisedLength = req.headers.get("content-length");
    if (
      advertisedLength !== null &&
      Number(advertisedLength) !== bufferedBody.length
    ) {
      const clientDisconnected = req.signal.aborted;
      const mismatchMetadata = {
        requestId,
        path: sanitizeRoutePath(url.pathname),
        method: req.method,
        advertisedLength,
        receivedBytes: bufferedBody.length,
        clientDisconnected,
        elapsedMs: Date.now() - proxyStartMs,
      };
      if (clientDisconnected) {
        logger.info(
          OperationalOutcome.PROXY_CLIENT_DISCONNECTED_BODY,
          mismatchMetadata,
        );
      } else {
        logger.error(
          "[Proxy] Request body length differs from Content-Length",
          mismatchMetadata,
        );
      }
      return bodyReadFailed(clientDisconnected);
    }
    outHeaders["content-length"] = String(bufferedBody.length);
  }

  for (let attempt = 0; attempt <= PROXY_RETRY_DELAYS.length; attempt++) {
    if (isRead && req.signal.aborted) {
      return clientClosed();
    }
    if (db?.aborted) {
      return databaseUnavailable(requestId);
    }
    const remainingMs = remainingPageTime();
    if (remainingMs === 0) {
      return upstreamTimeout();
    }
    // GET/HEAD: native fetch passthrough (backpressured, unbuffered body).
    // Every other method keeps the Node http pipe below.
    const passthroughResult = isRead
      ? await fetchUpstream({
          req,
          url,
          nextPort,
          logger,
          isShuttingDown,
          requestId,
          outHeaders,
          db,
          attempt,
          retryRequestId,
          proxyStartMs,
          timeoutMs: Math.min(Math.ceil(remainingMs), PROXY_REQUEST_TIMEOUT_MS),
          isApi,
          isSourceScript,
          upstreamTimeout,
          clientClosed,
          onRefused: (code): void => {
            lastProxyError = code;
            if (attempt === 0) {
              retryRequestId = requestId;
            }
          },
        })
      : undefined;
    const proxyResult =
      passthroughResult !== undefined
        ? passthroughResult
        : await new Promise<Response | null>((resolve) => {
            let settled = false;
            let headersReceived = false;
            let connected = false;
            const inFlight = Symbol();
            inFlightRequests.set(inFlight, {
              method: req.method,
              path: url.pathname,
              ts: Date.now(),
            });
            const stopTracking = (): void => {
              endTracking(inFlight);
            };
            // settle() wraps resolve() with a guard so the timeout and the normal
            // response path can't both resolve the Promise.
            const settle = (result: Response | null): void => {
              if (settled) {
                return;
              }
              settled = true;
              if (!headersReceived) {
                stopTracking();
              }
              clearTimeout(timeoutHandle);
              req.signal.removeEventListener("abort", onClientAbort);
              // oxlint-disable-next-line promise/no-multiple-resolved -- `settled` guard prevents double-resolve; static analysis can't track it
              resolve(result);
            };
            const timeoutHandle = setTimeout(
              () => {
                settle(
                  upstreamTimeout(connected ? "response-headers" : "connect"),
                );
                proxyReq.destroy();
              },
              Math.min(Math.ceil(remainingMs), PROXY_REQUEST_TIMEOUT_MS),
            );
            const proxyReq = http.request(
              {
                hostname: "127.0.0.1",
                port: nextPort,
                path: `${url.pathname}${url.search}`,
                method: req.method,
                headers: outHeaders,
                // Disable keep-alive pooling: each proxy request gets a fresh TCP connection.
                // With keep-alive (the Node default), the proxy reuses idle sockets; when
                // Vite's keepAliveTimeout closes a socket on its end, the next reuse attempt
                // gets ECONNRESET before the request is even sent. A fresh connection per
                // request is marginally slower but eliminates this entire failure class.
                agent: false,
              },
              (proxyRes) => {
                if (settled) {
                  proxyRes.destroy();
                  return;
                }
                headersReceived = true;
                const tracked = inFlightRequests.get(inFlight);
                const declaredLength = Number(
                  proxyRes.headers["content-length"],
                );
                if (tracked) {
                  tracked.bytes = 0;
                  tracked.contentLength =
                    Number.isSafeInteger(declaredLength) && declaredLength > 0
                      ? declaredLength
                      : undefined;
                }
                proxyRes.once("end", stopTracking);
                proxyRes.once("close", stopTracking);
                proxyRes.once("error", stopTracking);
                const previousUpstreamResponseAt = lastUpstreamOkAt;
                lastUpstreamOkAt = Date.now();
                const status = proxyRes.statusCode ?? 200;
                // Use Headers so Set-Cookie entries are appended individually (joining
                // multiple Set-Cookie with ", " breaks them).
                const resHeaders = new Headers();
                // Node has already parsed the upstream framing. Bun frames the
                // outgoing stream using its own connection and protocol.
                const responseHopHeaders = hopByHopHeaders(
                  proxyRes.headers.connection,
                );
                for (const [key, value] of Object.entries(proxyRes.headers)) {
                  if (value === undefined || responseHopHeaders.has(key)) {
                    continue;
                  }
                  if (Array.isArray(value)) {
                    for (const v of value) {
                      resHeaders.append(key, v);
                    }
                  } else {
                    resHeaders.set(key, value);
                  }
                }
                finishUpstreamHeaders({
                  logger,
                  req,
                  url,
                  requestId,
                  retryRequestId,
                  attempt,
                  status,
                  headers: resHeaders,
                  isApi,
                  isSourceScript,
                  nextPort,
                  proxyStartMs,
                  previousUpstreamResponseAt,
                  transport: "node-http",
                });

                if (status === 204 || status === 205 || status === 304) {
                  // Fetch responses with these statuses reject a non-null body.
                  proxyRes.resume();
                  settle(new Response(null, { status, headers: resHeaders }));
                  return;
                }

                // Stream the raw (possibly compressed) body straight to the browser.
                // `downstreamClosed`: the browser cancelled the body (navigation,
                // closed tab, aborted fetch). Enqueueing after that throws
                // ERR_INVALID_STATE "Controller is already closed", which used to
                // surface as a fake "[Proxy] Upstream response failed mid-body"
                // (2026-11-15 00:21, /en-US/story) while Next.js was fine.
                let downstreamClosed = false;
                const stream = new ReadableStream({
                  start(controller): void {
                    let finished = false;
                    proxyRes.on("data", (chunk: Buffer) => {
                      if (downstreamClosed || finished) {
                        return;
                      }
                      if (tracked) {
                        tracked.bytes = (tracked.bytes ?? 0) + chunk.length;
                      }
                      controller.enqueue(chunk);
                    });
                    proxyRes.on("end", () => {
                      if (downstreamClosed || finished) {
                        return;
                      }
                      finished = true;
                      controller.close();
                    });
                    const fail = (err: Error): void => {
                      if (downstreamClosed || finished) {
                        return;
                      }
                      finished = true;
                      // Upstream died mid-body: the browser gets a truncated
                      // response with a 200 status (shows up client-side as a
                      // ChunkLoadError / failed resource with responseStatus 200).
                      logger.error(
                        "[Proxy] Upstream response failed mid-body",
                        {
                          requestId,
                          path: url.pathname,
                          method: req.method,
                          status: proxyRes.statusCode,
                          transport: "node-http",
                          clientAborted: req.signal.aborted,
                          error: err.message,
                          errorCode:
                            "code" in err ? String(err.code) : undefined,
                          elapsedMs: Date.now() - proxyStartMs,
                        },
                      );
                      controller.error(err);
                    };
                    proxyRes.on("error", fail);
                    proxyRes.on("close", () => {
                      if (!finished && !downstreamClosed) {
                        fail(
                          new Error(
                            "Upstream closed before the response ended",
                          ),
                        );
                      }
                    });
                  },
                  cancel(reason): void {
                    downstreamClosed = true;
                    stopTracking();
                    // The browser went away: stop reading from Next.js.
                    logger.debug("[Proxy] Client closed response mid-body", {
                      requestId,
                      path: sanitizeRoutePath(url.pathname),
                      method: req.method,
                      status: proxyRes.statusCode,
                      reason: String(reason),
                      elapsedMs: Date.now() - proxyStartMs,
                    });
                    proxyRes.destroy();
                  },
                });

                settle(
                  new Response(stream, {
                    status,
                    headers: resHeaders,
                  }),
                );
              },
            );
            proxyReq.once("socket", (socket) => {
              if (socket.connecting) {
                socket.once("connect", () => {
                  connected = true;
                });
              } else {
                connected = true;
              }
            });

            proxyReq.on("error", (err) => {
              if (settled) {
                return;
              }
              const errorCode = "code" in err ? String(err.code) : undefined;
              const isConnRefused = errorCode === "ECONNREFUSED";
              const shuttingDown = isShuttingDown();
              // On ECONNREFUSED while running — signal retry via null (idempotent only).
              // Non-idempotent methods and shutdown: return 502/503 immediately.
              if (isConnRefused && !shuttingDown && isIdempotent) {
                lastProxyError = errorCode;
                // On first ECONNREFUSED, dump recent request history. Before
                // Next.js has ever answered, this is the boot window (it never went
                // down); that is reported separately so a real crash stays an
                // unambiguous signal. Both carry uptime.
                if (attempt === 0) {
                  retryRequestId = requestId;
                  logFirstRefusal(logger, requestId, url.pathname, req.method);
                }
                settle(null); // null = retry
                return;
              }
              if (isConnRefused && !shuttingDown && !isIdempotent) {
                // Non-idempotent method, server not ready — return 503 immediately so
                // the body is never buffered and the caller can retry on their own.
                logger.warn(
                  "[Proxy] Upstream unavailable for a non-retriable request",
                  {
                    requestId,
                    path: sanitizeRoutePath(url.pathname),
                    method: req.method,
                    nextEverResponded: lastUpstreamOkAt !== 0,
                    elapsedMs: Date.now() - proxyStartMs,
                  },
                );
                settle(
                  new Response("Service Unavailable", {
                    status: 503,
                    headers: {
                      "retry-after": "5",
                      [REQUEST_ID_HEADER_NAME]: requestId,
                      "server-timing": proxyTimingHeader(
                        "upstream-unavailable",
                      ),
                    },
                  }),
                );
                return;
              }
              if (!shuttingDown) {
                logger.error("[Proxy] Server unreachable", {
                  requestId,
                  errorCode: errorCode ?? "UNKNOWN",
                  error: err.message,
                  path: url.pathname,
                  method: req.method,
                  elapsedMs: Date.now() - proxyStartMs,
                });
              }
              settle(
                new Response("Bad Gateway", {
                  status: 502,
                  headers: {
                    [REQUEST_ID_HEADER_NAME]: requestId,
                    "server-timing": proxyTimingHeader("upstream-unavailable"),
                  },
                }),
              );
            });

            // Before headers there is no response body to cancel. Close the
            // renderer socket directly so its Node response emits `close` and
            // Next cancels the request signal even for a fully buffered POST.
            const onClientAbort = (): void => {
              settle(clientClosed());
              proxyReq.destroy();
            };
            if (req.signal.aborted) {
              onClientAbort();
              return;
            }
            req.signal.addEventListener("abort", onClientAbort, { once: true });

            // Send the request body upstream. Multipart and JSON bodies are
            // pre-buffered above to avoid Bun's idle timeout truncating large bodies
            // mid-stream. All other non-idempotent requests stream directly (no retry
            // means single-use is safe).
            if (bufferedBody !== null) {
              proxyReq.end(bufferedBody);
            } else if (req.body && !isIdempotent) {
              const reader = req.body.getReader();
              const pumpBody = (): void => {
                reader
                  .read()
                  .then(({ done, value }) => {
                    if (done) {
                      proxyReq.end();
                      return undefined;
                    }
                    if (!proxyReq.write(value)) {
                      // Backpressure: wait for drain before reading more.
                      proxyReq.once("drain", pumpBody);
                    } else {
                      pumpBody();
                    }
                    return undefined;
                  })
                  .catch(() => {
                    proxyReq.destroy();
                  });
              };
              pumpBody();
            } else {
              proxyReq.end();
            }
          });

    if (proxyResult !== null) {
      return proxyResult;
    }

    // Next.js not ready yet — wait before retrying (skip delay if shutting down).
    if (isShuttingDown()) {
      break;
    }
    const delay = Math.min(
      PROXY_RETRY_DELAYS[attempt] ?? 8000,
      Math.ceil(remainingPageTime()),
    );
    const mem = process.memoryUsage();
    logger.warn("[Proxy] Server not ready, retrying", {
      requestId: retryRequestId,
      path: url.pathname,
      method: req.method,
      attempt: attempt + 1,
      delayMs: delay,
      elapsedMs: Date.now() - proxyStartMs,
      lastErrorCode: lastProxyError,
      uptime: Math.floor(process.uptime()),
      nextEverResponded: lastUpstreamOkAt !== 0,
      heapUsedMb: Math.round(mem.heapUsed / 1024 / 1024),
      rssMb: Math.round(mem.rss / 1024 / 1024),
      targetPort: nextPort,
    });
    await new Promise<void>((resolve) => {
      setTimeout(resolve, delay);
    });
  }

  if (isRead && req.signal.aborted) {
    return clientClosed();
  }
  if (remainingPageTime() === 0) {
    return upstreamTimeout();
  }
  const mem = process.memoryUsage();
  logger.error("[Proxy] All retries exhausted - returning 503", {
    requestId: retryRequestId,
    path: url.pathname,
    method: req.method,
    totalElapsedMs: Date.now() - proxyStartMs,
    lastErrorCode: lastProxyError,
    uptime: Math.floor(process.uptime()),
    heapUsedMb: Math.round(mem.heapUsed / 1024 / 1024),
    rssMb: Math.round(mem.rss / 1024 / 1024),
    targetPort: nextPort,
  });
  // Loading page served when upstream Next.js is unreachable — see proxy-loading-page.ts
  return new Response(PROXY_LOADING_HTML, {
    status: 503,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "retry-after": "15",
      "cache-control": "no-store",
      [REQUEST_ID_HEADER_NAME]: requestId,
      "server-timing": proxyTimingHeader("upstream-unavailable"),
    },
  });
}
