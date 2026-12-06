import "server-only";

import {
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  unlinkSync,
} from "node:fs";
import { join, resolve as resolvePath } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

import { PGlite } from "@electric-sql/pglite";
import { type NodePgDatabase } from "drizzle-orm/node-postgres";
import { type PgliteDatabase } from "drizzle-orm/pglite";
import type { Pool } from "pg";

import { defaultLocale } from "../core/i18n/core/config";
import { parseError } from "../core/utils/parse-error";
import { processManagesShutdown } from "../core/utils/process-shutdown";
import { createLogger } from "../logger/create-logger";
import { serverFileLog } from "../logger/file";
import type { LoggerMetadata } from "../logger/types";
import { resolveEffectiveDatabaseUrl } from "./effective-url";
import { databaseEnv } from "./env";
import {
  observePgliteQueryFailures,
  PglitePoolClient,
} from "./pglite-pool-client";
import {
  APP_POOL_KEY,
  createStandardPool,
  isTransientConnectError,
  LONG_RUNNING_POOL_MAX,
  observePgPoolCheckouts,
  PG_APP_NAME_ENV,
  processSharedPool,
  ResilientPool,
  resolveConnectRetryOptions,
  resolvePgApplicationName,
  sanitizePgApplicationName,
  setProcessSharedPool,
} from "./pool";

/**
 * Shared database connection primitives.
 *
 * ## Multi-process PGlite (TCP loopback proxy)
 *
 * PGlite's WASM Postgres engine can only be opened by ONE OS process at a
 * time — that is a hard PGlite constraint, not a design choice here. To let
 * N processes all read/write the same PGlite database concurrently anyway,
 * exactly one process hosts the WASM engine behind a Postgres wire-protocol
 * proxy on a TCP loopback port derived deterministically from the resolved
 * data-dir path (not a Unix domain socket — node-postgres only recognises a
 * `host` as a Unix socket directory when it starts with "/", which never
 * matches a Windows drive-letter path); every process, including the host
 * itself, talks to the DB through a normal `pg.Pool` against that port.
 *
 * Ownership is decided by racing to bind the port, not by a lock file:
 * binding a TCP port is atomically exclusive at the OS level (exactly one
 * process can ever win), and self-heals the instant the owner process exits
 * — the kernel frees the port immediately, so there is no stale state to
 * clean up and no PID bookkeeping. Any process, at any time, past or future,
 * that fails to bind the port becomes a pool client. A refused connection
 * triggers a fresh ownership election before retrying the connection.
 *
 *   - `pgliteClient` is non-null ONLY in the process that won the bind.
 *   - `pool` is always a `pg.Pool` in PGlite mode (loopback pool), in every
 *     process — including the owner, so query behaviour stays uniform.
 *   - `isPglite` stays true so feature-flag compat helpers still work.
 */

const DATABASE_URL = resolveEffectiveDatabaseUrl(
  process.env["DATABASE_URL"] ?? databaseEnv.DATABASE_URL,
);

export const isPglite = DATABASE_URL.startsWith("file:");

const pgliteLogger = createLogger(
  false,
  defaultLocale,
  undefined,
  serverFileLog,
);

// ─── Path helpers ─────────────────────────────────────────────────────────────

/**
 * Convert a DATABASE_URL (`file:./rel`, `file:///abs`, or a malformed
 * `file://./rel` / `file://C:\abs`) to an OS path. Only well-formed absolute
 * file URLs go through fileURLToPath, which throws on anything else.
 */
function pgliteUrlToOsPath(url: string): string {
  if (url.startsWith("file:///") || url.startsWith("file://localhost/")) {
    return fileURLToPath(url);
  }
  return url.replace(/^file:(\/\/)?/, "");
}

function resolvePgliteUrl(url: string): string {
  return pathToFileURL(resolvePath(pgliteUrlToOsPath(url))).href;
}

/**
 * Return the state DIRECTORY for PGlite. Created alongside the data dir;
 * currently unused for ownership (that's TCP-port-bind based, see above)
 * but kept for the port-hash namespace and heal/reset bookkeeping.
 */
