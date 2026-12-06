/**
 * Remote Connection Repository
 *
 * DB operations for the two-table schema:
 * - `instance_identities` - self-identity (who am I?)
 * - `remote_connections`  - outbound connections (who do I talk to?)
 */

import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from "node:crypto";

import { and, asc, eq, sql } from "drizzle-orm";

import { coreEnv } from "../core/env";
import { coreClientEnv as envClient } from "../core/env-client";
import { type ResponseType, success } from "../core/route/response.schema";
import { db } from "../database";
import { identityEnv } from "../identity/env";
import type { EndpointLogger } from "../logger/types";
import type {
  ConnectionHealth,
  RemoteToolCapability,
  SyncCursor,
  SyncScope,
  TransportMode,
} from "./db";
import { instanceIdentities, remoteConnections, SyncScopeSchema } from "./db";
import { getSyncHealthIssue } from "./health-types";
import {
  deriveDefaultSelfInstanceId,
  deriveInstanceRole,
} from "./instance-identity";

interface ConnectToRemoteResult {
  remoteUrl: string;
  isConnected: boolean;
}

export class RemoteConnectionRepository {
  // ─── Token Encryption ─────────────────────────────────────────────────────────

  private static readonly ALGORITHM = "aes-256-gcm";
  private static readonly ENC_PREFIX = "enc:";

  private static getEncryptionKey(): Buffer {
    return createHash("sha256")
      .update("remote-token-aes:")
      .update(identityEnv.JWT_SECRET_KEY)
      .digest();
  }

  static encryptToken(token: string): string {
    const key = RemoteConnectionRepository.getEncryptionKey();
    const iv = randomBytes(12);
    const cipher = createCipheriv(
      RemoteConnectionRepository.ALGORITHM,
      key,
      iv,
    );
    const ciphertext = Buffer.concat([
      cipher.update(token, "utf8"),
      cipher.final(),
    ]);
    const tag = cipher.getAuthTag();
    return `${RemoteConnectionRepository.ENC_PREFIX}${iv.toString("hex")}:${tag.toString("hex")}:${ciphertext.toString("hex")}`;
  }

  static decryptToken(stored: string): string {
    if (!stored.startsWith(RemoteConnectionRepository.ENC_PREFIX)) {
      return stored; // stored before encryption was introduced
    }
    const key = RemoteConnectionRepository.getEncryptionKey();
    const parts = stored
      .slice(RemoteConnectionRepository.ENC_PREFIX.length)
      .split(":");
    if (parts.length !== 3) {
      return stored; // malformed
    }
    const ivHex = parts[0];
    const tagHex = parts[1];
    const ctHex = parts[2];
    const iv = Buffer.from(ivHex, "hex");
    const tag = Buffer.from(tagHex, "hex");
    const ciphertext = Buffer.from(ctHex, "hex");
    const decipher = createDecipheriv(
      RemoteConnectionRepository.ALGORITHM,
      key,
      iv,
    );
    decipher.setAuthTag(tag);
    return (
      decipher.update(ciphertext).toString("utf8") + decipher.final("utf8")
    );
  }

  // ─── Connection Health ────────────────────────────────────────────────────────

  static requiresReauth(conn: {
    isActive: boolean;
    isReverseEntry: boolean;
    token: string;
  }): boolean {
    // Disconnect deletes the row. An inactive outbound row with credentials
    // was kept because its peer rejected the saved session.
    return !conn.isActive && !conn.isReverseEntry && conn.token.length > 0;
  }

  static async markSessionRejected(connection: {
    id: string;
    token: string;
    leadId: string;
    remoteUrl: string;
  }): Promise<boolean> {
    const [row] = await db
      .select({ token: remoteConnections.token })
      .from(remoteConnections)
      .where(
        and(
          eq(remoteConnections.id, connection.id),
          eq(remoteConnections.isActive, true),
          eq(remoteConnections.leadId, connection.leadId),
          eq(remoteConnections.remoteUrl, connection.remoteUrl),
        ),
      )
      .limit(1);
    if (
      !row ||
      RemoteConnectionRepository.decryptToken(row.token) !== connection.token
    ) {
      return false;
    }

    // Compare the stored ciphertext so a concurrent reconnect cannot have
    // its fresh credentials marked inactive by an older response.
    const [updated] = await db
      .update(remoteConnections)
      .set({ isActive: false, wsConnectedAt: null, updatedAt: new Date() })
      .where(
        and(
          eq(remoteConnections.id, connection.id),
          eq(remoteConnections.isActive, true),
          eq(remoteConnections.token, row.token),
          eq(remoteConnections.leadId, connection.leadId),
          eq(remoteConnections.remoteUrl, connection.remoteUrl),
        ),
      )
      .returning({ id: remoteConnections.id });

    return updated !== undefined;
  }

