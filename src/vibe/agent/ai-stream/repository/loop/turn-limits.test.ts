import { createHash } from "node:crypto";

import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { asSchema, streamText, tool } from "ai";
import { afterEach, expect, it, type Mock, mock, spyOn } from "bun:test";
import {
  DefaultFolderId,
  rootlessToolExecutionContext,
} from "next-vibe/core/execution-context";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import type { WidgetData } from "next-vibe/core/utils/json";
import executeToolDefinition from "next-vibe/execute-tool/definition";
import { RouteExecuteRepository } from "next-vibe/execute-tool/repository";
import type { JWTPublicPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { createEndpointLogger } from "next-vibe/logger/server";
import { EXECUTE_TOOL_ENVELOPE_HINT } from "next-vibe/platforms/ai/tool-arguments";
import { createToolFromEndpoint } from "next-vibe/platforms/ai/tools-loader";
import { Platform } from "next-vibe/platforms/platforms";
import type { EmitResult } from "next-vibe/realtime/core/structured-events";
import { z } from "zod";

import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";
import { CreditRepository } from "@/credits/repository";
import { getRouteHandler } from "@/generated/routes/handlers";
import { formatCreditAmount } from "@/products/credit-money";

import { ChatMessageRole, ThreadStreamingState } from "../../../chat/enum";
import { messageMetadataSchema } from "../../../chat/message-schema";
import { DEFAULT_TURN_STEP_LIMIT } from "../../../chat/settings/constants";
import settingsDefinition from "../../../chat/settings/definition";
import { scopedTranslation as settingsTranslation } from "../../../chat/settings/i18n";
import { getEnvAvailability } from "../../../env-availability";
import { ApiProvider } from "../../../models/models";
import { ModelSelectionType } from "../../../skills/enum";
import { scopedTranslation as ttsTranslation } from "../../../text-to-speech/i18n";
import { TtsModelId } from "../../../text-to-speech/models";
import { TtsSynthesis } from "../../../text-to-speech/synthesis";
import {
  ChatModelId,
  type ChatModelOption,
  chatModelOptionsPool,
  getChatModelById,
} from "../../models";
import { createNanoGPT } from "../../providers/nano-gpt";
import { createOpenUncensored } from "../../providers/openuncensored";
import streamDefinition from "../../stream/definition";
import { scopedTranslation } from "../../stream/i18n";
import { MidStreamCompactingHandler } from "../compacting/mid-stream";
import { toAiSdkMessages } from "../context/convert";
import {
  AbortReason,
  StreamAbortError,
  StreamErrorType,
} from "../core/constants";
import { buildSseMessageRow } from "../core/db-writer/sse-row";
import { ToolsSetupHandler } from "../core/tools-setup-handler";
import * as stream from "../core/stream";
import { StreamingTTSHandler } from "../core/streaming-tts";
import { StreamLoop } from "./loop";
import { TokenAccumulator } from "./token-accumulator";
import { onToolError, toolValidationCause } from "./tool-parts";

const locale = "en-US";
const { t } = scopedTranslation.scopedT(locale);

// Model defaults in the replay use the local catalog without a database lookup.
mock.module("next-vibe/remote-connection/inference-state", () => ({
  getInstanceInferenceState: async (): Promise<{
    hasSystem: boolean;
    forceSystem: boolean;
  }> => ({ hasSystem: false, forceSystem: false }),
  invalidateInstanceInferenceState: (): void => undefined,
}));

type Writer = stream.ToolExecutionContextImpl["dbWriter"];
interface ToolLoopFixture {
  loop: StreamLoop;
  replay: Mock<
    (url: RequestInfo | URL, init?: RequestInit) => Promise<Response>
  >;
  execute: Mock<() => Promise<string>>;
  notice: Mock<Writer["emitErrorMessage"]>;
  deduction: Mock<Writer["deductAndEmitCredits"]>;
  settled: Mock<typeof stream.clearStreamingState>;
  requestBodies: string[];
  reserve: Mock<typeof CreditRepository.reserveModelRequest>;
  release: Mock<typeof CreditRepository.releaseCreditHolds>;
  shrink: Mock<typeof CreditRepository.shrinkCreditHold>;
}

function makeToolLoop(params: {
  turnStepLimit?: number;
  turnCreditLimit?: number;
  creditBalance: number;
  recording?: Array<{
    answer?: string;
    toolName?: string;
    args: Record<string, WidgetData> | string;
  }>;
  finalAnswerAfter?: number;
  toolFinishReason?: "stop" | "tool_calls";
  model?: ChatModelId;
  modelConfig?: ChatModelOption;
  modelCost?: number;
}): ToolLoopFixture {
  const logger = createEndpointLogger(false, locale);
  const threadId = crypto.randomUUID();
  const model = params.modelConfig?.id ?? params.model ?? ChatModelId.GROK_4_7;
  const modelConfig = params.modelConfig ?? getChatModelById(model);
  const isOpenUncensored =
    params.modelConfig?.apiProvider === ApiProvider.OPENUNCENSORED;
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
    creditsT: creditsScopedTranslation.scopedT(locale).t,
    locale,
    wsEmit: (): ReturnType<stream.ToolExecutionContextImpl["wsEmit"]> => ({
      delivered: false,
      relayed: false,
      dropped: true,
    }),
    emitTitle: (): void => undefined,
    streamRunId: undefined,
    toolExecutionContext,
  });
  const settled = spyOn(stream, "clearStreamingState").mockResolvedValue({
    state: ThreadStreamingState.IDLE,
    updatedAt: new Date(),
  });
  const notice = spyOn(ctx.dbWriter, "emitErrorMessage").mockResolvedValue(
    undefined,
  );
  const deduction = spyOn(
    ctx.dbWriter,
    "deductAndEmitCredits",
  ).mockResolvedValue(undefined);
  // Fixture users have no wallet: every request's hold is granted in full
  // (hold contention has its own tests below and in credits/holds.test.ts).
  const reserve = spyOn(
    CreditRepository,
    "reserveModelRequest",
  ).mockImplementation(async ({ desired }) =>
    success({
      holdId: crypto.randomUUID(),
      granted: desired,
      available: desired,
      spendable: desired,
      reserved: 0,
    }),
  );
  const release = spyOn(
    CreditRepository,
    "releaseCreditHolds",
  ).mockResolvedValue(undefined);
  const shrink = spyOn(CreditRepository, "shrinkCreditHold").mockResolvedValue(
    undefined,
  );

  let step = 0;
  const requestBodies: string[] = [];
  const replay = mock(
    async (url: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
      expect(String(url)).toContain("/chat/completions");
      if (typeof init?.body === "string") {
        requestBodies.push(init.body);
      }
      step += 1;
      const recorded = params.recording?.[step - 1];
      const finished =
        params.finalAnswerAfter === step ||
        (params.recording !== undefined && !recorded);
      const id = `fixture-${step}`;
      const delta = finished
        ? { content: "Finished." }
        : {
            tool_calls: [
              {
                index: 0,
                id,
                type: "function",
                function: {
                  name: recorded?.toolName ?? (recorded ? "execute-tool" : "fixture_tool"),
                  arguments:
                    typeof recorded?.args === "string"
                      ? recorded.args
                      : JSON.stringify(recorded?.args ?? {}),
                },
              },
            ],
          };
      const chunks = [
        ...(recorded?.answer
          ? [
              {
                id,
                choices: [
                  {
                    index: 0,
                    delta: { content: recorded.answer },
                    finish_reason: null,
                  },
                ],
              },
            ]
          : []),
        { id, choices: [{ index: 0, delta, finish_reason: null }] },
        {
          id,
          choices: [
            {
              index: 0,
              delta: {},
              finish_reason: finished
                ? "stop"
                : (params.toolFinishReason ?? "tool_calls"),
            },
          ],
          usage: { prompt_tokens: 200, completion_tokens: 2_500 },
        },
      ];
      return new Response(
        `${chunks.map((chunk) => `data: ${JSON.stringify(chunk)}\n\n`).join("")}data: [DONE]\n\n`,
        isOpenUncensored || typeof recorded?.args === "string"
          ? { headers: { "content-type": "text/event-stream" } }
          : undefined,
      );
    },
  );
  const fetchReplay = Object.assign(replay, { preconnect: fetch.preconnect });
  const provider = isOpenUncensored
    ? createOpenUncensored(logger, fetchReplay, undefined, modelConfig)
    : createNanoGPT(logger, fetchReplay);
  // A new result per call: identical call + identical result would be
  // paused as a repeated tool call (tool-repetition.ts).
  let executions = 0;
  const execute = mock(async (): Promise<string> => {
    executions += 1;
    return `fixture result ${executions}`;
  });
  const loop = new StreamLoop({
    provider,
    modelConfig,
    messages: [{ role: "user", content: "Run the fixture tool." }],
    streamAbortController: stream.AbortControllerSetup.setupAbortController(),
    systemPrompt: "",
    tools: {
      fixture_tool: tool({ inputSchema: z.object({}), execute }),
    },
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
    locale,
    logger,
    t,
    toolExecutionContext,
    creditBalance: params.creditBalance,
    modelCost: params.modelCost ?? 1,
    turnStepLimit: params.turnStepLimit,
    turnCreditLimit: params.turnCreditLimit,
    midStreamCompactingThreshold: 0,
    midStreamCompactingParams: {
      model,
      skill: "fixture",
      threadId,
      isIncognito: true,
      userId: undefined,
      user,
      providerModel: provider.chat("fixture"),
      t,
    },
  });
  return {
    loop,
    replay,
    execute,
    notice,
    deduction,
    settled,
    requestBodies,
    reserve,
    release,
    shrink,
  };
}

afterEach(() => mock.restore());

const rename = {
  toolName: "rename-thread",
  input: { title: "Weekend plans", description: "Comparing train routes." },
  callbackMode: "endLoop" as const,
};

function makeRenameReplay(
  recording: NonNullable<Parameters<typeof makeToolLoop>[0]["recording"]>,
  asGuest = false,
  modelConfig?: ChatModelOption,
): ToolLoopFixture & {
  dispatch: Mock<typeof RouteExecuteRepository.execute>;
  stored: Mock<Writer["emitToolResult"]>;
  warnings: Mock<StreamLoop["p"]["logger"]["warn"]>;
} {
  const replay = makeToolLoop({ creditBalance: 100_000, recording, modelConfig });
  const p = replay.loop.p;
  if (!asGuest) {
    p.user = {
      isPublic: false,
      id: crypto.randomUUID(),
      leadId: crypto.randomUUID(),
      roles: [UserPermissionRole.CUSTOMER],
    };
  }
  p.tools = {
    "execute-tool": createToolFromEndpoint(executeToolDefinition.POST, {
      user: p.user,
      locale,
      logger: p.logger,
      toolExecutionContext: p.toolExecutionContext,
      requiresConfirmation: false,
    }),
  };
  const dispatch = spyOn(RouteExecuteRepository, "execute").mockResolvedValue(
    success({ result: { updatedTitle: "Weekend plans" } }),
  );
  const stored = spyOn(p.ctx.dbWriter, "emitToolResult");
  const warnings = spyOn(p.logger, "warn").mockImplementation(() => undefined);
  return { ...replay, dispatch, stored, warnings };
}

it("ends a visible answer plus a successful rename in one model step", async () => {
  const { loop, replay, dispatch } = makeRenameReplay([
    { answer: "Hello!", args: rename },
  ]);
  await loop.run();
  expect(replay).toHaveBeenCalledTimes(1);
  expect(dispatch.mock.calls.map(([data]) => data)).toEqual([rename]);
});

