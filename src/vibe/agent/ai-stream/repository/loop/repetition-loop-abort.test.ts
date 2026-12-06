/**
 * A model stuck repeating one phrase (prod 2026-12-06: GLM 5.3 Flash wrote
 * "Done." 4,173 times) must not keep generating, and billing, tokens nobody
 * sees: the loop guard cuts the answer AND aborts the provider request like a
 * user stop. Synthetic provider stream, no network.
 */

import { afterEach, expect, it, mock, spyOn } from "bun:test";
import {
  DefaultFolderId,
  rootlessToolExecutionContext,
} from "next-vibe/core/execution-context";
import { success } from "next-vibe/core/route/response.schema";
import type { JWTPublicPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";

import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";
import { CreditRepository } from "@/credits/repository";

import { ThreadStreamingState } from "../../../chat/enum";
import { ChatModelId, getChatModelById } from "../../models";
import { createNanoGPT } from "../../providers/nano-gpt";
import { scopedTranslation } from "../../stream/i18n";
import {
  AbortReason,
  isStreamAbort,
  REPETITION_LOOP_FINISH_REASON,
  StreamErrorType,
} from "../core/constants";
import * as stream from "../core/stream";
import { estimateCutOffStepCost } from "./token-accumulator";
import { StreamLoop } from "./loop";

const locale = "en-US";
const { t } = scopedTranslation.scopedT(locale);

// Model defaults use the local catalog without a database lookup.
mock.module("next-vibe/remote-connection/inference-state", () => ({
  getInstanceInferenceState: async (): Promise<{
    hasSystem: boolean;
    forceSystem: boolean;
  }> => ({ hasSystem: false, forceSystem: false }),
  invalidateInstanceInferenceState: (): void => undefined,
}));

afterEach(() => mock.restore());

const ANSWER = "All three files are updated and the build is green. ";
const LOOP_UNIT = "Done. ";
const LOOP_CHUNKS = 4_000;

function sse(content: string): string {
  return `data: ${JSON.stringify({
    id: "loop-fixture",
    choices: [{ index: 0, delta: { content }, finish_reason: null }],
  })}\n\n`;
}

function setup(): {
  loop: StreamLoop;
  ctx: stream.ToolExecutionContextImpl;
  pulled: () => number;
  requestSignal: () => AbortSignal | undefined;
} {
  const logger = createEndpointLogger(false, locale);
  const model = ChatModelId.GROK_4_7;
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
  spyOn(stream, "clearStreamingState").mockResolvedValue({
    state: ThreadStreamingState.IDLE,
    updatedAt: new Date(),
  });
  spyOn(CreditRepository, "reserveModelRequest").mockImplementation(
    async ({ desired }) =>
      success({
        holdId: crypto.randomUUID(),
        granted: desired,
        available: desired,
        spendable: desired,
        reserved: 0,
      }),
  );
  spyOn(CreditRepository, "releaseCreditHolds").mockResolvedValue(undefined);
  spyOn(CreditRepository, "shrinkCreditHold").mockResolvedValue(undefined);

  // The provider streams the answer, then loops for 4,000 chunks; the stream
  // is pulled lazily so the test sees how far the model got before the abort.
  let pulledChunks = 0;
  let signal: AbortSignal | undefined;
  const encoder = new TextEncoder();
  const replay = mock(
    async (_url: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
      signal = init?.signal ?? undefined;
      const body = new ReadableStream<Uint8Array>({
        pull(controller): void {
          if (signal?.aborted) {
            controller.error(signal.reason);
            return;
          }
          if (pulledChunks === 0) {
            controller.enqueue(encoder.encode(sse(ANSWER)));
          } else if (pulledChunks <= LOOP_CHUNKS) {
            controller.enqueue(encoder.encode(sse(LOOP_UNIT)));
          } else {
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({
                  id: "loop-fixture",
                  choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
                  usage: { prompt_tokens: 50, completion_tokens: 8_000 },
                })}\n\ndata: [DONE]\n\n`,
              ),
            );
            controller.close();
          }
          pulledChunks += 1;
        },
      });
      return new Response(body, {
        headers: { "content-type": "text/event-stream" },
      });
    },
  );
  const provider = createNanoGPT(
    logger,
    Object.assign(replay, { preconnect: fetch.preconnect }),
  );
  const loop = new StreamLoop({
    provider,
    modelConfig: getChatModelById(model),
    messages: [{ role: "user", content: "Update the three files." }],
    streamAbortController: stream.AbortControllerSetup.setupAbortController(),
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
    locale,
    logger,
    t,
    toolExecutionContext,
    creditBalance: 100_000,
    modelCost: 1,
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
    ctx,
    pulled: () => pulledChunks,
    requestSignal: () => signal,
  };
}

it("aborts the provider request when the answer loops and bills only what streamed", async () => {
  const { loop, ctx, pulled, requestSignal } = setup();
  const notice = spyOn(ctx.dbWriter, "emitErrorMessage").mockResolvedValue(
    undefined,
  );
  const done = spyOn(ctx.dbWriter, "emitContentDoneRaw");
  const deduction = spyOn(
    ctx.dbWriter,
    "deductAndEmitCredits",
  ).mockResolvedValue(undefined);
  const warnings = spyOn(loop.p.logger, "warn");

  await loop.run();

  // The upstream request was aborted with the loop reason, long before the
  // model's own 4,000 repeats.
  const signal = requestSignal();
  expect(signal?.aborted).toBe(true);
  const reason: Error | undefined = signal?.reason;
  expect(
    reason instanceof Error && isStreamAbort(reason) ? reason.reason : null,
  ).toBe(AbortReason.REPETITION_LOOP);
  expect(pulled()).toBeLessThan(200);

  // The delivered answer is kept with one occurrence of the phrase.
  const [finished] = done.mock.calls.map(([event]) => event);
  expect(finished?.content).toBe(`${ANSWER}${LOOP_UNIT}`);
  expect(finished?.finishReason).toBe(REPETITION_LOOP_FINISH_REASON);

  // One neutral "repeated itself" notice, no stream error.
  expect(notice.mock.calls.map(([event]) => event.errorType)).toEqual([
    StreamErrorType.REPETITION_LOOP,
  ]);
  expect(notice.mock.calls[0]?.[0].content).toBe(t("info.repetitionLoop"));
  expect(
    warnings.mock.calls.map(([message]) => message).filter((message) =>
      message.includes("Interruption shown to chat"),
    ),
  ).toEqual([]);

  // One cut-off charge: what streamed (answer + the repeats up to the cut),
  // not the 8,000 completion tokens a full loop would have cost.
  expect(deduction).toHaveBeenCalledTimes(1);
  const charged = deduction.mock.calls[0]?.[0].amount ?? 0;
  expect(charged).toBeGreaterThan(0);
  const fullLoop = estimateCutOffStepCost(
    getChatModelById(ChatModelId.GROK_4_7),
    50,
    8_000,
    0,
  ).credits;
  expect(charged).toBeLessThan(fullLoop / 4);
  expect(ctx.stepLoopCutText.length).toBeGreaterThan(0);
});
