/**
 * MidStreamCompactingHandler - Compacts accumulated stepMessages between tool-loop steps.
 *
 * Unlike CompactingHandler (which runs before the main stream and works with DB records),
 * this handler works with ModelMessage[] already in AI SDK format — no DB fetch needed.
 * It is invoked from prepareStep when real API-reported input tokens exceed
 * Math.min(effectiveCompactTrigger, floor(contextWindow * COMPACT_TRIGGER_PERCENTAGE)) —
 * the same effective threshold as pre-stream compacting, applied to real counts instead of estimates.
 */

import "server-only";

import {
  APICallError,
  type ModelMessage,
  RetryError,
  type streamText,
} from "ai";
import { ErrorResponseTypes, fail } from "next-vibe/core/route/response.schema";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import { v4 as uuidv4 } from "uuid";

import type { ChatModelId, ChatModelOption } from "../../models";
import type { AiStreamT } from "../../stream/i18n";
import {
  AbortReason,
  isStreamAbort,
  StreamAbortError,
} from "../core/constants";
import type { ToolExecutionContextImpl } from "../core/stream";
import { estimateModelMessageTokens } from "../core/token-estimator";
import { upstreamConnectionCodes } from "../errors/error-utils";
import { providerErrorTranslationKey } from "../errors/provider-error-key";
import { buildCompactingInstructions, runCompactingLLM } from "./core";
import {
  buildMidStreamCompactedMessages,
  partitionForMidStreamCompacting,
  RECENT_TURNS_TO_KEEP,
  unansweredAfterCompacting,
} from "./mid-stream-partition";

function estimateTokens(message: ModelMessage): number {
  return estimateModelMessageTokens([message]);
}

/** Share of the trigger the verbatim recent tail may use. */
export const MID_STREAM_RECENT_BUDGET_SHARE = 0.4;
/** Share of the trigger the summarized middle must reach before a compacting runs. */
export const MID_STREAM_MIN_MIDDLE_SHARE = 0.25;

