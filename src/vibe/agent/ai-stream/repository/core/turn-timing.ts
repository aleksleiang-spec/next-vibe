import "server-only";

import { createHash } from "node:crypto";

import type { StepResult, ToolSet } from "ai";
import { errorResponseSchema } from "next-vibe/core/route/error-response.schema";
import { WidgetDataSchema } from "next-vibe/core/utils/json";
import { EXECUTE_TOOL_ALIAS } from "next-vibe/execute-tool/constants";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import type { EndpointLogger } from "next-vibe/logger/types";
import { loggedToolName } from "next-vibe/platforms/ai/tool-arguments";
import { z } from "zod";

import {
  FETCH_URL_ALIAS,
  FETCH_URL_SHORT_ALIAS,
} from "../../../fetch-url-content/constants";
import { takeFetchUrlTurnTiming } from "../../../fetch-url-content/turn-timing-evidence";
import { ChatModelId } from "../../models";
import { modelDispatchControls } from "../loop/execute-tool-args";
import type { TurnTimingMetadata } from "./turn-timing-schema";

type Phase = keyof TurnTimingMetadata["phases"];
type Step = TurnTimingMetadata["steps"][number];
type Attempt = Step["attempts"][number];
type PreparationPhase = keyof NonNullable<Step["preparationBreakdown"]>;
type StreamOutputChars = {
  text: number;
  reasoning: number;
  toolInput: number;
};

const MAX_TIMED_STEPS = 64;
const MAX_TIMED_ATTEMPTS = 8;
const MAX_TIMED_TOOL_CALLS = 32;
const SLOW_PHASE_MS = 20_000;
const SLOW_GENERATION_MS = 60_000;
/**
 * Output rate (tokens per second after the first output) at or above which a
 * long provider call is the model writing a long answer, not a stall. Prod
 * 2026-12-06: every "slow" provider-stream and compaction sample streamed at
 * 27-200 tok/s with sub-3 s first output and sub-3 s gaps (Kimi 2,657 tokens
 * in 97 s, Sonnet 37,106 tokens in 192 s, a 3,974-token summary in 26 s).
 */
const STEADY_OUTPUT_TOKENS_PER_SECOND = 10;

type SteadyGeneration = {
  phase: "provider-stream" | "compaction" | "step-compaction";
  stepIndex?: number;
  providerMs: number;
  outputTokens: number;
  firstOutputMs: number;
  longestOutputGapMs?: number;
  outputTokensPerSecond: number;
};

/**
 * The provider answered fast, never paused for a slow-phase interval and kept
 * writing at a normal model rate: the duration is the answer's length.
 */
function steadyOutput(sample: {
  providerMs: number | undefined;
  outputTokens: number | undefined;
  firstOutputMs: number | undefined;
  longestOutputGapMs?: number;
  finishReason: string | undefined;
  firstOutputThresholdMs: number;
}): Omit<SteadyGeneration, "phase" | "stepIndex"> | undefined {
  const {
    providerMs,
    outputTokens,
    firstOutputMs,
    longestOutputGapMs,
    finishReason,
  } = sample;
  if (
    providerMs === undefined ||
    outputTokens === undefined ||
    firstOutputMs === undefined ||
    (finishReason !== "stop" &&
      finishReason !== "tool-calls" &&
      finishReason !== "length") ||
    firstOutputMs > sample.firstOutputThresholdMs ||
    (longestOutputGapMs ?? 0) >= SLOW_PHASE_MS
  ) {
    return undefined;
  }
  const writingMs = providerMs - firstOutputMs;
  if (writingMs <= 0) {
    return undefined;
  }
  const outputTokensPerSecond =
    Math.round((outputTokens / writingMs) * 10_000) / 10;
  return outputTokensPerSecond >= STEADY_OUTPUT_TOKENS_PER_SECOND
    ? {
        providerMs,
        outputTokens,
        firstOutputMs,
        longestOutputGapMs,
        outputTokensPerSecond,
      }
    : undefined;
}