function getPgliteSocketDir(dbUrl: string): string {
  return `${resolvePath(pgliteUrlToOsPath(dbUrl))}.pg`;
}

/**
 * Deterministic TCP loopback port for the wire-protocol proxy, derived from
 * the resolved data-dir path so every process pointed at the same
 * DATABASE_URL agrees on it without a discovery round-trip.
 */
function getPglitePort(dbUrl: string): number {
  const path = getPgliteSocketDir(dbUrl);
  let hash = 0;
  for (let i = 0; i < path.length; i++) {
    hash = (Math.imul(hash, 31) + path.charCodeAt(i)) | 0;
  }
  return 40000 + (Math.abs(hash) % 10000);
}

/** Is this a PGlite WASM-heap corruption abort, as opposed to some other failure? */
function isPgliteCorruptionError(error: Error): boolean {
  return error.message.includes("Aborted");
}

/**
 * Open a PGlite instance, self-healing a corrupted WASM heap instead of
 * failing outright. A corrupted heap always throws "Aborted()" on open —
 * this codebase already treats that as recoverable in `healPgliteIfCorrupted`
 * (for corruption discovered after a successful open); this applies the same
 * recovery at initial-open time, wiping the heap and retrying once, so a
 * corrupted dev/CLI data directory heals itself rather than requiring a
 * manual `vibe dev -r`.
 */
/**
 * Pin the session to UTC. Columns are `timestamp` (no tz): Drizzle writes Dates
 * as UTC wall-clock, so a local-zone `DEFAULT now()` would stamp rows (e.g.
 * user messages) with local wall-clock — hours ahead of their UTC replies.
 */
async function pinPgliteUtc(client: PGlite): Promise<PGlite> {
  await client.waitReady;
  await client.exec("SET TIME ZONE 'UTC'");
  return client;
}

async function openPgliteWithSelfHeal(dbPath: string): Promise<PGlite> {
  try {
    return await pinPgliteUtc(new PGlite(dbPath));
  } catch (error) {
    if (!isPgliteCorruptionError(parseError(error))) {
      // eslint-disable-next-line restricted/restricted-syntax -- not a recoverable corruption case, propagate
      throw error;
    }
    wipePgliteHeap(dbPath);
    return await pinPgliteUtc(new PGlite(dbPath));
  }
}

function removeStalePgliteLock(resolvedUrl: string): void {
  try {
    const dbPath = fileURLToPath(resolvedUrl);
    const lockPath = join(dbPath, "postmaster.pid");
    if (existsSync(lockPath)) {
      unlinkSync(lockPath);
    }
  } catch {
    // Non-fatal.
  }
}

// ─── Pool factory ─────────────────────────────────────────────────────────────

/** The app's request pool (real Postgres). */
export function createPool(): Pool {
  return createStandardPool({
    connectionString: DATABASE_URL,
    max: databaseEnv.DATABASE_POOL_MAX,
    statementTimeoutMs: databaseEnv.DATABASE_STATEMENT_TIMEOUT_MS,
    applicationName: resolvePgApplicationName("vibe-app"),
  });
}

/**
 * Separate pool for work that legitimately runs statements past the normal
 * statement timeout (admin SQL, embedding backfills, bulk maintenance).
 * Same keepalive / dead-client handling, longer statement timeout.
 * Real Postgres only: PGlite callers use the main pool.
 */
export function createLongRunningPool(): Pool {
  return createStandardPool({
    connectionString: DATABASE_URL,
    max: LONG_RUNNING_POOL_MAX,
    statementTimeoutMs: databaseEnv.DATABASE_LONG_STATEMENT_TIMEOUT_MS,
    applicationName: resolvePgApplicationName("vibe-app", undefined, "-long"),
  });
}

