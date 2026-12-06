import "server-only";

import { Pool, type PoolClient, type PoolConfig } from "pg";

import { databaseEnv } from "./env";
import {
  describeActivePgQuery,
  getActivePgQuery,
  observePgResultDecoding,
} from "./pg-result-diagnostics";

/**
 * Real-Postgres pool factory (never PGlite). Side-effect free, so tests can
 * build pools against any server without triggering client.ts's PGlite
 * ownership race.
 *
 * Self-healing limits: a black-holed link (e.g. a WireGuard MTU drop between
 * HA nodes) must never wedge the pool.
 *  - keepAlive detects dead idle sockets.
 *  - connectionTimeoutMillis bounds both TCP connects and waits for a free slot.
 *  - statement_timeout (server) cancels slow queries with a clear error while
 *    keeping the connection healthy.
 *  - query_timeout (client) is the backstop when the server's answer never
 *    arrives; the stuck connection is destroyed, never reused.
 *  - idle_in_transaction_session_timeout frees locks held by vanished clients.
 *  - maxLifetimeSeconds recycles old sockets (proxied over WireGuard on HA S2)
 *    before they can go stale.
 *  - a checkout that fails with a transient network error
 *    (ECONNREFUSED while a link or proxy comes back, reset, unreachable, the
 *    server still starting) is retried a few times with backoff. Only the
 *    connect phase: no query has been sent yet, so a retry can never run a
 *    statement twice. pg-pool never caches a failed client, so once the
 *    network is back every new checkout connects fresh.
 * Long jobs (admin SQL, backfills) opt out via the long-running pool
 * (`getLongRunningDb()` in ./index).
 */

/** Margin the client read timeout keeps above the server statement timeout. */
export const QUERY_TIMEOUT_MARGIN_MS = 5_000;

/** Small on purpose: long jobs must never starve the request pool. */
export const LONG_RUNNING_POOL_MAX = 3;

/** Env var selecting the process-level Postgres application_name (e.g. vibe-app, vibe-tasks). */
export const PG_APP_NAME_ENV = "VIBE_PG_APP_NAME";

/** PostgreSQL NAMEDATALEN - 1 byte limit for application_name. */
const PG_APPLICATION_NAME_MAX_LENGTH = 63;

/**
 * Sanitize and cap a PostgreSQL `application_name` to printable ASCII within
 * the server's 63-byte identifier limit.
 */
export function sanitizePgApplicationName(name: string): string {
  const cleaned = name
    .replaceAll(/[^\x20-\x7e]/g, "_")
    .trim()
    .slice(0, PG_APPLICATION_NAME_MAX_LENGTH);
  return cleaned.length > 0 ? cleaned : "vibe-app";
}

/**
 * Resolve the PostgreSQL `application_name` for a pool.
 * Precedence: explicit option -> VIBE_PG_APP_NAME / PGAPPNAME (with optional
 * pool suffix) -> defaultName.
 */
export function resolvePgApplicationName(
  defaultName: string,
  explicit?: string,
  suffix?: string,
): string {
  if (explicit && explicit.trim().length > 0) {
    return sanitizePgApplicationName(explicit);
  }
  const envName =
    process.env[PG_APP_NAME_ENV]?.trim() || process.env["PGAPPNAME"]?.trim();
  const base = envName || defaultName;
  const combined = suffix && !base.endsWith(suffix) ? `${base}${suffix}` : base;
  return sanitizePgApplicationName(combined);
}

export interface StandardPoolOptions {
  connectionString: string;
  max: number;
  /** Server statement_timeout in ms, 0 = off. */
  statementTimeoutMs: number;
  /** PostgreSQL application_name for server log and pg_stat_activity attribution. */
  applicationName?: string;
  /** Client read timeout in ms, 0 = off. Defaults to DATABASE_QUERY_TIMEOUT_MS. */
  queryTimeoutMs?: number;
  connectionTimeoutMs?: number;
  idleInTransactionTimeoutMs?: number;
  /** Seconds before a pooled connection is recycled, 0 = never. */
  maxLifetimeSeconds?: number;
  /** Connect-phase retry for transient network errors. */
  connectRetry?: Partial<ConnectRetryOptions>;
}

