import { createHash, randomBytes } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

export type InstanceRole = "atlas" | "hermes" | "thea";

export const INSTANCE_ID_PATTERN = /^[a-z0-9-]{1,32}$/;

const DEFAULT_STORAGE_DIR = join(homedir(), ".vibe", "instances");
const instanceIdCache = new Map<string, string>();

export function isValidInstanceId(value: string): boolean {
  return INSTANCE_ID_PATTERN.test(value);
}

/**
 * Resolve the canonical instance role ("atlas" | "hermes" | "thea") from its
 * configured URL and preview mode. Used for fixture filenames and production
 * guards where the role name must stay stable across installs.
 */
export function deriveInstanceRole(
  appUrl: string,
  isPreviewMode: boolean,
): InstanceRole {
  if (isPreviewMode) {
    return "hermes";
  }

  try {
    const { hostname } = new URL(appUrl);
    if (
      hostname !== "localhost" &&
      hostname !== "127.0.0.1" &&
      hostname !== "::1" &&
      hostname !== "[::1]"
    ) {
      return "thea";
    }
  } catch {
    // An invalid URL has no remote instance identity.
  }

  return "atlas";
}

function getInstallIdFilePath(
  storageDir: string,
  prefix: string,
  cwd: string,
): string {
  const hash = createHash("sha256")
    .update(`${prefix}:${cwd}`)
    .digest("hex")
    .slice(0, 16);
  return join(storageDir, `${hash}.id`);
}

function generateLocalInstanceId(prefix: string): string {
  const suffix = randomBytes(4).toString("hex");
  return `${prefix}-${suffix}`;
}

/**
 * Load or create a stable random instance ID (`<prefix>-<8-hex>`) persisted per
 * install directory. Stored under `~/.vibe/instances/<hash>.id` (outside the
 * repo, matching `~/.vibe/keys/`) so two local copies never collide when both
 * connect to the same remote account.
 */
export function loadOrCreateLocalInstallInstanceId(options?: {
  cwd?: string;
  storageDir?: string;
  prefix?: string;
}): string {
  const cwd = options?.cwd ?? process.cwd();
  const storageDir = options?.storageDir ?? DEFAULT_STORAGE_DIR;
  const prefix = options?.prefix ?? "atlas";
  const cacheKey = `${storageDir}|${prefix}|${cwd}`;

  const cached = instanceIdCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const filePath = getInstallIdFilePath(storageDir, prefix, cwd);
  try {
    if (existsSync(filePath)) {
      const existing = readFileSync(filePath, "utf-8").trim();
      if (isValidInstanceId(existing)) {
        instanceIdCache.set(cacheKey, existing);
        return existing;
      }
    }
  } catch {
    // Fall through to generate a fresh id if unreadable.
  }

  const generated = generateLocalInstanceId(prefix);
  try {
    mkdirSync(storageDir, { recursive: true });
    // Exclusive create avoids clobbering a concurrent boot on the same install.
    writeFileSync(filePath, `${generated}\n`, {
      encoding: "utf-8",
      flag: "wx",
      mode: 0o600,
    });
    instanceIdCache.set(cacheKey, generated);
    return generated;
  } catch (err) {
    if (
      err &&
      typeof err === "object" &&
      "code" in err &&
      err.code === "EEXIST"
    ) {
      try {
        const winner = readFileSync(filePath, "utf-8").trim();
        if (isValidInstanceId(winner)) {
          instanceIdCache.set(cacheKey, winner);
          return winner;
        }
      } catch {
        // Fall through to in-memory generated id.
      }
    }
    instanceIdCache.set(cacheKey, generated);
    return generated;
  }
}

/** Clear the in-memory per-install ID cache (tests only). */
export function clearLocalInstallInstanceIdCache(): void {
  instanceIdCache.clear();
}

/**
 * Derive the default self instanceId for this installation:
 * - Production (non-localhost URL) -> explicit override or "thea"
 * - Preview mode (Hermes) -> "hermes" (never takes VIBE_INSTANCE_ID so Atlas
 *   and Hermes sharing one `.env` cannot collide)
 * - Local dev copy -> explicit `VIBE_INSTANCE_ID` (e.g. "atlas" on the primary
 *   dev copy) if configured; otherwise a stable per-install `atlas-<8-hex>`
 *   persisted on first start.
 */
export function deriveDefaultSelfInstanceId(
  appUrl: string,
  isPreviewMode: boolean,
  options?: {
    explicitInstanceId?: string;
    cwd?: string;
    storageDir?: string;
  },
): string {
  const role = deriveInstanceRole(appUrl, isPreviewMode);
  const explicit = options?.explicitInstanceId?.trim();
  const validExplicit =
    explicit && isValidInstanceId(explicit) ? explicit : undefined;

  if (role === "thea") {
    return validExplicit ?? "thea";
  }

  if (role === "hermes") {
    return "hermes";
  }

  if (validExplicit) {
    return validExplicit;
  }

  return loadOrCreateLocalInstallInstanceId({
    prefix: "atlas",
    cwd: options?.cwd,
    storageDir: options?.storageDir,
  });
}