function resolvePgliteProxyApplicationName(
  poolName: "app" | "guest-lead",
): string {
  const envName =
    process.env[PG_APP_NAME_ENV]?.trim() || process.env["PGAPPNAME"]?.trim();
  const base = envName ? `vibe-pglite-proxy:${envName}` : "vibe-pglite-proxy";
  return sanitizePgApplicationName(
    poolName === "guest-lead" ? `${base}:guest` : base,
  );
}

function pgliteConnectionErrorDetails(error: Error): LoggerMetadata {
  // pg-pool attaches the client to idle errors. Keep that client and its
  // connection settings out of the archive.
  return {
    name: error.name,
    message: error.message,
    stack: error.stack,
    code:
      "code" in error && typeof error.code === "string"
        ? error.code
        : undefined,
  };
}

async function recoverPgliteAfterIdleError(
  port: number,
  resolvedUrl: string,
  poolName: "app" | "guest-lead",
  socketPool: Pool,
): Promise<void> {
  try {
    await ensurePgliteOwner(port, resolvedUrl, "idle-recovery");
    // The old owner can drop idle clients before it releases the listening
    // port. Recheck once after it has had time to finish closing.
    if (!g[PGLITE_GLOBAL_KEY] && !socketPool.ending) {
      await delay(250);
      if (!socketPool.ending) {
        await ensurePgliteOwner(port, resolvedUrl, "idle-recovery");
      }
    }
  } catch (error) {
    pgliteLogger.error(
      "[pglite] Loopback recovery after idle connection failure failed",
      pgliteConnectionErrorDetails(parseError(error)),
      { port, poolName, processId: process.pid },
    );
  }
}

function createSocketPool(
  port: number,
  resolvedUrl: string,
  poolName: "app" | "guest-lead" = "app",
): Pool {
  // Database connection errors must reach the dev archive without trying to
  // persist them through the connection that just failed.
  const socketPool = new ResilientPool(
    {
      Client: PglitePoolClient,
      host: "127.0.0.1",
      port,
      database: "postgres",
      user: "postgres",
      password: "postgres",
      application_name: resolvePgliteProxyApplicationName(poolName),
      max: poolName === "guest-lead" ? 2 : 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 30_000,
    },
    resolveConnectRetryOptions({
      retries: 2,
      onRetry: (error, attempt, delayMs) => {
        pgliteLogger.error(
          "[pglite] Connection checkout failed. Retrying.",
          pgliteConnectionErrorDetails(error),
          {
            port,
            poolName,
            processId: process.pid,
            ownsListener: !!g[PGLITE_GLOBAL_KEY],
            attempt: attempt + 1,
            delayMs,
          },
        );
      },
      // A previous owner can accept TCP and exit before completing the pg
      // handshake. Re-elect on that path too, before spending another attempt.
      recover: () =>
        ensurePgliteOwner(port, resolvedUrl, "connection-recovery"),
    }),
  );
  socketPool.on("error", (error, client) => {
    pgliteLogger.error(
      "[pglite] Idle connection failed and was discarded",
      pgliteConnectionErrorDetails(error),
      {
        port,
        poolName,
        processId: process.pid,
        ownsListener: !!g[PGLITE_GLOBAL_KEY],
        listenerProcessId:
          client instanceof PglitePoolClient
            ? client.loopbackOwnerPid
            : undefined,
      },
    );
    // Let the long-lived dev host start opening the engine during a handoff,
    // before a guest request has to spend its lookup deadline on recovery.
    if (
      processManagesShutdown() &&
      !socketPool.ending &&
      !g[PGLITE_GLOBAL_KEY] &&
      !globalThis.__vibePgliteOwnership &&
      isTransientConnectError(error)
    ) {
      void recoverPgliteAfterIdleError(port, resolvedUrl, poolName, socketPool);
    }
  });
  observePgliteQueryFailures(socketPool, port);
  observePgPoolCheckouts(socketPool);
  return socketPool;
}

// ─── Module singletons ────────────────────────────────────────────────────────

const PGLITE_GLOBAL_KEY = "__vibe_pglite_client__";
const g = globalThis as typeof globalThis & Record<string, PGlite | undefined>;

declare global {
  var __vibePgliteOwnership: Promise<void> | undefined;
}

