export const STORAGE_PURGE_TASK_ID = "storage-purge";

export const StoragePurgeReasonDB = [
  "accountDeletion",
  "leadRetention",
  "threadDeletion",
] as const;
export type StoragePurgeReason = (typeof StoragePurgeReasonDB)[number];

export const StoragePurgeStatusDB = ["pending", "completed"] as const;
export type StoragePurgeStatus = (typeof StoragePurgeStatusDB)[number];

/** Pending jobs handled per run; the rest waits for the next run. */
export const STORAGE_PURGE_JOB_BATCH = 50;

/** Files deleted between short pauses, to keep S3 request bursts small. */
export const STORAGE_PURGE_DELETE_CHUNK = 25;
export const STORAGE_PURGE_PAUSE_MS = 200;
