/**
 * Abort handling + stream completion for the StreamLoop: final assistant
 * message persistence, token/credit finalization, and cleanup.
 */

import "server-only";

import type {
  GenerateTextEndEvent,
  JSONValue,
  streamText as aiStreamText,
} from "ai";
import type { TranslatedKeyType } from "next-vibe/core/i18n/core/scoped-translation";
import { ErrorResponseTypes, fail } from "next-vibe/core/route/response.schema";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";

import { formatCreditAmount } from "@/products/credit-money";

import { repairMangledStorageUrlsInText } from "../../../chat/storage/storage-url";
import {
  ApiProvider,
  creditsWithoutPlatformMarkup,
} from "../../../models/models";
import { mergeProviderJobIds } from "../../../shared/provider-job-id";
import { AbortReason, isStreamAbort, StreamErrorType } from "../core/constants";
import { clearStreamingState } from "../core/stream";
import {
  explicitUpstreamHttpStatus,
  providerErrorTranslationKey,
} from "../errors/provider-error-key";
import { endLoopNeedsAnswerStep } from "./helpers";
import { summarizePromptImages } from "./prompt-size";
import {
  inFlightGenerationId,
  recordBilledProviderRequestIds,
} from "./provider-request-ids";
import type { StreamLoopState } from "./state";
import {
  producedImageFile,
  readCacheUsage,
  readImageOutputTokens,
  readStepUpstreamCost,
  TokenAccumulator,
} from "./token-accumulator";
import {
  formatTurnCredits,
  roundTurnCredits,
  type TurnPause,
  turnPause,
} from "./turn-pause";

/** Total turn duration (ms) above which a completed turn is logged as slow. */
export const SLOW_TURN_TOTAL_MS = 60_000;
/** Time-to-first-part (ms) above which a completed turn is logged as slow. */
export const SLOW_TURN_TTFT_MS = 20_000;

/**
 * Finalize ASSISTANT message at stream end.
 *
 * Closes any open reasoning block, emits CONTENT_DONE SSE, flushes + writes
 * final content to DB, and writes token metadata. Pass null for token params
 * when usage is not available (e.g. mid-stream tool-loop step finalization).
 */
export async function finalizeAssistant(
  state: StreamLoopState,
  params: {
    currentAssistantMessageId: string;
    currentAssistantContent: string;
    isInReasoningBlock: boolean;
    finishReason: string | null | undefined;
    totalTokens: number | null | undefined;
    promptTokens: number | null | undefined;
    completionTokens: number | null | undefined;
  },
): Promise<void> {
  const { logger } = state.p;
  const { dbWriter, currentReasoningSignature, currentReasoningRedactedData } =
    state.p.ctx;
  const {
    currentAssistantMessageId,
    isInReasoningBlock,
    finishReason,
    totalTokens,
    promptTokens,
    completionTokens,
  } = params;

  // Models rebuilding a media link from a tool result's bare URL drop the
  // /files segment: repair exactly that pattern before it is persisted
  // (CONTENT_DONE carries the repaired content to the client too).
  let currentAssistantContent = repairMangledStorageUrlsInText(
    params.currentAssistantContent,
  );

  // If reasoning block is still open, close it
  if (isInReasoningBlock) {
    const thinkCloseTag = "</think>";
    currentAssistantContent += thinkCloseTag;
    dbWriter.emitClosingDelta(currentAssistantMessageId, thinkCloseTag);
  }

  // Emit CONTENT_DONE + flush + write final content + token metadata to DB
  await dbWriter.emitContentDone({
    messageId: currentAssistantMessageId,
    content: currentAssistantContent,
    finishReason: finishReason ?? null,
    totalTokens: totalTokens ?? null,
    promptTokens: promptTokens ?? null,
    completionTokens: completionTokens ?? null,
    reasoningSignature: currentReasoningSignature ?? undefined,
    reasoningRedactedData: currentReasoningRedactedData ?? undefined,
  });

  logger.debug("[FinalizationHandler] Persisted ASSISTANT message", {
    messageId: currentAssistantMessageId,
    contentLength: currentAssistantContent.length,
  });
}

export function abortReasonAsError(
  reason: JSONValue | Error | undefined,
): Error {
  return reason instanceof Error
    ? reason
    : new Error(String(reason ?? "Stream aborted"));
}

/**
 * Bill the steps that already finished when a turn ends without complete():
 * endLoop / approve / wait park-aborts, user stop, client disconnect,
 * superseded, provider error. The provider charged for every finished step;
 * before this, all of them were dropped. A new thread's first turn ends with
 * rename-thread + endLoop, so it was never billed at all.
 * Idempotent via ctx.tokensBilled (complete() sets it too).
 */