function steadyCompaction(
  sample: CompactionProviderTiming | undefined,
  phaseMs: number | undefined,
): Omit<SteadyGeneration, "phase" | "stepIndex"> | undefined {
  if (
    !sample ||
    phaseMs === undefined ||
    sample.sdkProviderMs === undefined ||
    // Time outside the provider call must not hide in the compaction phase.
    phaseMs - sample.sdkProviderMs >= SLOW_PHASE_MS
  ) {
    return undefined;
  }
  const firstOutputs = [sample.firstReasoningMs, sample.firstSummaryMs].filter(
    (ms): ms is number => ms !== undefined,
  );
  return steadyOutput({
    providerMs: sample.sdkProviderMs,
    outputTokens: sample.outputTokens,
    firstOutputMs: firstOutputs.length ? Math.min(...firstOutputs) : undefined,
    finishReason: sample.finishReason,
    firstOutputThresholdMs: SLOW_PHASE_MS,
  });
}
const fetchUrlTiming = z
  .object({
    statusCode: z.literal(200),
    timeElapsed: z.number().nonnegative(),
    content: z.string(),
  })
  .transform(({ timeElapsed, content }) => ({
    successfulAttemptMs: timeElapsed,
    returnedContentChars: content.length,
  }));
const wrappedFetchUrlTiming = z.object({ result: fetchUrlTiming });

// P99 of persisted provider attempts and steps for the 24h ending 2026-12-05
// 04:39 UTC. Keep the existing minimum until the baseline exceeds it.
const OPENUNCENSORED_TIMING_P99 = new Map<
  ChatModelId,
  { firstByteMs: number; generationMs: number }
>([
  [
    ChatModelId.GLM_5_3_UNCENSORED,
    { firstByteMs: 6_955, generationMs: 453_078 },
  ],
  [
    ChatModelId.GLM_5_3_FLASH_UNCENSORED,
    { firstByteMs: 4_098, generationMs: 57_792 },
  ],
  [
    ChatModelId.QWEN_3_8_27B_UNCENSORED,
    { firstByteMs: 34_758, generationMs: 37_271 },
  ],
]);
export type CompactionProviderTiming = {
  providerModel: string;
  estimatedInputTokens: number;
  inputMessageCount: number;
  requestedReasoningEffort: "high" | null;
  elapsedMs: number;
  sdkProviderMs?: number;
  firstReasoningMs?: number;
  firstSummaryMs?: number;
  inputTokens?: number;
  outputTokens?: number;
  reasoningTokens?: number;
  summaryChars: number;
  finishReason?: NonNullable<Step["providerCompletion"]>["finishReason"];
};

/** Delivery decision for one tool validation error, made at turn end. */
export type ToolValidationReport = (
  delivered: boolean,
  evidence: {
    laterProviderRequests: number;
    laterSuccessfulRequests: number;
    laterRequestsCarryingValidation: number;
  },
) => void;

export class TurnTiming {
  private readonly phases: TurnTimingMetadata["phases"] = {};
  private readonly activePhases = new Map<Phase, number>();
  private readonly steps: Step[] = [];
  private readonly providerRequestIds = new WeakMap<Attempt, string>();
  private readonly attemptValidationReceipts = new WeakMap<
    Attempt,
    readonly string[]
  >();
  private readonly deliveredValidationReceipts = new Set<string>();
  private readonly toolValidationReports: Array<{
    receipt: string;
    report: ToolValidationReport;
    /** Steps up to and including the one whose call was rejected. */
    stepsBefore: number;
  }> = [];
  private readonly stepOutputChars = new WeakMap<Step, StreamOutputChars>();
  private readonly stepToolMessageIds = new Map<
    number,
    Map<string, string | null>
  >();
  private readonly slowestToolCallIds = new Map<number, string>();
  private initialCompactionProvider?: CompactionProviderTiming;
  /** Longest time per stage inside the turn's system prompt build. */
  private readonly systemPromptStages = new Map<string, number>();
  private readonly stepCompactionProvider = new Map<
    number,
    CompactionProviderTiming
  >();
  private producerStep: Step | undefined;
  private consumerStep = 0;
  private nextStepPreparation: TurnTimingMetadata["unsentStepPreparation"];
  private firstTextEmittedAtMs: number | undefined;
  private firstMeaningfulPartAtMs: number | undefined;
  private firstDeltaQueuedAtMs: number | undefined;
  private firstDeltaPublishedAtMs: number | undefined;
  private reportLatePublication:
    | ((publishedAtMs: number, queueMs: number) => void)
    | undefined;

