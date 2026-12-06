/**
 * No output, no charge (2026-11-30: a reviewer was billed for an empty
 * reply). A provider request that delivered nothing (empty stream,
 * reasoning-only, provider error, cut before the first token) is never billed;
 * partial output bills only what was delivered. Synthetic provider shapes, no
 * network.
 */

import { streamText } from "ai";
import { afterEach, describe, expect, it, mock, spyOn } from "bun:test";
import { DefaultFolderId, rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import type { JWTPublicPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { EmitResult } from "next-vibe/realtime/core/structured-events";

import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";

import { ThreadStreamingState } from "../../../chat/enum";
import { calculateCreditCost } from "../../../models/models";
import { ChatModelId, getChatModelById } from "../../models";
import { createNanoGPT } from "../../providers/nano-gpt";
import { scopedTranslation } from "../../stream/i18n";
import {
  AbortReason,
  StreamAbortError,
  StreamErrorType,
} from "../core/constants";
import * as stream from "../core/stream";
import { AbortErrorHandler } from "../errors/errors";
import { billCompletedSteps, complete } from "./finalize";
import { stepProducedOutput } from "./helpers";
import { StreamLoop } from "./loop";
import { onStepFinish } from "./steps";

afterEach(() => mock.restore());

const EMPTY_STEP = {
  usage: { inputTokens: 500, outputTokens: 200, totalTokens: 700 },
  finishReason: "stop",
  text: "",
  toolCallCount: 0,
  files: [],
  requestedEndLoop: false,
  endLoopOnlyRename: false,
};

function chunkStream(
  ...chunks: ReadonlyArray<{
    content?: string;
    finishReason?: string;
    usage?: { prompt_tokens: number; completion_tokens: number };
  }>
): string {
  return `${chunks
    .map(
      (chunk) =>
        `data: ${JSON.stringify({
          id: "billing-fixture",
          choices: [
            {
              index: 0,
              delta: chunk.content ? { content: chunk.content } : {},
              finish_reason: chunk.finishReason ?? null,
            },
          ],
          ...(chunk.usage ? { usage: chunk.usage } : {}),
        })}`,
    )
    .join("\n\n")}\n\ndata: [DONE]\n\n`;
}

interface Harness {
  loop: StreamLoop;
  ctx: stream.ToolExecutionContextImpl;
  run: () => ReturnType<typeof streamText>;
  /** Number of model charges attempted. */
  charges: () => number;
  /** Amount of the first model charge, undefined when none. */
  billed: () => number | undefined;
  /** Contents of the error bubbles shown. */
  errorContents: () => string[];
  interruptionTypes: () => string[];
  interruptionId: () => string | undefined;
  warningCalls: () => Parameters<EndpointLogger["warn"]>[];
}

function setup(model: ChatModelId, body: string): Harness {
  const logger = createEndpointLogger(false, defaultLocale);
  const warning = spyOn(logger, "warn");
  const { t } = scopedTranslation.scopedT(defaultLocale);
  const threadId = crypto.randomUUID();
  const user: JWTPublicPayloadType = {
    isPublic: true,
    leadId: crypto.randomUUID(),
    roles: [UserPermissionRole.PUBLIC],
  };
  const toolExecutionContext = rootlessToolExecutionContext();
  toolExecutionContext.threadId = threadId;
  toolExecutionContext.rootFolderId = DefaultFolderId.INCOGNITO;
  const ctx = new stream.ToolExecutionContextImpl({
    sequenceId: crypto.randomUUID(),
    initialParentId: null,
    initialAssistantMessageId: crypto.randomUUID(),
    isIncognito: true,
    logger,
    creditsT: creditsScopedTranslation.scopedT(defaultLocale).t,
    locale: defaultLocale,
    wsEmit: (): EmitResult => ({
      delivered: false,
      relayed: false,
      dropped: true,
    }),
    emitTitle: (): void => undefined,
    streamRunId: undefined,
    toolExecutionContext,
  });
  spyOn(stream, "clearStreamingState").mockResolvedValue({
    state: ThreadStreamingState.IDLE,
    updatedAt: new Date(),
  });
  const reportedError = spyOn(ctx.dbWriter, "emitErrorMessage").mockResolvedValue(undefined);
  spyOn(ctx.dbWriter, "writeTokenMetadataOnly").mockResolvedValue(undefined);
  spyOn(ctx.dbWriter, "emitContentDone").mockResolvedValue(undefined);
  const deduct = spyOn(ctx.dbWriter, "deductAndEmitCredits").mockResolvedValue(undefined);
  const provider = createNanoGPT(
    logger,
    Object.assign(async () => new Response(body), {
      preconnect: fetch.preconnect,
    }),
  );
  const providerModel = provider.chat("fixture");
  const loop = new StreamLoop({
    provider,
    modelConfig: getChatModelById(model),
    messages: [],
    streamAbortController: new AbortController(),
    systemPrompt: "",
    tools: undefined,
    toolsConfig: new Map(),
    activeToolNames: null,
    ctx,
    threadId,
    model,
    skill: "fixture",
    isIncognito: true,
    userId: undefined,
    emittedToolResultIds: undefined,
    ttsHandler: null,
    user,
    locale: defaultLocale,
    logger,
    t,
    toolExecutionContext,
    creditBalance: 100,
    modelCost: 1,
    midStreamCompactingThreshold: 1,
    midStreamCompactingParams: {
      model,
      skill: "fixture",
      threadId,
      isIncognito: true,
      userId: undefined,
      user,
      providerModel,
      t,
    },
  });
  return {
    loop,
    ctx,
    run: () => streamText({ model: providerModel, prompt: "fixture" }),
    charges: () => deduct.mock.calls.length,
    billed: () => deduct.mock.calls[0]?.[0].amount,
    errorContents: () => reportedError.mock.calls.flatMap(([event]) => event.content ?? []),
    interruptionTypes: () => reportedError.mock.calls.map(([event]) => event.errorType),
    interruptionId: () => reportedError.mock.calls[0]?.[0].messageId,
    warningCalls: () => warning.mock.calls,
  };
}

describe("stepProducedOutput", () => {
  it("counts visible text, tool calls and files only", () => {
    const none = { text: "", toolCallCount: 0, fileCount: 0 };
    expect(stepProducedOutput(none)).toBe(false);
    expect(stepProducedOutput({ ...none, text: "  \n" })).toBe(false);
    expect(stepProducedOutput({ ...none, text: "<think>plan</think>" })).toBe(false);
    expect(stepProducedOutput({ ...none, text: "<think>unclosed" })).toBe(false);
    expect(stepProducedOutput({ ...none, text: "Hi" })).toBe(true);
    expect(stepProducedOutput({ ...none, text: "<think>plan</think>Answer" })).toBe(true);
    expect(stepProducedOutput({ ...none, toolCallCount: 1 })).toBe(true);
    expect(stepProducedOutput({ ...none, fileCount: 1 })).toBe(true);
  });
});

describe("turn completion (models without tools)", () => {
  it.each([
    ["stop", "errors.noResponse"],
    ["length", "errors.outputLimitBeforeAnswerBilled"],
  ] as const)("settles and explains an OpenUncensored request ending with %s and no answer", async (finishReason, errorKey) => {
    const { loop, run, charges, billed, errorContents } = setup(
      ChatModelId.GLM_5_3_UNCENSORED,
      chunkStream({ finishReason }),
    );
    spyOn(loop, "takeWireCharge").mockResolvedValue({
      credits: 1.3,
      upstreamCost: {
        upstreamCostUsd: 0,
        fallbackCostUsd: 0.01,
        billingBasis: "token_price",
        upstreamProvider: "uncensuredai",
      },
      providerJob: { providerJobId: "req_empty_fixture" },
      tokenUsage: { cachedInputTokens: 0, cacheWriteTokens: 0 },
      requestCount: 1,
    });

    await complete(loop, run());
    await billCompletedSteps(loop);
    expect(charges()).toBe(1);
    expect(billed()).toBe(1.3);
    const { t } = scopedTranslation.scopedT(defaultLocale);
    expect(errorContents()).toEqual([t(errorKey)]);
  });

  it("bills nothing for an empty stream that still reported usage", async () => {
    const { loop, run, billed, errorContents } = setup(
      ChatModelId.GROK_4_7,
      chunkStream({
        finishReason: "stop",
        usage: { prompt_tokens: 900, completion_tokens: 300 },
      }),
    );
    await complete(loop, run());
    expect(billed()).toBe(0);
    const { t } = scopedTranslation.scopedT(defaultLocale);
    expect(errorContents()).toEqual([t("errors.emptyAnswerFree")]);
  });

  it("bills nothing when the provider failed without output", async () => {
    const { loop, ctx, run, billed } = setup(
      ChatModelId.GROK_4_7,
      chunkStream({
        finishReason: "stop",
        usage: { prompt_tokens: 900, completion_tokens: 0 },
      }),
    );
    ctx.lastProviderErrorText = "HTTP 500 upstream exploded";
    await complete(loop, run());
    expect(billed()).toBe(0);
  });

  it("bills nothing for a flat-priced request that returned nothing", async () => {
    const { loop, run, billed } = setup(
      ChatModelId.UNCENSORED_LM_V1_2,
      chunkStream({ finishReason: "stop" }),
    );
    await complete(loop, run());
    expect(billed()).toBe(0);
  });

  it("bills a delivered answer", async () => {
    const { loop, ctx, run, billed } = setup(
      ChatModelId.GROK_4_7,
      chunkStream(
        { content: "Hello there." },
        {
          finishReason: "stop",
          usage: { prompt_tokens: 900, completion_tokens: 300 },
        },
      ),
    );
    // The part pump sets this from the visible text delta.
    ctx.turnHasAnswerText = true;
    await complete(loop, run());
    expect(billed()).toBeGreaterThan(0);
  });
});

describe("step-tracked turns (models with tools)", () => {
  it("bills only the request that delivered output (flat price per request)", async () => {
    const model = ChatModelId.UNCENSORED_LM_V1_2;
    const { loop, ctx, run, billed } = setup(
      model,
      chunkStream({ content: "Answer", finishReason: "stop" }),
    );
    // An attempt that errored upstream, then the answer.
    onStepFinish(loop, {
      ...EMPTY_STEP,
      usage: {},
      finishReason: "error",
    });
    onStepFinish(loop, { ...EMPTY_STEP, usage: {}, text: "Answer" });
    expect(ctx.tokenStepCount).toBe(1);
    expect(ctx.emptyModelSteps).toBe(1);
    ctx.turnHasAnswerText = true;
    await complete(loop, run());
    expect(billed()).toBe(calculateCreditCost(getChatModelById(model), 0, 0));
  });

  it("bills a tool step but not the empty request after it", async () => {
    const { loop, ctx } = setup(ChatModelId.GROK_4_7, chunkStream({}));
    onStepFinish(loop, {
      ...EMPTY_STEP,
      usage: { inputTokens: 1_000, outputTokens: 50, totalTokens: 1_050 },
      toolCallCount: 1,
    });
    onStepFinish(loop, {
      ...EMPTY_STEP,
      usage: { inputTokens: 1_200, outputTokens: 400, totalTokens: 1_600 },
      text: "<think>long reasoning, no answer</think>",
    });
    expect(ctx.tokenStepCount).toBe(1);
    expect(ctx.tokenOutput).toBe(50);
    expect(ctx.tokenUncachedInput).toBe(1_000);
  });

  it("never falls back to the SDK aggregate when every step was empty", async () => {
    const { loop, ctx, run, billed } = setup(
      ChatModelId.GROK_4_7,
      chunkStream({
        finishReason: "stop",
        usage: { prompt_tokens: 500, completion_tokens: 200 },
      }),
    );
    onStepFinish(loop, EMPTY_STEP);
    expect(ctx.tokenStepCount).toBe(0);
    await complete(loop, run());
    expect(billed()).toBe(0);
  });

  it("an early-ended turn with only empty steps bills nothing", async () => {
    const { loop, charges } = setup(ChatModelId.GROK_4_7, chunkStream({}));
    onStepFinish(loop, EMPTY_STEP);
    expect(await billCompletedSteps(loop)).toBeNull();
    expect(charges()).toBe(0);
  });
});

async function abortWith(
  reason: AbortReason,
  content: string,
  answerText: boolean,
): Promise<Harness> {
  const harness = setup(ChatModelId.GROK_4_7, chunkStream({}));
  const { loop, ctx } = harness;
  ctx.currentAssistantMessageId = crypto.randomUUID();
  ctx.currentAssistantContent = content;
  ctx.stepHasAnswerText = answerText;
  await AbortErrorHandler.handleAbortError({
    error: new StreamAbortError(reason),
    ctx,
    completedCharge: null,
    logger: loop.p.logger,
    threadId: loop.p.threadId,
    isIncognito: true,
    userId: undefined,
    model: loop.p.model,
    modelConfig: loop.p.modelConfig,
    messages: [],
    user: loop.p.user,
    t: loop.p.t,
  });
  return harness;
}

describe("cut-off step on abort", () => {
  it("a provider stall during reasoning bills nothing", async () => {
    const { charges } = await abortWith(
      AbortReason.PROVIDER_STALL_TIMEOUT,
      "<think>still thinking",
      false,
    );
    expect(charges()).toBe(0);
  });

  it("a provider stall after partial answer text bills the partial output", async () => {
    const { billed, interruptionTypes, interruptionId, warningCalls } = await abortWith(
      AbortReason.PROVIDER_STALL_TIMEOUT,
      "Partial answer",
      true,
    );
    expect(billed()).toBeGreaterThan(0);
    expect(interruptionTypes()).toEqual([StreamErrorType.TIMEOUT_ERROR]);
    expect(interruptionId()).toBeString();
    expect(warningCalls()).toContainEqual([
      "[AI Stream] Provider timeout ended turn",
      expect.objectContaining({
        streamFailureEvidence: expect.objectContaining({
          errorMessageId: interruptionId(),
        }),
      }),
    ]);
  });

  it("joins an unexpected interruption to the bubble the user sees", async () => {
    const { interruptionTypes, interruptionId, warningCalls } = await abortWith(
      AbortReason.CONTEXT_WINDOW_GUARD,
      "Partial answer",
      true,
    );
    expect(interruptionTypes()).toEqual([StreamErrorType.STREAM_ERROR]);
    expect(interruptionId()).toBeString();
    expect(warningCalls()).toContainEqual([
      "[AI Stream] Interruption shown to chat",
      expect.objectContaining({
        abortReason: AbortReason.CONTEXT_WINDOW_GUARD,
        streamFailureEvidence: expect.objectContaining({
          errorMessageId: interruptionId(),
        }),
      }),
    ]);
  });

  it("a user stop bills what streamed", async () => {
    const { billed, errorContents, interruptionTypes, loop } = await abortWith(
      AbortReason.USER_CANCELLED,
      "<think>still thinking",
      false,
    );
    expect(billed()).toBeGreaterThan(0);
    expect(interruptionTypes()).toEqual([StreamErrorType.STREAM_INTERRUPTED]);
    expect(errorContents()).toEqual([loop.p.t("info.streamInterrupted")]);
  });

  it("an abort before the first token bills nothing", async () => {
    const { charges } = await abortWith(AbortReason.USER_CANCELLED, "", false);
    expect(charges()).toBe(0);
  });
});
