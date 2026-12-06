/**
 * AI Stream errors — every stream-error path in one place: the no-dbWriter
 * ErrorRouter, setup/stream-creation error emitters, the mid-stream error
 * catch handler, and the graceful abort handler.
 */

import "server-only";

import { APICallError, type JSONValue, type ModelMessage, RetryError } from "ai";
import { DrizzleQueryError, eq } from "drizzle-orm";
import {
  type ErrorResponseType,
  ErrorResponseTypes,
  fail,
} from "next-vibe/core/route/response.schema";
import { db } from "next-vibe/database";
import { databaseFailureDiagnostics } from "next-vibe/database/error-diagnostics";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { CoreTool } from "next-vibe/platforms/ai/tools-loader";

import type { UsageUpstreamCost } from "@/credits/db";

import type { DefaultFolderId } from "../../../../core/execution-context";
import { chatThreads } from "../../../chat/db";
import { ChatMessageRole, ThreadStreamingState } from "../../../chat/enum";
import { findDeletedThreadNamespaces } from "../../../chat/storage/storage-purge/thread-deletion";
import { createMessagesEmitter } from "../../../chat/threads/[threadId]/messages/emitter";
import { MessagesRepository } from "../../../chat/threads/[threadId]/messages/repository";
import { ApiProvider, upstreamCostToCredits } from "../../../models/models";
import type { ChatModelId, ChatModelOption } from "../../models";
import type { AiStreamPostRequestOutput } from "../../stream/definition";
import type { AiStreamT, AiStreamTranslationKey } from "../../stream/i18n";
import {
  AbortReason,
  isProviderTimeoutAbort,
  isStreamAbort,
  REPETITION_LOOP_FINISH_REASON,
  type StreamAbortError,
  StreamErrorType,
} from "../core/constants";
import { buildSseMessageRow } from "../core/db-writer/sse-row";
import { restorePendingToolMessage } from "../core/db-writer/tools";
import type { MessageDbWriter } from "../core/message-db-writer";
import type { ToolExecutionContextImpl } from "../core/stream";
import { clearStreamingState } from "../core/stream";
import { estimateTokensFromContext } from "../core/token-estimator";
import {
  billsUpstreamCost,
  type CutOffStepEstimate,
  estimateCutOffStepCost,
} from "../loop/token-accumulator";
import { abortInterruptionMessage } from "./abort-message";
import {
  CUT_OFF_COST_LATE_RETRY_DELAYS_MS,
  type CutOffCostResult,
  type CutOffCostUnavailableReason,
  reconcileCutOffStepCost,
} from "./cut-off-cost";
import { serializeError, upstreamDisconnectCode } from "./error-utils";
import {
  explicitUpstreamHttpStatus,
  providerErrorTranslationKey,
} from "./provider-error-key";

/**
 * ErrorRouter — the one no-dbWriter error-emit path.
 *
 * Pre- and post-stream error surfaces (setup failures, outer-catch stream
 * creation failures) have no ToolExecutionContextImpl / dbWriter yet, so they persist via
 * MessagesRepository + emit one `message-created` ERROR directly. This collapses
 * that duplicated persist+emit into a single routine with one decision tree:
 *   - never persist for incognito threads (WS-only — client stores it),
 *   - never persist credit errors (transient validation, not thread state),
 *   - skip silently if the thread row doesn't exist yet,
 *   - always WS-emit so every client sees the error.
 *
 * Mid-stream errors (which DO have a dbWriter) go through StreamErrorHandler and
 * are out of scope here.
 */
class ErrorRouter {
  /**
   * Persist (when eligible) and WS-emit a single ERROR message to a thread.
   * Best-effort: a DB or emit failure is logged, never thrown.
   */
  static async route(params: {
    threadId: string;
    parentId: string | null;
    content: string;
    errorType: string;
    stage: "setup" | "stream-creation";
    rootFolderId: DefaultFolderId;
    user: JwtPayloadType;
    /** True only for authenticated users whose thread row may already exist. */
    persist: boolean;
    logger: EndpointLogger;
    cronTaskId?: string;
    cronCreditReason?: string;
  }): Promise<void> {
    const {
      threadId,
      parentId,
      content,
      errorType,
      rootFolderId,
      user,
      persist,
      logger,
    } = params;
    const errorMessageId = crypto.randomUUID();
    logger.info("AI stream error bubble created", {
      errorMessageId,
      threadId,
      parentId,
      streamErrorType: errorType,
      stage: params.stage,
      rootFolderId,
      willPersist: persist,
      ...(params.cronTaskId ? { cronTaskId: params.cronTaskId } : {}),
      ...(params.cronCreditReason
        ? { creditRefusalReason: params.cronCreditReason }
        : {}),
    });
    try {
      if (persist) {
        try {
          await MessagesRepository.createErrorMessage({
            messageId: errorMessageId,
            threadId,
            content,
            errorType,
            parentId,
            user,
            sequenceId: null,
            logger,
          });
        } catch (dbErr) {
          // Thread may not exist in DB yet (new thread, failed before creation).
          // Still emit via WS so the client can display the error.
          logger.debug(
            "[AiStream] Could not persist error message to DB (thread may not exist yet)",
            {
              threadId,
              error: dbErr instanceof Error ? dbErr.message : String(dbErr),
            },
          );
        }
      }
      const emit = createMessagesEmitter(logger, user, {
        threadId,
        rootFolderId,
      });
      emit("message-created", {
        responseData: {
          streamingState: ThreadStreamingState.IDLE,
          messages: [
            buildSseMessageRow({
              id: errorMessageId,
              threadId,
              role: ChatMessageRole.ERROR,
              content,
              parentId,
              authorId: "id" in user ? (user.id ?? null) : null,
              errorType,
            }),
          ],
        },
      });
    } catch (emitErr) {
      logger.warn("[AiStream] Failed to emit error message to thread", {
        threadId,
        parentId,
        error: emitErr instanceof Error ? emitErr.message : String(emitErr),
        cause:
          emitErr instanceof Error && emitErr.cause instanceof Error
            ? emitErr.cause.message
            : undefined,
      });
    }
  }
}
/**
 * Emit a setup-phase failure to the chat thread. Setup failures (insufficient
 * credits, bad model, …) should surface as error bubbles, not silently fail.
 * Persists for non-incognito, non-credit-error authenticated threads; always
 * WS-emits via the ErrorRouter. Best-effort.
 */
