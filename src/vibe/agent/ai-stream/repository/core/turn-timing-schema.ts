import { z } from "zod";

const ms = z.number().nonnegative();
const optionalMs = ms.optional();
const preparationBreakdown = z
  .object({
    compaction: optionalMs,
    wakeUpInjection: optionalMs,
    queuedMessage: optionalMs,
    cortexRefresh: optionalMs,
  })
  .optional();

export const turnTimingSchema = z.object({
  version: z.literal(1),
  totalMs: ms,
  firstTextEmittedAtMs: optionalMs,
  firstDeltaPublishedAtMs: optionalMs,
  firstDeltaPublishQueueMs: optionalMs,
  firstMeaningfulPartAtMs: optionalMs,
  unsentStepPreparation: z
    .object({
      index: z.number().int().nonnegative(),
      prepareMs: optionalMs,
      creditHoldMs: optionalMs,
      preparationBreakdown,
    })
    .optional(),
  phases: z.object({
    httpIntake: optionalMs,
    access: optionalMs,
    skillAndPreferences: optionalMs,
    modelAndCredits: optionalMs,
    threadAndUserMessage: optionalMs,
    systemPrompt: optionalMs,
    history: optionalMs,
    toolCatalog: optionalMs,
    compactionDecision: optionalMs,
    compaction: optionalMs,
    initialCreditHold: optionalMs,
    attachmentBridge: optionalMs,
  }),
  steps: z.array(
    z.object({
      index: z.number().int().nonnegative(),
      startedAtMs: ms,
      betweenStepsMs: optionalMs,
      betweenStepsUnattributedMs: optionalMs,
      meaningfulPartAtMs: optionalMs,
      textEmittedAtMs: optionalMs,
      sdkEndedAtMs: optionalMs,
      sdkStepMs: optionalMs,
      sdkProviderMs: optionalMs,
      providerCompletion: z
        .object({
          finishReason: z.enum([
            "stop",
            "length",
            "content-filter",
            "tool-calls",
            "error",
            "interrupted",
            "other",
          ]),
          outputTokens: z.number().int().nonnegative().optional(),
          reasoningTokens: z.number().int().nonnegative().optional(),
          hasText: z.boolean(),
          firstOutputMs: optionalMs,
          longestOutputGapMs: optionalMs,
        })
        .optional(),
      toolCount: z.number().int().nonnegative().optional(),
      longestToolMs: optionalMs,
      longestToolName: z.string().optional(),
      longestToolTarget: z.string().optional(),
      longestToolOutcome: z
        .enum(["sdk-error", "endpoint-error", "result"])
        .optional(),
      longestToolErrorKey: z.string().optional(),
      longestToolFetchUrl: z
        .object({
          successfulAttemptMs: ms,
          returnedContentChars: z.number().int().nonnegative(),
          /** Where the fetch time went: supplier vs our own processing. */
          lanes: z
            .object({
              winningLane: z.enum(["browser", "request"]),
              laneMemory: z.enum([
                "none",
                "request-url",
                "quiet-browser-host",
                "browser-host",
                "browser-only-url",
                "raw-github",
              ]),
              fetchMs: ms,
              ownMs: ms,
              waitBeforeWinningLaneMs: ms,
              supplierMs: optionalMs,
              supplierTransitMs: optionalMs,
              supplierAntibotProvider: z.string().optional(),
              otherLane: z
                .object({
                  mode: z.enum(["browser", "request"]),
                  outcome: z.enum(["failed", "cancelled"]),
                  proxyErrorCode: z.string().optional(),
                  unsolvedChallenge: z.boolean().optional(),
                })
                .optional(),
            })
            .optional(),
        })
        .optional(),
      toolExecutionMs: z.array(ms).optional(),
      toolPersistenceMs: optionalMs,
      finishStepMs: optionalMs,
      // Part of finishStepMs: speech flushed when an endLoop step stops the turn.
      finishStepSpeechMs: optionalMs,
      prepareMs: optionalMs,
      creditHoldMs: optionalMs,
      preparationBreakdown,
      attempts: z.array(
        z.object({
          sentAtMs: ms,
          headersAtMs: optionalMs,
          httpStatus: z.number().int().optional(),
          firstByteAtMs: optionalMs,
          lastByteAtMs: optionalMs,
          bodyBytes: z.number().int().nonnegative().optional(),
          bodyReadCount: z.number().int().nonnegative().optional(),
          bodyReadWaitMs: optionalMs,
          longestBodyReadWaitMs: optionalMs,
          longestBodyReadStartedAtMs: optionalMs,
          longestBodyReadResult: z.enum(["chunk", "eof", "failed"]).optional(),
          endReason: z
            .enum([
              "eof",
              "cancelled",
              "body-read-failed",
              "no-body",
              "request-failed",
            ])
            .optional(),
          endedAtMs: optionalMs,
        }),
      ),
    }),
  ),
});

export type TurnTimingMetadata = z.infer<typeof turnTimingSchema>;