// ─── Connect retry ───────────────────────────────────────────────────────────

export interface ConnectRetryOptions {
  /** Extra attempts after the first failure (0 = no retry). */
  retries: number;
  /** First backoff in ms; doubles per attempt up to maxDelayMs. */
  baseDelayMs: number;
  maxDelayMs: number;
  /** Injectable for tests. */
  sleep: (ms: number) => Promise<void>;
  /** 0..1, jitter source. Injectable for tests. */
  random: () => number;
  onRetry?: (error: Error, attempt: number, delayMs: number) => void;
  recover?: (error: Error) => Promise<void>;
}

export const CONNECT_RETRY_MAX_DELAY_MS = 2_000;

/**
 * Node socket errors that mean "the link or the server is (still) down", plus
 * the Postgres SQLSTATEs a server sends while starting / shutting down and
 * the connection-exception class (08xxx).
 */
const TRANSIENT_CONNECT_CODES: ReadonlySet<string> = new Set([
  "ECONNREFUSED",
  "ECONNRESET",
  "ECONNABORTED",
  "ETIMEDOUT",
  "EHOSTUNREACH",
  "EHOSTDOWN",
  "ENETUNREACH",
  "ENETDOWN",
  "EPIPE",
  "EAI_AGAIN",
  // Docker DNS answers NXDOMAIN while a target container is being recreated.
  "ENOTFOUND",
  "57P01", // admin_shutdown
  "57P02", // crash_shutdown
  "57P03", // cannot_connect_now (starting up / recovery)
  "08000",
  "08001",
  "08003",
  "08004",
  "08006",
]);

/**
 * True when a failed checkout is worth another try. Never true for the
 * pool's own "timeout exceeded when trying to connect": that already spent
 * the whole connectionTimeoutMillis budget (or waited for a busy pool slot).
 */
export function isTransientConnectError(error: Error): boolean {
  if ("code" in error && typeof error.code === "string") {
    if (TRANSIENT_CONNECT_CODES.has(error.code)) {
      return true;
    }
  }
  // pg: the server (or a TCP proxy in front of it, e.g. HAProxy whose backend
  // is down) closed the socket during the startup handshake.
  return error.message === "Connection terminated unexpectedly";
}

function connectRetryDelay(attempt: number, opts: ConnectRetryOptions): number {
  const exp = Math.min(opts.maxDelayMs, opts.baseDelayMs * 2 ** attempt);
  // Half fixed, half jitter: N pooled connects after an outage do not all
  // hit the recovering server in the same millisecond.
  return Math.round(exp / 2 + (exp / 2) * opts.random());
}

/**
 * Run a connect attempt, retrying transient network failures with bounded
 * exponential backoff. Non-transient errors (bad password, unknown database,
 * pool ended, slot wait timeout) fail immediately.
 */
export async function retryTransientConnect<T>(
  attemptConnect: () => Promise<T>,
  opts: ConnectRetryOptions,
): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await attemptConnect();
    } catch (caught) {
      const error =
        caught instanceof Error ? caught : new Error(String(caught));
      if (attempt >= opts.retries || !isTransientConnectError(error)) {
        // eslint-disable-next-line restricted/restricted-syntax -- propagate the original pg error unchanged; callers (drizzle, pg-pool) expect a rejection
        throw error;
      }
      const delayMs = connectRetryDelay(attempt, opts);
      opts.onRetry?.(error, attempt + 1, delayMs);
      // eslint-disable-next-line no-await-in-loop -- recovery must finish before the next connection attempt
      await opts.recover?.(error);
      await opts.sleep(delayMs);
    }
  }
}

function defaultSleep(ms: number): Promise<void> {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}

