"use client";

/**
 * WebSocket Client — single shared browser connection + imperative subscribe API.
 *
 * One WebSocket per browser tab. All channel subscriptions are virtual: the
 * client sends `{type:"subscribe", channel, locale, descriptor?}` /
 * `{type:"unsubscribe", channel}`; the server filters broadcasts accordingly. For
 * endpoint (ws-*) channels the structured `descriptor` lets the server rebuild
 * and authorize the canonical channel (it never trusts the raw channel string).
 *
 * Auth is handled via httpOnly cookies (sent automatically on same-origin).
 *
 * Consumers use `useEndpointSubscription`, which derives the channel + descriptor
 * from the endpoint definition and applies events to the React Query cache. This
 * module is the transport beneath it: `subscribeToChannel` registers a handler,
 * `preWarmChannel` opens the socket early (e.g. just before a stream POST).
 *
 * Catch-up after reconnect: every event carries a per-channel replay `seq`.
 * The client remembers the last one per channel and, when the socket comes
 * back (network blip, deploy drain 1012, the other HA node), resubscribes with
 * `since`; the server replays what was published in the gap. When the gap is
 * older than the server's buffer it answers `complete: false` and the
 * channel's resync handlers refetch instead (`onChannelResync`).
 */

import { getRawCookieString } from "next-vibe/ui/lib/cookies";
import {
  addDocumentListener,
  addWindowListener,
  getVisibilityState,
} from "next-vibe/ui/lib/dom";
import { getCurrentHost, getCurrentProtocol } from "next-vibe/ui/lib/location";
import { isOnline } from "next-vibe/ui/lib/media";

import { CSRF_TOKEN_COOKIE_NAME } from "@/env/constants";

import type { CountryLanguage } from "../../core/i18n/core/config";
import {
  browserTransportComparison,
  recordBrowserTransportFailure,
} from "../../logger/browser-transport-evidence";
import { currentBuildId } from "../../logger/chunk-reload";
import { OperationalOutcome } from "../../logger/operational-outcomes";
import { readPageBuildId } from "../../logger/page-build-header";
import { navigationTimingEvidence } from "../../logger/resource-diagnostics";
import type { EndpointLogger, LoggerMetadata } from "../../logger/types";
import { mintRequestId } from "../../logger/with-log-context";
import type {
  EventHandler,
  WsChannelDescriptor,
  WsClientMessage,
  WsSubscribedFrame,
  WsWireMessage,
} from "../core/types";
import {
  describeRejectedWsClientFrame,
  parseWsClientFrame,
  WS_BROWSER_HEARTBEAT_FRAME,
  WS_BROWSER_HEARTBEAT_PARAM,
  WS_DOCUMENT_BUILD_PARAM,
} from "../core/types";
import {
  classifyWsDrop,
  DEVICE_SUSPEND_MIN_MS,
  WS_BROWSER_HEARTBEAT_STALE_CODE,
  WS_SERVICE_RESTART_CODE,
} from "./drop-cause";

/**
 * Internal wire handler — accepts wire-protocol data (WsWireMessage["data"]).
 * This is the widest Zod output type; consumers narrow it via generics.
 */
type WireHandler = EventHandler<WsWireMessage["data"]>;

/**
 * Per-channel subscription state. The physical WS connection is shared; this
 * tracks the virtual subscriptions multiplexed over it.
 */
interface ChannelState {
  /** Handlers per event name (always "__event__" for endpoint channels). */
  listeners: Map<string, Set<WireHandler>>;
  /** Locale used when subscribing — sent to the server for authorization. */
  locale: CountryLanguage;
  /** Which browser entry point first registered this channel. */
  subscribeSource: "listener" | "prewarm";
  /**
   * Structured descriptor for endpoint (ws-*) channels. The server rebuilds and
   * authorizes the channel from this; absent for user-scoped (user/{uid}/…)
   * channels, which are authorized by identity prefix alone.
   * Stored so reconnect re-sends it with the subscription.
   */
  descriptor?: WsChannelDescriptor;
  /**
   * Last replay seq delivered on this channel (from any socket). Sent as
   * `since` on resubscribe so the server replays the gap. null = nothing seen
   * yet (first subscribe).
   */
  lastSeq: number | null;
  /**
   * The server acked this channel's subscribe on the CURRENT socket. Only then
   * is `seq <= lastSeq` a duplicate: an older server build without replay
   * numbers its frames differently, so dedupe stays off until it acks.
   */
  acked: boolean;
  /**
   * Subscribed before an identity change. The new socket defers it: the
   * owning widgets re-subscribe for the new identity themselves (their user
   * changed), and resending the old identity's channels would only be denied.
   * Whatever is still mounted after the grace period is resubscribed.
   */
  identityStale: boolean;
  refreshGuestIdentity: boolean;
}

/** RFC 6455 close code the server sends on a restart or deploy drain. */
/** Our own close code: the tab's identity changed, reconnect with new cookies. */
const WS_IDENTITY_CHANGED_CODE = 4001;
/** Browser close code when the connection ends without a close frame. */
const WS_ABNORMAL_CLOSE_CODE = 1006;
/** How long the new socket waits before resubscribing pre-switch channels. */
const IDENTITY_RESUBSCRIBE_GRACE_MS = 3_000;
/** Report the drop after this much time available to recover. */
const DROP_REPORT_AFTER_MS = 20_000;
/** How often to check whether an open outage is due to be reported. */
const DROP_CHECK_INTERVAL_MS = 5_000;
/** Bound a foreground browser upgrade, including the first connection. */
const HANDSHAKE_TIMEOUT_MS = 15_000;
/** A drained node has a serving peer. Retry one slow foreground upgrade early. */
const FIRST_RESTART_HANDSHAKE_MS = 5_000;
/**
 * First foreground retry after an established-socket drop (`1006` / `4002` /
 * `4004`). Reusing a wedged TCP/H2 flow used to burn 15 s of the 20 s outage
 * window, starving the second retry to ~2.8 s (prod `8YJqDpD3i5wDO2Mv`,
 * `PhBgxALrYEsYw4zo`). Abort a stalled first retry at 5 s so Retry 2 starts
 * around ~7 s and gets the full 15 s budget inside the 20 s outage deadline.
 */
const FIRST_DROP_RETRY_HANDSHAKE_MS = 5_000;
/** Retry early when a connection loss interrupted the background socket. */
const FIRST_WAKE_HANDSHAKE_MS = 4_000;
/**
 * Re-send unacknowledged post-reconnect subscriptions once partway through the
 * recovery window before reporting `[WS Client] Reconnected socket did not
 * restore subscriptions` (prod `SNMSvAKXqgQUnhQT`).
 */
const SUBSCRIPTION_RECOVERY_RETRY_MS = 5_000;
/** Brief settle beat on visibility restore after background park so mobile/OS
 * network stacks finish resuming before opening /ws (mirrors BFCache 150ms). */
const VISIBILITY_RESUME_SETTLE_MS = 200;
/** Retry an exhausted connection slowly while the tab is visible and online. */
const RECONNECT_COOLDOWN_MS = 60_000;
const MAX_FAST_RECONNECT_ATTEMPTS = 6;
/**
 * RFC 6455 readyState values, read from the spec instead of the WebSocket
 * global. A page script or extension that swaps window.WebSocket for a
 * wrapper class can drop the static constants: with `WebSocket.OPEN`
 * undefined, `null?.readyState === WebSocket.OPEN` was true, connect() never
 * opened a socket and the first subscribe threw "Cannot read properties of
 * null (reading 'send')" into the layout ErrorBoundary (2026-11-20/27).
 */
const WS_CONNECTING = 0;
const WS_OPEN = 1;
const WS_CLOSING = 2;
const WS_CLOSED = 3;
/**
 * Background park: a hidden tab's socket is closed by us (1000) once it has
 * been quiet this long, and reopened with replay when the tab is visible
 * again. Browsers and mobile OSes otherwise kill or freeze a hidden tab's
 * socket on their own schedule (Android Chrome kills hidden sockets at ~4.9s;
 * iOS suspends right after hiding). Parking at 3s closes cleanly before the
 * OS tears the socket down mid-idle.
 */
const BACKGROUND_PARK_QUIET_MS = 3_000;
/**
 * Right after a stream request (preWarmChannel) the channel can go quiet
 * between steps (tool calls, media generation) while the answer is still
 * running. Wait longer before parking so a hidden tab keeps receiving it.
 */
const STREAM_PARK_QUIET_MS = 30_000;
const STREAM_ACTIVITY_WINDOW_MS = 10 * 60_000;
/**
 * Liveness tick of a visible page. A gap in it means the device slept or
 * froze the page (laptop lid, screen lock, occluded window) while the page
 * still counted as visible: the browser stops answering pings, the server
 * closes the socket, and the close only surfaces on wake. Without this such
 * drops were indistinguishable from a real mid-session cut ("silent-drop").
 */
const LIVENESS_TICK_MS = 5_000;
/**
 * Hidden at least this long, a resume reconciles over HTTP instead of trusting
 * the socket: one liveness tick, the shortest silence the client can tell
 * apart from a live socket. Shorter trips rely on the resume probe alone.
 */
const RESUME_RECONCILE_HIDDEN_MS = LIVENESS_TICK_MS;
/** The hub pings every 20s. Allow three missed replies and scheduling slack. */
const BROWSER_HEARTBEAT_DEADLINE_MS = 65_000;
const BROWSER_HEARTBEAT_STALE_REASON = "browser-heartbeat-silent";
/**
 * Resume probe: the hub's ping cadence, used as the probe deadline until this
 * socket has shown its own gap between two heartbeats.
 */
const HUB_PING_INTERVAL_MS = 20_000;
/** A live socket answers a resubscribe within a few of its own ack round trips. */
const RESUME_PROBE_ACK_FACTOR = 4;
const RESUME_PROBE_STALE_REASON = "resume-probe-silent";
const BACKGROUND_PARK_CLOSE_CODE = 1000;
const BACKGROUND_PARK_CLOSE_REASON = "background-park";
/**
 * Mobile OS background network policies (e.g. Android Doze / App Standby) abort
 * hidden WebSocket handshakes locally within milliseconds before any packet
 * reaches our edge. Two consecutive rapid hidden 1006 handshake aborts prove
 * the OS is blocking background sockets: stop burning retries and wait for
 * foreground visibility instead of tripping the outage deadline while hidden.
 */
