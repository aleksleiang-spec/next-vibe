/**
 * Persists OpenRouter generation attempts (provider_generation_attempts).
 * Called from the fetch layer; never blocks or fails the request.
 */

import "server-only";

import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { EndpointLogger } from "next-vibe/logger/types";

import { ApiProvider } from "../../models/models";
import {
  type GenerationAttemptRecord,
  type GenerationAttemptRecorder,
  OpenRouterGenerationAttempts,
} from "../providers/openrouter/generation-attempts";
import {
  PROVIDER_ATTEMPT_JITTER_MS,
  PROVIDER_ATTEMPT_SETTLE_DELAY_MS,
} from "./constants";
import {
  type NewProviderGenerationAttempt,
  providerGenerationAttempts,
} from "./db";

/** First time the task may look at an attempt: settle delay + jitter. */
export function firstLookupAt(
  from: Date,
  random: () => number = Math.random,
): Date {
  return new Date(
    from.getTime() +
      PROVIDER_ATTEMPT_SETTLE_DELAY_MS +
      Math.floor(random() * PROVIDER_ATTEMPT_JITTER_MS),
  );
}

/** The row an attempt record maps to. */
export function attemptRow(
  record: Readonly<GenerationAttemptRecord>,
  random: () => number = Math.random,
): NewProviderGenerationAttempt {
  const costKnown = record.reportedCostUsd !== null;
  return {
    id: record.id,
    apiProvider: ApiProvider.OPENROUTER,
    generationId: record.generationId,
    modelId: record.modelId,
    providerModel: record.providerModel,
    upstreamProvider: record.upstreamProvider,
    threadId: record.threadId,
    messageId: record.messageId,
    attempt: record.attempt,
    httpStatus: record.httpStatus,
    endedBy: record.endedBy,
    finishReason: record.finishReason,
    reportedCostUsd: record.reportedCostUsd,
    providerCostUsd: record.reportedCostUsd,
    costSource: costKnown ? "stream-usage" : null,
    // Without an id there is nothing to look up or to match in the ledger.
    lookupState: record.generationId ? "pending" : "no-id",
    settledAt: record.generationId || !record.endedAt ? null : record.endedAt,
    nextLookupAt: firstLookupAt(record.endedAt ?? record.startedAt, random),
    startedAt: record.startedAt,
    endedAt: record.endedAt,
  };
}

export function createDbGenerationAttemptRecorder(
  logger: EndpointLogger,
): GenerationAttemptRecorder {
  const write = async (
    stage: "started" | "ended",
    record: Readonly<GenerationAttemptRecord>,
  ): Promise<void> => {
    const row = attemptRow(record);
    try {
      await db
        .insert(providerGenerationAttempts)
        .values(row)
        .onConflictDoUpdate({
          target: providerGenerationAttempts.id,
          set: {
            generationId: row.generationId,
            upstreamProvider: row.upstreamProvider,
            endedBy: row.endedBy,
            finishReason: row.finishReason,
            reportedCostUsd: row.reportedCostUsd,
            providerCostUsd: row.providerCostUsd,
            costSource: row.costSource,
            lookupState: row.lookupState,
            settledAt: row.settledAt,
            nextLookupAt: row.nextLookupAt,
            endedAt: row.endedAt,
          },
        });
    } catch (error) {
      logger.error(
        "[ProviderCosts] Failed to record an OpenRouter generation attempt",
        {
          stage,
          generationId: record.generationId,
          attempt: record.attempt,
          httpStatus: record.httpStatus,
          endedBy: record.endedBy,
          reportedCostUsd: record.reportedCostUsd,
          error: parseError(error).message,
        },
      );
    }
  };
  return {
    started: (record) => write("started", record),
    ended: (record) => write("ended", record),
  };
}

/**
 * Fetch for one OpenRouter media or embedding operation (image, video job,
 * music, embedding): every billed call through it is recorded like a chat
 * attempt, with its generation id and reported cost. Pass it only to the
 * provider call; downloads and other hosts pass through untouched.
 */
export function trackOpenRouterFetch(
  fetchImpl: typeof globalThis.fetch,
  options: {
    logger: EndpointLogger;
    /** Our model id (image/video/music/embedding model). */
    modelId: string;
    threadId?: string;
    messageId?: string;
  },
): typeof globalThis.fetch {
  return new OpenRouterGenerationAttempts({
    recorder: createDbGenerationAttemptRecorder(options.logger),
    modelId: options.modelId,
    context: () => ({
      threadId: options.threadId,
      messageId: options.messageId,
    }),
  }).scope(fetchImpl);
}