export function resolveConnectRetryOptions(
  overrides: Partial<ConnectRetryOptions> | undefined,
): ConnectRetryOptions {
  return {
    retries: overrides?.retries ?? databaseEnv.DATABASE_CONNECT_RETRIES,
    baseDelayMs:
      overrides?.baseDelayMs ?? databaseEnv.DATABASE_CONNECT_RETRY_DELAY_MS,
    maxDelayMs: overrides?.maxDelayMs ?? CONNECT_RETRY_MAX_DELAY_MS,
    sleep: overrides?.sleep ?? defaultSleep,
    random: overrides?.random ?? Math.random,
    onRetry: overrides?.onRetry,
    recover: overrides?.recover,
  };
}

/** Upper bound for the ref'd timer that holds the loop during a detach hop. */
const DETACH_HOLD_MS = 60_000;

/** The callback overload of Pool.connect (Parameters picks the last overload). */
type PoolConnectCallback = Parameters<Pool["connect"]>[0];

/**
 * Run `fn` synchronously outside any active AsyncLocalStorage context when a
 * boot-time root snapshot is available (captured in the Nitro dev worker
 * preload before any HTTP request runs).
 */
function runSyncDetached<T>(fn: () => T): T {
  const snapshot = globalThis.__vibeRootAsyncSnapshot;
  return snapshot ? snapshot(fn) : fn();
}

/**
 * Run `fn` outside any active AsyncLocalStorage context (such as TanStack
 * Start's per-request `startOptions` context).
 *
 * Pooled TCP sockets created via `super.connect()` live on the process-wide
 * pool across requests and dev HMR reloads. Under Bun, every `TCPSocket`
 * callback (`open`, `data`, `drain`, `end`, `close`, `error`, `timeout`,
 * `handshake`, `connectError`) captures the active `AsyncContextFrame` at
 * socket creation time, pinning the creating request's `startOptions` ->
 * `start.ts` -> entire old SSR module graph for the socket's lifetime.
 * Uses the synchronous boot-time `AsyncLocalStorage.snapshot()` when present,
 * falling back to a one-shot closed `MessageChannel` otherwise.
 */
export function runDetachedFromAsyncContext<T>(
  fn: () => Promise<T>,
): Promise<T> {
  const snapshot = globalThis.__vibeRootAsyncSnapshot;
  if (snapshot) {
    return snapshot(fn);
  }
  if (typeof MessageChannel !== "function") {
    return fn();
  }
  return new Promise<T>((resolve, reject) => {
    const channel = new MessageChannel();
    // Bun's MessagePort does not keep the event loop alive. Without a ref'd
    // handle the process exits 0 before the message lands whenever nothing
    // else is pending (prod boot f1f703a62d 2026-11-27: the first DB query in
    // deployDbFunctions never ran and `vibe start` exited mid-boot). The timer
    // is cleared on delivery, so it never outlives the hop.
    const holdLoop = setTimeout(() => undefined, DETACH_HOLD_MS);
    channel.port1.addEventListener("message", (): void => {
      clearTimeout(holdLoop);
      channel.port1.close();
      channel.port2.close();
      void fn().then(resolve).catch(reject);
    });
    channel.port1.start();
    channel.port2.postMessage(null);
  });
}

/**
 * pg Pool whose connect() (also used internally by pool.query()) retries
 * transient connect failures. Drizzle calls pool.query() for plain queries and
 * pool.connect() for transactions, so both paths are covered.
 */
export class ResilientPool extends Pool {
  private readonly connectRetry: ConnectRetryOptions;
  private readonly connectionErrors = new WeakMap<PoolClient, Error>();

  constructor(config: PoolConfig, connectRetry: ConnectRetryOptions) {
    super(config);
    this.connectRetry = connectRetry;
    this.on("connect", (client) => {
      // pg-pool removes its idle error listener at checkout, before the
      // query or transaction takes ownership of the client.
      client.on("error", (error: Error) => {
        this.connectionErrors.set(client, error);
      });
    });
  }