async function ensurePgliteOwner(
  port: number,
  resolvedUrl: string,
  reason:
    | "startup"
    | "connection-recovery"
    | "idle-recovery"
    | "operation-recovery",
): Promise<void> {
  if (!g[PGLITE_GLOBAL_KEY]) {
    globalThis.__vibePgliteOwnership ??= (async (): Promise<void> => {
      const { tryClaimPgliteOwnership, servePgliteOn } =
        await import("./pglite-server");
      const claimed = await tryClaimPgliteOwnership(port);
      if (!claimed) {
        return;
      }
      let fresh: PGlite | undefined;
      try {
        removeStalePgliteLock(resolvedUrl);
        const dbPath = fileURLToPath(resolvedUrl);
        if (reason === "startup") {
          fresh = await openPgliteWithSelfHeal(dbPath);
        } else {
          // A dropped connection alone is never a reason to discard data.
          fresh = new PGlite(dbPath);
          await pinPgliteUtc(fresh);
        }
        servePgliteOn(claimed, fresh);
        g[PGLITE_GLOBAL_KEY] = fresh;
        const ownership = {
          port,
          processId: process.pid,
          reason,
        };
        if (reason === "startup") {
          pgliteLogger.debug("[pglite] Loopback ownership acquired", ownership);
        } else {
          pgliteLogger.info("[pglite] Loopback ownership recovered", ownership);
        }
      } catch (error) {
        try {
          await fresh?.close();
        } catch (closeError) {
          process.stderr.write(
            `[pglite] Failed to close database after initialization error on port ${String(port)}: ${parseError(closeError).message}\n`,
          );
        } finally {
          claimed.release();
        }
        // eslint-disable-next-line restricted/restricted-syntax -- pg connect must reject with the initialization failure
        throw error;
      }
    })().finally(() => {
      globalThis.__vibePgliteOwnership = undefined;
    });
    await globalThis.__vibePgliteOwnership;
  }
  pgliteClient = g[PGLITE_GLOBAL_KEY] ?? null;
}

/** Replay a read or an explicitly idempotent statement once after transport loss. */
export async function retryPgliteOperation<T>(
  operation: () => PromiseLike<T>,
  onRetry: (error: Error) => void,
): Promise<T> {
  if (!isPglite) {
    return operation();
  }
  try {
    return await operation();
  } catch (error) {
    if (!(error instanceof Error)) {
      return Promise.reject(error);
    }
    const driver = error.cause instanceof Error ? error.cause : error;
    if (!isTransientConnectError(driver)) {
      return Promise.reject(error);
    }

    onRetry(error);
    const resolvedUrl = resolvePgliteUrl(DATABASE_URL);
    await ensurePgliteOwner(
      getPglitePort(resolvedUrl),
      resolvedUrl,
      "operation-recovery",
    );
    return operation();
  }
}

/** Non-null only in the process that owns the PGlite WASM instance. */
export let pgliteClient: PGlite | null = null;

/**
 * Always non-null after module init.
 * Standard mode: pool → DATABASE_URL postgres, ONE per process: the Next.js
 * build inlines this module into several bundle layers (route handlers,
 * middleware, a separate server chunk), each evaluating it once. Before
 * `processSharedPool` every copy opened its own pool, multiplying
 * DATABASE_POOL_MAX per process (prod incident 2026-11-18: S2's app held 92
 * of S1's 100 connections). Also keeps dev HMR from orphaning the old pool.
 * PGlite mode: pool → TCP loopback served by pglite-server.ts.
 */
export let pool: Pool | null = isPglite
  ? null
  : processSharedPool(APP_POOL_KEY, createPool);

/** Let the dev host hear its peer disconnect between task pulses. */
export function retainPgliteIdleConnection(): void {
  if (isPglite && pool) {
    pool.options.min = 1;
  }
}

/** PGlite runs statements serially, but unrelated requests can also exhaust
 * the app pool before a guest lookup reaches the wire server. Reserve a
 * small pool of loopback clients for the bounded middleware operations. */