  constructor(
    private readonly startedAt: number,
    httpReceivedAt?: number,
  ) {
    if (httpReceivedAt !== undefined) {
      this.phases.httpIntake = Math.round(startedAt - httpReceivedAt);
      this.startedAt = httpReceivedAt;
    }
  }

  private offset(): number {
    return Math.round(performance.now() - this.startedAt);
  }

  phase(phase: Phase): () => void {
    const start = performance.now();
    this.activePhases.set(phase, start);
    return (): void => {
      this.activePhases.delete(phase);
      this.phases[phase] =
        (this.phases[phase] ?? 0) + Math.round(performance.now() - start);
    };
  }

  startStep(index: number): void {
    if (index >= MAX_TIMED_STEPS) {
      this.producerStep = undefined;
      return;
    }
    const previous = this.steps.at(-1);
    const startedAtMs = this.offset();
    const preparation =
      this.nextStepPreparation?.index === index
        ? this.nextStepPreparation
        : undefined;
    this.nextStepPreparation = undefined;
    const step: Step = { ...preparation, index, startedAtMs, attempts: [] };
    if (previous?.sdkEndedAtMs !== undefined) {
      step.betweenStepsMs = startedAtMs - previous.sdkEndedAtMs;
      step.betweenStepsUnattributedMs = Math.max(
        0,
        step.betweenStepsMs - (step.prepareMs ?? 0) - (step.creditHoldMs ?? 0),
      );
    }
    this.steps.push(step);
    this.producerStep = step;
  }

  startAttempt(validationReceipts: readonly string[] = []):
    | {
        headers: (status: number, requestId?: string) => void;
        observeRead: (
          bytes: number,
          startedAt: number,
          result: NonNullable<Attempt["longestBodyReadResult"]>,
        ) => void;
        end: (reason: NonNullable<Attempt["endReason"]>) => void;
      }
    | undefined {
    const step = this.producerStep;
    if (!step || step.attempts.length >= MAX_TIMED_ATTEMPTS) {
      return undefined;
    }
    const attempt: Attempt = { sentAtMs: this.offset() };
    let readWaitMs = 0;
    let longestReadWaitMs = -1;
    step.attempts.push(attempt);
    if (validationReceipts.length > 0) {
      this.attemptValidationReceipts.set(attempt, validationReceipts);
    }
    return {
      headers: (status, requestId) => {
        attempt.headersAtMs = this.offset();
        attempt.httpStatus = status;
        if (requestId && /^[a-z0-9._:-]{1,160}$/i.test(requestId)) {
          this.providerRequestIds.set(attempt, requestId);
        }
      },
      observeRead: (bytes, startedAt, result) => {
        if (attempt.endedAtMs !== undefined) {
          return;
        }
        const now = performance.now();
        const waitMs = now - startedAt;
        readWaitMs += waitMs;
        attempt.bodyReadCount = (attempt.bodyReadCount ?? 0) + 1;
        attempt.bodyBytes = (attempt.bodyBytes ?? 0) + bytes;
        attempt.bodyReadWaitMs = Math.round(readWaitMs);
        if (waitMs > longestReadWaitMs) {
          longestReadWaitMs = waitMs;
          attempt.longestBodyReadWaitMs = Math.round(waitMs);
          attempt.longestBodyReadStartedAtMs = Math.round(
            startedAt - this.startedAt,
          );
          attempt.longestBodyReadResult = result;
        }
        if (bytes > 0) {
          const receivedAtMs = Math.round(now - this.startedAt);
          attempt.firstByteAtMs ??= receivedAtMs;
          attempt.lastByteAtMs = receivedAtMs;
        }
      },
      end: (reason) => {
        if (attempt.endedAtMs === undefined) {
          attempt.endedAtMs = this.offset();
          attempt.endReason = reason;
        }
      },
    };
  }