  static getConnectionHealth(conn: {
    isActive: boolean;
    lastSyncedAt: Date | null;
  }): ConnectionHealth {
    if (!conn.isActive) {
      return "disconnected";
    }
    return getSyncHealthIssue(conn.lastSyncedAt?.getTime() ?? null)
      ? "warning"
      : "healthy";
  }

  // ─── Instance Identities ──────────────────────────────────────────────────────

  /**
   * Derive a default instanceId for this host from its runtime context.
   * - Preview mode (IS_PREVIEW_MODE=true, vibe --hermes / vibe start) -> "hermes"
   * - Production (non-localhost URL) -> explicit VIBE_INSTANCE_ID or "thea"
   * - Local dev (vibe dev, localhost) -> explicit VIBE_INSTANCE_ID (e.g. "atlas")
   *   if configured, otherwise a unique per-install `atlas-<hex>` persisted on
   *   first start so multiple local copies never collide on a shared account.
   *
   * Used by register (cloud-side) and connect (local-side) to set self-identity,
   * and by getLocalInstanceId as a fallback when no DB record exists.
   */
  static deriveDefaultSelfInstanceId(): string {
    return deriveDefaultSelfInstanceId(
      envClient.NEXT_PUBLIC_APP_URL,
      coreEnv.IS_PREVIEW_MODE,
      { explicitInstanceId: coreEnv.VIBE_INSTANCE_ID },
    );
  }

  /**
   * Upsert a self-identity record for this instance.
   */
  static async upsertInstanceIdentity(params: {
    userId: string;
    instanceId: string;
  }): Promise<void> {
    const { userId, instanceId } = params;
    await db
      .insert(instanceIdentities)
      .values({ userId, instanceId, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: [instanceIdentities.userId],
        set: { instanceId, updatedAt: new Date() },
      });
  }

  /**
   * Get the instance identity for a specific user.
   * Looks up the user's default identity from instance_identities.
   * Falls back to deriveDefaultSelfInstanceId() if no DB record exists.
   *
   * For system-level code without a user (pulse, task-sync), use
   * deriveDefaultSelfInstanceId() directly instead.
   */
  /**
   * ATTEST which transport leg actually carried an outbound dispatch on this
   * connection. Called by the transport PRIMITIVES only (callToolDirect,
   * pushRemoteEvent) — never from configuration code.
   */
  static async recordTransportUse(
    userId: string,
    instanceId: string,
    transport: "direct-http" | "reverse-ws",
  ): Promise<void> {
    await db
      .update(remoteConnections)
      .set({ lastTransportUsed: transport, lastTransportUsedAt: new Date() })
      .where(
        and(
          eq(remoteConnections.userId, userId),
          eq(remoteConnections.instanceId, instanceId),
        ),
      )
      .catch(() => undefined);
  }

  static async getLocalInstanceId(userId: string): Promise<string> {
    const [row] = await db
      .select({ instanceId: instanceIdentities.instanceId })
      .from(instanceIdentities)
      .where(eq(instanceIdentities.userId, userId))
      .limit(1);

    if (row?.instanceId) {
      return row.instanceId;
    }

    // Legacy migration path: an existing local install that already created an
    // outbound remote connection before `instance_identities` was backfilled
    // registered with the remote as "atlas". Preserve "atlas" and persist it
    // into `instance_identities` so existing connections keep working.
    const role = deriveInstanceRole(
      envClient.NEXT_PUBLIC_APP_URL,
      coreEnv.IS_PREVIEW_MODE,
    );
    if (role === "atlas" && !coreEnv.VIBE_INSTANCE_ID) {
      const [existingOutbound] = await db
        .select({ id: remoteConnections.id })
        .from(remoteConnections)
        .where(
          and(
            eq(remoteConnections.userId, userId),
            eq(remoteConnections.isReverseEntry, false),
          ),
        )
        .limit(1);
      if (existingOutbound) {
        await db
          .insert(instanceIdentities)
          .values({ userId, instanceId: "atlas", updatedAt: new Date() })
          .onConflictDoNothing({ target: [instanceIdentities.userId] });
        return "atlas";
      }
    }

    return RemoteConnectionRepository.deriveDefaultSelfInstanceId();
  }