const HIDDEN_NETWORK_BLOCK_HANDSHAKE_MS = 250;
const HIDDEN_NETWORK_BLOCK_CONSECUTIVE_FAILURES = 2;
/**
 * Background tab timer throttling (e.g. Android Chrome clamping hidden timers
 * to >=1 Hz while suspending background sockets) causes hidden 4003 handshake
 * timeouts to overrun their scheduled reconnect/handshake deadlines by >=500ms.
 */
const HIDDEN_TIMER_THROTTLE_OVERRUN_MS = 500;

declare global {
  /** Page Lifecycle API (Chromium): fired when a page is frozen / runs again. */
  interface DocumentEventMap {
    freeze: Event;
    resume: Event;
  }
}

// Shared connection state
let sharedWs: WebSocket | null = null;
let checkSocketHeartbeat:
  | ((now: number, resumeProbeExpired?: boolean) => void)
  | null = null;
/**
 * Slowest subscribe -> subscribed round trip seen on the current socket, and
 * when each channel's last subscribe left. The resume probe deadline grows
 * from these real measurements.
 */
let slowestSubscribeAckMs: number | null = null;
const subscribeSentAt = new Map<string, number>();
/** Gap between the last two hub heartbeats on the current socket. */
let browserHeartbeatGapMs: number | null = null;
let resumeProbe: {
  timer: ReturnType<typeof setTimeout>;
  pendingChannels: Set<string>;
  observedInbound: boolean;
} | null = null;
let pendingHandshake: {
  requestId: string;
  startedAt: number;
  visibleAtStart: boolean;
  timedOut: boolean;
  expire: () => void;
  resumedFromBackgroundPark: boolean;
  wakeVisibleMs: number;
  wakeVisibleSince: number | null;
} | null = null;
let handshakeTimer: ReturnType<typeof setTimeout> | null = null;
let reconnectAttempts = 0;
// Once fast retries run out, an active tab retries at a slower rate.
let reconnectPaused = false;
let reconnectTimer: ReturnType<typeof setTimeout> | null = null;

// Virtual channel subscriptions: channel → ChannelState
const channels = new Map<string, ChannelState>();

// Gap-too-old handlers per channel (refetch the channel's data). Kept apart
// from ChannelState so a handler can register before/after the subscription.
const resyncHandlers = new Map<string, Map<() => void, () => boolean>>();
const guestIdentityChangeHandlers = new Set<() => void>();

// Last real logger handed to connect(): the visibility-restore reconnect has
// no caller of its own, and a no-op logger there hid every failure after it.
let lastLogger: EndpointLogger | null = null;
// When the socket last went down - reported with the recovery so a flaky
// connection shows how long live updates were missing.
let disconnectedAt: number | null = null;
// Navigation/close tears the socket down on purpose - not a reportable drop.
let pageUnloading = false;
// When the current socket opened / last delivered a frame. A drop report with
// these tells a handshake failure (never opened), an idle cut by a proxy or
// carrier (long silence before the close) and a server kill mid-traffic apart;
// the close code alone is 1006 for all of them.
let openedAt: number | null = null;
let lastFrameAt: number | null = null;
let lastApplicationEventAt: number | null = null;
let lastVisibilityChangeAt: number | null = null;
let lastNetworkChangeAt: number | null = null;
let lastPageCacheRestoreAt: number | null = null;
// Background park state: when the last stream request pre-warmed a channel,
// the pending quiet check, and whether the current outage waits for the tab
// to become visible again instead of retrying in the background.
let lastPreWarmAt: number | null = null;
let parkTimer: ReturnType<typeof setTimeout> | null = null;
let backgroundParkedAt: number | null = null;
let visibilityResumeTimer: ReturnType<typeof setTimeout> | null = null;
let reconnectHeldForVisibility = false;
let reconnectHeldForCookieLoss = false;
let livenessTimer: ReturnType<typeof setInterval> | null = null;
let lastLivenessTickAt: number | null = null;
let lastDeviceResumeAt: number | null = null;
// Evidence that the page was away long enough for its socket to be dead
// without a close (hidden for a while, frozen, offline, BFCache). The next
// resume then reconciles every owned channel with the server over HTTP.
let hiddenSinceAt: number | null = null;
let awayEvidence: "frozen" | "offline" | "page-cache" | null = null;
// Channels whose data a resume refetched while their replay cursor was
// dropped: their next subscribe ack refetches once more, covering the events
// between that first refetch and the fresh cursor.
const resyncAfterAck = new Set<string>();

/** Close details of the socket that started the current outage. */
interface DropInfo {
  requestId: string;
  closedAtMs: number;
  closeObservation: {
    source:
      | "native-event"
      | "handshake-deadline"
      | "heartbeat-deadline"
      | "resume-probe-deadline";
    socketState: number;
    errorToCloseMs: number | null;
  };
  code: number;
  reason: string;
  wasClean: boolean;
  /** True when the server sent 1012 or an explicit server-restart frame before close. */
  plannedRestart: boolean;
  /** True when this handshake was the first wake reconnect after background-park. */
  resumedFromBackgroundPark: boolean;
  /** How long the tab sat background-parked before waking (null = not post-park). */
  parkedForMs: number | null;
  online: boolean;
  /** Tab was hidden when the socket closed (mobile background, frozen tab). */
  hiddenAtClose: boolean;
  backgroundParkScheduled: boolean;
  channelCount: number;
  /** null = the socket never opened (handshake/upgrade failed) */
  connectedForMs: number | null;
  handshakeMs: number;
  handshakeTimedOut: boolean;
  handshakeVisibleAtStart: boolean;
  handshakeContext: ReturnType<typeof readHandshakeContext> & {
    /** Visible, online time before a parked socket's first upgrade failed. */
    wakeVisibleMs: number | null;
    browserHeartbeatAgeMs: number | null;
    sinceLastApplicationEventMs: number | null;
    backgroundActivityRemainingMs: number;
  };
  backgroundStreamRetryUntil: number | null;
  firstBackgroundRetryAt: number | null;
  backgroundRetrySuspendedMs: number;
  backgroundNetworkBlocked: boolean;
  foregroundWakeRecoveryGranted: boolean;
  sawOfflineDuringDrop: boolean;
  socketErrorPhase: "handshake" | "connected" | null;
  lastValidFrame:
    | "event"
    | "batch"
    | "subscribed"
    | "guest-identity-changed"
    | "server-restart"
    | null;
  acknowledgedChannels: number;
  sinceLastFrameMs: number | null;
  msSinceVisibilityChange: number | null;
  msSinceNetworkChange: number | null;
  /** Liveness-timer gap right before the close (null = tab hidden). */
  deviceSuspendedMs: number | null;
  /** Time since the last device suspend of a visible page ended. */
  msSinceDeviceResume: number | null;
}
// The current outage: its first close, whether it was reported, and how long
// it lasted while the user could notice it (tab visible + browser online).
let pendingDrop: DropInfo | null = null;
let backgroundRetryClock: { checkedAt: number; wasHidden: boolean } | null =
  null;
let dropReported = false;
let reconnectExhaustionReported = false;
let dropReconnectCount = 0;
let failedHandshakesDuringDrop = 0;
interface FailedRetry {
  [key: string]: string | number | boolean | null | undefined;
  requestId: string;
  startedAtMs: number;
  durationMs: number;
  closeCode: number;
  timedOut: boolean;
  visibleAtStart: boolean;
  onlineAtClose: boolean;
  socketErrorPhase?: DropInfo["socketErrorPhase"];
  closeSource?: DropInfo["closeObservation"]["source"];
}
let firstFailedRetry: FailedRetry | null = null;
const retryHandshakes: FailedRetry[] = [];
let lastFailedHandshakeRequestId: string | null = null;
let lastFailedHandshakeMs: number | null = null;
let lastFailedHandshakeCode: number | null = null;
let lastFailedHandshakeContext:
  | (ReturnType<typeof readHandshakeContext> & {
      timedOut: boolean;
      socketErrorPhase: DropInfo["socketErrorPhase"];
      visibleAtStart: boolean;
      visibleAtClose: boolean;
      onlineAtClose: boolean;
      msSinceVisibilityChange: number | null;
    })
  | null = null;
let slowestFailedHandshake: {
  requestId: string;
  durationMs: number;
  closeCode: number;
  timedOut: boolean;
} | null = null;
let maxReconnectTimerOverrunMs = 0;
let noticeableDownMs = 0;
let noticeableSince: number | null = null;
let dropCheckTimer: ReturnType<typeof setInterval> | null = null;

function isTabVisible(): boolean {
  return typeof window === "undefined" || getVisibilityState() === "visible";
}

function readHandshakeContext(): ReturnType<typeof navigationTimingEvidence> & {
  csrfCookieReadable: boolean | null;
  msSincePageCacheRestore: number | null;
} {
  let csrfCookieReadable: boolean | null = null;
  try {
    csrfCookieReadable = getRawCookieString()
      .split(";")
      .some((cookie) =>
        cookie.trimStart().startsWith(`${CSRF_TOKEN_COOKIE_NAME}=`),
      );
  } catch {
    // A browser can prohibit document.cookie access for this frame.
  }
  return {
    ...navigationTimingEvidence(),
    csrfCookieReadable,
    msSincePageCacheRestore:
      lastPageCacheRestoreAt === null
        ? null
        : Math.max(0, Date.now() - lastPageCacheRestoreAt),
  };
}

function currentNoticeableDownMs(): number {
  return (
    noticeableDownMs +
    (noticeableSince === null ? 0 : Date.now() - noticeableSince)
  );
}

function currentWakeVisibleMs(
  handshake: NonNullable<typeof pendingHandshake>,
  now: number,
): number {
  return (
    handshake.wakeVisibleMs +
    (handshake.wakeVisibleSince === null ? 0 : now - handshake.wakeVisibleSince)
  );
}

function updateDropVisibility(): void {
  if (pendingHandshake?.resumedFromBackgroundPark) {
    const now = Date.now();
    pendingHandshake.wakeVisibleMs = currentWakeVisibleMs(
      pendingHandshake,
      now,
    );
    pendingHandshake.wakeVisibleSince =
      isTabVisible() && isOnline() ? now : null;
  }
  if (disconnectedAt !== null) {
    const now = Date.now();
    updateBackgroundRetryClock(now);
    noticeableDownMs = currentNoticeableDownMs();
    noticeableSince = isTabVisible() && isOnline() ? now : null;
    if (
      pendingDrop?.hiddenAtClose &&
      !pendingDrop.foregroundWakeRecoveryGranted &&
      !dropReported &&
      isTabVisible() &&
      isOnline() &&
      hasOnlyHiddenFailedRetries()
    ) {
      // Every failed retry so far ran while hidden. Grant the foreground wake
      // the full visible-online recovery budget instead of letting background
      // failures trip the wall deadline seconds after the user returns.
      pendingDrop.foregroundWakeRecoveryGranted = true;
    }
  }
}