  reportToolValidation(receipt: string, report: ToolValidationReport): void {
    // The consumer reports while it persists its step; the SDK may already
    // have sent the next request, which counts as a later one.
    this.toolValidationReports.push({
      receipt,
      report,
      stepsBefore: this.consumerStep + 1,
    });
  }

  sdkStepEnded(
    index: number,
    durationMs: number,
    providerMs: number,
    tools: Readonly<Record<string, number>>,
    result?: {
      toolCalls: readonly {
        readonly toolCallId: string;
        readonly toolName: string;
        readonly input: Parameters<typeof WidgetDataSchema.safeParse>[0];
      }[];
      content: readonly StepResult<ToolSet>["content"][number][];
      providerCompletion?: Step["providerCompletion"];
    },
  ): void {
    const step = this.steps[index];
    if (step) {
      if (this.producerStep === step) {
        this.producerStep = undefined;
      }
      const attempt = step.attempts.at(-1);
      const finish = result?.providerCompletion?.finishReason;
      if (
        attempt &&
        attempt.httpStatus !== undefined &&
        attempt.httpStatus >= 200 &&
        attempt.httpStatus < 300 &&
        (finish === "stop" || finish === "tool-calls" || finish === "length") &&
        result?.content.some(
          (part) =>
            part.type === "tool-call" ||
            ((part.type === "text" || part.type === "reasoning") &&
              part.text.trim().length > 0),
        )
      ) {
        for (const receipt of this.attemptValidationReceipts.get(attempt) ??
          []) {
          this.deliveredValidationReceipts.add(receipt);
        }
      }
      step.sdkEndedAtMs = this.offset();
      step.sdkStepMs = Math.round(durationMs);
      step.sdkProviderMs = Math.round(providerMs);
      step.providerCompletion = result?.providerCompletion;
      const times = Object.values(tools);
      step.toolCount = times.length;
      step.longestToolMs = Math.round(Math.max(0, ...times));
      step.toolExecutionMs = times
        .slice(0, MAX_TIMED_TOOL_CALLS)
        .map((ms) => Math.round(ms));
      if (step.longestToolMs >= SLOW_PHASE_MS) {
        const slowest = result?.toolCalls.find(
          (call) =>
            Object.hasOwn(tools, call.toolCallId) &&
            Math.round(tools[call.toolCallId] ?? 0) === step.longestToolMs,
        );
        if (slowest) {
          this.slowestToolCallIds.set(index, slowest.toolCallId);
          const wrappedTarget =
            slowest.toolName === EXECUTE_TOOL_ALIAS
              ? modelDispatchControls(
                  slowest.toolName,
                  WidgetDataSchema.safeParse(slowest.input).data,
                ).wrappedToolName
              : undefined;
          step.longestToolName = loggedToolName(slowest.toolName);
          step.longestToolTarget = wrappedTarget
            ? loggedToolName(wrappedTarget)
            : undefined;
          const outcome = result?.content.find(
            (part) =>
              (part.type === "tool-error" || part.type === "tool-result") &&
              part.toolCallId === slowest.toolCallId,
          );
          if (outcome?.type === "tool-error") {
            step.longestToolOutcome = "sdk-error";
          } else if (outcome?.type === "tool-result") {
            const error = errorResponseSchema.safeParse(outcome.output).data;
            step.longestToolOutcome = error ? "endpoint-error" : "result";
            step.longestToolErrorKey = error?.errorType.errorKey;
            const target = wrappedTarget ?? slowest.toolName;
            if (
              !error &&
              (target === FETCH_URL_ALIAS || target === FETCH_URL_SHORT_ALIAS)
            ) {
              // The successful scrape attempt reports its own elapsed time.
              // Keep it beside the complete tool time, including in incognito.
              const returned =
                wrappedFetchUrlTiming.safeParse(outcome.output).data?.result ??
                fetchUrlTiming.safeParse(outcome.output).data;
              // Supplier time (rendering, anti-bot challenge) apart from our
              // own time, recorded by fetch-url for this exact tool call.
              const lanes = takeFetchUrlTurnTiming(slowest.toolCallId);
              step.longestToolFetchUrl =
                returned && lanes ? { ...returned, lanes } : returned;
            }
          }
        }
      }
    }
  }