it("dispatches the nested Flash rename with its original preview and endLoop", async () => {
  const args = {
    toolName: rename.toolName,
    input: {
      input: { toolName: rename.toolName, title: rename.input.title },
      description: rename.input.description,
      callbackMode: rename.callbackMode,
    },
  };
  const modelConfig = chatModelOptionsPool.find(
    (option) =>
      option.id === ChatModelId.GLM_5_3_FLASH_UNCENSORED &&
      option.apiProvider === ApiProvider.OPENUNCENSORED,
  );
  if (!modelConfig) {
    expect.unreachable("missing OpenUncensored GLM Flash route");
  }
  const { loop, replay, dispatch, stored } = makeRenameReplay(
    [{ answer: "Hello!", args }],
    false,
    modelConfig,
  );
  await loop.run();
  expect(replay).toHaveBeenCalledTimes(1);
  expect(dispatch.mock.calls.map(([data]) => data)).toEqual([rename]);
  expect(stored.mock.calls[0]?.[0].error).toBeUndefined();
});

it("finishes queued speech before stopping a completed tool turn", async () => {
  const spoken = [
    "This is the first sentence of a complete reply.",
    "This is the remainder of the reply.",
  ];
  const { loop, replay, dispatch } = makeRenameReplay([
    { answer: spoken.join(" "), args: rename },
  ]);
  const { p } = loop;
  const audioFrames: Array<{ audioIsFinal: boolean; chunkIndex: number }> = [];
  const voice = new StreamingTTSHandler({
    wsEmit: (slug, event): EmitResult => {
      if (slug === "audio-chunk") {
        const frame = z.object({
          audioIsFinal: z.boolean(),
          chunkIndex: z.number(),
        }).safeParse(event?.responseData);
        if (frame.success) {
          audioFrames.push(frame.data);
        }
      }
      return { delivered: true, relayed: false, dropped: false };
    },
    logger: p.logger,
    locale,
    voiceModelSelection: {
      selectionType: ModelSelectionType.MANUAL,
      manualModelId: TtsModelId.OPENAI_NOVA,
    },
    language: "en",
    user: p.user,
    enabled: true,
    availability: {
      ...await getEnvAvailability(),
      edenAiTts: true,
      nanoGPT: false,
      openAiTts: false,
    },
    toolExecutionContext: {
      ...p.toolExecutionContext,
      threadId: undefined,
      abortSignal: p.streamAbortController.signal,
    },
  });
  voice.setThreadId(p.threadId);
  p.ttsHandler = voice;
  spyOn(CreditRepository, "deductCreditsForTTS").mockResolvedValue(success({}));
  const speechDraining = Promise.withResolvers<void>();
  const flush = voice.flush.bind(voice);
  spyOn(voice, "flush").mockImplementation(() => {
    speechDraining.resolve();
    return flush();
  });
  const synthesis = spyOn(TtsSynthesis, "run").mockImplementation(
    async ({ primary, signal }) => {
      await speechDraining.promise;
      expect(signal.aborted).toBe(false);
      return success({
        audioUrl: "https://audio.example.test/reply.mp3",
        model: primary,
        providerCostUsd: 0.0001,
        providerJobId: "speech-reply-fixture",
      });
    },
  );
  try {
    await loop.run();
    expect(replay).toHaveBeenCalledTimes(1);
    expect(dispatch).toHaveBeenCalledTimes(1);
    expect(p.streamAbortController.signal.reason).toMatchObject({
      reason: AbortReason.LOOP_STOP,
    });
    expect(synthesis.mock.calls.map(([params]) => params.text)).toEqual(spoken);
    expect(audioFrames).toEqual([
      { audioIsFinal: false, chunkIndex: 0 },
      { audioIsFinal: false, chunkIndex: 1 },
      { audioIsFinal: true, chunkIndex: 2 },
    ]);
  } finally {
    speechDraining.resolve();
  }
});

it("reports the streaming speech resolution failure and the matching localized error", async () => {
  const { loop } = makeRenameReplay([]);
  const { p } = loop;
  const synthesis = spyOn(TtsSynthesis, "run");
  const errors = spyOn(p.logger, "error").mockImplementation(() => undefined);
  const availability = {
    ...(await getEnvAvailability()),
    edenAiTts: false,
    elevenlabs: false,
    nanoGPT: false,
    openAiTts: false,
    openRouter: false,
    unbottledSystem: false,
  };
  const ttsT = ttsTranslation.scopedT(locale).t;
  const cases = [
    {
      nanoGPT: false,
      reason: "no-available-model",
      message: ttsT("post.errors.noTtsProviderConfigured"),
    },
    {
      nanoGPT: true,
      reason: "unsupported-language",
      message: ttsT("post.errors.unsupportedLanguage"),
    },
  ];
  for (const { nanoGPT, reason, message } of cases) {
    const emitted: string[] = [];
    const voice = new StreamingTTSHandler({
      wsEmit: (slug, event) => {
        if (slug === "error") {
          const result = z
            .object({ messages: z.array(z.object({ errorMessage: z.string() })) })
            .safeParse(event?.responseData);
          if (result.success) {
            emitted.push(...result.data.messages.map((part) => part.errorMessage));
          }
        }
        return { delivered: true, relayed: false, dropped: false };
      },
      logger: p.logger,
      locale,
      voiceModelSelection: {
        selectionType: ModelSelectionType.MANUAL,
        manualModelId: TtsModelId.KOKORO_BELLA,
      },
      language: "de",
      user: p.user,
      enabled: true,
      availability: { ...availability, nanoGPT },
      toolExecutionContext: p.toolExecutionContext,
    });
    voice.setThreadId(p.threadId);
    voice.setMessageId(crypto.randomUUID());
    voice.addDelta("A short reply.");
    await voice.flush();
    expect(emitted).toEqual([message]);
    expect(voice.enabled).toBe(false);
    expect(errors).toHaveBeenLastCalledWith(
      "[Streaming TTS] No TTS provider available",
      expect.objectContaining({
        voiceId: TtsModelId.KOKORO_BELLA,
        requestedLanguage: "de",
        languageSource: "request",
        failureReason: reason,
      }),
    );
  }
  expect(synthesis).not.toHaveBeenCalled();
});

it("uses the same endLoop for the rename and the loop when the model nests it", async () => {
  const { loop, replay, dispatch } = makeRenameReplay([
    {
      answer: "Hello!",
      args: {
        toolName: rename.toolName,
        input: { ...rename.input, callbackMode: rename.callbackMode },
      },
    },
  ]);
  await loop.run();
  expect(replay).toHaveBeenCalledTimes(1);
  expect(dispatch.mock.calls.map(([data]) => data)).toEqual([rename]);
});

it("records the allowance scope of a discovered tool refusal", async () => {
  const { loop } = makeToolLoop({ creditBalance: 100_000 });
  const warn = spyOn(loop.p.logger, "warn").mockImplementation(() => undefined);
  const stored = spyOn(loop.p.ctx.dbWriter, "emitToolResult");
  const refusal = fail({
    message: t("errors.toolExecutionError"),
    errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
    allowance: {
      scope: "inFlight",
      remaining: 0,
      resetsAt: "2026-12-05T00:00:00.000Z",
    },
  });
  const dispatch = spyOn(RouteExecuteRepository, "execute").mockResolvedValue(
    refusal,
  );

  await onToolError(
    loop,
    {
      type: "tool-error",
      toolName: "fetch-url-content",
      toolCallId: "fixture-fetch",
    },
    {
      messageId: crypto.randomUUID(),
      toolCallData: {
        parentId: null,
        toolCall: {
          toolCallId: "fixture-fetch",
          toolName: "fetch-url-content",
          args: { url: "https://example.test/fixture" },
        },
      },
    },
  );

  expect(dispatch).toHaveBeenCalledTimes(1);
  expect(stored.mock.calls[0]?.[0].error).toBe(refusal);
  expect(warn).toHaveBeenCalledWith(
    "[AI Stream] Fallback tool execution failed",
    expect.objectContaining({
      fallbackToolRefusal: {
        stage: null,
        denialCode: null,
        allowanceScope: "inFlight",
        publicRoleDenial: false,
        callbackMode: "wait",
      },
    }),
  );
});

it("validates a discovered tool before showing its confirmation", async () => {
  const { loop } = makeToolLoop({ creditBalance: 100_000 });
  const stored = spyOn(loop.p.ctx.dbWriter, "emitToolResult");
  const dispatch = spyOn(RouteExecuteRepository, "execute");
  const part = {
    type: "tool-error" as const,
    toolName: "contact-form",
    toolCallId: "fixture-contact",
  };
  const args = { message: "The page is broken after login." };
  for (const input of [
    { ...args, subject: "not-a-contact-subject" },
    { ...args, name: "Ada Lovelace" },
  ]) {
    await onToolError(loop, part, {
      messageId: crypto.randomUUID(),
      toolCallData: {
        parentId: null,
        toolCall: {
          toolCallId: part.toolCallId,
          toolName: part.toolName,
          args: input,
        },
      },
    });
  }

  expect(dispatch).not.toHaveBeenCalled();
  const rejected = stored.mock.calls[0]?.[0];
  expect(rejected?.toolCall.status).toBe("failed");
  expect(rejected?.toolCall.waitingForConfirmation).not.toBe(true);
  expect(rejected?.error?.errorType.errorKey).toBe(
    "errorTypes.validation_error",
  );
  expect(rejected?.error?.message).toContain("name");
  expect(rejected?.error?.message).toContain("subject");
  expect(stored.mock.calls[1]?.[0].toolCall.waitingForConfirmation).toBe(true);
});

it.each([
  { input: { prompt: "Draw a bicycle." } },
  { prompt: "Draw a bicycle.", input: {} },
  { prompt: "Draw a bicycle.", input: { prompt: "Draw a bicycle." } },
])("unwraps compatible fields for a discovered image tool: %j", async (args) => {
  const { loop } = makeToolLoop({ creditBalance: 100_000 });
  const dispatch = spyOn(RouteExecuteRepository, "execute").mockResolvedValue(
    success({ result: { imageUrl: "https://example.test/fixture.png" } }),
  );
  const part = {
    type: "tool-error" as const,
    toolName: "generate_image",
    toolCallId: "fixture-image",
  };
  await onToolError(loop, part, {
    messageId: crypto.randomUUID(),
    toolCallData: {
      parentId: null,
      toolCall: {
        toolCallId: part.toolCallId,
        toolName: part.toolName,
        args: { ...args, callbackMode: "endLoop" },
      },
    },
  });
  expect(dispatch).toHaveBeenCalledTimes(1);
  expect(dispatch.mock.calls[0]?.[0]).toMatchObject({
    toolName: "generate_image",
    input: { prompt: "Draw a bicycle." },
    callbackMode: "endLoop",
  });
});

it("keeps conflicting discovered image prompts out of dispatch", async () => {
  const { loop } = makeToolLoop({ creditBalance: 100_000 });
  const dispatch = spyOn(RouteExecuteRepository, "execute");
  const part = {
    type: "tool-error" as const,
    toolName: "generate_image",
    toolCallId: "fixture-conflicting-image",
  };
  await onToolError(loop, part, {
    messageId: crypto.randomUUID(),
    toolCallData: {
      parentId: null,
      toolCall: {
        toolCallId: part.toolCallId,
        toolName: part.toolName,
        args: {
          prompt: "Draw a bicycle.",
          input: { prompt: "Draw a boat." },
        },
      },
    },
  });
  expect(dispatch).not.toHaveBeenCalled();
});

