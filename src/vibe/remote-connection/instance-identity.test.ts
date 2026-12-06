import { afterEach, describe, expect, it } from "bun:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { and, eq } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import { db } from "next-vibe/database";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";

import { createE2ECreditUser } from "../agent/ai-stream/testing/e2e-credit-user";
import { scopedTranslation as registerTranslation } from "./connect-reverse/i18n";
import { RemoteConnectionRegisterRepository } from "./connect-reverse/repository";
import { ReverseConnectionUpdateRepository } from "./connect-reverse/update/repository";
import { instanceIdentities, remoteConnections, SyncScopeSchema } from "./db";
import {
  clearLocalInstallInstanceIdCache,
  deriveDefaultSelfInstanceId,
  deriveInstanceRole,
  INSTANCE_ID_PATTERN,
} from "./instance-identity";
import { RemoteConnectionRepository } from "./repository";

const cleanups: Array<() => Promise<void> | void> = [];

afterEach(async () => {
  clearLocalInstallInstanceIdCache();
  for (const cleanup of cleanups.splice(0).reverse()) {
    await cleanup();
  }
});

function makeTempStorageDir(): string {
  const dir = mkdtempSync(join(tmpdir(), "vibe-instance-id-test-"));
  cleanups.push(() => {
    rmSync(dir, { recursive: true, force: true });
  });
  return dir;
}

describe("per-install default instance identity", () => {
  it("generates a stable unique atlas-<hex> id per install directory and persists it", () => {
    const storageDir = makeTempStorageDir();

    const firstA = deriveDefaultSelfInstanceId("http://localhost:3000", false, {
      cwd: "/tmp/install-a",
      storageDir,
    });
    expect(firstA).toMatch(/^atlas-[0-9a-f]{8}$/);
    expect(INSTANCE_ID_PATTERN.test(firstA)).toBe(true);

    // Clearing the in-memory cache simulates a process restart: must read back the same id.
    clearLocalInstallInstanceIdCache();
    const restartedA = deriveDefaultSelfInstanceId(
      "http://localhost:3000",
      false,
      {
        cwd: "/tmp/install-a",
        storageDir,
      },
    );
    expect(restartedA).toBe(firstA);

    // A second local copy gets a distinct id so it will not collide on prod.
    const firstB = deriveDefaultSelfInstanceId("http://localhost:3000", false, {
      cwd: "/tmp/install-b",
      storageDir,
    });
    expect(firstB).toMatch(/^atlas-[0-9a-f]{8}$/);
    expect(firstB).not.toBe(firstA);
  });

  it("keeps 'atlas' only when explicitly configured and keeps hermes/thea distinct", () => {
    const storageDir = makeTempStorageDir();

    expect(
      deriveDefaultSelfInstanceId("http://localhost:3000", false, {
        explicitInstanceId: "atlas",
        cwd: "/tmp/primary-dev",
        storageDir,
      }),
    ).toBe("atlas");

    // Preview/Hermes sharing the same .env must never collide with explicit "atlas".
    expect(
      deriveDefaultSelfInstanceId("http://localhost:3002", true, {
        explicitInstanceId: "atlas",
        cwd: "/tmp/primary-dev",
        storageDir,
      }),
    ).toBe("hermes");

    // Cloud production defaults to "thea" and honors explicit override when provided.
    expect(
      deriveDefaultSelfInstanceId("https://unbottled.ai", false, {
        cwd: "/tmp/cloud",
        storageDir,
      }),
    ).toBe("thea");
    expect(
      deriveDefaultSelfInstanceId("https://unbottled.ai", false, {
        explicitInstanceId: "thea-eu",
        cwd: "/tmp/cloud",
        storageDir,
      }),
    ).toBe("thea-eu");

    // Canonical role helper stays stable for fixture filenames.
    expect(deriveInstanceRole("http://localhost:3000", false)).toBe("atlas");
    expect(deriveInstanceRole("http://localhost:3002", true)).toBe("hermes");
    expect(deriveInstanceRole("https://unbottled.ai", false)).toBe("thea");
  });
});

