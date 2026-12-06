/**
 * WebSocket server (+ HTTP-proxy composition).
 *
 * Single Bun.serve() on the main port that:
 *   1. Owns all WebSocket concerns in-process: the /ws upgrade, channel
 *      registry, subscribe/unsubscribe, broadcast, and the /ws/broadcast sink.
 *   2. Delegates every non-WS HTTP request to handleHttpProxy (http-proxy.ts),
 *      which reverse-proxies to Next.js on an internal port (main + offset).
 *
 * The WS concern and the web-proxy concern are separate modules; this file only
 * composes them — WS first, proxy as the fallback.
 *
 * Auth uses httpOnly cookies (token + lead_id), sent automatically because
 * cookies are scoped by domain+path, not port.
 *
 * NOTE: Bun CLI context only (dynamically imported from dev/start repositories).
 */

/// <reference types="bun-types" />

// Side-effect import: claims the emitter's relay slot (core/relay-hook). The
// emitter no longer reaches for the bridge itself, so SOMETHING in a process that
// can relay has to load it — and "runs the WS server" is exactly the set of
// processes that have a database and peers. A CLI/MCP process never imports this
// module, which is the point: no bridge, no DB, relay simply off.
import "../remote-event-bridge/repository";

import type { ServerWebSocket } from "bun";
import { z } from "zod";

import { REQUEST_ID_HEADER_NAME } from "@/env/constants";

import { coreEnv } from "../../core/env";
import type { CountryLanguage } from "../../core/i18n/core/config";
import { CountryLanguageValues } from "../../core/i18n/core/config";
import { parseError } from "../../core/utils/parse-error";
import type { JwtPayloadType } from "../../identity/auth/types";
import { verifyCrawler } from "../../identity/middleware/lead-id/verified-crawler";
import { UserPermissionRole } from "../../identity/roles/enum";
import { OperationalOutcome } from "../../logger/operational-outcomes";
import { readPageBuildId } from "../../logger/page-build-header";
import {
  logSecurityRejection,
  securityClientIp,
} from "../../logger/security-event";
import type { EndpointLogger } from "../../logger/types";
import { isWebSocketDrainActive } from "../../platforms/web/drain";
import {
  clearLocalBroadcast,
  registerLocalBroadcast,
} from "../core/local-broadcast";
import { readEdgeRequestId } from "../core/proxy-timing";
import type { AnyEndpointEventEnvelope } from "../core/structured-events";
import type {
  WsBatchEvent,
  WsConnectionData,
  WsGuestIdentityChangedFrame,
  WsWireMessage,
} from "../core/types";
import {
  parseWsClientMessage,
  WS_BROWSER_HEARTBEAT_FRAME,
  WS_BROWSER_HEARTBEAT_PARAM,
  WS_DOCUMENT_BUILD_PARAM,
  WS_SELF_HUB_PARAM,
} from "../core/types";
import {
  recordWsBroadcast,
  recordWsBroadcastPost,
  recordWsOpen,
  recordWsSubscribe,
} from "./activity";
import { handleHttpProxy } from "./http-proxy";
import { getPubSubAdapter } from "./pubsub/index";
import {
  REPLAY_TOUCH_INTERVAL_MS,
  type ReplayPrepareResult,
} from "./replay-buffer";
import {
  authenticateWsRequest,
  authorizeWsChannel,
  describeGuestLeadMismatch,
  describeSubscribeIdentity,
  describeWsUpgradeCredentials,
  describeWsUpgradeOrigin,
  isRequestedUidLinkedLead,
} from "./ws-channel-auth";
import { closeSockets, terminateStragglers } from "./ws-drain-sweep";
import {
  diagnoseWsClose,
  isAbandonedBrowserHandshake,
  isCleanIdleBrowserSleep,
  isOpenProbePong,
  recordWsBrowserHeartbeatWrite,
  recordWsPingWrite,
  shouldCloseIdleWs,
  shouldSendPeriodicWsPing,
  WS_HEARTBEAT_TIMEOUT_CODE,
  WS_HEARTBEAT_TIMEOUT_REASON,
  WS_OPEN_PING_PAYLOAD,
  WS_PERIODIC_PING_PAYLOAD,
  WS_PING_INTERVAL_MS,
} from "./ws-keepalive";
import { writeSubscriptionReplay } from "./ws-replay-write";

// ============================================================================
// CHANNEL REGISTRY (singleton)
// ============================================================================

/** All active /ws connections, keyed by channel → set of sockets */
const channels = new Map<string, Set<ServerWebSocket<WsConnectionData>>>();

/**
 * Reverse-ws connector sockets, keyed by connectorInstanceId.
 * Populated on upgrade when the ?connectorInstanceId= param is present.
 * Lets disconnect close the inbound socket immediately without waiting
 * for the remote side to close its outbound connector first.
 */
const connectorSockets = new Map<string, ServerWebSocket<WsConnectionData>>();

/**
 * Every open /ws socket (browser clients and connectors, with or without
 * channels). The deploy drain counts and closes these; the channel map alone
 * misses sockets that have not subscribed yet.
 */
const wsClients = new Set<ServerWebSocket<WsConnectionData>>();
const WS_REQUEST_ID = /^[a-z0-9-]{8,64}$/;

function closeConnectorSocket(instanceId: string): void {
  const ws = connectorSockets.get(instanceId);
  if (!ws) {
    return;
  }
  connectorSockets.delete(instanceId);
  try {
    ws.close();
  } catch {
    /* already closing */
  }
}

/**
 * True for every spelling of the loopback address. The proxy listens on "::",
 * so an IPv4 loopback peer is reported as the IPv4-mapped form
 * "::ffff:127.0.0.1"; plain "127.0.0.1" and IPv6 "::1" also occur.
 */
function isLoopbackAddress(addr: string): boolean {
  return (
    addr === "127.0.0.1" ||
    addr === "::1" ||
    addr === "::ffff:127.0.0.1" ||
    addr.startsWith("127.")
  );
}

/** RFC 6455 1012 "Service Restart": sent to every client on a clean stop. */
const WS_SERVER_RESTART_CODE = 1012;
const WS_SERVER_RESTART_REASON = "server-restart";
/** Reason sent with 1012 when a deploy drains this node (the server stays up). */
const WS_SERVER_DRAIN_REASON = "server-draining";

/**
 * Close every open /ws socket with 1012 + `reason`; returns how many. A drain
 * keeps this process's own loopback hub sockets (`keepSelfHub`): the stream
 * waiting on such a signal keeps running here until the process stops.
 */