export function getGuestLeadPool(): Pool | null {
  if (!isPglite) {
    return pool;
  }
  const resolvedUrl = resolvePgliteUrl(DATABASE_URL);
  return processSharedPool(`pglite:guest-lead:${resolvedUrl}`, () =>
    createSocketPool(getPglitePort(resolvedUrl), resolvedUrl, "guest-lead"),
  );
}

/**
 * Resolves once PGlite ownership for this process has been decided (owner or
 * client) and, if owner, once the WASM instance has finished loading. The
 * result contains the startup error if opening the database failed.
 * Callers that touch `pgliteClient` synchronously right after import (e.g.
 * running migrations at server startup) MUST await this first — ownership is
 * decided by an async port-bind race, so `pgliteClient` is not guaranteed to
 * be set yet on the same tick the module finishes evaluating.
 * Resolves immediately in non-PGlite mode.
 *
 * A `const` holding a promise whose *resolution* we trigger later (via the
 * stored resolver) rather than an exported `let` we reassign — reassigning
 * an exported binding depends on the bundler correctly propagating ESM live
 * bindings to every importer, which is not something to lean on here.
 */
let resolvePgliteReady: (error?: Error) => void = () => undefined;
export const pgliteReady: Promise<Error | undefined> = isPglite
  ? new Promise<Error | undefined>((resolve) => {
      resolvePgliteReady = resolve;
    })
  : Promise.resolve(undefined);

// ─── PGlite socket-server initialisation ─────────────────────────────────────

if (isPglite) {
  const resolvedUrl = resolvePgliteUrl(DATABASE_URL);
  const socketDir = getPgliteSocketDir(DATABASE_URL);
  const port = getPglitePort(DATABASE_URL);

  // Ensure the state directory exists (heal/reset bookkeeping lives here).
  mkdirSync(socketDir, { recursive: true });

  void ensurePgliteOwner(port, resolvedUrl, "startup")
    .then(() => resolvePgliteReady())
    .catch((error) => {
      const startupError = parseError(error);
      process.stderr.write(
        `[pglite] Database initialization failed on port ${String(port)}: ${startupError.message}\n`,
      );
      resolvePgliteReady(startupError);
    });

  // Keep warm loopback clients when Nitro evaluates this module again.
  pool = processSharedPool(`pglite:${resolvedUrl}`, () =>
    createSocketPool(port, resolvedUrl),
  );
}

// ─── No-op shims ──────────────────────────────────────────────────────────────

/** No-op kept for call-site compatibility. */
export function openPglite(): void {
  // intentional no-op
}

/**
 * Serialise any direct PGlite access (migrations, db-functions, etc.) through
 * the same global FIFO queue used by the socket server.  Prevents concurrent
 * WASM access across connection callbacks (Aborted() crashes).
 * No-op passthrough in non-PGlite mode.
 */
export async function serialisePgliteAccess<T>(
  fn: () => Promise<T>,
): Promise<T> {
  if (!isPglite) {
    return fn();
  }
  const { serialisePglite } = await import("./pglite-server");
  return serialisePglite(fn);
}

// ─── PGlite lifecycle (used by db-setup) ─────────────────────────────────────

export async function reinitPgliteClient(): Promise<void> {
  if (!isPglite) {
    return;
  }
  const resolvedUrl = resolvePgliteUrl(DATABASE_URL);
  const port = getPglitePort(DATABASE_URL);

  const fresh = await openPgliteWithSelfHeal(fileURLToPath(resolvedUrl));
  pgliteClient = fresh;
  g[PGLITE_GLOBAL_KEY] = fresh;

  const { startPgliteServer } = await import("./pglite-server");
  startPgliteServer(fresh, { port });

  for (const cb of pgliteRebuildCallbacks) {
    cb(fresh);
  }
}