export async function emitSetupError(params: {
  setupResult: ErrorResponseType;
  data: AiStreamPostRequestOutput;
  user: JwtPayloadType;
  logger: EndpointLogger;
  cronTaskId?: string;
}): Promise<void> {
  const { setupResult, data, user, logger, cronTaskId } = params;
  const threadId = data.threadId;
  if (!(threadId && !user.isPublic && "id" in user)) {
    return;
  }
  const isIncognito = data.rootFolderId === "incognito";
  // Credit errors (FORBIDDEN / PAYMENT_REQUIRED) must never be stored in DB —
  // they are transient validation failures, not persistent thread state.
  const isPaymentRequired =
    setupResult.errorType?.errorCode ===
    ErrorResponseTypes.PAYMENT_REQUIRED.errorCode;
  const isCreditError =
    isPaymentRequired ||
    setupResult.errorType?.errorCode === ErrorResponseTypes.FORBIDDEN.errorCode;
  await ErrorRouter.route({
    threadId,
    stage: "setup",
    // Chain as child of the previous branch tip. Do NOT use userMessageId — the
    // user message is not persisted yet at setup time (invalid parent FK).
    parentId: data.parentMessageId || null,
    content: serializeError(setupResult),
    errorType: setupResult.errorType
      ? `${setupResult.errorType.errorCode}`
      : "SETUP_ERROR",
    rootFolderId: data.rootFolderId,
    user,
    persist: !isIncognito && !isCreditError,
    logger,
    cronTaskId,
    cronCreditReason:
      cronTaskId && isPaymentRequired ? setupResult.message : undefined,
  });
}

/**
 * Emit an outer-catch stream-creation failure to the thread so the user always
 * sees what went wrong. Chains as child of the last written message so it never
 * creates a sibling branch. Persists for non-incognito authenticated threads;
 * always WS-emits. Best-effort.
 */
export async function emitStreamCreationError(params: {
  errorThreadId: string | undefined;
  errorParentId: string | null;
  data: AiStreamPostRequestOutput;
  user: JwtPayloadType;
  userId: string | undefined;
  isIncognito: boolean;
  aiStreamT: AiStreamT;
  logger: EndpointLogger;
}): Promise<void> {
  const {
    errorThreadId,
    errorParentId,
    data,
    user,
    userId,
    isIncognito,
    aiStreamT,
    logger,
  } = params;
  if (!errorThreadId) {
    return;
  }
  await ErrorRouter.route({
    threadId: errorThreadId,
    stage: "stream-creation",
    parentId: errorParentId,
    content: aiStreamT("route.errors.streamCreationFailed"),
    errorType: StreamErrorType.STREAM_ERROR,
    rootFolderId: data.rootFolderId,
    user,
    persist: !isIncognito && Boolean(userId),
    logger,
  });
}
/**
 * StreamErrorCatchHandler - Handles errors during stream execution
 */

export class StreamErrorCatchHandler {
  /**
   * Handle errors caught during stream execution
   */
  static async handleError(params: {
    error: Error | JSONValue;
    ctx: ToolExecutionContextImpl;
    model: ChatModelId;
    modelConfig: Pick<ChatModelOption, "apiProvider" | "providerModel">;
    threadId: string;
    user: JwtPayloadType;
    logger: EndpointLogger;
    t: AiStreamT;
  }): Promise<void> {
    const { error, ctx, model, threadId, user, logger, t } = params;

    // Note: Abort errors are handled inline in loop.ts.
    // This handler only receives non-abort errors.

    try {
      if (
        error instanceof Error &&
        isStreamAbort(error) &&
        error.reason === AbortReason.STREAM_TIMEOUT
      ) {
        await TimeoutErrorHandler.handleTimeout({
          model,
          threadId,
          user,
          lastParentId: ctx.lastParentId,
          lastSequenceId: ctx.lastSequenceId,
          dbWriter: ctx.dbWriter,
          logger,
          t,
        });
      } else {
        await StreamErrorHandler.handleStreamError({
          error: error instanceof Error ? error : (error as JSONValue),
          model,
          modelConfig: params.modelConfig,
          providerErrorText: ctx.lastProviderErrorText,
          streamFailureEvidence: {
            streamRunId: ctx.streamRunId ?? null,
            providerRequestIds: ctx.providerJobIds.filter((id) =>
              /^[a-z0-9_.:-]{1,128}$/i.test(id),
            ),
            streamedChars: ctx.currentAssistantContent.length,
            completedSteps: ctx.tokenStepCount,
            finishFailure: ctx.providerFailureFinishReason,
          },
          threadId,
          user,
          lastParentId: ctx.lastParentId,
          lastSequenceId: ctx.lastSequenceId,
          dbWriter: ctx.dbWriter,
          logger,
          t,
        });
      }
    } catch (emitErr) {
      // Error message emission failed (e.g. DB write error).
      // SSE was already enqueued before the DB write, so the client likely
      // saw the error. Log and continue so cleanup always runs.
      logger.error(
        "[AI Stream] Failed to emit error message during error handling",
        {
          ...(emitErr instanceof DrizzleQueryError
            ? { databaseFailure: databaseFailureDiagnostics(emitErr) }
            : {
                error: emitErr instanceof Error ? emitErr.message : String(emitErr),
              }),
          threadId,
        },
      );
    } finally {
      await clearStreamingState(threadId, logger, user, ctx.streamRunId);
      ctx.cleanup();
    }
  }
}
/**
 * AbortErrorHandler - Handles graceful stream abort errors
 */

/**
 * A cut-off step billed by estimate, one log class per cause (the error log
 * groups by message), so a broken lookup never hides behind a by-design one.
 */
