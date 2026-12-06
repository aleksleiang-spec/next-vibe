/**
 * Thread orphan sweep against an in-memory DB and a fake storage:
 * - a dry run counts orphans and deletes nothing,
 * - the default run deletes only tombstoned namespaces (deleted threads),
 * - an opt-in run also deletes untracked namespaces,
 * - stored threads, incognito (lead-owned), unowned, referenced and recent
 *   namespaces (Studio results, cloned voice clips) always survive.
 */
import { randomUUID } from "node:crypto";

import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, expect, mock, test } from "bun:test";
import { drizzle } from "drizzle-orm/pglite";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import type { FileMetadata } from "../index";

const pg = new PGlite();
const fixtureDb = drizzle(pg);
const logger = createEndpointLogger(false, defaultLocale);

const user = randomUUID();
const old = new Date("2026-01-01T00:00:00Z");

const storedThread = randomUUID();
const deletedThread = randomUUID();
const untracked = randomUUID();
const incognito = randomUUID();
const studio = randomUUID();
const voiceClip = randomUUID();
const recent = randomUUID();
const screenshots = randomUUID();

function makeFile(threadId: string, owner: Partial<FileMetadata>): FileMetadata {
  const id = randomUUID();
  return {
    id,
    threadId,
    filename: `${id}.png`,
    originalFilename: "x.png",
    mimeType: "image/png",
    size: 100,
    uploadedAt: old,
    ...owner,
  };
}

const keepers = [
  makeFile(storedThread, { uploadedBy: user }),
  makeFile(incognito, { leadId: randomUUID() }),
  makeFile(studio, { uploadedBy: user }),
  makeFile(voiceClip, { uploadedBy: user }),
  makeFile(recent, { uploadedBy: user, uploadedAt: new Date() }),
  makeFile(screenshots, {}),
  makeFile("url-fetch-cache", {}),
];
const lateUpload = makeFile(deletedThread, { leadId: randomUUID(), uploadedAt: new Date() });
const deletedThreadFile = makeFile(deletedThread, { uploadedBy: user });
const untrackedFile = makeFile(untracked, { uploadedBy: user });
const untrackedFile2 = makeFile(randomUUID(), { uploadedBy: user });
const stored = new Map<string, FileMetadata>(
  [...keepers, lateUpload, deletedThreadFile, untrackedFile, untrackedFile2].map((f) => [f.id, f]),
);

mock.module("next-vibe/database", () => ({ db: fixtureDb }));
mock.module("../index", () => ({
  getStorageAdapter: () => ({
    listThreadIds: async () => [...new Set([...stored.values()].map((f) => f.threadId))],
    listFilesByThread: async (threadId: string) => [...stored.values()].filter((f) => f.threadId === threadId),
    deleteFileContent: async () => undefined,
    deleteFileMetadata: async (file: FileMetadata) => {
      stored.delete(file.id);
    },
  }),
}));

let run: typeof import("./repository").ThreadOrphanSweepRepository.run;
const request = { dryRun: false, includeUntracked: false, minAgeDays: 14, maxNamespaces: 200 };

beforeAll(async () => {
  ({ run } = (await import("./repository")).ThreadOrphanSweepRepository);
  await pg.exec(`
    CREATE TABLE chat_threads (id uuid PRIMARY KEY);
    CREATE TABLE deleted_thread_namespaces (
      thread_id uuid PRIMARY KEY,
      deleted_at timestamp NOT NULL DEFAULT now()
    );
    CREATE TABLE studio_generations (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), url text);
    CREATE TABLE v1_media_jobs (id text PRIMARY KEY, result_url text);
    CREATE TABLE custom_voices (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), sample_url text NOT NULL);
    INSERT INTO chat_threads (id) VALUES ('${storedThread}');
    INSERT INTO deleted_thread_namespaces (thread_id) VALUES ('${deletedThread}');
    INSERT INTO studio_generations (url) VALUES ('/api/en-GLOBAL/vibe/agent/chat/threads/files/${studio}/a.png');
    INSERT INTO custom_voices (sample_url) VALUES ('/api/en-GLOBAL/vibe/agent/chat/threads/files/${voiceClip}/voice.mp3');
  `);
});

afterAll(async () => {
  await pg.close();
});

test("a dry run counts orphans and deletes nothing", async () => {
  const result = await run({ ...request, dryRun: true }, undefined, logger, defaultLocale);
  expect(result.success).toBe(true);
  if (!result.success) {
    return;
  }
  expect(result.data.storedThreads).toBe(1);
  expect(result.data.tombstonedOrphans).toBe(1);
  expect(result.data.untrackedOrphans).toBe(2);
  expect(result.data.filesMatched).toBe(4);
  expect(result.data.filesDeleted).toBe(0);
  expect(stored.size).toBe(11);
});

test("the default run empties only deleted threads' namespaces", async () => {
  const result = await run(request, undefined, logger, defaultLocale);
  expect(result.success).toBe(true);
  if (!result.success) {
    return;
  }
  expect(result.data.namespacesDeleted).toBe(1);
  expect(result.data.filesDeleted).toBe(2);
  expect(stored.has(deletedThreadFile.id)).toBe(false);
  expect(stored.has(lateUpload.id)).toBe(false);
  expect(stored.has(untrackedFile.id)).toBe(true);
  expect(stored.has(untrackedFile2.id)).toBe(true);
});

test("an opt-in run deletes untracked namespaces up to the batch limit", async () => {
  const result = await run({ ...request, includeUntracked: true, maxNamespaces: 1 }, undefined, logger, defaultLocale);
  expect(result.success).toBe(true);
  if (!result.success) {
    return;
  }
  expect(result.data.namespacesDeleted).toBe(1);
  expect(result.data.limitReached).toBe(true);
  expect(stored.has(untrackedFile.id) !== stored.has(untrackedFile2.id)).toBe(true);

  const rest = await run({ ...request, includeUntracked: true }, undefined, logger, defaultLocale);
  expect(rest.success && rest.data.filesDeleted).toBe(1);
  expect([...stored.values()]).toEqual(keepers);

  const idle = await run({ ...request, includeUntracked: true }, undefined, logger, defaultLocale);
  expect(idle.success && idle.data.filesMatched).toBe(0);
  expect([...stored.values()]).toEqual(keepers);
});
