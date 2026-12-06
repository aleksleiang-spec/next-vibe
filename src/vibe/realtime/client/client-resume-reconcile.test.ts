import { expect, it, jest, mock } from "bun:test";

import type { EndpointLogger } from "../../logger/types";
import {
  parseWsClientMessage,
  type WsSubscribedFrame,
  type WsWireMessage,
} from "../core/types";

/**
 * A page back from a real trip to the background (frozen, offline, or hidden
 * for longer than a liveness tick) reconciles with the server over HTTP right
 * away instead of trusting the socket it still holds (prod report
 * 2026-12-06: Android Chrome and the installed PWA kept "Thinking..." after
 * the answer had finished, until a manual reload). The channel resubscribes
 * without a cursor, so replayed events never land on fresher data twice, and
 * its ack refetches once more for the events in between.
 */

class TestSocket extends EventTarget {
  static readonly CONNECTING = 0;
  static readonly OPEN = 1;
  static readonly CLOSED = 3;
  static readonly sockets: TestSocket[] = [];

  readyState = TestSocket.CONNECTING;
  closeRequest: { code: number; reason: string } | null = null;
  readonly sent: string[] = [];

  constructor(readonly url: string) {
    super();
    TestSocket.sockets.push(this);
  }

  send(frame: string): void {
    this.sent.push(frame);
  }

  close(code: number, reason: string): void {
    this.closeRequest = { code, reason };
    this.readyState = TestSocket.CLOSED;
  }

  open(): void {
    this.readyState = TestSocket.OPEN;
    this.dispatchEvent(new Event("open"));
  }

  receive(frame: WsSubscribedFrame | WsWireMessage): void {
    this.dispatchEvent(
      Object.assign(new Event("message"), { data: JSON.stringify(frame) }),
    );
  }
}

const logger: EndpointLogger = {
  isDebugEnabled: false,
  debug: () => undefined,
  info: () => undefined,
  warn: () => undefined,
  vibe: () => undefined,
  error: () => undefined,
};

function subscribes(
  socket: TestSocket,
  channel: string,
): Array<{
  since?: number;
  resumeProbe?: true;
  browserSubscribeSource?: "listener" | "prewarm" | "identity-grace";
}> {
  return socket.sent
    .map((frame) => parseWsClientMessage(frame))
    .filter((frame) => frame?.type === "subscribe")
    .filter((frame) => frame.channel === channel);
}

// The client registers its page listeners at import: the fake page must
// exist before the first import.
const fakeDocument = Object.assign(new EventTarget(), {
  visibilityState: "visible",
});
const fakeWindow = Object.assign(new EventTarget(), {
  location: { protocol: "https:", host: "example.com" },
});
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
  value: TestSocket,
});
Object.defineProperty(navigator, "onLine", {
  configurable: true,
  value: true,
});

function setVisibility(state: "hidden" | "visible"): void {
  fakeDocument.visibilityState = state;
  fakeDocument.dispatchEvent(new Event("visibilitychange"));
}