it("stores repaired discovered image arguments for confirmation", async () => {
  const { loop } = makeToolLoop({ creditBalance: 100_000 });
  loop.p.toolsConfig.set("generate_image", {
    label: "Image fixture",
    credits: 0,
    requiresConfirmation: true,
  });
  const stored = spyOn(loop.p.ctx.dbWriter, "emitToolResult").mockResolvedValue(
    undefined,
  );
  const dispatch = spyOn(RouteExecuteRepository, "execute");
  const part = {
    type: "tool-error" as const,
    toolName: "generate_image",
    toolCallId: "fixture-approve-image",
  };
  const args = {
    prompt: "Draw a bicycle.",
    input: {},
    callbackMode: "endLoop",
  };
  await onToolError(loop, part, {
    messageId: crypto.randomUUID(),
    toolCallData: {
      parentId: null,
      toolCall: { toolCallId: part.toolCallId, toolName: part.toolName, args },
    },
  });
  expect(dispatch).not.toHaveBeenCalled();
  expect(stored.mock.calls[0]?.[0].toolCall).toMatchObject({
    args: { prompt: "Draw a bicycle." },
    rawArgs: args,
    waitingForConfirmation: true,
  });
  expect(stored.mock.calls[0]?.[0].toolCall.args).toEqual({
    prompt: "Draw a bicycle.",
  });

  const invalidArgs = [
    { ...args, callbackMode: "invalid" },
    { ...args, input: { unsupported: "fixture value" } },
  ];
  for (const [index, invalid] of invalidArgs.entries()) {
    const toolCallId = `fixture-invalid-image-input-${index}`;
    await onToolError(
      loop,
      { ...part, toolCallId },
      {
        messageId: crypto.randomUUID(),
        toolCallData: {
          parentId: null,
          toolCall: {
            toolCallId,
            toolName: part.toolName,
            args: invalid,
          },
        },
      },
    );
    const rejected = stored.mock.calls[index + 1]?.[0];
    expect(rejected?.toolCall.waitingForConfirmation).not.toBe(true);
    expect(rejected?.error?.errorType.errorKey).toBe(
      ErrorResponseTypes.VALIDATION_ERROR.errorKey,
    );
  }
  expect(dispatch).not.toHaveBeenCalled();
});

it.each([
  {
    toolName: "rename-thread",
    callbackMode: "wait",
    input: { title: "sample-secret", callbackMode: "endLoop" },
  },
  {
    toolName: "rename-thread",
    input: { name: "sample-secret" },
    endloop: true,
  },
  {
    toolName: "rename-thread",
    input: { name: "sample-secret" },
    callbackMode: "endLoop",
  },
])(
  "keeps the rejected input through storage and retry without repeating the answer",
  async (badArgs) => {
    const { loop, replay, dispatch, stored, requestBodies, warnings } =
      makeRenameReplay([{ answer: "Hello!", args: badArgs }, { args: rename }]);
    await loop.run();
    expect(replay).toHaveBeenCalledTimes(2);
    expect(dispatch).toHaveBeenCalledTimes(1);
    const first = stored.mock.calls[0]?.[0].toolCall;
    expect(first?.args).toEqual(badArgs);
    expect(first?.error?.errorType).toMatchObject({
      errorCode: 400,
      errorKey: "errorTypes.validation_error",
    });
    const nestedMode = "callbackMode" in badArgs.input;
    const badKey = nestedMode
      ? "callbackMode"
      : "endloop" in badArgs
        ? "endloop"
        : "name";
    expect(first?.error?.message).toContain(badKey);
    const { messages: secondPrompt } = z
      .object({ messages: z.array(z.json()) })
      .parse(JSON.parse(requestBodies[1] ?? "{}"));
    expect(JSON.stringify(secondPrompt)).toContain("sample-secret");
    expect(JSON.stringify(secondPrompt)).toContain(
      nestedMode ? "Misplaced callbackMode" : "Unknown key",
    );
    const warning = warnings.mock.calls.find(
      ([message]) => message === "[AI Stream] Invalid model tool arguments",
    );
    expect(warning?.[1]).toMatchObject({
      model: loop.p.model,
      toolName: "execute-tool",
      targetToolName: "rename-thread",
      issueKind: nestedMode
        ? "wrapper-callback-inside-input"
        : "endloop" in badArgs
          ? "wrapper-unknown-field"
          : "target-input-rejected",
      validationCause:
        nestedMode || "endloop" in badArgs ? undefined : "unknown-field",
    });
    expect(JSON.stringify(warning)).not.toContain("sample-secret");
  },
);

const fields = (missing: string[], unknown = 0): {
  missingRequiredFields: string[];
  unrecognizedFieldCount: number;
} => ({ missingRequiredFields: missing, unrecognizedFieldCount: unknown });

it("classifies rejected tool fields without values or localized text", () => {
  const kind = "target-input-rejected";
  expect(
    toolValidationCause(
      kind,
      fields([]),
      "Datos de solicitud inválidos: La validación falló (1 error):\n  • fileUrl: Expected an absolute URL. Expected input { fileUrl: string }",
    ),
  ).toBe("invalid:fileUrl");
  expect(
    toolValidationCause(
      kind,
      fields([]),
      "Invalid request data: Validation failed (1 error):\n  • fileUrl: Se esperaba una URL absoluta",
    ),
  ).toBe("invalid:fileUrl");
  expect(
    toolValidationCause(kind, fields(["threadId"]), "• threadId: received undefined\n  • messageId: received undefined"),
  ).toBe("missing:threadId");
  expect(
    toolValidationCause(kind, fields([], 1), "input: Unknown key 'startLine' in input."),
  ).toBe("unknown-field");
  expect(
    toolValidationCause("arguments-rejected", undefined, "Tool error: Unknown key 'input' in input."),
  ).toBe("unknown-field");
  expect(toolValidationCause(kind, undefined, "input.url: Use a public http(s) URL")).toBe(
    "invalid:url",
  );
  expect(
    toolValidationCause(kind, fields([]), "• items.0.name: Required\n• items[1].name: Required"),
  ).toBe("invalid:items");
  expect(
    toolValidationCause(kind, fields([]), "Line range 25-25 is out of bounds. The file has 20 lines."),
  ).toBe("refused");
  expect(toolValidationCause("wrapper-input-empty", fields(["prompt"]), "• prompt: Required")).toBeUndefined();
});

it("reports the encoding of an invalid wrapped string without storing its contents", async () => {
  const invalid = { toolName: "rename-thread", input: "private plain text" };
  const { loop, warnings } = makeRenameReplay([
    { answer: "Hello!", args: invalid },
    { args: rename },
  ]);
  await loop.run();
  const warning = warnings.mock.calls.find(
    ([message]) => message === "[AI Stream] Invalid model tool arguments",
  );
  expect(warning?.[1]).toMatchObject({
    issueKind: "wrapper-input-not-object",
    toolValidationTurnEvidence: {
      source: "recorded-input",
      wrapperInputEncoding: "plain-text",
      wrappedTargetRemote: false,
    },
  });
  expect(JSON.stringify(warning)).not.toContain("private plain text");
});

it("rejects a Cortex read without a path before dispatch and links the failed call", async () => {
  const corrected = {
    toolName: "cortex-read",
    input: { path: "/documents/example.md" },
  };
  const { loop, dispatch, stored, warnings } = makeRenameReplay([
    { args: { input: { toolName: "cortex-read" } } },
    { args: corrected },
  ]);
  await loop.run();

  expect(dispatch).toHaveBeenCalledTimes(1);
  expect(dispatch.mock.calls[0]?.[0].input).toEqual(corrected.input);
  const failed = stored.mock.calls[0]?.[0];
  if (!failed) {
    expect.unreachable("missing rejected Cortex tool result");
  }
  expect(failed.error?.message).toContain("input.path: required");

  const warning = warnings.mock.calls.find(
    ([message]) => message === "[AI Stream] Invalid model tool arguments",
  );
  expect(warning?.[1]).toMatchObject({
    targetToolName: "cortex-read",
    toolValidationTurnEvidence: {
      source: "recorded-input",
      historyExpected: false,
      toolMessageTag: createHash("sha256")
        .update(failed.toolMessageId)
        .digest("base64url")
        .slice(0, 12),
    },
  });
  expect(JSON.stringify(warning)).not.toContain(failed.toolMessageId);
});

it.each([
  { toolName: "web-search", input: { query: "train schedules" }, field: "query" },
  { toolName: "rename-thread", input: { title: "Weekend plans" }, field: "title" },
])("requires the missing input before dispatching %j", async ({ toolName, input, field }) => {
  const { loop, dispatch, stored } = makeRenameReplay([
    { args: { toolName, input: {} } },
    { args: { toolName, input } },
  ]);
  await loop.run();

  expect(dispatch).toHaveBeenCalledTimes(1);
  expect(dispatch.mock.calls[0]?.[0].input).toEqual(input);
  expect(stored.mock.calls[0]?.[0].error?.message).toContain(
    `input.${field}: required`,
  );
});

it("reports the shape of an unrecoverable singleton wrapper input", async () => {
  const invalid = {
    input: { toolName: "rename-thread", input: ["private plain text"] },
  };
  const { loop, dispatch, warnings } = makeRenameReplay([
    { answer: "Hello!", args: invalid },
    { args: rename },
  ]);
  await loop.run();
  expect(dispatch.mock.calls.map(([data]) => data)).toEqual([rename]);
  const warning = warnings.mock.calls.find(
    ([message]) => message === "[AI Stream] Invalid model tool arguments",
  );
  expect(warning?.[1]).toMatchObject({
    targetToolName: "rename-thread",
    issueKind: "wrapper-input-not-object",
    toolValidationTurnEvidence: {
      wrapperInputArrayLength: 1,
      wrapperInputSingletonShape: "string",
      wrapperInputSingletonEncoding: "plain-text",
      targetFields: { inputShape: "array", missingRequiredFields: ["title"] },
    },
  });
  expect(JSON.stringify(warning)).not.toContain("private plain text");
});

it("reports malformed wire JSON separately from a missing wrapper target", async () => {
  const { loop, dispatch, stored, warnings } = makeRenameReplay([
    { answer: "Hello!", args: '{"toolName": "private marker' },
    { args: rename },
  ]);

  await loop.run();

  expect(dispatch.mock.calls.map(([data]) => data)).toEqual([rename]);
  expect(stored.mock.calls[0]?.[0].toolCall.error?.message).toContain(
    "Tool arguments arrived as invalid JSON.",
  );
  const warning = warnings.mock.calls.find(
    ([message]) => message === "[AI Stream] Invalid model tool arguments",
  );
  expect(warning?.[1]).toMatchObject({
    issueKind: "arguments-invalid-json",
    toolValidationTurnEvidence: {
      wire: {
        repair: "unparsable",
        streamBoundary: "tool-calls",
        jsonFailure: "unterminated-string",
      },
    },
  });
  expect(JSON.stringify(warning)).not.toContain("private marker");
});

it("explains a missing wrapper target before the model retries", async () => {
  const { loop, dispatch, requestBodies, stored, warnings } = makeRenameReplay([
    { answer: "Hello!", args: { input: { title: "Weekend plans" } } },
    { args: rename },
  ]);

  await loop.run();

  expect(dispatch.mock.calls.map(([data]) => data)).toEqual([rename]);
  expect(stored.mock.calls[0]?.[0].toolCall.error?.message).toContain(
    EXECUTE_TOOL_ENVELOPE_HINT,
  );
  const followup = z
    .object({ messages: z.array(z.json()) })
    .parse(JSON.parse(requestBodies[1] ?? "{}"));
  expect(JSON.stringify(followup.messages)).toContain(
    "Set toolName to the exact target name from the tool catalog.",
  );
  const warning = warnings.mock.calls.find(
    ([message]) => message === "[AI Stream] Invalid model tool arguments",
  );
  expect(warning?.[1]).toMatchObject({
    issueKind: "wrapper-target-missing",
    toolValidationTurnEvidence: {
      issues: expect.stringContaining(EXECUTE_TOOL_ENVELOPE_HINT),
      wrapperInputShape: "record",
      nestedExecuteToolTargetShape: "missing",
      normalizedWrapperValidationStage: "wrapper-target",
    },
  });
});

