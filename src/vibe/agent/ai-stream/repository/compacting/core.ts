/**
 * Compacting shared primitives
 * Used by both the pre-stream CompactingHandler and the MidStreamCompactingHandler:
 * the summarization instructions and the summarization LLM stream skeleton.
 * Each handler keeps its own input preparation and failure policy.
 */

import "server-only";

import {
  type FinishReason,
  type ModelMessage,
  streamText,
  type TextStreamPart,
  type ToolSet,
} from "ai";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import type { EndpointLogger } from "next-vibe/logger/types";

import type { ChatMessage } from "../../../chat/db";
import { ApiProvider } from "../../../models/models";
import {
  extractLanguageModelRequestId,
  mergeProviderJobIds,
} from "../../../shared/provider-job-id";
import { ChatModelId, type ChatModelOption } from "../../models";
import {
  type OpenUncensoredCharge,
  takeOpenUncensoredCharge,
} from "../../providers/openuncensored";
import {
  type InlineThinkEvent,
  InlineThinkSplitter,
} from "../core/inline-think-splitter";
import { worstCaseInputCredits } from "../core/input-cost-gate";
import type { ToolExecutionContextImpl } from "../core/stream";
import { estimateInputTokens } from "../core/token-estimator";
import type { CompactionProviderTiming } from "../core/turn-timing";
import { readCacheUsage, TokenAccumulator } from "../loop/token-accumulator";

/**
 * Hard cap for the compacting LLM call. Summarization of a large thread
 * streams well within this; only a stalled provider connection exceeds it.
 */
const COMPACTING_LLM_TIMEOUT_MS = 600_000;

/** Match the main stream's tolerance for approximate prompt estimates. */
const COMPACTING_CONTEXT_REFUSAL_FACTOR = 1.5;

/**
 * Build compacting instructions (without conversation text)
 */
export function buildCompactingInstructions(): string {
  return `You are a conversation summarizer. Your task is to compress the conversation history above into a compact summary that preserves all essential context for continuing the conversation.

**What to preserve:**
- Key decisions, conclusions, and outcomes reached
- Important facts, data, or values mentioned by the user
- User preferences, constraints, and goals stated
- Significant code, technical details, or instructions (keep verbatim if important)
- The most recent topic/task being worked on
- Results of tool calls and actions taken
- CDN URLs for images, audio, and video - copy these verbatim exactly as they appear (e.g. https://...)

**What to omit:**
- System instructions, skill personas, or role-play framing
- Tool definitions, function signatures, or available-tool descriptions
- Greetings, pleasantries, and filler exchanges
- Redundant or superseded information
- Any content that is only relevant to the system and not to the user conversation

**Format:**
- Write in past tense from a neutral observer perspective
- Group related points together
- Use bullet points for clarity
- Output ONLY the summary - no preamble, no meta-commentary, no section headers like "Summary:"`;
}

type CompactingInterruption =
  | "compacting-deadline"
  | "outer-stream"
  | "stream-abort";

/**
 * Outcome of the shared summarization stream. The caller decides the failure
 * policy per status:
 * - "input-context-exceeded": the summarizer input exceeds its context window.
 * - "done": finish part received, non-empty summary, emitCompactingDone emitted.
 * - "no-finish": stream ended or was interrupted before a finish part; no
 *   emitCompactingDone was emitted.
 * - "empty": finish part received but the summary was blank; nothing emitted.
 * - "stream-error": the fullStream yielded an error part; nothing emitted.
 * - "exception": streamText / iteration threw; nothing emitted.
 */
export type CompactingLLMOutcome =
  | { status: "done"; compactedSummary: string }
  | { status: "input-unaffordable" }
  | { status: "input-context-exceeded"; inputTokens: number }
  | {
      status: "no-finish";
      compactedSummary: string;
      interruption: CompactingInterruption | null;
      diagnostics: {
        model: ChatModelId;
        apiProvider: ApiProvider;
        providerModel: string;
        streamFailureEvidence: {
          compactingMessageId: string;
          elapsedMs: number;
          timeoutMs: number;
          lastPartType: TextStreamPart<ToolSet>["type"] | null;
          sdkProvider: string | null;
          sdkModelId: string;
          reasoningDeltaCount: number;
          reasoningChars: number;
          summaryChars: number;
        };
      };
    }
  | {
      status: "empty";
      inputTokens: number;
      outputTokens: number;
      reasoningTokens: number | null;
      reasoningChars: number;
      finishReason: FinishReason;
    }
  | { status: "stream-error"; error: Error }
  | { status: "exception"; error: Error };

