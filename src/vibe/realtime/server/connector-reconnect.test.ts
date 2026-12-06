import { PGlite } from "@electric-sql/pglite";
import { expect, it, mock } from "bun:test";
import { drizzle } from "drizzle-orm/pg-proxy";

import { parseWsClientMessage, type WsWireMessage } from "../core/types";
import {
  WS_HEARTBEAT_TIMEOUT_CODE,
  WS_HEARTBEAT_TIMEOUT_REASON,
} from "./ws-keepalive";

it("reconnects after a failed credentials read and links back to the dropped socket", async () => {
  const pg = new PGlite();
  const initialSubscription = Promise.withResolvers<string | null>();
  const recoveredSubscription = Promise.withResolvers<string | null>();
  const liveEvent = Promise.withResolvers<string | null>();
  const instanceId = "connector-fixture";
  const liveChannel = "connector-test-live-channel";
  const ownerId = crypto.randomUUID();
  const handshakes: URLSearchParams[] = [];
  const reconnectLookups: (string | boolean)[][] = [];
  let credentialsReadFailed = false;

  const testDb = drizzle(async (query, params) => {
    if (
      handshakes.length === 2 &&
      query.startsWith("select") &&
      query.includes('"remote_connections"') &&
      query.includes('"is_active"')
    ) {
      reconnectLookups.push(
        params.filter(
          (param): param is string | boolean =>
            typeof param === "string" || typeof param === "boolean",
        ),
      );
      if (!credentialsReadFailed) {
        credentialsReadFailed = true;
        return Promise.reject(new Error("Connection terminated unexpectedly"));
      }
    }
    return pg.query(query, params, { rowMode: "array" });
  });
  void mock.module("../../database", () => ({ db: testDb }));
  const { acquireConnection, closeConnection, getWsConnection } =
    await import("./connector");
  const server = Bun.serve<number>({
    hostname: "127.0.0.1",
    port: 0,
    fetch(request, peer) {
      const { searchParams } = new URL(request.url);
      handshakes.push(searchParams);
      if (handshakes.length === 2) {
        return new Response("Peer restarting", { status: 503 });
      }
      if (peer.upgrade(request, { data: handshakes.length })) {
        return undefined;
      }
      return new Response("Upgrade failed", { status: 400 });
    },
    websocket: {
      message(socket, message) {
        if (typeof message !== "string") {
          return;
        }
        const frame = parseWsClientMessage(message);
        if (frame?.type !== "subscribe") {
          return;
        }
        if (socket.data === 1) {
          initialSubscription.resolve(message);
          socket.close(WS_HEARTBEAT_TIMEOUT_CODE, WS_HEARTBEAT_TIMEOUT_REASON);
        } else if (frame.channel === liveChannel) {
          const event: WsWireMessage = {
            channel: liveChannel,
            event: "__event__",
            seq: 1,
            data: {
              endpointPath: ["connector-fixture"],
              endpointMethod: "GET",
              eventName: "fixture-delivered",
              responseData: {},
              requestData: {},
              urlPathParams: {},
              payload: {},
            },
          };
          socket.send(JSON.stringify(event));
        } else {
          recoveredSubscription.resolve(message);
        }
      },
    },
  });
  const deadline = setTimeout(() => {
    initialSubscription.resolve(null);
    recoveredSubscription.resolve(null);
    liveEvent.resolve(null);
  }, 12_000);
  try {
    await pg.exec(`
      CREATE TABLE remote_connections (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id uuid NOT NULL, instance_id text NOT NULL, remote_url text NOT NULL,
        token text NOT NULL, lead_id text NOT NULL, local_url text, remote_user_id text,
        transport_mode text NOT NULL DEFAULT 'reverse-ws',
        remote_transport_mode text NOT NULL DEFAULT 'direct-http',
        thread_mirror_mode text NOT NULL DEFAULT 'both',
        loop_location text NOT NULL DEFAULT 'server',
        is_reverse_entry boolean NOT NULL DEFAULT false, is_active boolean NOT NULL DEFAULT true,
        is_inference_provider boolean NOT NULL DEFAULT false,
        force_system_provider boolean NOT NULL DEFAULT false, sync_scope jsonb,
        last_synced_at timestamp, ws_connected_at timestamp, last_transport_used text,
        last_transport_used_at timestamp, capabilities_version text,
        sent_capabilities_version text, sync_cursors jsonb, push_cursors jsonb,
        created_at timestamp NOT NULL DEFAULT now(), updated_at timestamp NOT NULL DEFAULT now()
      )
    `);
    await pg.query(
      `INSERT INTO remote_connections (user_id, instance_id, remote_url, token, lead_id, remote_user_id)
       VALUES ($1, $2, $3, 'fixture-token', $4, $5)`,
      [
        ownerId,
        instanceId,
        server.url.origin,
        crypto.randomUUID(),
        crypto.randomUUID(),
      ],
    );

    await acquireConnection(instanceId);
    getWsConnection(instanceId, ownerId)?.subscribe(liveChannel, (data) => {
      liveEvent.resolve(data.eventName);
    });
    const subscription = await initialSubscription.promise;
    expect(subscription).toBeTruthy();
    expect(await recoveredSubscription.promise).toBe(subscription);
    expect(await liveEvent.promise).toBe("fixture-delivered");
    expect(getWsConnection(instanceId, ownerId)?.isConnected()).toBe(true);
    expect(reconnectLookups).toEqual([
      [true, instanceId, ownerId],
      [true, instanceId, ownerId],
    ]);
    expect(handshakes[0]?.get("retry")).toBeNull();
    const firstRequestId = handshakes[0]?.get("requestId");
    expect(firstRequestId).toBeTruthy();
    expect(
      handshakes.slice(1).map((query) => query.get("firstDropRequestId")),
    ).toEqual([firstRequestId, firstRequestId]);
    expect(handshakes[2]?.get("requestId")).not.toBe(firstRequestId);
  } finally {
    clearTimeout(deadline);
    closeConnection(instanceId);
    await server.stop(true);
    await pg.close();
  }
}, 15_000);