function closeAllWsClients(reason: string, keepSelfHub = false): number {
  return closeSockets(wsClients, WS_SERVER_RESTART_CODE, reason, keepSelfHub)
    .length;
}

/** Grace for clients to finish the 1012 close handshake before termination. */
const WS_DRAIN_FORCE_AFTER_MS = 3000;

/**
 * Deploy drain sweep: 1012 to every client, then after the grace period
 * terminate whoever is still open (a client that ignores close frames must not
 * fail the deploy) and log how many, by client class and age.
 */
function sweepWsClientsForDrain(
  logger: EndpointLogger,
  onTerminated: (ws: ServerWebSocket<WsConnectionData>) => void,
): number {
  const swept = closeSockets(
    wsClients,
    WS_SERVER_RESTART_CODE,
    WS_SERVER_DRAIN_REASON,
    true,
  );
  const timer = setTimeout(() => {
    const forced = terminateStragglers(swept, wsClients, Date.now(), (ws) => {
      wsClients.delete(ws);
      onTerminated(ws);
    });
    if (forced.forced > 0) {
      logger.warn("[WS] Deploy drain force-closed unresponsive clients", {
        forced: forced.forced,
        swept: swept.length,
        byClass: forced.byClass,
        oldestAgeMs: forced.oldestAgeMs,
      });
    }
  }, WS_DRAIN_FORCE_AFTER_MS);
  // Never keep a draining process alive just for the straggler sweep.
  unrefTimer(timer);
  return swept.length;
}

/**
 * Node/Bun timers are objects with unref(). Taken as a parameter so the union
 * survives (a typed const narrows to whichever setTimeout overload the active
 * lib picked).
 */
function unrefTimer(handle: number | { unref?: () => void }): void {
  if (typeof handle === "object") {
    handle.unref?.();
  }
}

/**
 * Deliver an already-sequenced event to this process's sockets on `channel`.
 * Called by the pub/sub adapter (local publish, or the Redis relay
 * subscription) — never directly by emitters, which go through `publish` so
 * the event gets its replay seq and lands in the replay buffer.
 * A socket whose subscribe ack is still being prepared gets the event queued
 * (see syncSubscription) instead of sent.
 */

/**
 * Shape of the upgrade request headers (never their values beyond the
 * protocol tokens). Bun refuses to upgrade a request whose Connection/Upgrade
 * pair or WebSocket key/version is missing or malformed, so a refused upgrade
 * is only diagnosable from which of these the ingress forwarded.
 */
function describeUpgradeHeaders(headers: Headers): {
  connectionHasUpgrade: boolean;
  upgradeHeader: string | null;
  hasWebSocketKey: boolean;
  webSocketVersion: string | null;
  forwardedProto: string | null;
  viaPresent: boolean;
  hasForwardedFor: boolean;
} {
  const connection = headers.get("connection");
  const upgrade = headers.get("upgrade");
  return {
    connectionHasUpgrade:
      connection?.toLowerCase().includes("upgrade") ?? false,
    upgradeHeader: upgrade ? upgrade.toLowerCase().slice(0, 24) : null,
    hasWebSocketKey: headers.has("sec-websocket-key"),
    webSocketVersion: headers.get("sec-websocket-version")?.slice(0, 8) ?? null,
    forwardedProto: headers.get("x-forwarded-proto")?.slice(0, 8) ?? null,
    viaPresent: headers.has("via"),
    hasForwardedFor: headers.has("x-forwarded-for"),
  };
}

export function broadcastLocalToAll(
  channel: string,
  event: string,
  data: AnyEndpointEventEnvelope,
  seq: number,
): void {
  const subscribers = channels.get(channel);
  if (!subscribers || subscribers.size === 0) {
    return;
  }

  const message: WsWireMessage = { channel, event, data, seq };

  const sendStart = performance.now();
  let payload: string | null = null;
  for (const ws of subscribers) {
    const queue = ws.data.replayQueues?.get(channel);
    if (queue) {
      queue.push(message);
      continue;
    }
    payload ??= JSON.stringify(message);
    try {
      ws.send(payload);
    } catch {
      // Socket may be closing - silently skip
    }
  }
  if (payload !== null) {
    recordWsBroadcast(channel, payload.length, performance.now() - sendStart);
  }
}

/**
 * Publish several events (the /ws/broadcast batch body). Each goes through the
 * adapter like a single publish, so every event gets its replay seq and
 * reaches the other node in WS_PUBSUB_TYPE=redis.
 */
export function broadcastLocalBatch(events: WsBatchEvent[]): void {
  for (const e of events) {
    publish(e.channel, e.event, e.data);
  }
}

/**
 * Publish an event through the pub/sub adapter: assigns the replay seq,
 * records it for catch-up, and delivers to every node's subscribers.
 * NOTE: Route handlers should use createEndpointEmitter() from emitter.ts instead.
 */
export function publish(
  channel: string,
  event: string,
  data: AnyEndpointEventEnvelope,
): void {
  getPubSubAdapter().publish(channel, event, data);
}

/**
 * Get the number of active connections on a channel.
 */
export function getChannelSize(channel: string): number {
  return channels.get(channel)?.size ?? 0;
}

/**
 * Whether an emit on `channel` has to be published at all: a local socket
 * listens, the channel keeps a replay buffer (a client may be mid-reconnect),
 * or (Redis) another node may hold its subscribers.
 */
export function isChannelLive(channel: string): boolean {
  return getChannelSize(channel) > 0 || getPubSubAdapter().mustPublish(channel);
}

const MAX_RECONNECT_REPLAY_WRITE_REPORTS = 16;

/**
 * Answer a replay-aware subscribe: replay what the socket missed after
 * `since` (or hand out the cursor on a first subscribe), then send the
 * `subscribed` ack. Live events that arrive meanwhile are queued on the socket
 * and flushed after the replay, skipping what the replay already covered, so
 * the client sees one ordered, gap-free sequence. Authorization already ran:
 * this only ever replays a channel the socket was just admitted to.
 */