  /**
   * Resolve the instance ID for system-level callers without a specific user
   * (e.g. cron pulse). Prefers the admin user's persisted identity (or any
   * existing local identity row on an upgraded "atlas" install) before falling
   * back to the derived per-install default.
   */
  static async resolveSystemInstanceId(adminUserId?: string): Promise<string> {
    if (adminUserId) {
      return RemoteConnectionRepository.getLocalInstanceId(adminUserId);
    }
    const role = deriveInstanceRole(
      envClient.NEXT_PUBLIC_APP_URL,
      coreEnv.IS_PREVIEW_MODE,
    );
    if (role === "atlas" && !coreEnv.VIBE_INSTANCE_ID) {
      const [existing] = await db
        .select({ instanceId: instanceIdentities.instanceId })
        .from(instanceIdentities)
        .orderBy(asc(instanceIdentities.createdAt))
        .limit(1);
      if (existing?.instanceId) {
        return existing.instanceId;
      }
    }
    return RemoteConnectionRepository.deriveDefaultSelfInstanceId();
  }

  // ─── Remote Connections ───────────────────────────────────────────────────────

  /**
   * Store or update a remote connection (upsert on userId + instanceId).
   * Also ensures a self-identity record exists.
   */
  static async upsertRemoteConnection(params: {
    userId: string;
    remoteUrl: string;
    token: string;
    leadId: string;
    instanceId?: string;
    remoteUserId?: string;
    isReverseEntry?: boolean;
    transportMode?: TransportMode;
    isInferenceProvider?: boolean;
    /**
     * Only pass this when the caller actually holds a user-decided scope
     * (e.g. the connect endpoint's request body). System-driven upserts
     * (CLI login, headless-client start) omit it: on a reconnect the
     * existing row's scope is carried forward untouched below, and only a
     * genuinely first-ever row falls back to the schema's own baseline -
     * never a value fabricated at the call site.
     */
    syncScope?: SyncScope;
    logger: EndpointLogger;
  }): Promise<ResponseType<ConnectToRemoteResult>> {
    const {
      userId,
      remoteUrl,
      token,
      leadId,
      instanceId: rawInstanceId,
      remoteUserId,
      isReverseEntry = false,
      transportMode,
      isInferenceProvider,
      syncScope,
      logger,
    } = params;

    // Derive instanceId from remote URL hostname if not explicitly provided
    let instanceId = rawInstanceId;
    if (!instanceId) {
      try {
        const parsed = new URL(remoteUrl);
        const hostname = parsed.hostname;
        if (hostname === "localhost" || hostname === "127.0.0.1") {
          instanceId = `local-${parsed.port || "3000"}`;
        } else {
          instanceId = hostname.split(".")[0] ?? "remote";
        }
      } catch {
        instanceId = "remote";
      }
    }

    const encryptedToken = RemoteConnectionRepository.encryptToken(token);

    const [existing] = await db
      .select({ syncScope: remoteConnections.syncScope })
      .from(remoteConnections)
      .where(
        and(
          eq(remoteConnections.userId, userId),
          eq(remoteConnections.instanceId, instanceId),
        ),
      )
      .limit(1);
    const resolvedSyncScope =
      syncScope ?? existing?.syncScope ?? SyncScopeSchema.parse({});

    await db
      .insert(remoteConnections)
      .values({
        userId,
        remoteUrl,
        token: encryptedToken,
        leadId,
        instanceId,
        remoteUserId: remoteUserId ?? null,
        isActive: true,
        isReverseEntry,
        syncScope: resolvedSyncScope,
        ...(transportMode ? { transportMode } : {}),
        ...(isInferenceProvider !== undefined ? { isInferenceProvider } : {}),
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: [remoteConnections.userId, remoteConnections.instanceId],
        set: {
          remoteUrl,
          token: encryptedToken,
          leadId,
          // Only overwrite the stored peer userId when we actually learned one,
          // so a reconnect that omits it doesn't null out a known value.
          ...(remoteUserId ? { remoteUserId } : {}),
          isActive: true,
          isReverseEntry,
          syncScope: resolvedSyncScope,
          ...(transportMode ? { transportMode } : {}),
          ...(isInferenceProvider !== undefined ? { isInferenceProvider } : {}),
          updatedAt: new Date(),
        },
      });

    logger.debug("Stored remote connection", { userId, remoteUrl, instanceId });
    // Domains prepare their per-peer state (e.g. the threads mirror scaffold)
    // the moment the link exists — mirrors land under stable roots, no wire
    // ever ships folder chains.
    const { notifyConnectionEstablished } = await import("./sync/provider");
    await notifyConnectionEstablished(userId, instanceId, logger);
    return success({ remoteUrl, isConnected: true });
  }

