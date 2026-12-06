import { expect, it, jest, spyOn } from "bun:test";

import type { EndpointLogger, LoggerMetadata } from "../../logger/types";

/**
 * A WebSocket stand-in WITHOUT the static readyState constants, like the
 * wrapper classes some extensions install over window.WebSocket.
 */
class WrappedSocket extends EventTarget {
  static readonly sockets: WrappedSocket[] = [];

  readyState = 0;
  closeRequest: { code: number; reason: string } | null = null;
  readonly sent: string[] = [];

  constructor(readonly url: string) {
    super();
    WrappedSocket.sockets.push(this);
  }

  send(frame: string): void {
    this.sent.push(frame);
  }

  close(code: number, reason: string): void {
    this.closeRequest = { code, reason };
    this.readyState = 2;
  }

  open(): void {
    this.readyState = 1;
    this.dispatchEvent(new Event("open"));
  }

  frame(data: string): void {
    this.dispatchEvent(Object.assign(new Event("message"), { data }));
  }

  drop(code: number, reason: string, wasClean = false): void {
    this.readyState = 3;
    this.dispatchEvent(
      Object.assign(new Event("close"), { code, reason, wasClean }),
    );
  }

  failHandshake(): void {
    this.dispatchEvent(new Event("error"));
    this.drop(1006, "");
  }
}

