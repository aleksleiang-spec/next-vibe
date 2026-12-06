/**
 * /ws close diagnostics: the server log must name WHY a socket ended, so the
 * next browser "[WS Client] Connection lost" 1006 row can be matched to a
 * server idle cut (client stopped answering pings) vs a network drop.
 */

import { describe, expect, it } from "bun:test";

import { UserPermissionRole } from "../../identity/roles/enum";
import type { WsConnectionData } from "../core/types";
import {
  diagnoseWsClose,
  isAbandonedBrowserHandshake,
  isCleanIdleBrowserSleep,
  isOpenProbePong,
  recordWsBrowserHeartbeatWrite,
  recordWsPingWrite,
  shouldCloseIdleWs,
  shouldSendPeriodicWsPing,
  WS_HEARTBEAT_TIMEOUT_CODE,
  WS_HEARTBEAT_TIMEOUT_REASON,
  WS_IDLE_TIMEOUT_SECONDS,
  WS_MIN_PERIODIC_PING_GAP_MS,
  WS_OPEN_PING_PAYLOAD,
  WS_PERIODIC_PING_PAYLOAD,
  WS_PING_INTERVAL_MS,
} from "./ws-keepalive";

const NOW = 1_000_000_000;

function socketData(
  connectedAgoMs: number,
  silentForMs: number,
  pongCount: number,
): WsConnectionData {
  return {
    user: {
      isPublic: true,
      leadId: "00000000-0000-0000-0000-000000000000",
      roles: [UserPermissionRole.PUBLIC],
    },
    channels: new Set(["a", "b"]),
    connectedAt: NOW - connectedAgoMs,
    requestId: "ws-test-123",
    lastInboundAt: NOW - silentForMs,
    pongCount,
  };
}