  /**
   * Mark a connection as synced right now, optionally storing an updated
   * capability snapshot in the same write.
   *
   * Called unconditionally at the start of every sync exchange (sync/repository)
   * so lastSyncedAt is a reliable "a sync completed" signal that tests and the
   * connection-health indicator can poll. Capabilities are only included when
   * the sender's capabilitiesVersion changed (once per change, never per exchange).
   */
  static async touchLastSynced(
    userId: string,
    instanceId: string,
    capabilityOpts?: {
      capabilities: RemoteToolCapability[];
      capabilitiesVersion?: string;
    },
  ): Promise<void> {
    await db
      .update(remoteConnections)
      .set({
        lastSyncedAt: new Date(),
        updatedAt: new Date(),
        ...(capabilityOpts
          ? {
              capabilities: capabilityOpts.capabilities,
              ...(capabilityOpts.capabilitiesVersion
                ? { capabilitiesVersion: capabilityOpts.capabilitiesVersion }
                : {}),
            }
          : {}),
      })
      .where(
        and(
          eq(remoteConnections.userId, userId),
          eq(remoteConnections.instanceId, instanceId),
        ),
      );
  }

  /**
   * Forget which outbound sockets are live. Called by the process that owns the
   * connectors at boot, before it reopens them - a crashed predecessor never
   * got to clear its own marker.
   */
  static async clearOutboundSocketLiveness(): Promise<void> {
    await db
      .update(remoteConnections)
      .set({ wsConnectedAt: null })
      .where(eq(remoteConnections.isReverseEntry, false));
  }

  /**
   * Get all active connections across all users - for system-level task sync.
   */
  static async getAllActiveConnectionsForSync(): Promise<
    Array<{
      id: string;
      userId: string;
      remoteUrl: string;
      token: string;
      leadId: string;
      instanceId: string;
      syncCursors: Record<string, SyncCursor> | null;
      capabilitiesVersion: string | null;
      sentCapabilitiesVersion: string | null;
      remoteUserId: string | null;
      localUrl: string | null;
      transportMode: "reverse-ws" | "direct-http";
      remoteTransportMode: "reverse-ws" | "direct-http" | null;
      syncScope: SyncScope | null;
      isReverseEntry: boolean;
    }>
  > {
    const rows = await db
      .select({
        id: remoteConnections.id,
        userId: remoteConnections.userId,
        remoteUrl: remoteConnections.remoteUrl,
        token: remoteConnections.token,
        leadId: remoteConnections.leadId,
        instanceId: remoteConnections.instanceId,
        syncCursors: remoteConnections.syncCursors,
        capabilitiesVersion: remoteConnections.capabilitiesVersion,
        sentCapabilitiesVersion: remoteConnections.sentCapabilitiesVersion,
        remoteUserId: remoteConnections.remoteUserId,
        localUrl: remoteConnections.localUrl,
        transportMode: remoteConnections.transportMode,
        remoteTransportMode: remoteConnections.remoteTransportMode,
        syncScope: remoteConnections.syncScope,
        isReverseEntry: remoteConnections.isReverseEntry,
      })
      .from(remoteConnections)
      .where(
        and(
          eq(remoteConnections.isActive, true),
          eq(remoteConnections.isReverseEntry, false),
        ),
      );

    return rows
      .filter((r): r is typeof r & { token: string } => !!r.token)
      .map((r) => ({
        id: r.id,
        userId: r.userId,
        remoteUrl: r.remoteUrl,
        token: RemoteConnectionRepository.decryptToken(r.token),
        leadId: r.leadId,
        instanceId: r.instanceId,
        syncCursors: r.syncCursors ?? null,
        capabilitiesVersion: r.capabilitiesVersion ?? null,
        sentCapabilitiesVersion: r.sentCapabilitiesVersion ?? null,
        remoteUserId: r.remoteUserId ?? null,
        localUrl: r.localUrl ?? null,
        transportMode: r.transportMode,
        remoteTransportMode: r.remoteTransportMode ?? null,
        syncScope: r.syncScope ?? null,
        isReverseEntry: r.isReverseEntry,
      }));
  }

