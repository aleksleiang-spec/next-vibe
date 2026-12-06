export const THREAD_ORPHAN_SWEEP_TASK_ID = "thread-orphan-sweep";

/** Untracked files must be at least this old (in-flight tool runs, retries). */
export const THREAD_ORPHAN_MIN_AGE_DAYS = 14;

/** Orphaned namespaces emptied per run; the rest waits for the next run. */
export const THREAD_ORPHAN_MAX_NAMESPACES = 200;

/** Namespaces resolved against the DB per query. */
export const THREAD_ORPHAN_LOOKUP_CHUNK = 100;

/** Files deleted between short pauses, to keep S3 request bursts small. */
export const THREAD_ORPHAN_DELETE_CHUNK = 25;
export const THREAD_ORPHAN_PAUSE_MS = 200;

/**
 * Every node runs thread-delete tombstones since this moment (r1204p, both
 * nodes live 2026-12-04 23:07 UTC, plus a margin). An untracked namespace (no
 * thread row, no tombstone) with files from before it can be a chat deleted
 * before tombstones existed; files from after it are standalone tool runs.
 */
export const THREAD_TOMBSTONES_LIVE_AT = new Date("2026-12-04T23:15:00.000Z");