async function syncSubscription(
  ws: ServerWebSocket<WsConnectionDataWithProxy>,
  channel: string,
  since: number | undefined,
  logger: EndpointLogger,
): Promise<void> {
  const queues = (ws.data.replayQueues ??= new Map());
  if (queues.has(channel)) {
    return; // a sync for this channel is already running
  }
  const queue: WsWireMessage[] = [];
  queues.set(channel, queue);

  const adapter = getPubSubAdapter();
  let result: ReplayPrepareResult;
  let replayReadFailed = false;
  let queuedFlushed = 0;
  let writes: Awaited<ReturnType<typeof writeSubscriptionReplay>>;
  let totalSentEvents = 0;
  try {
    try {
      // The relay subscription must be live before the buffer is read, or an
      // event published in between is in neither.
      await adapter.whenSubscribed(channel);
      result = await adapter.prepareReplay(channel, since);
    } catch (err) {
      replayReadFailed = true;
      logger.warn("[WS] Replay read failed - client will refetch", {
        channel,
        since,
        error: err instanceof Error ? err.message : String(err),
      });
      result = { cursor: 0, complete: since === undefined, events: [] };
    }
    if (!ws.data.channels.has(channel)) {
      return; // unsubscribed (or closed) while the replay was read
    }

    let last = since ?? 0;
    const out: WsWireMessage[] = [];
    for (const entry of result.events) {
      if (entry.seq > last) {
        out.push({
          channel,
          event: entry.event,
          data: entry.data,
          seq: entry.seq,
        });
        last = entry.seq;
      }
    }
    const drainQueue = (): WsWireMessage[] => {
      if (queue.length === 0) {
        return [];
      }
      const pending = queue.splice(0, queue.length);
      const drained: WsWireMessage[] = [];
      for (const message of pending) {
        // seq 0 = unsequenced (older publisher): always deliver.
        if (message.seq === 0 || message.seq > last) {
          drained.push(message);
          last = Math.max(last, message.seq);
        }
      }
      queuedFlushed += drained.length;
      return drained;
    };
    const initialQueued = drainQueue();
    if (initialQueued.length > 0) {
      out.push(...initialQueued);
    }
    // "type" first: the client recognizes the ack by its prefix.
    // Keep the per-channel replay queue active across chunked replay yields so
    // live events arriving mid-flush stay strictly ordered behind replay chunks.
    writes = await writeSubscriptionReplay(
      (frame) => ws.send(frame),
      out,
      () => ({
        type: "subscribed",
        channel,
        cursor: Math.max(result.cursor, last),
        complete: result.complete,
      }),
      {
        shouldContinue: () => ws.data.channels.has(channel),
        drainQueued: drainQueue,
      },
    );
    totalSentEvents = result.events.length + queuedFlushed;
  } finally {
    queues.delete(channel);
  }
  if (!ws.data.channels.has(channel)) {
    return;
  }
  const replayWriteReports = ws.data.replayWriteReports ?? 0;
  if (
    ws.data.browserHandshake &&
    ws.data.upgradeEvidence?.clientRetried &&
    ws.data.requestId &&
    replayWriteReports < MAX_RECONNECT_REPLAY_WRITE_REPORTS
  ) {
    ws.data.replayWriteReports = replayWriteReports + 1;
    // The recovery row names this upgrade. Record the bounded write outcome
    // without channel names or event contents.
    logger.info("[WS] Reconnect subscription replay write", {
      requestId: ws.data.requestId,
      firstDropRequestId: ws.data.upgradeEvidence.previousSocketRequestId,
      resumeCursorProvided: since !== undefined,
      replayBufferComplete: result.complete,
      replayReadFailed,
      eventCount: totalSentEvents,
      ...writes,
    });
  }
  if (since !== undefined) {
    logger.debug("[WS] Resubscribe replay", {
      channel,
      since,
      replayed: result.events.length,
      queued: queuedFlushed,
      complete: writes.acknowledgementComplete,
    });
  }
}

// ============================================================================
// CONNECTION MANAGEMENT
// ============================================================================

function subscribeToChannel(
  ws: ServerWebSocket<WsConnectionData>,
  channel: string,
): void {
  let set = channels.get(channel);
  const isNewChannel = !set;
  if (!set) {
    set = new Set();
    channels.set(channel, set);
  }
  set.add(ws);
  ws.data.channels.add(channel);

  // The relay subscription re-broadcasts events that arrive FROM the pub/sub
  // layer (another process/instance). The local adapter's publish() already
  // broadcasts to this process's sockets itself — registering the relay there
  // would deliver every published event twice to every socket.
  const adapter = getPubSubAdapter();
  if (isNewChannel && !adapter.deliversToLocalSockets) {
    adapter.subscribe<AnyEndpointEventEnvelope>(channel, (event, data, seq) => {
      broadcastLocalToAll(channel, event, data, seq);
    });
  }
}

function unsubscribeFromChannel(
  ws: ServerWebSocket<WsConnectionData>,
  channel: string,
): void {
  const set = channels.get(channel);
  if (set) {
    set.delete(ws);
    if (set.size === 0) {
      channels.delete(channel);
      // Keep the replay state alive from the moment the last socket left: a
      // client mid-reconnect resubscribes within the state TTL.
      getPubSubAdapter().touchReplay([channel]);
      // Symmetric to subscribeToChannel: no relay subscription was registered
      // for a locally-delivering adapter, so don't tear one down either (it
      // could remove an unrelated server-side handler on the same channel).
      const adapter = getPubSubAdapter();
      if (!adapter.deliversToLocalSockets) {
        adapter.unsubscribe(channel);
      }
    }
  }
  ws.data.channels.delete(channel);
  ws.data.replayQueues?.delete(channel);
}

function unsubscribeFromAll(ws: ServerWebSocket<WsConnectionData>): void {
  for (const channel of ws.data.channels) {
    unsubscribeFromChannel(ws, channel);
  }
}

// ============================================================================
// SERVER FACTORY
// ============================================================================

/** Extended connection data for proxied WS connections (e.g. Next.js HMR) */
interface WsConnectionDataWithProxy extends WsConnectionData {
  socketAuthSource?: NonNullable<
    Awaited<ReturnType<typeof authenticateWsRequest>>
  >["source"];
  guestIdentityRefreshSent?: boolean;
  securityIp?: string | null;
  browserHandshake?: boolean;
  transportPeerPort?: number;
  upgradeEvidence?: {
    documentBuildId: string | null;
    ingressRequestId: string | null;
    previousSocketRequestId: string | null;
    initialChannelRequested: boolean;
    clientRetried: boolean;
    originRelation: string;
  };
  deniedSubscriptions?: number;
  replayWriteReports?: number;
  proxyWs?: WebSocket;
}

/**
 * Next.js runs on this offset above the main port (internal only).
 * Main port 3000 → Next.js on 3100 (internal, vibe dev)
 * Main port 3001 → Next.js on 3101 (internal, vibe start)
 * Large offset avoids collision between dev and start running simultaneously.
 */