function stopDropCheck(): void {
  if (dropCheckTimer !== null) {
    clearInterval(dropCheckTimer);
    dropCheckTimer = null;
  }
}

function dropWallStartedAt(drop: DropInfo): number {
  return drop.hiddenAtClose
    ? (drop.firstBackgroundRetryAt ?? drop.closedAtMs)
    : drop.closedAtMs;
}

function isHiddenNetworkBlockedRetry(retry: FailedRetry): boolean {
  if (retry.visibleAtStart) {
    return false;
  }
  const rapidLocalAbort =
    !retry.timedOut &&
    retry.closeCode === WS_ABNORMAL_CLOSE_CODE &&
    retry.socketErrorPhase === "handshake" &&
    retry.durationMs < HIDDEN_NETWORK_BLOCK_HANDSHAKE_MS;
  const throttledBackgroundTimeout =
    retry.timedOut &&
    retry.closeCode === 4003 &&
    retry.closeSource === "handshake-deadline" &&
    (maxReconnectTimerOverrunMs >= HIDDEN_TIMER_THROTTLE_OVERRUN_MS ||
      retry.durationMs >=
        FIRST_WAKE_HANDSHAKE_MS + HIDDEN_TIMER_THROTTLE_OVERRUN_MS);
  return rapidLocalAbort || throttledBackgroundTimeout;
}

function isBackgroundNetworkBlocked(): boolean {
  if (retryHandshakes.length < HIDDEN_NETWORK_BLOCK_CONSECUTIVE_FAILURES) {
    return false;
  }
  return retryHandshakes
    .slice(-HIDDEN_NETWORK_BLOCK_CONSECUTIVE_FAILURES)
    .every(isHiddenNetworkBlockedRetry);
}

function hasOnlyHiddenFailedRetries(): boolean {
  return (
    failedHandshakesDuringDrop > 0 &&
    retryHandshakes.length > 0 &&
    retryHandshakes.every((retry) => !retry.visibleAtStart)
  );
}

function usesVisibleDropClock(): boolean {
  const drop = pendingDrop;
  if (drop !== null && (!drop.online || drop.sawOfflineDuringDrop)) {
    // Offline time cannot recover the socket; count only visible+online time
    // so returning online grants the full recovery budget (prod 1-C1bOyhFP3vY6Wb).
    return true;
  }
  if (drop?.hiddenAtClose && drop.firstBackgroundRetryAt === null) {
    // Background timers may never run before the user returns. The first
    // foreground upgrade still needs its budget when that happens.
    return true;
  }
  if (
    drop?.hiddenAtClose &&
    (drop.backgroundNetworkBlocked || drop.foregroundWakeRecoveryGranted)
  ) {
    return true;
  }
  const retryUntil = drop?.backgroundStreamRetryUntil ?? null;
  // A visibility-held retry can outlive a short remaining stream window.
  // Keep the wall deadline if it was reachable while background work was due.
  return (
    reconnectHeldForVisibility &&
    (retryUntil === null ||
      (drop !== null &&
        retryUntil - dropWallStartedAt(drop) < DROP_REPORT_AFTER_MS))
  );
}

function updateBackgroundRetryClock(now: number): void {
  const drop = pendingDrop;
  if (!drop?.hiddenAtClose || drop.firstBackgroundRetryAt === null) {
    return;
  }
  const retryUntil = drop.backgroundStreamRetryUntil;
  if (retryUntil === null) {
    return;
  }
  const previous = backgroundRetryClock ?? {
    checkedAt: drop.firstBackgroundRetryAt,
    wasHidden: true,
  };
  const expectedCheck = previous.checkedAt + DROP_CHECK_INTERVAL_MS;
  if (previous.wasHidden && now - expectedCheck >= DEVICE_SUSPEND_MIN_MS) {
    // When the scheduler skips outage checks, retry and handshake timers can
    // be late too. Exclude that hidden gap from the time available for retry.
    drop.backgroundRetrySuspendedMs += Math.max(
      0,
      Math.min(now, retryUntil) - expectedCheck,
    );
  }
  backgroundRetryClock = { checkedAt: now, wasHidden: !isTabVisible() };
}

function dropDeadlineElapsedMs(droppedAt: number, now: number): number {
  updateBackgroundRetryClock(now);
  const visibleMs = currentNoticeableDownMs();
  if (usesVisibleDropClock()) {
    return visibleMs;
  }
  const drop = pendingDrop;
  if (drop?.hiddenAtClose && drop.backgroundStreamRetryUntil !== null) {
    const backgroundElapsedMs =
      Math.min(now, drop.backgroundStreamRetryUntil) -
      dropWallStartedAt(drop) -
      drop.backgroundRetrySuspendedMs;
    return Math.max(visibleMs, backgroundElapsedMs);
  }
  return Math.max(
    visibleMs,
    now - (drop ? dropWallStartedAt(drop) : droppedAt),
  );
}

function lastFailedRetryTransport(): ReturnType<
  typeof browserTransportComparison
> {
  const retry = retryHandshakes.at(-1);
  return retry
    ? browserTransportComparison("http", retry.startedAtMs + retry.durationMs)
    : undefined;
}

function dropEvidence(
  reportedAt: number,
  droppedAt: number,
): Record<string, LoggerMetadata> {
  const { firstBackgroundRetryAt = null, ...observedDrop } = pendingDrop ?? {};
  return {
    ...observedDrop,
    firstBackgroundRetryDelayMs:
      firstBackgroundRetryAt === null
        ? null
        : firstBackgroundRetryAt - droppedAt,
    plannedRestart:
      pendingDrop?.plannedRestart ??
      pendingDrop?.code === WS_SERVICE_RESTART_CODE,
    dropCause: pendingDrop
      ? classifyWsDrop({ ...pendingDrop, maxReconnectTimerOverrunMs })
      : null,
    browserTransportDetail: pendingDrop
      ? browserTransportComparison("http", pendingDrop.closedAtMs)
      : undefined,
    lastFailedRetryTransport: lastFailedRetryTransport(),
    offlineMs: reportedAt - droppedAt,
    noticeableDownMs: currentNoticeableDownMs(),
    attempts: dropReconnectCount,
    failedHandshakesDuringDrop,
    firstFailedRetry,
    retryHandshakes: [...retryHandshakes],
    lastFailedHandshakeRequestId,
    lastFailedHandshakeMs,
    lastFailedHandshakeCode,
    lastFailedHandshakeContext,
    slowestFailedHandshake,
    maxReconnectTimerOverrunMs,
    reconnectPaused,
    reconnectHeldForVisibility,
    activeChannelCount: channels.size,
    replayableChannelCount: [...channels.values()].filter(
      (channel) => channel.lastSeq !== null,
    ).length,
    pendingHandshakeRequestId: pendingHandshake?.requestId ?? null,
    pendingHandshakeMs: pendingHandshake
      ? reportedAt - pendingHandshake.startedAt
      : null,
    pendingHandshakeVisibleAtStart: pendingHandshake?.visibleAtStart ?? null,
    msSinceVisibilityChangeAtReport:
      lastVisibilityChangeAt === null
        ? null
        : reportedAt - lastVisibilityChangeAt,
    retryScheduled: reconnectTimer !== null,
    visibleAtReport: isTabVisible(),
    onlineAtReport: isOnline(),
  };
}

/**
 * Stay well below the 24-hour CSRF cookie TTL so normal idle-tab cookie
 * expiration can never be mistaken for an active mid-session cookie wipe.
 */
const MID_SESSION_COOKIE_LOSS_MAX_CONNECTED_MS = 12 * 60 * 60 * 1000;

/**
 * Browser cookie/site-data wipe mid-session: the dropped socket opened with a
 * readable CSRF cookie less than 12 hours earlier, and a fast online handshake
 * retry then failed with 1006 after cookies disappeared on the document (prod
 * `L8Y-HbrfLLMjhvfl`: S2 rejected `/ws` with 401 `hasCookieHeader: false`).
 */
function isMidSessionCookieLossDrop(): boolean {
  return (
    pendingDrop !== null &&
    pendingDrop.handshakeContext.csrfCookieReadable === true &&
    pendingDrop.connectedForMs !== null &&
    pendingDrop.connectedForMs < MID_SESSION_COOKIE_LOSS_MAX_CONNECTED_MS &&
    failedHandshakesDuringDrop > 0 &&
    lastFailedHandshakeContext !== null &&
    lastFailedHandshakeContext.csrfCookieReadable === false &&
    lastFailedHandshakeCode === WS_ABNORMAL_CLOSE_CODE &&
    !lastFailedHandshakeContext.timedOut &&
    lastFailedHandshakeContext.socketErrorPhase === "handshake" &&
    lastFailedHandshakeContext.onlineAtClose &&
    readHandshakeContext().csrfCookieReadable === false
  );
}

function reportDrop(
  logger: EndpointLogger,
  dropReportTrigger: "deadline" | "pagehide" | "cookie-loss",
  lateOpen?: { requestId: string; handshakeMs: number },
): void {
  if (disconnectedAt === null || dropReported) {
    return;
  }
  dropReported = true;
  stopDropCheck();

  const reportedAt = Date.now();
  const evidence = {
    ...dropEvidence(reportedAt, disconnectedAt),
    recovered: false,
    dropReportTrigger,
    deadlineClock:
      dropReportTrigger === "deadline"
        ? usesVisibleDropClock()
          ? "visible-online"
          : "wall"
        : null,
    deadlineObservedBy:
      dropReportTrigger !== "deadline"
        ? null
        : lateOpen
          ? "late-transport-open"
          : "deadline-check",
    ...(lateOpen && {
      reconnectRequestId: lateOpen.requestId,
      reconnectHandshakeMs: lateOpen.handshakeMs,
    }),
  };
  const isCleanUnloadClose = pendingDrop?.code === 1001 && pendingDrop.wasClean;
  const isPlannedRestartBeforeFailure =
    (pendingDrop?.plannedRestart === true ||
      pendingDrop?.code === WS_SERVICE_RESTART_CODE) &&
    failedHandshakesDuringDrop === 0;
  if (dropReportTrigger === "cookie-loss" || isMidSessionCookieLossDrop()) {
    logger.info(OperationalOutcome.WS_SESSION_COOKIES_CLEARED, evidence);
    return;
  }
  if (
    dropReportTrigger === "pagehide" &&
    pendingDrop !== null &&
    (isCleanUnloadClose || isPlannedRestartBeforeFailure) &&
    reportedAt - pendingDrop.closedAtMs < FIRST_RESTART_HANDSHAKE_MS
  ) {
    logger.info(OperationalOutcome.WS_CLOSED_ON_UNLOAD, evidence);
    return;
  }
  logger.error(
    dropReportTrigger === "deadline"
      ? "[WS Client] Connection did not recover by the outage deadline"
      : "[WS Client] Connection was still down when the page left",
    evidence,
  );
}

