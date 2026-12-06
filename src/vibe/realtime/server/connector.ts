/**
 * WsProviderConnector — Unified Reverse WebSocket Manager
 *
 * Manages one persistent outbound WS connection per remoteConnections row.
 * One socket per connection carries the inbound remote-event relay (the peer
 * publishes on its hub; we subscribe to it).
 *
 * Lifecycle: demand-driven (no boot-time startup).
 *   - openConnection(config)           — hot-open after connect/register
 *   - closeConnection(instanceId)      — hot-close after disconnect
 *   - acquireConnection(instanceId)    — demand-open + ref-count; returns release()
 *   - getWsConnection(instanceId)      — get live connection (null if not open)
 *
 * Ref-counting: multiple parallel streams share one WS connection.
 * When the last stream calls release(), a 5-minute idle timer starts.
 * If nothing re-acquires, the connection closes automatically.
 *
 * Each WsConnection exposes:
 *   subscribe(channel, handler) → () => void  (cleanup)
 *   send(channel, event, data)                (fire-and-forget to remote)
 *   isConnected()                             (health check)
 */

import { and, eq } from "drizzle-orm";
import { z } from "zod";

import type { CreateApiEndpointAny } from "../../core/definition/endpoint-base";
import { coreClientEnv } from "../../core/env-client";
import { defaultLocale } from "../../core/i18n/core/config";
import { trackBackgroundWork } from "../../core/utils/background-work";
import { db } from "../../database";
import { databaseFailureDiagnostics } from "../../database/error-diagnostics";
import { VibeMode } from "../../env/env-util";
import { userLeadLinks } from "../../identity/lead/db";
import { createEndpointLogger } from "../../logger/server";
import type { EndpointLogger } from "../../logger/types";
import { mintRequestId } from "../../logger/with-log-context";
import {
  REMOTE_CONNECTION_METADATA_COLUMNS,
  remoteConnections,
  StandardSyncCursorSchema,
  type SyncCursor,
  type SyncScope,
  ThreadsSyncCursorSchema,
} from "../../remote-connection/db";
import { RemoteConnectionRepository } from "../../remote-connection/repository";
import { RemoteTransport } from "../../remote-connection/transport";
import { buildUserWsChannel } from "../core/channel";
import type { AnyEndpointEventEnvelope } from "../core/structured-events";
import { SYNC_DOMAINS } from "../core/sync-domain";
import type { WsWireMessage } from "../core/types";
import { parseWsFrame } from "../core/types";
import bridgeDefinition from "../remote-event-bridge/definition";

// ─── Types ────────────────────────────────────────────────────────────────────

/** Config for a single reverse-ws connection loaded from DB */
export interface ConnectionConfig {
  id: string;
  instanceId: string;
  remoteUrl: string;
  token: string;
  leadId: string;
  userId: string;
  /**
   * The PEER-side userId (this same account's id on the remote's DB). The
   * connector subscribes to the bridge endpoint's user-scoped channel for that
   * identity — the bridge transport is a regular scope:"user" event, so it
   * rides that channel. Null until learned on the connect/register handshake.
   */
  remoteUserId: string | null;
  capabilitiesVersion: string | null;
  sentCapabilitiesVersion: string | null;
  syncScope: SyncScope | null;
  syncCursors: Record<string, SyncCursor> | null;
  pushCursors: Record<string, SyncCursor> | null;
  /** How WE reach the peer. Null/direct-http ⇒ no outbound socket is opened. */
  transportMode: string | null;
  /** How the PEER reaches us. reverse-ws ⇒ we hold an outbound socket for it. */
  remoteTransportMode: string | null;
}

/** Handler registered for a channel on a connection */
type ChannelHandler = (data: WsWireMessage["data"]) => void;

// ─── Constants ────────────────────────────────────────────────────────────────

const BACKOFF_MS = [1000, 2000, 4000, 8000, 16000, 30000] as const;

/** The bridge transport event — a regular scope:"user" event we identify by its
 *  endpoint + name (no special channel/event-name). */
const BRIDGE_PATH = bridgeDefinition.POST.path.join("/");
const BRIDGE_EVENT_NAME = "remote-event";

/**
 * True when an inbound envelope is the bridge transport event. The transport is
 * an ordinary endpoint event riding the peer's user channel, so we match on its
 * endpoint path + event name rather than a bespoke channel.
 */
function isBridgeEventEnvelope(data: WsWireMessage["data"]): boolean {
  return (
    Array.isArray(data.endpointPath) &&
    data.endpointPath.join("/") === BRIDGE_PATH &&
    data.eventName === BRIDGE_EVENT_NAME
  );
}

// ─── WsConnection ─────────────────────────────────────────────────────────────

/**
 * One persistent outbound WS to a single remote instance.
 * Handles the inbound remote-event relay and additional subscribed channels.
 */
class WsConnection {
  private ws: WebSocket | null = null;
  private stopped = false;
  private reconnectAttempt = 0;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private firstDropRequestId: string | null = null;
  private releasePullSlot: (() => void) | null = null;

  /** Extra channel handlers registered by callers */
  private readonly channelHandlers = new Map<string, Set<ChannelHandler>>();

  /** Pending waitForConnected() resolvers — flushed true on open, false on stop */
  private openWaiters: Array<(connected: boolean) => void> = [];

  /** Mutable: reconnects re-read the row for fresh credentials */
  private config: ConnectionConfig;
  private currentInstanceId: string;
  private readonly logger: EndpointLogger;

  constructor(config: ConnectionConfig, logger: EndpointLogger) {
    this.config = config;
    this.currentInstanceId = config.instanceId;
    this.logger = logger;
  }

  get instanceId(): string {
    return this.currentInstanceId;
  }

  get remoteUrl(): string {
    return this.config.remoteUrl;
  }

  get userId(): string {
    return this.config.userId;
  }

