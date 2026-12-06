import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it, mock } from "bun:test";
import { drizzle } from "drizzle-orm/pglite";

import type { RemoteToolCapability } from "./db";
import { REMOTE_CONNECTION_METADATA_COLUMNS } from "./db";

const pg = new PGlite();
const testDb = drizzle(pg);

void mock.module("../database", () => ({ db: testDb }));

beforeAll(async () => {
  await pg.exec(`
    CREATE TABLE remote_connections (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id uuid NOT NULL,
      instance_id text NOT NULL,
      remote_url text NOT NULL,
      token text NOT NULL,
      lead_id text NOT NULL,
      local_url text,
      remote_user_id text,
      transport_mode text NOT NULL DEFAULT 'direct-http',
      remote_transport_mode text NOT NULL DEFAULT 'direct-http',
      thread_mirror_mode text NOT NULL DEFAULT 'both',
      loop_location text NOT NULL DEFAULT 'server',
      is_reverse_entry boolean NOT NULL DEFAULT false,
      is_active boolean NOT NULL DEFAULT true,
      is_inference_provider boolean NOT NULL DEFAULT false,
      force_system_provider boolean NOT NULL DEFAULT false,
      sync_scope jsonb,
      last_synced_at timestamp,
      ws_connected_at timestamp,
      last_transport_used text,
      last_transport_used_at timestamp,
      capabilities jsonb,
      capabilities_version text,
      sent_capabilities_version text,
      sync_cursors jsonb,
      push_cursors jsonb,
      created_at timestamp NOT NULL DEFAULT now(),
      updated_at timestamp NOT NULL DEFAULT now()
    );
  `);
});

afterAll(async () => {
  await pg.close();
});

function makeCapability(toolName: string, instanceId: string): RemoteToolCapability {
  return {
    toolName,
    title: `Title ${toolName}`,
    description: `Description ${toolName}`,
    fields: { type: "object", children: {} },
    executionMode: "via-execute-route",
    isAsync: true,
    instanceId,
    credits: 2,
  };
}