  /**
   * Get all active connections for a user - for task sync and system prompt.
   */
  static async getAllActiveConnections(userId: string): Promise<
    Array<{
      remoteUrl: string;
      token: string;
      leadId: string;
      instanceId: string;
      syncScope: SyncScope | null;
    }>
  > {
    const rows = await db
      .select({
        remoteUrl: remoteConnections.remoteUrl,
        token: remoteConnections.token,
        leadId: remoteConnections.leadId,
        instanceId: remoteConnections.instanceId,
        syncScope: remoteConnections.syncScope,
      })
      .from(remoteConnections)
      .where(
        and(
          eq(remoteConnections.userId, userId),
          eq(remoteConnections.isActive, true),
        ),
      );

    return rows
      .filter((r): r is typeof r & { token: string } => !!r.token)
      .map((r) => ({
        remoteUrl: r.remoteUrl,
        token: RemoteConnectionRepository.decryptToken(r.token),
        leadId: r.leadId,
        instanceId: r.instanceId,
        syncScope: r.syncScope ?? null,
      }));
  }

  /**
   * Get capabilities snapshot for a connection by instanceId.
   */
  static async getCapabilities(
    userId: string,
    instanceId: string,
  ): Promise<RemoteToolCapability[] | null> {
    const conn = await RemoteConnectionRepository.getConnectionForInstance(
      userId,
      instanceId,
    );
    return conn?.capabilities ?? null;
  }

  /**
   * Fetch only the requested tool capability entries from a connection's
   * JSONB snapshot inside PostgreSQL so callers avoid transferring and
   * decoding the full multi-megabyte manifest on the event loop.
   */
  static async getCapabilitiesForTools(
    userId: string,
    instanceId: string,
    toolNames: readonly string[],
  ): Promise<RemoteToolCapability[] | null> {
    if (toolNames.length === 0) {
      return [];
    }
    const [row] = await db
      .select({
        hasSnapshot: sql<boolean>`/* remote-capabilities-filter */ ${remoteConnections.capabilities} IS NOT NULL`,
        matched: sql<RemoteToolCapability[]>`COALESCE(
          (
            SELECT jsonb_agg(elem)
            FROM jsonb_array_elements(COALESCE(${remoteConnections.capabilities}, '[]'::jsonb)) AS elem
            WHERE elem->>'toolName' IN (${sql.join(
              toolNames.map((name) => sql`${name}`),
              sql`, `,
            )})
          ),
          '[]'::jsonb
        )`,
      })
      .from(remoteConnections)
      .where(
        and(
          eq(remoteConnections.userId, userId),
          eq(remoteConnections.isActive, true),
          eq(remoteConnections.instanceId, instanceId),
        ),
      )
      .limit(1);

    if (!row || !row.hasSnapshot) {
      return null;
    }
    return row.matched;
  }