  receivedPart(): void {
    this.firstMeaningfulPartAtMs ??= this.offset();
    const step = this.steps[this.consumerStep];
    if (step) {
      step.meaningfulPartAtMs ??= this.offset();
    }
  }

  recordOutputChars(part: keyof StreamOutputChars, chars: number): void {
    const step = this.steps[this.consumerStep];
    if (!step || chars === 0) {
      return;
    }
    const counts = this.stepOutputChars.get(step);
    if (counts) {
      counts[part] += chars;
    } else {
      this.stepOutputChars.set(step, {
        text: 0,
        reasoning: 0,
        toolInput: 0,
        [part]: chars,
      });
    }
  }

  emittedText(): void {
    this.firstTextEmittedAtMs ??= this.offset();
    const step = this.steps[this.consumerStep];
    if (step) {
      step.textEmittedAtMs ??= this.offset();
    }
  }

  observePublish(event: string): (() => void) | undefined {
    if (event !== "content-delta" || this.firstDeltaQueuedAtMs !== undefined) {
      return undefined;
    }
    const queuedAtMs = this.offset();
    this.firstDeltaQueuedAtMs = queuedAtMs;
    return (): void => {
      const publishedAtMs = this.offset();
      this.firstDeltaPublishedAtMs = publishedAtMs;
      this.reportLatePublication?.(publishedAtMs, publishedAtMs - queuedAtMs);
    };
  }

  toolPersistence(): () => void {
    const step = this.steps[this.consumerStep];
    const start = performance.now();
    return (): void => {
      if (step) {
        step.toolPersistenceMs =
          (step.toolPersistenceMs ?? 0) + Math.round(performance.now() - start);
      }
    };
  }

  recordToolMessage(toolCallId: string, messageId: string): void {
    if (this.consumerStep >= MAX_TIMED_STEPS) {
      return;
    }
    let messages = this.stepToolMessageIds.get(this.consumerStep);
    if (!messages) {
      messages = new Map();
      this.stepToolMessageIds.set(this.consumerStep, messages);
    }
    if (messages.has(toolCallId)) {
      // The SDK reports timing by raw ID, which can collapse duplicate calls.
      messages.set(toolCallId, null);
    } else if (messages.size < MAX_TIMED_TOOL_CALLS) {
      messages.set(toolCallId, messageId);
    }
  }

  // The SDK can prepare a new step while the consumer still persists the
  // previous one. Attribute consumer-side work to the consumed step.
  finishStep(): () => void {
    const step = this.steps[this.consumerStep++];
    const start = performance.now();
    return (): void => {
      if (step) {
        step.finishStepMs = Math.round(performance.now() - start);
      }
    };
  }

  /**
   * Speech flushed inside the finishing step's own finalization (an endLoop
   * step stops the turn there). Prod X81Ur0 (12-07): a 23.4 s
   * step-finalization could not say whether speech or persistence took it.
   */
  finishStepSpeech(): () => void {
    const step = this.steps[this.consumerStep - 1];
    const start = performance.now();
    return (): void => {
      if (step) {
        step.finishStepSpeechMs =
          (step.finishStepSpeechMs ?? 0) +
          Math.round(performance.now() - start);
      }
    };
  }

  stepPreparation(
    index: number,
    phase: "prepareMs" | "creditHoldMs",
  ): (() => void) | undefined {
    if (index >= MAX_TIMED_STEPS) {
      return undefined;
    }
    const preparation: NonNullable<
      TurnTimingMetadata["unsentStepPreparation"]
    > =
      this.nextStepPreparation?.index === index
        ? this.nextStepPreparation
        : { index };
    this.nextStepPreparation = preparation;
    const start = performance.now();
    return (): void => {
      preparation[phase] = Math.round(performance.now() - start);
    };
  }