const CUT_OFF_ESTIMATE_MESSAGES: Record<CutOffCostUnavailableReason, string> = {
  "provider-has-no-cost-lookup":
    "[AI Stream] Upstream cost missing for cut-off step - provider has no per-request cost lookup, billing estimate",
  "no-generation-id":
    "[AI Stream] Upstream cost missing for cut-off step - no generation id streamed before the cut, billing estimate",
  "lookup-disabled-outside-production":
    "[AI Stream] Upstream cost missing for cut-off step - generation lookup disabled outside production, billing estimate",
  "no-api-key":
    "[AI Stream] Upstream cost missing for cut-off step - no OpenRouter API key for the generation lookup, billing estimate",
  "stats-not-ready":
    "[AI Stream] Upstream cost missing for cut-off step - generation stats not ready within the lookup window, billing estimate",
  "lookup-failed":
    "[AI Stream] Upstream cost missing for cut-off step - generation stats lookup failed, billing estimate",
};

/** Cost metadata for a cut-off step so the ledger records invoice vs estimate. */
export function resolveCutOffUpstreamCost(params: {
  modelConfig: Pick<ChatModelOption, "apiProvider" | "creditCost">;
  costResult: CutOffCostResult | null;
  stepEstimate: Pick<CutOffStepEstimate, "estimatedUsd">;
  billsCutOffStep: boolean;
}): UsageUpstreamCost | undefined {
  const { modelConfig, costResult, stepEstimate, billsCutOffStep } = params;
  if (
    costResult?.kind === "reconciled" &&
    typeof modelConfig.creditCost !== "number"
  ) {
    return {
      upstreamCostUsd: costResult.costUsd,
      fallbackCostUsd: 0,
      upstreamProvider: costResult.upstreamProvider,
      billingBasis: "upstream_cost",
    };
  }
  if (!billsCutOffStep || modelConfig.apiProvider === ApiProvider.UNBOTTLED) {
    return undefined;
  }
  return {
    upstreamCostUsd: 0,
    fallbackCostUsd: stepEstimate.estimatedUsd,
    upstreamProvider: null,
    billingBasis: "token_price",
  };
}

/**
 * OpenRouter writes a cancelled generation's stats only once the upstream
 * endpoint has stopped, which can take longer than the stop path's ~5 s
 * lookup (prod 2026-12-04/06: Sonnet, Kimi stops, five 404s each). The stop
 * bills the estimate right away; this second lookup runs off the stop path
 * with longer waits and records the provider's real cost next to the billed
 * estimate (the ledger row carries the same generation id as providerJobId).
 * Only a generation that never reports keeps the "stats not ready" warning.
 */
export async function lateCutOffCostLookup(params: {
  apiProvider: ApiProvider;
  generationId: string | null;
  billedCredits: number;
  billedEstimateUsd: number;
  evidence: Record<string, string | number | boolean | null>;
  logger: EndpointLogger;
  lookup?: typeof reconcileCutOffStepCost;
}): Promise<CutOffCostResult> {
  const lookup = params.lookup ?? reconcileCutOffStepCost;
  const late = await lookup({
    apiProvider: params.apiProvider,
    generationId: params.generationId,
    delaysMs: CUT_OFF_COST_LATE_RETRY_DELAYS_MS,
  });
  if (late.kind === "reconciled") {
    params.logger.info(
      "[AI Stream] Cut-off step cost read after the stop - estimate was billed",
      {
        ...params.evidence,
        generationId: late.generationId,
        upstreamProvider: late.upstreamProvider,
        costUsd: late.costUsd,
        costCredits: upstreamCostToCredits(late.costUsd, params.apiProvider),
        billedCredits: params.billedCredits,
        billedEstimateUsd: params.billedEstimateUsd,
        nativePromptTokens: late.nativePromptTokens,
        nativeCompletionTokens: late.nativeCompletionTokens,
        providerCancelled: late.providerCancelled,
        lookupAttempts: late.attempts,
        lookupElapsedMs: late.elapsedMs,
      },
    );
    return late;
  }
  params.logger.warn(CUT_OFF_ESTIMATE_MESSAGES[late.reason], {
    ...params.evidence,
    billedCredits: params.billedCredits,
    billedEstimateUsd: params.billedEstimateUsd,
    costLookup: {
      reason: late.reason,
      generationId: late.generationId,
      attempts: late.attempts,
      elapsedMs: late.elapsedMs,
      lastFailure: late.lastFailure,
      lookupResponseStatuses: late.responseStatuses.join(","),
      lateLookup: true,
    },
  });
  return late;
}