/**
 * Run the summarization LLM stream shared by pre-stream and mid-stream
 * compacting: no system prompt, no tools, temperature 0.3 when supported,
 * hard timeout, text-delta accumulation with emitCompactingDelta, and on a
 * successful finish: usage-based credit accounting + emitCompactingDone.
 * All error/empty handling (emitCompactingFailed, emitError, aborts) stays
 * with the caller - policies differ between the two handlers.
 */
export async function runCompactingLLM(params: {
  compactingMessages: ModelMessage[];
  providerModel: Parameters<typeof streamText>[0]["model"];
  modelConfig: ChatModelOption;
  remainingCredits: number;
  model: ChatModelId;
  compactingMessageId: string;
  threadId: string;
  /** Forwarded verbatim into emitCompactingDone (mid-stream passes []). */
  messagesToCompact: ChatMessage[];
  user: JwtPayloadType;
  abortSignal: AbortSignal;
  ctx: ToolExecutionContextImpl;
  logger: EndpointLogger;
}): Promise<CompactingLLMOutcome> {
  const {
    compactingMessages: sourceMessages,
    providerModel,
    modelConfig,
    model,
    compactingMessageId,
    threadId,
    messagesToCompact,
    user,
    abortSignal,
    ctx,
    logger,
  } = params;
  // The summary preserves decisions, answers and tool results. The model's
  // private reasoning may be long and is irrelevant to that handoff.
  const compactingMessages = sourceMessages.flatMap(
    (message): ModelMessage[] => {
      if (message.role !== "assistant" || !Array.isArray(message.content)) {
        return [message];
      }
      const content = message.content.filter(
        (part) => part.type !== "reasoning",
      );
      return content.length > 0 ? [{ ...message, content }] : [];
    },
  );

  const estimatedInputTokens = estimateInputTokens(
    compactingMessages,
    "",
    undefined,
  );
  // The summarizer runs before the main conversation's context guard. It
  // needs its own admission check after conversion and reasoning removal.
  if (
    estimatedInputTokens >
    modelConfig.contextWindow * COMPACTING_CONTEXT_REFUSAL_FACTOR
  ) {
    return {
      status: "input-context-exceeded",
      inputTokens: estimatedInputTokens,
    };
  }

  const inputCredits = worstCaseInputCredits(modelConfig, estimatedInputTokens);
  if (inputCredits > Math.max(0, params.remainingCredits)) {
    logger.info(OperationalOutcome.COMPACTING_INPUT_UNAFFORDABLE, {
      model,
      apiProvider: modelConfig.apiProvider,
      providerModel: modelConfig.providerModel,
      inputTokens: estimatedInputTokens,
      inputCredits,
      remainingCredits: params.remainingCredits,
      streamFailureEvidence: {
        threadId,
        compactingMessageId,
        streamRunId: ctx.streamRunId ?? null,
        parentStep: ctx.tokenStepCount,
        inputMessageCount: compactingMessages.length,
        messagesToCompact: messagesToCompact.length,
        providerDispatched: false,
      },
    });
    return { status: "input-unaffordable" };
  }

  const temperatureParam =
    modelConfig?.features.supportsTemperature !== false
      ? { temperature: 0.3 }
      : {};

  let compactedSummary = "";
  let finishHandled = false;
  let lastPartType: TextStreamPart<ToolSet>["type"] | null = null;
  let reasoningDeltaCount = 0;
  let reasoningChars = 0;
  const requestStartedAt = Date.now();
  const monotonicStartedAt = performance.now();
  const requestedReasoningEffort =
    modelConfig.apiProvider === ApiProvider.OPENUNCENSORED &&
    (modelConfig.providerModel === ChatModelId.GLM_5_3_FLASH_UNCENSORED ||
      modelConfig.providerModel === ChatModelId.GLM_5_3_UNCENSORED)
      ? "high"
      : null;
  const providerTiming: CompactionProviderTiming = {
    providerModel: modelConfig.providerModel,
    estimatedInputTokens,
    inputMessageCount: compactingMessages.length,
    requestedReasoningEffort,
    elapsedMs: 0,
    summaryChars: 0,
  };
  const elapsedMs = (): number =>
    Math.round(performance.now() - monotonicStartedAt);
  const timeoutSignal = AbortSignal.timeout(COMPACTING_LLM_TIMEOUT_MS);
  const compactingSignal = AbortSignal.any([abortSignal, timeoutSignal]);
  let wireSettlement: Promise<OpenUncensoredCharge | null> | undefined;
  const settleWireCharge = (): Promise<OpenUncensoredCharge | null> => {
    wireSettlement ??= (async (): Promise<OpenUncensoredCharge | null> => {
      const charge = await takeOpenUncensoredCharge(
        providerModel,
        "compacting",
      );
      if (charge && charge.credits > 0) {
        await ctx.dbWriter.deductAndEmitCredits({
          user,
          amount: charge.credits,
          feature: `compacting-${model}`,
          type: "model",
          model,
          apiProvider: ApiProvider.OPENUNCENSORED,
          upstreamCost: charge.upstreamCost,
          tokenUsage: charge.tokenUsage,
          providerJob: charge.providerJob,
        });
      }
      return charge;
    })();
    return wireSettlement;
  };

  const withoutFinish = (): CompactingLLMOutcome => {
    let interruption: CompactingInterruption | null = null;
    if (compactingSignal.aborted) {
      interruption =
        timeoutSignal.aborted &&
        compactingSignal.reason === timeoutSignal.reason
          ? "compacting-deadline"
          : "outer-stream";
    } else if (lastPartType === "abort") {
      interruption = "stream-abort";
    }
    return {
      status: "no-finish",
      compactedSummary,
      interruption,
      diagnostics: {
        model,
        apiProvider: modelConfig.apiProvider,
        providerModel: modelConfig.providerModel,
        streamFailureEvidence: {
          compactingMessageId,
          elapsedMs: elapsedMs(),
          timeoutMs: COMPACTING_LLM_TIMEOUT_MS,
          lastPartType,
          sdkProvider:
            typeof providerModel === "string" ? null : providerModel.provider,
          sdkModelId:
            typeof providerModel === "string"
              ? providerModel
              : providerModel.modelId,
          reasoningDeltaCount,
          reasoningChars,
          summaryChars: compactedSummary.length,
        },
      },
    };
  };

  try {
    const streamResult = await streamText({
      model: providerModel,
      // Do NOT pass system prompt or tools - compacting is a pure summarization
      // task that should not be influenced by skill personas, tool definitions,
      // or other system-level instructions that would bloat the context.
      messages: compactingMessages,
      allowSystemInMessages: true,
      ...temperatureParam,
      // OpenUncensored GLM 5.3 uses max reasoning unless requested. The
      // flagship spent 7,236 reasoning tokens before returning a 771-char summary.
      providerOptions: requestedReasoningEffort
        ? {
            [ApiProvider.OPENUNCENSORED]: {
              reasoningEffort: requestedReasoningEffort,
            },
          }
        : undefined,
      // Hard cap: a stalled provider must fail the compacting call quickly
      // (the caller aborts the stream cleanly) instead of holding the
      // thread until a network-level timeout minutes later.
      abortSignal: compactingSignal,
      onStepEnd: (step): void => {
        providerTiming.sdkProviderMs = Math.round(
          step.performance.responseTimeMs,
        );
        providerTiming.finishReason = step.finishReason;
        providerTiming.inputTokens = step.usage.inputTokens;
        providerTiming.outputTokens = step.usage.outputTokens;
        providerTiming.reasoningTokens =
          step.usage.outputTokenDetails.reasoningTokens;
      },
    });

    // Inline <think>…</think> reasoning never belongs in the summary.
    const inlineThink = new InlineThinkSplitter();
    const appendSummary = (events: InlineThinkEvent[]): void => {
      for (const event of events) {
        if (event.type === "text") {
          if (event.text.trim() !== "") {
            providerTiming.firstSummaryMs ??= elapsedMs();
          }
          compactedSummary += event.text;
          ctx.dbWriter.emitCompactingDelta(compactingMessageId, event.text);
        } else if (event.type === "reasoning-delta") {
          providerTiming.firstReasoningMs ??= elapsedMs();
          reasoningChars += event.text.length;
        }
      }
    };
    for await (const part of streamResult.fullStream) {
      lastPartType = part.type;
      if (part.type === "abort") {
        break;
      }
      if (part.type === "reasoning-delta") {
        providerTiming.firstReasoningMs ??= elapsedMs();
        reasoningDeltaCount++;
        reasoningChars += part.text.length;
      }
      if (part.type === "text-delta") {
        appendSummary(inlineThink.push(part.text));
      } else if (part.type !== "text-start") {
        appendSummary(inlineThink.flush());
      }

      if (part.type === "finish") {
        finishHandled = true;
        const [usageData, metadata, responseMeta] = await Promise.all([
          streamResult.usage,
          streamResult.providerMetadata,
          streamResult.response,
        ]);
        const inputTokens = usageData.inputTokens ?? 0;
        const outputTokens = usageData.outputTokens ?? 0;
        const totalTokens = usageData.totalTokens ?? 0;
        const providerJob = mergeProviderJobIds([
          extractLanguageModelRequestId(responseMeta),
        ]);
        const { cachedInputTokens, cacheWriteTokens, hourWriteTokens } =
          readCacheUsage(
            usageData,
            metadata,
            modelConfig.providerModel.startsWith("anthropic/"),
          );
        const uncachedInputTokens = inputTokens - cachedInputTokens;

        // Empty summary is worse than no compacting — it would erase context.
        // The caller decides whether that fails the stream or is skipped.
        if (compactedSummary.trim() === "") {
          return {
            status: "empty",
            inputTokens,
            outputTokens,
            reasoningTokens:
              usageData.outputTokenDetails?.reasoningTokens ?? null,
            reasoningChars,
            finishReason: part.finishReason,
          };
        }

        // Full input + cached split: passing only the uncached count left
        // every cache-hit token of the compacting call unbilled.
        // Actual-cost models (OpenRouter) bill the call's real upstream cost.
        const wireCharge = await settleWireCharge();
        const { credits: creditCost, upstreamCost } =
          wireCharge ??
          TokenAccumulator.chargeSingleCall(
            modelConfig,
            {
              inputTokens,
              outputTokens,
              cachedInputTokens,
              cacheWriteTokens,
              hourWriteTokens,
              requestStartedAt,
              promptCountKnown: inputTokens > 0,
            },
            metadata,
            params.logger,
          );

        // DB update + TOKENS_UPDATED + CREDITS_DEDUCTED + COMPACTING_DONE
        await ctx.dbWriter.emitCompactingDone({
          messageId: compactingMessageId,
          threadId,
          content: compactedSummary,
          inputTokens,
          outputTokens,
          totalTokens,
          uncachedInputTokens,
          tokenUsage: { cachedInputTokens, cacheWriteTokens },
          model,
          apiProvider: modelConfig.apiProvider,
          messagesToCompact,
          user,
          creditCost,
          upstreamCost,
          providerJob,
          creditsAlreadyDeducted: wireCharge !== null,
        });
      }

      if (part.type === "error") {
        if (!finishHandled && compactingSignal.aborted) {
          return withoutFinish();
        }
        const errorObj =
          part.error instanceof Error
            ? part.error
            : new Error(String(part.error));
        return { status: "stream-error", error: errorObj };
      }
    }
  } catch (error) {
    if (!finishHandled && compactingSignal.aborted) {
      return withoutFinish();
    }
    const errorObj = error instanceof Error ? error : new Error(String(error));
    return { status: "exception", error: errorObj };
  } finally {
    providerTiming.elapsedMs = elapsedMs();
    providerTiming.summaryChars = compactedSummary.length;
    ctx.turnTiming?.recordCompactionProvider(providerTiming);
    await settleWireCharge();
  }

  if (!finishHandled) {
    return withoutFinish();
  }
  return { status: "done", compactedSummary };
}