  /**
   * Extract only `toolName` strings from a peer's capability snapshot inside
   * PostgreSQL (~15 KB instead of ~10+ MB for full schemas).
   */
  static async getCapabilityToolNames(
    userId: string,
    instanceId: string,
  ): Promise<string[] | null> {
    const [row] = await db
      .select({
        toolNames: sql<string[] | null>`/* remote-capabilities-names */ CASE
          WHEN ${remoteConnections.capabilities} IS NULL THEN NULL
          ELSE COALESCE(
            (
              SELECT array_agg(elem->>'toolName')
              FROM jsonb_array_elements(${remoteConnections.capabilities}) AS elem
              WHERE elem->>'toolName' IS NOT NULL
            ),
            ARRAY[]::text[]
          )
        END`,
      })
      .from(remoteConnections)
      .where(
        and(
          eq(remoteConnections.userId, userId),
          eq(remoteConnections.instanceId, instanceId),
        ),
      )
      .limit(1);

    return row?.toolNames ?? null;
  }

  /**
   * Check whether a single toolName exists in an active connection's
   * capability snapshot inside PostgreSQL without transferring the manifest.
   */
  static async checkRemoteToolCapability(
    userId: string,
    instanceId: string,
    toolName: string,
  ): Promise<{
    known: boolean;
    knownCount: number;
    capabilitySnapshot: "missing" | "empty" | "tool-not-listed" | "present";
    capabilitiesVersion: string | null;
    lastSyncedAt: Date | null;
  } | null> {
    const [row] = await db
      .select({
        capabilitiesVersion: remoteConnections.capabilitiesVersion,
        lastSyncedAt: remoteConnections.lastSyncedAt,
        hasSnapshot: sql<boolean>`/* remote-capability-check */ ${remoteConnections.capabilities} IS NOT NULL`,
        knownCount: sql<number>`COALESCE(jsonb_array_length(${remoteConnections.capabilities}), 0)::int`,
        known: sql<boolean>`EXISTS (
          SELECT 1
          FROM jsonb_array_elements(COALESCE(${remoteConnections.capabilities}, '[]'::jsonb)) AS elem
          WHERE elem->>'toolName' = ${toolName}
        )`,
      })
      .from(remoteConnections)
      .where(
        and(
          eq(remoteConnections.userId, userId),
          eq(remoteConnections.isActive, true),
          eq(remoteConnections.instanceId, instanceId),
        ),
      )
      .limit(1);

    if (!row) {
      return null;
    }
    return {
      known: row.known,
      knownCount: row.knownCount,
      capabilitySnapshot: !row.hasSnapshot
        ? "missing"
        : row.knownCount === 0
          ? "empty"
          : row.known
            ? "present"
            : "tool-not-listed",
      capabilitiesVersion: row.capabilitiesVersion,
      lastSyncedAt: row.lastSyncedAt,
    };
  }

  /** Distinguish a missing target from a saved connection that cannot dispatch. */
  static async describeUnavailableDispatchTarget(
    userId: string,
    instanceId: string,
  ): Promise<"no-connection" | "inactive" | "became-active" | "lookup-failed"> {
    try {
      const [row] = await db
        .select({ isActive: remoteConnections.isActive })
        .from(remoteConnections)
        .where(
          and(
            eq(remoteConnections.userId, userId),
            eq(remoteConnections.instanceId, instanceId),
          ),
        )
        .limit(1);
      return row
        ? row.isActive
          ? "became-active"
          : "inactive"
        : "no-connection";
    } catch {
      return "lookup-failed";
    }
  }