it.each([
  { ...rename },
  {
    toolName: rename.toolName,
    input: { ...rename.input, callbackMode: rename.callbackMode },
  },
])("rejects a guest rename with a dispatch control and accepts the corrected input", async (badArgs) => {
  const corrected = { toolName: rename.toolName, input: rename.input };
  const { loop, dispatch, stored, requestBodies } = makeRenameReplay(
    [{ answer: "Hello!", args: badArgs }, { args: corrected }],
    true,
  );

  await loop.run();

  expect(dispatch.mock.calls.map(([data]) => data.input)).toEqual([rename.input]);
  expect(stored.mock.calls[0]?.[0].toolCall.error?.message).toContain(
    "Omit callbackMode",
  );
  expect(requestBodies[1]).toContain("Omit callbackMode");
});

it("shows the correct envelope for a recursive execute-tool call", async () => {
  const recursive = {
    toolName: "execute-tool",
    input: { title: "private fixture title" },
    callbackMode: "endLoop",
  };
  const { loop, dispatch, stored, requestBodies, warnings } = makeRenameReplay([
    { answer: "Hello!", args: recursive },
    { args: rename },
  ]);

  await loop.run();

  expect(dispatch.mock.calls.map(([data]) => data)).toEqual([rename]);
  expect(stored.mock.calls[0]?.[0].toolCall.error?.message).toContain(
    EXECUTE_TOOL_ENVELOPE_HINT,
  );
  expect(requestBodies[1]).toContain(
    "Set toolName to the exact target name from the tool catalog.",
  );
  const warning = warnings.mock.calls.find(
    ([message]) => message === "[AI Stream] Invalid model tool arguments",
  );
  expect(warning?.[1]).toMatchObject({
    targetToolName: "execute-tool",
    issueKind: "wrapper-target-self",
    validationCause: undefined,
    toolValidationTurnEvidence: {
      inspectedTargetSchema: false,
      wrappedTargetRemote: false,
    },
  });
  expect(JSON.stringify(warning)).not.toContain("private fixture title");
});

it("gives OpenUncensored GLM the required tool fields without changing the execution and confirmation path", async () => {
  const { loop, requestBodies } = makeToolLoop({
    creditBalance: 100_000,
    recording: [
      { toolName: "generate_image", args: { prompt: "Draw a goldfinch." } },
      { toolName: "rename-thread", args: { title: "Trip plans" } },
      { toolName: "web-search", args: { query: "Vienna train schedules" } },
    ],
  });
  const modelConfig = chatModelOptionsPool.find(
    (option) => option.id === ChatModelId.GLM_5_3_UNCENSORED &&
      option.apiProvider === ApiProvider.OPENUNCENSORED,
  );
  if (!modelConfig) {
    expect.unreachable("missing OpenUncensored GLM 5.3 route");
  }
  const setup = {
    modelConfig,
    pinnedTools: [
      { toolId: "generate_image" },
      { toolId: "rename-thread" },
      { toolId: "web-search" },
    ],
    availableTools: null,
    confirmationOverrides: [{ toolId: "generate_image", requiresConfirmation: true }],
    rootFolderId: DefaultFolderId.INCOGNITO,
    user: loop.p.user,
    locale: loop.p.locale,
    logger: loop.p.logger,
    systemPrompt: "Fixture",
    toolConfirmationResults: [],
    toolExecutionContext: loop.p.toolExecutionContext,
  };
  const { tools, systemPrompt } = await ToolsSetupHandler.setupStreamingTools(setup);
  expect(Object.keys(tools ?? {}).sort()).toEqual([
    "execute-tool", "generate_image", "rename-thread", "web-search",
  ]);
  expect(systemPrompt).toContain("generate_image [native] [confirm]");
  expect(systemPrompt).toContain('Call rename-thread with {"title":');
  const image = tools?.generate_image;
  const renameTool = tools?.["rename-thread"];
  const imageSchema = asSchema(image?.inputSchema);
  const renameSchema = asSchema(renameTool?.inputSchema);
  const searchSchema = asSchema(tools?.["web-search"]?.inputSchema);
  expect((await imageSchema.jsonSchema).required).toContain("prompt");
  expect((await renameSchema.jsonSchema).required).toContain("title");
  const searchWireSchema = await searchSchema.jsonSchema;
  expect(searchWireSchema.required).toContain("query");
  expect(searchWireSchema.properties?.url).toBeUndefined();
  expect(systemPrompt).toContain('Call web-search with {"query":');
  expect(systemPrompt).not.toContain('{"toolName":"web-search","input":');
  expect(
    (
      await searchSchema.validate?.({
        query: "train info",
        url: "https://example.test/timetable",
      })
    )?.success,
  ).toBe(false);
  expect((await imageSchema.validate?.({}))?.success).toBe(false);
  expect((await renameSchema.validate?.({}))?.success).toBe(false);

  const dispatch = spyOn(RouteExecuteRepository, "execute")
    .mockResolvedValue(success({ result: "fixture" }));
  const model = loop.p.provider.chat("fixture");
  const imageTurn = streamText({ model, prompt: "Draw a goldfinch.", tools });
  expect(await imageTurn.toolResults).toMatchObject([
    { toolName: "generate_image", output: { status: "waiting_for_confirmation" } },
  ]);
  expect(dispatch).not.toHaveBeenCalled();
  const renameTurn = streamText({ model, prompt: "Name this thread Trip plans.", tools });
  expect(await renameTurn.toolResults).toMatchObject([
    { toolName: "rename-thread", output: { result: "fixture" } },
  ]);
  const searchTurn = streamText({
    model,
    prompt: "Search for Vienna train schedules.",
    tools,
  });
  expect(await searchTurn.toolResults).toMatchObject([
    { toolName: "web-search", output: { result: "fixture" } },
  ]);
  expect(JSON.parse(requestBodies[0] ?? "{}")).toMatchObject({
    tools: expect.arrayContaining([
      expect.objectContaining({ function: expect.objectContaining({ name: "generate_image", parameters: expect.objectContaining({ required: ["prompt"] }) }) }),
      expect.objectContaining({ function: expect.objectContaining({ name: "rename-thread", parameters: expect.objectContaining({ required: ["title"] }) }) }),
      expect.objectContaining({ function: expect.objectContaining({ name: "web-search", parameters: expect.objectContaining({ required: ["query"] }) }) }),
    ]),
  });
  expect(dispatch).toHaveBeenCalledWith(
    expect.objectContaining({ toolName: "rename-thread", input: { title: "Trip plans", threadId: loop.p.threadId } }),
    loop.p.user, loop.p.locale, loop.p.logger, expect.any(Function), expect.anything(), Platform.AI,
  );
  expect(dispatch.mock.calls.map(([data]) => data.toolName)).toEqual([
    "rename-thread", "web-search",
  ]);

  const limited = await ToolsSetupHandler.setupStreamingTools({
    ...setup,
    availableTools: [{ toolId: "rename-thread" }],
  });
  expect(limited.tools?.generate_image).toBeUndefined();
  expect(limited.tools?.["web-search"]).toBeUndefined();
  expect(limited.tools?.["rename-thread"]).toBeDefined();
  const flashModel = chatModelOptionsPool.find(
    (option) =>
      option.id === ChatModelId.GLM_5_3_FLASH_UNCENSORED &&
      option.apiProvider === ApiProvider.OPENUNCENSORED,
  );
  if (!flashModel) {
    expect.unreachable("missing OpenUncensored GLM Flash route");
  }
  const flash = await ToolsSetupHandler.setupStreamingTools({
    ...setup,
    modelConfig: flashModel,
  });
  expect(Object.keys(flash.tools ?? {}).sort()).toEqual([
    "execute-tool",
    "rename-thread",
  ]);
  const flashRenameSchema = asSchema(flash.tools?.["rename-thread"]?.inputSchema);
  expect((await flashRenameSchema.jsonSchema).required).toEqual(["title"]);
  expect((await flashRenameSchema.validate?.({}))?.success).toBe(false);

  const fetchSetup = await ToolsSetupHandler.setupStreamingTools({
    ...setup,
    pinnedTools: [{ toolId: "fetch-url" }],
  });
  const fetchSchema = asSchema(
    fetchSetup.tools?.["fetch-url-content"]?.inputSchema,
  );
  expect((await fetchSchema.jsonSchema).required).toEqual(["url"]);
  expect(
    (await fetchSchema.validate?.({ url: "https://example.test/guide" }))?.success,
  ).toBe(true);
  expect((await fetchSchema.validate?.({ input: "{}" }))?.success).toBe(false);

  const historyTools = await ToolsSetupHandler.setupStreamingTools({
    ...setup,
    modelConfig: flashModel,
    pinnedTools: [
      { toolId: "media-history" },
      { toolId: "vibe_agent_chat_threads_threadId_messages_GET" },
    ],
  });
  const mediaSchema = asSchema(historyTools.tools?.["media-history"]?.inputSchema);
  const mediaParameters = await mediaSchema.jsonSchema;
  expect(mediaParameters.properties?.kind).toBeDefined();
  expect(mediaParameters.properties?.page).toBeUndefined();
  expect(mediaParameters.properties?.limit).toBeUndefined();
  expect((await mediaSchema.validate?.({ kind: "image" }))?.success).toBe(true);

  const messagesSchema = asSchema(
    historyTools.tools?.["thread-messages"]?.inputSchema,
  );
  const messageParameters = await messagesSchema.jsonSchema;
  expect(messageParameters.required).toEqual(
    expect.arrayContaining(["rootFolderId", "threadId"]),
  );
  expect(messageParameters.properties?.pagination).toBeUndefined();
  expect(
    (await messagesSchema.validate?.({ threadId: loop.p.threadId }))?.success,
  ).toBe(false);

  const deniedHistory = await ToolsSetupHandler.setupStreamingTools({
    ...setup,
    modelConfig: flashModel,
    pinnedTools: [{ toolId: "media-history" }, { toolId: "thread-messages" }],
    availableTools: [{ toolId: "media-history" }],
    deniedToolIds: new Set(["media-history"]),
  });
  expect(Object.keys(deniedHistory.tools ?? {})).toEqual(["execute-tool"]);

  const cortexUser = {
    isPublic: false,
    id: crypto.randomUUID(),
    leadId: crypto.randomUUID(),
    roles: [UserPermissionRole.CUSTOMER],
  } satisfies StreamLoop["p"]["user"];
  const cortexSetup = {
    ...setup,
    modelConfig: flashModel,
    user: cortexUser,
    rootFolderId: DefaultFolderId.PRIVATE,
    toolExecutionContext: {
      ...setup.toolExecutionContext,
      rootFolderId: DefaultFolderId.PRIVATE,
    },
    pinnedTools: [{ toolId: "cortex-edit" }, { toolId: "cortex-search" }],
    availableTools: [{ toolId: "cortex-edit" }, { toolId: "cortex-search" }],
    confirmationOverrides: [
      { toolId: "cortex-edit", requiresConfirmation: true },
    ],
  };
  const cortexTools = await ToolsSetupHandler.setupStreamingTools(cortexSetup);
  const editSchema = asSchema(cortexTools.tools?.["cortex-edit"]?.inputSchema);
  const cortexSearchSchema = asSchema(
    cortexTools.tools?.["cortex-search"]?.inputSchema,
  );
  expect((await cortexSearchSchema.jsonSchema).required).toContain("query");
  expect(cortexTools.systemPrompt).toContain(
    'For a line edit, use {"path":"/documents/notes/plan.md","startLine":8,"endLine":8,"newContent":"Final"}. Line numbers start at 1.',
  );
  expect(cortexTools.systemPrompt).not.toContain('{"toolName":"cortex-edit","input":');
  const path = "/documents/trip.txt";
  expect((await cortexSearchSchema.validate?.({ path }))?.success).toBe(false);
  expect(
    (await cortexSearchSchema.validate?.({ path, query: "Vienna" }))?.success,
  ).toBe(true);
  expect((await editSchema.jsonSchema).properties?.replace).toMatchObject({
    type: ["string", "null"],
  });
  const edit = { path, find: "Vienna", replace: "Graz" };
  expect(
    (await editSchema.validate?.({ ...edit, replace: true, newContent: "Graz" }))
      ?.success,
  ).toBe(false);
  expect((await editSchema.validate?.(edit))?.success).toBe(true);
  expect(
    (await editSchema.validate?.({ ...edit, replace: null, newContent: "Graz" }))
      ?.success,
  ).toBe(true);
  expect(cortexTools.toolsConfig.get("cortex-edit")?.requiresConfirmation).toBe(
    true,
  );
  const cortexFileTools = await ToolsSetupHandler.setupStreamingTools({
    ...cortexSetup,
    pinnedTools: [{ toolId: "cortex-read" }, { toolId: "cortex-write" }],
    availableTools: [{ toolId: "cortex-read" }, { toolId: "cortex-write" }],
    confirmationOverrides: [
      { toolId: "cortex-write", requiresConfirmation: true },
    ],
  });
  expect(cortexFileTools.systemPrompt).toContain(
    'Call cortex-read with {"path":"/documents/notes/plan.md"}',
  );
  expect(cortexFileTools.systemPrompt).toContain(
    'Call cortex-write with {"path":"/documents/notes/plan.md","content":',
  );
  for (const tool of ["cortex-read", "cortex-write"]) {
    expect(cortexFileTools.systemPrompt).not.toContain(
      `{"toolName":"${tool}","input":`,
    );
  }
  const readSchema = asSchema(cortexFileTools.tools?.["cortex-read"]?.inputSchema);
  expect((await readSchema.jsonSchema).required).toEqual(["path"]);
  expect((await readSchema.jsonSchema).properties?.query).toBeUndefined();
  expect((await readSchema.validate?.({ path }))?.success).toBe(true);
  const writeSchema = asSchema(
    cortexFileTools.tools?.["cortex-write"]?.inputSchema,
  );
  expect((await writeSchema.jsonSchema).required).toEqual(
    expect.arrayContaining(["path", "content"]),
  );
  expect((await writeSchema.validate?.({ content: "Plan" }))?.success).toBe(
    false,
  );
  expect(
    (await writeSchema.validate?.({ path, content: "Plan" }))?.success,
  ).toBe(true);
  expect(
    cortexFileTools.toolsConfig.get("cortex-write")?.requiresConfirmation,
  ).toBe(true);

  const withoutCortex = await ToolsSetupHandler.setupStreamingTools({
    ...cortexSetup,
    availableTools: [{ toolId: "cortex-search" }],
    deniedToolIds: new Set(["cortex-search"]),
  });
  expect(Object.keys(withoutCortex.tools ?? {})).toEqual(["execute-tool"]);

  const uncensoredModel = getChatModelById(ChatModelId.UNCENSORED_LM_V1_2);
  const uncensored = await ToolsSetupHandler.setupStreamingTools({
    ...setup,
    modelConfig: uncensoredModel,
  });
  expect(Object.keys(uncensored.tools ?? {}).sort()).toEqual([
    "execute-tool",
    "generate_image",
  ]);
  expect(uncensored.systemPrompt).toContain("generate_image [native] [confirm]");
  const uncensoredImageSchema = asSchema(
    uncensored.tools?.generate_image?.inputSchema,
  );
  const imageParameters = await uncensoredImageSchema.jsonSchema;
  expect(imageParameters.required).toContain("prompt");
  expect(imageParameters.properties?.aspectRatio).toBeDefined();
  expect(imageParameters.properties?.width).toBeUndefined();
  expect(
    (
      await uncensoredImageSchema.validate?.({
        prompt: "A square oil painting of a goldfinch at dawn",
        aspectRatio: "1:1",
      })
    )?.success,
  ).toBe(true);
  const denied = await ToolsSetupHandler.setupStreamingTools({
    ...setup,
    modelConfig: uncensoredModel,
    deniedToolIds: new Set(["generate_image"]),
  });
  expect(denied.tools?.generate_image).toBeUndefined();

  const other = await ToolsSetupHandler.setupStreamingTools({
    ...setup,
    modelConfig: getChatModelById(ChatModelId.GROK_4_7),
  });
  expect(Object.keys(other.tools ?? {})).toEqual(["execute-tool"]);
});

