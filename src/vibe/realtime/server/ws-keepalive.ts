/**
 * WebSocket keepalive settings + close diagnostics for the /ws server.
 *
 * Start pings well inside the shortest observed network idle window. Keep
 * the disconnect deadline independent so a single missed pong can recover.
 * Browsers answer protocol pings in the network stack, including hidden tabs.
 */

import type { WsConnectionData } from "../core/types";

export const WS_PING_INTERVAL_MS = 20_000;
export const WS_MIN_PERIODIC_PING_GAP_MS = WS_PING_INTERVAL_MS / 2;
export const WS_IDLE_TIMEOUT_SECONDS = 75;
export const WS_HEARTBEAT_TIMEOUT_CODE = 4002;
export const WS_HEARTBEAT_TIMEOUT_REASON = "heartbeat-timeout";
export const WS_PERIODIC_PING_PAYLOAD = "vibe";
export const WS_OPEN_PING_PAYLOAD = "vibe-open";
const WS_ABNORMAL_CLOSE_CODE = 1006;
const OPEN_PING_BYTES = new TextEncoder().encode(WS_OPEN_PING_PAYLOAD);

/**
 * True when a pong echoes the immediate open-handshake probe ping rather than
 * a periodic heartbeat ping. Open probes establish ping/pong support on the
 * empty initial pipe without emitting a duplicate browser-heartbeat text frame
 * right after open(), which would otherwise skew client heartbeat-gap timing.
 */
export function isOpenProbePong(
  payload: Uint8Array | string | undefined,
): boolean {
  if (payload === undefined) {
    return false;
  }
  if (typeof payload === "string") {
    return payload === WS_OPEN_PING_PAYLOAD;
  }
  if (payload.byteLength !== OPEN_PING_BYTES.byteLength) {
    return false;
  }
  for (let i = 0; i < OPEN_PING_BYTES.byteLength; i++) {
    if (payload[i] !== OPEN_PING_BYTES[i]) {
      return false;
    }
  }
  return true;
}

/**
 * Avoid sending a periodic ping immediately after an open-probe ping so a
 * socket opened milliseconds before a shared timer tick does not trigger two
 * back-to-back browser heartbeats.
 */
export function shouldSendPeriodicWsPing(
  data: Pick<WsConnectionData, "lastPingAt">,
  now: number,
): boolean {
  return (
    data.lastPingAt === undefined ||
    now - data.lastPingAt >= WS_MIN_PERIODIC_PING_GAP_MS
  );
}

export function recordWsPingWrite(
  data: WsConnectionData,
  bytes: number,
  now: number,
): void {
  if (bytes === 0) {
    data.lastPingWrite = "dropped";
    data.droppedPingCount = (data.droppedPingCount ?? 0) + 1;
    return;
  }
  const queued = bytes < 0;
  data.lastPingWrite = queued ? "queued" : "sent";
  data.lastPingAt = now;
  data.pingCount = (data.pingCount ?? 0) + 1;
  data.lastPingBackpressured = queued;
  if (queued) {
    data.queuedPingCount = (data.queuedPingCount ?? 0) + 1;
  }
}

export function recordWsBrowserHeartbeatWrite(
  data: WsConnectionData,
  bytes: number,
  now: number,
): void {
  data.lastBrowserHeartbeatWriteAt = now;
  data.lastBrowserHeartbeatWrite =
    bytes === 0 ? "dropped" : bytes < 0 ? "queued" : "sent";
}

export function shouldCloseIdleWs(
  data: Pick<WsConnectionData, "lastInboundAt" | "lastPingAt">,
  now: number,
  heartbeatLagMs: number,
): boolean {
  // After skipping a full tick, send a new ping first. The blocked server
  // may still have inbound frames waiting to be delivered.
  return (
    heartbeatLagMs < WS_PING_INTERVAL_MS &&
    data.lastPingAt !== undefined &&
    now - data.lastInboundAt >= WS_IDLE_TIMEOUT_SECONDS * 1000
  );
}

/** Reason Bun passes to `close()` when it closes a socket for inactivity. */
const BUN_IDLE_CLOSE_REASON = "WebSocket timed out from inactivity";

