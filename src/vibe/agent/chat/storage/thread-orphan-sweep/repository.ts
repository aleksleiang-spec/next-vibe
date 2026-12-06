/**
 * Thread orphan sweep.
 *
 * Finds `chat-attachments/{threadId}/` namespaces whose thread no longer
 * exists and deletes their files (see selection.ts for the verdicts). Thread
 * deletes purge their files right away and through storage-purge; this sweep
 * catches what those miss: files a still-running tool wrote after the delete
 * (tombstoned namespaces) and, when a run opts in, the files of threads
 * deleted before thread deletes removed files (untracked namespaces).
 * Deletes are idempotent; a run stops after `maxNamespaces` deletions.
 */

import "server-only";

import { inArray } from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { EndpointLogger } from "next-vibe/logger/types";

import { chatThreads } from "../../db";
import {
  type FileMetadata,
  getStorageAdapter,
  type StorageAdapter,
} from "../index";
import { isSafeStoredFile } from "../storage-purge/selection";
import { findDeletedThreadNamespaces } from "../storage-purge/thread-deletion";
import {
  THREAD_ORPHAN_DELETE_CHUNK,
  THREAD_ORPHAN_LOOKUP_CHUNK,
  THREAD_ORPHAN_PAUSE_MS,
} from "./constants";
import type {
  ThreadOrphanSweepPostRequestOutput,
  ThreadOrphanSweepPostResponseOutput,
} from "./definition";
import { scopedTranslation } from "./i18n";
import { findReferencedNamespaces } from "./references";
import {
  classifyNamespace,
  isThreadNamespaceCandidate,
  orphanCutoff,
  OrphanVerdict,
} from "./selection";

interface DeleteState {
  deletedSincePause: number;
}

function yieldEventLoopTurn(): Promise<void> {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, 0);
  });
}