it("preserves a target validation error and lets the model correct an endLoop call", async () => {
  const missingTitle = { toolName: "rename-thread", callbackMode: "endLoop" };
  const { loop, replay, dispatch, stored, warnings } = makeRenameReplay([
    { answer: "Hello!", args: missingTitle },
    { args: rename },
  ]);
  const handler = await getRouteHandler("rename-thread");
  const validation = await handler?.({
    data: {},
    urlPathParams: {},
    user: loop.p.user,
    platform: Platform.AI,
    locale,
    logger: loop.p.logger,
    toolExecutionContext: loop.p.toolExecutionContext,
  });
  expect(validation).toMatchObject({
    success: false,
    errorType: ErrorResponseTypes.VALIDATION_ERROR,
  });
  if (!validation || !("success" in validation) || validation.success) {
    return;
  }
  expect(validation.message).toContain(
    "{ title: string, description?: string }",
  );
  await loop.run();
  expect(replay).toHaveBeenCalledTimes(2);
  expect(dispatch.mock.calls.map(([data]) => data)).toEqual([rename]);
  expect(stored.mock.calls[0]?.[0].toolCall).toMatchObject({
    args: missingTitle,
    error: { errorType: ErrorResponseTypes.VALIDATION_ERROR },
  });
  expect(stored.mock.calls[0]?.[0].toolCall.args).toEqual(missingTitle);
  const warning = warnings.mock.calls.find(
    ([message]) => message === "[AI Stream] Invalid model tool arguments",
  );
  expect(warning?.[1]).toMatchObject({
    toolValidationTurnEvidence: {
      source: "recorded-input",
      targetFields: { inputShape: "missing", missingRequiredFields: ["title"] },
    },
  });
});

it("reports a rejected image reference's format without logging its value", async () => {
  const reference = "[image](https://storage.example/private-image.png)";
  const input = { prompt: "Draw a sketch", inputMediaUrl: reference };
  const { loop, warnings, dispatch } = makeRenameReplay([
    {
      answer: "Working on the image.",
      args: {
        toolName: "generate_image",
        input,
      },
    },
    { args: rename },
  ]);
  const handler = await getRouteHandler("generate_image");
  const rejected = await handler?.({
    data: input,
    urlPathParams: {},
    user: loop.p.user,
    platform: Platform.AI,
    locale,
    logger: loop.p.logger,
    toolExecutionContext: loop.p.toolExecutionContext,
  });
  expect(rejected).toMatchObject({
    success: false,
    errorType: ErrorResponseTypes.VALIDATION_ERROR,
  });
  if (!rejected || !("success" in rejected) || rejected.success) {
    return;
  }
  dispatch.mockResolvedValueOnce(rejected);
  await loop.run();

  const warning = warnings.mock.calls.find(
    ([message]) => message === "[AI Stream] Invalid model tool arguments",
  );
  expect(warning?.[1]).toMatchObject({
    targetToolName: "generate_image",
    toolValidationTurnEvidence: { mediaReferenceFormat: "markdown-link" },
  });
  expect(JSON.stringify(warning)).not.toContain("storage.example");
});

it.each([
  {
    reference:
      "[image](https://storage.example/private-image.png?signature=secret)",
    format: "markdown-link",
  },
  {
    reference: "/uploads/private-image.png",
    format: "unrecognized-upload-path",
  },
  {
    reference: " /api/en-GLOBAL/vibe/agent/chat/threads/files/thread/private.png ",
    format: "storage-file-with-surrounding-whitespace",
  },
])("classifies rejected Describe Image references without logging values", async ({ reference, format }) => {
  const input = { fileUrl: reference, context: "private visual question" };
  const { loop, warnings, dispatch } = makeRenameReplay([
    { args: { toolName: "describe_image", input } },
    { args: rename },
  ]);
  const handler = await getRouteHandler("describe_image");
  const rejected = await handler?.({
    data: input,
    urlPathParams: {},
    user: loop.p.user,
    platform: Platform.AI,
    locale,
    logger: loop.p.logger,
    toolExecutionContext: loop.p.toolExecutionContext,
  });
  expect(rejected).toMatchObject({
    success: false,
    errorType: ErrorResponseTypes.VALIDATION_ERROR,
  });
  if (!rejected || !("success" in rejected) || rejected.success) {
    return;
  }
  dispatch.mockResolvedValueOnce(rejected);
  await loop.run();

  const warning = warnings.mock.calls.find(
    ([message]) => message === "[AI Stream] Invalid model tool arguments",
  );
  expect(warning?.[1]).toMatchObject({
    targetToolName: "describe_image",
    validationCause: "invalid:fileUrl",
    toolValidationTurnEvidence: { mediaReferenceFormat: format },
  });
  expect(JSON.stringify(warning)).not.toContain(reference.trim());
  expect(JSON.stringify(warning)).not.toContain(input.context);
});

it("distinguishes malformed wrapper arrays without logging their contents", async () => {
  const { loop, dispatch, warnings } = makeRenameReplay([
    {
      answer: "Hello!",
      args: {
        input: {
          toolName: "rename-thread",
          callbackMode: "endLoop",
          input: ['{"title":"private array title"}', "private array text"],
        },
      },
    },
    { args: rename },
  ]);

  await loop.run();

  expect(dispatch.mock.calls.map(([data]) => data)).toEqual([rename]);
  const warning = warnings.mock.calls.find(
    ([message]) => message === "[AI Stream] Invalid model tool arguments",
  );
  expect(warning?.[1]).toMatchObject({
    targetToolName: "rename-thread",
    issueKind: "wrapper-input-not-object",
    toolValidationTurnEvidence: {
      wrapperInputArrayLength: 2,
      wrapperInputArrayElements: [
        { shape: "string", encoding: "json-object" },
        { shape: "string", encoding: "plain-text" },
      ],
    },
  });
  expect(JSON.stringify(warning)).not.toContain("private array");
});

it("attributes an unknown rename field to the envelope that supplied it", async () => {
  const { loop, dispatch, warnings } = makeRenameReplay([
    {
      answer: "Hello!",
      args: { ...rename, fixtureExtra: "private extra value" },
    },
    { args: rename },
  ]);

  await loop.run();

  expect(dispatch.mock.calls.map(([data]) => data)).toEqual([rename]);
  const warning = warnings.mock.calls.find(
    ([message]) => message === "[AI Stream] Invalid model tool arguments",
  );
  expect(warning?.[1]).toMatchObject({
    targetToolName: "rename-thread",
    validationCause: "unknown-field",
    toolValidationTurnEvidence: {
      wrapperFieldsMovedIntoInput: 1,
      targetFields: { unrecognizedFieldCount: 1 },
    },
  });
  expect(JSON.stringify(warning)).not.toContain("private extra value");
});