export async function reopenPgliteAfterMigrations(): Promise<void> {
  if (!isPglite || !pgliteClient) {
    return;
  }
  // In socket-proxy mode: all DB access goes through the loopback pool —
  // there is no need to close+reopen the WASM instance. Doing so would allocate
  // a second heap in the same process and hang. Just checkpoint so the
  // post-migration state is durable, then let the socket pool continue.
  // Serialised through the same FIFO queue the wire-protocol server uses —
  // an unserialised direct call here can race concurrent socket traffic
  // (e.g. seeding running over the pool) and deadlock PGlite's
  // single-threaded engine instead of erroring.
  try {
    await serialisePgliteAccess(() => pgliteClient!.exec("CHECKPOINT"));
  } catch {
    try {
      await serialisePgliteAccess(() => pgliteClient!.syncToFs());
    } catch {
      /* best effort */
    }
  }
  for (const cb of pgliteRebuildCallbacks) {
    cb(pgliteClient);
  }
}

export function getLivePgliteClient(): PGlite | null {
  if (!isPglite) {
    return null;
  }
  return (g[PGLITE_GLOBAL_KEY] as PGlite | undefined) ?? pgliteClient;
}

// ─── Rebuild callbacks ────────────────────────────────────────────────────────

const pgliteRebuildCallbacks = new Set<(client: PGlite) => void>();

export function onPgliteReopen(callback: (client: PGlite) => void): () => void {
  pgliteRebuildCallbacks.add(callback);
  return () => pgliteRebuildCallbacks.delete(callback);
}

const poolRebuildCallbacks = new Set<() => void>();

export function onPoolRebuild(callback: () => void): () => void {
  poolRebuildCallbacks.add(callback);
  return () => poolRebuildCallbacks.delete(callback);
}

export function recreatePool(): Pool | null {
  if (isPglite) {
    return pool;
  }
  pool = createPool();
  setProcessSharedPool(APP_POOL_KEY, pool);
  for (const cb of poolRebuildCallbacks) {
    cb();
  }
  return pool;
}

// ─── PGlite heal ─────────────────────────────────────────────────────────────

function wipePgliteHeap(dbPath: string): void {
  for (const entry of readdirSync(dbPath)) {
    try {
      rmSync(join(dbPath, entry), { recursive: true, force: true });
    } catch {
      /* best effort */
    }
  }
  mkdirSync(join(dbPath, "pg_wal"), { recursive: true });
}

export async function healPgliteIfCorrupted(): Promise<void> {
  if (!isPglite || !pgliteClient) {
    return;
  }
  try {
    // Direct WASM access MUST go through the same FIFO queue the wire-protocol
    // server uses (see pglite-server.ts) — an unserialised call here can race
    // a concurrent query arriving over the socket and deadlock PGlite's
    // single-threaded engine instead of erroring, hanging every query on the
    // pool until connectionTimeoutMillis.
    await serialisePgliteAccess(() => pgliteClient!.query("SELECT 1"));
  } catch (probeError) {
    if (!isPgliteCorruptionError(parseError(probeError))) {
      // eslint-disable-next-line restricted/restricted-syntax -- non-corruption errors propagate normally
      throw probeError;
    }
    const resolvedUrl = resolvePgliteUrl(DATABASE_URL);
    const port = getPglitePort(DATABASE_URL);
    const dbPath = fileURLToPath(resolvedUrl);
    wipePgliteHeap(dbPath);
    const fresh = await pinPgliteUtc(new PGlite(dbPath));
    pgliteClient = fresh;
    g[PGLITE_GLOBAL_KEY] = fresh;
    const { startPgliteServer } = await import("./pglite-server");
    startPgliteServer(fresh, { port });
    for (const cb of pgliteRebuildCallbacks) {
      cb(fresh);
    }
  }
}

// ─── Type bridge (used by pglite-server.ts) ──────────────────────────────────

// PGlite is API-compatible with NodePgDatabase at runtime.
// eslint-disable-next-line restricted/no-unknown -- drizzle's schema generic is bound to Record<string, unknown>; this must match its constraint exactly.
export function pgliteAsNodePg<TSchema extends Record<string, unknown>>(
  client: PgliteDatabase<TSchema>,
): NodePgDatabase<TSchema> {
  // @ts-expect-error — PgliteDatabase and NodePgDatabase share identical pg-core APIs
  // at runtime; only their HKT type params differ. Cast is safe for this use.
  return client;
}

