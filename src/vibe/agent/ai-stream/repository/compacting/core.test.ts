import type {
  LanguageModelV4StreamPart,
  LanguageModelV4StreamResult,
} from "@ai-sdk/provider";
import { MockLanguageModelV4 } from "ai/test";
import { expect, it, spyOn } from "bun:test";
import { rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import { success } from "next-vibe/core/route/response.schema";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { createEndpointLogger } from "next-vibe/logger/server";

import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";
import { CreditRepository } from "@/credits/repository";

import { ApiProvider } from "../../../models/models";
import { ChatModelId, chatModelOptionsPool } from "../../models";
import { AbortReason, StreamAbortError } from "../core/constants";
import { ToolExecutionContextImpl } from "../core/stream";
import { TurnTiming } from "../core/turn-timing";
import { runCompactingLLM } from "./core";

it.each([
  { outcome: "compacting-deadline" },
  { outcome: "outer-stream" },
  { outcome: "length-finish" },
  { outcome: "flagship-summary" },
  { outcome: "input-unaffordable" },
  { outcome: "input-context-exceeded" },
])(
  "attributes an empty compaction stream with $outcome",
  async ({ outcome }) => {
    const outer = new AbortController();
    const deadline = new AbortController();
    const originalTimeout = AbortSignal.timeout.bind(AbortSignal);
    const timeout = spyOn(AbortSignal, "timeout").mockImplementation((ms) =>
      ms === 600_000 ? deadline.signal : originalTimeout(ms),
    );
    const locale = "en-US";
    const logger = createEndpointLogger(false, locale);
    const infoSpy = spyOn(logger, "info");
    const warnSpy = spyOn(logger, "warn");
    const ctx = new ToolExecutionContextImpl({
      sequenceId: crypto.randomUUID(),
      initialParentId: null,
      initialAssistantMessageId: crypto.randomUUID(),
      isIncognito: true,
      logger,
      creditsT: creditsScopedTranslation.scopedT(locale).t,
      locale,
      wsEmit: (): ReturnType<ToolExecutionContextImpl["wsEmit"]> => ({
        delivered: false,
        relayed: false,
        dropped: true,
      }),
      emitTitle: (): void => undefined,
      streamRunId: undefined,
      toolExecutionContext: rootlessToolExecutionContext(),
    });
    const turnTiming = new TurnTiming(performance.now());
    const recordCompaction = spyOn(turnTiming, "recordCompactionProvider");
    ctx.turnTiming = turnTiming;
    const emitDone = spyOn(ctx.dbWriter, "emitCompactingDone").mockResolvedValue(undefined);
    const providerModel = new MockLanguageModelV4({
      doStream: async (): Promise<LanguageModelV4StreamResult> => ({
        stream: new ReadableStream<LanguageModelV4StreamPart>({
          start(controller): void {
            controller.enqueue({ type: "stream-start", warnings: [] });
            if (outcome !== "length-finish" && outcome !== "flagship-summary") {
              return;
            }
            controller.enqueue({ type: "reasoning-start", id: "fixture" });
            controller.enqueue({
              type: "reasoning-delta",
              id: "fixture",
              delta: "Fixture reasoning",
            });
            controller.enqueue({ type: "reasoning-end", id: "fixture" });
            if (outcome === "flagship-summary") {
              controller.enqueue({ type: "text-start", id: "summary" });
              controller.enqueue({
                type: "text-delta",
                id: "summary",
                delta: "Preserved answer and the next step.",
              });
              controller.enqueue({ type: "text-end", id: "summary" });
            }
            controller.enqueue({
              type: "finish",
              finishReason: outcome === "flagship-summary"
                ? { unified: "stop", raw: "stop" }
                : { unified: "length", raw: "length" },
              usage: {
                inputTokens: {
                  total: 15,
                  noCache: 15,
                  cacheRead: undefined,
                  cacheWrite: undefined,
                },
                outputTokens: { total: 5, text: undefined, reasoning: undefined },
              },
            });
            controller.close();
          },
          pull(controller): void {
            if (outcome === "compacting-deadline") {
              deadline.abort(
                new DOMException("Fixture deadline", "TimeoutError"),
              );
            } else {
              outer.abort(new StreamAbortError(AbortReason.USER_CANCELLED));
            }
            controller.close();
          },
        }),
      }),
    });

    try {
      const model =
        outcome === "input-context-exceeded"
          ? ChatModelId.UNCENSORED_LM_V1_2
          : outcome === "length-finish"
            ? ChatModelId.GLM_5_3_FLASH_UNCENSORED
            : ChatModelId.GLM_5_3_UNCENSORED;
      const apiProvider =
        outcome === "input-context-exceeded"
          ? ApiProvider.UNCENSORED_AI
          : ApiProvider.OPENUNCENSORED;
      const modelConfig = chatModelOptionsPool.find(
        (option) =>
          option.id === model &&
          option.apiProvider === apiProvider,
      );
      if (!modelConfig) {
        expect.unreachable("The compaction fixture provider route is missing");
      }
      const result = await runCompactingLLM({
        compactingMessages: [
          {
            role: "user",
            content:
              outcome === "input-unaffordable" ||
              outcome === "input-context-exceeded"
                ? "fixture ".repeat(140_000)
                : "Summarize the fixture.",
          },
          {
            role: "assistant",
            content: [{ type: "reasoning", text: "Omitted internal reasoning." }],
          },
          {
            role: "assistant",
            content: [
              { type: "reasoning", text: "Omitted internal reasoning." },
              { type: "text", text: "Preserved answer." },
            ],
          },
        ],
        providerModel,
        modelConfig,
        remainingCredits: outcome === "input-context-exceeded" ? 1_000 : 15,
        model,
        compactingMessageId: crypto.randomUUID(),
        threadId: crypto.randomUUID(),
        messagesToCompact: [],
        user: {
          isPublic: true,
          leadId: crypto.randomUUID(),
          roles: [UserPermissionRole.PUBLIC],
        },
        abortSignal: outer.signal,
        ctx,
        logger,
      });

      if (outcome === "input-context-exceeded") {
        expect(result).toMatchObject({
          status: "input-context-exceeded",
          inputTokens: expect.any(Number),
        });
        expect(providerModel.doStreamCalls).toHaveLength(0);
        expect(emitDone).not.toHaveBeenCalled();
        expect(recordCompaction).not.toHaveBeenCalled();
        return;
      }

      if (outcome === "input-unaffordable") {
        expect(result).toEqual({ status: "input-unaffordable" });
        expect(providerModel.doStreamCalls).toHaveLength(0);
        expect(emitDone).not.toHaveBeenCalled();
        expect(recordCompaction).not.toHaveBeenCalled();
        expect(infoSpy).toHaveBeenCalledWith(
          OperationalOutcome.COMPACTING_INPUT_UNAFFORDABLE,
          expect.objectContaining({
            model,
            streamFailureEvidence: expect.objectContaining({
              providerDispatched: false,
            }),
          }),
        );
        expect(warnSpy).not.toHaveBeenCalled();
        return;
      }

      if (outcome === "length-finish") {
        expect(result).toMatchObject({
          status: "empty",
          finishReason: "length",
          outputTokens: 5,
          reasoningTokens: null,
          reasoningChars: "Fixture reasoning".length,
        });
        expect(recordCompaction).toHaveBeenCalledWith(
          expect.objectContaining({
            providerModel: modelConfig.providerModel,
            estimatedInputTokens: expect.any(Number),
            inputMessageCount: 2,
            requestedReasoningEffort: "high",
            finishReason: "length",
            firstReasoningMs: expect.any(Number),
            sdkProviderMs: expect.any(Number),
            inputTokens: 15,
            outputTokens: 5,
            summaryChars: 0,
          }),
        );
      } else if (outcome === "flagship-summary") {
        expect(result).toEqual({
          status: "done",
          compactedSummary: "Preserved answer and the next step.",
        });
        expect(emitDone).toHaveBeenCalledWith(
          expect.objectContaining({ content: "Preserved answer and the next step." }),
        );
        expect(recordCompaction).toHaveBeenCalledWith(
          expect.objectContaining({
            providerModel: ChatModelId.GLM_5_3_UNCENSORED,
            requestedReasoningEffort: "high",
            firstSummaryMs: expect.any(Number),
          }),
        );
      } else {
        expect(result).toMatchObject({
          status: "no-finish",
          interruption: outcome,
          compactedSummary: "",
          diagnostics: {
            model: ChatModelId.GLM_5_3_UNCENSORED,
            streamFailureEvidence: {
              timeoutMs: 600_000,
              summaryChars: 0,
              reasoningChars: 0,
            },
          },
        });
        expect(recordCompaction).toHaveBeenCalledWith(
          expect.objectContaining({ requestedReasoningEffort: "high", summaryChars: 0 }),
        );
      }
      expect(providerModel.doStreamCalls).toHaveLength(1);
      expect(
        providerModel.doStreamCalls[0]?.providerOptions?.[
          ApiProvider.OPENUNCENSORED
        ],
      ).toEqual({ reasoningEffort: "high" });
      const requestPrompt = JSON.stringify(providerModel.doStreamCalls[0]?.prompt);
      expect(requestPrompt).toContain("Preserved answer.");
      expect(requestPrompt).not.toContain("Omitted internal reasoning.");
      if (outcome !== "flagship-summary") {
        expect(emitDone).not.toHaveBeenCalled();
      }
      expect(outer.signal.aborted).toBe(outcome === "outer-stream");
    } finally {
      recordCompaction.mockRestore();
      emitDone.mockRestore();
      timeout.mockRestore();
    }
  },
);

it("records apiProvider and upstreamCost when billing a completed compaction stream", async () => {
  const locale = "en-US";
  const logger = createEndpointLogger(false, locale);
  const ctx = new ToolExecutionContextImpl({
    sequenceId: crypto.randomUUID(),
    initialParentId: null,
    initialAssistantMessageId: crypto.randomUUID(),
    isIncognito: true,
    logger,
    creditsT: creditsScopedTranslation.scopedT(locale).t,
    locale,
    wsEmit: (): ReturnType<ToolExecutionContextImpl["wsEmit"]> => ({
      delivered: false,
      relayed: false,
      dropped: true,
    }),
    emitTitle: (): void => undefined,
    streamRunId: undefined,
    toolExecutionContext: rootlessToolExecutionContext(),
  });
  const deductSpy = spyOn(
    CreditRepository,
    "deductCreditsForModelUsage",
  ).mockResolvedValue(success({ deducted: 1.5 }));
  const modelConfig = chatModelOptionsPool.find(
    (option) =>
      option.id === ChatModelId.KIMI_K3 &&
      option.apiProvider === ApiProvider.OPENROUTER,
  );
  if (!modelConfig) {
    expect.unreachable("OpenRouter Kimi K3 route is required by the fixture");
  }
  const providerModel = new MockLanguageModelV4({
    doStream: async (): Promise<LanguageModelV4StreamResult> => ({
      stream: new ReadableStream<LanguageModelV4StreamPart>({
        start(controller): void {
          controller.enqueue({ type: "stream-start", warnings: [] });
          controller.enqueue({ type: "text-start", id: "t1" });
          controller.enqueue({
            type: "text-delta",
            id: "t1",
            delta: "Compacted thread summary.",
          });
          controller.enqueue({ type: "text-end", id: "t1" });
          controller.enqueue({
            type: "finish",
            finishReason: { unified: "stop", raw: "stop" },
            usage: {
              inputTokens: {
                total: 1000,
                noCache: 1000,
                cacheRead: 0,
                cacheWrite: 0,
              },
              outputTokens: { total: 50, text: 50, reasoning: 0 },
            },
            providerMetadata: {
              openrouter: {
                provider: "Relace",
                usage: { cost: 0.008 },
              },
            },
          });
          controller.close();
        },
      }),
    }),
  });

  try {
    const result = await runCompactingLLM({
      compactingMessages: [{ role: "user", content: "Summarize this thread." }],
      providerModel,
      modelConfig,
      remainingCredits: 100,
      model: modelConfig.id,
      compactingMessageId: crypto.randomUUID(),
      threadId: crypto.randomUUID(),
      messagesToCompact: [],
      user: {
        isPublic: true,
        leadId: crypto.randomUUID(),
        roles: [UserPermissionRole.PUBLIC],
      },
      abortSignal: new AbortController().signal,
      ctx,
      logger,
    });

    expect(result).toEqual({
      status: "done",
      compactedSummary: "Compacted thread summary.",
    });
    expect(deductSpy).toHaveBeenCalledTimes(1);
    const call = deductSpy.mock.calls[0];
    expect(call?.[2]).toBe(modelConfig.id);
    expect(call?.[6]).toEqual({
      upstreamCostUsd: 0.008,
      fallbackCostUsd: 0,
      upstreamProvider: "Relace",
      billingBasis: "upstream_cost",
    });
    expect(call?.[7]).toBe(ApiProvider.OPENROUTER);
  } finally {
    deductSpy.mockRestore();
  }
});