it("classifies a rejected nested wrapper by the repaired envelope", async () => {
  const badArgs = {
    input: {
      toolName: "rename-thread",
      input: { title: "Weekend plans", callbackMode: "detach" },
    },
  };
  const { loop, warnings } = makeRenameReplay([
    { answer: "Hello!", args: badArgs },
    { args: rename },
  ]);
  await loop.run();
  const warning = warnings.mock.calls.find(
    ([message]) => message === "[AI Stream] Invalid model tool arguments",
  );
  expect(warning?.[1]).toMatchObject({
    targetToolName: "rename-thread",
    issueKind: "wrapper-callback-inside-input",
  });
});

it.each(["Hello!", "<think>Pick a title.</think>"])(
  "bounds rejected rename repairs when the model first writes %s",
  async (answer) => {
    const missingInput = { toolName: "rename-thread" };
    const { loop, replay, dispatch, stored, requestBodies } = makeRenameReplay([
      { answer, args: missingInput },
      { args: missingInput },
    ]);
    await loop.run();

    if (answer.startsWith("<think>")) {
      expect(replay).toHaveBeenCalledTimes(3);
      expect(requestBodies[2]).toContain("you have not written");
      expect(requestBodies[2]).toContain('"tool_choice":"none"');
    } else {
      expect(replay).toHaveBeenCalledTimes(2);
    }
    expect(dispatch).not.toHaveBeenCalled();
    expect(stored).toHaveBeenCalledTimes(2);
    expect(
      stored.mock.calls.every(
        ([result]) =>
          result.toolCall.error?.errorType.errorKey ===
          ErrorResponseTypes.VALIDATION_ERROR.errorKey,
      ),
    ).toBe(true);
  },
);

it("asks for an answer once if the successful rename was preceded only by thinking", async () => {
  const { loop, replay, requestBodies } = makeRenameReplay([
    { answer: "<think>Pick a title.</think>", args: rename },
  ]);
  await loop.run();
  expect(replay).toHaveBeenCalledTimes(2);
  expect(requestBodies[1]).toContain("you have not written");
});

it("does not schedule a wall-clock turn timeout and still follows parent aborts", () => {
  const timeout = spyOn(AbortSignal, "timeout");
  const parent = new AbortController();
  const controller = stream.AbortControllerSetup.setupAbortController(
    parent.signal,
  );

  expect(timeout).not.toHaveBeenCalled();
  expect(controller.signal.aborted).toBe(false);
  const reason = new StreamAbortError(AbortReason.USER_CANCELLED);
  parent.abort(reason);
  expect(controller.signal.reason).toBe(reason);
  expect(
    stream.AbortControllerSetup.setupAbortController(parent.signal).signal
      .reason,
  ).toBe(reason);
});

it.each([undefined, 5])(
  "pauses after all %s configured tool rounds",
  async (turnStepLimit) => {
    const limit = turnStepLimit ?? DEFAULT_TURN_STEP_LIMIT;
    const { loop, replay, execute, notice, deduction, settled } = makeToolLoop({
      turnStepLimit,
      creditBalance: 100_000,
    });

    await loop.run();

    expect(replay).toHaveBeenCalledTimes(limit);
    expect(execute).toHaveBeenCalledTimes(limit);
    expect(notice).toHaveBeenCalledTimes(1);
    expect(notice).toHaveBeenCalledWith(
      expect.objectContaining({
        errorType: StreamErrorType.TURN_STEP_LIMIT,
        turnStepLimit: limit,
        content: t("info.turnStepLimit", { steps: limit.toString() }),
      }),
    );
    expect(deduction).toHaveBeenCalledTimes(1);
    expect(settled).toHaveBeenCalledTimes(1);
  },
);

it("pauses when the provider marks a tool round as stop", async () => {
  const { loop, replay, notice } = makeToolLoop({
    turnStepLimit: 5,
    creditBalance: 100_000,
    toolFinishReason: "stop",
  });

  await loop.run();

  expect(replay).toHaveBeenCalledTimes(5);
  expect(notice).toHaveBeenCalledWith(
    expect.objectContaining({ errorType: StreamErrorType.TURN_STEP_LIMIT }),
  );
});

it("finishes normally when the last allowed step is a final answer", async () => {
  const { loop, replay, execute, notice } = makeToolLoop({
    turnStepLimit: 5,
    creditBalance: 100_000,
    finalAnswerAfter: 5,
  });

  await loop.run();

  expect(replay).toHaveBeenCalledTimes(5);
  expect(execute).toHaveBeenCalledTimes(4);
  expect(notice).not.toHaveBeenCalled();
});

it.each([
  [ChatModelId.GROK_4_7, 6, 1],
  [ChatModelId.UNCENSORED_LM_V1_2, 7, 6.5],
] as const)(
  "settles completed usage before an unaffordable round on %s",
  async (model, creditBalance, modelCost) => {
    const { loop, replay, execute, notice, deduction, settled } = makeToolLoop({
      turnStepLimit: 5,
      creditBalance,
      model,
      modelCost,
    });
    const info = spyOn(loop.p.logger, "info").mockImplementation(
      () => undefined,
    );

    await loop.run();

    expect(replay).toHaveBeenCalledTimes(1);
    expect(execute).toHaveBeenCalledTimes(1);
    expect(loop.p.ctx.creditBudgetStopped).toBe(true);
    const refusedStep = loop.p.ctx.creditBudgetNextStep;
    if (!refusedStep) {
      expect.unreachable(
        "Expected affordability evidence for the refused step",
      );
    }
    expect(refusedStep.inputTokens).toBeGreaterThan(0);
    expect(refusedStep.requiredCredits).toBeGreaterThan(
      refusedStep.remainingCredits,
    );
    expect(info).toHaveBeenCalledWith(
      "[AI Stream] Turn cut short by the remaining balance",
      expect.objectContaining({
        balanceEvidence: expect.objectContaining({ gate: "turn-budget" }),
        budgetNextInputTokens: refusedStep.inputTokens,
        budgetNextRequiredCredits: refusedStep.requiredCredits,
        budgetNextRemainingCredits: refusedStep.remainingCredits,
      }),
    );
    expect(notice).toHaveBeenCalledTimes(1);
    expect(notice).toHaveBeenCalledWith(
      expect.objectContaining({
        content: t("errors.balanceStoppedBeforeAnswer", {
          cost: formatCreditAmount(refusedStep.requiredCredits, locale),
          balance: formatCreditAmount(
            Math.max(0, refusedStep.remainingCredits),
            locale,
          ),
        }),
      }),
    );
    expect(deduction).toHaveBeenCalledTimes(1);
    const [charge] = deduction.mock.calls[0];
    expect(charge.amount).toBeGreaterThan(0);
    expect(charge.amount).toBeLessThanOrEqual(creditBalance);
    expect(settled).toHaveBeenCalledTimes(1);
  },
);

it("prices the tool output sent to Kimi when the executor returns a large payload", async () => {
  const { loop, replay, requestBodies } = makeToolLoop({
    model: ChatModelId.KIMI_K3,
    creditBalance: 39.4,
    finalAnswerAfter: 2,
  });
  loop.p.tools = {
    fixture_tool: tool({
      inputSchema: z.object({}),
      execute: async () => "x".repeat(1_550_000),
      toModelOutput: () => ({ type: "text", value: "Image ready." }),
    }),
  };
  await loop.run();
  expect(replay).toHaveBeenCalledTimes(2);
  expect(requestBodies[1]).toContain("Image ready.");
  expect(requestBodies[1]?.length).toBeLessThan(10_000);
  const finalRequest = z
    .object({ max_tokens: z.number().positive() })
    .parse(JSON.parse(requestBodies[1] ?? "{}"));
  expect(loop.p.ctx.creditBudgetOutputTokens).toBe(finalRequest.max_tokens);
});

it("refuses an unaffordable prepared first request before calling inference", async () => {
  const { loop, replay, notice, deduction } = makeToolLoop({
    model: ChatModelId.KIMI_K3,
    creditBalance: 20,
  });
  loop.p.messages = [{ role: "user", content: "prompt ".repeat(30_000) }];

  const result = await loop.run();

  expect(replay).not.toHaveBeenCalled();
  expect(deduction).not.toHaveBeenCalled();
  expect(result).toMatchObject({
    errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
  });
  expect(notice).toHaveBeenCalledWith(
    expect.objectContaining({
      error: expect.objectContaining({
        errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
      }),
    }),
  );
});

it("stops before dispatch when preparing the next step spends its budget", async () => {
  const { loop, replay, notice, deduction, settled } = makeToolLoop({
    model: ChatModelId.KIMI_K3,
    creditBalance: 25,
    finalAnswerAfter: 2,
  });
  loop.p.midStreamCompactingThreshold = 1;
  const compact = spyOn(
    MidStreamCompactingHandler,
    "compact",
  ).mockImplementation(async ({ ctx, stepMessages }) => {
    ctx.dbWriter.totalCreditsDeducted += 17;
    return { messages: stepMessages, compactingMessageId: crypto.randomUUID() };
  });

  await loop.run();

  expect(compact).toHaveBeenCalledTimes(1);
  expect(replay).toHaveBeenCalledTimes(1);
  expect(notice).toHaveBeenCalledTimes(1);
  const stoppedStep = loop.p.ctx.creditBudgetNextStep;
  if (!stoppedStep) {
    return expect.unreachable("Expected the refused next step");
  }
  expect(notice).toHaveBeenCalledWith(
    expect.objectContaining({
      content: t("errors.balanceStoppedBeforeAnswer", {
        cost: formatCreditAmount(stoppedStep.requiredCredits, locale),
        balance: formatCreditAmount(
          Math.max(0, stoppedStep.remainingCredits),
          locale,
        ),
      }),
      error: expect.objectContaining({
        errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
      }),
    }),
  );
  expect(deduction).toHaveBeenCalledTimes(1);
  expect(deduction.mock.calls[0][0].amount).toBeLessThanOrEqual(8);
  expect(settled).toHaveBeenCalledTimes(1);
});

it("sends live execute-tool image data through the model's media transport", async () => {
  const imageBytes = `/9j/${"A".repeat(1_550_000)}`;
  const { loop, replay, requestBodies, dispatch } = makeRenameReplay([
    { args: { toolName: "rename-thread", input: rename.input } },
  ]);
  loop.p.creditBalance = 39.4;
  loop.p.model = ChatModelId.VENICE_UNCENSORED;
  loop.p.modelConfig = getChatModelById(loop.p.model);
  dispatch.mockResolvedValueOnce(
    success({
      result: {
        type: "content",
        value: [
          { type: "image-data", data: imageBytes, mediaType: "image/jpeg" },
          { type: "text", text: "Generated image." },
        ],
      },
    }),
  );
  await loop.run();
  expect(replay).toHaveBeenCalledTimes(2);
  expect(requestBodies[1]).toContain("Generated image.");
  expect(requestBodies[1]).not.toContain(imageBytes.slice(0, 200));
});

it("declines a 6.5-credit request before calling the model if preparation left 0.5", async () => {
  const { loop, replay, deduction, notice } = makeToolLoop({
    model: ChatModelId.UNCENSORED_LM_V1_2,
    modelCost: 6.5,
    creditBalance: 7,
  });
  loop.p.ctx.dbWriter.totalCreditsDeducted = 6.5;
  const refusal = await loop.run();
  expect(refusal?.errorType.errorCode).toBe(402);
  expect(replay).not.toHaveBeenCalled();
  expect(deduction).not.toHaveBeenCalled();
  expect(notice).toHaveBeenCalledTimes(1);
});

