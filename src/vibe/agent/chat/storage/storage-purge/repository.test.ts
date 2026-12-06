/**
 * Storage purge worker against an in-memory DB and a fake storage:
 * - deletes the files of every pending job (thread namespace, uploader, lead)
 *   and leaves all other files alone,
 * - a failed delete keeps the job pending with its owner ids for the retry,
 * - a completed job keeps only counts (owner ids cleared),
 * - dry runs delete nothing and change no job.
 */
import { randomUUID } from "node:crypto";

import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, expect, mock, test } from "bun:test";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/pglite";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import type { FileMetadata } from "../index";
import { storagePurgeJobs } from "./db";
import { enqueueStoragePurge } from "./enqueue";

const pg = new PGlite();
const fixtureDb = drizzle(pg);
const logger = createEndpointLogger(false, defaultLocale);

const user = randomUUID();
const lead = randomUUID();
const ownThread = randomUUID();
const studioNamespace = randomUUID();
const otherNamespace = randomUUID();

function makeFile(threadId: string, owner: Partial<FileMetadata>): FileMetadata {
  const id = randomUUID();
  return {
    id,
    threadId,
    filename: `${id}.png`,
    originalFilename: "x.png",
    mimeType: "image/png",
    size: 100,
    uploadedAt: new Date("2026-01-01T00:00:00Z"),
    ...owner,
  };
}

const inOwnThread = makeFile(ownThread, {});
const uploadedElsewhere = makeFile(studioNamespace, { uploadedBy: user });
const leadFile = makeFile(otherNamespace, { leadId: lead });
const flaky = makeFile(otherNamespace, { uploadedBy: user });
const strangers = [
  makeFile(otherNamespace, { uploadedBy: randomUUID() }),
  makeFile(studioNamespace, { leadId: randomUUID() }),
  makeFile(otherNamespace, {}),
];
const stored = new Map<string, FileMetadata>(
  [inOwnThread, uploadedElsewhere, leadFile, flaky, ...strangers].map((f) => [
    f.id,
    f,
  ]),
);
let flakyFails = true;

mock.module("next-vibe/database", () => ({ db: fixtureDb }));
mock.module("../index", () => ({
  getStorageAdapter: () => ({
    listThreadIds: async () => [studioNamespace, otherNamespace],
    listFilesByThread: async (threadId: string) =>
      [...stored.values()].filter((f) => f.threadId === threadId),
    deleteFileContent: async (file: FileMetadata) => {
      if (file.id === flaky.id && flakyFails) {
        return Promise.reject(new Error("fixture storage unavailable"));
      }
    },
    deleteFileMetadata: async (file: FileMetadata) => {
      stored.delete(file.id);
    },
  }),
}));

let run: typeof import("./repository").StoragePurgeRepository.run;
// The app's db handle, mocked to the in-memory fixture above.
let appDb: typeof import("next-vibe/database").db;
let jobId: string;

beforeAll(async () => {
  ({ run } = (await import("./repository")).StoragePurgeRepository);
  ({ db: appDb } = await import("next-vibe/database"));
  await pg.exec(`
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
  `);
  jobId =
    (await enqueueStoragePurge(appDb, {
      reason: "accountDeletion",
      userId: user,
      leadIds: [lead.toUpperCase()],
      threadIds: [ownThread],
    })) ?? "";
});

afterAll(async () => {
  await pg.close();
});

async function job(): Promise<typeof storagePurgeJobs.$inferSelect | undefined> {
  const [row] = await fixtureDb
    .select()
    .from(storagePurgeJobs)
    .where(eq(storagePurgeJobs.id, jobId));
  return row;
}

test("an empty enqueue is a no-op", async () => {
  expect(
    await enqueueStoragePurge(appDb, {
      reason: "leadRetention",
      userId: null,
      leadIds: [],
      threadIds: [],
    }),
  ).toBeNull();
});

test("dry run counts the owned files and deletes nothing", async () => {
  const result = await run({ dryRun: true }, undefined, logger, defaultLocale);
  expect(result.success).toBe(true);
  if (!result.success) {
    return;
  }
  expect(result.data.pendingJobs).toBe(1);
  expect(result.data.filesMatched).toBe(4);
  expect(result.data.filesDeleted).toBe(0);
  expect(stored.size).toBe(7);
  expect((await job())?.attempts).toBe(0);
});

test("a failed delete keeps the job pending with its owners", async () => {
  const result = await run({ dryRun: false }, undefined, logger, defaultLocale);
  expect(result.success).toBe(true);
  if (!result.success) {
    return;
  }
  expect(result.data.filesDeleted).toBe(3);
  expect(result.data.failed).toBe(1);
  expect(result.data.completedJobs).toBe(0);
  expect(stored.has(flaky.id)).toBe(true);
  for (const stranger of strangers) {
    expect(stored.has(stranger.id)).toBe(true);
  }
  const row = await job();
  expect(row?.status).toBe("pending");
  expect(row?.userId).toBe(user);
  expect(row?.leadIds).toEqual([lead]);
  expect(row?.attempts).toBe(1);
  expect(row?.lastError).toContain("fixture storage unavailable");
});

test("the retry finishes the job and keeps only counts", async () => {
  flakyFails = false;
  const result = await run({ dryRun: false }, undefined, logger, defaultLocale);
  expect(result.success).toBe(true);
  if (!result.success) {
    return;
  }
  expect(result.data.completedJobs).toBe(1);
  expect([...stored.values()]).toEqual(strangers);
  const row = await job();
  expect(row?.status).toBe("completed");
  expect(row?.userId).toBeNull();
  expect(row?.leadIds).toEqual([]);
  expect(row?.threadIds).toEqual([]);
  expect(row?.filesDeleted).toBe(4);
  expect(row?.bytesDeleted).toBe(400);
  expect(row?.completedAt).not.toBeNull();

  const idle = await run({ dryRun: false }, undefined, logger, defaultLocale);
  expect(idle.success && idle.data.pendingJobs).toBe(0);
});
