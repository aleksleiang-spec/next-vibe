/**
 * KeyedRemoteSignal — the ONE primitive for subscribing to a definition-driven
 * event INLINE in server code (outside a route handler), keyed by an id
 * (callId / threadId / …), that works cross-PROCESS and cross-INSTANCE.
 *
 * Transport (the WS hub IS the cross-process KV; redis spans instances):
 *   - SAME PROCESS AS THE HUB (getLocalBroadcast() non-null): subscribe/publish
 *     ride the in-process pub/sub adapter directly — no WS, no round-trip.
 *   - CROSS-PROCESS, SAME MACHINE (a non-hub process — the app worker, the CLI,
 *     a test harness): subscribe opens a WS client to the LOCAL hub and joins the
 *     per-key channel; publish rides the /ws/broadcast loopback POST, which the
 *     hub re-publishes through the adapter (reaching WS clients AND in-hub inline
 *     subscribers alike). The hub process holds the subscription state — the
 *     "in-memory KV that works cross-process".
 *   - CROSS-INSTANCE (a different machine): publish additionally relays through
 *     the remote-event bridge to the target instance's hub (targetInstanceId). In
 *     `WS_PUBSUB_TYPE=redis` the adapter itself spans instances, so the relay is
 *     the only extra hop for local mode.
 *
 * No in-memory-only map at the CALLER, no DB. Channel + envelope are DERIVED from
 * the endpoint definition (its ws channel + the declared event) suffixed by the
 * key, so each in-flight signal has its OWN channel. Typesafe: the caller
 * supplies a `parse` that narrows the wire payload to its action type.
 *
 * ControlSignals (tool actions), StreamControl (stream cancel) and ResultSignals
 * (remote tool result) are all thin wrappers over this.
 */

import "server-only";

import type { CreateApiEndpointAny } from "../../core/definition/endpoint-base";
import { coreClientEnv as envClient } from "../../core/env-client";
import { defaultLocale } from "../../core/i18n/core/config";
import type { WidgetData } from "../../core/utils/json";
import type { JwtPayloadType } from "../../identity/auth/types";
import type { EndpointLogger } from "../../logger/types";
import { mintRequestId } from "../../logger/with-log-context";
import { isDrainRequested } from "../../platforms/web/drain";
import { serverSystemEnv } from "../../platforms/web/env";
import { WS_SIDECAR_OFFSET } from "../../platforms/web/proxy";
import { buildUserWsChannel } from "../core/channel";
import { classifyHubWsFailure } from "../core/hub-ws-failure";
import { getLocalBroadcast } from "../core/local-broadcast";
import type { AnyEndpointEventEnvelope } from "../core/structured-events";
import {
  parseWsFrame,
  WS_SELF_HUB_PARAM,
  type WsWireMessage,
} from "../core/types";
import { getPubSubAdapter } from "./pubsub/index";

/**
 * The WS hub's actual port, self-computed from NEXT_PUBLIC_APP_URL's port
 * (or 3000) — same base port the app process binds in proxy mode, but
 * shifted by WS_SIDECAR_OFFSET in VIBE_DISABLE_PROXY (direct) mode, where
 * the app already owns the base port and the WS server runs as its own
 * sidecar. Getting this wrong means every loopback URL below silently
 * targets the wrong process: HTTP POSTs still "succeed" against whatever IS
 * listening on the base port (the app itself, replying 404/whatever), while
 * WS upgrade attempts against it just hang forever with nothing ever
 * accepting them - exactly the "cancel returns success but the stream never
 * actually stops" symptom this was chasing.
 */
function hubBasePort(appUrlPort: number): number {
  return serverSystemEnv.VIBE_DISABLE_PROXY
    ? appUrlPort + WS_SIDECAR_OFFSET
    : appUrlPort;
}