export class MidStreamCompactingHandler {
  /**
   * Compact accumulated stepMessages mid-stream between tool-loop steps.
   *
   * Partitions messages into system / middle / recent, summarizes the middle portion,
   * writes a compacting record to DB, and returns the compacted ModelMessage[] for
   * prepareStep to return to the AI SDK.
   *
   * Returns null in two cases:
   * - Nothing to compact (middleTurns empty) — stream continues unchanged, no abort.
   * - Compacting failed — stream is aborted via streamAbortController before returning null.
   *
   * On success returns { messages, compactingMessageId } so the caller can update
   * ctx.currentParentId to the compacting message — maintaining the linked list.
   */
  static async compact(params: {
    stepMessages: ModelMessage[];
    /** The compacting trigger (tokens). Sizes the verbatim tail and the
     *  minimum a compacting must free to be worth a summarizer call. */
    threshold: number;
    ctx: ToolExecutionContextImpl;
    model: ChatModelId;
    modelConfig: ChatModelOption;
    remainingCredits: number;
    skill: string;
    threadId: string;
    isIncognito: boolean;
    userId: string | undefined;
    user: JwtPayloadType;
    providerModel: Parameters<typeof streamText>[0]["model"];
    abortSignal: AbortSignal;
    streamAbortController: AbortController;
    logger: EndpointLogger;
    t: AiStreamT;
  }): Promise<{
    messages: ModelMessage[];
    compactingMessageId: string;
  } | null> {
    const {
      stepMessages,
      ctx,
      model,
      modelConfig,
      skill,
      threadId,
      userId,
      user,
      providerModel,
      abortSignal,
      streamAbortController,
      logger,
      t,
    } = params;

    // Partition: system / head (task prompt + its tool results) / middle
    // (summarized) / recent (verbatim) - see mid-stream-partition.ts.
    const partition = partitionForMidStreamCompacting(stepMessages, {
      recentTokenBudget: Math.floor(
        params.threshold * MID_STREAM_RECENT_BUDGET_SHARE,
      ),
      estimateTokens,
    });
    const { systemMessages, head, priorSummaries, middleTurns, recentTurns } =
      partition;

    // Nothing to compact — token pressure comes from system messages or a single huge
    // recent turn, neither of which we can safely summarize. Continue without compacting.
    if (middleTurns.length === 0) {
      logger.debug(
        "[MidStreamCompacting] No middle turns to compact - skipping",
        {
          headCount: head.length,
          recentTurnsCount: recentTurns.length,
          recentTurnsToKeep: RECENT_TURNS_TO_KEEP,
        },
      );
      return null;
    }

    // A summarizer call that frees almost nothing is pure cost: the next step
    // crosses the trigger again and pays for another one (prod 2026-12-04:
    // 22 compactings in one 32-step turn, ~72 credits on top of the turn).
    // Wait until the middle holds enough to make the summary worth it.
    const middleTokens = middleTurns.reduce(
      (sum, message) => sum + estimateTokens(message),
      0,
    );
    const minMiddleTokens = Math.floor(
      params.threshold * MID_STREAM_MIN_MIDDLE_SHARE,
    );
    if (middleTokens < minMiddleTokens) {
      logger.debug(
        "[MidStreamCompacting] Middle turns too small to be worth a summary - skipping",
        {
          middleTokens,
          minMiddleTokens,
          middleTurnsCount: middleTurns.length,
          recentTurnsCount: recentTurns.length,
          priorSummaryCount: priorSummaries.length,
        },
      );
      return null;
    }

    // Safety net: if the boundary walk left middleTurns ending on an assistant with
    // open tool calls (no matching tool result in middleTurns), skip compacting rather
    // than sending an invalid prompt to the LLM (AI_InvalidPromptError).
    const lastMiddle = middleTurns.at(-1);
    if (
      lastMiddle?.role === "assistant" &&
      Array.isArray(lastMiddle.content) &&
      lastMiddle.content.some((part) => part.type === "tool-call")
    ) {
      logger.warn(
        "[MidStreamCompacting] Skipping — middleTurns ends on assistant with open tool calls",
        {
          middleTurnsCount: middleTurns.length,
          recentTurnsCount: recentTurns.length,
        },
      );
      return null;
    }

    // Never hand the SDK a compacted prompt with a tool call missing its
    // result (AI_MissingToolResultsError kills the turn): skip instead.
    const unanswered = unansweredAfterCompacting(partition);
    if (unanswered.length > 0) {
      logger.error(
        "[MidStreamCompacting] Skipping - compacted prompt would leave tool calls without a result",
        {
          threadId,
          headCount: head.length,
          middleTurnsCount: middleTurns.length,
          recentTurnsCount: recentTurns.length,
          unansweredToolCalls: unanswered.slice(0, 5).map((call) => ({
            toolCallId: call.toolCallId,
            toolName: call.toolName,
            closedBy: call.closedBy,
          })),
        },
      );
      return null;
    }

    const compactingMessageId = uuidv4();
    const compactingSequenceId = uuidv4();
    const createdAt = new Date();

    logger.debug("[MidStreamCompacting] Starting mid-stream compacting", {
      threadId,
      totalMessages: stepMessages.length,
      systemMessageCount: systemMessages.length,
      middleTurnsCount: middleTurns.length,
      recentTurnsCount: recentTurns.length,
      compactingMessageId,
    });

    // Write compacting record to DB + emit SSE so the UI shows the compacting
    // bubble. The compacting node must sit on the CURRENT turn's tip so the
    // next assistant chains through it (pendingQueueParentId, set by the
    // caller). ctx parent fields are unreliable at the step boundary: at step
    // 0→1 currentParentId still holds the user message's PARENT (not the user
    // message), which would make the compacting node a sibling of the user
    // message and orphan it. Resolve the thread's newest committed message
    // from the DB — the unambiguous current leaf in every step.
    const pendingTail = [...ctx.pendingToolMessages.values()].at(-1);
    let compactingParentId = pendingTail?.messageId ?? ctx.currentParentId;
    if (!pendingTail) {
      const { db } = await import("next-vibe/database");
      const { chatMessages } = await import("../../../chat/db");
      const { eq, desc } = await import("drizzle-orm");
      const [dbLeaf] = await db
        .select({ id: chatMessages.id })
        .from(chatMessages)
        .where(eq(chatMessages.threadId, threadId))
        .orderBy(desc(chatMessages.createdAt))
        .limit(1);
      if (dbLeaf) {
        compactingParentId = dbLeaf.id;
      }
    }
    await ctx.dbWriter.emitCompactingMessageCreated({
      messageId: compactingMessageId,
      threadId,
      parentId: compactingParentId,
      sequenceId: compactingSequenceId,
      model,
      skill: skill || null,
      userId,
      messagesToCompact: [],
      createdAt,
      containsMediaReferences: false,
    });

    // The summarizer sees the original task prompt too (it stays verbatim in
    // the compacted context): without it the middle turns open on a bare
    // assistant tool call and the summary claimed "no user request was made".
    const compactingMessages: ModelMessage[] = [
      ...systemMessages,
      ...head,
      ...priorSummaries,
      ...middleTurns,
      {
        role: "user" as const,
        content: buildCompactingInstructions(),
      },
    ];

    const outcome = await runCompactingLLM({
      compactingMessages,
      providerModel,
      modelConfig,
      remainingCredits: params.remainingCredits,
      model,
      compactingMessageId,
      threadId,
      messagesToCompact: [],
      user,
      abortSignal,
      ctx,
      logger,
    });

    if (outcome.status === "input-context-exceeded") {
      const message = t("errors.compactingStreamErrorExpensive", {
        tokens: outcome.inputTokens.toString(),
      });
      await ctx.dbWriter.emitCompactingFailed({
        messageId: compactingMessageId,
        errorMessage: message,
      });
      ctx.dbWriter.emitError(
        fail({ message, errorType: ErrorResponseTypes.BAD_REQUEST }),
        compactingMessageId,
      );
      streamAbortController.abort(
        new StreamAbortError(AbortReason.CONTEXT_WINDOW_GUARD),
      );
      return null;
    }

    if (outcome.status === "input-unaffordable") {
      await ctx.dbWriter.emitCompactingFailed({
        messageId: compactingMessageId,
        errorMessage: t("errors.insufficientCredits"),
      });
      return null;
    }

    // Empty summary is worse than no compacting — it would erase context.
    if (outcome.status === "empty") {
      const {
        inputTokens,
        outputTokens,
        reasoningTokens,
        reasoningChars,
        finishReason,
      } = outcome;
      const diagnostics = {
        inputTokens,
        outputTokens,
        reasoningTokens,
        finishReason,
        model,
        streamFailureEvidence: {
          compactionInputMessages: compactingMessages.length,
          attemptedCompactedTurns: middleTurns.length,
          originalContextRetained: true,
          reasoningChars,
        },
      };
      if (outputTokens > 0) {
        // The token totals can be estimates. Preserve the observed reasoning
        // count separately from usage and continue with the original context.
        // Skip compacting and continue stream with original messages — safer than aborting.
        logger.warn(
          "[MidStreamCompacting] No summary text after model output - skipping compacting",
          diagnostics,
        );
        await ctx.dbWriter.emitCompactingFailed({
          messageId: compactingMessageId,
          errorMessage: "Compacting model returned no summary text",
        });
        return null;
      }
      logger.error(
        "[MidStreamCompacting] LLM produced no text output - treating as compacting failure",
        diagnostics,
      );
      await MidStreamCompactingHandler.handleFailure({
        compactingMessageId,
        errorMessage: "Compacting LLM produced no text output",
        ctx,
        streamAbortController,
        t,
      });
      return null;
    }

    if (outcome.status === "stream-error") {
      const errorObj = outcome.error;
      const retryError = RetryError.isInstance(errorObj) ? errorObj : null;
      const lastAttempt = retryError?.lastError ?? errorObj;
      const upstreamError = APICallError.isInstance(lastAttempt)
        ? lastAttempt
        : null;
      const reason = abortSignal.reason;
      const parentAbort =
        reason instanceof Error && isStreamAbort(reason) ? reason : null;
      logger.error("[MidStreamCompacting] Stream error part", errorObj, {
        model,
        apiProvider: modelConfig.apiProvider,
        providerModel: modelConfig.providerModel,
        streamFailureEvidence: {
          threadId,
          compactingMessageId,
          parentStep: ctx.tokenStepCount,
          middleTurnsCount: middleTurns.length,
          recentTurnsCount: recentTurns.length,
          lastMiddleRole: middleTurns.at(-1)?.role,
          firstRecentRole: recentTurns.at(0)?.role,
          parentAborted: abortSignal.aborted,
          parentAbortReason: parentAbort?.reason ?? null,
          parentCancelSource: parentAbort?.cancelSource ?? null,
          upstreamStatus: upstreamError?.statusCode ?? null,
          upstreamRetryable: upstreamError?.isRetryable ?? null,
          upstreamReason: providerErrorTranslationKey(
            upstreamError?.responseBody ?? errorObj.message,
            upstreamError?.statusCode,
          ),
          upstreamConnectionCodes: upstreamConnectionCodes(upstreamError),
          requestAttempts: retryError?.errors.length ?? null,
          retryTermination: retryError?.reason ?? null,
        },
      });
      // Don't call handleFailure if the outer abort signal is already set —
      // that means the main stream was cancelled by the user, not by us.
      if (!abortSignal.aborted) {
        await MidStreamCompactingHandler.handleFailure({
          compactingMessageId,
          errorMessage: errorObj.message,
          ctx,
          streamAbortController,
          t,
        });
      } else {
        await ctx.dbWriter.emitCompactingFailed({
          messageId: compactingMessageId,
          errorMessage: errorObj.message,
        });
      }
      return null;
    }

    if (outcome.status === "exception") {
      const errorObj = outcome.error;

      // If the outer abort signal fired, this is a user cancellation — don't emit a
      // compacting error on top of it, just mark the compacting message as failed quietly.
      if (abortSignal.aborted) {
        logger.debug(
          "[MidStreamCompacting] Compacting interrupted by stream abort",
          {
            compactingMessageId,
          },
        );
        await ctx.dbWriter.emitCompactingFailed({
          messageId: compactingMessageId,
          errorMessage: "Interrupted",
        });
        return null;
      }

      const upstreamError = APICallError.isInstance(errorObj) ? errorObj : null;
      logger.error("[MidStreamCompacting] Compacting failed", errorObj, {
        model,
        apiProvider: modelConfig.apiProvider,
        providerModel: modelConfig.providerModel,
        streamFailureEvidence: {
          threadId,
          compactingMessageId,
          systemMessageCount: systemMessages.length,
          headCount: head.length,
          middleTurnsCount: middleTurns.length,
          recentTurnsCount: recentTurns.length,
          upstreamStatus: upstreamError?.statusCode,
          upstreamRetryable: upstreamError?.isRetryable,
          upstreamResponseBytes: upstreamError?.responseBody?.length,
          upstreamReason:
            providerErrorTranslationKey(upstreamError?.responseBody ?? null) ??
            providerErrorTranslationKey(errorObj.message),
          upstreamCauseName:
            errorObj.cause instanceof Error ? errorObj.cause.name : null,
        },
      });
      await MidStreamCompactingHandler.handleFailure({
        compactingMessageId,
        errorMessage: errorObj.message,
        ctx,
        streamAbortController,
        t,
      });
      return null;
    }

    const { compactedSummary } = outcome;

    // A clean finish-less stream can still supply its summary. An interrupted
    // or blank summary cannot replace the middle turns.
    if (outcome.status === "no-finish") {
      if (outcome.interruption === "outer-stream") {
        await ctx.dbWriter.emitCompactingFailed({
          messageId: compactingMessageId,
          errorMessage: "Interrupted",
        });
        return null;
      }
      if (outcome.interruption !== null || compactedSummary.trim() === "") {
        logger.warn(
          outcome.interruption === null
            ? "[MidStreamCompacting] Stream ended without finish part and no summary"
            : "[MidStreamCompacting] Summarizer stream interrupted before finish",
          { interruption: outcome.interruption, ...outcome.diagnostics },
        );
        await MidStreamCompactingHandler.handleFailure({
          compactingMessageId,
          errorMessage:
            outcome.interruption === "compacting-deadline"
              ? "Compacting summary request timed out"
              : "Stream ended before producing a complete summary",
          ctx,
          streamAbortController,
          t,
          messageKey: "errors.compactingException",
        });
        return null;
      }
      await ctx.dbWriter.emitCompactingDone({
        messageId: compactingMessageId,
        threadId,
        content: compactedSummary,
        inputTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        uncachedInputTokens: 0,
        model,
        messagesToCompact: [],
        user,
        creditCost: 0,
      });
    }

    // Build the compacted message array for the SDK.
    // Structure: system messages → original user task (always preserved) →
    //            summary of middle turns → recent turns verbatim.
    const compacted = buildMidStreamCompactedMessages(
      partition,
      compactedSummary,
    );

    logger.debug("[MidStreamCompacting] Compacting complete", {
      compactingMessageId,
      originalMessageCount: stepMessages.length,
      compactedMessageCount: compacted.length,
      summaryLength: compactedSummary.length,
    });

    return { messages: compacted, compactingMessageId };
  }

  private static async handleFailure(params: {
    compactingMessageId: string;
    errorMessage: string;
    ctx: ToolExecutionContextImpl;
    streamAbortController: AbortController;
    t: AiStreamT;
    messageKey?: "errors.compactingException";
  }): Promise<void> {
    const { compactingMessageId, errorMessage, ctx, streamAbortController, t } =
      params;

    await ctx.dbWriter.emitCompactingFailed({
      messageId: compactingMessageId,
      errorMessage,
    });

    // Error message is a child of the compacting bubble so it appears inline
    // in the thread beneath the failed compacting, not as an orphaned root message.
    ctx.dbWriter.emitError(
      fail({
        message: t(params.messageKey ?? "errors.compactingStreamError"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      }),
      compactingMessageId,
    );

    streamAbortController.abort(
      new StreamAbortError(AbortReason.CONTEXT_WINDOW_GUARD),
    );
  }
}
