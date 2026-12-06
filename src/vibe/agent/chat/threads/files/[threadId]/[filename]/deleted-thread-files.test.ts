/**
 * Deleting a chat thread (or its folder) deletes its stored media (privacy report
 * 2026-12-04): after the delete the file is gone from storage and the old
 * direct URL is refused, even for a file a still-running tool writes into the
 * deleted thread's namespace afterwards. Threads deleted before tombstones
 * existed leave an untracked namespace: its account files are refused once
 * they are past the standalone grace window, unless Studio or /v1 points there.
 * Runs against the Atlas dev DB and storage (`vibe dev`).
 */

import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import { eq, inArray, sql } from "drizzle-orm";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { createEndpointLogger } from "next-vibe/logger/server";
import { sendTestRequest } from "next-vibe/tooling/testing/testing-suite/send-test-request";

import { studioGenerations } from "../../../../../media-studio/db";
import folderEndpoints from "../../../../folders/subfolders/[subFolderId]/definition";
import { getStorageAdapter } from "../../../../storage";
import {
  deletedThreadNamespaces,
  storagePurgeJobs,
} from "../../../../storage/storage-purge/db";
import {
  createE2EUser,
  deleteE2EUser,
  type E2EAccount,
  type SeededFile,
  seedFolder,
  seedThread,
  seedThreadFile,
  TINY_PNG,
} from "../../../../testing/e2e-seed";
import threadByIdEndpoints from "../../../[threadId]/definition";
import { ChatFileRepository } from "./repository";

const logger = createEndpointLogger(false, defaultLocale);
const IMAGE = { name: "generated-image.png", mimeType: "image/png", bytes: TINY_PNG };

async function waitForFileGone(file: SeededFile, threadId: string): Promise<boolean> {
  const storage = getStorageAdapter();
  for (let attempt = 0; attempt < 50; attempt++) {
    if (!(await storage.getFileMetadata(file.fileId, threadId))) {
      return true;
    }
    await Bun.sleep(100);
  }
  return false;
}

describe("deleted thread media", () => {
  let owner: E2EAccount;
  let threadId: string;
  let folderThreadId: string;
  let folderToDelete: string;
  const leftovers: SeededFile[] = [];

  beforeAll(async () => {
    owner = await createE2EUser(
      `e2e-thread-media-${crypto.randomUUID().slice(0, 8)}@example.invalid`,
    );
    threadId = await seedThread(owner, {
      rootFolderId: DefaultFolderId.PRIVATE,
      title: `thread media ${Date.now()}`,
    });
    const folderId = await seedFolder(
      owner,
      DefaultFolderId.PRIVATE,
      `thread media folder ${Date.now()}`,
    );
    folderThreadId = await seedThread(owner, {
      rootFolderId: DefaultFolderId.PRIVATE,
      folderId,
      title: `thread media in folder ${Date.now()}`,
    });
    folderToDelete = folderId;
  });

  afterAll(async () => {
    for (const file of leftovers) {
      await file.remove().catch(() => undefined);
    }
    await db
      .delete(deletedThreadNamespaces)
      .where(
        inArray(deletedThreadNamespaces.threadId, [threadId, folderThreadId]),
      );
    // Completed purge jobs keep only counts (no ids); drop a pending one.
    await db
      .delete(storagePurgeJobs)
      .where(
        sql`${storagePurgeJobs.threadIds} @> ${JSON.stringify([threadId])}::jsonb OR ${storagePurgeJobs.threadIds} @> ${JSON.stringify([folderThreadId])}::jsonb`,
      );
    await deleteE2EUser(owner);
  });

  it("removes the thread's files and refuses their URLs after the delete", async () => {
    const file = await seedThreadFile(owner, threadId, IMAGE);
    leftovers.push(file);
    const urlPathParams = { threadId, filename: file.filename };

    expect(
      await ChatFileRepository.getFileSource(urlPathParams, owner.user, logger, defaultLocale),
    ).not.toBeNull();

    const deleted = await sendTestRequest({
      endpoint: threadByIdEndpoints.DELETE,
      urlPathParams: { threadId },
      data: { rootFolderId: DefaultFolderId.PRIVATE },
      user: owner.user,
      toolExecutionContext: undefined,
    });
    expect(deleted.success, JSON.stringify(deleted)).toBe(true);

    expect(await waitForFileGone(file, threadId)).toBe(true);
    expect(
      await ChatFileRepository.getFileSource(urlPathParams, owner.user, logger, defaultLocale),
    ).toBeNull();
  });

  it("refuses a file written into the deleted thread afterwards", async () => {
    // A tool that was still running when the thread went writes one more file.
    const late = await seedThreadFile(owner, threadId, IMAGE);
    leftovers.push(late);

    expect(
      await ChatFileRepository.getFileSource(
        { threadId, filename: late.filename },
        owner.user,
        logger,
        defaultLocale,
      ),
    ).toBeNull();
  });

  it("refuses old account files of a thread deleted before tombstones existed", async () => {
    // No thread row and no tombstone: what a chat deleted before tombstones
    // went live (2026-12-04 23:07 UTC) left.
    const goneThreadId = crypto.randomUUID();
    const file = await seedThreadFile(owner, goneThreadId, IMAGE);
    leftovers.push(file);
    const params = { threadId: goneThreadId, filename: file.filename };

    // A thread-less file from after tombstones went live is a standalone
    // tool result: still served.
    expect(
      await ChatFileRepository.getFileSource(params, owner.user, logger, defaultLocale),
    ).not.toBeNull();

    const storage = getStorageAdapter();
    const metadata = await storage.getFileMetadata(file.fileId, goneThreadId);
    expect(metadata).not.toBeNull();
    if (!metadata) {
      return;
    }
    // Prod 2026-12-05: a chat deleted on the morning of 2026-12-04. Its files
    // were less than a day old when the user checked and must still be refused.
    await storage.writeFileMetadata({
      ...metadata,
      uploadedAt: new Date("2026-12-04T07:10:40.152Z"),
    });
    expect(
      await ChatFileRepository.getFileSource(params, owner.user, logger, defaultLocale),
    ).toBeNull();

    // A Studio result that points into the namespace keeps it served.
    const [studioRow] = await db
      .insert(studioGenerations)
      .values({
        userId: owner.user.id,
        kind: "image",
        model: "test",
        title: "orphan reference",
        status: "completed",
        url: file.url,
      })
      .returning({ id: studioGenerations.id });
    try {
      expect(
        await ChatFileRepository.getFileSource(params, owner.user, logger, defaultLocale),
      ).not.toBeNull();
    } finally {
      if (studioRow) {
        await db.delete(studioGenerations).where(eq(studioGenerations.id, studioRow.id));
      }
    }
  });

  it("deleting a folder removes the files of the threads inside it", async () => {
    const file = await seedThreadFile(owner, folderThreadId, IMAGE);
    leftovers.push(file);

    const deleted = await sendTestRequest({
      endpoint: folderEndpoints.DELETE,
      urlPathParams: { subFolderId: folderToDelete },
      user: owner.user,
      toolExecutionContext: undefined,
    });
    expect(deleted.success, JSON.stringify(deleted)).toBe(true);

    expect(await waitForFileGone(file, folderThreadId)).toBe(true);
    expect(
      await ChatFileRepository.getFileSource(
        { threadId: folderThreadId, filename: file.filename },
        owner.user,
        logger,
        defaultLocale,
      ),
    ).toBeNull();
  });
});