describe("existing 'atlas' migration and remote_connections collision handling", () => {
  const defaultScope = SyncScopeSchema.parse({});

  it("preserves an existing 'atlas' identity row and migrates a legacy outbound connection", async () => {
    const existingUser = await createE2ECreditUser("inst-existing-atlas", 0);
    cleanups.push(existingUser.remove);

    await RemoteConnectionRepository.upsertInstanceIdentity({
      userId: existingUser.user.id,
      instanceId: "atlas",
    });

    expect(
      await RemoteConnectionRepository.getLocalInstanceId(existingUser.user.id),
    ).toBe("atlas");
    expect(
      await RemoteConnectionRepository.resolveSystemInstanceId(
        existingUser.user.id,
      ),
    ).toBe("atlas");

    // Legacy install with an outbound connection but no instance_identities row yet:
    // must keep "atlas" and backfill instance_identities.
    const legacyUser = await createE2ECreditUser("inst-legacy-outbound", 0);
    cleanups.push(legacyUser.remove);

    await db.insert(remoteConnections).values({
      userId: legacyUser.user.id,
      instanceId: "thea",
      remoteUrl: "https://unbottled.ai",
      token: RemoteConnectionRepository.encryptToken("legacy-token"),
      leadId: "legacy-lead",
      isActive: true,
      isReverseEntry: false,
      syncScope: defaultScope,
    });

    const migratedId = await RemoteConnectionRepository.getLocalInstanceId(
      legacyUser.user.id,
    );
    expect(migratedId).toBe("atlas");

    const [persisted] = await db
      .select({ instanceId: instanceIdentities.instanceId })
      .from(instanceIdentities)
      .where(eq(instanceIdentities.userId, legacyUser.user.id))
      .limit(1);
    expect(persisted?.instanceId).toBe("atlas");

    // Brand new user with no prior identity or outbound connection gets unique atlas-<hex>.
    const freshUser = await createE2ECreditUser("inst-fresh-copy", 0);
    cleanups.push(freshUser.remove);

    const freshId = await RemoteConnectionRepository.getLocalInstanceId(
      freshUser.user.id,
    );
    expect(freshId).toMatch(/^atlas-[0-9a-f]{8}$/);
  });

  it("allows two local copies with unique ids and rejects a second install colliding on an active id", async () => {
    const owner = await createE2ECreditUser("inst-prod-owner", 0);
    cleanups.push(owner.remove);
    const adminUser = {
      ...owner.user,
      roles: [UserPermissionRole.ADMIN],
    };
    const logger = createEndpointLogger(false, defaultLocale);
    const { t } = registerTranslation.scopedT(defaultLocale);

    // Give the serving side its own self-identity ("thea") so incoming atlas-* ids don't self-collide.
    await RemoteConnectionRepository.upsertInstanceIdentity({
      userId: adminUser.id,
      instanceId: "thea",
    });

    const copyAUserId = crypto.randomUUID();
    const copyBUserId = crypto.randomUUID();

    // Two distinct local installs with unique defaults coexist under the same account.
    const regA = await RemoteConnectionRegisterRepository.registerLocalInstance(
      {
        instanceId: "atlas-1111aaaa",
        localUrl: "http://127.0.0.1:1",
        reverseToken: "token-a",
        reverseLeadId: "lead-a",
        selfUserId: copyAUserId,
        syncScope: defaultScope,
      },
      adminUser,
      logger,
      t,
      defaultLocale,
    );
    expect(regA.success).toBe(true);

    const regB = await RemoteConnectionRegisterRepository.registerLocalInstance(
      {
        instanceId: "atlas-2222bbbb",
        localUrl: "http://127.0.0.1:1",
        reverseToken: "token-b",
        reverseLeadId: "lead-b",
        selfUserId: copyBUserId,
        syncScope: defaultScope,
      },
      adminUser,
      logger,
      t,
      defaultLocale,
    );
    expect(regB.success).toBe(true);

    // Same install reconnecting with its own selfUserId succeeds.
    const reconnectA =
      await RemoteConnectionRegisterRepository.registerLocalInstance(
        {
          instanceId: "atlas-1111aaaa",
          localUrl: "http://127.0.0.1:1",
          reverseToken: "token-a-refreshed",
          reverseLeadId: "lead-a",
          selfUserId: copyAUserId,
          syncScope: defaultScope,
        },
        adminUser,
        logger,
        t,
        defaultLocale,
      );
    expect(reconnectA.success).toBe(true);

    // A DIFFERENT install (copyBUserId) trying to register under copyA's active instanceId -> CONFLICT.
    const collide =
      await RemoteConnectionRegisterRepository.registerLocalInstance(
        {
          instanceId: "atlas-1111aaaa",
          localUrl: "http://127.0.0.1:1",
          reverseToken: "token-hijack",
          reverseLeadId: "lead-b",
          selfUserId: copyBUserId,
          syncScope: defaultScope,
        },
        adminUser,
        logger,
        t,
        defaultLocale,
      );
    expect(collide.success).toBe(false);
    if (!collide.success) {
      expect(collide.errorType).toBe(ErrorResponseTypes.CONFLICT);
    }

    // Legacy "atlas" row on prod with remoteUserId = null migrates cleanly on reconnect.
    await db.insert(remoteConnections).values({
      userId: adminUser.id,
      instanceId: "atlas",
      remoteUrl: "http://127.0.0.1:1",
      localUrl: "http://127.0.0.1:1",
      token: RemoteConnectionRepository.encryptToken("old-atlas-token"),
      leadId: "old-atlas-lead",
      remoteUserId: null,
      isActive: true,
      isReverseEntry: true,
      syncScope: defaultScope,
    });
    const legacyOwnerLocalId = crypto.randomUUID();
    const migrateAtlas =
      await RemoteConnectionRegisterRepository.registerLocalInstance(
        {
          instanceId: "atlas",
          localUrl: "http://127.0.0.1:1",
          reverseToken: "migrated-atlas-token",
          reverseLeadId: "old-atlas-lead",
          selfUserId: legacyOwnerLocalId,
          syncScope: defaultScope,
        },
        adminUser,
        logger,
        t,
        defaultLocale,
      );
    expect(migrateAtlas.success).toBe(true);

    const [migratedRow] = await db
      .select({ remoteUserId: remoteConnections.remoteUserId })
      .from(remoteConnections)
      .where(
        and(
          eq(remoteConnections.userId, adminUser.id),
          eq(remoteConnections.instanceId, "atlas"),
        ),
      )
      .limit(1);
    expect(migratedRow?.remoteUserId).toBe(legacyOwnerLocalId);

    // Mirror rename colliding with another existing row returns CONFLICT cleanly.
    const renameConflict =
      await ReverseConnectionUpdateRepository.updateReverseEntry(
        adminUser,
        logger,
        {
          instanceId: "atlas-2222bbbb",
          newInstanceId: "atlas-1111aaaa",
        },
        defaultLocale,
      );
    expect(renameConflict.success).toBe(false);
    if (!renameConflict.success) {
      expect(renameConflict.errorType).toBe(ErrorResponseTypes.CONFLICT);
    }
  }, 30_000);
});