export async function billCompletedSteps(
  state: StreamLoopState,
): Promise<{ messageId: string | null; creditCost: number } | null> {
  const { ctx, modelConfig, model, user, logger } = state.p;
  // The AI SDK enqueues the finish-step part BEFORE it awaits onStepFinish
  // (where the counters are accumulated). A park-abort fires from the
  // finish-step part handler, so yield one macrotask to let the last step's
  // onStepFinish land before reading the counters.
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 0);
  });
  if (ctx.tokensBilled) {
    return null;
  }
  const wireCharge = await state.takeWireCharge?.();
  const steps = TokenAccumulator.unbilledCompletedSteps(ctx);
  if (!steps && !wireCharge?.credits) {
    return null;
  }
  const metered = state.p.nativeMeter?.reading();
  const tokens = metered ??
    steps ?? {
      inputTokens: 0,
      outputTokens: 0,
      cachedInputTokens: 0,
      cacheWriteTokens: 0,
    };
  const { credits: creditCost, upstreamCost } =
    wireCharge ?? TokenAccumulator.resolveCharge(ctx, modelConfig, tokens);
  logger.info("[AI Stream] Billing finished steps of a turn ended early", {
    model,
    ...tokens,
    upstreamCostUsd: upstreamCost?.upstreamCostUsd,
    fallbackCostUsd: upstreamCost?.fallbackCostUsd,
    upstreamProvider: upstreamCost?.upstreamProvider,
    billingBasis: upstreamCost?.billingBasis,
    creditCost,
  });
  if (ctx.tokensBilled) {
    return null;
  }
  ctx.tokensBilled = true;
  const deduct = (): Promise<void> =>
    ctx.dbWriter.deductAndEmitCredits({
      user,
      amount: creditCost,
      feature: model,
      type: "model",
      model,
      tokenUsage: wireCharge?.tokenUsage ?? tokens,
      upstreamCost,
      apiProvider: modelConfig.apiProvider,
      turnBudget: {
        startingCredits: state.p.creditBalance,
        trackedModelSteps: wireCharge?.requestCount ?? ctx.tokenStepCount,
        settlement: "ended-early",
        lastStepOutputTokenLimit: ctx.creditBudgetOutputTokens,
        totalInputTokens: tokens.inputTokens,
        totalOutputTokens: tokens.outputTokens,
      },
      settlesTurnHolds: true,
      providerJob:
        wireCharge?.providerJob ?? mergeProviderJobIds(ctx.providerJobIds),
    });
  if (wireCharge) {
    await deduct();
  }
  const messageId = ctx.lastAssistantMessageId ?? ctx.currentAssistantMessageId;
  if (messageId) {
    const metadata = {
      promptTokens: metered?.inputTokens ?? ctx.tokenLastInput,
      completionTokens: tokens.outputTokens,
      finishReason: null,
      cachedInputTokens: tokens.cachedInputTokens,
      cacheWriteTokens: tokens.cacheWriteTokens,
      creditCost,
    };
    await ctx.dbWriter.writeTokenMetadataOnly(messageId, metadata);
    ctx.dbWriter.emitTokensUpdated({
      ...metadata,
      messageId,
      totalTokens: tokens.inputTokens + tokens.outputTokens,
      timeToFirstToken: null,
      streamingTime: null,
    });
  }
  if (!wireCharge) {
    await deduct();
  }
  return { messageId, creditCost };
}

/** ONE abort-handler invocation shared by the pump-return and catch paths
 *  (previously duplicated verbatim). Bills finished steps first: every path
 *  that reaches here skipped complete(). */
export async function runAbortHandler(
  state: StreamLoopState,
  error: Error,
): Promise<{ wasHandled: boolean }> {
  // The cut request's generation id from its response headers: known even
  // when no chunk arrived, and it names a guard resend, not the attempt it
  // replaced (a cut-off step is priced from that generation's stats).
  state.p.ctx.activeProviderRequestId =
    inFlightGenerationId(state.p.provider, state.p.ctx.stepPricingStartedAt) ??
    state.p.ctx.activeProviderRequestId;
  const completedCharge = await billCompletedSteps(state);
  if (state.p.nativeSession && state.p.streamAbortController.signal.aborted) {
    await state.p.ctx.dbWriter.flushAll();
    const park =
      isStreamAbort(error) &&
      (error.reason === AbortReason.TOOL_CONFIRMATION ||
        error.reason === AbortReason.LOOP_STOP ||
        error.reason === AbortReason.REMOTE_TOOL_WAIT);
    await state.p.nativeSession.finalize(
      park ? state.p.ctx.lastParentId : null,
      state.p.logger,
    );
  }
  const { AbortErrorHandler } = await import("../errors/errors");
  return AbortErrorHandler.handleAbortError({
    error,
    ctx: state.p.ctx,
    completedCharge,
    openUncensoredSettled: Boolean(await state.takeWireCharge?.()),
    logger: state.p.logger,
    threadId: state.p.threadId,
    isIncognito: state.p.isIncognito,
    userId: state.p.userId,
    model: state.p.model,
    modelConfig: state.p.modelConfig,
    systemPrompt: state.p.systemPrompt,
    trailingSystemMessage: state.p.trailingSystemMessage,
    messages: state.p.messages,
    tools: state.p.tools,
    user: state.p.user,
    t: state.p.t,
  });
}