it("reserves every model request of a turn and settles the previous hold first", async () => {
  const { loop, replay, reserve, release, shrink, deduction } = makeToolLoop({
    turnStepLimit: 5,
    creditBalance: 100_000,
    finalAnswerAfter: 3,
  });

  await loop.run();

  expect(replay).toHaveBeenCalledTimes(3);
  expect(reserve).toHaveBeenCalledTimes(3);
  const requests = reserve.mock.calls.map(([params]) => params);
  expect(requests[0]?.settle).toBeUndefined();
  for (const [index, request] of requests.entries()) {
    expect(request.desired).toBeGreaterThanOrEqual(request.minimum);
    expect(request.minimum).toBeGreaterThan(0);
    // Earlier holds of the turn stay alive while it runs.
    expect(request.keepAlive).toHaveLength(index);
    if (index > 0) {
      // The previous request's hold shrinks to its actual cost first.
      expect(request.settle?.holdId).toBe(request.keepAlive?.[index - 1]);
      expect(request.settle?.amount).toBeGreaterThan(0);
    }
  }
  // Each tool round lowers its request's hold while the tool runs (an
  // inline sub-agent must not find the pool held), never below its minimum.
  expect(shrink).toHaveBeenCalledTimes(2);
  for (const [index, [holdId, amount]] of shrink.mock.calls.entries()) {
    expect(holdId).toBe(requests[index + 1]?.keepAlive?.[index] ?? "");
    expect(amount).toBeGreaterThanOrEqual(requests[index]?.minimum ?? 0);
    expect(amount).toBeLessThan(requests[index]?.desired ?? 0);
  }
  // The turn's model charge settles the holds (stubbed here: nothing was
  // settled), and the loop frees what is left on exit.
  expect(deduction).toHaveBeenCalledTimes(1);
  expect(deduction.mock.calls[0]?.[0]).toMatchObject({
    type: "model",
    settlesTurnHolds: true,
  });
  expect(release).toHaveBeenCalledTimes(1);
  expect(release.mock.calls[0]?.[0]).toHaveLength(3);
  expect(loop.p.ctx.dbWriter.creditHoldIds).toEqual([]);
});

it("releases unused output capacity before a tool can reserve from the same pool", async () => {
  const { loop, execute, reserve, shrink } = makeToolLoop({
    creditBalance: 100_000,
    finalAnswerAfter: 2,
  });
  const enteredShrink = Promise.withResolvers<void>();
  const shrunk = Promise.withResolvers<void>();
  shrink.mockImplementationOnce(() => {
    enteredShrink.resolve();
    return shrunk.promise;
  });

  const run = loop.run();
  try {
    await Promise.race([enteredShrink.promise, run]);
    await Bun.sleep(0);
    expect(shrink).toHaveBeenCalledTimes(1);
    expect(reserve).toHaveBeenCalledTimes(1);
    expect(execute).not.toHaveBeenCalled();
  } finally {
    shrunk.resolve();
    await run;
  }
  expect(execute).toHaveBeenCalledTimes(1);
});

it("bounds a request's output by its hold when other requests hold the rest", async () => {
  const { loop, replay, reserve, requestBodies } = makeToolLoop({
    model: ChatModelId.KIMI_K3,
    creditBalance: 100_000,
    finalAnswerAfter: 1,
  });
  reserve.mockImplementation(async ({ minimum }) =>
    success({
      holdId: crypto.randomUUID(),
      granted: minimum + 1,
      available: minimum + 1,
      spendable: minimum + 1,
      reserved: 0,
    }),
  );

  await loop.run();

  expect(replay).toHaveBeenCalledTimes(1);
  // 100,000 credits alone would run uncapped (no max_tokens at all).
  const request = z
    .object({ max_tokens: z.number().positive() })
    .parse(JSON.parse(requestBodies[0] ?? "{}"));
  expect(loop.p.ctx.creditBudgetCapped).toBe(true);
  expect(loop.p.ctx.creditBudgetOutputTokens).toBe(request.max_tokens);
});

it.each([true, false])(
  "uses balanced OpenRouter Kimi reasoning only with a wallet cap (%s)",
  async (capped) => {
    const { loop, replay, reserve, requestBodies } = makeToolLoop({
      model: ChatModelId.KIMI_K3,
      creditBalance: 100_000,
      finalAnswerAfter: 1,
    });
    loop.p.modelConfig = {
      ...loop.p.modelConfig,
      apiProvider: ApiProvider.OPENROUTER,
      providerModel: "moonshotai/kimi-k3",
    };
    loop.p.provider = createOpenRouter({
      apiKey: "fixture",
      fetch: Object.assign(
        async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> =>
          new Response((await replay(input, init)).body, {
            headers: { "content-type": "text/event-stream" },
          }),
        { preconnect: fetch.preconnect },
      ),
    });
    if (capped) {
      reserve.mockImplementation(async ({ minimum }) =>
        success({
          holdId: crypto.randomUUID(),
          granted: minimum + 1,
          available: minimum + 1,
          spendable: minimum + 1,
          reserved: 0,
        }),
      );
    }

    await loop.run();

    expect(replay).toHaveBeenCalledTimes(1);
    const request = z
      .object({
        max_tokens: z.number().positive().optional(),
        reasoning: z.object({ effort: z.literal("high") }).optional(),
      })
      .parse(JSON.parse(requestBodies[0] ?? "{}"));
    expect(Boolean(request.max_tokens)).toBe(capped);
    expect(request.reasoning?.effort).toBe(capped ? "high" : undefined);
    expect(loop.p.ctx.creditBudgetOutputTokens).toBe(request.max_tokens ?? null);
    expect(loop.p.ctx.sdkTurnHasAnswerText).toBe(true);
  },
);

it("refuses the first request before inference when other requests hold the balance", async () => {
  const { loop, replay, reserve, deduction, notice } = makeToolLoop({
    model: ChatModelId.KIMI_K3,
    creditBalance: 100_000,
  });
  reserve.mockResolvedValue(
    success({
      holdId: null,
      granted: 0,
      available: 0.4,
      spendable: 5,
      reserved: 4.6,
    }),
  );

  const refusal = await loop.run();

  expect(refusal).toMatchObject({
    errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
  });
  expect(replay).not.toHaveBeenCalled();
  expect(deduction).not.toHaveBeenCalled();
  expect(notice).toHaveBeenCalledTimes(1);
});

it.each([
  { ageMs: 5_000, lastRefreshAgeMs: 5_000, count: 1, expected: true },
  { ageMs: 72_166, lastRefreshAgeMs: 12_103, count: 1, expected: true },
  { ageMs: 179_000, lastRefreshAgeMs: 178_000, count: 1, expected: false },
  { ageMs: 5_000, lastRefreshAgeMs: 5_000, count: 2, expected: false },
])("distinguishes fresh and renewed free-pool holds from stale or incomplete evidence ($ageMs/$lastRefreshAgeMs/$count)", async ({ ageMs, lastRefreshAgeMs, count, expected }) => {
  const { PublicCapRepository } =
    await import("@/credits/public-cap/repository");
  const { scopedTranslation: publicCapTranslation } =
    await import("@/credits/public-cap/i18n");
  const capT = publicCapTranslation.scopedT(locale).t;
  const { loop, replay, reserve, deduction, notice } = makeToolLoop({
    model: ChatModelId.UNCENSORED_LM_V1_2,
    modelCost: 6.5,
    creditBalance: 7,
  });
  const reservationId = crypto.randomUUID();
  loop.p.freeTierReservationId = reservationId;
  loop.p.dailyLimitMessage = capT("repository.leadCapExceeded");
  const info = spyOn(loop.p.logger, "info").mockImplementation(() => undefined);
  const warn = spyOn(loop.p.logger, "warn").mockImplementation(() => undefined);
  reserve.mockResolvedValue(
    success({
      holdId: null,
      granted: 0,
      available: 0.5,
      spendable: 7,
      reserved: 6.5,
      activeHolderCount: count,
      holders: [{
        holdId: crypto.randomUUID(),
        ageMs,
        lastRefreshAgeMs,
        expiresInMs: 180_000 - lastRefreshAgeMs,
        amount: 6.5,
        modelId: ChatModelId.UNCENSORED_LM_V1_2,
      }],
    }),
  );
  const release = spyOn(
    PublicCapRepository,
    "releaseUnusedReservation",
  ).mockResolvedValue(undefined);
  try {
    const result = await loop.run();
    expect(result).toMatchObject({
      errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
      message: capT("repository.reservedByRunningReply"),
      allowance: { scope: "inFlight", remaining: 0.5 },
    });
    expect(notice).toHaveBeenCalledWith(
      expect.objectContaining({
        content: capT("repository.reservedByRunningReply"),
        error: expect.objectContaining({ allowance: { scope: "inFlight", remaining: 0.5, resetsAt: expect.any(String) } }),
      }),
    );
    expect(release).toHaveBeenCalledWith(reservationId, loop.p.logger);
    expect(replay).not.toHaveBeenCalled();
    expect(deduction).not.toHaveBeenCalled();
    const warning = "[AI Stream] Request refused - pool credits held by another in-flight reply";
    if (expected) {
      expect(info).toHaveBeenCalledWith(
        OperationalOutcome.CONCURRENT_CHAT_CREDIT_HOLD,
        expect.objectContaining({ refusalDetail: expect.anything() }),
      );
      expect(warn).not.toHaveBeenCalledWith(warning, expect.anything());
    } else {
      expect(warn).toHaveBeenCalledWith(
        warning,
        expect.objectContaining({ refusalDetail: expect.anything() }),
      );
      expect(info).not.toHaveBeenCalledWith(OperationalOutcome.CONCURRENT_CHAT_CREDIT_HOLD, expect.anything());
    }
  } finally {
    release.mockRestore();
  }
});

it("ends the loop when a later request's hold is refused and bills the finished step", async () => {
  const { loop, replay, reserve, deduction } = makeToolLoop({
    turnStepLimit: 5,
    creditBalance: 100_000,
  });
  reserve
    .mockImplementationOnce(async ({ desired }) =>
      success({
        holdId: crypto.randomUUID(),
        granted: desired,
        available: desired,
        spendable: desired,
        reserved: 0,
      }),
    )
    .mockResolvedValue(
      success({
        holdId: null,
        granted: 0,
        available: 0,
        spendable: 10,
        reserved: 10,
      }),
    );
  const info = spyOn(loop.p.logger, "info");

  await loop.run();

  expect(replay).toHaveBeenCalledTimes(1);
  expect(loop.p.ctx.creditBudgetStopped).toBe(true);
  expect(loop.p.ctx.creditBudgetNextStep?.remainingCredits).toBe(0);
  expect(info).toHaveBeenCalledWith(
    "[AI Stream] Turn cut short by the remaining balance",
    expect.objectContaining({
      balanceEvidence: expect.objectContaining({
        gate: "pool-reservation",
        poolSpendableCredits: 10,
        poolReservedCredits: 10,
        poolAvailableCredits: 0,
        turnRemainingCredits: expect.any(Number),
      }),
    }),
  );
  expect(info).toHaveBeenCalledWith(
    "[AI Stream] Credits held by other requests cannot pay another step - ending loop",
    expect.objectContaining({ remainingCredits: 0 }),
  );
  expect(deduction).toHaveBeenCalledTimes(1);
  expect(deduction.mock.calls[0]?.[0].amount).toBeGreaterThan(0);
});

it("validates limits in settings and both relay modes", () => {
  const settings = settingsDefinition.POST.requestSchema;
  const executionContexts =
    streamDefinition.POST.requestSchema.shape.executionContext;
  expect(settings.safeParse({}).success).toBe(true);
  for (const turnStepLimit of [4, 5.5, 501]) {
    expect(settings.safeParse({ turnStepLimit }).success).toBe(false);
    expect(
      executionContexts.safeParse({
        mode: "relay",
        instanceId: "peer",
        threadMirrorMode: "off",
        turnStepLimit,
      }).success,
    ).toBe(false);
  }
  for (const turnStepLimit of [5, 500]) {
    expect(settings.parse({ turnStepLimit }).turnStepLimit).toBe(turnStepLimit);
    expect(
      executionContexts.parse({
        mode: "inference-provider",
        instanceId: "peer",
        turnStepLimit,
      }),
    ).toMatchObject({ turnStepLimit });
    expect(
      executionContexts.parse({
        mode: "relay",
        instanceId: "peer",
        threadMirrorMode: "off",
        turnStepLimit,
      }),
    ).toMatchObject({ turnStepLimit });
  }
});