  override connect(): Promise<PoolClient>;
  override connect(callback: PoolConnectCallback): void;
  override connect(callback?: PoolConnectCallback): Promise<PoolClient> | void {
    const connected = retryTransientConnect(async () => {
      const client = await (globalThis.__vibeRootAsyncSnapshot ||
      this.idleCount === 0
        ? runDetachedFromAsyncContext(() => super.connect())
        : super.connect());
      const { stream } = client.connection;
      const connectionError =
        this.connectionErrors.get(client) ?? stream.errored;
      if (
        !connectionError &&
        !stream.destroyed &&
        !stream.readableEnded &&
        !stream.writableEnded
      ) {
        // pg-pool installs a fresh `client.release` per acquire; wrap it so
        // its 30s idle timer and `_pulseQueue()` -> `newClient()` never bind
        // to the releasing request's AsyncLocalStorage context.
        const originalRelease = client.release.bind(client);
        client.release = (releaseErr?: Error | boolean): void => {
          runSyncDetached(() => {
            originalRelease(releaseErr);
          });
        };
        return client;
      }
      const error =
        connectionError ??
        Object.assign(new Error("Database socket closed during checkout"), {
          code: "08003",
        });
      client.release(error);
      return Promise.reject(error);
    }, this.connectRetry);
    if (!callback) {
      return connected;
    }
    void (async (): Promise<void> => {
      let client: PoolClient;
      try {
        client = await connected;
      } catch (error) {
        callback(
          error instanceof Error ? error : new Error(String(error)),
          undefined,
          () => undefined,
        );
        return;
      }
      callback(undefined, client, (release?: Error | boolean) => {
        client.release(release);
      });
    })();
  }
}

function clientQueryTimeout(
  configured: number,
  statementTimeoutMs: number,
): number | undefined {
  if (configured === 0) {
    return undefined;
  }
  if (statementTimeoutMs === 0) {
    return configured;
  }
  return Math.max(configured, statementTimeoutMs + QUERY_TIMEOUT_MARGIN_MS);
}

export function buildStandardPoolConfig(opts: StandardPoolOptions): PoolConfig {
  const idleInTx =
    opts.idleInTransactionTimeoutMs ??
    databaseEnv.DATABASE_IDLE_IN_TRANSACTION_TIMEOUT_MS;
  return {
    connectionString: opts.connectionString,
    application_name: resolvePgApplicationName(
      "vibe-app",
      opts.applicationName,
    ),
    // `timestamp` columns hold UTC wall-clock (Drizzle writes Dates as UTC), so
    // `DEFAULT now()` must run in UTC too — a host-local server zone skews
    // default-stamped rows (user messages) by the zone offset.
    // JIT off: our OLTP queries (recursive credit-pool walks over big link
    // tables) cross jit_above_cost on estimates alone and then spend ~400 ms
    // of CPU compiling for a 2 ms execution. That burned 1-2 cores on prod S1
    // and drove the event-loop lag warnings (2026-11-30).
    options: "-c timezone=UTC -c jit=off",
    max: opts.max,
    idleTimeoutMillis: databaseEnv.DATABASE_IDLE_TIMEOUT_MS,
    connectionTimeoutMillis:
      opts.connectionTimeoutMs ?? databaseEnv.DATABASE_CONNECT_TIMEOUT_MS,
    keepAlive: true,
    keepAliveInitialDelayMillis: databaseEnv.DATABASE_KEEPALIVE_DELAY_MS,
    // 0 = off: pg skips falsy startup params, so the server default applies.
    statement_timeout: opts.statementTimeoutMs,
    query_timeout: clientQueryTimeout(
      opts.queryTimeoutMs ?? databaseEnv.DATABASE_QUERY_TIMEOUT_MS,
      opts.statementTimeoutMs,
    ),
    idle_in_transaction_session_timeout: idleInTx === 0 ? undefined : idleInTx,
    maxLifetimeSeconds:
      opts.maxLifetimeSeconds ?? databaseEnv.DATABASE_MAX_LIFETIME_S,
  };
}

/**
 * An idle pooled client whose backend dies (database restart, network drop)
 * emits 'error' on the pool; with no listener Node treats it as an uncaught
 * exception and takes the whole server down. The pool already discards the
 * dead client, so swallowing is the correct handling.
 */