describe("remote_connections narrow projections and SQL capability lookups", () => {
  it("omits capabilities from REMOTE_CONNECTION_METADATA_COLUMNS", () => {
    expect("capabilities" in REMOTE_CONNECTION_METADATA_COLUMNS).toBe(false);
    expect("instanceId" in REMOTE_CONNECTION_METADATA_COLUMNS).toBe(true);
    expect("transportMode" in REMOTE_CONNECTION_METADATA_COLUMNS).toBe(true);
  });

  it("diagnoses missing and inactive targets without looking up another owner", async () => {
    const { RemoteConnectionRepository } = await import("./repository");
    const userId = crypto.randomUUID();
    await pg.query(
      `INSERT INTO remote_connections (
        user_id, instance_id, remote_url, token, lead_id, is_active
      ) VALUES ($1, 'offline-test', 'https://offline.example', '', 'lead-offline', false)`,
      [userId],
    );

    expect(
      await RemoteConnectionRepository.describeUnavailableDispatchTarget(
        userId,
        "offline-test",
      ),
    ).toBe("inactive");
    expect(
      await RemoteConnectionRepository.describeUnavailableDispatchTarget(
        crypto.randomUUID(),
        "offline-test",
      ),
    ).toBe("no-connection");
    await pg.query(
      "UPDATE remote_connections SET is_active = true WHERE user_id = $1",
      [userId],
    );
    expect(
      await RemoteConnectionRepository.describeUnavailableDispatchTarget(
        userId,
        "offline-test",
      ),
    ).toBe("became-active");
  });

  it("loads transport, tool names, filtered capabilities, and single-tool checks without transferring full snapshots", async () => {
    const { RemoteConnectionRepository } = await import("./repository");
    const userId = crypto.randomUUID();
    const encToken = RemoteConnectionRepository.encryptToken("secret-jwt-token");
    const caps: RemoteToolCapability[] = [
      makeCapability("alpha_tool", "hermes"),
      makeCapability("beta_tool", "hermes"),
      makeCapability("gamma_tool", "hermes"),
    ];

    await pg.query(
      `INSERT INTO remote_connections (
         user_id, instance_id, remote_url, token, lead_id,
         transport_mode, remote_transport_mode, is_active, is_reverse_entry, capabilities,
         capabilities_version, last_synced_at
       ) VALUES
         ($1, 'hermes', 'https://hermes.example', $2, 'lead-h', 'reverse-ws', 'direct-http', true, false, $3::jsonb, 'f001fee', '2026-12-04T00:00:00Z'),
         ($1, 'empty-peer', 'https://empty.example', $2, 'lead-e', 'direct-http', 'direct-http', true, false, '[]'::jsonb, NULL, NULL),
         ($1, 'null-peer', 'https://null.example', $2, 'lead-n', 'direct-http', 'direct-http', true, true, NULL, NULL, NULL)`,
      [userId, encToken, JSON.stringify(caps)],
    );

    const transport =
      await RemoteConnectionRepository.getConnectionTransportForInstance(
        userId,
        "hermes",
      );
    expect(transport).toEqual({
      transportMode: "reverse-ws",
      remoteTransportMode: "direct-http",
      remoteUrl: "https://hermes.example",
      localUrl: null,
      token: "secret-jwt-token",
      leadId: "lead-h",
      isReverseEntry: false,
    });
    expect(transport !== null && "capabilities" in transport).toBe(false);

    expect(
      await RemoteConnectionRepository.checkRemoteToolCapability(
        userId,
        "hermes",
        "beta_tool",
      ),
    ).toEqual({
      known: true,
      knownCount: 3,
      capabilitySnapshot: "present",
      capabilitiesVersion: "f001fee",
      lastSyncedAt: new Date("2026-12-04T00:00:00Z"),
    });

    expect(
      await RemoteConnectionRepository.checkRemoteToolCapability(
        userId,
        "hermes",
        "unknown_tool",
      ),
    ).toEqual({
      known: false,
      knownCount: 3,
      capabilitySnapshot: "tool-not-listed",
      capabilitiesVersion: "f001fee",
      lastSyncedAt: new Date("2026-12-04T00:00:00Z"),
    });

    expect(
      await RemoteConnectionRepository.checkRemoteToolCapability(
        userId,
        "empty-peer",
        "alpha_tool",
      ),
    ).toEqual({
      known: false,
      knownCount: 0,
      capabilitySnapshot: "empty",
      capabilitiesVersion: null,
      lastSyncedAt: null,
    });

    expect(
      await RemoteConnectionRepository.checkRemoteToolCapability(
        userId,
        "null-peer",
        "alpha_tool",
      ),
    ).toEqual({
      known: false,
      knownCount: 0,
      capabilitySnapshot: "missing",
      capabilitiesVersion: null,
      lastSyncedAt: null,
    });

    expect(
      await RemoteConnectionRepository.checkRemoteToolCapability(
        userId,
        "nonexistent",
        "alpha_tool",
      ),
    ).toBeNull();

    expect(
      await RemoteConnectionRepository.getCapabilityToolNames(userId, "hermes"),
    ).toEqual(["alpha_tool", "beta_tool", "gamma_tool"]);
    expect(
      await RemoteConnectionRepository.getCapabilityToolNames(
        userId,
        "empty-peer",
      ),
    ).toEqual([]);
    expect(
      await RemoteConnectionRepository.getCapabilityToolNames(
        userId,
        "null-peer",
      ),
    ).toBeNull();

    const filtered = await RemoteConnectionRepository.getCapabilitiesForTools(
      userId,
      "hermes",
      ["gamma_tool", "missing_tool"],
    );
    expect(filtered?.map((c) => c.toolName)).toEqual(["gamma_tool"]);
    expect(
      await RemoteConnectionRepository.getCapabilitiesForTools(
        userId,
        "null-peer",
        ["alpha_tool"],
      ),
    ).toBeNull();
    expect(
      await RemoteConnectionRepository.getCapabilitiesForTools(
        userId,
        "hermes",
        [],
      ),
    ).toEqual([]);

    const active = await RemoteConnectionRepository.getAllActiveConnections(
      userId,
    );
    expect(active.map((c) => c.instanceId).toSorted()).toEqual([
      "empty-peer",
      "hermes",
      "null-peer",
    ]);
    expect(active.every((c) => c.token === "secret-jwt-token")).toBe(true);

    const forSync =
      await RemoteConnectionRepository.getAllActiveConnectionsForSync();
    expect(forSync.map((c) => c.instanceId).toSorted()).toEqual([
      "empty-peer",
      "hermes",
    ]);
  });
});