describe("WS keepalive", () => {
  it("lets the peer answer a fresh ping when a full server heartbeat tick was missed", () => {
    const data = { lastInboundAt: NOW - 90_000, lastPingAt: NOW - 40_000 };
    expect(shouldCloseIdleWs(data, NOW, WS_PING_INTERVAL_MS)).toBe(false);
    expect(shouldCloseIdleWs(data, NOW, 0)).toBe(true);
    expect(shouldCloseIdleWs({ ...data, lastInboundAt: NOW }, NOW, 0)).toBe(false);
    expect(shouldCloseIdleWs({ lastInboundAt: data.lastInboundAt }, NOW, 0)).toBe(
      false,
    );
  });

  it("pings well inside a 60 s middlebox idle limit", () => {
    expect(WS_PING_INTERVAL_MS).toBeLessThan(30_000);
    expect(WS_IDLE_TIMEOUT_SECONDS * 1000).toBeGreaterThan(3 * WS_PING_INTERVAL_MS);
  });

  it("reports Bun's inactivity close as idle-timeout with measurements", () => {
    const d = diagnoseWsClose(
      {
        ...socketData(125_000, 75_000, 3),
        lastPongAt: NOW - 80_000,
        lastPingAt: NOW - 10_000,
        pingCount: 6,
        lastPingBackpressured: false,
        lastInboundFrame: "subscribe",
      },
      1006,
      "WebSocket timed out from inactivity",
      NOW,
    );
    expect(d.kind).toBe("idle-timeout");
    expect(d.meta).toEqual({
      requestId: "ws-test-123",
      code: 1006,
      reason: "WebSocket timed out from inactivity",
      idleEvidence: "bun-close-reason",
      connectedForMs: 125_000,
      sinceLastInboundMs: 75_000,
      pongCount: 3,
      pingCount: 6,
      queuedPingCount: 0,
      droppedPingCount: 0,
      lastPingAgeMs: 10_000,
      heartbeatDelivery: "previously-answered",
      lastPingBackpressured: false,
      lastPongAgeMs: 80_000,
      idleTimeoutMs: WS_IDLE_TIMEOUT_SECONDS * 1000,
      heartbeatLagMs: undefined,
      heartbeatCloseRequestedAgeMs: null,
      inboundActivity: "answered-ping",
      lastInboundFrame: "subscribe",
      channelCount: 2,
      isPublic: true,
      connector: false,
    });
  });

  it("treats a reasonless 1006 after a full idle window as idle-timeout", () => {
    const d = diagnoseWsClose(socketData(90_000, 75_000, 0), 1006, "", NOW);
    expect(d.kind).toBe("idle-timeout");
    expect(d.meta.idleEvidence).toBe("silent-window");
    expect(d.meta.inboundActivity).toBe("application-traffic");
    expect(d.meta.heartbeatCloseRequestedAgeMs).toBeNull();
  });

  it("retains a local close request even when the close callback has no frame", () => {
    const data = {
      ...socketData(90_000, 75_000, 2),
      heartbeatCloseRequestedAt: NOW - 25,
    };
    const { meta } = diagnoseWsClose(data, 1006, "", NOW);
    expect(meta.idleEvidence).toBe("silent-window");
    expect(meta.heartbeatCloseRequestedAgeMs).toBe(25);
  });

  it("distinguishes queued and dropped writes from unanswered sent pings", () => {
    const data = { ...socketData(90_000, 80_000, 0), lastPingAt: NOW - 20_000 };
    for (const [lastPingWrite, delivery] of [
      ["queued", "write-queued"],
      ["dropped", "write-dropped"],
      ["sent", "no-pong-received"],
    ] as const) {
      expect(
        diagnoseWsClose(
          { ...data, lastPingWrite },
          WS_HEARTBEAT_TIMEOUT_CODE,
          WS_HEARTBEAT_TIMEOUT_REASON,
          NOW,
        ).meta.heartbeatDelivery,
      ).toBe(delivery);
    }
  });

  it("records the text heartbeat write independently of the protocol pong", () => {
    const data = {
      ...socketData(90_000, 1_000, 3),
      browserHeartbeat: true,
      lastPongAt: NOW - 1_000,
    };
    recordWsBrowserHeartbeatWrite(data, -1, NOW - 1_000);
    const { meta } = diagnoseWsClose(data, 1006, "", NOW, 2);
    expect(meta).toMatchObject({
      lastPongAgeMs: 1_000,
      browserHeartbeatWrite: { status: "queued", ageMs: 1_000 },
      heartbeatLagMs: 2,
    });
  });

  it("identifies an explicit heartbeat close", () => {
    const d = diagnoseWsClose(
      socketData(90_000, 80_000, 2),
      WS_HEARTBEAT_TIMEOUT_CODE,
      WS_HEARTBEAT_TIMEOUT_REASON,
      NOW,
    );
    expect(d.kind).toBe("idle-timeout");
    expect(d.meta.idleEvidence).toBe("heartbeat-timeout");
  });

  it("keeps earlier queued and dropped writes visible after an accepted ping", () => {
    const data = socketData(90_000, 80_000, 0);
    recordWsPingWrite(data, -1, NOW - 60_000);
    recordWsPingWrite(data, 0, NOW - 40_000);
    recordWsPingWrite(data, 4, NOW - 20_000);
    const { meta } = diagnoseWsClose(
      data,
      WS_HEARTBEAT_TIMEOUT_CODE,
      WS_HEARTBEAT_TIMEOUT_REASON,
      NOW,
    );
    expect(meta).toMatchObject({
      pingCount: 2,
      queuedPingCount: 1,
      droppedPingCount: 1,
      lastPingAgeMs: 20_000,
      heartbeatDelivery: "no-pong-received",
    });
  });

  it("identifies a socket that never sent application frames or a pong", () => {
    const d = diagnoseWsClose(socketData(40_000, 40_000, 0), 1006, "", NOW);
    expect(d.meta.inboundActivity).toBe("silent");
  });

  it("reports a 1006 cut mid-window as a drop", () => {
    expect(
      diagnoseWsClose(socketData(59_500, 39_337, 2), 1006, "", NOW).kind,
    ).toBe("dropped");
  });

  it("reports a browser timeout status separately without retaining its close reason", () => {
    const diagnosis = diagnoseWsClose(
      socketData(10_000, 1_000, 0),
      4003,
      WS_HEARTBEAT_TIMEOUT_REASON,
      NOW,
    );
    expect(diagnosis.kind).toBe("status-code");
    expect(diagnosis.meta).toMatchObject({
      code: 4003,
      reason: "",
      idleEvidence: null,
    });
  });

  it("stays quiet for normal, going-away and our own deploy closes", () => {
    for (const code of [1000, 1001, 1005, 1012]) {
      expect(
        diagnoseWsClose(socketData(10_000, 1_000, 0), code, "", NOW).kind,
      ).toBe("normal");
    }
  });

  it("treats previously-answered browser sleep across both heartbeat-timeout and silent-window as clean reaping", () => {
    const base: WsConnectionData = {
      ...socketData(192_919, 76_408, 6),
      lastPingAt: NOW - 16_572,
      lastPongAt: NOW - 76_408,
      pingCount: 9,
      lastPingWrite: "sent",
      lastPingBackpressured: false,
      lastInboundFrame: "pong",
    };

    const silentWindow = diagnoseWsClose(base, 1006, "", NOW, 0);
    expect(silentWindow.meta.idleEvidence).toBe("silent-window");
    expect(isCleanIdleBrowserSleep(silentWindow, true)).toBe(true);
    expect(isCleanIdleBrowserSleep(silentWindow, false)).toBe(false);

    const heartbeatTimeout = diagnoseWsClose(
      base,
      WS_HEARTBEAT_TIMEOUT_CODE,
      WS_HEARTBEAT_TIMEOUT_REASON,
      NOW,
      0,
    );
    expect(isCleanIdleBrowserSleep(heartbeatTimeout, true)).toBe(true);

    // Unanswered pings, connectors, backpressure or server lag stay warnings.
    expect(
      isCleanIdleBrowserSleep(
        diagnoseWsClose({ ...base, pongCount: 0 }, 1006, "", NOW, 0),
        true,
      ),
    ).toBe(false);
    expect(
      isCleanIdleBrowserSleep(
        diagnoseWsClose(
          { ...base, connectorInstanceId: "atlas" },
          1006,
          "",
          NOW,
          0,
        ),
        true,
      ),
    ).toBe(false);
    expect(
      isCleanIdleBrowserSleep(
        diagnoseWsClose(
          { ...base, lastPingBackpressured: true },
          1006,
          "",
          NOW,
          0,
        ),
        true,
      ),
    ).toBe(false);
    expect(
      isCleanIdleBrowserSleep(diagnoseWsClose(base, 1006, "", NOW, 1_500), true),
    ).toBe(false);
  });

  it("classifies silent public-app abandoned browser handshakes separately from active or degraded sockets", () => {
    const silent: WsConnectionData = {
      ...socketData(77_563, 77_563, 0),
      channels: new Set(),
      lastPingAt: NOW - 20_001,
      pingCount: 3,
      lastPingWrite: "sent",
      lastPingBackpressured: false,
      browserHeartbeat: true,
      lastBrowserHeartbeatWrite: "sent",
      lastBrowserHeartbeatWriteAt: NOW - 77_563,
    };
    const publicEvidence = {
      browserHandshake: true,
      originRelation: "public-app",
      selfHub: false,
      deniedSubscriptions: 0,
    };

    const reaped = diagnoseWsClose(
      silent,
      WS_HEARTBEAT_TIMEOUT_CODE,
      WS_HEARTBEAT_TIMEOUT_REASON,
      NOW,
      0,
    );
    expect(reaped.meta.inboundActivity).toBe("silent");
    expect(isCleanIdleBrowserSleep(reaped, true)).toBe(false);
    expect(isAbandonedBrowserHandshake(reaped, publicEvidence)).toBe(true);

    const silentWindow = diagnoseWsClose(silent, 1006, "", NOW, 0);
    expect(isAbandonedBrowserHandshake(silentWindow, publicEvidence)).toBe(
      true,
    );

    // Any application frame, active/denied subscription, non-sent heartbeat,
    // backpressure, lag, non-public origin, non-browser, self-hub or connector
    // stays a warning.
    expect(
      isAbandonedBrowserHandshake(
        diagnoseWsClose(
          {
            ...silent,
            lastInboundAt: NOW - 75_500,
            lastInboundFrame: "subscribe",
          },
          WS_HEARTBEAT_TIMEOUT_CODE,
          WS_HEARTBEAT_TIMEOUT_REASON,
          NOW,
          0,
        ),
        publicEvidence,
      ),
    ).toBe(false);
    expect(
      isAbandonedBrowserHandshake(
        diagnoseWsClose(
          { ...silent, channels: new Set(["user/1/ws-a"]) },
          WS_HEARTBEAT_TIMEOUT_CODE,
          WS_HEARTBEAT_TIMEOUT_REASON,
          NOW,
          0,
        ),
        publicEvidence,
      ),
    ).toBe(false);
    expect(
      isAbandonedBrowserHandshake(reaped, {
        ...publicEvidence,
        deniedSubscriptions: 1,
      }),
    ).toBe(false);
    expect(
      isAbandonedBrowserHandshake(
        diagnoseWsClose(
          { ...silent, lastBrowserHeartbeatWrite: "queued" },
          WS_HEARTBEAT_TIMEOUT_CODE,
          WS_HEARTBEAT_TIMEOUT_REASON,
          NOW,
          0,
        ),
        publicEvidence,
      ),
    ).toBe(false);
    expect(
      isAbandonedBrowserHandshake(
        diagnoseWsClose(
          { ...silent, lastPingBackpressured: true },
          WS_HEARTBEAT_TIMEOUT_CODE,
          WS_HEARTBEAT_TIMEOUT_REASON,
          NOW,
          0,
        ),
        publicEvidence,
      ),
    ).toBe(false);
    expect(
      isAbandonedBrowserHandshake(
        diagnoseWsClose(
          silent,
          WS_HEARTBEAT_TIMEOUT_CODE,
          WS_HEARTBEAT_TIMEOUT_REASON,
          NOW,
          1_500,
        ),
        publicEvidence,
      ),
    ).toBe(false);
    expect(
      isAbandonedBrowserHandshake(reaped, {
        ...publicEvidence,
        originRelation: "other-origin",
      }),
    ).toBe(false);
    expect(
      isAbandonedBrowserHandshake(reaped, {
        ...publicEvidence,
        browserHandshake: false,
      }),
    ).toBe(false);
    expect(
      isAbandonedBrowserHandshake(reaped, {
        ...publicEvidence,
        selfHub: true,
      }),
    ).toBe(false);
    expect(
      isAbandonedBrowserHandshake(
        diagnoseWsClose(
          { ...silent, connectorInstanceId: "atlas" },
          WS_HEARTBEAT_TIMEOUT_CODE,
          WS_HEARTBEAT_TIMEOUT_REASON,
          NOW,
          0,
        ),
        publicEvidence,
      ),
    ).toBe(false);
  });

  it("distinguishes the open-probe pong from periodic heartbeat pongs", () => {
    const encoder = new TextEncoder();
    expect(isOpenProbePong(WS_OPEN_PING_PAYLOAD)).toBe(true);
    expect(isOpenProbePong(encoder.encode(WS_OPEN_PING_PAYLOAD))).toBe(true);
    expect(isOpenProbePong(WS_PERIODIC_PING_PAYLOAD)).toBe(false);
    expect(isOpenProbePong(encoder.encode(WS_PERIODIC_PING_PAYLOAD))).toBe(
      false,
    );
    expect(isOpenProbePong(encoder.encode(""))).toBe(false);
    expect(isOpenProbePong(undefined)).toBe(false);
  });

  it("skips a periodic ping immediately after an open-probe ping", () => {
    expect(shouldSendPeriodicWsPing({ lastPingAt: undefined }, NOW)).toBe(true);
    expect(
      shouldSendPeriodicWsPing(
        { lastPingAt: NOW - WS_MIN_PERIODIC_PING_GAP_MS + 1 },
        NOW,
      ),
    ).toBe(false);
    expect(
      shouldSendPeriodicWsPing(
        { lastPingAt: NOW - WS_MIN_PERIODIC_PING_GAP_MS },
        NOW,
      ),
    ).toBe(true);
  });
});