export class AbortErrorHandler {
  /**
   * Handle graceful abort errors (client disconnect, tool confirmation)
   */
  static async handleAbortError(params: {
    error: Error;
    ctx: ToolExecutionContextImpl;
    completedCharge: { messageId: string | null; creditCost: number } | null;
    openUncensoredSettled?: boolean;
    logger: EndpointLogger;
    threadId: string;
    isIncognito: boolean;
    userId: string | undefined;
    model: ChatModelId;
    modelConfig: ChatModelOption;
    systemPrompt?: string;
    trailingSystemMessage?: string;
    messages?: ModelMessage[];
    tools?: Record<string, CoreTool>;
    user: JwtPayloadType;
    t: AiStreamT;
  }): Promise<{ wasHandled: boolean }> {
    const {
      error,
      ctx,
      completedCharge,
      logger,
      threadId,
      isIncognito,
      userId,
      model,
      modelConfig,
      systemPrompt,
      trailingSystemMessage,
      messages,
      tools,
      user,
      t,
    } = params;

    // Check if this is a graceful abort (our StreamAbortError or generic AbortError from the runtime)
    const streamAbort: StreamAbortError | null = isStreamAbort(error)
      ? error
      : null;
    if (!streamAbort && error.name !== "AbortError") {
      return { wasHandled: false };
    }

    // Idempotency: if already handled, skip
    if (ctx.abortHandled) {
      logger.debug("[AI Stream] AbortErrorHandler already ran, skipping", {
        reason: streamAbort?.reason ?? error.name,
      });
      return { wasHandled: true };
    }

    const isToolConfirmation = streamAbort?.isToolPause ?? false;
    const isLoopStop = streamAbort?.isLoopStop ?? false;
    // isSilentStop: intentional stops that must not write anything to DB.
    // SUPERSEDED: a new stream replaced this one - the new stream owns the thread state.
    const isSilentStop = streamAbort?.reason === AbortReason.SUPERSEDED;
    // isNoErrorStop: save partial content but do NOT emit an error message bubble.
    // CLIENT_DISCONNECTED: user closed the tab - partial content is preserved but no
    // "Generation was stopped" bubble should appear (nobody is there to read it, and
    // it would create an orphan branch if a confirm/wakeUp stream already updated the thread).
    // USER_CANCELLED: user hit stop - partial content and error message ARE emitted so
    // the thread shows the interruption and the AI can acknowledge it on the next turn.
    const isNoErrorStop =
      streamAbort?.reason === AbortReason.CLIENT_DISCONNECTED;
    // REPETITION_LOOP: the loop guard stopped a model repeating itself. The
    // kept answer is the reply: it is saved with its own finish reason.
    const isRepetitionLoop =
      streamAbort?.reason === AbortReason.REPETITION_LOOP;
    const partialFinishReason = isRepetitionLoop
      ? REPETITION_LOOP_FINISH_REASON
      : "stop";

    logger.debug("[AI Stream] Stream aborted", {
      reason: streamAbort?.reason ?? error.name,
      isToolConfirmation,
      isLoopStop,
      isSilentStop,
      isNoErrorStop,
      hasPartialContent: !!ctx.currentAssistantContent,
      contentLength: ctx.currentAssistantContent.length,
    });

    // Save partial content and pending tools to database.
    // Suppressed for: tool-confirmation, loop-stop, user-cancelled, superseded.
    // Tool confirmation and loop stop close the controller early in finish-step-handler
    // so SSE emission would panic. User-cancelled and superseded are intentional stops
    // that must not leave error messages in the thread.
    if (!isToolConfirmation && !isLoopStop && !isSilentStop) {
      let cleanupPhase = "prepare-partial-output";
      try {
        let totalCredits = 0;

        // Images the in-flight step already delivered: onFilePart closes and
        // detaches their message, so a step that produced only an image has
        // no partial text but still cost the provider its image tokens.
        const cutOffImageCount = ctx.stepImageCount;
        const partialMessageId = ctx.currentAssistantContent
          ? ctx.currentAssistantMessageId
          : null;

        if (partialMessageId || cutOffImageCount > 0) {
          // The in-flight step was cut off mid-generation: the provider still
          // charged its prompt and every token streamed so far. Estimate and
          // bill it for EVERY payer (incognito and guests included; those
          // paths used to stream for free). Finished steps were already billed
          // from real usage by billCompletedSteps.
          const fullSystemPrompt =
            [systemPrompt, trailingSystemMessage]
              .filter(Boolean)
              .join("\n\n") || undefined;

          // The provider generated (and charges) the repeated text the loop
          // guard cut from the answer, up to the abort: count it too.
          const tokenEstimate = estimateTokensFromContext({
            systemPrompt: fullSystemPrompt,
            messages,
            tools,
            aiResponse: ctx.currentAssistantContent + ctx.stepLoopCutText,
          });

          // Delivered images are priced at the image token rate: the text
          // estimate above never sees them.
          const stepEstimate = estimateCutOffStepCost(
            modelConfig,
            tokenEstimate.promptTokens,
            tokenEstimate.completionTokens,
            cutOffImageCount,
            ctx.stepPricingStartedAt,
          );
          const { completionTokens, imageOutputTokens } = stepEstimate;
          const totalTokens = tokenEstimate.promptTokens + completionTokens;
          const providerTimedOut =
            streamAbort !== null && isProviderTimeoutAbort(streamAbort);
          const billsCutOffStep =
            !params.openUncensoredSettled &&
            (!providerTimedOut ||
              ctx.stepHasAnswerText ||
              cutOffImageCount > 0);
          if (!billsCutOffStep && !params.openUncensoredSettled) {
            logger.info(
              "[AI Stream] Provider timed out before any answer text - cut-off step not billed",
              {
                model,
                apiProvider: modelConfig.apiProvider,
                abortReason: streamAbort?.reason ?? error.name,
                estimatedCredits: stepEstimate.credits,
                streamedChars: ctx.currentAssistantContent.length,
              },
            );
          }

          // Start the provider cost lookup before saving the partial reply.
          const costLookup =
            billsCutOffStep && billsUpstreamCost(modelConfig)
              ? reconcileCutOffStepCost({
                  apiProvider: modelConfig.apiProvider,
                  generationId: ctx.activeProviderRequestId,
                })
              : null;

          logger.debug("[AI Stream] Estimated usage for aborted stream", {
            messageId: partialMessageId,
            promptTokens: tokenEstimate.promptTokens,
            completionTokens,
            imageCount: cutOffImageCount,
            imageOutputTokens,
            totalTokens,
            estimatedCredits: stepEstimate.credits,
          });

          if (!partialMessageId) {
            // Image-only step: its message is already closed by onFilePart.
            // Close the pre-generated slot like an abort without content.
            cleanupPhase = "emit-content-done";
            ctx.dbWriter.emitContentDoneRaw({
              messageId: ctx.preGeneratedAssistantMessageId,
              content: "",
              totalTokens: null,
              finishReason: "stop",
            });
          } else if (!isIncognito) {
            logger.debug("[AI Stream] Saving partial content to database", {
              messageId: partialMessageId,
              contentLength: ctx.currentAssistantContent.length,
            });

            // Flush + write final partial content to DB, emit CONTENT_DONE SSE
            cleanupPhase = "finalize-partial-message";
            await ctx.dbWriter.emitContentDone({
              messageId: partialMessageId,
              content: ctx.currentAssistantContent,
              finishReason: partialFinishReason,
              totalTokens,
              promptTokens: tokenEstimate.promptTokens,
              completionTokens,
              reasoningSignature: ctx.currentReasoningSignature ?? undefined,
              reasoningRedactedData:
                ctx.currentReasoningRedactedData ?? undefined,
            });

            logger.debug("[AI Stream] Saved partial content to database", {
              messageId: partialMessageId,
              totalTokens,
            });
          } else {
            // Incognito: emit CONTENT_DONE SSE only (no DB write) so frontend cache is updated
            cleanupPhase = "emit-content-done";
            ctx.dbWriter.emitContentDoneRaw({
              messageId: partialMessageId,
              content: ctx.currentAssistantContent,
              totalTokens: null,
              finishReason: partialFinishReason,
            });
          }

          cleanupPhase = "reconcile-interrupted-cost";
          const costResult = costLookup ? await costLookup : null;
          const modelCreditCost =
            costResult?.kind === "reconciled" &&
            typeof modelConfig.creditCost !== "number"
              ? upstreamCostToCredits(
                  costResult.costUsd,
                  modelConfig.apiProvider,
                )
              : billsCutOffStep
                ? stepEstimate.credits
                : 0;
          totalCredits += modelCreditCost;

          if (costResult?.kind === "reconciled") {
            logger.info(
              "[AI Stream] Cut-off step billed from provider generation stats",
              {
                model,
                apiProvider: modelConfig.apiProvider,
                abortReason: streamAbort?.reason ?? error.name,
                generationId: costResult.generationId,
                upstreamProvider: costResult.upstreamProvider,
                costUsd: costResult.costUsd,
                modelCreditCost,
                estimatedCredits: stepEstimate.credits,
                nativePromptTokens: costResult.nativePromptTokens,
                nativeCompletionTokens: costResult.nativeCompletionTokens,
                providerCancelled: costResult.providerCancelled,
                lookupAttempts: costResult.attempts,
                lookupElapsedMs: costResult.elapsedMs,
              },
            );
          } else if (costResult) {
            // The provider's real cost could not be read: the estimate is
            // billed, and the reason is its own class (one row per cause).
            // A provider without a per-request cost lookup always bills the
            // estimate by design: record it, but only real lookup failures warn.
            // Stats not written yet: a late lookup follows (below) and keeps
            // the warning only if they never appear.
            const lateLookupFollows = costResult.reason === "stats-not-ready";
            const logCutOffEstimate =
              costResult.reason === "provider-has-no-cost-lookup" ||
              lateLookupFollows
                ? logger.info.bind(logger)
                : logger.warn.bind(logger);
            const cutOffEstimateMessage = lateLookupFollows
              ? "[AI Stream] Cut-off step billed by estimate - generation stats pending, late lookup started"
              : CUT_OFF_ESTIMATE_MESSAGES[costResult.reason];
            logCutOffEstimate(cutOffEstimateMessage, {
              model,
              // Why the step was cut off (user stop, client gone, timeout)
              abortReason: streamAbort?.reason ?? error.name,
              messageId: partialMessageId,
              apiProvider: modelConfig.apiProvider,
              providerModel: modelConfig.providerModel,
              promptTokens: tokenEstimate.promptTokens,
              completionTokens,
              imageCount: cutOffImageCount,
              imageOutputTokens,
              modelCreditCost,
              ...stepEstimate.fallbackPricing,
              upstreamCostEvidence: "stream-interrupted-before-cost",
              costLookup: {
                reason: costResult.reason,
                generationId: costResult.generationId,
                attempts: costResult.attempts,
                elapsedMs: costResult.elapsedMs,
                lastFailure: costResult.lastFailure,
              },
              streamFailureEvidence: {
                lookupResponseStatuses: costResult.responseStatuses,
                abortSource: streamAbort?.cancelSource ?? null,
              },
              exposedPartialText: partialMessageId !== null,
              balanceEvidence: {
                budgetOutputTokens: ctx.creditBudgetOutputTokens,
                completedUpstreamCostUsd: ctx.upstreamCostUsd,
                completedFallbackCostUsd: ctx.upstreamFallbackCostUsd,
                interruptedProviderRequestId: ctx.activeProviderRequestId,
              },
              // Join keys for a per-request comparison with the provider's
              // own generation stats (earlier steps of the same turn) and
              // how far the cut step got before the stop.
              providerRequestIds: ctx.providerJobIds.join(","),
              finishedSteps: ctx.tokenStepCount,
              stepElapsedMs:
                ctx.stepPricingStartedAt === undefined
                  ? null
                  : Date.now() - ctx.stepPricingStartedAt,
              streamedChars: ctx.currentAssistantContent.length,
              loopCutChars: ctx.stepLoopCutText.length,
            });
            if (lateLookupFollows) {
              void lateCutOffCostLookup({
                apiProvider: modelConfig.apiProvider,
                generationId: costResult.generationId,
                billedCredits: modelCreditCost,
                billedEstimateUsd: stepEstimate.estimatedUsd,
                evidence: {
                  model,
                  abortReason: streamAbort?.reason ?? error.name,
                  messageId: partialMessageId,
                  providerModel: modelConfig.providerModel,
                  promptTokens: tokenEstimate.promptTokens,
                  completionTokens,
                  streamedChars: ctx.currentAssistantContent.length,
                  loopCutChars: ctx.stepLoopCutText.length,
                },
                logger,
              });
            }
          }

          const chargeMessageId =
            partialMessageId ?? ctx.lastAssistantMessageId;
          if (chargeMessageId) {
            const creditCost =
              modelCreditCost +
              (completedCharge?.messageId === chargeMessageId
                ? completedCharge.creditCost
                : 0);
            const metadata = {
              promptTokens: tokenEstimate.promptTokens,
              completionTokens,
              finishReason: partialFinishReason,
              cachedInputTokens: 0,
              cacheWriteTokens: 0,
              creditCost,
            };
            cleanupPhase = "write-partial-token-metadata";
            await ctx.dbWriter.writeTokenMetadataOnly(
              chargeMessageId,
              metadata,
            );
            ctx.dbWriter.emitTokensUpdated({
              ...metadata,
              messageId: chargeMessageId,
              totalTokens,
              timeToFirstToken: null,
              streamingTime: null,
            });
          }

          // Deduct model credits and emit CREDITS_DEDUCTED (any payer: user,
          // guest lead, incognito - complete() bills all of them the same way).
          if (modelCreditCost > 0) {
            const abortUpstreamCost = resolveCutOffUpstreamCost({
              modelConfig,
              costResult,
              stepEstimate,
              billsCutOffStep,
            });
            cleanupPhase = "settle-interrupted-credits";
            await ctx.dbWriter.deductAndEmitCredits({
              user,
              amount: modelCreditCost,
              feature: `model:${model}`,
              type: "model",
              model,
              apiProvider: modelConfig.apiProvider,
              upstreamCost: abortUpstreamCost,
              // The interrupted request's hold (if any) settles with it.
              settlesTurnHolds: true,
              // The cut request's id (OpenRouter generation, OpenUncensored
              // request) so the debit joins the provider's own record.
              ...(ctx.activeProviderRequestId
                ? {
                    providerJob: {
                      providerJobId: ctx.activeProviderRequestId,
                    },
                  }
                : {}),
            });

            logger.debug("[AI Stream] Deducted and emitted model credits", {
              amount: modelCreditCost,
              model,
            });
          }
        } else {
          // Stream aborted before any content was generated - emit an empty CONTENT_DONE
          // using the pre-generated assistant message ID so the frontend can close the slot.
          cleanupPhase = "emit-content-done";
          ctx.dbWriter.emitContentDoneRaw({
            messageId: ctx.preGeneratedAssistantMessageId,
            content: "",
            totalTokens: null,
            finishReason: "stop",
          });
        }

        cleanupPhase = "restore-pending-tool-messages";
        if (!isIncognito) {
          // Save pending tool messages to database
          if (ctx.pendingToolMessages.size > 0) {
            logger.debug(
              "[AI Stream] Saving pending tool messages to database",
              {
                count: ctx.pendingToolMessages.size,
              },
            );

            for (const pendingTool of ctx.pendingToolMessages.values()) {
              const { messageId, toolCallData } = pendingTool;
              const { toolCall, parentId } = toolCallData;

              await restorePendingToolMessage({
                messageId,
                threadId,
                parentId,
                sequenceId: ctx.sequenceId,
                userId,
                model,
                toolCall,
                logger,
              });

              // No tool billing here: a tool that ran was charged by its
              // own handler; one that never ran must not be charged.
            }
          }

          if (userId && totalCredits > 0) {
            logger.debug("[AI Stream] Total credits for aborted stream", {
              totalCredits,
            });
          }
        }

        // Deleting a stored thread commits before sending the same cancel
        // signal as the Stop button. An interruption belongs on a live thread.
        cleanupPhase = "check-interruption-target";
        const missingCancelTarget =
          !isIncognito &&
          streamAbort?.reason === AbortReason.USER_CANCELLED &&
          (await findDeletedThreadNamespaces(db, [threadId])).size > 0 &&
          (
            await db
              .select({ id: chatThreads.id })
              .from(chatThreads)
              .where(eq(chatThreads.id, threadId))
              .limit(1)
          ).length === 0;
        if (!isNoErrorStop && !missingCancelTarget) {
          cleanupPhase = "persist-interruption-message";
          // USER_CANCELLED / SERVER_SHUTDOWN: STREAM_INTERRUPTED so the UI renders
          // a neutral "stopped" indicator. Provider first-token / stall timeouts
          // use TIMEOUT_ERROR with a clear actionable message and structured log.
          const isProviderTimeout =
            streamAbort !== null && isProviderTimeoutAbort(streamAbort);
          const hasPartialContent = Boolean(ctx.currentAssistantContent);
          const errorMessageId = crypto.randomUUID();
          const streamFailureEvidence = {
            errorMessageId,
            streamRunId: ctx.streamRunId ?? null,
          };
          if (isProviderTimeout && streamAbort) {
            const detail = streamAbort.detail;
            const now = Date.now();
            logger.warn("[AI Stream] Provider timeout ended turn", {
              timeoutKind:
                detail?.kind ??
                (streamAbort.reason === AbortReason.PROVIDER_FIRST_TOKEN_TIMEOUT
                  ? "first-token"
                  : "stall"),
              apiProvider: modelConfig.apiProvider,
              upstreamProvider: ctx.upstreamProvider ?? null,
              model,
              providerModel: modelConfig.providerModel,
              timeoutMs: detail?.timeoutMs ?? null,
              elapsedMs:
                detail?.elapsedMs ??
                (ctx.requestStartTime !== null
                  ? now - ctx.requestStartTime
                  : null),
              totalDurationMs:
                ctx.requestStartTime !== null
                  ? now - ctx.requestStartTime
                  : null,
              timeToFirstPartMs:
                ctx.requestStartTime !== null && ctx.firstPartTime !== null
                  ? ctx.firstPartTime - ctx.requestStartTime
                  : null,
              timeToFirstTokenMs:
                ctx.requestStartTime !== null && ctx.streamStartTime !== null
                  ? ctx.streamStartTime - ctx.requestStartTime
                  : null,
              retryAttempted: detail?.retryAttempted ?? false,
              partialOutputChars: ctx.currentAssistantContent.length,
              completedSteps: ctx.tokenStepCount,
              threadId,
              streamFailureEvidence,
            });
          }
          const emitErrorType = isProviderTimeout
            ? StreamErrorType.TIMEOUT_ERROR
            : isRepetitionLoop
              ? StreamErrorType.REPETITION_LOOP
              : streamAbort?.reason === AbortReason.USER_CANCELLED ||
                  streamAbort?.reason === AbortReason.SERVER_SHUTDOWN
                ? StreamErrorType.STREAM_INTERRUPTED
                : StreamErrorType.STREAM_ERROR;
          if (emitErrorType === StreamErrorType.STREAM_ERROR) {
            logger.warn("[AI Stream] Interruption shown to chat", {
              threadId,
              abortReason: streamAbort?.reason ?? "unclassified-abort",
              cancelSource: streamAbort?.cancelSource ?? null,
              apiProvider: modelConfig.apiProvider,
              upstreamProvider: ctx.upstreamProvider ?? null,
              model,
              providerModel: modelConfig.providerModel,
              streamFailureEvidence: {
                ...streamFailureEvidence,
                errorMessageParentId: ctx.lastParentId,
                providerFailureFinishReason: ctx.providerFailureFinishReason,
                hadPartialContent: hasPartialContent,
                partialOutputChars: ctx.currentAssistantContent.length,
                completedSteps: ctx.tokenStepCount,
              },
            });
          }
          const interruptionMessage = abortInterruptionMessage(streamAbort, t, {
            modelName: modelConfig.name,
            hasPartialContent,
          });
          await ctx.dbWriter.emitErrorMessage({
            threadId,
            messageId: errorMessageId,
            errorType: emitErrorType,
            error: fail({
              message: interruptionMessage,
              errorType: isProviderTimeout
                ? ErrorResponseTypes.EXTERNAL_SERVICE_ERROR
                : ErrorResponseTypes.VALIDATION_ERROR,
            }),
            content: interruptionMessage,
            parentId: ctx.lastParentId,
            sequenceId: ctx.sequenceId,
            user,
          });

          logger.debug("[AI Stream] Emitted interruption error message", {
            isIncognito,
            hasPartialContent: !!ctx.currentAssistantMessageId,
            pendingToolsCount: ctx.pendingToolMessages.size,
            reason: streamAbort?.reason ?? error.name,
          });
        }
      } catch (saveError) {
        const queryError = saveError instanceof DrizzleQueryError;
        logger.error("[AI Stream] Failed to save partial content/tools", {
          ...(queryError
            ? databaseFailureDiagnostics(saveError)
            : {
                error:
                  saveError instanceof Error
                    ? saveError.message
                    : String(saveError),
              }),
          messageId: ctx.currentAssistantMessageId,
          streamFailureEvidence: {
            cleanupPhase,
            threadId,
            streamRunId: ctx.streamRunId ?? null,
            abortReason: streamAbort?.reason ?? null,
            pendingToolCount: ctx.pendingToolMessages.size,
            hasPartialContent: ctx.currentAssistantContent.length > 0,
          },
        });
      }
    }

    // USER_CANCELLED: drain all in-memory pending remote calls for this thread
    // so clearStreamingState sees no pending work and sets the thread IDLE.
    // Without this, PendingCalls.hasForThread() returns true for the in-flight
    // remote call, clearStreamingState pins the thread to WAITING, and a second
    // cancel finds WAITING → sends StreamControl to a dead stream → stuck forever.
    if (
      (streamAbort?.reason === AbortReason.USER_CANCELLED ||
        streamAbort?.reason === AbortReason.SERVER_SHUTDOWN ||
        isRepetitionLoop) &&
      threadId
    ) {
      const { PendingCalls } =
        await import("next-vibe/execute-tool/repository/pending-calls");
      PendingCalls.cancelAllForThread(threadId);
    }

    // Clear streaming state in DB + registry.
    // REMOTE_TOOL_WAIT / STREAM_TIMEOUT: stream died with a task in flight —
    // but the result may have ALREADY arrived (fast remote executor: the
    // /report can land and even complete the revival before this abort runs).
    // Never pin 'waiting' blindly: clearStreamingState re-checks actual
    // pending work (cron rows + pending-calls registry with cross-process
    // reconciliation) and decides waiting vs idle. A blind set here would
    // leave the thread stuck in 'waiting' forever.
    await clearStreamingState(threadId, logger, user, ctx.streamRunId);

    ctx.cleanup();

    return { wasHandled: true };
  }
}

