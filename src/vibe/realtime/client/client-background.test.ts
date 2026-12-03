import { expect, it, jest } from "bun:test";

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
    const { preWarmChannel, subscribeToChannel } = await import("./client");
    // Subscribing before the socket opened used to read `null.send` when the
    // global had no OPEN constant.
    subscribeToChannel("idle", "__event__", () => undefined, "en-US", logger);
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
    expect(errors.at(-1)).toMatchObject({
      message: "[WS Client] Connection lost",
      context: {
        hiddenAtClose: true,
        backgroundParkScheduled: true,
        recovered: true,
        noticeableDownMs: 0,
        visibleAtReport: false,
        onlineAtReport: true,
        deadlineClock: null,
      },
    });
    expect(errors).toHaveLength(1);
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
    expect(errors).toHaveLength(1);
    expect(infos.at(-1)).toMatchObject({
      message: "[WS Client] Reconnected after sleep/resume",
      context: {
        dropCause: "resume-handshake-failed",
        resumedFromBackgroundPark: true,
        handshakeMs: 1_200,
        handshakeContext: { wakeVisibleMs: 500 },
        recovered: true,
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
    expect(new URL(afterDrain?.url ?? "").searchParams.get("restart")).toBe("1");
    afterDrain?.open();
    expect(errors).toHaveLength(1);
    expect(infos.at(-1)).toMatchObject({
      message: "[WS Client] Planned reconnect after server restart",
      context: {
        dropCause: "server-restart",
        plannedRestart: true,
        code: 1005,
        reason: "server-draining",
        recovered: true,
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
    const socketsBeforeVisibilityWake = WrappedSocket.sockets.length;
    show();
    expect(WrappedSocket.sockets).toHaveLength(socketsBeforeVisibilityWake);
    jest.advanceTimersByTime(200);
    expect(WrappedSocket.sockets).toHaveLength(socketsBeforeVisibilityWake + 1);
    const afterHeldWake = WrappedSocket.sockets.at(-1);
    afterHeldWake?.open();
    expect(errors.at(-1)).toMatchObject({
      message: "[WS Client] Connection lost",
      context: {
        reconnectHeldForVisibility: true,
        reconnectOpenedVisible: true,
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
    expect(errors).toHaveLength(2);
    expect(infos.at(-1)).toMatchObject({
      message: "[WS Client] Socket closed on page unload",
      context: {
        code: 1001,
        dropReportTrigger: "pagehide",
      },
    });

    fakeWindow.dispatchEvent(new Event("pageshow"));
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
      }),
    );
    expect(errors.at(-1)).toMatchObject({
      message: "[WS Client] Connection lost",
      context: {
        dropReportTrigger: "reconnected",
        lastFailedHandshakeContext: {
          visibleAtStart: false,
          visibleAtClose: true,
          timedOut: true,
        },
      },
    });
    // Older servers ignore the heartbeat flag and keep ordinary behavior.
    expect(new URL(foregroundRetry?.url ?? "").searchParams.get("hb")).toBe("1");
    jest.advanceTimersByTime(75_000);
    expect(foregroundRetry?.closeRequest).toBeNull();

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
      }),
    );
    expect(errors.at(-1)).toMatchObject({
      message: "[WS Client] Connection lost",
      context: { dropCause: "heartbeat-silent", recovered: true },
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
      }),
    );
    expect(errors.at(-1)).toMatchObject({
      message: "[WS Client] Connection lost",
      context: {
        recovered: true,
        visibleAtReport: false,
        lastFailedHandshakeContext: { timedOut: true, visibleAtClose: false },
      },
    });

    // Near the end of the stream window, cancel the pending attempt and
    // stop background retries. Waking still reconnects with the same cursor.
    preWarmChannel("idle", "en-US", logger);
    jest.advanceTimersByTime(28_000);
    replacement?.drop(1006, "");
    jest.advanceTimersByTime(1_000);
    const expiring = WrappedSocket.sockets.at(-1);
    expect(expiring).not.toBe(replacement);
    jest.advanceTimersByTime(1_000);
    expect(expiring?.closeRequest?.code).toBe(4003);
    const socketsAfterStreamWindow = WrappedSocket.sockets.length;
    jest.advanceTimersByTime(22_000);
    expect(WrappedSocket.sockets).toHaveLength(socketsAfterStreamWindow);
    expect(errors.at(-1)).toMatchObject({
      message: "[WS Client] Connection lost",
      context: { dropReportTrigger: "deadline", deadlineClock: "wall" },
    });
    show();
    jest.advanceTimersByTime(200);
    const afterStreamWindow = WrappedSocket.sockets.at(-1);
    expect(afterStreamWindow).not.toBe(expiring);
    afterStreamWindow?.open();
    expect(warnings.at(-1)).toMatchObject({
      message: "[WS Client] Reconnected after disconnect",
      context: { recovered: true, reconnectOpenedVisible: true },
    });
  } finally {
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
