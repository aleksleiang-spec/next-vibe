/**
 * URL Cache Cleanup Repository
 * Deletes stale URL fetch cache files older than RETENTION_DAYS.
 * Uses StorageAdapter - works transparently with S3 or local filesystem.
 */

import "server-only";

import type { ResponseType } from "next-vibe/core/route/response.schema";
import { success } from "next-vibe/core/route/response.schema";
import type { EndpointLogger } from "next-vibe/logger/types";

import { getStorageAdapter } from "../../chat/storage/index";
import type { UrlCacheCleanupPostResponseOutput } from "./definition";

const CACHE_THREAD_ID = "url-fetch-cache";
const RETENTION_DAYS = 7;
const RETENTION_MS = RETENTION_DAYS * 24 * 60 * 60 * 1000;

function yieldEventLoopTurn(): Promise<void> {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, 0);
  });
}

export class UrlCacheCleanupRepository {
  static async cleanup(
    logger: EndpointLogger,
    abortSignal?: AbortSignal,
  ): Promise<ResponseType<UrlCacheCleanupPostResponseOutput>> {
    const cutoff = new Date(Date.now() - RETENTION_MS);

    logger.debug(
      `Cleaning URL cache files older than ${cutoff.toISOString()} (${RETENTION_DAYS} days)`,
    );

    const adapter = getStorageAdapter();
    const allFiles = await adapter.listFilesByThread(CACHE_THREAD_ID, {
      signal: abortSignal,
    });

    let deletedCount = 0;
    const totalScanned = allFiles.length;

    for (const metadata of allFiles) {
      if (abortSignal?.aborted) {
        break;
      }
      if (metadata.uploadedAt < cutoff) {
        if (deletedCount > 0) {
          await yieldEventLoopTurn();
        }
        await adapter.deleteFile(metadata.id, CACHE_THREAD_ID);
        deletedCount++;
      }
    }

    if (deletedCount > 0) {
      logger.info(
        `Cleaned up ${deletedCount} stale URL cache files (scanned ${totalScanned})`,
      );
    } else {
      logger.debug(
        `No stale URL cache files to clean up (scanned ${totalScanned})`,
      );
    }

    return success({
      deletedCount,
      totalScanned,
      retentionDays: RETENTION_DAYS,
    });
  }
}