/** Re-subscribe attempts after the hub closed a still-pending signal's socket. */
const HUB_RESUBSCRIBE_MAX = 5;
/** Linear backoff step between those attempts. */
const HUB_RESUBSCRIBE_DELAY_MS = 500;

function redactHubSocketError(detail: string): string {
  return detail
    .replace(/\b(?:wss?|https?):\/\/[^\s'"]+/gi, "[hub URL]")
    .replace(/\b(?:token|leadId)=[^&\s'"]+/gi, "[credential]");
}

/** A signal's payload as it rides the wire (`payload` on the event envelope). */
export type SignalPayload = Record<string, WidgetData>;

/** Everything needed to address a keyed signal: the endpoint + event + key. */
export interface KeyedSignalRef {
  /** The endpoint whose ws-channel namespaces the signal. */
  endpoint: CreateApiEndpointAny;
  /** The declared event name on that endpoint (single source of the name). */
  eventName: string;
  /** The per-signal key (callId / threadId). One channel per key. */
  key: string;
}

/**
 * Build the per-key channel, USER-SCOPED: `user/<uid>/<endpoint ws-channel>/
 * <eventName>/<key>`. User-scoping is load-bearing: the WS hub's channel auth
 * admits a `user/<uid>/…` channel by identity (the self-token's user) with no
 * descriptor, whereas a bare `ws-<endpoint>/…` endpoint channel is REJECTED
 * without a structured descriptor. Signals are inherently the user's own, so
 * partitioning by uid is also correct — one call's signal never leaks to another
 * account.
 */
function signalChannel(
  ref: KeyedSignalRef,
  userId: string,
  logger: EndpointLogger,
): string {
  const base = buildUserWsChannel(
    ref.endpoint,
    userId,
    {} as never,
    {} as never,
    logger,
  );
  return `${base}/${ref.eventName}/${ref.key}`;
}

/** Build the definition-sourced envelope carrying the signal payload. */
function signalEnvelope(
  ref: KeyedSignalRef,
  payload: SignalPayload,
  channel: string,
): AnyEndpointEventEnvelope {
  return {
    endpointPath: ref.endpoint.path,
    endpointMethod: ref.endpoint.method,
    eventName: ref.eventName,
    responseData: {},
    requestData: {},
    urlPathParams: {},
    payload,
    channel,
  };
}

/**
 * The local hub's WS URL (self) — always 127.0.0.1, never the public
 * NEXT_PUBLIC_APP_URL host. Both the app process and the WS proxy run on the
 * SAME host/container; routing this self-connection out through the public
 * domain (DNS + TLS + reverse proxy) instead of straight to the loopback
 * port is unnecessary and fragile — if that external round-trip fails or
 * hangs for any reason (proxy config, container DNS, network policy), this
 * subscribe() call never resolves and an abort/cancel signal delivered here
 * (e.g. stopping a running AI stream) silently never reaches it. Mirrors
 * localBroadcastUrl() below, which already does this correctly for the HTTP
 * loopback sink used by deliver(). Port is hubBasePort()'d — see there for
 * why VIBE_DISABLE_PROXY (direct/sidecar) mode needs a different port than
 * NEXT_PUBLIC_APP_URL's.
 */
function localHubWsUrl(): string | null {
  const appUrl = envClient.NEXT_PUBLIC_APP_URL;
  if (!appUrl) {
    return null;
  }
  try {
    const parsed = new URL(appUrl);
    const appUrlPort = parsed.port ? parseInt(parsed.port, 10) : 3000;
    return `ws://127.0.0.1:${String(hubBasePort(appUrlPort))}/ws`;
  } catch {
    return null;
  }
}

/** The loopback /ws/broadcast sink URL (self). Port is hubBasePort()'d - see there. */
function localBroadcastUrl(): string {
  const appUrl = envClient.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  try {
    const parsed = new URL(appUrl);
    const appUrlPort = parsed.port ? parseInt(parsed.port, 10) : 3000;
    return `http://127.0.0.1:${String(hubBasePort(appUrlPort))}/ws/broadcast`;
  } catch {
    return `http://127.0.0.1:${String(hubBasePort(3000))}/ws/broadcast`;
  }
}

/**
 * Close a hub socket safely regardless of its handshake state. Calling close()
 * on a socket still in CONNECTING makes Bun's WS client emit "Connection was
 * closed before it was established." / "Received network error or non-101 status
 * code." — pure noise, since nothing was ever subscribed. This is why a FAST
 * tool call (execute-tool tool-control) logged the error while a long-lived AI
 * stream (ai-stream stream-control) never did: the fast call's execPromise
 * settles and tears the subscription down within a few ms — often before the
 * self-JWT-signed upgrade has even reached 101 — whereas the stream keeps its
 * socket open for its whole lifetime. So defer the close to the `open` event
 * when the socket is still connecting.
 */
function closeWsWhenReady(socket: WebSocket): void {
  const safeClose = (): void => {
    try {
      socket.close();
    } catch {
      /* already closing */
    }
  };
  if (socket.readyState === WebSocket.CONNECTING) {
    socket.addEventListener("open", safeClose, { once: true });
    return;
  }
  safeClose();
}

/**
 * A live keyed-signal subscription: `signal` resolves with the FIRST payload the
 * caller's `parse` accepts; `cancel` tears the subscription down if the caller
 * settles another way. No races — exactly one of {parsed result, cancel} wins.
 */
export interface KeyedSignalSubscription<T> {
  signal: Promise<T>;
  cancel: () => void;
  /**
   * Resolves (never rejects) with a reason once the subscription can NO LONGER
   * deliver `signal`: the local hub is unreachable (nothing listens on its
   * port, so the very first connect closed before it opened), there is no hub
   * URL, or every re-subscribe after a hub close failed. Never resolves on the
   * in-process path or after `cancel`. Blocking waiters race it to fail fast
   * instead of hanging until their timeout; retries continue until `cancel`.
   */
  lost: Promise<KeyedSignalLoss>;
  /**
   * Resolves once the subscription can receive: immediately on the in-process
   * path, on the hub socket's `open` (its subscribe frame is sent right then)
   * cross-process. Never rejects; stays pending when the hub is unreachable
   * (race it against `lost`).
   */
  ready: Promise<void>;
}

/** Why a keyed-signal subscription can no longer deliver. */
export interface KeyedSignalLoss {
  reason: "no-hub-url" | "hub-unreachable" | "resubscribe-exhausted";
  /** The local hub WS URL the subscription targeted (null: none configured). */
  hubUrl: string | null;
  detail: string;
}

export const KeyedRemoteSignal = {
  /**
   * Subscribe to a keyed signal inline. Resolves when a matching event whose
   * `parse` returns non-null arrives — from any process/instance the transport
   * spans. In the hub process this rides the in-process adapter (no WS); in a
   * non-hub process it opens a WS client to the local hub.
   */
  subscribe<T>(params: {
    ref: KeyedSignalRef;
    user: JwtPayloadType;
    /** Narrow the wire payload to the action type; null = not for us, ignore. */
    parse: (payload: WsWireMessage["data"]["payload"]) => T | null;
    logger: EndpointLogger;
  }): KeyedSignalSubscription<T> {
    const { ref, user, parse, logger } = params;
    const userId = user.isPublic ? user.leadId : user.id;
    const channel = signalChannel(ref, userId, logger);
    let settled = false;
    // Set the instant WE decide to tear the socket down. A socket closed by our
    // own teardown (the signal resolved, or the caller's execution finished
    // first and called cancel) is the NORMAL end of life — its error/close
    // events are expected and must not be logged as warnings.
    let tornDown = false;
    let ws: WebSocket | null = null;
    let unsubAdapter: (() => void) | null = null;
    // Set once any hub socket of this subscription reached `open`: a socket
    // that closes before EVER opening means nothing listens on the hub port.
    let everOpened = false;
    let resolveReady: (() => void) | null = null;
    const ready = new Promise<void>((resolve) => {
      resolveReady = resolve;
    });
    const markReady = (): void => {
      resolveReady?.();
    };
    // Cleared once reported: `lost` resolves at most once.
    let resolveLost: ((loss: KeyedSignalLoss) => void) | null = null;
    const lost = new Promise<KeyedSignalLoss>((resolve) => {
      resolveLost = resolve;
    });
    const reportLost = (loss: KeyedSignalLoss): void => {
      const resolveOnce = resolveLost;
      if (!resolveOnce || settled || tornDown) {
        return;
      }
      resolveLost = null;
      resolveOnce(loss);
    };

    const cancel = (): void => {
      if (settled) {
        return;
      }
      settled = true;
      tornDown = true;
      unsubAdapter?.();
      unsubAdapter = null;
      if (ws) {
        closeWsWhenReady(ws);
        ws = null;
      }
    };

    const signal = new Promise<T>((resolve) => {
      const tryResolve = (data: WsWireMessage["data"]): boolean => {
        if (settled) {
          return true;
        }
        const parsed = parse(data.payload);
        if (parsed !== null) {
          cancel();
          resolve(parsed);
          return true;
        }
        return false;
      };

      // In-process fast path: co-located with the hub → adapter handler, no WS.
      if (getLocalBroadcast()) {
        getPubSubAdapter().subscribe<AnyEndpointEventEnvelope>(
          channel,
          (event, data) => {
            if (event === ref.eventName) {
              tryResolve(data);
            }
          },
        );
        unsubAdapter = (): void => getPubSubAdapter().unsubscribe(channel);
        markReady();
        return;
      }

      // Cross-process: WS client to the local hub, join the per-key channel.
      const wsBase = localHubWsUrl();
      logger.debug("[KeyedRemoteSignal] subscribe: cross-process path", {
        channel,
        wsBase,
      });
      if (!wsBase) {
        logger.warn(
          "[KeyedRemoteSignal] subscribe: no wsBase - NEXT_PUBLIC_APP_URL unset, signal will never resolve",
          { channel },
        );
        reportLost({
          reason: "no-hub-url",
          hubUrl: null,
          detail: "NEXT_PUBLIC_APP_URL unset",
        });
        return;
      }
      // A hub close while the signal is still pending (deploy drain closes
      // every socket with 1012 while this process keeps running the stream)
      // would drop the subscription for good: a stop pressed afterwards never
      // reached the stream. Re-open and re-subscribe, bounded.
      const resubscribeLater = (attempt: number, why: string): void => {
        if (settled || tornDown) {
          return;
        }
        if (attempt > HUB_RESUBSCRIBE_MAX) {
          logger.warn(
            "[KeyedRemoteSignal] hub subscription lost - signal can no longer arrive",
            { channel, wsBase, why, attempts: attempt - 1 },
          );
          reportLost({
            reason: "resubscribe-exhausted",
            hubUrl: wsBase,
            detail: why,
          });
          return;
        }
        logger.debug("[KeyedRemoteSignal] re-subscribing to the hub", {
          channel,
          why,
          attempt,
        });
        setTimeout((): void => {
          void connectHub(attempt);
        }, HUB_RESUBSCRIBE_DELAY_MS * attempt);
      };
      const connectHub = async (attempt: number): Promise<void> => {
        if (settled || tornDown) {
          return;
        }
        let opened: WebSocket | null = null;
        // Correlates this socket with the hub's own upgrade/close logs.
        const hubRequestId = mintRequestId();
        const connectStartedAt = Date.now();
        try {
          opened = await openHubWs(user, logger, hubRequestId);
        } catch (err) {
          const error = err instanceof Error ? err.message : String(err);
          if (attempt === 0) {
            logger.warn("[KeyedRemoteSignal] failed to open hub WS", {
              channel,
              error,
            });
            reportLost({
              reason: "hub-unreachable",
              hubUrl: wsBase,
              detail: error,
            });
            return;
          }
          resubscribeLater(attempt + 1, `open failed: ${error}`);
          return;
        }
        if (!settled && !opened && attempt > 0) {
          logger.warn(
            "[KeyedRemoteSignal] hub subscription lost - no hub WS on re-subscribe",
            { channel, wsBase, attempt },
          );
          reportLost({
            reason: "resubscribe-exhausted",
            hubUrl: wsBase,
            detail: "no hub WS on re-subscribe",
          });
          return;
        }
        if (settled || !opened) {
          // Normal for a fast signal: the caller settled (e.g. the raced tool
          // execution finished) before the upgrade completed. Tear the socket
          // down via closeSocket so we never call close() mid-handshake (which
          // would emit the spurious "closed before established" error). debug,
          // not warn — nothing is wrong.
          logger.debug(
            "[KeyedRemoteSignal] subscribe: settled before WS opened or openHubWs returned null",
            { channel, settled, hasOpened: !!opened },
          );
          if (!opened) {
            // No socket at all (self-JWT signing failed / construction threw):
            // nothing will ever deliver. No-op when already settled.
            reportLost({
              reason: "hub-unreachable",
              hubUrl: wsBase,
              detail: "no hub WS could be created",
            });
          }
          tornDown = true;
          if (opened) {
            closeWsWhenReady(opened);
          }
          return;
        }
        ws = opened;
        const socket = opened;
        let socketOpened = false;
        socket.addEventListener("open", () => {
          if (settled || tornDown || ws !== socket) {
            return;
          }
          socketOpened = true;
          everOpened = true;
          logger.debug("[KeyedRemoteSignal] hub WS open - sending subscribe", {
            channel,
          });
          socket.send(
            JSON.stringify({
              type: "subscribe",
              channel,
              locale: defaultLocale,
            }),
          );
          markReady();
        });
        socket.addEventListener("error", (event) => {
          const error =
            "message" in event && typeof event.message === "string"
              ? event.message
              : "error" in event && event.error instanceof Error
                ? event.error.message
                : event.type;
          // A socket we tore down ourselves (the signal resolved, or the caller
          // settled first) erroring is expected noise — log it at debug. Only an
          // error on a socket we still expect to be live is a real problem.
          const errorInfo = {
            channel,
            signalEvent: ref.eventName,
            settled,
            tornDown,
            // Bun can already report CLOSED when the error callback runs.
            readyState: socket.readyState,
            hubFailurePhase: socketOpened ? "open-socket" : "handshake",
            hubFailureKind: classifyHubWsFailure(error),
            processUptimeMs: Math.round(process.uptime() * 1000),
            // The exact loopback URL this socket targeted, so a port/host
            // mismatch is visible in the log without re-deriving it by hand.
            wsBase,
            // Joins the hub's "[WS] ..." upgrade rows of this exact socket.
            hubRequestId,
            attempt,
            everOpened,
            msSinceConnect: Date.now() - connectStartedAt,
            // A non-101 during a deploy drain is the hub refusing upgrades;
            // the hub admits self connections then, so this tells a
            // regression apart from a hub that is not running.
            drainRequested: isDrainRequested(),
            // Bun's message embeds the full URL: never log the self-JWT.
            error: redactHubSocketError(error),
          };
          if (tornDown) {
            logger.debug("[KeyedRemoteSignal] hub WS error", errorInfo);
          } else {
            logger.warn("[KeyedRemoteSignal] hub WS error", errorInfo);
          }
        });
        socket.addEventListener("close", (event: CloseEvent) => {
          // Closing after the signal resolved (or was unsubscribed) is the
          // normal end of life; only a close while still waiting is a problem.
          const closeInfo = {
            channel,
            code: event.code,
            reason: event.reason,
            settled,
            tornDown,
            wsBase,
          };
          if (settled || tornDown || ws !== socket) {
            logger.debug("[KeyedRemoteSignal] hub WS closed", closeInfo);
            return;
          }
          // Still waiting: re-subscribe on a fresh socket (the hub stays up
          // through a deploy drain). Only a subscription that cannot be
          // restored is reported (resubscribeLater warns once).
          logger.debug(
            "[KeyedRemoteSignal] hub WS closed while waiting",
            closeInfo,
          );
          ws = null;
          const why = `closed ${String(event.code)} ${event.reason}`;
          // Closed before any socket of this subscription ever opened: the hub
          // is not running (connection refused). Report it now so a blocking
          // waiter fails fast; the bounded retries still run until cancel.
          if (!everOpened) {
            reportLost({
              reason: "hub-unreachable",
              hubUrl: wsBase,
              detail: why,
            });
          }
          resubscribeLater(attempt + 1, why);
        });
        socket.addEventListener("message", (event: MessageEvent) => {
          const raw =
            typeof event.data === "string"
              ? event.data
              : new TextDecoder().decode(event.data as ArrayBuffer);
          const frame = parseWsFrame(raw);
          if (!frame) {
            logger.warn(
              "[KeyedRemoteSignal] hub WS message: unparseable frame",
              {
                channel,
                rawPreview: raw.slice(0, 200),
              },
            );
            return;
          }
          const msgs: ReadonlyArray<WsWireMessage> =
            "type" in frame && frame.type === "batch"
              ? frame.events
              : [frame as WsWireMessage];
          logger.debug("[KeyedRemoteSignal] hub WS message received", {
            channel,
            msgEvents: msgs.map((m) => m.event),
            wantedEvent: ref.eventName,
          });
          for (const msg of msgs) {
            if (msg.event === ref.eventName && tryResolve(msg.data)) {
              logger.debug(
                "[KeyedRemoteSignal] signal resolved from WS message",
                {
                  channel,
                },
              );
              return;
            }
          }
        });
      };
      void connectHub(0);
    });

    return { signal, cancel, lost, ready };
  },

  /**
   * Publish a keyed signal. Reaches every subscriber the transport spans: the
   * in-process adapter (co-located), WS clients (cross-process), and — when
   * `targetInstanceId` is set — the target instance's hub via the remote-event
   * bridge (cross-instance). Fire-and-forget.
   */
  deliver(params: {
    ref: KeyedSignalRef;
    payload: SignalPayload;
    user: JwtPayloadType;
    /** Set to relay the signal to another INSTANCE (cross-machine). */
    targetInstanceId?: string;
    logger: EndpointLogger;
  }): void {
    const { ref, payload, user, targetInstanceId, logger } = params;
    const userId = user.isPublic ? user.leadId : user.id;
    const channel = signalChannel(ref, userId, logger);
    const envelope = signalEnvelope(ref, payload, channel);

    // Publish to the LOCAL hub. In the hub process the adapter fans out directly;
    // in a non-hub process the loopback POST hands it to the hub, which
    // re-publishes through the adapter (reaching WS clients + in-hub inline subs).
    if (getLocalBroadcast()) {
      logger.debug("[KeyedRemoteSignal] deliver: co-located adapter publish", {
        channel,
        event: ref.eventName,
      });
      getPubSubAdapter().publish(channel, ref.eventName, envelope);
    } else {
      const broadcastUrl = localBroadcastUrl();
      logger.debug("[KeyedRemoteSignal] deliver: loopback POST", {
        channel,
        event: ref.eventName,
        broadcastUrl,
      });
      // Internal WS-proxy IPC over loopback — the /ws/broadcast sink is a
      // transport primitive (a separate process), not an endpoint call.
      // oxlint-disable-next-line restricted/no-raw-fetch -- internal WS-proxy IPC (separate process)
      void fetch(broadcastUrl, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ channel, event: ref.eventName, data: envelope }),
      })
        .then((res) => {
          // Every signal delivery passes here (each stream cancel, each tool
          // control event): a 2xx is the normal path, only a rejection by the
          // hub is worth a warning.
          (res.ok ? logger.debug : logger.warn).bind(logger)(
            "[KeyedRemoteSignal] loopback publish response",
            {
              channel,
              status: res.status,
              broadcastUrl,
            },
          );
          return undefined;
        })
        .catch((err: Error) => {
          logger.warn("[KeyedRemoteSignal] loopback publish failed", {
            channel,
            broadcastUrl,
            error: err.message,
          });
        });
    }

    // Cross-instance relay: carry the same envelope to the target instance's hub
    // over the remote-event bridge, where ITS hub delivers to the subscriber.
    if (targetInstanceId) {
      void import("../remote-event-bridge/repository")
        .then(({ RemoteEventBridgeRepository }) =>
          RemoteEventBridgeRepository.pushRemoteEvent({
            userId: user.isPublic ? user.leadId : user.id,
            logger,
            envelope,
            targetInstanceId,
          }),
        )
        .catch((err: Error) => {
          logger.warn("[KeyedRemoteSignal] cross-instance relay failed", {
            targetInstanceId,
            error: err.message,
          });
        });
    }
  },
};

/**
 * Open an authenticated WS client to the local hub for the given user.
 *
 * Private users: mints a self-JWT (the user's own session identity) so the
 * hub's channel auth admits the per-key channel exactly as it would the
 * user's own socket.
 *
 * Public (incognito/anonymous) users: no session exists to sign a JWT for —
 * connects with `?leadId=` and no `token`, the same token-less path a real
 * public browser session already authenticates through
 * (authenticateWsRequest in ws-channel-auth.ts). The hub then authorizes this
 * exactly as it would the user's own socket: per-key channels are scoped by
 * `user/${leadId}/...`, so this only ever admits the SAME public identity's
 * own channels (e.g. their own thread's stream-control) — never another
 * visitor's. Without this, a public/incognito user's running stream could
 * never receive its own cancel signal in a multi-process deployment (the
 * subscribe side's WS never opens, so it never resolves, so the stream keeps
 * running server-side no matter how many cancel requests arrive).
 */
async function openHubWs(
  user: JwtPayloadType,
  logger: EndpointLogger,
  requestId: string,
): Promise<WebSocket | null> {
  const base = localHubWsUrl();
  if (!base) {
    return null;
  }
  // selfHub: this process's own loopback subscription. The hub keeps it
  // through a deploy drain: the work waiting on it (a running stream's stop
  // signal) stays in this process and cannot move to the peer node.
  const wsBase = `${base}?${WS_SELF_HUB_PARAM}=1&requestId=${encodeURIComponent(requestId)}`;
  if (user.isPublic) {
    const url = `${wsBase}&leadId=${encodeURIComponent(user.leadId)}`;
    try {
      return new WebSocket(url);
    } catch (err) {
      logger.warn("[KeyedRemoteSignal] WebSocket construction failed", {
        error: redactHubSocketError(
          err instanceof Error ? err.message : String(err),
        ),
      });
      return null;
    }
  }
  const { AuthRepository } = await import("../../identity/auth/repository");
  const signed = await AuthRepository.signJwt(user, logger, defaultLocale);
  if (!signed.success) {
    logger.warn("[KeyedRemoteSignal] could not sign self-JWT for hub WS");
    return null;
  }
  const leadId = user.leadId;
  const url = `${wsBase}&token=${encodeURIComponent(signed.data)}&leadId=${encodeURIComponent(leadId)}`;
  try {
    return new WebSocket(url);
  } catch (err) {
    logger.warn("[KeyedRemoteSignal] WebSocket construction failed", {
      error: redactHubSocketError(
        err instanceof Error ? err.message : String(err),
      ),
    });
    return null;
  }
}
