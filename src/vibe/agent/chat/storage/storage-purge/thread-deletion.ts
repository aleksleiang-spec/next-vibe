/**
 * Stored files of deleted threads.
 *
 * Files under `chat-attachments/{threadId}/` (served at
 * /vibe/agent/chat/threads/files/{threadId}/...) are not rows, so the thread
 * delete cascade never reaches them. Every thread delete calls
 * `recordThreadDeletion` inside its transaction (tombstone + purge job commit
 * or roll back with the delete), then `purgeDeletedThreadFiles` after the
 * commit. The storage-purge cron retries whatever the immediate purge missed.
 *
 * Synced copies (REMOTE/<origin>/...) are ordinary rows of this instance:
 * deleting one removes only the files stored here under its id; the origin
 * instance owns and deletes its own copy.
 */

import "server-only";

import { inArray } from "drizzle-orm";
import type { db } from "next-vibe/database";
import type { EndpointLogger } from "next-vibe/logger/types";

import { isUuidCandidate } from "../guest-media-cleanup/selection";
import { deletedThreadNamespaces } from "./db";
import { enqueueStoragePurge } from "./enqueue";
import { StoragePurgeRepository } from "./repository";

type ThreadDeletionDb = Pick<typeof db, "insert">;

/**
 * Queue the files of the deleted threads for deletion and tombstone their
 * namespaces. Call in the transaction that deletes the thread rows; resolves
 * to the purge job id (null when no thread was deleted).
 */
export async function recordThreadDeletion(
  database: ThreadDeletionDb,
  threadIds: readonly string[],
): Promise<string | null> {
  const ids = [...new Set(threadIds.map((id) => id.toLowerCase()))];
  if (ids.length === 0) {
    return null;
  }
  await database
    .insert(deletedThreadNamespaces)
    .values(ids.map((threadId) => ({ threadId })))
    .onConflictDoNothing();
  return enqueueStoragePurge(database, {
    reason: "threadDeletion",
    userId: null,
    leadIds: [],
    threadIds: ids,
  });
}

/**
 * Delete the queued files now (after the delete committed). Fire-and-forget:
 * never throws, failures are logged and retried by the storage-purge cron.
 */
export function purgeDeletedThreadFiles(
  jobId: string | null,
  logger: EndpointLogger,
): void {
  if (!jobId) {
    return;
  }
  void StoragePurgeRepository.runJobsNow([jobId], logger);
}

/** The subset of `threadIds` whose thread was deleted on this instance. */
export async function findDeletedThreadNamespaces(
  database: Pick<typeof db, "select">,
  threadIds: readonly string[],
): Promise<Set<string>> {
  const ids = [
    ...new Set(threadIds.filter(isUuidCandidate).map((id) => id.toLowerCase())),
  ];
  if (ids.length === 0) {
    return new Set();
  }
  const rows = await database
    .select({ threadId: deletedThreadNamespaces.threadId })
    .from(deletedThreadNamespaces)
    .where(inArray(deletedThreadNamespaces.threadId, ids));
  return new Set(rows.map((row) => row.threadId));
}
