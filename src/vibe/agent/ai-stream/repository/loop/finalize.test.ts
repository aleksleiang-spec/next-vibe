import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { type GenerateTextEndEvent, streamText } from "ai";
import { afterEach, expect, it, mock, spyOn } from "bun:test";
import { DefaultFolderId, rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import type { JWTPublicPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { createEndpointLogger } from "next-vibe/logger/server";
import type { EmitResult } from "next-vibe/realtime/core/structured-events";

import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";

import { ThreadStreamingState } from "../../../chat/enum";
import { ChatModelId, getChatModelById } from "../../models";
import { createNanoGPT } from "../../providers/nano-gpt";
import { type AiStreamTranslationKey, scopedTranslation } from "../../stream/i18n";
import { StreamErrorType } from "../core/constants";
import * as stream from "../core/stream";
import { complete } from "./finalize";
import { StreamLoop } from "./loop";

afterEach(() => mock.restore());

const completionCases: {
  scenario: string;
  finishReason: "content_filter" | "stop" | "length";
  creditBudgetCapped?: boolean;
  providerError?: string;
  messageKey?: AiStreamTranslationKey;
  hasAnswer?: boolean;
  headless?: boolean;
  relayReceiver?: boolean;
  unmetered?: boolean;
}[] = [
  {
    scenario: "content filter",
    finishReason: "content_filter",
    messageKey: "errors.contentFiltered",
  },
  {
    scenario: "unmetered content filter before any output",
    finishReason: "content_filter",
    messageKey: "errors.contentFiltered",
    unmetered: true,
  },
  {
    scenario: "provider failure with a balance cap",
    finishReason: "stop",
    creditBudgetCapped: true,
    providerError: "Failed to process successful response 200",
    messageKey: "errors.streamError",
  },
  {
    scenario: "provider API credit refusal with a balance cap",
    finishReason: "stop",
    creditBudgetCapped: true,
    providerError: "Insufficient API credits. Please purchase more credits.",
    messageKey: "errors.providerCreditsUnavailable",
  },
  {
    scenario: "provider request byte limit with a balance cap",
    finishReason: "stop",
    creditBudgetCapped: true,
    providerError: 'HTTP 413 {"error":{"code":"upstream_rejected_request"}}',
    messageKey: "errors.providerRequestTooLarge",
  },
  {
    scenario: "provider rejection of an image in chat history",
    finishReason: "stop",
    providerError: "HTTP 400 The image data could not be decoded. Send a complete base64 encoded image.",
    messageKey: "errors.providerInvalidImage",
  },
  {
    scenario: "balance cap exhaustion",
    finishReason: "length",
    creditBudgetCapped: true,
    messageKey: "errors.creditBudgetReached",
  },
  {
    scenario: "model output limit without an answer",
    finishReason: "length",
    messageKey: "errors.outputLimitBeforeAnswerFree",
  },
  {
    scenario: "visible partial answer at the model output limit",
    finishReason: "length",
    hasAnswer: true,
    messageKey: "info.turnOutputLimit",
  },
  {
    scenario: "visible partial answer at the wallet cap",
    finishReason: "length",
    creditBudgetCapped: true,
    hasAnswer: true,
    messageKey: "errors.creditBudgetReached",
  },
  {
    scenario: "visible partial answer in headless mode",
    finishReason: "length",
    hasAnswer: true,
    headless: true,
  },
  {
    scenario: "visible partial answer in a relayed chat",
    finishReason: "length",
    hasAnswer: true,
    headless: true,
    relayReceiver: true,
    messageKey: "info.turnOutputLimit",
  },
];

it.each(completionCases)(
  "reports the correct completion for $scenario",
  async ({
    finishReason,
    creditBudgetCapped = false,
    providerError,
    messageKey,
    hasAnswer = false,
    headless = false,
    relayReceiver = false,
    unmetered = false,
  }) => {
    const logger = createEndpointLogger(false, defaultLocale);
    const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
    const info = spyOn(logger, "info").mockImplementation(() => undefined);
    const error = spyOn(logger, "error").mockImplementation(() => undefined);
    const { t } = scopedTranslation.scopedT(defaultLocale);
    const threadId = crypto.randomUUID();
    const filtered = finishReason === "content_filter";
    const model = filtered ? ChatModelId.GPT_6_1_TERRA : ChatModelId.GROK_4_7;
    const user: JWTPublicPayloadType = {
      isPublic: true,
      leadId: crypto.randomUUID(),
      roles: [UserPermissionRole.PUBLIC],
    };
    const toolExecutionContext = rootlessToolExecutionContext();
    toolExecutionContext.threadId = threadId;
    toolExecutionContext.headless = headless;
    toolExecutionContext.relayReceiver = relayReceiver;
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
    ctx.creditBudgetCapped = creditBudgetCapped;
    ctx.lastProviderErrorText = providerError ?? null;
    ctx.activeProviderRequestId = "fixture-terminal-attempt";
    const partialAnswer = "The answer starts here.";
    const partialMessageId = crypto.randomUUID();
    if (hasAnswer) {
      ctx.turnHasAnswerText = true;
      ctx.currentAssistantContent = partialAnswer;
      ctx.currentAssistantMessageId = partialMessageId;
      ctx.lastAssistantMessageId = partialMessageId;
    }
    spyOn(stream, "clearStreamingState").mockResolvedValue({
      state: ThreadStreamingState.IDLE,
      updatedAt: new Date(),
    });
    const reportedError = spyOn(ctx.dbWriter, "emitErrorMessage").mockResolvedValue(undefined);
    const done = spyOn(ctx.dbWriter, "emitContentDoneRaw");
    const finalizeText = spyOn(ctx.dbWriter, "emitContentDone").mockResolvedValue(undefined);
    spyOn(ctx.dbWriter, "deductAndEmitCredits").mockResolvedValue(undefined);
    const chunk = {
      id: "filter-fixture",
      provider: "OpenAI",
      choices: [{ index: 0, delta: hasAnswer ? { content: partialAnswer } : {}, finish_reason: finishReason }],
      usage: unmetered
        ? { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 }
        : { prompt_tokens: 10, completion_tokens: 3, total_tokens: 13 },
    };
    const replay = Object.assign(
      async (): Promise<Response> =>
        new Response(`data: ${JSON.stringify(chunk)}\n\ndata: [DONE]\n\n`),
      { preconnect: fetch.preconnect },
    );
    const provider = filtered
      ? createOpenRouter({ apiKey: "test", fetch: replay })
      : createNanoGPT(logger, replay);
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

    let completion: GenerateTextEndEvent | undefined;
    const result = streamText({
      model: providerModel,
      prompt: "fixture",
      onEnd: (event): void => {
        completion = event;
      },
    });
    for await (const part of result.fullStream) {
      expect(part.type).not.toBe("error");
    }
    expect(completion).toBeDefined();
    const replayStream = spyOn(result, "consumeStream");
    await complete(loop, result, completion);
    expect(replayStream).not.toHaveBeenCalled();

    expect(ctx.providerFinishReason).toBe(
      finishReason === "content_filter" ? "content-filter" : finishReason,
    );
    if (messageKey) {
      expect(reportedError).toHaveBeenCalledTimes(1);
      expect(reportedError).toHaveBeenCalledWith(
        expect.objectContaining({ content: t(messageKey) }),
      );
    } else {
      expect(reportedError).not.toHaveBeenCalled();
    }
    if (hasAnswer) {
      expect(finalizeText).toHaveBeenCalledWith(
        expect.objectContaining({ messageId: partialMessageId, content: partialAnswer, finishReason }),
      );
      expect(done).not.toHaveBeenCalled();
      if (messageKey === "info.turnOutputLimit") {
        expect(reportedError).toHaveBeenCalledWith(
          expect.objectContaining({
            errorType: StreamErrorType.TURN_OUTPUT_LIMIT,
            parentId: partialMessageId,
          }),
        );
      }
      return;
    }
    expect(done).toHaveBeenCalledTimes(1);
    if (finishReason === "content_filter" && unmetered) {
      // Zero tokens, no output: the user still gets the localized bubble, the
      // refusal is counted instead of warned.
      expect(ctx.providerFailureFinishReason).toBe("content-filter");
      expect(warn).not.toHaveBeenCalledWith(
        "[AI Stream] Provider content filter triggered",
        expect.anything(),
      );
      expect(info).toHaveBeenCalledWith(
        OperationalOutcome.UNBILLED_CONTENT_FILTER_REFUSAL,
        expect.objectContaining({
          emptyStream: true,
          steps: 0,
          inputTokens: 0,
          outputTokens: 0,
          terminalFilterEvidence: expect.objectContaining({ upstreamProvider: "OpenAI" }),
        }),
      );
    } else if (finishReason === "content_filter") {
      expect(ctx.providerFailureFinishReason).toBe("content-filter");
      expect(info).not.toHaveBeenCalledWith(
        OperationalOutcome.UNBILLED_CONTENT_FILTER_REFUSAL,
        expect.anything(),
      );
      expect(warn).toHaveBeenCalledWith(
        "[AI Stream] Provider content filter triggered",
        expect.objectContaining({
          terminalFilterEvidence: expect.objectContaining({
            upstreamProvider: "OpenAI",
            inputTokens: 10,
            outputTokens: 3,
          }),
          providerStepEvidence: expect.objectContaining({
            terminalStep: {
              requestId: "fixture-terminal-attempt",
              answerTextStreamed: false,
              outputChars: 0,
            },
          }),
        }),
      );
    } else {
      expect(error).toHaveBeenCalledWith(
        "[AI Stream] Provider returned empty stream - no assistant message created",
        expect.objectContaining({
          streamFailureEvidence: expect.objectContaining({
            errorMessageId: reportedError.mock.calls[0]?.[0].messageId,
            presentedErrorKey: messageKey,
            writerSawAssistant: false,
            turnHadAnswerText: false,
          }),
        }),
      );
    }
  },
);