export async function complete(
  state: StreamLoopState,
  streamResult: ReturnType<typeof aiStreamText>,
  completion?: GenerateTextEndEvent,
): Promise<void> {
  const { modelConfig, messages, model, threadId, logger } = state.p;

  // The fullStream iterator already consumed the response. Reading the SDK's
  // result getters starts another consumeStream() over its buffered parts
  // for every getter, including when all pieces of the result are ready.
  const [usageData, providerMeta, generatedFiles, responseMeta, finishReason] =
    await Promise.all([
      completion ? completion.totalUsage : streamResult.usage,
      completion ? completion.providerMetadata : streamResult.providerMetadata,
      completion ? completion.files : streamResult.files,
      completion ? completion.response : streamResult.response,
      completion ? completion.finishReason : streamResult.finishReason,
    ]);
  const aggregateProviderJobId = recordBilledProviderRequestIds(
    state.p.provider,
    responseMeta,
    state.p.ctx.providerJobIds,
    true,
  );

  // For reasoning tokens we still read from the SDK's aggregate (output-only, not re-sent).
  const reasoningTokens = usageData.outputTokenDetails?.reasoningTokens ?? 0;

  const {
    cachedInputTokens,
    cacheWriteTokens: providerCacheWriteTokens,
    hourWriteTokens,
  } = readCacheUsage(
    usageData,
    providerMeta,
    modelConfig.providerModel.startsWith("anthropic/") ||
      modelConfig.apiProvider === ApiProvider.CLAUDE_CODE ||
      modelConfig.apiProvider === ApiProvider.NATIVE_AGENT,
  );
  const sdkTotals = {
    inputTokens: usageData.inputTokens ?? 0,
    outputTokens: usageData.outputTokens ?? 0,
    cachedInputTokens,
    imageOutputTokens: readImageOutputTokens(
      usageData,
      producedImageFile(generatedFiles),
    ),
  };
  // Models without tools never register onStepFinish, so their single step's
  // real upstream cost is read from the aggregate provider metadata here.
  // A turn whose steps were tracked but all delivered nothing (empty steps
  // are kept out of the counters) must not fall back to that aggregate.
  const producedMedia =
    generatedFiles.length > 0 ||
    Boolean(state.p.ctx.dbWriter.lastGeneratedMediaUrl);
  const stepTracked =
    state.p.ctx.tokenStepCount > 0 || state.p.ctx.emptyModelSteps > 0;
  // Nothing delivered at all (empty stream, reasoning-only, provider error,
  // no tool call, no media): the turn is free. Step-tracked turns bill only
  // the steps that delivered something (onStepFinish drops the others).
  const turnProducedOutput = stepTracked
    ? state.p.ctx.tokenStepCount > 0
    : state.p.ctx.turnHasAnswerText || producedMedia;
  if (!stepTracked && turnProducedOutput) {
    TokenAccumulator.recordUpstreamCost(
      state.p.ctx,
      modelConfig,
      {
        ...sdkTotals,
        requestStartedAt: state.p.ctx.stepPricingStartedAt,
        promptCountKnown: (usageData.inputTokens ?? 0) > 0,
        cacheWriteTokens: providerCacheWriteTokens,
        hourWriteTokens,
      },
      readStepUpstreamCost(providerMeta),
      logger,
      {
        finishReason: finishReason ?? null,
        providerRequestId:
          aggregateProviderJobId &&
          /^[a-z0-9_.:-]{1,128}$/i.test(aggregateProviderJobId)
            ? aggregateProviderJobId
            : null,
        deliveredText: state.p.ctx.turnHasAnswerText,
        deliveredToolCalls: 0,
        deliveredFiles: generatedFiles.length,
      },
    );
  }
  const {
    inputTokens: finalInputTokens,
    outputTokens: finalOutputTokens,
    cachedInputTokens: finalCachedInputTokens,
    uncachedInputTokens: finalUncachedInputTokens,
    cacheWriteTokens: finalCacheWriteTokens,
    imageOutputTokens: finalImageOutputTokens,
  } = TokenAccumulator.finalize(
    state.p.ctx,
    sdkTotals,
    providerCacheWriteTokens,
  );
  const finalTotalTokens =
    finalUncachedInputTokens + finalCachedInputTokens + finalOutputTokens;

  // calculateCreditCost takes the FULL input and subtracts the cached part
  // itself. Passing the already-uncached count subtracted cached twice: cache
  // hits were billed below zero and long cached tool loops went negative
  // (deductAndEmitCredits skips amount <= 0, so the whole turn was free).
  // Actual-cost models bill the summed real per-step cost.
  const wireCharge = await state.takeWireCharge?.();
  const resolvedCharge =
    wireCharge ??
    (turnProducedOutput
      ? TokenAccumulator.resolveCharge(state.p.ctx, modelConfig, {
          inputTokens: finalUncachedInputTokens + finalCachedInputTokens,
          outputTokens: finalOutputTokens,
          cachedInputTokens: finalCachedInputTokens,
          cacheWriteTokens: finalCacheWriteTokens,
          imageOutputTokens: finalImageOutputTokens,
        })
      : { credits: 0, upstreamCost: undefined });
  const { credits: fullCreditCost, upstreamCost } = resolvedCharge;
  // Empty answer: the turn streamed no visible text and produced no media.
  // With nothing delivered at all the charge above is already 0. A tool-only
  // turn that never answered pays the provider's real cost of its tool steps
  // (the empty last request is free); the platform waives its markup.
  // Background task turns may legitimately end without prose and keep the
  // normal charge.
  const isEmptyAnswer =
    !state.p.ctx.turnHasAnswerText &&
    !producedMedia &&
    endLoopNeedsAnswerStep(state.p.toolExecutionContext);
  const actualCreditCost =
    isEmptyAnswer && !wireCharge
      ? creditsWithoutPlatformMarkup(fullCreditCost)
      : fullCreditCost;
  const completedAt = Date.now();
  const turnTotalDurationMs =
    state.p.ctx.requestStartTime !== null
      ? completedAt - state.p.ctx.requestStartTime
      : null;
  const turnTimeToFirstPartMs =
    state.p.ctx.requestStartTime !== null && state.p.ctx.firstPartTime !== null
      ? state.p.ctx.firstPartTime - state.p.ctx.requestStartTime
      : null;
  const turnTimeToFirstTokenMs =
    state.p.ctx.requestStartTime !== null &&
    state.p.ctx.streamStartTime !== null
      ? state.p.ctx.streamStartTime - state.p.ctx.requestStartTime
      : null;
  const turnStreamingTimeMs =
    state.p.ctx.streamStartTime !== null
      ? completedAt - state.p.ctx.streamStartTime
      : null;
  logger.info("[AI Stream] Turn charge", {
    model,
    apiProvider: modelConfig.apiProvider,
    providerModel: modelConfig.providerModel,
    threadId,
    creditCost: actualCreditCost,
    ...(isEmptyAnswer && !wireCharge
      ? { emptyAnswer: true, creditCostBeforeMarkupWaiver: fullCreditCost }
      : {}),
    ...(turnProducedOutput ? {} : { noOutputDelivered: true }),
    unbilledEmptySteps: wireCharge ? 0 : state.p.ctx.emptyModelSteps,
    providerAttempts: wireCharge?.requestCount,
    upstreamCostUsd: upstreamCost?.upstreamCostUsd ?? null,
    fallbackCostUsd: upstreamCost?.fallbackCostUsd ?? null,
    upstreamProvider:
      upstreamCost?.upstreamProvider ?? state.p.ctx.upstreamProvider ?? null,
    billingBasis:
      upstreamCost?.billingBasis ??
      (typeof modelConfig.creditCost === "number"
        ? "request_price"
        : "token_price"),
    steps: state.p.ctx.tokenStepCount,
    imageOutputTokens: finalImageOutputTokens,
    totalDurationMs: turnTotalDurationMs,
    timeToFirstPartMs: turnTimeToFirstPartMs,
    timeToFirstTokenMs: turnTimeToFirstTokenMs,
    streamingTimeMs: turnStreamingTimeMs,
  });

  const cachePercentage =
    finalInputTokens > 0
      ? Math.round((finalCachedInputTokens / finalInputTokens) * 100)
      : 0;

  logger.debug("[CACHE DEBUG] Token usage from AI response", {
    cachePercentage: `${cachePercentage}%`,
    cachedInputTokens: finalCachedInputTokens,
    cacheWriteTokens: finalCacheWriteTokens,
    uncachedInputTokens: finalUncachedInputTokens,
    inputTokens: finalInputTokens,
    outputTokens: finalOutputTokens,
    reasoningTokens,
    totalTokens: finalTotalTokens,
    actualCreditCost,
    model,
    threadId,
    rawUsageData: JSON.stringify(usageData),
  });

  const streamWarnings = await (completion
    ? completion.warnings
    : streamResult.warnings);
  state.p.ctx.providerFinishReason = finishReason;

  // Slow but completed turns: info, not a warning (the turn succeeded, and a
  // warning would land in the error log for every long answer). The timing
  // breakdown feeds latency analysis per provider and model.
  const isSlowTurn =
    (turnTotalDurationMs !== null &&
      turnTotalDurationMs >= SLOW_TURN_TOTAL_MS) ||
    (turnTimeToFirstPartMs !== null &&
      turnTimeToFirstPartMs >= SLOW_TURN_TTFT_MS);
  if (isSlowTurn) {
    logger.info("[AI Stream] Slow turn completed", {
      apiProvider: modelConfig.apiProvider,
      upstreamProvider:
        upstreamCost?.upstreamProvider ?? state.p.ctx.upstreamProvider ?? null,
      model,
      providerModel: modelConfig.providerModel,
      totalDurationMs: turnTotalDurationMs,
      timeToFirstPartMs: turnTimeToFirstPartMs,
      timeToFirstTokenMs: turnTimeToFirstTokenMs,
      streamingTimeMs: turnStreamingTimeMs,
      steps: state.p.ctx.tokenStepCount,
      inputTokens: finalInputTokens,
      outputTokens: finalOutputTokens,
      reasoningTokens,
      finishReason: finishReason ?? null,
      threadId,
    });
  }

  const providerErrorText = state.p.ctx.lastProviderErrorText;
  const providerFailed = finishReason === "error" || providerErrorText !== null;
  const providerKey = providerErrorTranslationKey(
    providerErrorText,
    explicitUpstreamHttpStatus(providerErrorText),
  );
  const activeProviderRequestId = state.p.ctx.activeProviderRequestId;
  const providerStepEvidence = {
    requestIds: state.p.ctx.providerJobIds.filter((id) =>
      /^[a-z0-9_.:-]{1,128}$/i.test(id),
    ),
    answerTextStreamed: state.p.ctx.turnHasAnswerText,
    terminalStep: {
      requestId:
        activeProviderRequestId &&
        /^[a-z0-9_.:-]{1,128}$/i.test(activeProviderRequestId)
          ? activeProviderRequestId
          : null,
      answerTextStreamed: state.p.ctx.stepHasAnswerText,
      outputChars: state.p.ctx.currentAssistantContent.length,
    },
    inputTokens: finalInputTokens,
    outputTokens: finalOutputTokens,
    cachedInputTokens: finalCachedInputTokens,
    maxOutputTokens: state.p.ctx.creditBudgetOutputTokens,
    completedTokenSteps: state.p.ctx.tokenStepCount,
    waitingToolResults: state.p.ctx.pendingToolMessages.size,
    warningCount: streamWarnings?.length ?? 0,
    initialPromptImageCount:
      providerFailed || finishReason === "content-filter"
        ? summarizePromptImages(messages).count
        : undefined,
  };
  if (finishReason === "error") {
    // The provider's error part (if any) was already logged where it arrived,
    // classified transient (warn) vs real (error). Only a finishReason=error
    // with NO error part is unexplained - that one stays an error.
    const rawFinishReason = completion
      ? completion.rawFinishReason
      : await Promise.resolve(streamResult.rawFinishReason).catch(() => null);
    (providerErrorText === null ? logger.error : logger.warn).bind(logger)(
      "[AI Stream] Provider returned finishReason=error",
      {
        model,
        threadId,
        providerError: providerErrorText,
        providerNativeFinishReason:
          rawFinishReason && /^[A-Za-z0-9_.-]{1,80}$/.test(rawFinishReason)
            ? rawFinishReason
            : null,
        providerErrorPartReceived: providerErrorText !== null,
        providerFailureKey: providerKey,
        providerStepEvidence,
        apiProvider: modelConfig.apiProvider,
        providerModel: modelConfig.providerModel,
        offeredToolCount: Object.keys(state.p.tools ?? {}).length,
        partialOutputChars: state.p.ctx.currentAssistantContent.length,
        totalTokens: finalTotalTokens,
        warnings: JSON.stringify(streamWarnings ?? []),
        messageCount: messages.length,
        messageRoles: messages.map((m) => m.role).join(","),
        lastMessageRole: messages[messages.length - 1]?.role,
      },
    );
  }

  if (finishReason === "error" || finishReason === "content-filter") {
    state.p.ctx.providerFailureFinishReason = finishReason;
  }

  if (finishReason === "content-filter") {
    // ONE row per refusal: it carries the finish reasons, the provider's
    // request id and the empty-stream fields, so the empty-stream branch
    // below and the client bubble (CONTENT_FILTERED) do not report the same
    // event again (prod 2026-11-26: 3 rows per refusal).
    const [filterRawFinishReason, filterStep] = await Promise.all([
      completion
        ? completion.rawFinishReason
        : Promise.resolve(streamResult.rawFinishReason).catch(() => null),
      completion
        ? completion.finalStep
        : Promise.resolve(streamResult.finalStep).catch(() => null),
    ]);
    const filterUsage = filterStep?.usage;
    const servingProvider =
      filterStep?.providerMetadata?.[modelConfig.apiProvider]?.provider;
    const emptyStream = !(
      state.p.ctx.currentAssistantMessageId &&
      state.p.ctx.currentAssistantContent
    );
    // The provider refused before writing anything and metered nothing: no
    // step completed, zero tokens, no answer text. The turn bills zero credits
    // and the user gets the localized CONTENT_FILTERED bubble below (counted
    // client side as "[chat] Provider content-filter refusal rendered"), so
    // this is a handled provider outcome, not a fault. Any partial output,
    // metered token or completed step keeps the warning (prod 2026-12-06
    // 16:22, Claude Sonnet via OpenRouter, zero debit for both request ids).
    const unbilledRefusal =
      emptyStream &&
      !state.p.ctx.turnHasAnswerText &&
      state.p.ctx.currentAssistantContent.length === 0 &&
      state.p.ctx.tokenStepCount === 0 &&
      finalInputTokens === 0 &&
      finalOutputTokens === 0 &&
      reasoningTokens === 0;
    (unbilledRefusal ? logger.info : logger.warn).bind(logger)(
      unbilledRefusal
        ? OperationalOutcome.UNBILLED_CONTENT_FILTER_REFUSAL
        : "[AI Stream] Provider content filter triggered",
      {
        model,
        threadId,
        apiProvider: modelConfig.apiProvider,
        providerModel: modelConfig.providerModel,
        finishReason,
        providerNativeFinishReason:
          filterRawFinishReason &&
          /^[A-Za-z0-9_.-]{1,80}$/.test(filterRawFinishReason)
            ? filterRawFinishReason
            : null,
        providerRequestIds: state.p.ctx.providerJobIds.join(","),
        providerStepEvidence,
        terminalFilterEvidence: {
          resultPartTypes: filterStep
            ? [...new Set(filterStep.content.map((part) => part.type))]
            : null,
          upstreamProvider:
            typeof servingProvider === "string" &&
            /^[a-z0-9][a-z0-9 /_.-]{0,79}$/i.test(servingProvider)
              ? servingProvider
              : null,
          inputTokens: filterUsage?.inputTokens ?? null,
          outputTokens: filterUsage?.outputTokens ?? null,
          reasoningTokens:
            filterUsage?.outputTokenDetails?.reasoningTokens ?? null,
          rawUsagePresent:
            filterUsage?.raw !== undefined && filterUsage.raw !== null,
        },
        providerError: state.p.ctx.lastProviderErrorText,
        partialOutputChars: state.p.ctx.currentAssistantContent.length,
        emptyStream,
        steps: state.p.ctx.tokenStepCount,
        inputTokens: finalInputTokens,
        outputTokens: finalOutputTokens,
        reasoningTokens,
        outputCapped: state.p.ctx.creditBudgetCapped,
      },
    );
    const { ctx, user, t } = state.p;
    await ctx.dbWriter.emitErrorMessage({
      threadId,
      errorType: StreamErrorType.CONTENT_FILTERED,
      error: fail({
        message: t("errors.contentFiltered"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      }),
      content: t("errors.contentFiltered"),
      parentId: ctx.lastParentId,
      sequenceId: ctx.lastSequenceId,
      user,
    });
  }

  // ── Stream completion: finalize message, flush TTS, deduct credits, cleanup.
  //
  // SSE event ordering (matches what frontend expects):
  //   CONTENT_DONE → TOKENS_UPDATED → CREDITS_DEDUCTED
  //
  // DB write ordering:
  //   content flush → token metadata → credit deduction
  const { ctx, ttsHandler, user, t } = state.p;
  // A paused turn ends with a neutral notice and the Continue action.
  const { headless, relayReceiver } = state.p.toolExecutionContext;
  const hitOutputLimit =
    finishReason === "length" &&
    ctx.turnHasAnswerText &&
    ctx.currentAssistantMessageId !== null &&
    ctx.currentAssistantContent.length > 0 &&
    (!headless || relayReceiver === true);
  const pausedAt: TurnPause | null =
    !providerFailed &&
    finishReason !== "content-filter" &&
    !ctx.creditBudgetStopped &&
    !(ctx.creditBudgetCapped && finishReason === "length")
      ? (turnPause(ctx) ?? (hitOutputLimit ? { kind: "output" } : null))
      : null;
  const budgetMessageKey = ctx.creditBudgetStopped
    ? "errors.insufficientCredits"
    : "errors.creditBudgetReached";
  // The loop stopped before a step the balance could not pay, after earlier
  // steps (tool calls) ran: name the cost and what is left. The bare "not
  // enough credits" line hit ~45 users a week after a paid tool step, with no
  // numbers (prod 2026-11-28..12-04). Credits held by another reply keep the
  // generic line: their balance is not the problem.
  const stoppedStep = ctx.creditBudgetNextStep;
  const budgetMessage =
    state.p.dailyLimitMessage ??
    (ctx.creditBudgetStopped &&
    stoppedStep !== null &&
    stoppedStep.poolRefusal === undefined &&
    ctx.tokenStepCount > 0
      ? t("errors.balanceStoppedBeforeAnswer", {
          cost: formatCreditAmount(stoppedStep.requiredCredits, state.p.locale),
          balance: formatCreditAmount(
            Math.max(0, stoppedStep.remainingCredits),
            state.p.locale,
          ),
        })
      : t(budgetMessageKey));
  const outputLimitedBeforeAnswer = isEmptyAnswer && finishReason === "length";
  // The copy states the charge: free when nothing was billed, provider cost
  // without platform fee when earlier tool steps were billed.
  const emptyAnswerKey =
    actualCreditCost > 0
      ? wireCharge
        ? outputLimitedBeforeAnswer
          ? "errors.outputLimitBeforeAnswerBilled"
          : "errors.noResponse"
        : outputLimitedBeforeAnswer
          ? "errors.outputLimitBeforeAnswer"
          : "errors.emptyAnswer"
      : outputLimitedBeforeAnswer
        ? "errors.outputLimitBeforeAnswerFree"
        : "errors.emptyAnswerFree";
  const usage = {
    inputTokens: finalInputTokens,
    outputTokens: finalOutputTokens,
    totalTokens: finalTotalTokens,
    cachedInputTokens: finalCachedInputTokens,
    cacheWriteTokens: finalCacheWriteTokens,
  };

  // Finalize current ASSISTANT message if exists.
  // Emits CONTENT_DONE and does the final DB flush.
  if (ctx.currentAssistantMessageId && ctx.currentAssistantContent) {
    logger.debug("[AI Stream] Calling finalizeAssistantMessage", {
      messageId: ctx.currentAssistantMessageId,
      contentLength: ctx.currentAssistantContent.length,
    });
    await finalizeAssistant(state, {
      currentAssistantMessageId: ctx.currentAssistantMessageId,
      currentAssistantContent: ctx.currentAssistantContent,
      isInReasoningBlock: ctx.isInReasoningBlock,
      finishReason: finishReason ?? null,
      totalTokens: usage.totalTokens ?? null,
      promptTokens: usage.inputTokens ?? null,
      completionTokens: usage.outputTokens ?? null,
    });
  } else {
    logger.debug("[AI Stream] Skipping finalization", {
      hasCurrentAssistantMessageId: !!ctx.currentAssistantMessageId,
      hasCurrentAssistantContent: !!ctx.currentAssistantContent,
    });
  }

  // Flush TTS handler to emit any remaining audio
  if (ttsHandler) {
    await ttsHandler.flush();
    logger.debug("[AI Stream] TTS handler flushed");
  }

  // Emit TOKENS_UPDATED after CONTENT_DONE so frontend processes message finalization first
  const messageIdForTokens =
    ctx.lastAssistantMessageId || ctx.currentAssistantMessageId;

  if (messageIdForTokens) {
    // True TTFT: time from request sent to first token received
    const timeToFirstToken =
      ctx.requestStartTime !== null && ctx.streamStartTime !== null
        ? ctx.streamStartTime - ctx.requestStartTime
        : null;
    // Total streaming duration: time from first token to stream end
    const streamingTime =
      ctx.streamStartTime !== null ? Date.now() - ctx.streamStartTime : null;

    // Write token metadata to DB. This is a no-op if finalizeAssistantMessage already wrote
    // it via writeContentAndTokens, but is essential when finalization was skipped (the common
    // case for multi-step streams where content was flushed via throttled writes).
    await ctx.dbWriter.writeTokenMetadataOnly(messageIdForTokens, {
      turnTiming: state.p.timing?.snapshot(),
      promptTokens: usage.inputTokens,
      completionTokens: usage.outputTokens,
      finishReason: finishReason ?? null,
      cachedInputTokens: usage.cachedInputTokens,
      cacheWriteTokens: usage.cacheWriteTokens,
      timeToFirstToken,
      streamingTime,
      creditCost: actualCreditCost,
    });

    ctx.dbWriter.emitTokensUpdated({
      messageId: messageIdForTokens,
      promptTokens: usage.inputTokens,
      completionTokens: usage.outputTokens,
      totalTokens: usage.totalTokens,
      cachedInputTokens: usage.cachedInputTokens,
      cacheWriteTokens: usage.cacheWriteTokens,
      timeToFirstToken,
      streamingTime,
      finishReason: finishReason ?? null,
      creditCost: actualCreditCost,
    });

    // The wallet ran out: the output hit its balance cap, or the tool loop
    // stopped before a step it could not pay. Say so instead of leaving a
    // cut-off (or blank) reply unexplained.
    // A capped step that produced no answer was also cut by the balance:
    // some providers report "stop" (not "length") when max_tokens runs out
    // mid-reasoning (prod 2026-11-17, deepseek-v4-pro guests).
    const budgetCut =
      !providerFailed &&
      finishReason !== "content-filter" &&
      (ctx.creditBudgetStopped ||
        (ctx.creditBudgetCapped &&
          (finishReason === "length" || (isEmptyAnswer && pausedAt === null))));
    if (budgetCut) {
      logger.info("[AI Stream] Turn cut short by the remaining balance", {
        // Class: where the budget cut and whether an answer survived. The
        // thread, model, step count and token caps are per occurrence and
        // stay out of the fingerprint (2026-11-27: 26 rows, one per model).
        refusalDetail: {
          threadId,
          model,
          steps: ctx.tokenStepCount,
          maxOutputTokens: ctx.creditBudgetOutputTokens,
          configuredOutputModalities: modelConfig.outputs,
        },
        finishReason: finishReason ?? null,
        loopStopped: ctx.creditBudgetStopped,
        budgetCutStage: ctx.creditBudgetStopped ? "next-step-input" : "output",
        budgetNextInputTokens: ctx.creditBudgetNextStep?.inputTokens ?? null,
        budgetNextRequiredCredits:
          ctx.creditBudgetNextStep?.requiredCredits ?? null,
        budgetNextRemainingCredits:
          ctx.creditBudgetNextStep?.remainingCredits ?? null,
        outputCapped: ctx.creditBudgetCapped,
        balanceEvidence: {
          gate: ctx.creditBudgetNextStep?.poolRefusal
            ? "pool-reservation"
            : ctx.creditBudgetStopped
              ? "turn-budget"
              : "output-cap",
          ...ctx.creditBudgetNextStep?.poolRefusal,
          spendableCreditsAtStart: state.p.creditBalance,
          creditsAlreadyDeducted: ctx.dbWriter.totalCreditsDeducted,
          lastReportedPromptTokens: ctx.lastStepInputTokens,
          completedUpstreamCostSteps: ctx.upstreamCostSteps,
          completedFallbackCostSteps: ctx.upstreamCostMissingSteps,
        },
        isEmptyAnswer,
        errorKey: ErrorResponseTypes.PAYMENT_REQUIRED.errorKey,
        creditCost: actualCreditCost,
      });
      await ctx.dbWriter.emitErrorMessage({
        threadId,
        errorType: StreamErrorType.STREAM_ERROR,
        error: fail({
          message: budgetMessage,
          errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
        }),
        content: budgetMessage,
        parentId: ctx.lastParentId,
        sequenceId: ctx.lastSequenceId,
        user,
      });
    } else if (
      pausedAt === null &&
      (isEmptyAnswer || providerFailed) &&
      finishReason !== "content-filter"
    ) {
      // The turn created a message but never answered (reasoning-only, or
      // tool calls with no reply): without this the user sees a
      // blank/thinking-only bubble with a charge. content-filter already
      // showed its own message.
      const errorKey = providerFailed
        ? (providerKey ?? "errors.streamError")
        : emptyAnswerKey;
      const errorMessageId = crypto.randomUUID();
      if (isEmptyAnswer) {
        const [rawFinishReason, toolCalls] = await Promise.all([
          completion
            ? completion.rawFinishReason
            : streamResult.rawFinishReason,
          completion ? completion.toolCalls : streamResult.toolCalls,
        ]);
        logger.warn("[AI Stream] Turn ended without answer text", {
          threadId,
          model,
          apiProvider: modelConfig.apiProvider,
          providerModel: modelConfig.providerModel,
          finishReason: finishReason ?? null,
          rawFinishReason: rawFinishReason ?? null,
          offeredToolCount: Object.keys(state.p.tools ?? {}).length,
          finalStepToolCallCount: toolCalls.length,
          steps: ctx.tokenStepCount,
          outputTokens: usage.outputTokens,
          reasoningTokens,
          creditCost: actualCreditCost,
          creditCostBeforeMarkupWaiver: fullCreditCost,
          providerStepEvidence,
          streamFailureEvidence: {
            errorMessageId,
            presentedErrorKey: errorKey,
            providerFailureKey: providerKey,
            sawProviderErrorPart: providerErrorText !== null,
            assistantContentChars: ctx.currentAssistantContent.length,
          },
          stepLimitReached: ctx.reachedTurnStepLimit,
          forcedAnswerStep: ctx.forcedAnswerStepUsed,
        });
      }
      await ctx.dbWriter.emitErrorMessage({
        threadId,
        messageId: errorMessageId,
        errorType: StreamErrorType.STREAM_ERROR,
        error: fail({
          message: t(errorKey),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        }),
        content: t(errorKey),
        parentId: ctx.lastParentId,
        sequenceId: ctx.lastSequenceId,
        user,
      });
    }
  } else {
    // Provider returned an empty stream - no text was generated.
    // Emit CONTENT_DONE on the pre-generated ID so the frontend closes the pending slot,
    // then show an error bubble so the user knows something went wrong.
    // finishReason "error" means the provider's error part was already logged
    // (with its cause); "content-filter" is the provider refusing the prompt.
    // Neither is a bug of ours - only an unexplained empty stream is an error.
    const explained =
      finishReason === "error" || finishReason === "content-filter";
    const emptyKey = providerFailed
      ? (providerKey ?? "errors.streamError")
      : ctx.creditBudgetStopped || ctx.creditBudgetCapped
        ? budgetMessageKey
        : isEmptyAnswer || actualCreditCost > 0
          ? emptyAnswerKey
          : "errors.noResponse";
    const errorMessageId = crypto.randomUUID();
    const rawFinishReason = completion
      ? completion.rawFinishReason
      : await Promise.resolve(streamResult.rawFinishReason).catch(() => null);
    // providerError carries the error part that preceded the empty stream
    // (if any) so this line is self-explanatory without correlating rows.
    const emptyStreamMeta = {
      threadId,
      model,
      apiProvider: modelConfig.apiProvider,
      providerModel: modelConfig.providerModel,
      providerError: ctx.lastProviderErrorText,
      totalTokens: usage.totalTokens,
      outputTokens: usage.outputTokens,
      reasoningTokens,
      finishReason: finishReason ?? null,
      outputCapped: ctx.creditBudgetCapped,
      maxOutputTokens: ctx.creditBudgetOutputTokens,
      configuredOutputModalities: modelConfig.outputs,
      loopStopped: ctx.creditBudgetStopped,
      providerStepEvidence,
      streamFailureEvidence: {
        errorMessageId:
          pausedAt !== null || finishReason === "content-filter"
            ? null
            : errorMessageId,
        presentedErrorKey:
          pausedAt !== null || finishReason === "content-filter"
            ? null
            : emptyKey,
        nativeFinishReason:
          rawFinishReason && /^[a-z0-9._-]{1,80}$/i.test(rawFinishReason)
            ? rawFinishReason
            : null,
        providerFailureKey: providerKey,
        writerSawAssistant: ctx.dbWriter.lastAssistantMessageId !== null,
        threadGoneWrites: ctx.dbWriter.threadGoneWrites,
        turnHadAnswerText: ctx.turnHasAnswerText,
        turnHadOutputTokens: usage.outputTokens > 0,
      },
    };
    if (pausedAt !== null) {
      logger.debug(
        "[AI Stream] Paused after tool rounds without assistant text",
        emptyStreamMeta,
      );
    } else if (finishReason === "content-filter") {
      // Already reported once, with these fields, by
      // "[AI Stream] Provider content filter triggered" above.
      logger.debug(
        "[AI Stream] Content-filtered empty stream (reported above)",
        emptyStreamMeta,
      );
    } else if (explained) {
      logger.warn(
        "[AI Stream] Provider returned empty stream - no assistant message created",
        emptyStreamMeta,
      );
    } else {
      logger.error(
        "[AI Stream] Provider returned empty stream - no assistant message created",
        emptyStreamMeta,
      );
    }
    ctx.dbWriter.emitContentDoneRaw({
      messageId: ctx.preGeneratedAssistantMessageId,
      content: "",
      totalTokens: null,
      finishReason: finishReason ?? null,
    });
    // A content filter already emitted its specific error above. All other
    // empty streams need a visible explanation, including balance caps.
    if (finishReason !== "content-filter" && pausedAt === null) {
      const emptyMessage =
        emptyKey === budgetMessageKey ? budgetMessage : t(emptyKey);
      await ctx.dbWriter.emitErrorMessage({
        threadId,
        messageId: errorMessageId,
        errorType: StreamErrorType.STREAM_ERROR,
        error: fail({
          message: emptyMessage,
          errorType:
            emptyKey === "errors.creditBudgetReached" ||
            emptyKey === "errors.insufficientCredits"
              ? ErrorResponseTypes.PAYMENT_REQUIRED
              : providerFailed ||
                  emptyKey === "errors.outputLimitBeforeAnswer" ||
                  emptyKey === "errors.outputLimitBeforeAnswerBilled" ||
                  emptyKey === "errors.outputLimitBeforeAnswerFree"
                ? ErrorResponseTypes.EXTERNAL_SERVICE_ERROR
                : ErrorResponseTypes.INTERNAL_ERROR,
        }),
        content: emptyMessage,
        parentId: ctx.lastParentId,
        sequenceId: ctx.lastSequenceId,
        user,
      });
    }
  }

  if (pausedAt !== null) {
    let content: TranslatedKeyType;
    let errorType: StreamErrorType;
    switch (pausedAt.kind) {
      case "steps":
        content = t("info.turnStepLimit", { steps: pausedAt.steps.toString() });
        errorType = StreamErrorType.TURN_STEP_LIMIT;
        break;
      case "credits":
        content = t("info.turnCreditLimit", {
          used: formatTurnCredits(pausedAt.used),
          limit: pausedAt.limit.toString(),
        });
        errorType = StreamErrorType.TURN_CREDIT_LIMIT;
        break;
      case "output":
        content = t("info.turnOutputLimit");
        errorType = StreamErrorType.TURN_OUTPUT_LIMIT;
        break;
      case "repeat":
        content = t("info.repeatedToolCall", {
          tool: pausedAt.toolName,
          count: pausedAt.count.toString(),
        });
        errorType = StreamErrorType.TURN_REPEATED_TOOL_CALL;
        break;
    }
    await ctx.dbWriter.emitErrorMessage({
      threadId,
      errorType,
      error: fail({
        message: content,
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      }),
      content,
      ...(pausedAt.kind === "steps" ? { turnStepLimit: pausedAt.steps } : {}),
      ...(pausedAt.kind === "credits"
        ? {
            turnCreditLimit: {
              limit: pausedAt.limit,
              used: roundTurnCredits(pausedAt.used),
            },
          }
        : {}),
      parentId:
        pausedAt.kind === "output"
          ? ctx.currentAssistantMessageId
          : ctx.lastParentId,
      sequenceId: ctx.lastSequenceId,
      user,
    });
  }

  logger.debug("[AI Stream] Stream completed", {
    totalTokens: usage.totalTokens,
  });

  // Deduct credits AFTER successful completion (not optimistically).
  // DB write happens before the SSE event so the client never sees
  // a CREDITS_DEDUCTED event for something that wasn't actually deducted.
  state.p.ctx.tokensBilled = true;
  await ctx.dbWriter.deductAndEmitCredits({
    user,
    amount: actualCreditCost,
    feature: model,
    type: "model",
    model,
    tokenUsage: wireCharge?.tokenUsage ?? {
      cachedInputTokens: finalCachedInputTokens,
      cacheWriteTokens: finalCacheWriteTokens,
    },
    upstreamCost,
    apiProvider: modelConfig.apiProvider,
    turnBudget: {
      startingCredits: state.p.creditBalance,
      trackedModelSteps: wireCharge?.requestCount ?? ctx.tokenStepCount,
      settlement: "completed-turn",
      lastStepOutputTokenLimit: ctx.creditBudgetOutputTokens,
      totalInputTokens: usage.inputTokens,
      totalOutputTokens: usage.outputTokens,
    },
    settlesTurnHolds: true,
    providerJob:
      wireCharge?.providerJob ?? mergeProviderJobIds(ctx.providerJobIds),
  });

  // Flush ALL pending throttled writes BEFORE signaling idle. Anyone who
  // reads the thread the moment streamingState flips (queued turns, tests,
  // mirrors) must see every message committed — cleanup()'s fire-and-forget
  // flush is too late and left the tip message uncommitted ("parent not
  // committed" on the next turn).
  await ctx.dbWriter.flushAll();
  await state.p.nativeSession?.finalize(ctx.lastParentId, logger);

  // Clear streaming state in DB + registry — owned clear: no-ops if a newer
  // stream (queued turn, revival) has taken over the claim.
  await clearStreamingState(
    threadId,
    logger,
    user,
    state.p.toolExecutionContext.streamRunId,
  );

  // Fire-and-forget: mirror the finished thread to connected peers via the
  // thread-updated remote EVENT (column-gated by syncEligible/incognito, NOT by
  // syncScope — placement is event-driven and independent of the pull-sync
  // domain). The live message events already streamed; this push carries
  // title/placement (origin folder chain) so the peer's mirror lands at
  // REMOTE/<origin>/<path>.
  if (!user.isPublic) {
    const mirrorUserId = user.id;
    void import("../../../chat/threads/sync-provider")
      .then(({ pushThreadSync }) =>
        pushThreadSync(threadId, mirrorUserId, logger),
      )
      .catch(() => {
        // Intentional no-op: mirror push is best-effort (pull-sync converges)
      });
  }

  // No embedding work at finalize. Per-MESSAGE vectors are written AT
  // MESSAGE-WRITE TIME (createUserMessage + emitContentDone). The thread STUB
  // (title/description → cortex_nodes) is a function of the thread's IDENTITY,
  // which only changes on rename — so it is embedded there (rename/repository)
  // and nowhere else. Embedding it on every turn-finalize was pure re-work.

  // Cleanup stream context
  ctx.cleanup();
}