export class ThreadOrphanSweepRepository {
  static async run(
    data: ThreadOrphanSweepPostRequestOutput,
    abortSignal: AbortSignal | undefined,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<ThreadOrphanSweepPostResponseOutput>> {
    const { t } = scopedTranslation.scopedT(locale);
    const start = Date.now();
    try {
      const result = await ThreadOrphanSweepRepository.sweep(
        data,
        abortSignal,
        logger,
      );
      result.executionTimeMs = Date.now() - start;
      logger.info("[ThreadOrphanSweep] Finished", {
        dryRun: data.dryRun,
        includeUntracked: data.includeUntracked,
        ...result,
      });
      return success(result);
    } catch (error) {
      const parsed = parseError(error);
      logger.error("[ThreadOrphanSweep] Sweep failed", parsed);
      return fail({
        message: t("errors.failed", { error: parsed.message }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  private static async sweep(
    data: ThreadOrphanSweepPostRequestOutput,
    abortSignal: AbortSignal | undefined,
    logger: EndpointLogger,
  ): Promise<ThreadOrphanSweepPostResponseOutput> {
    const result: ThreadOrphanSweepPostResponseOutput = {
      namespacesScanned: 0,
      storedThreads: 0,
      tombstonedOrphans: 0,
      untrackedOrphans: 0,
      skipped: 0,
      filesMatched: 0,
      bytesMatched: 0,
      namespacesDeleted: 0,
      filesDeleted: 0,
      bytesDeleted: 0,
      failed: 0,
      limitReached: false,
      scanComplete: false,
      executionTimeMs: 0,
    };
    const cutoff = orphanCutoff(new Date(), data.minAgeDays);
    const adapter = getStorageAdapter();
    // Storage keys keep their case; DB lookups compare lowercase ids.
    const namespaces = [
      ...new Set(
        (await adapter.listThreadIds(abortSignal)).filter(
          isThreadNamespaceCandidate,
        ),
      ),
    ];
    const state: DeleteState = { deletedSincePause: 0 };

    for (
      let offset = 0;
      offset < namespaces.length;
      offset += THREAD_ORPHAN_LOOKUP_CHUNK
    ) {
      if (abortSignal?.aborted) {
        break;
      }
      if (offset > 0) {
        await yieldEventLoopTurn();
      }
      const chunk = namespaces.slice(
        offset,
        offset + THREAD_ORPHAN_LOOKUP_CHUNK,
      );
      const ids = chunk.map((namespace) => namespace.toLowerCase());
      const storedThreadIds = new Set(
        (
          await db
            .select({ id: chatThreads.id })
            .from(chatThreads)
            .where(inArray(chatThreads.id, ids))
        ).map((row) => row.id.toLowerCase()),
      );
      const threadless = ids.filter((id) => !storedThreadIds.has(id));
      const tombstonedIds = await findDeletedThreadNamespaces(db, threadless);
      const referencedIds = await findReferencedNamespaces(
        threadless.filter((id) => !tombstonedIds.has(id)),
      );

      for (const namespace of chunk) {
        if (abortSignal?.aborted) {
          break;
        }
        result.namespacesScanned++;
        if (storedThreadIds.has(namespace.toLowerCase())) {
          result.storedThreads++;
          continue;
        }
        await yieldEventLoopTurn();
        const files = await adapter.listFilesByThread(namespace, {
          strict: true,
          signal: abortSignal,
        });
        const verdict = classifyNamespace({
          namespace,
          files,
          storedThreadIds,
          tombstonedIds,
          referencedIds,
          cutoff,
        });
        if (verdict === OrphanVerdict.TOMBSTONED) {
          result.tombstonedOrphans++;
        } else if (verdict === OrphanVerdict.UNTRACKED) {
          result.untrackedOrphans++;
        } else {
          result.skipped++;
          continue;
        }
        const safeFiles = files.filter((file) =>
          isSafeStoredFile(file, namespace),
        );
        result.filesMatched += safeFiles.length;
        result.bytesMatched += safeFiles.reduce(
          (sum, file) =>
            sum + (Number.isSafeInteger(file.size) ? file.size : 0),
          0,
        );
        const deletable =
          verdict === OrphanVerdict.TOMBSTONED || data.includeUntracked;
        if (data.dryRun || !deletable) {
          continue;
        }
        if (result.namespacesDeleted >= data.maxNamespaces) {
          result.limitReached = true;
          continue;
        }
        result.namespacesDeleted++;
        await ThreadOrphanSweepRepository.deleteFiles(
          adapter,
          safeFiles,
          verdict,
          state,
          result,
          abortSignal,
          logger,
        );
      }
    }
    result.scanComplete = !abortSignal?.aborted;
    return result;
  }

  /** Content first: a lost metadata delete leaves a listable, retryable file. */
  private static async deleteFiles(
    adapter: StorageAdapter,
    files: FileMetadata[],
    verdict: string,
    state: DeleteState,
    result: ThreadOrphanSweepPostResponseOutput,
    abortSignal: AbortSignal | undefined,
    logger: EndpointLogger,
  ): Promise<void> {
    for (const file of files) {
      if (abortSignal?.aborted) {
        return;
      }
      if (state.deletedSincePause >= THREAD_ORPHAN_DELETE_CHUNK) {
        state.deletedSincePause = 0;
        await new Promise<void>((resolve) => {
          setTimeout(resolve, THREAD_ORPHAN_PAUSE_MS);
        });
      }
      state.deletedSincePause++;
      const timeout = AbortSignal.timeout(10_000);
      const deleteError = await adapter
        .deleteFileContent(
          file,
          abortSignal ? AbortSignal.any([abortSignal, timeout]) : timeout,
        )
        .then(() => adapter.deleteFileMetadata(file))
        .then(() => null)
        .catch((error: Error) => parseError(error).message);
      if (deleteError === null) {
        result.filesDeleted++;
        result.bytesDeleted += Number.isSafeInteger(file.size) ? file.size : 0;
      } else {
        result.failed++;
        logger.error("[ThreadOrphanSweep] Delete failed", {
          verdict,
          fileId: file.id,
          threadId: file.threadId,
          error: deleteError,
        });
      }
    }
  }
}