interface SubscriptionRecovery {
  logger: EndpointLogger;
  evidence: Record<string, LoggerMetadata>;
  pending: Set<string>;
  incomplete: boolean;
  retrySent: boolean;
  retryTimer: ReturnType<typeof setTimeout> | null;
  timer: ReturnType<typeof setTimeout>;
}

let subscriptionRecovery: SubscriptionRecovery | null = null;

function clearSubscriptionRecovery(): void {
  if (subscriptionRecovery) {
    if (subscriptionRecovery.retryTimer !== null) {
      clearTimeout(subscriptionRecovery.retryTimer);
    }
    clearTimeout(subscriptionRecovery.timer);
    subscriptionRecovery = null;
  }
}

function verifyReconnectedSubscriptions(
  logger: EndpointLogger,
  evidence: SubscriptionRecovery["evidence"],
): void {
  clearSubscriptionRecovery();
  const pending = new Set(
    [...channels.entries()]
      .filter(([, channel]) => !channel.identityStale)
      .map(([name]) => name),
  );
  if (pending.size === 0) {
    return;
  }
  const retryTimer = setTimeout(() => {
    const recovery = subscriptionRecovery;
    if (recovery?.pending !== pending) {
      return;
    }
    recovery.retryTimer = null;
    if (
      sharedWs?.readyState !== WS_OPEN ||
      pageUnloading ||
      !isTabVisible() ||
      !isOnline()
    ) {
      return;
    }
    let resent = 0;
    for (const channel of pending) {
      const state = channels.get(channel);
      if (state && !state.acked && !state.identityStale) {
        sendSubscribe(channel, state);
        resent++;
      }
    }
    if (resent > 0) {
      recovery.retrySent = true;
    }
  }, SUBSCRIPTION_RECOVERY_RETRY_MS);
  const timer = setTimeout(() => {
    const recovery = subscriptionRecovery;
    if (recovery?.pending !== pending) {
      return;
    }
    logger.error(
      "[WS Client] Reconnected socket did not restore subscriptions",
      {
        ...evidence,
        unacknowledgedChannels: pending.size,
        subscriptionRetrySent: recovery.retrySent,
        visibleAtDeadline: isTabVisible(),
        onlineAtDeadline: isOnline(),
      },
    );
    clearSubscriptionRecovery();
  }, DROP_REPORT_AFTER_MS);
  subscriptionRecovery = {
    logger,
    evidence,
    pending,
    incomplete: false,
    retrySent: false,
    retryTimer,
    timer,
  };
}

function settleReconnectedSubscription(
  channel: string,
  complete: boolean,
): void {
  const recovery = subscriptionRecovery;
  if (!recovery?.pending.delete(channel)) {
    return;
  }
  recovery.incomplete ||= !complete;
  if (recovery.pending.size > 0) {
    return;
  }
  if (!recovery.incomplete) {
    recovery.logger.info(OperationalOutcome.WS_REPLAY_RESTORED, {
      ...recovery.evidence,
      recoveryStage: "subscriptions-replayed",
      ...(recovery.retrySent && { subscriptionRetrySent: true }),
    });
  }
  clearSubscriptionRecovery();
}

function startDropCheck(logger: EndpointLogger): void {
  dropCheckTimer = setInterval(() => {
    if (disconnectedAt === null || dropReported) {
      stopDropCheck();
      return;
    }
    if (
      dropDeadlineElapsedMs(disconnectedAt, Date.now()) >= DROP_REPORT_AFTER_MS
    ) {
      reportDrop(logger, "deadline");
    }
  }, DROP_CHECK_INTERVAL_MS);
}

function sendToServer(msg: WsClientMessage): void {
  const ws = sharedWs;
  if (ws !== null && ws.readyState === WS_OPEN) {
    ws.send(JSON.stringify(msg));
  }
}

function sendSubscribe(
  channel: string,
  state: ChannelState,
  trigger?: "resume-probe" | "identity-grace",
): void {
  subscribeSentAt.set(channel, Date.now());
  sendToServer({
    type: "subscribe",
    channel,
    locale: state.locale,
    descriptor: state.descriptor,
    replay: true,
    since: state.lastSeq ?? undefined,
    resumeProbe: trigger === "resume-probe" ? true : undefined,
    browserSubscribeSource:
      trigger === "identity-grace" ? trigger : state.subscribeSource,
    refreshGuestIdentity: state.refreshGuestIdentity ? true : undefined,
  });
}

function handleOpen(
  logger: EndpointLogger,
  requestId: string,
  connectStartedAt: number,
): void {
  openedAt = Date.now();
  lastFrameAt = null;
  lastApplicationEventAt = null;
  if (disconnectedAt !== null) {
    // At OPEN only the transport has recovered. The subscribe frames below
    // verify whether the client also received its missed application events.
    const downMs = dropDeadlineElapsedMs(disconnectedAt, openedAt);
    const reconnectHandshakeMs = openedAt - connectStartedAt;
    if (downMs >= DROP_REPORT_AFTER_MS) {
      reportDrop(logger, "deadline", {
        requestId,
        handshakeMs: reconnectHandshakeMs,
      });
    }
    const evidence = {
      ...dropEvidence(openedAt, disconnectedAt),
      recoveryStage: "transport-open",
      reconnectRequestId: requestId,
      reconnectHandshakeMs,
      reconnectOpenedVisible: isTabVisible(),
      reconnectReplayableChannels: [...channels.values()].filter(
        (channel) => channel.lastSeq !== null,
      ).length,
    };
    logger.info(OperationalOutcome.WS_TRANSPORT_RESTORED, evidence);
    verifyReconnectedSubscriptions(logger, evidence);
  }
  disconnectedAt = null;
  pendingDrop = null;
  backgroundRetryClock = null;
  dropReported = false;
  reconnectExhaustionReported = false;
  dropReconnectCount = 0;
  failedHandshakesDuringDrop = 0;
  firstFailedRetry = null;
  retryHandshakes.length = 0;
  lastFailedHandshakeRequestId = null;
  lastFailedHandshakeMs = null;
  lastFailedHandshakeCode = null;
  lastFailedHandshakeContext = null;
  slowestFailedHandshake = null;
  maxReconnectTimerOverrunMs = 0;
  noticeableDownMs = 0;
  noticeableSince = null;
  reconnectHeldForVisibility = false;
  reconnectHeldForCookieLoss = false;
  stopDropCheck();
  reconnectAttempts = 0;
  reconnectPaused = false;
  // Re-subscribe to all active channels after reconnect, each with the last
  // seq it saw so the server replays the gap.
  let deferred = false;
  for (const [channel, state] of channels.entries()) {
    state.acked = false;
    if (state.identityStale) {
      deferred = true;
      continue;
    }
    sendSubscribe(channel, state);
  }
  if (deferred) {
    setTimeout(() => {
      for (const [channel, state] of channels.entries()) {
        if (state.identityStale) {
          state.identityStale = false;
          sendSubscribe(channel, state, "identity-grace");
        }
      }
    }, IDENTITY_RESUBSCRIBE_GRACE_MS);
  }
  // Opened while hidden (a new subscription or an active-stream retry): park
  // it again once it goes quiet.
  scheduleBackgroundPark();
}

function livenessTick(): void {
  const now = Date.now();
  if (
    lastLivenessTickAt !== null &&
    isTabVisible() &&
    now - lastLivenessTickAt - LIVENESS_TICK_MS >= DEVICE_SUSPEND_MIN_MS
  ) {
    lastDeviceResumeAt = now;
  }
  lastLivenessTickAt = now;
  // Let queued frames reach a tab that just resumed before replacing a
  // socket on the basis of its last observed heartbeat.
  const resumedAt = Math.max(
    lastVisibilityChangeAt ?? 0,
    lastNetworkChangeAt ?? 0,
    lastDeviceResumeAt ?? 0,
  );
  if (isTabVisible() && isOnline() && now - resumedAt >= LIVENESS_TICK_MS) {
    checkSocketHeartbeat?.(now);
  }
}

function ensureLivenessTimer(): void {
  if (livenessTimer !== null) {
    return;
  }
  lastLivenessTickAt = Date.now();
  livenessTimer = setInterval(livenessTick, LIVENESS_TICK_MS);
}

function clearParkTimer(): void {
  if (parkTimer !== null) {
    clearTimeout(parkTimer);
    parkTimer = null;
  }
}

function clearVisibilityResumeTimer(): void {
  if (visibilityResumeTimer !== null) {
    clearTimeout(visibilityResumeTimer);
    visibilityResumeTimer = null;
  }
}

/** Subscriptions and heartbeats confirm transport, but carry no live updates. */
function backgroundActivityUntil(now: number): number {
  const recentStream =
    lastPreWarmAt !== null && now - lastPreWarmAt < STREAM_ACTIVITY_WINDOW_MS;
  // An acknowledged, idle socket already has replay cursors. Park it as soon
  // as the tab hides, before the browser can suspend the quiet timer.
  const idleSubscriptionsReady =
    lastApplicationEventAt === null &&
    !recentStream &&
    [...channels.values()].every((channel) => channel.acked);
  return Math.max(
    openedAt === null || idleSubscriptionsReady
      ? 0
      : openedAt + BACKGROUND_PARK_QUIET_MS,
    lastPreWarmAt === null ? 0 : lastPreWarmAt + STREAM_PARK_QUIET_MS,
    lastApplicationEventAt === null
      ? 0
      : lastApplicationEventAt +
          (recentStream ? STREAM_PARK_QUIET_MS : BACKGROUND_PARK_QUIET_MS),
  );
}

/**
 * Hidden tab: close the shared socket ourselves once it is quiet, before the
 * browser or OS kills it. Re-checks while traffic keeps flowing. The channel
 * cursors stay, so the visible tab resubscribes with `since` and the server
 * replays the gap (or the channel refetches when the gap is too old).
 */