it("carries the completed tool result into a typed continuation", async () => {
  const threadId = crypto.randomUUID();
  const toolId = crypto.randomUUID();
  const pauseId = crypto.randomUUID();
  const prompt = await toAiSdkMessages(
    [
      buildSseMessageRow({
        id: toolId,
        threadId,
        role: ChatMessageRole.TOOL,
        metadata: {
          toolCall: {
            toolCallId: "fixture-call",
            toolName: "fixture_tool",
            args: {},
            result: { checkpoint: "finished the first part" },
          },
        },
      }),
      buildSseMessageRow({
        id: pauseId,
        threadId,
        parentId: toolId,
        role: ChatMessageRole.ERROR,
        errorType: StreamErrorType.TURN_STEP_LIMIT,
        metadata: { turnStepLimit: 5 },
        content: t("info.turnStepLimit", { steps: "5" }),
      }),
      buildSseMessageRow({
        id: crypto.randomUUID(),
        threadId,
        parentId: pauseId,
        role: ChatMessageRole.USER,
        content: "continue",
      }),
    ],
    createEndpointLogger(false, locale),
    "UTC",
    DefaultFolderId.INCOGNITO,
    undefined,
    false,
    rootlessToolExecutionContext(),
  );

  expect(prompt.find((message) => message.role === "tool")).toMatchObject({
    content: [{ type: "tool-result", toolCallId: "fixture-call" }],
  });
  expect(JSON.stringify(prompt)).toContain("finished the first part");
  expect(prompt.at(-1)).toMatchObject({
    role: "user",
    content: [{ type: "text", text: "continue" }],
  });
});

it("preserves the pause count on valid history and tolerates malformed metadata", () => {
  expect(messageMetadataSchema.parse({ turnStepLimit: 75 }).turnStepLimit).toBe(
    75,
  );
  expect(
    messageMetadataSchema.parse({ turnStepLimit: "75" }).turnStepLimit,
  ).toBeUndefined();
});

it.each([
  ["en-US", "continue"],
  ["de-DE", "Mach weiter"],
  ["pl-PL", "Kontynuuj"],
  ["fr-FR", "Continue"],
  ["it-IT", "Continua"],
  ["es-ES", "Continúa"],
  ["sk-SK", "pokračuj"],
] as const)(
  "renders the pause and settings keys in %s",
  (language, continueWord) => {
    const { t: streamT } = scopedTranslation.scopedT(language);
    const { t: settingsT } = settingsTranslation.scopedT(language);
    const notice = streamT("info.turnStepLimit", { steps: "75" });
    expect(notice).toContain("75");
    expect(notice).toContain(continueWord);
    expect(notice).not.toContain("{{");
    expect(streamT("info.raiseTurnStepLimit")).not.toContain("info.");
    expect(settingsT("post.turnStepLimit.label")).not.toContain("post.");
    if (language !== locale) {
      expect(notice).not.toBe(t("info.turnStepLimit", { steps: "75" }));
      expect(streamT("info.raiseTurnStepLimit")).not.toBe(
        t("info.raiseTurnStepLimit"),
      );
    }
  },
);

it("pauses at the per-turn credit limit and reports what the turn spent", async () => {
  // The limit counts the running charge (markup included): a tool-only
  // turn's final bill may waive the markup, never exceed it.
  const unlimited = makeToolLoop({ turnStepLimit: 5, creditBalance: 100_000 });
  await unlimited.loop.run();
  const perStep =
    TokenAccumulator.spentCredits(
      unlimited.loop.p.ctx,
      unlimited.loop.p.modelConfig,
    ) / 5;
  expect(perStep).toBeGreaterThan(0);
  mock.restore();

  // Reached during the second step: the loop pauses before the third.
  const limit = perStep * 1.5;
  const { loop, replay, notice, deduction } = makeToolLoop({
    turnStepLimit: 5,
    turnCreditLimit: limit,
    creditBalance: 100_000,
  });

  await loop.run();

  expect(replay).toHaveBeenCalledTimes(2);
  expect(notice).toHaveBeenCalledTimes(1);
  const [pause] = notice.mock.calls[0];
  expect(pause.errorType).toBe(StreamErrorType.TURN_CREDIT_LIMIT);
  const reported = pause.turnCreditLimit;
  if (!reported) {
    expect.unreachable("Expected the credit pause to carry limit and spend");
  }
  expect(reported.limit).toBe(limit);
  expect(reported.used).toBeGreaterThanOrEqual(Math.round(limit * 10) / 10);
  expect(pause.content).toContain(reported.used.toString());
  // The finished steps are still billed, once.
  expect(deduction).toHaveBeenCalledTimes(1);
  expect(deduction.mock.calls[0][0].amount).toBeGreaterThan(0);
});

it("runs to the step limit when the credit limit is 0 (no limit)", async () => {
  const { loop, replay, notice } = makeToolLoop({
    turnStepLimit: 5,
    turnCreditLimit: 0,
    creditBalance: 100_000,
    toolFinishReason: "stop",
  });

  await loop.run();

  expect(replay).toHaveBeenCalledTimes(5);
  expect(notice).toHaveBeenCalledWith(
    expect.objectContaining({ errorType: StreamErrorType.TURN_STEP_LIMIT }),
  );
});

it("warns about and then pauses a repeated identical tool call", async () => {
  const { loop, replay, execute, notice, requestBodies } = makeToolLoop({
    turnStepLimit: 10,
    creditBalance: 100_000,
  });
  execute.mockImplementation(async () => "same result");

  await loop.run();

  // Calls 2 and 3 are pointed out to the model, call 4 pauses the turn.
  expect(replay).toHaveBeenCalledTimes(4);
  expect(requestBodies[1]).not.toContain("identical arguments");
  expect(requestBodies[2]).toContain("identical arguments");
  expect(notice).toHaveBeenCalledTimes(1);
  expect(notice).toHaveBeenCalledWith(
    expect.objectContaining({
      errorType: StreamErrorType.TURN_REPEATED_TOOL_CALL,
      content: t("info.repeatedToolCall", { tool: "fixture_tool", count: "4" }),
    }),
  );
});

it("validates the per-turn credit limit in settings and both relay modes", () => {
  const settings = settingsDefinition.POST.requestSchema;
  const executionContexts =
    streamDefinition.POST.requestSchema.shape.executionContext;
  for (const turnCreditLimit of [-1, 2.5, 100_001]) {
    expect(settings.safeParse({ turnCreditLimit }).success).toBe(false);
    expect(
      executionContexts.safeParse({
        mode: "relay",
        instanceId: "peer",
        threadMirrorMode: "off",
        turnCreditLimit,
      }).success,
    ).toBe(false);
  }
  for (const turnCreditLimit of [0, 50, 100_000]) {
    expect(settings.parse({ turnCreditLimit }).turnCreditLimit).toBe(
      turnCreditLimit,
    );
    expect(
      executionContexts.parse({
        mode: "inference-provider",
        instanceId: "peer",
        turnCreditLimit,
      }),
    ).toMatchObject({ turnCreditLimit });
  }
  expect(
    messageMetadataSchema.parse({ turnCreditLimit: { limit: 50, used: 51.2 } })
      .turnCreditLimit,
  ).toEqual({ limit: 50, used: 51.2 });
  expect(
    messageMetadataSchema.parse({ turnCreditLimit: { limit: "50" } })
      .turnCreditLimit,
  ).toBeUndefined();
});

it.each([
  ["en-US", "continue"],
  ["de-DE", "Mach weiter"],
  ["pl-PL", "Kontynuuj"],
  ["fr-FR", "Continue"],
  ["it-IT", "Continua"],
  ["es-ES", "Continúa"],
  ["sk-SK", "pokračuj"],
] as const)(
  "renders the credit-limit and repeat pauses in %s",
  (language, continueWord) => {
    const { t: streamT } = scopedTranslation.scopedT(language);
    const { t: settingsT } = settingsTranslation.scopedT(language);
    const credit = streamT("info.turnCreditLimit", {
      used: "51.2",
      limit: "50",
    });
    const repeat = streamT("info.repeatedToolCall", {
      tool: "cortex-write",
      count: "4",
    });
    for (const notice of [credit, repeat]) {
      expect(notice).toContain(continueWord);
      expect(notice).not.toContain("{{");
      expect(notice).not.toContain("—");
    }
    expect(credit).toContain("51.2");
    expect(repeat).toContain("cortex-write");
    expect(streamT("info.raiseTurnCreditLimit")).not.toContain("info.");
    expect(settingsT("post.turnCreditLimit.label")).not.toContain("post.");
    expect(settingsT("post.turnCreditLimit.noLimit")).not.toContain("post.");
    if (language !== locale) {
      expect(credit).not.toBe(
        t("info.turnCreditLimit", { used: "51.2", limit: "50" }),
      );
    }
  },
);

it("sends high reasoning effort on OpenUncensored's flagship GLM route", async () => {
  const modelConfig = chatModelOptionsPool.find(
    (candidate) =>
      candidate.id === ChatModelId.GLM_5_3_UNCENSORED &&
      candidate.apiProvider === ApiProvider.OPENUNCENSORED,
  );
  if (!modelConfig) {
    expect.unreachable("missing OpenUncensored GLM 5.3 route");
  }
  const { loop, notice, requestBodies } = makeToolLoop({
    modelConfig,
    creditBalance: 100_000,
    finalAnswerAfter: 1,
  });

  await loop.run();

  expect(requestBodies).toHaveLength(1);
  expect(JSON.parse(requestBodies[0] ?? "{}")).toMatchObject({
    model: "glm-5.3-uncensored",
    reasoning_effort: "high",
  });
  expect(notice).not.toHaveBeenCalled();
});

it.each([
  { headless: false, relayReceiver: false, expectedEffort: "high" },
  { headless: true, relayReceiver: true, expectedEffort: "high" },
  { headless: true, relayReceiver: false, expectedEffort: undefined },
])(
  "sets GLM Flash reasoning effort for headless=$headless relay=$relayReceiver",
  async ({ headless, relayReceiver, expectedEffort }) => {
    const modelConfig = chatModelOptionsPool.find(
      (candidate) =>
        candidate.id === ChatModelId.GLM_5_3_FLASH_UNCENSORED &&
        candidate.apiProvider === ApiProvider.OPENUNCENSORED,
    );
    if (!modelConfig) {
      expect.unreachable("missing OpenUncensored GLM Flash route");
    }
    const { loop, notice, requestBodies } = makeToolLoop({
      modelConfig,
      creditBalance: 100_000,
      finalAnswerAfter: 1,
    });
    loop.p.toolExecutionContext.headless = headless;
    loop.p.toolExecutionContext.relayReceiver = relayReceiver;

    await loop.run();

    expect(requestBodies).toHaveLength(1);
    const request = JSON.parse(requestBodies[0] ?? "{}");
    expect(request).toMatchObject({ model: "glm-5.3-flash-uncensored" });
    if (expectedEffort) {
      expect(request).toMatchObject({ reasoning_effort: expectedEffort });
    } else {
      expect(request).not.toHaveProperty("reasoning_effort");
    }
    expect(notice).not.toHaveBeenCalled();
  },
);