it("parks a quiet hidden socket, keeps an active one, and survives a wrapped WebSocket global", async () => {
  const originalSocket = globalThis.WebSocket;
  const fakeWindow = Object.assign(new EventTarget(), {
    location: { protocol: "https:", host: "example.com" },
  });
  const fakeDocument = Object.assign(new EventTarget(), {
    visibilityState: "visible",
  });
  const onlineDescriptor = Object.getOwnPropertyDescriptor(navigator, "onLine");
  const infos: LoggerMetadata[] = [];
  const errors: LoggerMetadata[] = [];
  const warnings: LoggerMetadata[] = [];
  const logger: EndpointLogger = {
    isDebugEnabled: false,
    debug: () => undefined,
    info: (message, context) => {
      infos.push({ message, context });
    },
    warn: (message, context) => {
      warnings.push({ message, context });
    },
    vibe: () => undefined,
    error: (message, context) => {
      errors.push({ message, context });
    },
  };
  const hide = (): void => {
    fakeDocument.visibilityState = "hidden";
    fakeDocument.dispatchEvent(new Event("visibilitychange"));
  };
  const show = (): void => {
    fakeDocument.visibilityState = "visible";
    fakeDocument.dispatchEvent(new Event("visibilitychange"));
  };
  jest.useFakeTimers();
  const baseDateNow = Date.now;
  let systemClockOffsetMs = 0;
  const dateNowSpy = spyOn(Date, "now").mockImplementation(
    () => baseDateNow() + systemClockOffsetMs,
  );
  const jumpSystemClock = (deltaMs: number): void => {
    systemClockOffsetMs += deltaMs;
  };
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: fakeWindow,
  });
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: fakeDocument,
  });
  Object.defineProperty(globalThis, "WebSocket", {
    configurable: true,
    value: WrappedSocket,
  });
  Object.defineProperty(navigator, "onLine", {
    configurable: true,
    value: true,
  });
  try {
    const { getChannelCursor, preWarmChannel, subscribeToChannel } =
      await import("./client");
    const { recordBrowserEdgeResponse } =
      await import("../../logger/browser-transport-evidence");
    // Subscribing before the socket opened used to read `null.send` when the
    // global had no OPEN constant.
    const displayedReplies: string[] = [];
    subscribeToChannel<{ payload: { reply?: string } }>(
      "idle",
      "__event__",
      ({ payload }) => {
        if (payload.reply) {
          displayedReplies.push(payload.reply);
        }
      },
      "en-US",
      logger,
    );
    expect(WrappedSocket.sockets).toHaveLength(1);
    const first = WrappedSocket.sockets[0];
    first?.open();
    first?.frame(
      JSON.stringify({
        type: "subscribed",
        channel: "idle",
        cursor: 7,
        complete: true,
      }),
    );
    expect(first?.sent).toHaveLength(1);

    // Hide before the new-socket quiet timer can fire. Its subscription is
    // ready, so parking does not depend on a timer in the hidden tab.
    hide();
    expect(first?.closeRequest).toEqual({
      code: 1000,
      reason: "background-park",
    });
    first?.drop(1000, "background-park", true);
    jest.advanceTimersByTime(120_000);
    expect(WrappedSocket.sockets).toHaveLength(1);

    // Back in view after background park: wait the 200ms network-wake settle
    // beat before opening /ws, then resubscribe from the cursor.
    show();
    expect(WrappedSocket.sockets).toHaveLength(1);
    jest.advanceTimersByTime(200);
    expect(WrappedSocket.sockets).toHaveLength(2);
    const second = WrappedSocket.sockets[1];
    expect(new URL(second?.url ?? "").searchParams.has("retry")).toBe(false);
    // The browser can take this long to deliver a wake upgrade even when the
    // application completes its side of the handshake in milliseconds.
    jest.advanceTimersByTime(11_269);
    expect(second?.closeRequest).toBeNull();
    second?.open();
    expect(second?.sent).toContain(
      JSON.stringify({
        type: "subscribe",
        channel: "idle",
        locale: "en-US",
        replay: true,
        since: 7,
        browserSubscribeSource: "listener",
      }),
    );

    // Hidden while traffic flows: the socket stays until it goes quiet (3s).
    hide();
    for (let i = 0; i < 4; i++) {
      jest.advanceTimersByTime(2_000);
      second?.frame(
        JSON.stringify({
          channel: "idle",
          event: "__event__",
          data: { payload: {} },
          seq: 8 + i,
        }),
      );
    }
    expect(second?.closeRequest).toBeNull();
    jest.advanceTimersByTime(3_000);
    expect(second?.closeRequest).toEqual({
      code: 1000,
      reason: "background-park",
    });
    show();
    jest.advanceTimersByTime(200);
    const third = WrappedSocket.sockets[2];
    third?.open();

    // A hidden drop of an active socket retries in the background.
    hide();
    third?.frame(
      JSON.stringify({
        channel: "idle",
        event: "__event__",
        data: { payload: {} },
        seq: 20,
      }),
    );
    third?.drop(1006, "");
    jest.advanceTimersByTime(1_000);
    expect(WrappedSocket.sockets).toHaveLength(4);
    const fourth = WrappedSocket.sockets[3];
    fourth?.open();
    expect(infos.at(-1)).toMatchObject({
      message: "[WS Client] Transport reopened after an outage",
      context: {
        hiddenAtClose: true,
        backgroundParkScheduled: true,
        recoveryStage: "transport-open",
        noticeableDownMs: 0,
        visibleAtReport: false,
        onlineAtReport: true,
      },
    });
    expect(errors).toHaveLength(0);
    expect(warnings).toEqual([]);

    // Post-park wake handshake abort (mobile radio waking) that recovers on
    // retry 1 within 5s logs an info sleep/resume recovery, not an error.
    show();
    jest.advanceTimersByTime(4_000);
    hide();
    expect(fourth?.closeRequest).toEqual({
      code: 1000,
      reason: "background-park",
    });
    show();
    jest.advanceTimersByTime(200);
    const wakeAttempt = WrappedSocket.sockets[4];
    jest.advanceTimersByTime(350);
    hide();
    jest.advanceTimersByTime(700);
    show();
    jest.advanceTimersByTime(150);
    wakeAttempt?.drop(1006, "");
    jest.advanceTimersByTime(600);
    const wakeRetry = WrappedSocket.sockets[5];
    wakeRetry?.open();
    expect(errors).toHaveLength(0);
    expect(infos.at(-1)).toMatchObject({
      message: "[WS Client] Transport reopened after an outage",
      context: {
        dropCause: "resume-handshake-failed",
        resumedFromBackgroundPark: true,
        handshakeMs: 1_200,
        handshakeContext: { wakeVisibleMs: 500 },
        recoveryStage: "transport-open",
      },
    });

    // Server restart control frame before an iOS WebKit 1005 close still
    // classifies as a planned deploy reconnect and recovers seamlessly.
    wakeRetry?.frame(
      JSON.stringify({ type: "server-restart", reason: "server-draining" }),
    );
    wakeRetry?.drop(1005, "", true);
    jest.advanceTimersByTime(600);
    const afterDrain = WrappedSocket.sockets[6];
    expect(new URL(afterDrain?.url ?? "").searchParams.get("restart")).toBe(
      "1",
    );
    afterDrain?.open();
    expect(errors).toHaveLength(0);
    expect(infos.at(-1)).toMatchObject({
      message: "[WS Client] Transport reopened after an outage",
      context: {
        dropCause: "server-restart",
        plannedRestart: true,
        code: 1005,
        reason: "server-draining",
        recoveryStage: "transport-open",
      },
    });

    // A reconnect attempt that drops while the tab is hidden holds reconnection
    // until visibility restores (`reconnectHeldForVisibility = true`), and then
    // waits the same 200ms network-wake settle beat before opening /ws.
    hide();
    afterDrain?.drop(1006, "");
    jest.advanceTimersByTime(1_000);
    const hiddenRetry = WrappedSocket.sockets.at(-1);
    hiddenRetry?.drop(1006, "");
    recordBrowserEdgeResponse({
      at: Date.now(),
      requestId: "http-during-ws-retry",
      edgeRequestId: null,
      node: "s1",
      status: 200,
    });
    const socketsBeforeVisibilityWake = WrappedSocket.sockets.length;
    show();
    expect(WrappedSocket.sockets).toHaveLength(socketsBeforeVisibilityWake);
    jest.advanceTimersByTime(200);
    expect(WrappedSocket.sockets).toHaveLength(socketsBeforeVisibilityWake + 1);
    const afterHeldWake = WrappedSocket.sockets.at(-1);
    afterHeldWake?.open();
    expect(infos.at(-1)).toMatchObject({
      message: "[WS Client] Transport reopened after an outage",
      context: {
        reconnectHeldForVisibility: true,
        reconnectOpenedVisible: true,
        lastFailedRetryTransport: {
          edgeResponse: {
            requestId: "http-during-ws-retry",
            node: "s1",
            status: 200,
            offsetMs: 0,
          },
        },
        lastFailedHandshakeContext: {
          visibleAtStart: false,
          visibleAtClose: false,
          onlineAtClose: true,
          timedOut: false,
          msSinceVisibilityChange: 1_000,
        },
      },
    });

    // Firefox clean 1001 Going Away followed immediately by pagehide is part
    // of normal navigation/unload, not a mid-session error.
    afterHeldWake?.drop(1001, "", true);
    jest.advanceTimersByTime(50);
    fakeWindow.dispatchEvent(new Event("pagehide"));
    expect(errors).toHaveLength(0);
    expect(infos.at(-1)).toMatchObject({
      message: "[WS Client] Socket closed on page unload",
      context: {
        code: 1001,
        dropReportTrigger: "pagehide",
      },
    });

    fakeWindow.dispatchEvent(
      Object.assign(new Event("pageshow"), { persisted: true }),
    );
    jest.advanceTimersByTime(150);
    const restored = WrappedSocket.sockets.at(-1);
    restored?.open();
    hide();
    restored?.drop(1006, "");
    jest.advanceTimersByTime(2_000);
    const backgroundHandshake = WrappedSocket.sockets.at(-1);
    expect(backgroundHandshake).not.toBe(restored);
    show();
    jest.advanceTimersByTime(2_999);
    expect(backgroundHandshake?.closeRequest).toBeNull();
    jest.advanceTimersByTime(1);
    expect(backgroundHandshake?.closeRequest).toEqual({
      code: 4003,
      reason: "reconnect-handshake-timeout",
    });
    // A suspended transport may deliver no close until after recovery.
    jest.advanceTimersByTime(2_000);
    const foregroundRetry = WrappedSocket.sockets.at(-1);
    expect(foregroundRetry).not.toBe(backgroundHandshake);
    foregroundRetry?.open();
    backgroundHandshake?.drop(1006, "");
    expect(WrappedSocket.sockets.at(-1)).toBe(foregroundRetry);
    expect(foregroundRetry?.sent).toContain(
      JSON.stringify({
        type: "subscribe",
        channel: "idle",
        locale: "en-US",
        replay: true,
        since: 20,
        browserSubscribeSource: "listener",
      }),
    );
    expect(infos.at(-1)).toMatchObject({
      message: "[WS Client] Transport reopened after an outage",
      context: {
        recoveryStage: "transport-open",
        handshakeContext: { msSincePageCacheRestore: 150 },
        lastFailedHandshakeContext: {
          msSincePageCacheRestore: 1_150,
          visibleAtStart: false,
          visibleAtClose: true,
          timedOut: true,
        },
      },
    });
    // Older servers ignore the heartbeat flag and keep ordinary behavior.
    expect(new URL(foregroundRetry?.url ?? "").searchParams.get("hb")).toBe(
      "1",
    );
    jest.advanceTimersByTime(75_000);
    expect(foregroundRetry?.closeRequest).toBeNull();
    expect(errors).toContainEqual(
      expect.objectContaining({
        message: "[WS Client] Reconnected socket did not restore subscriptions",
        context: expect.objectContaining({ unacknowledgedChannels: 1 }),
      }),
    );

    // A negotiated heartbeat lets the browser replace a ghost socket even
    // when the proxy never delivers the peer's close. Replay still uses the
    // prior cursor, and a delayed close cannot disturb the replacement.
    foregroundRetry?.frame('{"type":"heartbeat"}');
    jest.advanceTimersByTime(60_000);
    expect(foregroundRetry?.closeRequest).toBeNull();
    foregroundRetry?.frame('{"type":"heartbeat"}');
    jest.advanceTimersByTime(71_000);
    expect(foregroundRetry?.closeRequest).toEqual({
      code: 4004,
      reason: "browser-heartbeat-silent",
    });
    const afterSilentSocket = WrappedSocket.sockets.at(-1);
    expect(afterSilentSocket).not.toBe(foregroundRetry);
    foregroundRetry?.drop(1006, "");
    afterSilentSocket?.open();
    expect(afterSilentSocket?.sent).toContain(
      JSON.stringify({
        type: "subscribe",
        channel: "idle",
        locale: "en-US",
        replay: true,
        since: 20,
        browserSubscribeSource: "listener",
      }),
    );
    expect(infos.at(-1)).toMatchObject({
      message: "[WS Client] Transport reopened after an outage",
      context: {
        dropCause: "heartbeat-silent",
        recoveryStage: "transport-open",
      },
    });

    afterSilentSocket?.frame('{"type":"heartbeat"}');
    hide();
    jest.advanceTimersByTime(3_000);
    expect(afterSilentSocket?.closeRequest).toEqual({
      code: 1000,
      reason: "background-park",
    });

    // A recent prewarm preserves quiet time for the request it admitted,
    // but an old prewarm and a fresh subscription ack cannot extend it.
    show();
    jest.advanceTimersByTime(200);
    const idleAfterWake = WrappedSocket.sockets.at(-1);
    idleAfterWake?.open();
    preWarmChannel("idle", "en-US", logger);
    jest.advanceTimersByTime(24_000);
    idleAfterWake?.frame(
      JSON.stringify({
        type: "subscribed",
        channel: "idle",
        cursor: 20,
        complete: true,
      }),
    );
    hide();
    jest.advanceTimersByTime(5_999);
    expect(idleAfterWake?.closeRequest).toBeNull();
    jest.advanceTimersByTime(1);
    expect(idleAfterWake?.closeRequest).toEqual({
      code: 1000,
      reason: "background-park",
    });

    // A hidden stream's retry can stay CONNECTING without a native close.
    // Release that attempt while the stream still has time to replay.
    show();
    jest.advanceTimersByTime(200);
    const streaming = WrappedSocket.sockets.at(-1);
    streaming?.open();
    preWarmChannel("idle", "en-US", logger);
    hide();
    streaming?.drop(1006, "");
    jest.advanceTimersByTime(1_000);
    const stuck = WrappedSocket.sockets.at(-1);
    expect(stuck).not.toBe(streaming);
    jest.advanceTimersByTime(3_999);
    expect(stuck?.closeRequest).toBeNull();
    jest.advanceTimersByTime(1);
    expect(stuck?.closeRequest).toEqual({
      code: 4003,
      reason: "reconnect-handshake-timeout",
    });
    jest.advanceTimersByTime(2_000);
    const replacement = WrappedSocket.sockets.at(-1);
    expect(replacement).not.toBe(stuck);
    replacement?.open();
    stuck?.drop(1006, "");
    expect(replacement?.sent).toContain(
      JSON.stringify({
        type: "subscribe",
        channel: "idle",
        locale: "en-US",
        replay: true,
        since: 20,
        browserSubscribeSource: "listener",
      }),
    );
    expect(infos.at(-1)).toMatchObject({
      message: "[WS Client] Transport reopened after an outage",
      context: {
        recoveryStage: "transport-open",
        visibleAtReport: false,
        lastFailedHandshakeContext: { timedOut: true, visibleAtClose: false },
      },
    });

    // Near the end of the stream window, cancel the pending attempt and
    // stop background retries. Waking still reconnects with the same cursor.
    preWarmChannel("idle", "en-US", logger);
    jest.advanceTimersByTime(26_282);
    replacement?.drop(1006, "");
    jest.advanceTimersByTime(1_000);
    const expiring = WrappedSocket.sockets.at(-1);
    expect(expiring).not.toBe(replacement);
    jest.advanceTimersByTime(2_718);
    expect(expiring?.closeRequest?.code).toBe(4003);
    const socketsAfterStreamWindow = WrappedSocket.sockets.length;
    const errorsBeforeBackgroundWait = errors.length;
    jest.advanceTimersByTime(22_000);
    expect(WrappedSocket.sockets).toHaveLength(socketsAfterStreamWindow);
    expect(errors).toHaveLength(errorsBeforeBackgroundWait);
    show();
    jest.advanceTimersByTime(200);
    const afterStreamWindow = WrappedSocket.sockets.at(-1);
    expect(afterStreamWindow).not.toBe(expiring);
    afterStreamWindow?.open();
    expect(infos.at(-1)).toMatchObject({
      message: "[WS Client] Transport reopened after an outage",
      context: {
        recoveryStage: "transport-open",
        reconnectOpenedVisible: true,
      },
    });
    expect(afterStreamWindow?.sent).toContain(
      JSON.stringify({
        type: "subscribe",
        channel: "idle",
        locale: "en-US",
        replay: true,
        since: 20,
        browserSubscribeSource: "listener",
      }),
    );
    afterStreamWindow?.frame(
      JSON.stringify({
        channel: "idle",
        event: "__event__",
        data: { payload: {} },
        seq: 21,
      }),
    );
    afterStreamWindow?.frame(
      JSON.stringify({
        type: "subscribed",
        channel: "idle",
        cursor: 21,
        complete: true,
      }),
    );
    expect(getChannelCursor("idle")).toBe(21);
    expect(infos.at(-1)).toMatchObject({
      message: "[WS Client] Subscriptions recovered after reconnect",
    });
    expect(errors).toHaveLength(errorsBeforeBackgroundWait);

    // Firefox delivered the foreground visibility event before it ran
    // either timer from the hidden drop. A fresh upgrade had only 4ms.
    preWarmChannel("idle", "en-US", logger);
    hide();
    afterStreamWindow?.drop(1006, "");
    jumpSystemClock(20_507);
    show();
    const firstForegroundRetry = WrappedSocket.sockets.at(-1);
    expect(firstForegroundRetry).not.toBe(afterStreamWindow);
    jest.advanceTimersByTime(4);
    firstForegroundRetry?.open();
    expect(firstForegroundRetry?.sent).toContain(
      JSON.stringify({
        type: "subscribe",
        channel: "idle",
        locale: "en-US",
        replay: true,
        since: 21,
        browserSubscribeSource: "listener",
      }),
    );
    firstForegroundRetry?.frame(
      JSON.stringify({
        channel: "idle",
        event: "__event__",
        data: { payload: {} },
        seq: 22,
      }),
    );
    firstForegroundRetry?.frame(
      JSON.stringify({
        type: "subscribed",
        channel: "idle",
        cursor: 22,
        complete: true,
      }),
    );
    expect(getChannelCursor("idle")).toBe(22);
    expect(infos.at(-1)).toMatchObject({
      message: "[WS Client] Subscriptions recovered after reconnect",
    });
    expect(errors).toHaveLength(errorsBeforeBackgroundWait);

    // Two hidden retries fail quickly. Before the third can run, the
    // background scheduler pauses through the active stream window.
    preWarmChannel("idle", "en-US", logger);
    hide();
    firstForegroundRetry?.drop(1006, "");
    jest.advanceTimersByTime(1_000);
    WrappedSocket.sockets.at(-1)?.drop(1006, "");
    jest.advanceTimersByTime(2_000);
    WrappedSocket.sockets.at(-1)?.drop(1006, "");
    const beforeSuspendedRetry = WrappedSocket.sockets.length;
    jumpSystemClock(41_067);
    jest.advanceTimersByTime(4_000);
    expect(WrappedSocket.sockets).toHaveLength(beforeSuspendedRetry);
    expect(errors).toHaveLength(errorsBeforeBackgroundWait);

    show();
    jest.advanceTimersByTime(200);
    const afterSuspendedRetry = WrappedSocket.sockets.at(-1);
    expect(WrappedSocket.sockets).toHaveLength(beforeSuspendedRetry + 1);
    afterSuspendedRetry?.open();
    expect(afterSuspendedRetry?.sent).toContain(
      JSON.stringify({
        type: "subscribe",
        channel: "idle",
        locale: "en-US",
        replay: true,
        since: 22,
        browserSubscribeSource: "listener",
      }),
    );
    afterSuspendedRetry?.frame(
      JSON.stringify({
        channel: "idle",
        event: "__event__",
        data: { payload: { reply: "Finished while hidden" } },
        seq: 23,
      }),
    );
    afterSuspendedRetry?.frame(
      JSON.stringify({
        type: "subscribed",
        channel: "idle",
        cursor: 23,
        complete: true,
      }),
    );
    expect(displayedReplies).toEqual(["Finished while hidden"]);
    expect(getChannelCursor("idle")).toBe(23);
    expect(infos.at(-1)).toMatchObject({
      message: "[WS Client] Subscriptions recovered after reconnect",
    });
    expect(errors).toHaveLength(errorsBeforeBackgroundWait);

    // On the next outage the hidden retry is still CONNECTING. The wake
    // event arrives before the deferred handshake timeout callback.
    preWarmChannel("idle", "en-US", logger);
    hide();
    afterSuspendedRetry?.drop(1006, "");
    jest.advanceTimersByTime(1_000);
    const stalledUpgrade = WrappedSocket.sockets.at(-1);
    jumpSystemClock(25_729);
    show();
    const restartedAtWake = WrappedSocket.sockets.at(-1);
    expect(stalledUpgrade?.closeRequest?.code).toBe(4003);
    expect(restartedAtWake).not.toBe(stalledUpgrade);
    restartedAtWake?.open();
    restartedAtWake?.frame(
      JSON.stringify({
        type: "subscribed",
        channel: "idle",
        cursor: 23,
        complete: true,
      }),
    );
    expect(getChannelCursor("idle")).toBe(23);
    expect(errors).toHaveLength(errorsBeforeBackgroundWait);

    // A background upgrade that could actually run still reports a
    // persistent outage using the wall clock.
    preWarmChannel("idle", "en-US", logger);
    hide();
    restartedAtWake?.drop(1006, "");
    jest.advanceTimersByTime(25_000);
    expect(errors.at(-1)).toMatchObject({
      message: "[WS Client] Connection did not recover by the outage deadline",
      context: { dropReportTrigger: "deadline", deadlineClock: "wall" },
    });
    // Recover before testing mobile OS background-network blocking and wake recovery.
    show();
    jest.advanceTimersByTime(200);
    const recoveredAfterWallError = WrappedSocket.sockets.at(-1);
    recoveredAfterWallError?.open();
    recoveredAfterWallError?.frame(
      JSON.stringify({
        type: "subscribed",
        channel: "idle",
        cursor: 23,
        complete: true,
      }),
    );

    // Android Doze / App Standby aborts background handshakes locally in
    // <250ms (code 1006, handshake error). After two consecutive rapid hidden
    // aborts, hold for visibility instead of burning retries or tripping the
    // outage deadline while the tab is still hidden (prod Qp5Z6PyRCFhabXTj).
    const errorsBeforeBlockedHidden = errors.length;
    preWarmChannel("idle", "en-US", logger);
    hide();
    recoveredAfterWallError?.drop(1006, "");
    jest.advanceTimersByTime(1_000);
    const blockedAttempt1 = WrappedSocket.sockets.at(-1);
    jest.advanceTimersByTime(35);
    blockedAttempt1?.failHandshake();
    jest.advanceTimersByTime(2_000);
    const blockedAttempt2 = WrappedSocket.sockets.at(-1);
    jest.advanceTimersByTime(45);
    blockedAttempt2?.failHandshake();
    const socketsAfterBlockedHold = WrappedSocket.sockets.length;
    jest.advanceTimersByTime(30_000);
    expect(WrappedSocket.sockets).toHaveLength(socketsAfterBlockedHold);
    expect(errors).toHaveLength(errorsBeforeBlockedHidden);
    show();
    jest.advanceTimersByTime(200);
    const resumedAfterBlockedHold = WrappedSocket.sockets.at(-1);
    expect(resumedAfterBlockedHold).not.toBe(blockedAttempt2);
    resumedAfterBlockedHold?.open();
    resumedAfterBlockedHold?.frame(
      JSON.stringify({
        channel: "idle",
        event: "__event__",
        data: { payload: { reply: "Replayed after Android hold" } },
        seq: 24,
      }),
    );
    resumedAfterBlockedHold?.frame(
      JSON.stringify({
        type: "subscribed",
        channel: "idle",
        cursor: 24,
        complete: true,
      }),
    );
    expect(displayedReplies.at(-1)).toBe("Replayed after Android hold");
    expect(errors).toHaveLength(errorsBeforeBlockedHidden);

    // Hidden retries time out with 4003 for ~18.5s, then the user returns to
    // the foreground. Grant the full visible-online recovery budget so a
    // foreground reconnect succeeding past the 20s wall clock is not cut off
    // seconds after wake (prod Qp5Z6PyRCFhabXTj 12:45 UTC).
    preWarmChannel("idle", "en-US", logger);
    hide();
    resumedAfterBlockedHold?.drop(1006, "");
    // Run hidden 4003 retries for 18.5s (below the 20s wall deadline).
    jest.advanceTimersByTime(18_500);
    expect(errors).toHaveLength(errorsBeforeBlockedHidden);
    show();
    // Advance 9s visible (past 20s wall elapsed, well within 20s visible budget
    // and past the 8s backoff so the foreground retry socket is connecting).
    jest.advanceTimersByTime(9_000);
    expect(errors).toHaveLength(errorsBeforeBlockedHidden);
    const foregroundRecovered = WrappedSocket.sockets.at(-1);
    expect(foregroundRecovered?.readyState).toBe(0);
    foregroundRecovered?.open();
    foregroundRecovered?.frame(
      JSON.stringify({
        type: "subscribed",
        channel: "idle",
        cursor: 24,
        complete: true,
      }),
    );
    expect(errors).toHaveLength(errorsBeforeBlockedHidden);

    // If the foreground reconnect actually stays broken for 20s while visible
    // after hidden-blocked retries, it still reports the visible outage error.
    preWarmChannel("idle", "en-US", logger);
    hide();
    foregroundRecovered?.drop(1006, "");
    jest.advanceTimersByTime(1_000);
    jest.advanceTimersByTime(30);
    WrappedSocket.sockets.at(-1)?.failHandshake();
    jest.advanceTimersByTime(2_000);
    jest.advanceTimersByTime(30);
    WrappedSocket.sockets.at(-1)?.failHandshake();
    show();
    jest.advanceTimersByTime(25_000);
    expect(errors).toHaveLength(errorsBeforeBlockedHidden + 1);
    expect(errors.at(-1)).toMatchObject({
      message: "[WS Client] Connection did not recover by the outage deadline",
      context: {
        dropReportTrigger: "deadline",
        deadlineClock: "visible-online",
        backgroundNetworkBlocked: true,
      },
    });
    // Recover before testing throttled hidden 4003 stalls.
    const recoveredAfterBlockedVisibleError = WrappedSocket.sockets.at(-1);
    recoveredAfterBlockedVisibleError?.open();
    recoveredAfterBlockedVisibleError?.frame(
      JSON.stringify({
        type: "subscribed",
        channel: "idle",
        cursor: 24,
        complete: true,
      }),
    );

    // Android Chrome throttles hidden tab timers (>=1 Hz, >=500ms overrun)
    // while suspending background sockets, causing consecutive hidden 4003
    // handshake timeouts that never reach our servers (prod Qp5Z6PyRCFhabXTj
    // 17:03 UTC). After two consecutive throttled hidden 4003 stalls, hold for
    // visibility and preserve the visible-online budget; foreground wake
    // recovers cleanly with zero errors.
    const errorsBeforeThrottledHidden = errors.length;
    preWarmChannel("idle", "en-US", logger);
    hide();
    recoveredAfterBlockedVisibleError?.drop(1006, "");
    // Simulate Chrome 1 Hz timer clamping on reconnect #1 (+563ms overrun).
    jumpSystemClock(563);
    jest.advanceTimersByTime(1_000);
    // Reconnect #1 hits its 4000ms handshake deadline.
    jest.advanceTimersByTime(4_000);
    // Reconnect #2 scheduled at 2000ms, clamped +996ms by Chrome throttling.
    jumpSystemClock(996);
    jest.advanceTimersByTime(2_000);
    // Reconnect #2 hits its 4000ms handshake deadline (clamped +1000ms).
    jumpSystemClock(1_000);
    jest.advanceTimersByTime(4_000);
    const socketsAfterThrottledHold = WrappedSocket.sockets.length;
    jest.advanceTimersByTime(30_000);
    // No 3rd hidden retry burned and zero outage-deadline error while hidden.
    expect(WrappedSocket.sockets).toHaveLength(socketsAfterThrottledHold);
    expect(errors).toHaveLength(errorsBeforeThrottledHidden);
    show();
    jest.advanceTimersByTime(200);
    const resumedAfterThrottledHold = WrappedSocket.sockets.at(-1);
    expect(resumedAfterThrottledHold).not.toBeUndefined();
    expect(WrappedSocket.sockets).toHaveLength(socketsAfterThrottledHold + 1);
    resumedAfterThrottledHold?.open();
    resumedAfterThrottledHold?.frame(
      JSON.stringify({
        type: "subscribed",
        channel: "idle",
        cursor: 24,
        complete: true,
      }),
    );
    expect(errors).toHaveLength(errorsBeforeThrottledHidden);
    expect(infos.at(-1)).toMatchObject({
      message: "[WS Client] Subscriptions recovered after reconnect",
    });
  } finally {
    dateNowSpy.mockRestore();
    jest.useRealTimers();
    Object.defineProperty(globalThis, "WebSocket", {
      configurable: true,
      value: originalSocket,
    });
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: undefined,
    });
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: undefined,
    });
    Object.defineProperty(
      navigator,
      "onLine",
      onlineDescriptor ?? { configurable: true, value: undefined },
    );
  }
});