function scheduleBackgroundPark(): void {
  clearParkTimer();
  const ws = sharedWs;
  if (
    !ws ||
    ws.readyState !== WS_OPEN ||
    isTabVisible() ||
    pageUnloading ||
    channels.size === 0
  ) {
    return;
  }
  const now = Date.now();
  const activityRemainingMs = backgroundActivityUntil(now) - now;
  if (activityRemainingMs > 0) {
    parkTimer = setTimeout(scheduleBackgroundPark, activityRemainingMs);
    return;
  }
  clearSubscriptionRecovery();
  sharedWs = null;
  checkSocketHeartbeat = null;
  pendingHandshake = null;
  refreshHandshakeDeadline();
  openedAt = null;
  lastFrameAt = null;
  lastApplicationEventAt = null;
  backgroundParkedAt = now;
  reconnectAttempts = 0;
  reconnectPaused = false;
  try {
    ws.close(BACKGROUND_PARK_CLOSE_CODE, BACKGROUND_PARK_CLOSE_REASON);
  } catch {
    /* already closing */
  }
}

function handleSubscribed(
  frame: WsSubscribedFrame,
  logger: EndpointLogger,
): void {
  const state = channels.get(frame.channel);
  if (!state) {
    return;
  }
  const since = state.lastSeq;
  const sentAt = subscribeSentAt.get(frame.channel);
  if (sentAt !== undefined) {
    subscribeSentAt.delete(frame.channel);
    slowestSubscribeAckMs = Math.max(
      slowestSubscribeAckMs ?? 0,
      Date.now() - sentAt,
    );
  }
  state.acked = true;
  settleReconnectedSubscription(frame.channel, frame.complete);
  settleResumeProbeChannel(frame.channel);
  state.lastSeq = Math.max(state.lastSeq ?? 0, frame.cursor);
  if (resyncAfterAck.delete(frame.channel)) {
    // Fresh cursor after a resume reconcile: events from here on arrive live,
    // the ones since the resume's refetch come with this second refetch.
    runResyncHandlers(frame.channel, logger, "resume-reconcile-ack");
    return;
  }
  if (frame.complete) {
    return;
  }
  // The server could not deliver a complete replay. Refetch the channel's
  // current data before relying on the cursor that ends the gap.
  const handlers = resyncHandlers.get(frame.channel);
  logger.info("[WS Client] Replay incomplete - requesting channel refetch", {
    channel: frame.channel,
    since,
    cursor: frame.cursor,
    handlerCount: handlers?.size ?? 0,
  });
  if (!handlers) {
    if (since !== null) {
      logger.error("[WS Client] Replay gap has no recovery handler", {
        channel: frame.channel,
        since,
        cursor: frame.cursor,
      });
    }
    return;
  }
  for (const handler of handlers.keys()) {
    try {
      handler();
    } catch (error) {
      logger.error(
        "[WS Client] Resync handler threw",
        error instanceof Error ? error : String(error),
        { channel: frame.channel },
      );
    }
  }
}

function dispatch(msg: WsWireMessage, logger: EndpointLogger): void {
  const state = channels.get(msg.channel);
  if (state && typeof msg.seq === "number" && msg.seq > 0) {
    if (state.acked && state.lastSeq !== null && msg.seq <= state.lastSeq) {
      return; // already delivered (replay overlap)
    }
    state.lastSeq = Math.max(state.lastSeq ?? 0, msg.seq);
  }
  const handlers = state?.listeners.get(msg.event);
  if (handlers) {
    const recovery = subscriptionRecovery;
    for (const handler of handlers) {
      try {
        handler(msg.data);
      } catch (error) {
        // One broken applier used to abort the loop, so the remaining
        // handlers (other widgets on the same channel) silently missed the
        // event too. Report it and keep delivering.
        const duringReconnectReplay = recovery?.pending.has(msg.channel);
        if (duringReconnectReplay && recovery) {
          recovery.incomplete = true;
        }
        logger.error(
          "[WS Client] Event handler threw",
          error instanceof Error ? error : String(error),
          {
            channel: msg.channel,
            event: msg.event,
            ...(duringReconnectReplay && {
              duringReconnectReplay,
              reconnectRequestId: recovery?.evidence["reconnectRequestId"],
            }),
          },
        );
      }
    }
  }
}

function clearReconnectTimer(): void {
  if (reconnectTimer !== null) {
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }
}

function scheduleReconnect(logger: EndpointLogger, delay: number): void {
  clearReconnectTimer();
  const scheduledDrop = pendingDrop;
  const reconnectDueAt = Date.now() + delay;
  reconnectTimer = setTimeout(() => {
    reconnectTimer = null;
    if (
      channels.size === 0 ||
      pageUnloading ||
      (reconnectPaused && (!isTabVisible() || !isOnline()))
    ) {
      return;
    }
    if (scheduledDrop && pendingDrop === scheduledDrop) {
      maxReconnectTimerOverrunMs = Math.max(
        maxReconnectTimerOverrunMs,
        Date.now() - reconnectDueAt,
      );
    }
    const retryUntil = pendingDrop?.backgroundStreamRetryUntil ?? null;
    if (
      !isTabVisible() &&
      retryUntil !== null &&
      (!isOnline() || Date.now() >= retryUntil)
    ) {
      reconnectHeldForVisibility = true;
      return;
    }
    connect(logger);
  }, delay);
}