  stepPreparationPhase(
    index: number,
    phase: PreparationPhase,
  ): (() => void) | undefined {
    const preparation = this.nextStepPreparation;
    if (preparation?.index !== index) {
      return undefined;
    }
    const start = performance.now();
    return (): void => {
      preparation.preparationBreakdown ??= {};
      preparation.preparationBreakdown[phase] = Math.round(
        performance.now() - start,
      );
    };
  }

  /**
   * One stage of the turn's system prompt build (agent context, each cortex
   * read, the wait for the user message embedding). Prod 12-04..12-07
   * (mtBg6t, 7 rows): the phase took 35 s with nothing naming the stage.
   * Mid-loop prompt refreshes run outside the phase and are not recorded.
   */
  recordSystemPromptStage(stage: string, elapsedMs: number): void {
    if (!this.activePhases.has("systemPrompt")) {
      return;
    }
    this.systemPromptStages.set(
      stage,
      Math.max(Math.round(elapsedMs), this.systemPromptStages.get(stage) ?? 0),
    );
  }

  recordCompactionProvider(sample: CompactionProviderTiming): void {
    if (this.activePhases.has("compaction")) {
      this.initialCompactionProvider = sample;
    } else if (this.nextStepPreparation) {
      this.stepCompactionProvider.set(this.nextStepPreparation.index, sample);
    }
  }

  snapshot(): TurnTimingMetadata {
    const phases = { ...this.phases };
    const now = performance.now();
    for (const [phase, startedAt] of this.activePhases) {
      phases[phase] = (phases[phase] ?? 0) + Math.round(now - startedAt);
    }
    return {
      version: 1,
      totalMs: this.offset(),
      firstTextEmittedAtMs: this.firstTextEmittedAtMs,
      firstMeaningfulPartAtMs: this.firstMeaningfulPartAtMs,
      firstDeltaPublishedAtMs: this.firstDeltaPublishedAtMs,
      unsentStepPreparation: structuredClone(this.nextStepPreparation),
      firstDeltaPublishQueueMs:
        this.firstDeltaPublishedAtMs !== undefined &&
        this.firstDeltaQueuedAtMs !== undefined
          ? this.firstDeltaPublishedAtMs - this.firstDeltaQueuedAtMs
          : undefined,
      phases,
      steps: structuredClone(this.steps),
    };
  }

