import { describe, expect, it, mock } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import type { FileListOptions, FileMetadata } from "../../chat/storage/index";

const logger = createEndpointLogger(false, defaultLocale);

const staleDate = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000);
const freshDate = new Date(Date.now() - 1 * 24 * 60 * 60 * 1000);

const observed: { signal: AbortSignal | undefined } = { signal: undefined };
const deletedIds: string[] = [];
let filesToReturn: FileMetadata[] = [];
let onDeleteHook: ((id: string) => void) | undefined;

mock.module("../../chat/storage/index", () => ({
  getStorageAdapter: () => ({
    listFilesByThread: async (
      _threadId: string,
      options?: FileListOptions,
    ): Promise<FileMetadata[]> => {
      observed.signal = options?.signal;
      return filesToReturn;
    },
    deleteFile: async (id: string): Promise<void> => {
      deletedIds.push(id);
      onDeleteHook?.(id);
    },
  }),
}));

describe("UrlCacheCleanupRepository", () => {
  it("yields timer turns between deletions and stops cleanly on abortSignal", async () => {
    const { UrlCacheCleanupRepository } = await import("./repository");
    const controller = new AbortController();

    observed.signal = undefined;
    deletedIds.length = 0;
    filesToReturn = [
      {
        id: "stale-1",
        filename: "stale-1.json",
        originalFilename: "stale-1.json",
        mimeType: "application/json",
        size: 100,
        uploadedAt: staleDate,
        threadId: "url-fetch-cache",
      },
      {
        id: "stale-2",
        filename: "stale-2.json",
        originalFilename: "stale-2.json",
        mimeType: "application/json",
        size: 100,
        uploadedAt: staleDate,
        threadId: "url-fetch-cache",
      },
      {
        id: "stale-3",
        filename: "stale-3.json",
        originalFilename: "stale-3.json",
        mimeType: "application/json",
        size: 100,
        uploadedAt: staleDate,
        threadId: "url-fetch-cache",
      },
      {
        id: "fresh-1",
        filename: "fresh-1.json",
        originalFilename: "fresh-1.json",
        mimeType: "application/json",
        size: 100,
        uploadedAt: freshDate,
        threadId: "url-fetch-cache",
      },
    ];

    let timerTicksDuringRun = 0;
    onDeleteHook = (id) => {
      if (id === "stale-1") {
        setTimeout(() => {
          timerTicksDuringRun++;
        }, 0);
      }
      if (id === "stale-2") {
        controller.abort();
      }
    };

    const result = await UrlCacheCleanupRepository.cleanup(
      logger,
      controller.signal,
    );

    expect(result.success).toBe(true);
    expect(observed.signal === controller.signal).toBe(true);
    // Stopped before stale-3 after aborting on stale-2
    expect(deletedIds).toEqual(["stale-1", "stale-2"]);
    // A timer scheduled during stale-1 ran before stale-2 completed
    expect(timerTicksDuringRun).toBe(1);
    if (result.success) {
      expect(result.data.deletedCount).toBe(2);
      expect(result.data.totalScanned).toBe(4);
    }
  });
});