// The connection is shared across channels, but a logger is REQUIRED to open it.
// It is threaded from the subscribe/preWarm caller's EndpointLogger and captured
// in the socket's handlers (and the reconnect closure) so connection-level events
// like frame-parse failures always have a logger — never optional, never global.
function connect(logger: EndpointLogger): void {
  if (
    pageUnloading ||
    typeof WebSocket === "undefined" ||
    sharedWs?.readyState === WS_OPEN ||
    sharedWs?.readyState === WS_CONNECTING
  ) {
    return;
  }

  clearReconnectTimer();
  clearVisibilityResumeTimer();

  const protocol = getCurrentProtocol() === "https:" ? "wss:" : "ws:";
  const requestId = mintRequestId();
  // Let the hub link each retry even when the browser never reports the drop.
  const retry = pendingDrop
    ? `&retry=1&firstDropRequestId=${encodeURIComponent(pendingDrop.requestId)}`
    : "";
  const restart =
    pendingDrop?.plannedRestart || pendingDrop?.code === WS_SERVICE_RESTART_CODE
      ? "&restart=1"
      : "";
  const documentBuildId = readPageBuildId(currentBuildId());
  const documentBuild = documentBuildId
    ? `&${WS_DOCUMENT_BUILD_PARAM}=${encodeURIComponent(documentBuildId)}`
    : "";
  const url = `${protocol}//${getCurrentHost()}/ws?requestId=${requestId}&rf=1&${WS_BROWSER_HEARTBEAT_PARAM}=1${retry}${restart}${documentBuild}`;

  lastLogger = logger;
  ensureLivenessTimer();
  const connectStartedAt = Date.now();
  const resumedFromBackgroundPark =
    backgroundParkedAt !== null && pendingDrop === null;
  const parkedForMs =
    resumedFromBackgroundPark && backgroundParkedAt !== null
      ? Math.max(0, connectStartedAt - backgroundParkedAt)
      : null;
  backgroundParkedAt = null;
  slowestSubscribeAckMs = null;
  browserHeartbeatGapMs = null;
  subscribeSentAt.clear();
  clearResumeProbe();
  const handshakeContext = readHandshakeContext();
  const ws = new WebSocket(url);
  const handshakeVisibleAtStart = isTabVisible();
  let socketErrorPhase: DropInfo["socketErrorPhase"] = null;
  let socketErrorAt: number | null = null;
  let lastValidFrame: DropInfo["lastValidFrame"] = null;
  let serverRestartNotice: { reason: string } | null = null;
  let lastBrowserHeartbeatAt: number | null = null;
  sharedWs = ws;
  if (pendingDrop !== null) {
    dropReconnectCount++;
    if (!handshakeVisibleAtStart) {
      pendingDrop.firstBackgroundRetryAt ??= connectStartedAt;
    }
  }

  const handleMessage = (event: MessageEvent): void => {
    if (sharedWs !== ws) {
      return; // a replaced socket (identity change) - its frames are stale
    }
    if (resumeProbe) {
      resumeProbe.observedInbound = true;
    }
    if (event.data === WS_BROWSER_HEARTBEAT_FRAME) {
      // Heartbeats prove the tunnel is alive. They do not keep an idle
      // background tab subscribed.
      const heartbeatAt = Date.now();
      if (lastBrowserHeartbeatAt !== null) {
        browserHeartbeatGapMs = heartbeatAt - lastBrowserHeartbeatAt;
      }
      lastBrowserHeartbeatAt = heartbeatAt;
      return;
    }
    lastFrameAt = Date.now();
    if (typeof event.data !== "string") {
      logger.error("[WS Client] Ignored non-string frame");
      return;
    }
    const frame = parseWsClientFrame(event.data);
    if (!frame) {
      logger.error("[WS Client] Failed to parse message", {
        requestId,
        lastValidFrame,
        ...describeRejectedWsClientFrame(event.data),
      });
      return;
    }
    lastValidFrame = "type" in frame ? frame.type : "event";
    if (!("type" in frame)) {
      lastApplicationEventAt = Date.now();
      dispatch(frame, logger);
    } else if (frame.type === "batch") {
      if (frame.events.length > 0) {
        lastApplicationEventAt = Date.now();
      }
      for (const msg of frame.events) {
        dispatch(msg, logger);
      }
    } else if (frame.type === "guest-identity-changed") {
      for (const handler of guestIdentityChangeHandlers) {
        handler();
      }
    } else if (frame.type === "server-restart") {
      serverRestartNotice = { reason: frame.reason.slice(0, 200) };
    } else {
      handleSubscribed(frame, logger);
      if (!isTabVisible()) {
        scheduleBackgroundPark();
      }
    }
  };

  const handleClose = (
    event: Pick<CloseEvent, "code" | "reason" | "wasClean">,
    source: DropInfo["closeObservation"]["source"],
  ): void => {
    if (sharedWs !== ws) {
      return; // replaced on purpose (identity change); the new socket owns state
    }
    const handshake = pendingHandshake;
    const timedOut = handshake?.timedOut ?? false;
    clearResumeProbe();
    clearSubscriptionRecovery();
    sharedWs = null;
    checkSocketHeartbeat = null;
    pendingHandshake = null;
    refreshHandshakeDeadline();
    const closedAt = Date.now();
    const closeObservation = {
      source,
      socketState: ws.readyState,
      errorToCloseMs:
        socketErrorAt === null ? null : Math.max(0, closedAt - socketErrorAt),
    };
    const visibleAtClose = isTabVisible();
    const onlineAtClose = isOnline();
    const msSinceVisibilityChange =
      lastVisibilityChangeAt === null
        ? null
        : closedAt - lastVisibilityChangeAt;
    const socketOpenedAt = openedAt;
    const socketLastFrameAt = lastFrameAt;
    const activityUntil = backgroundActivityUntil(closedAt);
    const activityRemainingMs = activityUntil - closedAt;
    const activeStream =
      onlineAtClose &&
      lastPreWarmAt !== null &&
      (closedAt - lastPreWarmAt < STREAM_PARK_QUIET_MS ||
        (closedAt - lastPreWarmAt < STREAM_ACTIVITY_WINDOW_MS &&
          lastApplicationEventAt !== null &&
          closedAt - lastApplicationEventAt < STREAM_PARK_QUIET_MS));
    openedAt = null;
    lastFrameAt = null;
    const sinceLastApplicationEventMs =
      lastApplicationEventAt === null
        ? null
        : closedAt - lastApplicationEventAt;
    lastApplicationEventAt = null;
    if (channels.size === 0) {
      return;
    }
    if (disconnectedAt !== null && socketOpenedAt === null) {
      failedHandshakesDuringDrop++;
      lastFailedHandshakeRequestId = requestId;
      lastFailedHandshakeMs = closedAt - connectStartedAt;
      lastFailedHandshakeCode = event.code;
      const failedRetry = {
        requestId,
        startedAtMs: connectStartedAt,
        durationMs: lastFailedHandshakeMs,
        closeCode: event.code,
        timedOut,
        visibleAtStart: handshakeVisibleAtStart,
        onlineAtClose,
      };
      firstFailedRetry ??= failedRetry;
      // Retain every fast retry ID for the edge and origin log join. Bound
      // the sample even if a visible tab keeps retrying through a long outage.
      retryHandshakes.push({
        ...failedRetry,
        socketErrorPhase,
        closeSource: source,
      });
      if (retryHandshakes.length > MAX_FAST_RECONNECT_ATTEMPTS) {
        retryHandshakes.shift();
      }
      lastFailedHandshakeContext = {
        ...handshakeContext,
        timedOut,
        socketErrorPhase,
        visibleAtStart: handshakeVisibleAtStart,
        visibleAtClose,
        onlineAtClose,
        msSinceVisibilityChange,
      };
      if (
        slowestFailedHandshake === null ||
        lastFailedHandshakeMs > slowestFailedHandshake.durationMs
      ) {
        slowestFailedHandshake = {
          requestId,
          durationMs: lastFailedHandshakeMs,
          closeCode: event.code,
          timedOut,
        };
      }
    }
    const plannedRestart =
      event.code === WS_SERVICE_RESTART_CODE || serverRestartNotice !== null;
    const closeReason = (
      event.reason ||
      serverRestartNotice?.reason ||
      ""
    ).slice(0, 200);
    // Keep the first close of the episode. Recovery, the report timer, or
    // pagehide reports it once, even when several reconnects fail.
    if (disconnectedAt === null && !pageUnloading) {
      if (event.code === WS_ABNORMAL_CLOSE_CODE) {
        recordBrowserTransportFailure("websocket", requestId, closedAt);
      }
      disconnectedAt = closedAt;
      backgroundRetryClock = null;
      dropReported = false;
      dropReconnectCount = 0;
      noticeableDownMs = 0;
      updateDropVisibility();
      pendingDrop = {
        requestId,
        closedAtMs: closedAt,
        closeObservation,
        code: event.code,
        reason: closeReason,
        wasClean: event.wasClean,
        plannedRestart,
        resumedFromBackgroundPark,
        parkedForMs,
        online: onlineAtClose,
        hiddenAtClose: !visibleAtClose,
        backgroundParkScheduled: parkTimer !== null,
        backgroundStreamRetryUntil: activeStream ? activityUntil : null,
        firstBackgroundRetryAt: null,
        backgroundRetrySuspendedMs: 0,
        backgroundNetworkBlocked: false,
        foregroundWakeRecoveryGranted: false,
        sawOfflineDuringDrop: !onlineAtClose,
        channelCount: channels.size,
        connectedForMs:
          socketOpenedAt === null ? null : closedAt - socketOpenedAt,
        handshakeMs: (socketOpenedAt ?? closedAt) - connectStartedAt,
        handshakeTimedOut: timedOut,
        handshakeVisibleAtStart,
        handshakeContext: {
          ...handshakeContext,
          // noticeableDownMs starts at the close. This measures the visible
          // wait for the first wake upgrade before that close was delivered.
          browserHeartbeatAgeMs:
            lastBrowserHeartbeatAt === null
              ? null
              : closedAt - lastBrowserHeartbeatAt,
          wakeVisibleMs: handshake?.resumedFromBackgroundPark
            ? currentWakeVisibleMs(handshake, closedAt)
            : null,
          sinceLastApplicationEventMs,
          backgroundActivityRemainingMs: Math.max(0, activityRemainingMs),
        },
        socketErrorPhase,
        lastValidFrame,
        acknowledgedChannels:
          socketOpenedAt === null
            ? 0
            : [...channels.values()].filter((state) => state.acked).length,
        sinceLastFrameMs:
          socketLastFrameAt === null ? null : closedAt - socketLastFrameAt,
        msSinceVisibilityChange,
        msSinceNetworkChange:
          lastNetworkChangeAt === null ? null : closedAt - lastNetworkChangeAt,
        deviceSuspendedMs:
          isTabVisible() && lastLivenessTickAt !== null
            ? Math.max(0, closedAt - lastLivenessTickAt - LIVENESS_TICK_MS)
            : null,
        msSinceDeviceResume:
          lastDeviceResumeAt === null ? null : closedAt - lastDeviceResumeAt,
      };
      startDropCheck(logger);
    }
    if (
      disconnectedAt !== null &&
      socketOpenedAt === null &&
      isMidSessionCookieLossDrop()
    ) {
      // Stop hammering `/ws` with doomed 401 upgrades until site cookies return
      // (or `reconnectForIdentityChange` establishes a fresh session).
      reconnectHeldForCookieLoss = true;
      clearReconnectTimer();
      reportDrop(logger, "cookie-loss");
      return;
    }
    // Hidden tab and the socket carried no live traffic (or never opened):
    // nothing in the background needs it. Wait for the tab to come back
    // instead of retrying where the browser throttles timers and the OS
    // suspends the network; the visibility handler reconnects right away and
    // the drop is reported then, with its visible downtime. An active stream
    // (recent frames) keeps retrying so a hidden tab still receives it.
    const streamRetryUntil = pendingDrop?.backgroundStreamRetryUntil ?? null;
    const backgroundNetworkBlocked =
      !visibleAtClose &&
      pendingDrop?.hiddenAtClose === true &&
      isBackgroundNetworkBlocked();
    if (backgroundNetworkBlocked && pendingDrop) {
      pendingDrop.backgroundNetworkBlocked = true;
    }
    const canRetryHiddenStream =
      streamRetryUntil !== null &&
      isOnline() &&
      closedAt < streamRetryUntil &&
      !backgroundNetworkBlocked;
    if (
      !visibleAtClose &&
      !canRetryHiddenStream &&
      (backgroundNetworkBlocked ||
        streamRetryUntil !== null ||
        socketOpenedAt === null ||
        activityRemainingMs <= 0)
    ) {
      reconnectHeldForVisibility = true;
      clearReconnectTimer();
      return;
    }
    // Report the end of the fast retries once. A foreground tab can still
    // recover after a longer outage without waiting for another user action.
    if (reconnectAttempts >= MAX_FAST_RECONNECT_ATTEMPTS) {
      reconnectPaused = true;
      const retryWhileActive = isTabVisible() && isOnline();
      if (!reconnectExhaustionReported) {
        reconnectExhaustionReported = true;
        logger.error("[WS Client] Fast reconnect attempts exhausted", {
          requestId,
          firstDropRequestId: pendingDrop?.requestId ?? null,
          attempts: reconnectAttempts,
          lastCode: event.code,
          lastReason: event.reason.slice(0, 200),
          offlineMs:
            disconnectedAt === null ? null : Date.now() - disconnectedAt,
          noticeableDownMs: currentNoticeableDownMs(),
          firstDropCode: pendingDrop?.code ?? null,
          failedHandshakesDuringDrop,
          firstFailedRetry,
          retryHandshakes: [...retryHandshakes],
          lastFailedRetryTransport: lastFailedRetryTransport(),
          lastFailedHandshakeRequestId,
          lastFailedHandshakeMs,
          lastFailedHandshakeCode,
          lastFailedHandshakeContext,
          maxReconnectTimerOverrunMs,
          hiddenAtClose: pendingDrop?.hiddenAtClose ?? null,
          channelCount: channels.size,
          online: isOnline(),
          visible: isTabVisible(),
          nextRetryMs: retryWhileActive ? RECONNECT_COOLDOWN_MS : null,
        });
      }
      if (retryWhileActive) {
        scheduleReconnect(logger, RECONNECT_COOLDOWN_MS);
      }
      return;
    }
    // 1012 "Service Restart" on the first drop = a deploy moved this node out
    // of rotation (or restarted it): the peer is already serving, so come
    // back fast, with jitter so every tab does not reconnect in the same tick.
    // Events emitted during the gap are replayed on resubscribe (bounded
    // buffer); an older gap makes the channel refetch.
    // Otherwise exponential backoff: 2s, 4s, 8s, 16s, 30s after the first try.
    // Any close of a visible, online tab is retried at once too: the user is
    // looking at the page, and a cut connection (1006 from a carrier, NAT or
    // proxy) usually reconnects on the first try. pagehide cancels the retry
    // on an actual navigation.
    const fastClose = plannedRestart || (isTabVisible() && isOnline());
    const delay =
      fastClose && reconnectAttempts === 0
        ? 100 + Math.floor(Math.random() * 400)
        : Math.min(1000 * Math.pow(2, reconnectAttempts), 30000);
    reconnectAttempts++;
    scheduleReconnect(logger, delay);
  };

  checkSocketHeartbeat = (now, resumeProbeExpired): void => {
    if (sharedWs !== ws || ws.readyState !== WS_OPEN || channels.size === 0) {
      return;
    }
    const lastInboundAt = Math.max(
      lastBrowserHeartbeatAt ?? 0,
      lastFrameAt ?? 0,
    );
    if (
      !resumeProbeExpired &&
      (lastBrowserHeartbeatAt === null ||
        now - lastInboundAt < BROWSER_HEARTBEAT_DEADLINE_MS)
    ) {
      return;
    }
    // A broken tunnel can withhold the native close event too. Reuse outage
    // handling immediately so the replacement resubscribes from its cursor.
    const code = WS_BROWSER_HEARTBEAT_STALE_CODE;
    const reason = resumeProbeExpired
      ? RESUME_PROBE_STALE_REASON
      : BROWSER_HEARTBEAT_STALE_REASON;
    handleClose(
      { code, reason, wasClean: false },
      resumeProbeExpired ? "resume-probe-deadline" : "heartbeat-deadline",
    );
    ws.close(code, reason);
  };

  pendingHandshake = {
    requestId,
    startedAt: connectStartedAt,
    visibleAtStart: handshakeVisibleAtStart,
    timedOut: false,
    expire: (): void => {
      // The browser can defer the native close event while its transport is
      // suspended. Release this attempt now so a fresh upgrade can start.
      const code = 4003;
      const reason = "reconnect-handshake-timeout";
      handleClose({ code, reason, wasClean: false }, "handshake-deadline");
      ws.close(code, reason);
    },
    resumedFromBackgroundPark,
    wakeVisibleMs: 0,
    wakeVisibleSince:
      resumedFromBackgroundPark && handshakeVisibleAtStart && isOnline()
        ? connectStartedAt
        : null,
  };
  refreshHandshakeDeadline();

  ws.addEventListener("open", () => {
    if (sharedWs === ws) {
      pendingHandshake = null;
      refreshHandshakeDeadline();
      handleOpen(logger, requestId, connectStartedAt);
    }
  });
  ws.addEventListener("message", handleMessage);
  ws.addEventListener("error", () => {
    if (sharedWs === ws) {
      socketErrorPhase = openedAt === null ? "handshake" : "connected";
      socketErrorAt = Date.now();
    }
  });
  ws.addEventListener("close", (event) => handleClose(event, "native-event"));
}