// ============================================================================
// STREAM ERROR HANDLER (merged from handlers/stream-error-handler.ts)
// ============================================================================

export class StreamErrorHandler {
  /**
   * Handle stream error and emit error events
   */
  static async handleStreamError(params: {
    error: Error | JSONValue;
    model: ChatModelId;
    modelConfig: Pick<ChatModelOption, "apiProvider" | "providerModel">;
    /** The upstream error part that preceded the failure (if any) */
    providerErrorText: string | null;
    streamFailureEvidence: {
      streamRunId: string | null;
      providerRequestIds: readonly string[];
      streamedChars: number;
      completedSteps: number;
      finishFailure: "error" | "content-filter" | null;
    };
    threadId: string;
    user: JwtPayloadType;
    lastParentId: string | null;
    lastSequenceId: string | null;
    dbWriter: MessageDbWriter;
    logger: EndpointLogger;
    t: AiStreamT;
  }): Promise<void> {
    const {
      error,
      model,
      modelConfig,
      providerErrorText,
      threadId,
      user,
      lastParentId,
      lastSequenceId,
      dbWriter,
      logger,
      t,
    } = params;

    const databaseError = error instanceof DrizzleQueryError ? error : null;
    const errorMessage = databaseError
      ? ""
      : error instanceof Error
        ? error.message
        : String(error);
    // error.name, not constructor.name: the prod build minifies class names
    // (every row read errorType "p").
    const errorName = error instanceof Error ? error.name : typeof error;
    const retryError = RetryError.isInstance(error) ? error : null;
    const lastAttempt = retryError?.lastError ?? error;
    const upstreamError = APICallError.isInstance(lastAttempt)
      ? lastAttempt
      : null;
    const providerKey =
      providerErrorTranslationKey(
        providerErrorText,
        explicitUpstreamHttpStatus(providerErrorText),
      ) ??
      (upstreamError &&
        providerErrorTranslationKey(
          upstreamError.responseBody ?? upstreamError.message,
          upstreamError.statusCode,
        )) ??
      providerErrorTranslationKey(errorMessage, explicitUpstreamHttpStatus(errorMessage));
    const disconnectCode =
      upstreamDisconnectCode(upstreamError) ?? upstreamDisconnectCode(error);

    let translationKey: AiStreamTranslationKey;
    let errorType = ErrorResponseTypes.UNKNOWN_ERROR;
    let skipDb = false;
    if (providerKey) {
      // The provider said why (overload, content filter, unavailable): tell
      // the user that, not a generic "no response".
      translationKey = providerKey;
      errorType = ErrorResponseTypes.EXTERNAL_SERVICE_ERROR;
    } else if (disconnectCode !== null) {
      translationKey = "errors.upstreamConnectionClosed";
      errorType = ErrorResponseTypes.EXTERNAL_SERVICE_ERROR;
    } else if (
      errorName === "AI_MissingToolResultsError" ||
      errorMessage.toLowerCase().includes("missing tool results")
    ) {
      translationKey = "errors.pendingToolCall";
      errorType = ErrorResponseTypes.BAD_REQUEST;
    } else if (errorMessage.toLowerCase().includes("rate limit")) {
      translationKey = "errors.rateLimitExceeded";
      errorType = ErrorResponseTypes.EXTERNAL_SERVICE_ERROR;
    } else if (
      errorMessage.toLowerCase().includes("insufficient") &&
      errorMessage.toLowerCase().includes("credit")
    ) {
      translationKey = "errors.insufficientCredits";
      errorType = ErrorResponseTypes.PAYMENT_REQUIRED;
      skipDb = true;
    } else if (
      errorMessage.toLowerCase().includes("no output") ||
      errorMessage.toLowerCase().includes("no response") ||
      errorName === "AI_NoOutputGeneratedError"
    ) {
      translationKey = "errors.noResponse";
      errorType = ErrorResponseTypes.EXTERNAL_SERVICE_ERROR;
    } else if (
      errorMessage.toLowerCase().includes("model") &&
      (errorMessage.toLowerCase().includes("not found") ||
        errorMessage.toLowerCase().includes("unavailable"))
    ) {
      translationKey = "errors.modelUnavailable";
      errorType = ErrorResponseTypes.NOT_FOUND;
    } else if (
      errorMessage.toLowerCase().includes("connection") ||
      errorMessage.toLowerCase().includes("network") ||
      errorMessage.toLowerCase().includes("fetch failed") ||
      errorMessage.toLowerCase().includes("econnrefused")
    ) {
      translationKey = "errors.connectionFailed";
      errorType = ErrorResponseTypes.EXTERNAL_SERVICE_ERROR;
    } else if (
      errorMessage.toLowerCase().includes("invalid") ||
      errorMessage.toLowerCase().includes("malformed") ||
      errorMessage.toLowerCase().includes("bad request")
    ) {
      translationKey = "errors.invalidRequest";
      errorType = ErrorResponseTypes.BAD_REQUEST;
    } else {
      translationKey = "errors.streamError";
      errorType = ErrorResponseTypes.UNKNOWN_ERROR;
    }

    const structuredError = fail({
      message: t(translationKey),
      errorType,
    });
    const errorMessageId = crypto.randomUUID();
    logger.error("Stream error", databaseError ? undefined : error, {
      errorType: errorName,
      ...(databaseError && {
        databaseFailure: databaseFailureDiagnostics(databaseError),
      }),
      model,
      apiProvider: modelConfig.apiProvider,
      providerModel: modelConfig.providerModel,
      providerError: providerErrorText,
      providerErrorKey: providerKey,
      sawProviderErrorPart: providerErrorText !== null,
      streamFailureEvidence: {
        ...params.streamFailureEvidence,
        upstreamStatus: upstreamError?.statusCode ?? null,
        upstreamRetryable: upstreamError?.isRetryable ?? null,
        requestAttempts: retryError?.errors.length ?? 1,
        retryTermination: retryError?.reason ?? null,
        upstreamDisconnectCode: disconnectCode,
        errorMessageId,
        presentedErrorKey: translationKey,
        presentedErrorStatus: errorType.errorCode,
      },
      threadId,
      userId: user.isPublic ? null : user.id,
      leadId: user.leadId,
    });

    // Emit MESSAGE_CREATED SSE + save to DB + emit ERROR SSE
    await dbWriter.emitErrorMessage({
      threadId,
      messageId: errorMessageId,
      errorType:
        providerKey === "mediaCompatibility.providerMediaUnsupported"
          ? StreamErrorType.MEDIA_ROUTE_UNAVAILABLE
          : StreamErrorType.STREAM_ERROR,
      error: structuredError,
      parentId: lastParentId,
      sequenceId: lastSequenceId,
      user,
      skipDb,
    });
  }
}

