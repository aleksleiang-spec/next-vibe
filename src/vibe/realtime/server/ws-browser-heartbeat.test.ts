import { expect, it } from "bun:test";

import { LEAD_ID_COOKIE_NAME } from "@/env/constants";

import { createEndpointLogger } from "../../logger/server";
import { WS_BROWSER_HEARTBEAT_FRAME } from "../core/types";
import { startWebSocketServer } from "./server";
import { WS_OPEN_PING_PAYLOAD, WS_PERIODIC_PING_PAYLOAD } from "./ws-keepalive";

it("negotiates the browser heartbeat during a real WebSocket upgrade", async () => {
  const probe = Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    fetch: () => new Response(null),
  });
  const port = probe.port;
  probe.stop(true);
  if (port === undefined) {
    expect(port).toBeDefined();
    return;
  }

  const server = startWebSocketServer({
    port,
    hostname: "127.0.0.1",
    logger: createEndpointLogger(false, "en-US"),
  });
  const origin = `http://127.0.0.1:${port}`;
  const options: Bun.WebSocketOptions = {
    headers: {
      Origin: origin,
      Cookie: `${LEAD_ID_COOKIE_NAME}=6c4d6f2e-1b7a-4c1e-9a55-2d1f6f0b9a11`,
    },
  };
  const makeSocket = (
    query: string,
  ): WebSocket & { pong(data: string): void } =>
    Reflect.construct(WebSocket, [`ws://127.0.0.1:${port}/ws${query}`, options]);
  const legacy = makeSocket("");
  const supported = makeSocket("?hb=1");
  try {
    const received = Promise.withResolvers<string>();
    const pongReply = Promise.withResolvers<string>();
    let receivedInitial = false;
    supported.addEventListener("message", (event) => {
      if (typeof event.data !== "string") {
        return;
      }
      if (receivedInitial) {
        pongReply.resolve(event.data);
      } else {
        receivedInitial = true;
        received.resolve(event.data);
      }
    });
    const legacyMessages: string[] = [];
    legacy.addEventListener("message", (event) => {
      if (typeof event.data === "string") {
        legacyMessages.push(event.data);
      }
    });
    const legacyOpen = Promise.withResolvers();
    legacy.addEventListener("open", () => legacyOpen.resolve(), { once: true });
    const result = await Promise.race([
      Promise.all([received.promise, legacyOpen.promise]),
      Bun.sleep(2_000).then(() => null),
    ]);
    expect(result?.[0]).toBe(WS_BROWSER_HEARTBEAT_FRAME);
    // Open-probe pong establishes pongCount on the server without emitting a
    // second browser-heartbeat text frame right after open().
    supported.pong(WS_OPEN_PING_PAYLOAD);
    const spuriousAfterOpenProbe = await Promise.race([
      pongReply.promise,
      Bun.sleep(150).then(() => null),
    ]);
    expect(spuriousAfterOpenProbe).toBeNull();
    supported.pong(WS_PERIODIC_PING_PAYLOAD);
    legacy.pong(WS_PERIODIC_PING_PAYLOAD);
    const reflected = await Promise.race([
      pongReply.promise,
      Bun.sleep(2_000).then(() => null),
    ]);
    expect(reflected).toBe(WS_BROWSER_HEARTBEAT_FRAME);
    expect(legacyMessages).toEqual([]);
  } finally {
    legacy.close();
    supported.close();
    server.stop();
  }
});