export function guardPool(p: Pool): Pool {
  p.on("error", () => undefined);
  return p;
}

/**
 * Real-Postgres pools additionally:
 * - end clients released with a hung query (client read timeout inside a
 *   transaction, where drizzle releases without an error) before the pool
 *   decides: `end()` marks them ending synchronously, so the pool removes them
 *   instead of handing the wedged socket to the next caller.
 */
function guardStandardPool(p: Pool): Pool {
  guardPool(p);
  observePgPoolCheckouts(p, true);
  return p;
}

/** Track owners of pooled sockets for checkout-timeout diagnostics. */
export function observePgPoolCheckouts(
  p: Pool,
  discardActiveOnRelease = false,
): void {
  globalThis.__vibePgCheckouts ??= new WeakMap();
  const checkouts = new Map<PoolClient, number>();
  globalThis.__vibePgCheckouts.set(p, checkouts);
  p.on("acquire", (client) => {
    checkouts.set(client, performance.now());
    observePgResultDecoding(client);
  });
  p.on("release", (err, client) => {
    checkouts.delete(client);
    if (discardActiveOnRelease && !err && getActivePgQuery(client)) {
      // Callback form: end() never rejects into an unhandled promise here.
      client.end(() => undefined);
    }
  });
  p.on("remove", (client) => {
    checkouts.delete(client);
  });
}

/** Oldest checked-out clients at a timeout, with no SQL text or parameters. */
export function describePgPoolCheckouts(
  p: Pool,
):
  | ({ heldMs: number } & ReturnType<typeof describeActivePgQuery>)[]
  | undefined {
  const checkouts = globalThis.__vibePgCheckouts?.get(p);
  if (!checkouts) {
    return undefined;
  }
  const now = performance.now();
  return [...checkouts.entries()]
    .toSorted(([, a], [, b]) => a - b)
    .slice(0, 4)
    .map(([client, acquiredAt]) => ({
      heldMs: Math.round(now - acquiredAt),
      ...describeActivePgQuery(client),
    }));
}

// ─── Process-wide pool registry ──────────────────────────────────────────────

declare global {
  /**
   * Pools shared by every copy of the database modules in this process. The
   * Next.js build inlines client.ts into several bundle layers, each with its
   * own module instance; globalThis is the one thing they share.
   */
  var __vibePgPools: Map<string, Pool> | undefined;
  var __vibePgCheckouts: WeakMap<Pool, Map<PoolClient, number>> | undefined;
  var __vibeRootAsyncSnapshot:
    | (<TResult>(fn: () => TResult) => TResult)
    | undefined;
}

export const APP_POOL_KEY = "app";
export const LONG_RUNNING_POOL_KEY = "long-running";

function poolRegistry(): Map<string, Pool> {
  globalThis.__vibePgPools ??= new Map();
  return globalThis.__vibePgPools;
}

/**
 * The live pool registered under `key` in this process, or a new one from
 * `create` (registered) when there is none or it was ended.
 */
export function processSharedPool(key: string, create: () => Pool): Pool {
  const registry = poolRegistry();
  const existing = registry.get(key);
  if (existing && !existing.ending && !existing.ended) {
    return existing;
  }
  const created = create();
  registry.set(key, created);
  return created;
}

/** Register `pool` under `key` (replaces the previous one, never ends it). */
export function setProcessSharedPool(key: string, pool: Pool): void {
  poolRegistry().set(key, pool);
}

/** Unregister and return the pool under `key` (null when none). */
export function takeProcessSharedPool(key: string): Pool | null {
  const registry = poolRegistry();
  const existing = registry.get(key) ?? null;
  registry.delete(key);
  return existing;
}

export function createStandardPool(opts: StandardPoolOptions): Pool {
  return guardStandardPool(
    new ResilientPool(
      buildStandardPoolConfig(opts),
      resolveConnectRetryOptions(opts.connectRetry),
    ),
  );
}