export const NEXT_PORT_OFFSET = 100;

interface WebSocketServerOptions {
  /** Main public-facing port */
  port: number;
  /** Actual app port when Vite falls back from the preferred internal port. */
  appPort?: number;
  isRendererReady?: () => boolean;
  isDevSsrPriming?: () => boolean;
  /** Permit overlapping listeners during a production handoff. */
  reusePort?: boolean;
  logger: EndpointLogger;
  /** Optional hostname (default: "0.0.0.0") */
  hostname?: string;
}

export interface WebSocketServerHandle {
  /** Stop the Bun server */
  stop: () => void;
  /** Open /ws sockets and how many of them are remote-instance connectors. */
  clientCount: () => { clients: number; connectors: number };
  /**
   * Close every /ws socket with 1012 "Service Restart" while the server keeps
   * running (deploy drain): browsers and connectors reconnect, which lands
   * them on the peer node once this one is out of rotation. Returns the count.
   */
  closeClients: () => number;
  /** Internal Next.js port (main port + NEXT_PORT_OFFSET) */
  nextPort: number;
}

/**
 * Start the Bun proxy + WebSocket server on the main port.
 * WebSocket upgrades to /ws are handled in-process.
 * All other requests are proxied to Next.js on port + NEXT_PORT_OFFSET.
 *
 * IMPORTANT: This function must only be called in Bun runtime context.
 */
