import { expect, it } from "bun:test";

import type { EndpointLogger } from "../../logger/types";
import type { WsWireMessage } from "../core/types";
import { writeSubscriptionReplay } from "../server/ws-replay-write";

/**
 * A channel reopened with a resume cursor (the subscriber's cached data
 * already holds every event up to it) subscribes with `since`, so the server
 * replays the gap instead of the channel starting from "now" (prod report
 * 2026-12-05: thread switch during a stream froze the answer).
 */

class TestSocket extends EventTarget {
  static readonly CONNECTING = 0;
  static readonly OPEN = 1;
  static readonly CLOSED = 3;
  static readonly sockets: TestSocket[] = [];

  readyState = TestSocket.CONNECTING;
  readonly sent: string[] = [];

  constructor(readonly url: string) {
    super();
    TestSocket.sockets.push(this);
  }

  send(frame: string): void {
    this.sent.push(frame);
  }

  close(): void {
    this.readyState = TestSocket.CLOSED;
  }

  open(): void {
    this.readyState = TestSocket.OPEN;
    this.dispatchEvent(new Event("open"));
  }

  receive(data: string): void {
    this.dispatchEvent(Object.assign(new Event("message"), { data }));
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

function subscribeFrames(
  socket: TestSocket,
  channel: string,
): Array<{ since?: number }> {
  return socket.sent
    .map(
      (frame) =>
        JSON.parse(frame) as {
          type?: string;
          channel?: string;
          since?: number;
        },
    )
    .filter((frame) => frame.type === "subscribe" && frame.channel === channel);
}

it("resumes a reopened channel and requests a refetch when replay is dropped", async () => {
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: Object.assign(new EventTarget(), {
      location: { protocol: "https:", host: "example.com" },
    }),
  });
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: Object.assign(new EventTarget(), { visibilityState: "visible" }),
  });
  Object.defineProperty(globalThis, "WebSocket", {
    configurable: true,
    value: TestSocket,
  });

  const { getChannelCursor, onChannelResync, subscribeToChannel } =
    await import("./client");
  const channel = "user/u1/ws-thread-a";

  const unsubscribe = subscribeToChannel(
    channel,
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
  socket.receive(
    JSON.stringify({ type: "subscribed", channel, cursor: 15, complete: true }),
  );
  expect(subscribeFrames(socket, channel).at(-1)?.since).toBeUndefined();
  expect(getChannelCursor(channel)).toBe(15);

  // The thread view unmounts: the channel closes and forgets its cursor.
  unsubscribe();
  expect(getChannelCursor(channel)).toBeNull();

  // Back on the thread with the cached messages: resume from 15.
  let refetches = 0;
  let receivedEvents = 0;
  const unsubscribeAgain = subscribeToChannel(
    channel,
    "__event__",
    () => {
      receivedEvents++;
    },
    "en-US",
    logger,
    undefined,
    false,
    15,
  );
  const stopResync = onChannelResync(channel, () => {
    refetches++;
  });
  const missedEvent: WsWireMessage = {
    channel,
    seq: 16,
    event: "__event__",
    data: {
      channel,
      endpointPath: ["replay-test"],
      endpointMethod: "GET",
      eventName: "fixture",
      responseData: undefined,
      requestData: undefined,
      urlPathParams: {},
      payload: { fixture: true },
    },
  };
  try {
    expect(subscribeFrames(socket, channel).at(-1)?.since).toBe(15);
    writeSubscriptionReplay(
      (frame) => {
        if (frame.startsWith('{"type":"batch"')) {
          return 0;
        }
        socket.receive(frame);
        return frame.length;
      },
      [missedEvent],
      { type: "subscribed", channel, cursor: 16, complete: true },
    );
    expect(refetches).toBe(1);
    expect(receivedEvents).toBe(0);
    expect(getChannelCursor(channel)).toBe(16);

    socket.receive(JSON.stringify({ ...missedEvent, seq: 17 }));
    expect(receivedEvents).toBe(1);
    expect(getChannelCursor(channel)).toBe(17);
  } finally {
    stopResync();
    unsubscribeAgain();
  }
});