/** Normal or self-initiated close codes that need no diagnostics. */
const QUIET_CLOSE_CODES: ReadonlySet<number> = new Set([
  1000, // normal
  1001, // going away (tab closed, navigation)
  1005, // no status (clean close without a code)
  1012, // our own deploy drain / restart
]);

export interface WsCloseDiagnosis {
  /**
   * "idle-timeout": Bun reported inactivity, or a reasonless close arrived
   * after a full idle window without an inbound message or pong.
   * "dropped": Bun reported an abnormal end without a close frame.
   * "status-code": Bun reported an unexpected WebSocket close status.
   * "normal": an expected close, nothing to report.
   */
  kind: "idle-timeout" | "dropped" | "status-code" | "normal";
  meta: {
    requestId?: string;
    code: number;
    reason: string;
    idleEvidence:
      | "heartbeat-timeout"
      | "bun-close-reason"
      | "silent-window"
      | null;
    connectedForMs: number;
    sinceLastInboundMs: number;
    pongCount: number;
    pingCount: number;
    queuedPingCount: number;
    droppedPingCount: number;
    lastPingAgeMs: number | null;
    lastPingBackpressured: boolean | null;
    heartbeatDelivery:
      | "no-recorded-write"
      | "write-dropped"
      | "write-queued"
      | "no-pong-received"
      | "previously-answered";
    lastPongAgeMs: number | null;
    idleTimeoutMs: number;
    heartbeatLagMs?: number;
    heartbeatCloseRequestedAgeMs: number | null;
    browserHeartbeatWrite?: {
      status: WsConnectionData["lastBrowserHeartbeatWrite"] | null;
      ageMs: number | null;
    };
    lastInboundFrame: NonNullable<WsConnectionData["lastInboundFrame"]> | null;
    inboundActivity: "answered-ping" | "application-traffic" | "silent";
    channelCount: number;
    isPublic: boolean;
    connector: boolean;
  };
}

/** Classify a /ws close so the server log names the cause next time. */
export function diagnoseWsClose(
  data: WsConnectionData,
  code: number,
  reason: string,
  now: number,
  heartbeatLagMs?: number,
): WsCloseDiagnosis {
  const sinceLastInboundMs = now - data.lastInboundAt;
  const idleEvidence =
    code === WS_HEARTBEAT_TIMEOUT_CODE && reason === WS_HEARTBEAT_TIMEOUT_REASON
      ? "heartbeat-timeout"
      : code === WS_ABNORMAL_CLOSE_CODE && reason === BUN_IDLE_CLOSE_REASON
        ? "bun-close-reason"
        : code === WS_ABNORMAL_CLOSE_CODE &&
            reason.length === 0 &&
            sinceLastInboundMs >= WS_IDLE_TIMEOUT_SECONDS * 1000
          ? "silent-window"
          : null;
  const kind = idleEvidence
    ? "idle-timeout"
    : QUIET_CLOSE_CODES.has(code)
      ? "normal"
      : code === WS_ABNORMAL_CLOSE_CODE
        ? "dropped"
        : "status-code";
  return {
    kind,
    meta: {
      requestId: data.requestId,
      code,
      reason:
        idleEvidence === "heartbeat-timeout" ||
        idleEvidence === "bun-close-reason"
          ? reason
          : "",
      idleEvidence,
      connectedForMs: now - data.connectedAt,
      sinceLastInboundMs,
      pongCount: data.pongCount,
      pingCount: data.pingCount ?? 0,
      queuedPingCount: data.queuedPingCount ?? 0,
      droppedPingCount: data.droppedPingCount ?? 0,
      lastPingAgeMs:
        data.lastPingAt === undefined ? null : now - data.lastPingAt,
      lastPingBackpressured: data.lastPingBackpressured ?? null,
      heartbeatDelivery:
        data.lastPingWrite === "dropped"
          ? "write-dropped"
          : data.lastPingWrite === "queued"
            ? "write-queued"
            : data.lastPingAt === undefined
              ? "no-recorded-write"
              : data.pongCount === 0
                ? "no-pong-received"
                : "previously-answered",
      lastPongAgeMs:
        data.lastPongAt === undefined ? null : now - data.lastPongAt,
      idleTimeoutMs: WS_IDLE_TIMEOUT_SECONDS * 1000,
      heartbeatLagMs,
      heartbeatCloseRequestedAgeMs:
        data.heartbeatCloseRequestedAt === undefined
          ? null
          : now - data.heartbeatCloseRequestedAt,
      ...(data.browserHeartbeat
        ? {
            browserHeartbeatWrite: {
              status: data.lastBrowserHeartbeatWrite ?? null,
              ageMs:
                data.lastBrowserHeartbeatWriteAt === undefined
                  ? null
                  : now - data.lastBrowserHeartbeatWriteAt,
            },
          }
        : {}),
      lastInboundFrame: data.lastInboundFrame ?? null,
      inboundActivity:
        data.pongCount > 0
          ? "answered-ping"
          : data.lastInboundAt > data.connectedAt
            ? "application-traffic"
            : "silent",
      channelCount: data.channels.size,
      isPublic: data.user.isPublic,
      connector: data.connectorInstanceId !== undefined,
    },
  };
}