export function startWebSocketServer(
  options: WebSocketServerOptions,
): WebSocketServerHandle {
  // Default to "::" which binds both IPv4 and IPv6 on Linux
  // so Chrome's localhost→[::1] resolution works alongside IPv4 curl/fetch.
  const { port, logger, hostname = "::" } = options;
  const nextPort = options.appPort ?? port + NEXT_PORT_OFFSET;
  let shuttingDown = false;
  const heartbeatSockets = new Set<
    ServerWebSocket<WsConnectionDataWithProxy>
  >();

  const server = Bun.serve<WsConnectionDataWithProxy>({
    port,
    hostname,
    reusePort: options.reusePort ?? true,
    // Use max value (255s) instead of 0 - Bun 1.3.x ignores idleTimeout: 0
    // and falls back to the 10s uWS default, killing slow SSR cold-starts.
    // 255s covers even the slowest first-load (full dep pre-bundle ~30-60s).
    idleTimeout: 255,

    async fetch(req, bunServer): Promise<Response> {
      // Bun 1.3.x ignores timeout(req, 0) (same bug as idleTimeout: 0 being
      // ignored at the server level). Use 255 — the uWS max — to keep slow
      // SSR cold-starts and long-running SSE streams alive.
      bunServer.timeout(req, 255);

      const url = new URL(req.url);

      // ── Internal broadcast endpoint - called by Next.js to emit WS events ──
      // Next.js runs in a separate process and can't call broadcastLocal() directly,
      // so it POSTs here and the proxy calls broadcastLocal() in-process.
      // Restricted to loopback — only this machine's app process may POST here.
      // The server listens on "::", so a v4 loopback peer arrives as the
      // IPv4-mapped form "::ffff:127.0.0.1"; accept all loopback spellings.
      if (url.pathname === "/ws/broadcast" && req.method === "POST") {
        const remoteIp = bunServer.requestIP(req)?.address ?? "";
        if (!isLoopbackAddress(remoteIp)) {
          return new Response("Forbidden", { status: 403 });
        }
        recordWsBroadcastPost();
        try {
          const body = await req.json();
          if (
            body !== null &&
            typeof body === "object" &&
            "type" in body &&
            (body as { type: string }).type === "batch"
          ) {
            const batchBody = body as {
              type: "batch";
              events: WsBatchEvent[];
            };
            broadcastLocalBatch(batchBody.events);
          } else {
            const singleBody = body as {
              channel: string;
              event: string;
              data: WsWireMessage["data"];
            };
            // Publish through the pub/sub adapter (NOT broadcastLocalToAll
            // directly): the adapter fans out to WS sockets AND fires any
            // in-process server-side subscribers (KeyedRemoteSignal). This makes
            // the hub the authoritative cross-process bus — a loopback POST from
            // another process reaches BOTH WS-client subscribers and in-hub
            // inline subscribers, so publish/subscribe co-locate freely.
            getPubSubAdapter().publish(
              singleBody.channel,
              singleBody.event,
              singleBody.data,
            );
          }
          return new Response("ok", { status: 200 });
        } catch (err) {
          logger.error("[WS] /ws/broadcast POST failed to parse body", {
            error: err instanceof Error ? err.message : String(err),
          });
          return new Response("Bad Request", { status: 400 });
        }
      }

      if (process.env["VIBE_POD"] === "true") {
        const { requirePodLogin } = await import("./pod-login");
        const denial = await requirePodLogin(
          req,
          url,
          logger,
          isLoopbackAddress(bunServer.requestIP(req)?.address ?? ""),
        );
        if (denial) {
          return denial;
        }
      }

      // ── Proxy non-/ws WebSocket upgrades to internal Next.js (e.g. HMR) ──
      if (
        url.pathname !== "/ws" &&
        req.headers.get("upgrade")?.toLowerCase() === "websocket"
      ) {
        const targetUrl = `ws://127.0.0.1:${String(nextPort)}${url.pathname}${url.search}`;
        // Open upstream WS connection, then upgrade the browser connection.
        // Messages are bridged in the websocket handlers below.
        // Forward the subprotocol (e.g. "vite-hmr") so Vite accepts the connection.
        const subprotocol =
          req.headers.get("sec-websocket-protocol") ?? undefined;
        const upstream = new WebSocket(
          targetUrl,
          subprotocol ? [subprotocol] : undefined,
        );
        const upgraded = bunServer.upgrade(req, {
          data: {
            user: {
              isPublic: true,
              leadId: "__proxy__",
              roles: [UserPermissionRole.PUBLIC],
            } satisfies JwtPayloadType,
            channels: new Set<string>(),
            connectedAt: Date.now(),
            lastInboundAt: Date.now(),
            pongCount: 0,
            proxyWs: upstream,
          } satisfies WsConnectionDataWithProxy,
        });
        if (!upgraded) {
          upstream.close();
          return new Response("WebSocket upgrade failed", { status: 426 });
        }
        return new Response(null, { status: 101 });
      }

      // ── WebSocket upgrade at /ws ──────────────────────────────────────────
      if (
        url.pathname === "/ws" &&
        req.headers.get("upgrade")?.toLowerCase() === "websocket"
      ) {
        const channel = url.searchParams.get("channel");
        const localeParam = url.searchParams.get("locale");
        const localeParse = z
          .enum(CountryLanguageValues)
          .safeParse(localeParam);
        const upgradeLocale: CountryLanguage | null = localeParse.success
          ? localeParse.data
          : null;
        const suppliedRequestId = url.searchParams.get("requestId");
        const requestId =
          suppliedRequestId && WS_REQUEST_ID.test(suppliedRequestId)
            ? suppliedRequestId
            : undefined;

        const browserHandshake = req.headers.has("origin");
        const documentBuildId = browserHandshake
          ? readPageBuildId(url.searchParams.get(WS_DOCUMENT_BUILD_PARAM))
          : null;
        const ingressRequestId = readEdgeRequestId(
          req.headers.get(REQUEST_ID_HEADER_NAME) ?? undefined,
        );
        const transportPeer = bunServer.requestIP(req);
        const securityIp = securityClientIp(
          req.headers,
          transportPeer?.address,
        );
        const handshakeStartedAt = performance.now();
        const abortedBeforeAuth = req.signal.aborted;
        const clientRetry = url.searchParams.get("retry") === "1";
        const suppliedDropId = url.searchParams.get("firstDropRequestId");
        const firstDropRequestId =
          clientRetry &&
          requestId &&
          suppliedDropId &&
          WS_REQUEST_ID.test(suppliedDropId)
            ? suppliedDropId
            : undefined;
        const retryStartedAt =
          requestId && clientRetry ? Date.now() : undefined;
        const clientReportedDropCause =
          url.searchParams.get("restart") === "1"
            ? "server-restart"
            : undefined;
        if (retryStartedAt !== undefined) {
          logger.info("[WS] Reconnect handshake reached server", {
            requestId,
            firstDropRequestId,
            documentBuildId,
            ingressRequestId,
            clientReportedDropCause,
          });
        }
        const auth = await authenticateWsRequest(req, logger);
        const abortedAfterAuth = req.signal.aborted;
        const authElapsedMs = Math.round(
          performance.now() - handshakeStartedAt,
        );

        if (!auth) {
          const cookieHeader = req.headers.get("cookie") ?? "";
          const credentials = describeWsUpgradeCredentials(
            cookieHeader,
            url.searchParams,
          );
          const userAgent = req.headers.get("user-agent") ?? undefined;
          const ip =
            req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
            bunServer.requestIP(req)?.address ??
            undefined;
          // Verified search crawlers never get a lead cookie (lead-id
          // middleware), so their rendered page cannot open a socket. Name
          // them apart from a browser that lost or blocks its cookies.
          const verifiedCrawler = await verifyCrawler(userAgent, ip, {
            timeoutMs: 150,
          });
          // Auth accepts EITHER httpOnly cookies (browser) OR ?token/?leadId
          // query params (server-to-server self-connections, e.g.
          // KeyedRemoteSignal's openHubWs). Log which was even attempted so a
          // rejection is unambiguous: a self-connection that reaches here lost
          // its leadId query param, a browser one lost its cookies.
          logger.warn("[WS] Rejected upgrade - no lead id (cookie or query)", {
            endpoint: "/ws",
            status: 401,
            requestId,
            firstDropRequestId,
            documentBuildId,
            ingressRequestId,
            requestedChannel: channel !== null,
            browserHandshake: req.headers.has("origin"),
            authElapsedMs,
            clientAborted: req.signal.aborted,
            identityMode: verifiedCrawler
              ? "verified-crawler"
              : req.headers.has("origin")
                ? "browser"
                : "non-browser",
            fetchSite: req.headers.get("sec-fetch-site"),
            hasLeadCookie: credentials.leadCookieState !== "absent",
            ...credentials,
            userAgent,
            ...describeWsUpgradeOrigin(
              req.headers,
              url,
              coreEnv.NEXT_PUBLIC_APP_URL,
            ),
            ip,
            verifiedCrawler: verifiedCrawler?.id ?? null,
            // A retry of an earlier upgrade from the same tab (the browser
            // client's reconnect loop) versus its first attempt.
            clientRetry,
            hasCookieHeader: cookieHeader.length > 0,
            hasQueryToken: url.searchParams.has("token"),
            hasQueryLeadId: url.searchParams.has("leadId"),
          });
          return new Response("Missing lead id", { status: 401 });
        }
        const { user, source: socketAuthSource } = auth;

        if (channel) {
          if (!upgradeLocale) {
            return new Response("Missing locale", { status: 400 });
          }
          // Upgrade-time channels are only user/ (connector + server-to-server).
          // Endpoint (ws-*) channels are always subscribed via the post-upgrade
          // message protocol, where the structured descriptor travels — so no
          // descriptor is available (or needed) here.
          const access = await authorizeWsChannel(
            user,
            channel,
            undefined,
            logger,
            upgradeLocale,
          );
          if (!access.allowed) {
            if (
              access.reason === "channel-format" ||
              (!browserHandshake && access.reason === "descriptor-missing")
            ) {
              logSecurityRejection(logger, {
                endpoint: "/ws",
                reason: access.reason,
                keys: ["channel"],
                ip: securityIp,
                requestId,
              });
            } else {
              const identity = describeSubscribeIdentity(user, channel);
              logger.warn("[WS] Upgrade channel denied", {
                requestId,
                channel,
                socketAuthSource,
                denial: access,
                denialReason: access.reason,
                identityMismatch: identity.identityMismatch,
                browserHandshake,
                clientRetry,
                ip: securityIp,
              });
            }
            return new Response("Forbidden", { status: 403 });
          }
        }

        // Auth and channel checks can finish after the drain swept the hub.
        // Let the ingress retry this upgrade on the serving peer.
        // A self-hub socket comes from this host's own process: there is no
        // ingress to retry it on the peer, and its waiter stays here.
        const selfHub =
          url.searchParams.get(WS_SELF_HUB_PARAM) === "1" &&
          !req.headers.has("origin") &&
          isLoopbackAddress(bunServer.requestIP(req)?.address ?? "");
        if (isWebSocketDrainActive() && !selfHub) {
          logger.info("[WS] Upgrade returned to ingress during deploy drain", {
            requestId,
            firstDropRequestId,
            documentBuildId,
            ingressRequestId,
          });
          return new Response("Server draining", {
            status: 503,
            headers: { "Retry-After": "1" },
          });
        }
        const connectorInstanceId =
          url.searchParams.get("connectorInstanceId") ?? undefined;

        const connectedAt = Date.now();
        const abortedBeforeUpgrade = req.signal.aborted;
        const upgraded = bunServer.upgrade(req, {
          data: {
            user,
            socketAuthSource,
            channels: new Set(channel ? [channel] : []),
            connectedAt,
            lastInboundAt: connectedAt,
            pongCount: 0,
            connectorInstanceId,
            requestId,
            selfHub: selfHub || undefined,
            restartFrame: url.searchParams.get("rf") === "1" || undefined,
            browserHeartbeat:
              browserHandshake &&
              url.searchParams.get(WS_BROWSER_HEARTBEAT_PARAM) === "1",
            browserHandshake,
            upgradeEvidence: {
              documentBuildId,
              ingressRequestId,
              previousSocketRequestId: firstDropRequestId ?? null,
              initialChannelRequested: channel !== null,
              clientRetried: clientRetry,
              originRelation: describeWsUpgradeOrigin(
                req.headers,
                url,
                coreEnv.NEXT_PUBLIC_APP_URL,
              ).originRelation,
            },
            transportPeerPort: browserHandshake
              ? transportPeer?.port
              : undefined,
            securityIp,
            userAgent: req.headers.get("user-agent") ?? undefined,
          } satisfies WsConnectionDataWithProxy,
        });

        if (!upgraded && req.signal.aborted) {
          // The browser closed the handshake while auth ran (navigation, tab
          // close, a newer socket from the same tab): there is no socket left
          // to upgrade and nobody waits for the 426. Prod 2026-12-06 17:15:
          // clientAborted during-auth after 323 ms, browser-session auth OK.
          logger.info(OperationalOutcome.WS_UPGRADE_CLIENT_ABORTED, {
            requestId,
            firstDropRequestId,
            documentBuildId,
            abortStage: abortedBeforeAuth
              ? "before-auth"
              : abortedAfterAuth
                ? "during-auth"
                : abortedBeforeUpgrade
                  ? "after-auth"
                  : "during-upgrade",
            authElapsedMs,
            clientRetry,
            socketAuthSource,
          });
          return new Response("WebSocket upgrade failed", { status: 426 });
        }
        if (!upgraded) {
          logger.warn("[WS] Authenticated upgrade failed", {
            requestId,
            firstDropRequestId,
            documentBuildId,
            ingressRequestId,
            status: 426,
            clientAborted: req.signal.aborted,
            abortStage: abortedBeforeAuth
              ? "before-auth"
              : abortedAfterAuth
                ? "during-auth"
                : abortedBeforeUpgrade
                  ? "after-auth"
                  : req.signal.aborted
                    ? "during-upgrade"
                    : null,
            authElapsedMs,
            handshakeElapsedMs: Math.round(
              performance.now() - handshakeStartedAt,
            ),
            browserHandshake: req.headers.has("origin"),
            clientRetry,
            requestedChannel: channel !== null,
            socketAuthSource,
            upgradeEvidence: describeUpgradeHeaders(req.headers),
          });
          return new Response("WebSocket upgrade failed", { status: 426 });
        }
        if (retryStartedAt !== undefined) {
          logger.info("[WS] Reconnect handshake upgraded", {
            requestId,
            firstDropRequestId,
            documentBuildId,
            ingressRequestId,
            elapsedMs: Date.now() - retryStartedAt,
            clientReportedDropCause,
          });
        }

        // Unreachable after successful upgrade
        return new Response(null, { status: 101 });
      }

      // ── Everything else → the HTTP proxy to Next.js ──────────────────────
      // Pure web-proxy concern (retry/backoff, streaming) lives in http-proxy.ts.
      return handleHttpProxy(req, {
        nextPort,
        peerAddress: bunServer.requestIP(req)?.address,
        logger,
        isRendererReady: options.isRendererReady,
        isDevSsrPriming: options.isDevSsrPriming,
        isShuttingDown: () => shuttingDown,
      });
    },

    websocket: {
      // The timer below enforces the inbound deadline. Bun's native ping
      // writes refresh its idle timer.
      idleTimeout: 255,
      sendPings: false,

      pong(ws, data): void {
        ws.data.lastInboundAt = Date.now();
        ws.data.lastPongAt = ws.data.lastInboundAt;
        ws.data.lastInboundFrame = "pong";
        ws.data.pongCount++;
        if (ws.data.browserHeartbeat && !isOpenProbePong(data)) {
          recordWsBrowserHeartbeatWrite(
            ws.data,
            ws.send(WS_BROWSER_HEARTBEAT_FRAME),
            ws.data.lastInboundAt,
          );
        }
      },
      ping(ws): void {
        ws.data.lastInboundAt = Date.now();
        ws.data.lastInboundFrame = "ping";
      },

      open(ws): void {
        heartbeatSockets.add(ws);
        // Proxy connection - wire up upstream → browser bridging
        if (ws.data.proxyWs) {
          const upstream = ws.data.proxyWs;
          upstream.addEventListener("message", (event): void => {
            try {
              ws.send(
                typeof event.data === "string"
                  ? event.data
                  : (event.data as ArrayBuffer),
              );
            } catch {
              // Socket may be closing - silently skip
            }
          });
          upstream.addEventListener("close", (): void => {
            ws.close();
          });
          upstream.addEventListener("error", (): void => {
            ws.close();
          });
          return;
        }
        // Normal /ws connection - register initial channels from query param
        recordWsOpen();
        wsClients.add(ws as ServerWebSocket<WsConnectionData>);
        if (isWebSocketDrainActive() && ws.data.selfHub !== true) {
          ws.close(WS_SERVER_RESTART_CODE, WS_SERVER_DRAIN_REASON);
          return;
        }
        // Acknowledge support before the first protocol ping so the browser
        // can detect a tunnel that never carries any pong back to this hub.
        const openedAt = Date.now();
        if (ws.data.browserHeartbeat) {
          recordWsBrowserHeartbeatWrite(
            ws.data,
            ws.send(WS_BROWSER_HEARTBEAT_FRAME),
            openedAt,
          );
        }
        // Probe protocol ping/pong immediately on the empty initial pipe so a
        // high-latency or streaming browser establishes pongCount >= 1 before
        // traffic congestion or a mid-session stall can mask the first 20 s tick.
        if (ws.data.browserHandshake && ws.data.selfHub !== true) {
          recordWsPingWrite(ws.data, ws.ping(WS_OPEN_PING_PAYLOAD), openedAt);
        }
        const initialChannels = [...ws.data.channels];
        // Clear first since subscribeToChannel() re-adds them
        ws.data.channels.clear();
        for (const channel of initialChannels) {
          subscribeToChannel(ws, channel);
        }
        if (ws.data.connectorInstanceId) {
          connectorSockets.set(
            ws.data.connectorInstanceId,
            ws as ServerWebSocket<WsConnectionData>,
          );
        }
        logger.debug(
          `[WS] Connection opened (channels: ${initialChannels.join(", ") || "none"})`,
        );
      },

      async message(ws, raw): Promise<void> {
        ws.data.lastInboundAt = Date.now();
        // Proxy connection - forward browser → upstream
        if (ws.data.proxyWs) {
          try {
            ws.data.proxyWs.send(raw as string | ArrayBuffer);
          } catch {
            // Upstream socket may be closing - silently skip
          }
          return;
        }
        // Normal /ws connection
        try {
          const rawStr =
            typeof raw === "string" ? raw : new TextDecoder().decode(raw);
          let invalidKeys: readonly string[] = [];
          let frameValidation: "json" | "schema" | undefined;
          const msg = parseWsClientMessage(rawStr, (keys, stage) => {
            invalidKeys = keys;
            frameValidation = stage;
          });
          ws.data.lastInboundFrame = msg?.type ?? "malformed";
          if (!msg) {
            if (ws.data.browserHandshake) {
              logger.warn("[WS] Ignored malformed client message", {
                invalidKeys,
                frameValidation,
                requestId: ws.data.requestId,
              });
            } else {
              logSecurityRejection(logger, {
                endpoint: "/ws",
                reason: "invalid-frame",
                frameValidation,
                keys: invalidKeys,
                ip: ws.data.securityIp ?? null,
                requestId: ws.data.requestId,
              });
            }
            return;
          }

          if (msg.type === "subscribe") {
            recordWsSubscribe();
            const access = await authorizeWsChannel(
              ws.data.user,
              msg.channel,
              msg.descriptor,
              logger,
              msg.locale,
              ws.data.requestId,
            );
            if (!access.allowed) {
              ws.data.deniedSubscriptions =
                (ws.data.deniedSubscriptions ?? 0) + 1;
              const malformed =
                access.reason === "channel-format" ||
                access.reason === "descriptor-missing" ||
                access.reason === "endpoint-missing" ||
                access.reason === "descriptor-mismatch";
              if (
                access.reason === "channel-format" ||
                (!ws.data.browserHandshake && malformed)
              ) {
                logSecurityRejection(logger, {
                  endpoint: "/ws",
                  reason: access.reason,
                  keys: msg.descriptor
                    ? ["channel", "descriptor"]
                    : ["channel"],
                  ip: ws.data.securityIp ?? null,
                  requestId: ws.data.requestId,
                });
                return;
              }
              const identity = describeSubscribeIdentity(
                ws.data.user,
                msg.channel,
                await isRequestedUidLinkedLead(ws.data.user, msg.channel),
              );
              const staleRenderedGuestLead = msg.refreshGuestIdentity === true;
              // A tab rendered while signed in does not set the guest hint.
              // An ordinary subscription from that tab still needs to reload
              // its identity when its new socket has only a guest cookie.
              const renderedBrowserListener =
                msg.browserSubscribeSource === "listener" &&
                msg.replay === true &&
                ws.data.upgradeEvidence?.originRelation === "public-app" &&
                ws.data.upgradeEvidence.documentBuildId !== null;
              const shouldRefreshGuestIdentity =
                ws.data.socketAuthSource === "guest" &&
                identity.identityMismatch === "socket-guest-other-uid" &&
                (staleRenderedGuestLead || renderedBrowserListener);
              let guestIdentityRefreshNotice = shouldRefreshGuestIdentity
                ? "already-sent"
                : "not-applicable";
              // Refresh through the loader without exposing the cookie or
              // admitting the channel. A dropped frame can be retried by
              // the next stale subscription on this socket.
              if (
                shouldRefreshGuestIdentity &&
                !ws.data.guestIdentityRefreshSent
              ) {
                const frame: WsGuestIdentityChangedFrame = {
                  type: "guest-identity-changed",
                };
                const sent = ws.send(JSON.stringify(frame));
                ws.data.guestIdentityRefreshSent = sent !== 0;
                guestIdentityRefreshNotice =
                  sent === 0 ? "dropped" : sent < 0 ? "queued" : "sent";
              }
              const leadFacts =
                identity.identityMismatch === "socket-guest-other-uid" &&
                ws.data.user.leadId
                  ? await describeGuestLeadMismatch(
                      ws.data.user.leadId,
                      msg.channel,
                    )
                  : {};
              logger.warn(
                "[WS] Subscribe denied - socket identity may not join channel",
                {
                  channel: msg.channel,
                  endpoint: msg.descriptor
                    ? msg.descriptor.endpointPath.join("/")
                    : "/ws",
                  requestId: ws.data.requestId,
                  connectedForMs: Date.now() - ws.data.connectedAt,
                  hasEndpointDescriptor: msg.descriptor !== undefined,
                  denialReason: access.reason,
                  denial: access,
                  isPublic: ws.data.user.isPublic,
                  socketAuthSource: ws.data.socketAuthSource,
                  ip: ws.data.securityIp,
                  connectorInstanceId: ws.data.connectorInstanceId,
                  ...identity,
                  guestIdentityRefreshRequested:
                    msg.refreshGuestIdentity === true,
                  staleRenderedGuestLead:
                    shouldRefreshGuestIdentity && staleRenderedGuestLead,
                  guestIdentityRefreshNotice,
                  socketSubscribeEvidence: {
                    ...ws.data.upgradeEvidence,
                    activeSubscriptions: ws.data.channels.size,
                    deniedSubscriptions: ws.data.deniedSubscriptions,
                    pongCount: ws.data.pongCount,
                    replayRequested: msg.replay === true,
                    resumeCursorProvided: msg.since !== undefined,
                    resumeProbe: msg.resumeProbe === true,
                    browserSubscribeSource: msg.browserSubscribeSource,
                    alreadySubscribed: ws.data.channels.has(msg.channel),
                    method: msg.descriptor?.method,
                  },
                  ...leadFacts,
                },
              );
              return;
            }
            subscribeToChannel(
              ws as ServerWebSocket<WsConnectionData>,
              msg.channel,
            );
            if (msg.replay) {
              await syncSubscription(ws, msg.channel, msg.since, logger);
            }
          } else if (msg.type === "unsubscribe") {
            unsubscribeFromChannel(
              ws as ServerWebSocket<WsConnectionData>,
              msg.channel,
            );
            logger.debug(`[WS] Unsubscribed from ${msg.channel}`);
          }
          // Unknown frame types are silently dropped.
        } catch (err) {
          const rawStr =
            typeof raw === "string" ? raw : new TextDecoder().decode(raw);
          logger.error("[WS] Failed to process client message", {
            // parseError keeps the driver cause (DB timeout, constraint).
            error: parseError(err).message,
            rawPreview: rawStr.slice(0, 500),
            subscribedChannels: [...ws.data.channels],
          });
        }
      },

      close(ws, code, reason): void {
        heartbeatSockets.delete(ws);
        // Proxy connection - close upstream
        if (ws.data.proxyWs) {
          ws.data.proxyWs.close();
          return;
        }
        wsClients.delete(ws as ServerWebSocket<WsConnectionData>);
        const { connectorInstanceId } = ws.data;
        if (
          connectorInstanceId &&
          connectorSockets.get(connectorInstanceId) === ws
        ) {
          connectorSockets.delete(connectorInstanceId);
        }
        // Diagnose before unsubscribing (channelCount is part of the report).
        const diagnosis = shuttingDown
          ? null
          : diagnoseWsClose(ws.data, code, reason, Date.now(), heartbeatLagMs);
        unsubscribeFromAll(ws as ServerWebSocket<WsConnectionData>);
        if (diagnosis?.kind === "idle-timeout") {
          const cleanClientSleep = isCleanIdleBrowserSleep(
            diagnosis,
            ws.data.browserHandshake === true,
          );
          const abandonedHandshake =
            !cleanClientSleep &&
            isAbandonedBrowserHandshake(diagnosis, {
              browserHandshake: ws.data.browserHandshake === true,
              originRelation: ws.data.upgradeEvidence?.originRelation,
              selfHub: ws.data.selfHub === true,
              deniedSubscriptions: ws.data.deniedSubscriptions ?? 0,
            });
          const logFn =
            cleanClientSleep || abandonedHandshake ? logger.info : logger.warn;
          logFn(
            cleanClientSleep
              ? OperationalOutcome.WS_IDLE_REAPED
              : abandonedHandshake
                ? OperationalOutcome.WS_ABANDONED_HANDSHAKE_REAPED
                : diagnosis.meta.idleEvidence === "silent-window"
                  ? "[WS] Socket closed after inactivity without a close reason"
                  : "[WS] Closed idle socket - client stopped answering pings",
            {
              ...diagnosis.meta,
              transportPeerPort: ws.data.transportPeerPort ?? null,
              socketCloseEvidence: {
                authSource: ws.data.socketAuthSource ?? null,
                browserHandshake: ws.data.browserHandshake ?? null,
                restartFrameSupported: ws.data.restartFrame === true,
                selfHub: ws.data.selfHub === true,
                hadSubscriptions: diagnosis.meta.channelCount > 0,
                deniedSubscriptions: ws.data.deniedSubscriptions ?? 0,
                ...ws.data.upgradeEvidence,
              },
            },
          );
        } else if (
          diagnosis?.kind === "dropped" ||
          diagnosis?.kind === "status-code"
        ) {
          logger.info(
            diagnosis.kind === "dropped"
              ? "[WS] Socket dropped without close frame"
              : "[WS] Socket closed with unexpected status code",
            {
              ...diagnosis.meta,
              transportPeerPort: ws.data.transportPeerPort ?? null,
            },
          );
        } else if (code === 1001 && diagnosis) {
          logger.info("[WS] Going-away close received", {
            requestId: ws.data.requestId,
            code,
            connectedForMs: diagnosis.meta.connectedForMs,
            lastPongAgeMs: diagnosis.meta.lastPongAgeMs,
            channelCount: diagnosis.meta.channelCount,
          });
        } else {
          logger.debug("[WS] Connection closed", { code });
        }
      },
    },
  });

  logger.debug(`[WS] Proxy server started on :${port}`);

  // Expose direct in-process delivery so emits originating in THIS process skip
  // the loopback /ws/broadcast POST. Separate-process callers still POST.
  registerLocalBroadcast({
    broadcastToAll: publish,
    broadcastBatch: broadcastLocalBatch,
    isChannelLive,
    closeConnectorSocket,
  });

  // Replay state of channels that still have subscribers must not expire
  // (Redis TTL / in-memory sweep); the last unsubscribe touches it once more.
  const replayTouchTimer = setInterval(() => {
    getPubSubAdapter().touchReplay([...channels.keys()]);
  }, REPLAY_TOUCH_INTERVAL_MS);
  let lastHeartbeatAt = performance.now();
  let heartbeatLagMs = 0;
  const heartbeatTimer = setInterval(() => {
    const tickAt = performance.now();
    heartbeatLagMs = Math.max(
      0,
      Math.round(tickAt - lastHeartbeatAt - WS_PING_INTERVAL_MS),
    );
    lastHeartbeatAt = tickAt;
    const now = Date.now();
    for (const ws of heartbeatSockets) {
      if (shouldCloseIdleWs(ws.data, now, heartbeatLagMs)) {
        ws.data.heartbeatCloseRequestedAt = now;
        ws.close(WS_HEARTBEAT_TIMEOUT_CODE, WS_HEARTBEAT_TIMEOUT_REASON);
        continue;
      }
      if (!shouldSendPeriodicWsPing(ws.data, now)) {
        continue;
      }
      recordWsPingWrite(ws.data, ws.ping(WS_PERIODIC_PING_PAYLOAD), now);
    }
  }, WS_PING_INTERVAL_MS);

  return {
    stop: (): void => {
      shuttingDown = true;
      clearInterval(replayTouchTimer);
      clearInterval(heartbeatTimer);
      clearLocalBroadcast();
      // Close every client socket with 1012 "Service Restart" + a reason
      // first, so the browser's "[WS Client] Connection lost" row says the
      // server restarted (deploy/restart) instead of an anonymous 1006.
      closeAllWsClients(WS_SERVER_RESTART_REASON);
      server.stop(true);
    },
    clientCount: () => ({
      clients: [...wsClients].filter((ws) => ws.data.selfHub !== true).length,
      connectors: connectorSockets.size,
    }),
    closeClients: () =>
      sweepWsClientsForDrain(logger, (ws) => {
        heartbeatSockets.delete(ws);
      }),
    nextPort,
  };
}