function refreshHandshakeDeadline(expireOverdueBackground = false): void {
  if (handshakeTimer !== null) {
    clearTimeout(handshakeTimer);
    handshakeTimer = null;
  }
  const ws = sharedWs;
  const handshake = pendingHandshake;
  const visible = isTabVisible();
  const hiddenStreamDeadline = visible
    ? null
    : (pendingDrop?.backgroundStreamRetryUntil ?? null);
  if (
    !ws ||
    !handshake ||
    handshake.timedOut ||
    (!visible && hiddenStreamDeadline === null) ||
    !isOnline() ||
    pageUnloading
  ) {
    return;
  }
  // A background retry can still be connecting when the tab wakes. Apply
  // the wake deadline to it too, so it cannot block a fresh foreground retry
  // for the ordinary 15-second handshake budget.
  const firstWakeRetry =
    (pendingDrop !== null && !handshake.visibleAtStart) ||
    (reconnectHeldForVisibility &&
      lastFailedHandshakeContext?.visibleAtStart !== true);
  const firstDropRetry =
    pendingDrop !== null && failedHandshakesDuringDrop === 0;
  const timeout =
    (pendingDrop?.plannedRestart ||
      pendingDrop?.code === WS_SERVICE_RESTART_CODE) &&
    failedHandshakesDuringDrop === 0
      ? FIRST_RESTART_HANDSHAKE_MS
      : firstWakeRetry
        ? FIRST_WAKE_HANDSHAKE_MS
        : firstDropRetry
          ? FIRST_DROP_RETRY_HANDSHAKE_MS
          : HANDSHAKE_TIMEOUT_MS;
  // An active stream still needs replay while hidden. Bound its upgrade by
  // the existing wake budget and the time left in the stream's activity window.
  const deadline =
    hiddenStreamDeadline === null
      ? handshake.startedAt + timeout
      : Math.min(
          handshake.startedAt + FIRST_WAKE_HANDSHAKE_MS,
          hiddenStreamDeadline,
        );
  const expireIfPending = (): void => {
    handshakeTimer = null;
    if (
      sharedWs === ws &&
      ws.readyState === WS_CONNECTING &&
      (isTabVisible() || hiddenStreamDeadline !== null) &&
      isOnline()
    ) {
      handshake.timedOut = true;
      handshake.expire();
    }
  };
  const remainingMs = deadline - Date.now();
  if (
    expireOverdueBackground &&
    visible &&
    !handshake.visibleAtStart &&
    remainingMs <= 0
  ) {
    expireIfPending();
    return;
  }
  handshakeTimer = setTimeout(expireIfPending, Math.max(0, remainingMs));
}

function clearResumeProbe(): void {
  if (resumeProbe) {
    clearTimeout(resumeProbe.timer);
    resumeProbe = null;
  }
}

function settleResumeProbeChannel(channel: string): void {
  const pendingChannels = resumeProbe?.pendingChannels;
  if (pendingChannels?.delete(channel) && pendingChannels.size === 0) {
    // Every remaining channel replied. A later wake can probe immediately.
    clearResumeProbe();
  }
}

/**
 * How long a resubscribe may stay unanswered: a few of this socket's slowest
 * subscribe round trips (never below the liveness tick), at most one hub
 * heartbeat gap, after which the socket would have proven itself anyway.
 */
export function resumeProbeDeadlineMs(
  slowestAckMs: number | null,
  heartbeatGapMs: number | null,
): number {
  const heartbeatBound = heartbeatGapMs ?? HUB_PING_INTERVAL_MS;
  const ackBound =
    slowestAckMs === null
      ? heartbeatBound
      : Math.max(LIVENESS_TICK_MS, slowestAckMs * RESUME_PROBE_ACK_FACTOR);
  return Math.min(ackBound, heartbeatBound);
}

/**
 * The page came back (visible, pageshow, online, Page Lifecycle resume) with
 * a socket the browser still reports open. Android Chrome freezes hidden tabs
 * and can drop their socket without ever delivering a close, so the page
 * would wait on a dead socket while the answer finished on the server
 * (prod report 2026-12-05). Resubscribe every channel from its cursor: a live
 * socket answers at once with the missed events (or `complete: false`, which
 * refetches), and silence past the deadline replaces the socket, which
 * resubscribes from the same cursors.
 */
function probeSocketAfterResume(): void {
  const ws = sharedWs;
  if (
    !ws ||
    ws.readyState !== WS_OPEN ||
    channels.size === 0 ||
    pageUnloading ||
    !isTabVisible() ||
    resumeProbe !== null
  ) {
    return;
  }
  const pendingChannels = new Set<string>();
  for (const [channel, state] of channels) {
    if (state.acked && !state.identityStale) {
      pendingChannels.add(channel);
      sendSubscribe(channel, state, "resume-probe");
    }
  }
  const timer = setTimeout(
    () => {
      const probe = resumeProbe;
      resumeProbe = null;
      // Only messages actually received during this probe prove the socket. An
      // earlier frame can share the time of this wake at millisecond precision.
      if (sharedWs === ws && probe && !probe.observedInbound) {
        checkSocketHeartbeat?.(Date.now(), true);
      }
    },
    resumeProbeDeadlineMs(slowestSubscribeAckMs, browserHeartbeatGapMs),
  );
  resumeProbe = { timer, pendingChannels, observedInbound: false };
}

function runResyncHandlers(
  channel: string,
  logger: EndpointLogger,
  reason: "resume-reconcile" | "resume-reconcile-ack",
): void {
  for (const handler of resyncHandlers.get(channel)?.keys() ?? []) {
    try {
      handler();
    } catch (error) {
      logger.error(
        "[WS Client] Resync handler threw",
        error instanceof Error ? error : String(error),
        { channel, reason },
      );
    }
  }
}

/**
 * The page is back after a trip long enough for Android to have frozen it
 * and killed its socket without a close (prod report 2026-12-06: the answer
 * finished on the server, the chat kept showing "Thinking..." until a manual
 * reload, in the tab and in the installed PWA). Never wait for the socket to
 * prove itself when a channel has a server snapshot. Its refetch starts at
 * once, and the fresh subscription's ack refetches the intervening updates.
 * Channels backed only by local data keep their cursors for replay.
 */
function reconcileChannelsAfterResume(): void {
  const now = Date.now();
  const hiddenMs = hiddenSinceAt === null ? 0 : now - hiddenSinceAt;
  const evidence =
    awayEvidence ?? (hiddenMs >= RESUME_RECONCILE_HIDDEN_MS ? "hidden" : null);
  if (!isTabVisible() || pageUnloading) {
    return;
  }
  hiddenSinceAt = null;
  awayEvidence = null;
  const logger = lastLogger;
  if (!evidence || !logger) {
    return;
  }
  const reconciled: string[] = [];
  for (const [channel, state] of channels) {
    const handlers = resyncHandlers.get(channel);
    if (
      !handlers?.size ||
      state.identityStale ||
      ![...handlers.values()].every((canReadServerSnapshot) =>
        canReadServerSnapshot(),
      )
    ) {
      continue;
    }
    state.lastSeq = null;
    resyncAfterAck.add(channel);
    reconciled.push(channel);
    runResyncHandlers(channel, logger, "resume-reconcile");
  }
  if (reconciled.length === 0) {
    return;
  }
  // A probe still running from an earlier wake would skip these channels:
  // restart it so they resubscribe with the fresh cursor now.
  clearResumeProbe();
  logger.info("[WS Client] Resumed page requested channel snapshots", {
    evidence,
    hiddenMs,
    channelCount: reconciled.length,
    socketState: sharedWs?.readyState ?? null,
  });
}

function resumeReconnect(): void {
  if (reconnectHeldForCookieLoss) {
    if (readHandshakeContext().csrfCookieReadable !== true) {
      return;
    }
    reconnectHeldForCookieLoss = false;
  }
  // A visibility or resume event can arrive before throttled timers. Release
  // an already expired background upgrade so this wake can reconnect now.
  refreshHandshakeDeadline(true);
  reconcileChannelsAfterResume();
  probeSocketAfterResume();
  if (
    lastLogger &&
    channels.size > 0 &&
    !sharedWs &&
    !pageUnloading &&
    isTabVisible() &&
    isOnline()
  ) {
    ensureConnected(lastLogger);
  }
}