  log(
    logger: EndpointLogger,
    model: ChatModelId,
    provider: string,
    runId: string | undefined,
  ): void {
    // The stream consumer and SDK step callbacks can observe the two halves
    // in either order. Decide once the provider and persistence work ends.
    for (const { receipt, report, stepsBefore } of this.toolValidationReports) {
      // Requests sent after the rejection: none means the turn ended before
      // the model could read it; some without the receipt means it was lost.
      const later = this.steps
        .slice(stepsBefore)
        .flatMap((step) => step.attempts);
      report(this.deliveredValidationReceipts.has(receipt), {
        laterProviderRequests: later.length,
        laterSuccessfulRequests: later.filter(
          (attempt) =>
            attempt.httpStatus !== undefined &&
            attempt.httpStatus >= 200 &&
            attempt.httpStatus < 300,
        ).length,
        laterRequestsCarryingValidation: later.filter((attempt) =>
          this.attemptValidationReceipts.has(attempt),
        ).length,
      });
    }
    this.toolValidationReports.length = 0;
    this.deliveredValidationReceipts.clear();
    const timing = this.snapshot();
    logger.info("[AI Stream] Turn timing", { model, provider, runId, timing });
    if (
      this.firstDeltaQueuedAtMs !== undefined &&
      this.firstDeltaPublishedAtMs === undefined
    ) {
      this.reportLatePublication = (
        firstDeltaPublishedAtMs,
        firstDeltaPublishQueueMs,
      ): void => {
        const evidence = {
          runId,
          firstDeltaPublishedAtMs,
          firstDeltaPublishQueueMs,
        };
        logger.info("[AI Stream] First delta published", {
          model,
          provider,
          ...evidence,
        });
        if (firstDeltaPublishQueueMs >= SLOW_PHASE_MS) {
          logger.warn("[AI Stream] Slow turn phase", {
            model,
            provider,
            slowPhase: "ws-publish",
            slowTurnTiming: evidence,
          });
        }
      };
    }
    let slowPhase: string | undefined;
    let slowPhaseMs = SLOW_PHASE_MS;
    let slowStepIndex: number | undefined;
    let slowAttemptIndex: number | undefined;
    let slowPhaseThresholdMs: number | undefined;
    const consider = (
      phase: string,
      ms: number | undefined,
      stepIndex?: number,
      attemptIndex?: number,
      minimumMs = SLOW_PHASE_MS,
    ): void => {
      if (ms !== undefined && ms >= minimumMs && ms >= slowPhaseMs) {
        slowPhase = phase;
        slowPhaseMs = ms;
        slowStepIndex = stepIndex;
        slowAttemptIndex = attemptIndex;
        slowPhaseThresholdMs = minimumMs;
      }
    };
    const steadyGenerations: SteadyGeneration[] = [];
    for (const [phase, ms] of Object.entries(timing.phases)) {
      const steady =
        phase === "compaction" && ms !== undefined && ms >= SLOW_PHASE_MS
          ? steadyCompaction(this.initialCompactionProvider, ms)
          : undefined;
      if (steady) {
        steadyGenerations.push({ phase: "compaction", ...steady });
      } else {
        consider(phase, ms);
      }
    }
    consider("ws-publish", timing.firstDeltaPublishQueueMs);
    const unsent = timing.unsentStepPreparation;
    if (unsent) {
      const compactionMs = unsent.preparationBreakdown?.compaction ?? 0;
      consider("step-compaction", compactionMs, unsent.index);
      consider(
        "step-preparation",
        (unsent.prepareMs ?? 0) - compactionMs,
        unsent.index,
      );
    }
    consider("step-credit-hold", unsent?.creditHoldMs, unsent?.index);
    const upstreamP99 =
      provider === "openuncensored"
        ? OPENUNCENSORED_TIMING_P99.get(model)
        : undefined;
    const generationThreshold = Math.max(
      SLOW_GENERATION_MS,
      upstreamP99?.generationMs ?? 0,
    );
    const firstByteThreshold = Math.max(
      SLOW_PHASE_MS,
      upstreamP99?.firstByteMs ?? 0,
    );
    for (const step of timing.steps) {
      consider("between-steps", step.betweenStepsUnattributedMs, step.index);
      consider("tool-execution", step.longestToolMs, step.index);
      const compactionMs = step.preparationBreakdown?.compaction ?? 0;
      const steadyStepCompaction =
        compactionMs >= SLOW_PHASE_MS
          ? steadyCompaction(
              this.stepCompactionProvider.get(step.index),
              compactionMs,
            )
          : undefined;
      if (steadyStepCompaction) {
        steadyGenerations.push({
          phase: "step-compaction",
          stepIndex: step.index,
          ...steadyStepCompaction,
        });
      } else {
        consider("step-compaction", compactionMs, step.index);
      }
      consider(
        "step-preparation",
        (step.prepareMs ?? 0) - compactionMs,
        step.index,
      );
      consider("step-credit-hold", step.creditHoldMs, step.index);
      consider(
        "step-finalization",
        step.finishStepMs === undefined
          ? undefined
          : step.finishStepMs - (step.finishStepSpeechMs ?? 0),
        step.index,
      );
      consider("step-finalization-speech", step.finishStepSpeechMs, step.index);
      consider("tool-persistence", step.toolPersistenceMs, step.index);
      let hasSlowProviderWait = false;
      for (const [attemptIndex, attempt] of step.attempts.entries()) {
        const firstResponse =
          attempt.firstByteAtMs ?? attempt.headersAtMs ?? attempt.endedAtMs;
        if (firstResponse !== undefined) {
          const elapsedMs = firstResponse - attempt.sentAtMs;
          const minimumMs =
            attempt.firstByteAtMs !== undefined
              ? firstByteThreshold
              : SLOW_PHASE_MS;
          hasSlowProviderWait ||= elapsedMs >= minimumMs;
          consider(
            attempt.firstByteAtMs !== undefined
              ? "provider-first-byte"
              : attempt.headersAtMs !== undefined
                ? "provider-response-headers"
                : "provider-request-failed",
            elapsedMs,
            step.index,
            attemptIndex,
            minimumMs,
          );
        }
        const bodyWaitMs = attempt.longestBodyReadWaitMs ?? 0;
        if ((attempt.bodyReadCount ?? 0) > 1 && bodyWaitMs >= SLOW_PHASE_MS) {
          hasSlowProviderWait = true;
          consider("provider-body-read", bodyWaitMs, step.index, attemptIndex);
        }
      }
      const steadyStream =
        !hasSlowProviderWait &&
        step.sdkProviderMs !== undefined &&
        step.sdkProviderMs >= generationThreshold
          ? steadyOutput({
              providerMs: step.sdkProviderMs,
              outputTokens: step.providerCompletion?.outputTokens,
              firstOutputMs: step.providerCompletion?.firstOutputMs,
              longestOutputGapMs: step.providerCompletion?.longestOutputGapMs,
              finishReason: step.providerCompletion?.finishReason,
              firstOutputThresholdMs: firstByteThreshold,
            })
          : undefined;
      if (steadyStream) {
        steadyGenerations.push({
          phase: "provider-stream",
          stepIndex: step.index,
          ...steadyStream,
        });
      } else if (!hasSlowProviderWait) {
        consider(
          "provider-stream",
          step.sdkProviderMs,
          step.index,
          undefined,
          generationThreshold,
        );
      }
    }
    if (!slowPhase && steadyGenerations.length > 0) {
      logger.info(OperationalOutcome.AI_STEADY_LONG_GENERATION, {
        model,
        provider,
        runId,
        steadyGenerations,
      });
    }
    if (slowPhase) {
      const slowestToolCallId =
        slowPhase === "tool-execution" && slowStepIndex !== undefined
          ? this.slowestToolCallIds.get(slowStepIndex)
          : undefined;
      const toolMessageId =
        slowestToolCallId !== undefined && slowStepIndex !== undefined
          ? this.stepToolMessageIds.get(slowStepIndex)?.get(slowestToolCallId)
          : undefined;
      const providerStep =
        slowPhase.startsWith("provider-") && slowStepIndex !== undefined
          ? this.steps[slowStepIndex]
          : undefined;
      const providerAttempts = providerStep?.attempts.flatMap(
        (attempt, index) => {
          const requestId = this.providerRequestIds.get(attempt);
          return requestId ? [{ index, requestId }] : [];
        },
      );
      logger.warn("[AI Stream] Slow turn phase", {
        model,
        provider,
        slowPhase,
        slowTurnTiming: {
          runId,
          slowPhaseMs,
          slowPhaseThresholdMs,
          slowStepIndex,
          slowAttemptIndex,
          providerAttempts: providerAttempts?.length
            ? providerAttempts
            : undefined,
          providerOutputChars: providerStep
            ? this.stepOutputChars.get(providerStep)
            : undefined,
          toolMessageTag: toolMessageId
            ? createHash("sha256")
                .update(toolMessageId)
                .digest("base64url")
                .slice(0, 12)
            : undefined,
          compactionProvider:
            slowPhase === "compaction"
              ? this.initialCompactionProvider
              : slowPhase === "step-compaction" && slowStepIndex !== undefined
                ? this.stepCompactionProvider.get(slowStepIndex)
                : undefined,
          systemPromptStages:
            slowPhase === "systemPrompt" && this.systemPromptStages.size > 0
              ? Object.fromEntries(
                  [...this.systemPromptStages]
                    .toSorted(([, a], [, b]) => b - a)
                    .slice(0, 8),
                )
              : undefined,
          timing,
        },
      });
    }
  }
}