it("refetches over HTTP on return from the background and resubscribes from a fresh cursor", async () => {
  jest.useFakeTimers();
  try {
    const { onChannelResync, preWarmChannel, subscribeToChannel } =
      await import("./client");
    const channel = "user/u1/ws-thread-a";
    const unsubscribe = subscribeToChannel(
      channel,
      "__event__",
      () => undefined,
      "en-US",
      logger,
    );
    let refetches = 0;
    const stopResync = onChannelResync(channel, () => {
      refetches += 1;
    });
    const socket = TestSocket.sockets[0];
    expect(socket).toBeDefined();
    if (!socket) {
      return;
    }
    socket.open();
    socket.receive({ type: "subscribed", channel, cursor: 40, complete: true });

    // A quick glance away: the resume probe alone handles it.
    preWarmChannel(channel, "en-US", logger); // a stream keeps the socket
    setVisibility("hidden");
    jest.advanceTimersByTime(1_000);
    setVisibility("visible");
    expect(refetches).toBe(0);
    expect(subscribes(socket, channel).at(-1)?.since).toBe(40);
    socket.receive({ type: "subscribed", channel, cursor: 41, complete: true });

    const localChannel = "user/u1/ws-incognito-thread";
    const received = mock(() => undefined);
    const unsubscribeLocal = subscribeToChannel(
      localChannel,
      "__event__",
      received,
      "en-US",
      logger,
    );
    const readLocal = mock(() => undefined);
    const stopResyncLocal = onChannelResync(
      localChannel,
      readLocal,
      () => false,
    );
    socket.receive({
      type: "subscribed",
      channel: localChannel,
      cursor: 70,
      complete: true,
    });

    // Frozen in the background (Android): back in front, the data is
    // refetched at once, before the socket answered anything.
    preWarmChannel(channel, "en-US", logger); // a stream keeps the socket
    setVisibility("hidden");
    fakeDocument.dispatchEvent(new Event("freeze"));
    fakeDocument.dispatchEvent(new Event("resume"));
    expect(refetches).toBe(0); // still hidden: nothing to show yet
    setVisibility("visible");
    expect(refetches).toBe(1);
    const fresh = subscribes(socket, channel).at(-1);
    expect(fresh?.since).toBeUndefined();
    expect(fresh?.resumeProbe).toBe(true);
    expect(subscribes(socket, localChannel).at(-1)?.since).toBe(70);
    expect(subscribes(socket, localChannel).at(-1)?.resumeProbe).toBe(true);
    const terminal = {
      endpointPath: ["chat", "messages"],
      endpointMethod: "GET",
      eventName: "stream-finished",
      responseData: {},
      requestData: {},
      urlPathParams: {},
      payload: null,
    };
    socket.receive({
      channel: localChannel,
      seq: 71,
      event: "__event__",
      data: terminal,
    });
    socket.receive({
      type: "subscribed",
      channel: localChannel,
      cursor: 71,
      complete: true,
    });
    expect(received).toHaveBeenCalledTimes(1);
    expect(received).toHaveBeenCalledWith(terminal);
    expect(readLocal).not.toHaveBeenCalled();
    stopResyncLocal();
    unsubscribeLocal();

    // The fresh cursor's ack refetches once more (events between the first
    // refetch and the cursor), then live events resume normally.
    socket.receive({ type: "subscribed", channel, cursor: 57, complete: true });
    expect(refetches).toBe(2);
    socket.receive({ type: "subscribed", channel, cursor: 57, complete: true });
    expect(refetches).toBe(2);

    // Hidden longer than a liveness tick without any lifecycle event: same
    // reconcile, the silent socket is still replaced by the probe deadline.
    preWarmChannel(channel, "en-US", logger); // a stream keeps the socket
    setVisibility("hidden");
    jest.advanceTimersByTime(5_000);
    setVisibility("visible");
    expect(refetches).toBe(3);
    expect(subscribes(socket, channel).at(-1)?.since).toBeUndefined();
    jest.advanceTimersByTime(5_000);
    expect(socket.closeRequest?.reason).toBe("resume-probe-silent");
    jest.advanceTimersByTime(600);
    const replacement = TestSocket.sockets[1];
    replacement?.open();
    expect(
      replacement ? subscribes(replacement, channel).at(-1)?.since : null,
    ).toBeUndefined();
    replacement?.receive({
      type: "subscribed",
      channel,
      cursor: 63,
      complete: true,
    });
    expect(refetches).toBe(4);

    // Offline while away: reconcile on return as well.
    fakeWindow.dispatchEvent(new Event("offline"));
    fakeWindow.dispatchEvent(new Event("online"));
    expect(refetches).toBe(5);

    stopResync();
    unsubscribe();
  } finally {
    jest.useRealTimers();
  }
});
