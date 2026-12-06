/**
 * Thread deletion removes the thread's stored files: the delete transaction
 * tombstones the namespace and queues a purge job; the immediate purge after
 * the commit deletes only that namespace's files (no bucket-wide scan) and
 * completes the job. A failed delete leaves the job pending for the cron.
 */
import { randomUUID } from "node:crypto";

import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, expect, mock, test } from "bun:test";
import { eq, inArray } from "drizzle-orm";
import { pgTable, uuid } from "drizzle-orm/pg-core";
import { drizzle } from "drizzle-orm/pglite";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import type { FileMetadata } from "../index";
import { deletedThreadNamespaces, storagePurgeJobs } from "./db";

const pg = new PGlite();
const fixtureDb = drizzle(pg);
const logger = createEndpointLogger(false, defaultLocale);
const threads = pgTable("chat_threads", { id: uuid("id").primaryKey() });

const deletedThread = randomUUID();
const otherThread = randomUUID();
const flakyThread = randomUUID();

function makeFile(threadId: string): FileMetadata {
  const id = randomUUID();
  return {
    id,
    threadId,
    filename: `${id}.webp`,
    originalFilename: "generated-image.webp",
    mimeType: "image/webp",
    size: 10,
    uploadedAt: new Date(),
    uploadedBy: randomUUID(),
  };
}

const deletedFiles = [makeFile(deletedThread), makeFile(deletedThread)];
const otherFile = makeFile(otherThread);
const flakyFile = makeFile(flakyThread);
const stored = new Map<string, FileMetadata>(
  [...deletedFiles, otherFile, flakyFile].map((f) => [f.id, f]),
);
let fullScans = 0;

mock.module("next-vibe/database", () => ({ db: fixtureDb }));
mock.module("../index", () => ({
  getStorageAdapter: () => ({
    listThreadIds: async () => {
      fullScans++;
      return [deletedThread, otherThread, flakyThread];
    },
    listFilesByThread: async (threadId: string) =>
      [...stored.values()].filter((f) => f.threadId === threadId),
    deleteFileContent: async (file: FileMetadata) => {
      if (file.id === flakyFile.id) {
        return Promise.reject(new Error("fixture storage unavailable"));
      }
    },
    deleteFileMetadata: async (file: FileMetadata) => {
      stored.delete(file.id);
    },
  }),
}));

let recordThreadDeletion: typeof import("./thread-deletion").recordThreadDeletion;
let findDeletedThreadNamespaces: typeof import("./thread-deletion").findDeletedThreadNamespaces;
let runJobsNow: typeof import("./repository").StoragePurgeRepository.runJobsNow;
// The app's db handle, mocked to the in-memory fixture above.
let appDb: typeof import("next-vibe/database").db;

beforeAll(async () => {
  ({ recordThreadDeletion, findDeletedThreadNamespaces } = await import("./thread-deletion"));
  ({ runJobsNow } = (await import("./repository")).StoragePurgeRepository);
  ({ db: appDb } = await import("next-vibe/database"));
  await pg.exec(`
    CREATE TABLE chat_threads (id uuid PRIMARY KEY);
    CREATE TABLE deleted_thread_namespaces (
      thread_id uuid PRIMARY KEY,
      deleted_at timestamp NOT NULL DEFAULT now()
    );
    CREATE TABLE storage_purge_jobs (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      reason text NOT NULL,
      status text NOT NULL DEFAULT 'pending',
      user_id uuid,
      lead_ids jsonb NOT NULL DEFAULT '[]',
      thread_ids jsonb NOT NULL DEFAULT '[]',
      attempts integer NOT NULL DEFAULT 0,
      files_deleted integer NOT NULL DEFAULT 0,
      bytes_deleted bigint NOT NULL DEFAULT 0,
      last_error text,
      created_at timestamp NOT NULL DEFAULT now(),
      updated_at timestamp NOT NULL DEFAULT now(),
      completed_at timestamp
    );
    INSERT INTO chat_threads (id) VALUES ('${deletedThread}'), ('${otherThread}'), ('${flakyThread}');
  `);
});

afterAll(async () => {
  await pg.close();
});

/** What the thread delete paths do (they run both steps in one transaction). */
async function deleteThreads(ids: string[]): Promise<string | null> {
  const rows = await fixtureDb
    .delete(threads)
    .where(inArray(threads.id, ids))
    .returning({ id: threads.id });
  return recordThreadDeletion(
    appDb,
    rows.map((row) => row.id),
  );
}

async function jobRow(id: string): Promise<typeof storagePurgeJobs.$inferSelect | undefined> {
  const [row] = await fixtureDb.select().from(storagePurgeJobs).where(eq(storagePurgeJobs.id, id));
  return row;
}

test("no deleted thread means no tombstone and no job", async () => {
  expect(await deleteThreads([randomUUID()])).toBeNull();
  expect(await fixtureDb.select().from(deletedThreadNamespaces)).toEqual([]);
});

test("deleting a thread deletes its files right after the commit", async () => {
  const jobId = await deleteThreads([deletedThread]);
  expect(jobId).not.toBeNull();
  if (!jobId) {
    return;
  }
  expect((await jobRow(jobId))?.reason).toBe("threadDeletion");
  expect(await findDeletedThreadNamespaces(appDb, [deletedThread.toUpperCase(), otherThread, "url-fetch-cache"])).toEqual(
    new Set([deletedThread]),
  );

  await runJobsNow([jobId], logger);

  for (const file of deletedFiles) {
    expect(stored.has(file.id)).toBe(false);
  }
  expect(stored.has(otherFile.id)).toBe(true);
  expect(fullScans).toBe(0);
  const row = await jobRow(jobId);
  expect(row?.status).toBe("completed");
  expect(row?.filesDeleted).toBe(2);
  expect(row?.threadIds).toEqual([]);
  // The tombstone outlives the job: the file route keeps refusing the namespace.
  expect(await findDeletedThreadNamespaces(appDb, [deletedThread])).toEqual(new Set([deletedThread]));
});

test("a failed delete is logged and stays pending for the cron", async () => {
  const jobId = await deleteThreads([flakyThread]);
  if (!jobId) {
    expect(jobId).not.toBeNull();
    return;
  }
  await runJobsNow([jobId], logger);
  const row = await jobRow(jobId);
  expect(row?.status).toBe("pending");
  expect(row?.threadIds).toEqual([flakyThread]);
  expect(row?.lastError).toContain("fixture storage unavailable");
  expect(stored.has(flakyFile.id)).toBe(true);
});