// ============================================================================
// TIMEOUT ERROR HANDLER (merged from handlers/timeout-error-handler.ts)
// ============================================================================

export class TimeoutErrorHandler {
  /**
   * Handle stream timeout error
   */
  static async handleTimeout(params: {
    model: string;
    threadId: string;
    user: JwtPayloadType;
    lastParentId: string | null;
    lastSequenceId: string | null;
    dbWriter: MessageDbWriter;
    logger: EndpointLogger;
    t: AiStreamT;
  }): Promise<void> {
    const {
      model,
      threadId,
      user,
      lastParentId,
      lastSequenceId,
      dbWriter,
      logger,
      t,
    } = params;

    logger.error("[AI Stream] Stream timed out", {
      message: "Stream timeout",
      model,
      threadId,
      userId: user.isPublic ? null : user.id,
      hasContent: !!lastSequenceId,
    });

    const timeoutError = fail({
      message: t("errors.timeout"),
      errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
    });

    // Emit MESSAGE_CREATED SSE + save to DB + emit ERROR SSE
    await dbWriter.emitErrorMessage({
      threadId,
      errorType: StreamErrorType.TIMEOUT_ERROR,
      error: timeoutError,
      parentId: lastParentId,
      sequenceId: lastSequenceId,
      user,
    });
  }
}