// ─── INSERT…RETURNING fix ─────────────────────────────────────────────────────
// Kept for use in pglite-server.ts. Not used directly from index.ts any more.

const pgliteQueryFixCache = new WeakMap<PGlite, PGlite>();

function countInsertRows(sql: string): number {
  const valuesIdx = sql.search(/\bvalues\s*\(/i);
  if (valuesIdx === -1) {
    return 1;
  }
  const valuesPart = sql.slice(valuesIdx);
  let depth = 0;
  let count = 0;
  for (const ch of valuesPart) {
    if (ch === "(") {
      depth++;
      if (depth === 1) {
        count++;
      }
    } else if (ch === ")") {
      depth--;
    }
  }
  return Math.max(count, 1);
}

export function wrapPgliteQueryFix(raw: PGlite): PGlite {
  const cached = pgliteQueryFixCache.get(raw);
  if (cached) {
    return cached;
  }
  type PgliteRow = Record<string, string | number | boolean | null>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- PGlite query options type uses any internally
  // oxlint-disable-next-line no-explicit-any
  type QueryOptions = Record<string, any>;
  const wrapped = new Proxy(raw, {
    // eslint-disable-next-line @typescript-eslint/explicit-function-return-type -- Proxy get trap return type is too complex to express statically
    get(target, prop) {
      if (prop !== "query") {
        const val = Reflect.get(target, prop) as
          | string
          | ((...a: string[]) => void);
        return typeof val === "function" ? val.bind(target) : val;
      }
      const queryFn = async (
        sql: string,
        params?: (string | number | boolean | null)[],
        options?: QueryOptions,
      ): ReturnType<PGlite["query"]> => {
        const isArrayMode = options?.["rowMode"] === "array";
        if (/^\s*insert\s+into\s/i.test(sql) && /\sreturning\s/i.test(sql)) {
          const tableMatch = /^\s*insert\s+into\s+"?([^"\s(]+)"?/i.exec(sql);
          const tableName = tableMatch?.[1];
          const sqlWithoutReturning = sql.replace(
            /\s+returning\s+[\s\S]+$/i,
            "",
          );
          const inserted = await target.query(sqlWithoutReturning, params, {
            rowMode: "object",
          });
          if (tableName) {
            // ON CONFLICT DO NOTHING writes fewer rows than the VALUES list.
            const rowCount = Math.min(
              countInsertRows(sql),
              inserted.affectedRows ?? Number.MAX_SAFE_INTEGER,
            );
            if (rowCount === 0) {
              return { rows: [], fields: [] } as Awaited<
                ReturnType<PGlite["query"]>
              >;
            }
            const selectSql = `SELECT * FROM "${tableName}" ORDER BY ctid DESC LIMIT ${rowCount}`;
            const selectResult = await target.query<PgliteRow>(selectSql, [], {
              rowMode: "object",
            });
            const orderedRows = selectResult.rows.toReversed();
            if (isArrayMode) {
              return {
                ...selectResult,
                rows: orderedRows.map((row) => Object.values(row)),
              } as Awaited<ReturnType<PGlite["query"]>>;
            }
            return { ...selectResult, rows: orderedRows } as Awaited<
              ReturnType<PGlite["query"]>
            >;
          }
          return { rows: [], fields: [] } as Awaited<
            ReturnType<PGlite["query"]>
          >;
        }
        if (!isArrayMode) {
          return target.query(sql, params, options);
        }
        const objectResult = await target.query<PgliteRow>(sql, params, {
          ...options,
          rowMode: "object",
        });
        return {
          ...objectResult,
          rows: objectResult.rows.map((row) => Object.values(row)),
        } as Awaited<ReturnType<PGlite["query"]>>;
      };
      return queryFn;
    },
  });
  pgliteQueryFixCache.set(raw, wrapped);
  return wrapped;
}