  /**
   * Get transport/credential fields for an active connection without loading
   * the multi-megabyte `capabilities` JSONB snapshot.
   */
  static async getConnectionTransportForInstance(
    userId: string,
    instanceId: string,
  ): Promise<{
    transportMode: "reverse-ws" | "direct-http";
    remoteTransportMode: "reverse-ws" | "direct-http" | null;
    remoteUrl: string;
    localUrl: string | null;
    token: string | null;
    leadId: string;
    isReverseEntry: boolean;
  } | null> {
    const [row] = await db
      .select({
        transportMode: remoteConnections.transportMode,
        remoteTransportMode: remoteConnections.remoteTransportMode,
        remoteUrl: remoteConnections.remoteUrl,
        localUrl: remoteConnections.localUrl,
        token: remoteConnections.token,
        leadId: remoteConnections.leadId,
        isReverseEntry: remoteConnections.isReverseEntry,
      })
      .from(remoteConnections)
      .where(
        and(
          eq(remoteConnections.userId, userId),
          eq(remoteConnections.isActive, true),
          eq(remoteConnections.instanceId, instanceId),
        ),
      );

    if (!row) {
      return null;
    }
    return {
      transportMode: row.transportMode,
      remoteTransportMode: row.remoteTransportMode ?? null,
      remoteUrl: row.remoteUrl,
      localUrl: row.localUrl,
      leadId: row.leadId,
      isReverseEntry: row.isReverseEntry,
      token: row.token
        ? RemoteConnectionRepository.decryptToken(row.token)
        : null,
    };
  }

  /**
   * Get connection row by instanceId label.
   */
  static async getConnectionForInstance(
    userId: string,
    instanceId: string,
  ): Promise<{
    capabilities: RemoteToolCapability[] | null;
    transportMode: "reverse-ws" | "direct-http";
    /**
     * How the PEER reaches THIS side (mirror of the peer's own transportMode).
     * Load-bearing for the dispatch's result back-leg: when the peer reaches us
     * via reverse-ws it publishes on its hub (our connector receives); when
     * direct-http it POSTs to our bridge. Carried alongside transportMode so the
     * dispatch never has to re-query it.
     */
    remoteTransportMode: "reverse-ws" | "direct-http" | null;
    remoteUrl: string;
    /** Local instance URL - set on cloud-side records to push tasks/memories directly. */
    localUrl: string | null;
    token: string | null;
    leadId: string;
    /**
     * True when this row is a reverse entry — the peer initiated the connection
     * to US and we hold THEIR url+token. We can always reach them via direct-http
     * to their bridge (e.g. to return a tool result), regardless of transportMode.
     */
    isReverseEntry: boolean;
  } | null> {
    const [row] = await db
      .select({
        capabilities: remoteConnections.capabilities,
        transportMode: remoteConnections.transportMode,
        remoteTransportMode: remoteConnections.remoteTransportMode,
        remoteUrl: remoteConnections.remoteUrl,
        localUrl: remoteConnections.localUrl,
        token: remoteConnections.token,
        leadId: remoteConnections.leadId,
        isReverseEntry: remoteConnections.isReverseEntry,
      })
      .from(remoteConnections)
      .where(
        and(
          eq(remoteConnections.userId, userId),
          eq(remoteConnections.isActive, true),
          eq(remoteConnections.instanceId, instanceId),
        ),
      );

    if (!row) {
      return null;
    }
    return {
      capabilities: row.capabilities,
      transportMode: row.transportMode,
      remoteTransportMode: row.remoteTransportMode ?? null,
      remoteUrl: row.remoteUrl,
      localUrl: row.localUrl,
      leadId: row.leadId,
      isReverseEntry: row.isReverseEntry,
      token: row.token
        ? RemoteConnectionRepository.decryptToken(row.token)
        : null,
    };
  }

  /**
   * Get connection info for a remote instance without requiring a specific userId.
   * Used by CLI_AUTH_BYPASS / public contexts where userId is unavailable.
   */
  static async getConnectionAnyUser(instanceId: string): Promise<{
    capabilities: RemoteToolCapability[] | null;
    remoteUrl: string;
    token: string | null;
    leadId: string;
  } | null> {
    const [row] = await db
      .select({
        capabilities: remoteConnections.capabilities,
        remoteUrl: remoteConnections.remoteUrl,
        token: remoteConnections.token,
        leadId: remoteConnections.leadId,
      })
      .from(remoteConnections)
      .where(
        and(
          eq(remoteConnections.isActive, true),
          eq(remoteConnections.instanceId, instanceId),
        ),
      )
      .limit(1);

    if (!row) {
      return null;
    }
    return {
      capabilities: row.capabilities,
      remoteUrl: row.remoteUrl,
      leadId: row.leadId,
      token: row.token
        ? RemoteConnectionRepository.decryptToken(row.token)
        : null,
    };
  }
}
