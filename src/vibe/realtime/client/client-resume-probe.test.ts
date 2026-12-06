import { expect, it, jest } from "bun:test";

import type { EndpointLogger } from "../../logger/types";
import { parseWsClientMessage } from "../core/types";

/**
 * Android Chrome freezes a hidden tab and can drop its socket without ever
 * delivering a close (prod report 2026-12-05: the answer froze after a tab
 * switch until a manual refresh). When the page comes back, the client
 * resubscribes every channel from its cursor on the socket it still holds:
 * an answer proves the socket (and replays the gap), silence past the
 * deadline replaces it.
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

  receive(frame: object): void {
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

function subscribes(socket: TestSocket, channel: string): Array<{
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
Object.defineProperty(globalThis, "window", {
  configurable: true,
  value: Object.assign(new EventTarget(), {
    location: { protocol: "https:", host: "example.com" },
  }),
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

it("probe deadline grows from measured ack round trips, capped by the heartbeat gap", async () => {
  const { resumeProbeDeadlineMs } = await import("./client");
  // No measurement yet: one hub ping interval.
  expect(resumeProbeDeadlineMs(null, null)).toBe(20_000);
  // Fast acks: the liveness tick is the floor.
  expect(resumeProbeDeadlineMs(80, 20_000)).toBe(5_000);
  // Slow network: four slowest round trips.
  expect(resumeProbeDeadlineMs(2_000, 20_000)).toBe(8_000);
  // Never longer than the gap the socket's own heartbeats showed.
  expect(resumeProbeDeadlineMs(9_000, 19_500)).toBe(19_500);
});

it("resubscribes on resume and replaces a socket that stays silent", async () => {
  jest.useFakeTimers();
  try {
    const { preWarmChannel, reconnectForIdentityChange, subscribeToChannel } =
      await import("./client");
    const channel = "user/u1/ws-thread-a";
    const unsubscribe = subscribeToChannel(
      channel,
      "__event__",
      () => undefined,
      "en-US",
      logger,
    );
    const secondary = "user/u1/ws-thread-b";
    const unsubscribeSecondary = subscribeToChannel(
      secondary,
      "__event__",
      () => undefined,
      "en-US",
      logger,
    );
    const socket = TestSocket.sockets[0];
    expect(socket).toBeDefined();
    if (!socket) {
      return;
    }
    socket.open();
    expect(subscribes(socket, channel).at(-1)?.resumeProbe).toBeUndefined();
    expect(subscribes(socket, channel).at(-1)?.browserSubscribeSource).toBe(
      "listener",
    );
    const prewarmed = "ws-prewarmed-thread";
    preWarmChannel(prewarmed, "en-US", logger);
    expect(subscribes(socket, prewarmed).at(-1)?.browserSubscribeSource).toBe(
      "prewarm",
    );
    const stopPrewarmed = subscribeToChannel(
      prewarmed,
      "__event__",
      () => undefined,
      "en-US",
      logger,
    );
    stopPrewarmed();
    socket.receive({ type: "subscribed", channel, cursor: 40, complete: true });
    socket.receive({
      type: "subscribed",
      channel: secondary,
      cursor: 2,
      complete: true,
    });

    // A stream just started (keeps the socket while hidden), the tab hides,
    // then comes back.
    preWarmChannel(channel, "en-US", logger);
    fakeDocument.visibilityState = "hidden";
    fakeDocument.dispatchEvent(new Event("visibilitychange"));
    fakeDocument.visibilityState = "visible";
    fakeDocument.dispatchEvent(new Event("visibilitychange"));
    expect(subscribes(socket, channel).at(-1)?.since).toBe(40);
    expect(subscribes(socket, channel).at(-1)?.resumeProbe).toBe(true);
    expect(subscribes(socket, channel).at(-1)?.browserSubscribeSource).toBe(
      "listener",
    );

    // A second lifecycle event leaves the pending probe in place while a
    // channel is still waiting for its reply.
    socket.receive({ type: "subscribed", channel, cursor: 44, complete: true });
    expect(socket.closeRequest).toBeNull();
    const subscribeCount = subscribes(socket, channel).length;
    fakeDocument.dispatchEvent(new Event("resume"));
    expect(subscribes(socket, channel)).toHaveLength(subscribeCount);

    // Unmounting the unanswered channel settles the probe. A subsequent wake
    // can start one in the same clock tick without counting the previous ack.
    unsubscribeSecondary();
    fakeDocument.dispatchEvent(new Event("resume"));
    expect(subscribes(socket, channel)).toHaveLength(subscribeCount + 1);
    expect(subscribes(socket, channel).at(-1)?.since).toBe(44);
    // Acks on this socket came back at once: the deadline is the 5s floor.
    jest.advanceTimersByTime(4_999);
    expect(socket.closeRequest).toBeNull();
    jest.advanceTimersByTime(1);
    expect(socket.closeRequest?.reason).toBe("resume-probe-silent");

    // The replacement resubscribes from the same cursor.
    jest.advanceTimersByTime(600);
    const replacement = TestSocket.sockets[1];
    expect(replacement).toBeDefined();
    replacement?.open();
    expect(
      replacement ? subscribes(replacement, channel).at(-1)?.since : null,
    ).toBe(44);

    // The loader may still be rendering the old user after a socket swap.
    // A wake cannot probe that channel on the new socket before it is acked.
    reconnectForIdentityChange(logger);
    const identitySocket = TestSocket.sockets[2];
    expect(identitySocket).toBeDefined();
    if (!identitySocket) {
      return;
    }
    identitySocket.open();
    fakeDocument.dispatchEvent(new Event("resume"));
    expect(subscribes(identitySocket, channel)).toEqual([]);
    jest.advanceTimersByTime(3_000);
    expect(subscribes(identitySocket, channel)).toEqual([
      expect.objectContaining({
        since: 44,
        browserSubscribeSource: "identity-grace",
      }),
    ]);
    expect(
      subscribes(identitySocket, channel).at(-1)?.resumeProbe,
    ).toBeUndefined();
    unsubscribe();
  } finally {
    jest.useRealTimers();
  }
});