  /** Subscribe to a channel on this connection. Returns cleanup fn. */
  subscribe(channel: string, handler: ChannelHandler): () => void {
    let handlers = this.channelHandlers.get(channel);
    if (!handlers) {
      handlers = new Set();
      this.channelHandlers.set(channel, handlers);
    }
    handlers.add(handler);

    // Subscribe on the live WS if already connected
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(
        JSON.stringify({ type: "subscribe", channel, locale: defaultLocale }),
      );
    }

    return () => {
      const hs = this.channelHandlers.get(channel);
      if (hs) {
        hs.delete(handler);
        if (hs.size === 0) {
          this.channelHandlers.delete(channel);
        }
      }
    };
  }

  /** Send an event to the remote on a channel. Fire-and-forget. */
  send(channel: string, event: string, data: AnyEndpointEventEnvelope): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      this.logger.warn("[WsConnection] send() called but not connected", {
        instanceId: this.instanceId,
        channel,
        event,
      });
      return;
    }
    const msg: WsWireMessage = { channel, event, data, seq: 0 };
    try {
      this.ws.send(JSON.stringify(msg));
    } catch (err) {
      this.logger.warn("[WsConnection] send() failed", {
        instanceId: this.instanceId,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }

  isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN;
  }

  /**
   * Resolves true once the socket is OPEN, false on timeout or stop.
   * Never throws. Callers MUST await this before send() when delivery matters
   * (see channel/spec.md → WsConnection). A reconnect succeeding within the
   * timeout resolves true — transient closes don't fail waiters early.
   */
  waitForConnected(timeoutMs: number): Promise<boolean> {
    if (this.isConnected()) {
      return Promise.resolve(true);
    }
    if (this.stopped) {
      return Promise.resolve(false);
    }
    const opened = new Promise<boolean>((resolve) => {
      this.openWaiters.push(resolve);
    });
    const timedOut = new Promise<boolean>((resolve) => {
      setTimeout((): void => {
        resolve(false);
      }, timeoutMs);
    });
    // Settling a lost race branch later is a harmless no-op; flushOpenWaiters
    // clears stale waiters on the next open/stop.
    return Promise.race([opened, timedOut]);
  }

  private flushOpenWaiters(connected: boolean): void {
    const waiters = this.openWaiters;
    this.openWaiters = [];
    for (const waiter of waiters) {
      waiter(connected);
    }
  }

  start(): void {
    if (this.ws || this.stopped) {
      return;
    }
    this.connect();
  }

  stop(): void {
    this.stopped = true;
    this.flushOpenWaiters(false);
    if (this.reconnectTimer !== null) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.ws) {
      try {
        this.ws.close();
      } catch {
        /* ignore */
      }
      this.ws = null;
    }
    this.clearConnectedAt();
    this.releasePullSlot?.();
  }

  /** wsConnectedAt must never survive a closed socket — health/UI read it. */
  private clearConnectedAt(): void {
    void db
      .update(remoteConnections)
      .set({ wsConnectedAt: null })
      .where(eq(remoteConnections.id, this.config.id))
      .then((): undefined => undefined)
      .catch((err: Error): void => {
        this.logger.warn("[WsConnection] Failed to clear wsConnectedAt", {
          error: err.message,
        });
      });
  }

  // ─── Private ────────────────────────────────────────────────────────────────

  private connect(): void {
    if (this.stopped) {
      return;
    }

    const { remoteUrl, token, leadId } = this.config;
    const requestId = mintRequestId();
    const firstDropRequestId = this.firstDropRequestId;
    const retryParams = firstDropRequestId
      ? `&retry=1&firstDropRequestId=${encodeURIComponent(firstDropRequestId)}`
      : "";

    const wsBase = remoteUrl
      .replace(/^https:\/\//, "wss://")
      .replace(/^http:\/\//, "ws://")
      .replace(/\/$/, "");
    const wsUrl = `${wsBase}/ws?token=${encodeURIComponent(token)}&leadId=${encodeURIComponent(leadId)}&connectorInstanceId=${encodeURIComponent(this.instanceId)}&requestId=${requestId}${retryParams}`;

    // Subscribe to the bridge endpoint's user-scoped channel on the peer —
    // the bridge transport is a regular scope:"user" event, so the peer's
    // emitter delivers it there and ONLY there. remoteUserId is this account's
    // id on the peer's DB, learned on the connect/register handshake; the
    // peer's WS auth admits the channel because the connector's token
    // authenticates as exactly that user. One subscription per socket — no
    // other party ever joins this channel (browser tabs subscribe to the
    // endpoints they render). Fall back to nothing when not yet known (older
    // connections re-register and backfill it).
    // Erased view: the bridge POST has no url params (UrlVariablesOutput is
    // never), but the channel builder keys on whatever is present — same
    // erasure the emitter itself applies.
    const bridgeEndpoint: CreateApiEndpointAny = bridgeDefinition.POST;
    const remoteEventChannel = this.config.remoteUserId
      ? buildUserWsChannel(
          bridgeEndpoint,
          this.config.remoteUserId,
          {},
          undefined,
          this.logger,
        )
      : null;

    this.logger.debug("[WsConnection] Connecting", {
      instanceId: this.instanceId,
      remoteUrl,
      requestId,
    });

    let ws: WebSocket;
    try {
      ws = new WebSocket(wsUrl);
    } catch (err) {
      this.logger.warn("[WsConnection] Failed to create WebSocket", {
        instanceId: this.instanceId,
        requestId,
        error: err instanceof Error ? err.message : String(err),
      });
      this.scheduleReconnect();
      return;
    }

    this.ws = ws;

    let everOpened = false;
    ws.addEventListener("open", () => {
      if (this.ws !== ws) {
        return;
      }
      everOpened = true;
      this.onOpen(ws, remoteEventChannel);
      if (firstDropRequestId) {
        this.logger.info("[WsConnection] Replacement socket opened", {
          instanceId: this.instanceId,
          requestId,
          firstDropRequestId,
        });
      }
    });
    ws.addEventListener("message", (event: MessageEvent) => {
      this.onMessage(event);
    });
    ws.addEventListener("close", (event) => {
      if (everOpened && event.code === 1006) {
        this.logger.info(
          "[WsConnection] Peer socket dropped without close frame",
          {
            instanceId: this.instanceId,
            peer: remoteUrl,
            requestId,
            code: event.code,
            reason: event.reason.slice(0, 200),
            stopping: this.stopped,
          },
        );
      }
      this.onClose(ws, everOpened ? requestId : null);
    });
    ws.addEventListener("error", (event) => {
      const message =
        "message" in event && typeof event.message === "string"
          ? event.message
          : "unknown";
      // duringHandshake separates "peer restarting/offline" (the reconnect
      // loop handles it) from an error on an established socket.
      // Reported ONCE per failure streak (the first failure, and once more
      // when the backoff hits its cap = the peer stays unreachable); every
      // other retry of the same streak is debug, so one dead peer is one row
      // with its URL, not a warn per reconnect attempt.
      const errorDetails = {
        instanceId: this.instanceId,
        peer: remoteUrl,
        requestId,
        firstDropRequestId,
        error: message,
        duringHandshake: !everOpened,
        attempt: this.reconnectAttempt,
      };
      if (this.reconnectAttempt === 0) {
        this.logger.warn("[WsConnection] WS error", errorDetails);
      } else if (this.reconnectAttempt === BACKOFF_MS.length) {
        this.logger.warn(
          "[WsConnection] Peer still unreachable - retrying every 30s",
          errorDetails,
        );
      } else {
        this.logger.debug("[WsConnection] WS error (retry)", errorDetails);
      }
      // A failed handshake (peer restarting) may never emit a close event in
      // every runtime — without this the retry loop would die silently.
      if (ws.readyState !== WebSocket.OPEN) {
        this.onClose(ws, everOpened ? requestId : null);
      }
    });
  }

  /** Socket opened: reset backoff, subscribe core + dynamic channels, kick sync. */
  private onOpen(ws: WebSocket, remoteEventChannel: string | null): void {
    this.reconnectAttempt = 0;
    this.flushOpenWaiters(true);

    // Subscribe to the peer's user channel for the bridge transport event. Skip
    // only if the peer userId isn't known yet (pre-backfill connection); a
    // re-register fills it and the next reconnect subscribes.
    if (remoteEventChannel) {
      ws.send(
        JSON.stringify({
          type: "subscribe",
          channel: remoteEventChannel,
          locale: defaultLocale,
        }),
      );
    } else {
      this.logger.warn(
        "[WsConnection] No remoteUserId — bridge event not subscribed",
        { instanceId: this.instanceId },
      );
    }
    // Re-subscribe any dynamically registered channels.
    for (const channel of this.channelHandlers.keys()) {
      ws.send(
        JSON.stringify({ type: "subscribe", channel, locale: defaultLocale }),
      );
    }

    void db
      .update(remoteConnections)
      .set({ wsConnectedAt: new Date() })
      .where(eq(remoteConnections.id, this.config.id))
      .then(() => undefined)
      .catch((err: Error) => {
        this.logger.warn("[WsConnection] Failed to update wsConnectedAt", {
          error: err.message,
        });
      });

    // NOTE: pull-on-connect sync is intentionally NOT fired here. onOpen runs on
    // EVERY WS (re)open; syncing here re-ran a full pull on every reconnect. The
    // initial cursor-based sync fires EXACTLY ONCE from the connect flow
    // (openConnection → doPullNow); after that all state rides live WS remote
    // events. A reconnect only re-subscribes channels (done above), no re-sync.
  }

  /** Route an inbound frame (or batch) to remote-event / control / channel handlers. */
  private onMessage(event: MessageEvent): void {
    try {
      const raw =
        typeof event.data === "string"
          ? event.data
          : new TextDecoder().decode(event.data as ArrayBuffer);
      const frame = parseWsFrame(raw);
      if (!frame) {
        return;
      }

      // Unwrap batched frames — the batching emitter sends multiple events in a
      // single POST to the WS proxy; the proxy delivers them as one frame.
      const msgs: ReadonlyArray<WsWireMessage> =
        "type" in frame && frame.type === "batch"
          ? frame.events
          : [frame as WsWireMessage];

      for (const msg of msgs) {
        // The bridge transport is a regular scope:"user" event riding the peer's
        // user channel. It arrives as a normal __event__ envelope; we identify it
        // by its endpoint + event name (not a special channel). The bridge runs it
        // via the target route's onRemoteEvent (persist, re-emit, both — the route
        // decides). syncScope gating already happened at the sender.
        if (isBridgeEventEnvelope(msg.data)) {
          void this.handleRemoteEvent(msg.data);
          continue;
        }
        // Dispatch to registered channel handlers.
        const handlers = this.channelHandlers.get(msg.channel);
        if (handlers) {
          for (const handler of handlers) {
            handler(msg.data);
          }
        }
      }
    } catch {
      // Malformed message — ignore.
    }
  }

  /** Socket closed: clear liveness and schedule a reconnect unless stopped. */
  private onClose(closed: WebSocket, openedRequestId: string | null): void {
    // A stale socket's late close must not tear down its replacement.
    if (this.ws !== closed) {
      return;
    }
    this.firstDropRequestId = openedRequestId ?? this.firstDropRequestId;
    this.clearConnectedAt();
    if (this.stopped) {
      return;
    }
    this.logger.debug("[WsConnection] Closed — scheduling reconnect", {
      instanceId: this.instanceId,
    });
    this.ws = null;
    this.scheduleReconnect();
  }

  private scheduleReconnect(): void {
    if (this.stopped || this.reconnectTimer !== null) {
      return;
    }
    const delayMs =
      BACKOFF_MS[Math.min(this.reconnectAttempt, BACKOFF_MS.length - 1)] ??
      30000;
    this.reconnectAttempt++;
    this.reconnectTimer = setTimeout((): void => {
      this.reconnectTimer = null;
      void this.revalidateAndConnect();
    }, delayMs);
  }

  /**
   * From the 2nd consecutive failed attempt, re-read the connection row before
   * reconnecting: a deleted/deactivated row stops the loop (no zombie
   * reconnects), a rotated token or changed URL is picked up live.
   */
  private async revalidateAndConnect(): Promise<void> {
    if (this.stopped) {
      return;
    }
    if (this.reconnectAttempt >= 2) {
      let fresh: Awaited<ReturnType<typeof loadRowByInstanceId>>;
      try {
        fresh = await loadRowByInstanceId(
          this.currentInstanceId,
          this.config.userId,
        );
      } catch (error) {
        if (this.stopped) {
          return;
        }
        this.logger.warn(
          "[WsConnection] Reconnect could not reload credentials",
          {
            instanceId: this.currentInstanceId,
            firstDropRequestId: this.firstDropRequestId,
            attempt: this.reconnectAttempt,
            ...(error instanceof Error && databaseFailureDiagnostics(error)),
          },
        );
        this.scheduleReconnect();
        return;
      }
      if (this.stopped) {
        return;
      }
      if (!fresh || fresh === "undialable" || fresh.id !== this.config.id) {
        this.logger.info(
          fresh === "undialable"
            ? "[WsConnection] Peer is reverse-ws only (never dialed) — stopping reconnect"
            : "[WsConnection] Connection row gone or inactive — stopping reconnect",
          { instanceId: this.currentInstanceId },
        );
        closeConnection(this.currentInstanceId);
        return;
      }
      this.config = fresh;
    }
    this.connect();
  }

  /**
   * Is an addressed frame meant for THIS connection? The sender addresses a
   * connection by the lead of the token it holds for us - the reverse token we
   * minted on OUR side, i.e. one of our local user's own leads - while
   * `config.leadId` is the lead the PEER issued us at login. Both identify
   * this connection, so either is accepted.
   */
  private async isAddressedToMe(targetLeadId: string): Promise<boolean> {
    if (targetLeadId === this.config.leadId) {
      return true;
    }
    const links = await db
      .select({ leadId: userLeadLinks.leadId })
      .from(userLeadLinks)
      .where(eq(userLeadLinks.userId, this.config.userId));
    return links.some((link) => link.leadId === targetLeadId);
  }

  /**
   * Handle a relayed remote-event from the peer: run it via the target route's
   * onRemoteEvent (the bridge dispatches by endpointPath+method+eventName).
   * One handler for every cross-instance effect.
   *
   * Reverse-ws peers share the sender's local hub, so this connection re-applies
   * ITS OWN syncScope here: a domained event is dropped unless THIS connection
   * enabled that domain. (Direct-http peers are gated at the sender instead.)
   */
  private async handleRemoteEvent(data: WsWireMessage["data"]): Promise<void> {
    // The bridge transport event carries the relayed event in its requestData.payload
    // (the bridge endpoint's requestFields: payload) — read it there.
    const parsed = z
      .object({
        originInstanceId: z.string(),
        syncDomain: z.enum(SYNC_DOMAINS).optional(),
        envelope: z.custom<AnyEndpointEventEnvelope>(),
        targetLeadId: z.string().optional(),
      })
      .safeParse(data.requestData?.["payload"]);
    if (!parsed.success) {
      return;
    }
    // Addressed (point-to-point) frame: the shared hub channel reaches every
    // peer connector of the account — only the addressed connection applies it
    // (tool dispatch would otherwise double-execute / leak across peers).
    if (
      parsed.data.targetLeadId &&
      !(await this.isAddressedToMe(parsed.data.targetLeadId))
    ) {
      // Never silent: a reverse entry on the peer that still points at a lead
      // this instance no longer knows (local DB reset) drops every reply and
      // leaves callers waiting. Re-authenticating the connection re-issues it.
      this.logger.warn(
        "[WsConnection] dropped frame addressed to an unknown lead — re-authenticate the connection",
        {
          instanceId: this.config.instanceId,
          targetLeadId: parsed.data.targetLeadId,
        },
      );
      return;
    }
    // Per-connection syncScope gate: drop a domained event this connection
    // hasn't enabled.
    const { syncDomain } = parsed.data;
    if (syncDomain && this.config.syncScope?.[syncDomain] !== true) {
      return;
    }
    const { RemoteEventBridgeRepository } =
      await import("../remote-event-bridge/repository");
    await RemoteEventBridgeRepository.handleRemoteEvent(
      {
        originInstanceId: parsed.data.originInstanceId,
        syncDomain: parsed.data.syncDomain,
        envelope: parsed.data.envelope,
      },
      this.config.userId,
      this.logger,
    );
  }

  /**
   * Trigger the pull-on-connect exchange immediately via HTTP, without waiting
   * for WS open. This is THE single entry point that starts the initial sync —
   * called exactly once by the connect flow (openConnection). It is NOT wired
   * to WS onOpen, so a WS reconnect never re-syncs; after this one pull, all
   * state rides live WS remote events.
   */
  doPullNow(): void {
    const { remoteUrl, token, leadId } = this.config;
    // Tracked so a one-shot CLI connect finishes the sync before it closes
    // the database pool (a server process never waits on it).
    trackBackgroundWork(this.pullOnConnect(remoteUrl, token, leadId));
  }

  private async pullOnConnect(
    remoteUrl: string,
    token: string,
    leadId: string,
  ): Promise<void> {
    // One exchange per connection at a time — a concurrent pull (e.g. an
    // explicit trigger during connect) skips instead of duplicating the work.
    const { claimSyncSlot, releaseSyncSlot } =
      await import("../../remote-connection/sync/repository");
    if (this.stopped) {
      return;
    }
    const syncSlotKey = `${this.config.userId}:${this.instanceId}`;
    const syncSlot = claimSyncSlot(syncSlotKey);
    if (syncSlot === null) {
      this.logger.warn(
        "[WsConnection] pull-on-connect skipped - sync already in flight",
        { instanceId: this.instanceId },
      );
      return;
    }
    const releasePullSlot = (): void => releaseSyncSlot(syncSlotKey, syncSlot);
    this.releasePullSlot = releasePullSlot;
    try {
      const { applySyncPayloads, buildSyncPayloads } =
        await import("../../remote-connection/sync/provider");
      const { endpoints: syncEndpoints } =
        await import("../../remote-connection/sync/definition");
      const { RemoteConnectionRepository: ConnRepo } =
        await import("../../remote-connection/repository");
      const { z: zod } = await import("zod");
      const { RemoteToolCapabilitySchema } =
        await import("../../remote-connection/db");

      const conn = this.config;
      const { CAPABILITIES_VERSION } =
        await import("@/generated/remote-capabilities/version").catch(() => ({
          CAPABILITIES_VERSION: "unknown",
        }));

      // Build per-domain cursors for enabled providers from stored syncCursors.
      // Only include domains that have a stored cursor — null means "full sync",
      // which is handled by the remote returning everything; don't send null values
      // as they fail remote ZodError validation.
      // null syncScope = unrestricted — all stored cursors are valid to send.
      const storedCursors = conn.syncCursors ?? {};
      const scope = conn.syncScope;
      const localSyncCursors: Record<string, SyncCursor> = {};
      const domainAllowed = (domain: string): boolean => {
        if (!scope) {
          return true;
        }
        // A stored cursor for a domain no longer in SyncScope (e.g. the removed
        // `chat` domain) is simply not allowed.
        return !!(scope as Record<string, boolean | undefined>)[domain];
      };
      for (const [domain, cursor] of Object.entries(storedCursors)) {
        if (cursor && domainAllowed(domain)) {
          localSyncCursors[domain] = cursor;
        }
      }

      // Bidirectional push (sync/spec.md → Connect-Time Push-Pull): serialize
      // OUR changes since the last successful push to this remote, scoped to
      // enabled domains. The remote applies them before serializing its reply.
      const storedPushCursors = conn.pushCursors ?? {};
      const { syncPayloads: allPushPayloads, ourCursors: pushHighWater } =
        await buildSyncPayloads(
          storedPushCursors,
          conn.userId,
          this.logger,
          conn.syncScope,
        );
      // Cap the combined push body by a byte budget. Each provider's
      // serializeFromCursor is already page-limited, but on a FRESH connect
      // (empty pushCursors) many domains × full first pages can exceed the
      // peer's request-body limit → HTTP 413, failing the whole sync. Include
      // domains until the budget is hit; DEFER the rest by NOT advancing their
      // push cursor — the peer's own (paginated) pull fetches them, and the next
      // connect pushes the remainder. Prevents the 413 without losing data.
      const PUSH_BODY_BUDGET_BYTES = 4_000_000; // ~4MB, well under typical limits
      const pushPayloads: Record<string, string> = {};
      let pushBudgetUsed = 0;
      for (const [domain, payload] of Object.entries(allPushPayloads)) {
        // "[]" — nothing new since the last push; skip empty domains.
        if (!domainAllowed(domain) || payload === "[]") {
          continue;
        }
        const size = Buffer.byteLength(payload, "utf8");
        if (pushBudgetUsed + size > PUSH_BODY_BUDGET_BYTES) {
          // Deferred: do NOT advance this domain's push cursor (drop it from
          // pushHighWater) so a later connect re-pushes it; the peer pulls it now.
          delete pushHighWater[domain];
          this.logger.warn(
            "[WsConnection] push-on-connect: domain deferred (body budget)",
            { instanceId: this.instanceId, domain, size },
          );
          continue;
        }
        pushPayloads[domain] = payload;
        pushBudgetUsed += size;
      }

      // Send OUR capabilities only when the peer has not yet confirmed
      // storing this exact version — once per change, never per exchange.
      const sendCapabilities =
        conn.sentCapabilitiesVersion !== CAPABILITIES_VERSION;
      const selfInstanceId = await ConnRepo.getLocalInstanceId(conn.userId);

      const body: Record<
        string,
        string | Record<string, SyncCursor> | Record<string, string>
      > = {
        instanceId: selfInstanceId,
        syncCursors: localSyncCursors,
        // Version of the PEER's snapshot we hold — the peer returns its
        // capabilities only when its current version differs.
        capabilitiesVersion: conn.capabilitiesVersion ?? "none",
        // Version of OUR snapshot — stored by the peer with capabilitiesJson.
        senderCapabilitiesVersion: CAPABILITIES_VERSION,
      };
      if (Object.keys(pushPayloads).length > 0) {
        body.pushPayloads = pushPayloads;
      }

      if (sendCapabilities) {
        const { userRoles: userRolesTable } =
          await import("../../identity/user/db");
        const { UserPermissionRole } =
          await import("../../identity/roles/enum");
        const { eq: eqFn } = await import("drizzle-orm");
        const roleRows = await db
          .select({ role: userRolesTable.role })
          .from(userRolesTable)
          .where(eqFn(userRolesTable.userId, conn.userId));
        const roles = roleRows.map((r) => r.role);
        const roleSlug = roles.includes(UserPermissionRole.ADMIN)
          ? "admin"
          : roles.includes(UserPermissionRole.CUSTOMER)
            ? "customer"
            : "public";
        const capFile =
          roleSlug === "admin"
            ? await import("@/generated/remote-capabilities/en/admin.json").catch(
                () => null,
              )
            : roleSlug === "customer"
              ? await import("@/generated/remote-capabilities/en/customer.json").catch(
                  () => null,
                )
              : await import("@/generated/remote-capabilities/en/public.json").catch(
                  () => null,
                );
        if (capFile) {
          const caps = zod
            .array(RemoteToolCapabilitySchema)
            .parse(capFile.default);
          body.capabilitiesJson = JSON.stringify(
            caps.map((c) => ({ ...c, instanceId: selfInstanceId })),
          );
        }
      }

      // Typed direct call on the ALREADY-ESTABLISHED connection — no DB reload,
      // no execute()/dispatch re-entry (this runs inside the connector itself).
      // ONE attempt: pull-on-connect either works or it doesn't. No retry loop —
      // a retry masks the real failure and stalls the run.
      if (this.stopped) {
        return;
      }
      const {
        response: syncResult,
        status: syncStatus,
        networkError: syncNetworkError,
      } = await RemoteTransport.callEndpointDirect({
        connection: { remoteUrl, token, leadId },
        definition: syncEndpoints.POST,
        input: body,
        locale: defaultLocale,
        timeoutMs: 60_000,
      });
      if (!syncResult.success) {
        if (RemoteTransport.isSessionRejected(syncStatus, syncResult.message)) {
          const marked = await ConnRepo.markSessionRejected({
            id: conn.id,
            remoteUrl,
            token,
            leadId,
          });
          if (marked) {
            this.logger.error(
              "[WsConnection] Remote session rejected. Reconnect via remote-connect.",
              {
                instanceId: this.instanceId,
                peer: remoteUrl,
                httpStatus: syncStatus,
              },
            );
            if (_connections.get(this.instanceId) === this) {
              closeConnection(this.instanceId);
            }
          }
          return;
        }
        // The translated message is generic ("An error occurred") on a
        // network failure - peer URL, HTTP status and the network flag are
        // what say whether the peer was down, rejected us, or crashed.
        this.logger.warn("[WsConnection] pull-on-connect sync failed", {
          instanceId: this.instanceId,
          peer: remoteUrl,
          httpStatus: syncStatus,
          networkError: syncNetworkError,
          errorType: syncResult.errorType?.errorCode,
          message: syncResult.message,
        });
        return;
      }
      if (this.stopped) {
        return;
      }

      const data = syncResult.data;
      if (!data) {
        this.logger.warn(
          "[WsConnection] pull-on-connect: remote returned failure",
          {
            instanceId: this.instanceId,
          },
        );
        return;
      }

      if (data.syncPayloads) {
        await applySyncPayloads(
          data.syncPayloads,
          conn.userId,
          this.logger,
          conn.syncScope,
        );
      }
      if (this.stopped) {
        return;
      }

      const caps = data.capabilities
        ? zod
            .array(RemoteToolCapabilitySchema)
            .parse(JSON.parse(data.capabilities))
        : undefined;

      // Advance stored syncCursors from remoteCursors so next pull sends newer
      // cursors. The endpoint types remoteCursors as WidgetData; re-parse to the
      // strict SyncCursor shape before persisting.
      const parsedRemoteCursors = data.remoteCursors
        ? z
            .record(
              z.string(),
              z.union([StandardSyncCursorSchema, ThreadsSyncCursorSchema]),
            )
            .parse(data.remoteCursors)
        : undefined;
      const updatedCursors = parsedRemoteCursors
        ? { ...storedCursors, ...parsedRemoteCursors }
        : storedCursors;

      // Advance pushCursors for domains we actually pushed — next connect
      // pushes only records newer than these high-water marks.
      const updatedPushCursors = { ...storedPushCursors };
      for (const domain of Object.keys(pushPayloads)) {
        const highWater = pushHighWater[domain];
        if (highWater) {
          updatedPushCursors[domain] = highWater;
        }
      }

      await db
        .update(remoteConnections)
        .set({
          lastSyncedAt: new Date(),
          updatedAt: new Date(),
          syncCursors: updatedCursors,
          pushCursors: updatedPushCursors,
          // The peer stored our pushed snapshot — don't send it again.
          ...(sendCapabilities
            ? { sentCapabilitiesVersion: CAPABILITIES_VERSION }
            : {}),
          // The PEER's snapshot version — gates future returns of its caps.
          ...(caps && data.remoteCapabilitiesVersion
            ? { capabilitiesVersion: data.remoteCapabilitiesVersion }
            : {}),
          ...(caps ? { capabilities: caps } : {}),
        })
        .where(eq(remoteConnections.id, conn.id));

      this.logger.info("[WsConnection] pull-on-connect complete", {
        instanceId: this.instanceId,
        syncPayloadKeys: data.syncPayloads
          ? Object.keys(data.syncPayloads)
          : [],
        pushPayloadKeys: Object.keys(pushPayloads),
      });
    } catch (err) {
      this.logger.warn("[WsConnection] pull-on-connect error", {
        instanceId: this.instanceId,
        error: err instanceof Error ? err.message : String(err),
      });
    } finally {
      this.releasePullSlot = null;
      releasePullSlot();
    }
  }
}

// ─── Manager ──────────────────────────────────────────────────────────────────

/**
 * Registry of all active reverse-ws connections. Keyed by instanceId.
 * Lifecycle: demand-driven (open on first acquire, close after idle timeout).
 */
const _connections = new Map<string, WsConnection>();

/**
 * Active stream ref counts per instanceId.
 * >0 means at least one stream is actively using this connection.
 */
const _refCounts = new Map<string, number>();

/**
 * Idle close timers per instanceId.
 * Fires IDLE_TIMEOUT_MS after all streams release the connection.
 */
const _idleTimers = new Map<string, ReturnType<typeof setTimeout>>();

/** Close WS connection 5 minutes after last stream releases it. */
const IDLE_TIMEOUT_MS = 5 * 60 * 1000;

const _logger: EndpointLogger = createEndpointLogger(false, defaultLocale);

/** Reverse entries already reported as not dialable (once per process). */
const _reportedUndialable = new Set<string>();

/**
 * A REVERSE entry (written by connect-reverse when a peer registered with us)
 * whose transportMode is reverse-ws means register-time detection found the
 * peer's URL unreachable from here (NAT / loopback, e.g. a local instance that
 * registered as http://localhost:3000). The only path to that peer is the
 * socket IT holds to us, so we must never dial its URL - neither a WS nor the
 * HTTP pull. Dialing a loopback URL from a server hits the server itself, which
 * rejects the peer's token (403 "User public") on every retry.
 */
function isUndialableReverseEntry(row: {
  isReverseEntry: boolean;
  transportMode: string | null;
}): boolean {
  return row.isReverseEntry && row.transportMode === "reverse-ws";
}

/**
 * Load the active row for an outbound leg. Null when there is no active row
 * with a token, or when the row is a reverse entry we must not dial (reported
 * once per process with the reason, then debug).
 */
async function loadRowByInstanceId(
  instanceId: string,
  userId?: string,
): Promise<ConnectionConfig | "undialable" | null> {
  const [row] = await db
    .select(REMOTE_CONNECTION_METADATA_COLUMNS)
    .from(remoteConnections)
    .where(
      and(
        eq(remoteConnections.isActive, true),
        eq(remoteConnections.instanceId, instanceId),
        userId === undefined ? undefined : eq(remoteConnections.userId, userId),
      ),
    )
    .limit(1);
  if (!row?.token) {
    return null;
  }
  if (isUndialableReverseEntry(row)) {
    const details = {
      instanceId,
      peerUrl: row.remoteUrl,
      reason:
        "reverse entry with transportMode reverse-ws: the peer is only reachable through its own inbound socket, never by dialing its URL",
    };
    if (_reportedUndialable.has(row.id)) {
      _logger.debug("[Connector] Not dialing reverse-ws peer", details);
    } else {
      _reportedUndialable.add(row.id);
      _logger.info("[Connector] Not dialing reverse-ws peer", details);
    }
    return "undialable";
  }
  const decryptedToken = RemoteConnectionRepository.decryptToken(row.token);
  return {
    id: row.id,
    instanceId: row.instanceId,
    remoteUrl: row.remoteUrl,
    token: decryptedToken,
    leadId: row.leadId,
    userId: row.userId,
    remoteUserId: row.remoteUserId ?? null,
    capabilitiesVersion: row.capabilitiesVersion ?? null,
    sentCapabilitiesVersion: row.sentCapabilitiesVersion ?? null,
    syncScope: row.syncScope ?? null,
    syncCursors: row.syncCursors ?? null,
    pushCursors: row.pushCursors ?? null,
    transportMode: row.transportMode ?? null,
    remoteTransportMode: row.remoteTransportMode ?? null,
  };
}

/**
 * A connection needs an outbound reverse-ws SOCKET only when a leg is reverse-ws
 * — either WE reach the peer over reverse-ws (our transportMode) or the peer
 * reaches US over reverse-ws (remoteTransportMode). A fully direct-http pair
 * never opens a socket: cross-instance events ride the event bridge over HTTP.
 */
function configNeedsSocket(config: ConnectionConfig): boolean {
  return (
    config.transportMode === "reverse-ws" ||
    config.remoteTransportMode === "reverse-ws"
  );
}

/**
 * Get a live WsConnection by instanceId. Returns null if not connected.
 */
export function getWsConnection(
  instanceId: string,
  userId?: string,
): WsConnection | null {
  const connection = _connections.get(instanceId);
  return connection && (userId === undefined || connection.userId === userId)
    ? connection
    : null;
}

/**
 * Acquire a connection for a stream. Opens it on demand if not already connected.
 *
 * Increments the ref-count for the connection. Returns a release function that
 * decrements the ref-count. When the last holder calls release(), a 5-minute
 * idle timer starts; if nothing acquires within that window, the WS closes.
 *
 * Usage:
 *   const release = await acquireConnection(instanceId);
 *   try { ... use conn ... } finally { release(); }
 */
export async function acquireConnection(
  instanceId: string,
): Promise<() => void> {
  // Cancel any pending idle close — connection is being used again.
  const existingTimer = _idleTimers.get(instanceId);
  if (existingTimer !== undefined) {
    clearTimeout(existingTimer);
    _idleTimers.delete(instanceId);
    _logger.debug("[Connector] Cancelled idle timer (re-acquired)", {
      instanceId,
    });
  }

  // Lazy-open: if not connected, load config and open.
  if (!_connections.has(instanceId)) {
    const config = await loadRowByInstanceId(instanceId);
    if (!config || config === "undialable") {
      if (!config) {
        _logger.warn("[Connector] acquireConnection: no DB row found", {
          instanceId,
        });
      }
      // Return a no-op release so callers don't need to null-check.
      return () => {
        _logger.debug("[Connector] release called on failed acquire (noop)", {
          instanceId,
        });
      };
    }
    // Another process (the server launcher opens one at boot) already holds
    // the socket: a second one would deliver every frame twice. Its frames
    // reach this process through the local hub, so do not open a duplicate.
    const [liveRow] = await db
      .select({ wsConnectedAt: remoteConnections.wsConnectedAt })
      .from(remoteConnections)
      .where(eq(remoteConnections.id, config.id))
      .limit(1);
    if (liveRow?.wsConnectedAt) {
      _logger.debug("[Connector] Socket held by another process (noop)", {
        instanceId,
      });
    } else {
      const conn = new WsConnection(config, _logger);
      _connections.set(instanceId, conn);
      conn.start();
      _logger.debug("[Connector] Opened connection (demand)", { instanceId });
    }
  }

  // Increment ref count.
  _refCounts.set(instanceId, (_refCounts.get(instanceId) ?? 0) + 1);
  _logger.debug("[Connector] Acquired", {
    instanceId,
    refs: _refCounts.get(instanceId),
  });

  return () => {
    const current = _refCounts.get(instanceId) ?? 0;
    const next = Math.max(0, current - 1);
    _refCounts.set(instanceId, next);
    _logger.debug("[Connector] Released", { instanceId, refs: next });

    if (next === 0) {
      // Last holder released. Start idle timer.
      const timer = setTimeout(() => {
        _idleTimers.delete(instanceId);
        const conn = _connections.get(instanceId);
        if (conn) {
          conn.stop();
          _connections.delete(instanceId);
          _refCounts.delete(instanceId);
          _logger.debug("[Connector] Closed connection (idle timeout)", {
            instanceId,
          });
        }
      }, IDLE_TIMEOUT_MS);
      _idleTimers.set(instanceId, timer);
      _logger.debug("[Connector] Idle timer started", {
        instanceId,
        idleMs: IDLE_TIMEOUT_MS,
      });
    }
  };
}

/**
 * Open a single WS connection immediately — called after connect/register succeeds.
 * No restart needed. Idempotent: if already connected, resets idle timer.
 * Does NOT increment ref count — use acquireConnection() for stream-lifecycle tracking.
 */
export function openConnection(config: ConnectionConfig): void {
  // Cloud instances never open outbound WS connections.
  // They receive connections from local instances only.
  if (coreClientEnv.NEXT_PUBLIC_VIBE_MODE === VibeMode.CLOUD) {
    _logger.debug("[Connector] openConnection: skipped (cloud instance)", {
      instanceId: config.instanceId,
    });
    return;
  }

  // Two independent concerns are gated here separately:
  //   1. the ONE pull-on-connect (HTTP sync exchange) — runs for EVERY
  //      transport, direct-http included; it never touches the socket.
  //   2. the persistent outbound WS socket — opened ONLY when a leg is
  //      reverse-ws (configNeedsSocket). A fully direct-http pair rides the
  //      event bridge over HTTP and must NEVER open a socket (that is the
  //      "ws://…/ws closed before established" noise we eliminated).
  const needsSocket = configNeedsSocket(config);

  // Cancel idle close if pending — explicit re-open is a signal to keep alive.
  const timer = _idleTimers.get(config.instanceId);
  if (timer !== undefined) {
    clearTimeout(timer);
    _idleTimers.delete(config.instanceId);
  }

  // Already have a live (socketed) connection for this instance → nothing to do.
  // For direct-http there is no registered connection, so this never short-
  // circuits the pull below.
  if (needsSocket && _connections.has(config.instanceId)) {
    _logger.debug("[Connector] openConnection: already connected (noop)", {
      instanceId: config.instanceId,
    });
    return;
  }

  const conn = new WsConnection(config, _logger);
  if (needsSocket) {
    // reverse-ws leg: register + open the persistent socket.
    _connections.set(config.instanceId, conn);
    conn.start();
    _logger.debug("[Connector] Opened connection (hot)", {
      instanceId: config.instanceId,
    });
  } else {
    _logger.debug(
      "[Connector] openConnection: direct-http — pull only, no socket",
      { instanceId: config.instanceId },
    );
  }
  // Fire the ONE pull-on-connect for this fresh connection lifetime, over HTTP,
  // independent of WS open (which can be delayed/flaky in dev, and absent
  // entirely for direct-http). This is the sole sync per connect; from here on
  // state rides live remote events (WS for reverse-ws legs, the HTTP event
  // bridge for direct-http). For direct-http the transient `conn` exists only
  // to run this pull and is then discarded (not registered).
  conn.doPullNow();
}

/**
 * Run one sync exchange (push local changes + pull the peer's) with a peer NOW,
 * without touching its socket. For changes that reached the DB without a live
 * relay (e.g. an inference-provider turn whose messages were written by events
 * the peer itself sent) - the peer would otherwise only see them on the next
 * connect. Fire-and-forget.
 */
export async function syncConnectionNow(instanceId: string): Promise<void> {
  const live = _connections.get(instanceId);
  if (live) {
    live.doPullNow();
    return;
  }
  const config = await loadRowByInstanceId(instanceId);
  if (config && config !== "undialable") {
    new WsConnection(config, _logger).doPullNow();
  }
}

/**
 * Restart a connection with fresh DB state — close, reload row, reopen.
 * Called after token rotation (reauth), rename, or transport flips so the
 * live channel picks up new credentials immediately instead of reconnecting
 * forever with a stale token.
 */
export async function restartConnection(
  instanceId: string,
  userId?: string,
): Promise<void> {
  const existing = getWsConnection(instanceId);
  if (existing && userId !== undefined && existing.userId !== userId) {
    return;
  }
  closeConnection(instanceId);
  const config = await loadRowByInstanceId(instanceId, userId);
  if (config === "undialable") {
    // Reported once by loadRowByInstanceId; the peer's own socket carries it.
    return;
  }
  if (!config) {
    _logger.warn(
      "[Connector] restartConnection: no active row — staying closed",
      {
        instanceId,
      },
    );
    return;
  }
  // openConnection fires the single pull-on-connect for the fresh lifetime
  // (over HTTP, independent of WS open) — no separate pull needed here.
  openConnection(config);
}

/**
 * Close a single WS connection immediately — called after disconnect.
 * No restart needed. Idempotent: if not connected, does nothing.
 * Cancels any pending idle timer.
 */
export function closeConnection(instanceId: string): void {
  const timer = _idleTimers.get(instanceId);
  if (timer !== undefined) {
    clearTimeout(timer);
    _idleTimers.delete(instanceId);
  }
  _refCounts.delete(instanceId);

  const existing = _connections.get(instanceId);
  if (!existing) {
    return;
  }
  existing.stop();
  _connections.delete(instanceId);
  _logger.debug("[Connector] Closed connection (hot)", { instanceId });
}

/**
 * Admin-forced reset — close all open connections and clear state.
 * Next acquireConnection() call will re-open on demand.
 * Used by debug/admin tooling only.
 */
export function reloadWsProviderConnector(instanceId?: string): void {
  if (instanceId) {
    closeConnection(instanceId);
  } else {
    for (const [id, timer] of _idleTimers) {
      clearTimeout(timer);
      _idleTimers.delete(id);
    }
    _refCounts.clear();
    for (const conn of _connections.values()) {
      conn.stop();
    }
    _connections.clear();
    _logger.debug("[Connector] All connections reset (admin)");
  }
}