/**
 * A healthy browser socket that previously answered pings and then stopped
 * answering (device slept / lost network without TCP FIN) is normal keepalive
 * reaping whether the TCP close arrives just before the next 20 s heartbeat
 * tick ("silent-window") or the server reaps it ("heartbeat-timeout").
 * Keep never-answered pings, backpressured writes, server lag, non-browser
 * handshakes and remote connectors at warn.
 */
export function isCleanIdleBrowserSleep(
  diagnosis: WsCloseDiagnosis,
  browserHandshake: boolean,
): boolean {
  return (
    diagnosis.kind === "idle-timeout" &&
    browserHandshake &&
    (diagnosis.meta.idleEvidence === "heartbeat-timeout" ||
      diagnosis.meta.idleEvidence === "silent-window") &&
    diagnosis.meta.heartbeatDelivery === "previously-answered" &&
    diagnosis.meta.lastPingBackpressured === false &&
    (diagnosis.meta.heartbeatLagMs ?? 0) < 1000 &&
    !diagnosis.meta.connector
  );
}

export interface WsAbandonedHandshakeEvidence {
  browserHandshake: boolean;
  originRelation: string | null | undefined;
  selfHub: boolean;
  deniedSubscriptions: number;
}

/**
 * A public-app browser handshake whose tab unloaded or froze mid-upgrade
 * (e.g. pagehide during a deploy-drain reconnect) never reaches open, sends
 * zero subscribe frames and answers zero pings until the heartbeat reaper
 * closes it. Live tabs facing a broken tunnel already report via client-side
 * subscription recovery (20 s) and heartbeat deadlines (65 s). Keep any
 * socket with application traffic, denied subscriptions, a non-sent heartbeat
 * write, backpressure, server lag, non-public origin, non-browser handshake,
 * self-hub or connector at warn.
 */
export function isAbandonedBrowserHandshake(
  diagnosis: WsCloseDiagnosis,
  evidence: WsAbandonedHandshakeEvidence,
): boolean {
  return (
    diagnosis.kind === "idle-timeout" &&
    (diagnosis.meta.idleEvidence === "heartbeat-timeout" ||
      diagnosis.meta.idleEvidence === "silent-window") &&
    evidence.browserHandshake &&
    evidence.originRelation === "public-app" &&
    !evidence.selfHub &&
    !diagnosis.meta.connector &&
    diagnosis.meta.inboundActivity === "silent" &&
    diagnosis.meta.lastInboundFrame === null &&
    diagnosis.meta.pongCount === 0 &&
    diagnosis.meta.channelCount === 0 &&
    evidence.deniedSubscriptions === 0 &&
    diagnosis.meta.heartbeatDelivery === "no-pong-received" &&
    diagnosis.meta.lastPingBackpressured === false &&
    (diagnosis.meta.heartbeatLagMs ?? 0) < 1000 &&
    diagnosis.meta.browserHeartbeatWrite?.status === "sent"
  );
}