// Guard: this module is also loaded during SSR (TanStack/Vite), where `document`
// doesn't exist. Only register the listener in a real browser context.
if (typeof document !== "undefined") {
  addWindowListener("pagehide", () => {
    pageUnloading = true;
    clearResumeProbe();
    clearSubscriptionRecovery();
    clearReconnectTimer();
    clearParkTimer();
    clearVisibilityResumeTimer();
    backgroundParkedAt = null;
    noticeableDownMs = currentNoticeableDownMs();
    noticeableSince = null;
    if (lastLogger) {
      reportDrop(lastLogger, "pagehide");
    }
    // Close before the document is frozen or discarded. The next pageshow
    // opens a fresh socket and replays gaps from the existing channel cursors.
    const socket = sharedWs;
    sharedWs = null;
    checkSocketHeartbeat = null;
    pendingHandshake = null;
    refreshHandshakeDeadline();
    openedAt = null;
    lastFrameAt = null;
    lastApplicationEventAt = null;
    socket?.close(1000, "pagehide");
  });
  addWindowListener("pageshow", (event) => {
    pageUnloading = false;
    updateDropVisibility();
    refreshHandshakeDeadline();
    if ("persisted" in event && event.persisted) {
      lastPageCacheRestoreAt = Date.now();
      awayEvidence = "page-cache";
      // BFCache restore (back_forward): give the browser a brief beat to wake
      // its network stack so the first /ws handshake does not race into a 100ms
      // 1006 close.
      setTimeout(resumeReconnect, 150);
    } else {
      resumeReconnect();
    }
  });
  addDocumentListener("visibilitychange", () => {
    lastVisibilityChangeAt = Date.now();
    // Hidden tabs throttle timers on purpose; only a gap while visible is a
    // device suspend.
    if (lastLivenessTickAt !== null) {
      lastLivenessTickAt = lastVisibilityChangeAt;
    }
    updateDropVisibility();
    refreshHandshakeDeadline();
    if (isTabVisible()) {
      clearParkTimer();
      if (
        (backgroundParkedAt !== null || reconnectHeldForVisibility) &&
        !sharedWs &&
        channels.size > 0 &&
        !pageUnloading &&
        isOnline()
      ) {
        // Give mobile / desktop OS network stacks a brief beat to resume
        // after waking a background-parked or visibility-held tab so the
        // first /ws upgrade does not race into a 0-6ms 1006 abort or 15s
        // stale-socket hang.
        clearVisibilityResumeTimer();
        visibilityResumeTimer = setTimeout(() => {
          visibilityResumeTimer = null;
          resumeReconnect();
        }, VISIBILITY_RESUME_SETTLE_MS);
      } else {
        resumeReconnect();
      }
    } else {
      hiddenSinceAt ??= Date.now();
      clearResumeProbe();
      clearVisibilityResumeTimer();
      scheduleBackgroundPark();
    }
  });
  addWindowListener("online", () => {
    lastNetworkChangeAt = Date.now();
    updateDropVisibility();
    refreshHandshakeDeadline();
    resumeReconnect();
  });
  // Page Lifecycle: a frozen page (Android Chrome background tab) resumes
  // without a visibilitychange when it was already visible again.
  addDocumentListener("resume", () => {
    lastDeviceResumeAt = Date.now();
    resumeReconnect();
  });
  addDocumentListener("freeze", () => {
    awayEvidence = "frozen";
  });
  addWindowListener("offline", () => {
    awayEvidence = "offline";
    lastNetworkChangeAt = Date.now();
    if (pendingDrop !== null) {
      pendingDrop.sawOfflineDuringDrop = true;
    }
    updateDropVisibility();
    refreshHandshakeDeadline();
  });
}

function ensureConnected(logger: EndpointLogger): void {
  if (reconnectHeldForCookieLoss) {
    if (readHandshakeContext().csrfCookieReadable !== true) {
      return;
    }
    reconnectHeldForCookieLoss = false;
  }
  // A new subscription resets the pause (e.g. user navigated to a new view)
  // so a fresh connect attempt is made with potentially refreshed cookies.
  if (reconnectPaused) {
    reconnectPaused = false;
    reconnectAttempts = 0;
  }
  if (
    !sharedWs ||
    sharedWs.readyState === WS_CLOSED ||
    sharedWs.readyState === WS_CLOSING
  ) {
    connect(logger);
  }
}

function getOrCreateChannel(
  channel: string,
  locale: CountryLanguage,
  logger: EndpointLogger,
  subscribeSource: ChannelState["subscribeSource"],
  descriptor?: WsChannelDescriptor,
  refreshGuestIdentity = false,
  resumeFromSeq?: number,
): ChannelState {
  const existing = channels.get(channel);
  if (existing) {
    // Backfill the descriptor if a later subscriber supplies one (e.g. a
    // preWarm without descriptor followed by the real endpoint subscription).
    if (descriptor && !existing.descriptor) {
      existing.descriptor = descriptor;
    }
    const addedGuestRefresh =
      refreshGuestIdentity && !existing.refreshGuestIdentity;
    existing.refreshGuestIdentity ||= refreshGuestIdentity;
    if (existing.identityStale || addedGuestRefresh) {
      // A widget re-subscribed after the identity change: it is live again.
      existing.identityStale = false;
      sendSubscribe(channel, existing);
    }
    return existing;
  }

  const state: ChannelState = {
    listeners: new Map(),
    locale,
    subscribeSource,
    descriptor,
    // A channel reopened by a subscriber whose cached data stopped at this
    // seq: subscribe with `since` so the server replays the gap (or answers
    // incomplete and the resync handlers refetch).
    lastSeq: resumeFromSeq ?? null,
    acked: false,
    identityStale: false,
    refreshGuestIdentity,
  };
  channels.set(channel, state);

  ensureConnected(logger);
  sendSubscribe(channel, state);
  return state;
}

function addListener(
  state: ChannelState,
  event: string,
  handler: WireHandler,
  channel: string,
): () => void {
  let handlers = state.listeners.get(event);
  if (!handlers) {
    handlers = new Set();
    state.listeners.set(event, handlers);
  }
  handlers.add(handler);

  return (): void => {
    handlers.delete(handler);
    if (handlers.size === 0) {
      state.listeners.delete(event);
    }
    if (state.listeners.size === 0) {
      channels.delete(channel);
      resyncAfterAck.delete(channel);
      settleResumeProbeChannel(channel);
      settleReconnectedSubscription(channel, false);
      sendToServer({ type: "unsubscribe", channel });
    }
  };
}

/**
 * Subscribe to a WS channel. Returns an unsubscribe function that removes the
 * handler and, when the channel has no handlers left, unsubscribes server-side.
 * The caller's generic `T` is the inferred event payload from the endpoint
 * definition; it threads through unconstrained so the handler is fully typed.
 */
export function subscribeToChannel<T = WsWireMessage["data"]>(
  channel: string,
  event: string,
  handler: EventHandler<T>,
  locale: CountryLanguage,
  logger: EndpointLogger,
  descriptor?: WsChannelDescriptor,
  refreshGuestIdentity = false,
  /**
   * Last seq the caller's data already contains, from an earlier subscription
   * of this channel. Used only when the channel is not open yet: the server
   * replays what was published since. Omit when the data was fetched fresh.
   */
  resumeFromSeq?: number,
): () => void {
  const state = getOrCreateChannel(
    channel,
    locale,
    logger,
    "listener",
    descriptor,
    refreshGuestIdentity,
    resumeFromSeq,
  );
  return addListener(state, event, handler as WireHandler, channel);
}

/**
 * Last replay seq delivered on an open channel (null = closed or nothing seen
 * yet). Read it before unsubscribing to resume the channel later.
 */
export function getChannelCursor(channel: string): number | null {
  return channels.get(channel)?.lastSeq ?? null;
}

/** The socket used a newer guest cookie than the page's rendered identity. */
export function onGuestSocketIdentityChange(handler: () => void): () => void {
  guestIdentityChangeHandlers.add(handler);
  return (): void => {
    guestIdentityChangeHandlers.delete(handler);
  };
}

/**
 * Pre-warm a WS channel so the socket is established (and the subscription sent)
 * before handlers are added — e.g. just before a stream POST so the first events
 * are not delayed by connection setup. Idempotent.
 */
export function preWarmChannel(
  channel: string,
  locale: CountryLanguage,
  logger: EndpointLogger,
  descriptor?: WsChannelDescriptor,
): void {
  lastPreWarmAt = Date.now();
  getOrCreateChannel(channel, locale, logger, "prewarm", descriptor);
}

/**
 * Register a handler for incomplete replay. The owner of the channel's data
 * refetches it when the server could not deliver all missed events.
 * Returns the unregister function.
 */
export function onChannelResync(
  channel: string,
  handler: () => void,
  canReadServerSnapshot: () => boolean = () => true,
): () => void {
  let handlers = resyncHandlers.get(channel);
  if (!handlers) {
    handlers = new Map();
    resyncHandlers.set(channel, handlers);
  }
  handlers.set(handler, canReadServerSnapshot);
  return (): void => {
    handlers.delete(handler);
    if (handlers.size === 0 && resyncHandlers.get(channel) === handlers) {
      resyncHandlers.delete(channel);
    }
  };
}

/**
 * The tab's identity changed (login, signup or logout in another tab). The
 * socket's identity is fixed at upgrade from the cookies of that moment, so
 * user-scoped channels of the new identity would be denied on it: replace the
 * socket. The widgets re-subscribe for the new identity as their user prop
 * changes; channels from before the switch that are still mounted after a
 * short grace period resubscribe too (with `since`, so shared channels keep a
 * gap-free stream). Without a socket (parked in the background, or between
 * retries) the next socket already carries the new cookies: only mark the
 * channels so it defers the pre-switch ones the same way.
 */
export function reconnectForIdentityChange(logger: EndpointLogger): void {
  clearVisibilityResumeTimer();
  clearSubscriptionRecovery();
  backgroundParkedAt = null;
  reconnectHeldForCookieLoss = false;
  const old = sharedWs;
  if (!old) {
    for (const state of channels.values()) {
      state.identityStale = true;
    }
    return;
  }
  sharedWs = null;
  checkSocketHeartbeat = null;
  pendingHandshake = null;
  refreshHandshakeDeadline();
  openedAt = null;
  lastFrameAt = null;
  lastApplicationEventAt = null;
  reconnectAttempts = 0;
  reconnectPaused = false;
  try {
    old.close(WS_IDENTITY_CHANGED_CODE, "identity-changed");
  } catch {
    /* already closing */
  }
  for (const state of channels.values()) {
    state.identityStale = true;
  }
  if (channels.size > 0) {
    connect(logger);
  }
}
