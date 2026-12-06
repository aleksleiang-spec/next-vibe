import { createHash } from "node:crypto";

import { getErrorMessage } from "@ai-sdk/provider";
import { stepCountIs, streamText, tool } from "ai";
import { expect, it, type Mock, mock, spyOn } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import { createEndpointLogger } from "next-vibe/logger/server";
import { z } from "zod";

import { ChatModelId } from "../../models";
import { toolValidationReceipt } from "../../repository/core/tool-validation-delivery";
import { TurnTiming } from "../../repository/core/turn-timing";
import { createOpenUncensored } from "../openuncensored";
import { waitForProviderStream } from "./stream-transport";

const logger = createEndpointLogger(false, defaultLocale);
const encoder = new TextEncoder();
const sseHeaders = { "content-type": "text/event-stream" };
const input = "https://provider.example/v1/chat/completions";

function fixtureFetch(
  respond: (init?: BunFetchRequestInit) => Promise<Response>,
): Mock<(url: RequestInfo | URL, init?: BunFetchRequestInit) => Promise<Response>> &
  Pick<typeof globalThis.fetch, "preconnect"> {
  return Object.assign(
    mock((...[, init]: [RequestInfo | URL, BunFetchRequestInit?]) => respond(init)),
    { preconnect: fetch.preconnect },
  );
}

function toolArgs(args: string): Uint8Array {
  return encoder.encode(
    `data: ${JSON.stringify({
      choices: [
        {
          index: 0,
          delta: {
            tool_calls: [
              {
                index: 0,
                id: "call-fixture",
                type: "function",
                function: { name: "write", arguments: args },
              },
            ],
          },
        },
      ],
    })}\n\n`,
  );
}

it("keeps the transport open for a delayed streaming response and preserves cancellation", async () => {
  const headers = Promise.withResolvers<Response>();
  const fetcher = fixtureFetch(() => headers.promise);
  const abort = new AbortController();
  const guarded = waitForProviderStream(fetcher);
  const result = guarded(input, {
    method: "POST",
    body: '{"stream":true}',
    signal: abort.signal,
  });

  expect(fetcher).toHaveBeenCalledWith(
    input,
    expect.objectContaining({ timeout: false, signal: abort.signal }),
  );
  expect(fetcher).toHaveBeenCalledTimes(1);
  headers.resolve(new Response());
  await expect(result).resolves.toBeInstanceOf(Response);
});

it("records streaming headers, first bytes, and cancellation without reading ahead", async () => {
  const timing = new TurnTiming(performance.now());
  timing.startStep(0);
  const pull = mock((controller: ReadableStreamDefaultController<Uint8Array>) => {
    controller.enqueue(encoder.encode("data: first\n\n"));
  });
  const cancel = mock(() => undefined);
  const body = new ReadableStream({ pull, cancel }, { highWaterMark: 0 });
  const fetcher = fixtureFetch(() => Promise.resolve(new Response(body, {
    headers: sseHeaders,
  })));
  const response = await waitForProviderStream(fetcher, timing)(input, {
    method: "POST",
    body: '{"stream":true}',
  });
  const attempt = (): ReturnType<TurnTiming["snapshot"]>["steps"][number]["attempts"][number] | undefined =>
    timing.snapshot().steps[0]?.attempts[0];

  expect(response.headers.get("content-type")).toBe("text/event-stream");
  expect(attempt()?.headersAtMs).toBeNumber();
  expect(attempt()?.httpStatus).toBe(200);
  expect(attempt()?.firstByteAtMs).toBeUndefined();
  expect(pull).not.toHaveBeenCalled();
  const reader = response.body?.getReader();
  const received = await reader?.read();
  expect(received?.value).toEqual(encoder.encode("data: first\n\n"));
  expect(attempt()?.firstByteAtMs).toBeNumber();
  expect(pull).toHaveBeenCalledTimes(1);

  await reader?.cancel();
  expect(cancel).toHaveBeenCalledTimes(1);
  expect(attempt()).toMatchObject({
    endedAtMs: expect.any(Number),
    endReason: "cancelled",
    bodyReadCount: 1,
    bodyBytes: encoder.encode("data: first\n\n").byteLength,
    bodyReadWaitMs: expect.any(Number),
    longestBodyReadWaitMs: expect.any(Number),
    longestBodyReadStartedAtMs: expect.any(Number),
    longestBodyReadResult: "chunk",
    lastByteAtMs: attempt()?.firstByteAtMs,
  });
});

it("keeps the slow supplier attempt receipt out of the public timing snapshot", async () => {
  const timing = new TurnTiming(performance.now());
  timing.startStep(0);
  const fetcher = fixtureFetch(async () => new Response(null, {
    headers: {
      "x-request-id": "fixture-provider-request",
      "x-unrelated": "private-fixture-header",
    },
  }));
  await waitForProviderStream(fetcher, timing)(input, {
    method: "POST",
    body: '{"stream":true}',
  });
  timing.recordOutputChars("text", 20);
  timing.recordOutputChars("reasoning", 100);
  timing.recordOutputChars("toolInput", 4_000);
  timing.recordOutputChars("toolInput", 8_000);
  timing.sdkStepEnded(0, 178_304, 178_304, {});
  timing.startStep(1); // The next SDK step can start before step 0 is consumed.
  timing.finishStep()();
  timing.recordOutputChars("toolInput", 11);

  const warn = mock<typeof logger.warn>(() => undefined);
  timing.log({ ...logger, warn }, ChatModelId.KIMI_K3_1_PRO_UNCENSORED, "nano-gpt", undefined);

  expect(warn).toHaveBeenCalledWith(
    "[AI Stream] Slow turn phase",
    expect.objectContaining({
      slowPhase: "provider-stream",
      slowTurnTiming: expect.objectContaining({
        providerAttempts: [{ index: 0, requestId: "fixture-provider-request" }],
        providerOutputChars: { text: 20, reasoning: 100, toolInput: 12_000 },
      }),
    }),
  );
  const snapshot = JSON.stringify(timing.snapshot());
  expect(snapshot).not.toContain("fixture-provider-request");
  expect(snapshot).not.toContain("providerOutputChars");
  expect(JSON.stringify(warn.mock.calls)).not.toContain("private-fixture-header");
});

it("attributes preparation after an SDK step to the pending step and isolates its provider attempts", () => {
  let now = 0;
  const clock = spyOn(performance, "now").mockImplementation(() => now);
  const timedLogger = createEndpointLogger(false, defaultLocale);
  const warn = spyOn(timedLogger, "warn").mockImplementation(() => undefined);
  try {
    const timing = new TurnTiming(now);
    timing.startStep(0);
    const firstAttempt = timing.startAttempt();
    now = 100;
    firstAttempt?.end("request-failed");
    timing.sdkStepEnded(0, 100, 100, {});
    expect(timing.startAttempt()).toBeUndefined();

    now = 200;
    const prepared = timing.stepPreparation(1, "prepareMs");
    const cortexRefresh = timing.stepPreparationPhase(1, "cortexRefresh");
    now = 30_200;
    cortexRefresh?.();
    prepared?.();
    const held = timing.stepPreparation(1, "creditHoldMs");
    now = 30_400;
    held?.();
    expect(timing.snapshot().unsentStepPreparation).toEqual({
      index: 1,
      prepareMs: 30_000,
      creditHoldMs: 200,
      preparationBreakdown: { cortexRefresh: 30_000 },
    });

    now = 30_500;
    timing.startStep(1);
    timing.startAttempt();
    const snapshot = timing.snapshot();
    expect(snapshot.unsentStepPreparation).toBeUndefined();
    expect(snapshot.steps[0]?.prepareMs).toBeUndefined();
    expect(snapshot.steps[0]?.attempts).toHaveLength(1);
    expect(snapshot.steps[1]).toMatchObject({
      prepareMs: 30_000,
      creditHoldMs: 200,
      preparationBreakdown: { cortexRefresh: 30_000 },
      betweenStepsMs: 30_400,
      betweenStepsUnattributedMs: 200,
      attempts: [{ sentAtMs: 30_500 }],
    });

    timing.log(
      timedLogger,
      ChatModelId.GLM_5_3_UNCENSORED,
      "openuncensored",
      undefined,
    );
    expect(warn).toHaveBeenCalledWith(
      "[AI Stream] Slow turn phase",
      expect.objectContaining({
        slowPhase: "step-preparation",
        slowTurnTiming: expect.objectContaining({ slowStepIndex: 1 }),
      }),
    );
  } finally {
    warn.mockRestore();
    clock.mockRestore();
  }
});

it("records a slow wrapped tool's outcome without retaining its input or result", () => {
  const warn = mock<typeof logger.warn>(() => undefined);
  const timing = new TurnTiming(performance.now());
  timing.startStep(0);
  timing.sdkStepEnded(
    0,
    35_000,
    100,
    { short: 100, slow: 34_900 },
    {
      toolCalls: [
        { toolCallId: "short", toolName: "rename-thread", input: {} },
        {
          toolCallId: "slow",
          toolName: "execute-tool",
          input: {
            input: {
              toolName: "fetch-url-content",
              input: { url: "private input" },
            },
          },
        },
      ],
      content: [
        {
          type: "tool-result",
          toolCallId: "short",
          toolName: "rename-thread",
          input: {},
          output: { success: true },
        },
        {
          type: "tool-result",
          toolCallId: "slow",
          toolName: "execute-tool",
          input: {},
          output: {
            success: false,
            message: "private result",
            errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
          },
        },
      ],
    },
  );

  const snapshot = timing.snapshot();
  expect(snapshot.steps[0]).toMatchObject({
    longestToolMs: 34_900,
    longestToolName: "execute-tool",
    longestToolTarget: "fetch-url-content",
    longestToolOutcome: "endpoint-error",
    longestToolErrorKey: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR.errorKey,
  });
  expect(JSON.stringify(snapshot)).not.toContain("private input");
  expect(JSON.stringify(snapshot)).not.toContain("private result");

  const slowMessageId = "fixture-message-id";
  timing.recordToolMessage("short", "unrelated-fixture-message-id");
  timing.recordToolMessage("slow", slowMessageId);
  const report = (): void => {
    timing.log(
      { ...logger, warn },
      ChatModelId.GLM_5_3_FLASH_UNCENSORED,
      "openuncensored",
      undefined,
    );
  };
  report();
  expect(warn).toHaveBeenLastCalledWith(
    "[AI Stream] Slow turn phase",
    expect.objectContaining({
      slowPhase: "tool-execution",
      slowTurnTiming: expect.objectContaining({
        toolMessageTag: createHash("sha256")
          .update(slowMessageId)
          .digest("base64url")
          .slice(0, 12),
      }),
    }),
  );
  expect(JSON.stringify(warn.mock.calls)).not.toContain(slowMessageId);

  timing.recordToolMessage("slow", "duplicate-fixture-message-id");
  report();
  expect(warn).toHaveBeenLastCalledWith(
    "[AI Stream] Slow turn phase",
    expect.objectContaining({
      slowTurnTiming: expect.objectContaining({ toolMessageTag: undefined }),
    }),
  );
});

it.each([200, 403])(
  "attributes the successful Fetch URL attempt without saving the page (HTTP %s)",
  (statusCode) => {
    const warn = mock<typeof logger.warn>(() => undefined);
    const timing = new TurnTiming(performance.now());
    const content = "private page text";
    timing.startStep(0);
    timing.sdkStepEnded(0, 25_700, 100, { slow: 25_600 }, {
      toolCalls: [
        {
          toolCallId: "slow",
          toolName: "execute-tool",
          input: { toolName: "fetch-url", input: { url: "private URL" } },
        },
      ],
      content: [
        {
          type: "tool-result",
          toolCallId: "slow",
          toolName: "execute-tool",
          input: {},
          output: {
            result: {
              statusCode,
              timeElapsed: 24_900,
              fetchedUrl: "private URL",
              content,
            },
          },
        },
      ],
    });

    timing.log(
      { ...logger, warn },
      ChatModelId.GLM_5_3_UNCENSORED,
      "openuncensored",
      undefined,
    );

    expect(timing.snapshot().steps[0]?.longestToolFetchUrl).toEqual(
      statusCode === 200
        ? { successfulAttemptMs: 24_900, returnedContentChars: content.length }
        : undefined,
    );
    expect(warn).toHaveBeenLastCalledWith(
      "[AI Stream] Slow turn phase",
      expect.objectContaining({
        slowPhase: "tool-execution",
        slowTurnTiming: expect.objectContaining({
          slowPhaseMs: 25_600,
          toolMessageTag: undefined,
        }),
      }),
    );
    const logged = JSON.stringify(warn.mock.calls);
    expect(logged).not.toContain(content);
    expect(logged).not.toContain("private URL");
  },
);

it.each([29_169, 36_000])("uses measured Qwen first-byte p99 at %d ms", (firstByteMs) => {
  let now = 0;
  const clock = spyOn(performance, "now").mockImplementation(() => now);
  const warn = mock<typeof logger.warn>(() => undefined);
  try {
    const timing = new TurnTiming(0);
    timing.startStep(0);
    const attempt = timing.startAttempt();
    now = firstByteMs;
    attempt?.headers(200);
    attempt?.observeRead(32, now, "chunk");
    attempt?.end("eof");
    timing.log(
      { ...logger, warn },
      ChatModelId.QWEN_3_8_27B_UNCENSORED,
      "openuncensored",
      undefined,
    );
    if (firstByteMs < 34_758) {
      expect(warn).not.toHaveBeenCalled();
    } else {
      expect(warn).toHaveBeenCalledWith(
        "[AI Stream] Slow turn phase",
        expect.objectContaining({
          model: ChatModelId.QWEN_3_8_27B_UNCENSORED,
          provider: "openuncensored",
          slowPhase: "provider-first-byte",
          slowTurnTiming: expect.objectContaining({
            slowPhaseMs: firstByteMs,
            slowPhaseThresholdMs: 34_758,
          }),
        }),
      );
    }
  } finally {
    clock.mockRestore();
  }
});

it.each(["chunk", "eof"] satisfies ("chunk" | "eof")[])(
  "reports whether a slow provider body read waited for a chunk or EOF (%s)",
  (result) => {
    const warn = mock<typeof logger.warn>(() => undefined);
    let now = 0;
    const clock = spyOn(performance, "now").mockImplementation(() => now);
    try {
      const timing = new TurnTiming(now);
      timing.startStep(0);
      const attempt = timing.startAttempt();
      now = 200;
      attempt?.headers(200);
      now = 2_000;
      attempt?.observeRead(32, 200, "chunk");
      now = 129_730;
      attempt?.observeRead(result === "chunk" ? 32 : 0, 7_000, result);
      if (result === "chunk") {
        now += 1;
        attempt?.observeRead(0, 129_730, "eof");
      }
      attempt?.end("eof");
      now = 130_000;
      timing.sdkStepEnded(0, now, now, {}, {
        toolCalls: [],
        content: [],
        providerCompletion: {
          finishReason: "length",
          outputTokens: 2_000,
          reasoningTokens: 2_000,
          hasText: false,
          firstOutputMs: 5_000,
          longestOutputGapMs: 3_000,
        },
      });
      timing.log(
        { ...logger, warn },
        ChatModelId.GLM_5_3_UNCENSORED,
        "openuncensored",
        undefined,
      );
      expect(warn).toHaveBeenCalledWith(
        "[AI Stream] Slow turn phase",
        expect.objectContaining({
          slowPhase: "provider-body-read",
          slowTurnTiming: expect.objectContaining({
            slowPhaseMs: 122_730,
            slowAttemptIndex: 0,
            timing: expect.objectContaining({
              steps: [
                expect.objectContaining({
                  attempts: [
                    expect.objectContaining({
                      firstByteAtMs: 2_000,
                      lastByteAtMs: result === "chunk" ? 129_730 : 2_000,
                      bodyReadWaitMs: result === "chunk" ? 124_531 : 124_530,
                      longestBodyReadStartedAtMs: 7_000,
                      longestBodyReadResult: result,
                    }),
                  ],
                  providerCompletion: {
                    finishReason: "length",
                    outputTokens: 2_000,
                    reasoningTokens: 2_000,
                    hasText: false,
                    firstOutputMs: 5_000,
                    longestOutputGapMs: 3_000,
                  },
                }),
              ],
            }),
          }),
        }),
      );
    } finally {
      clock.mockRestore();
    }
  },
);

it("lets Stop release a request still waiting for its first response", async () => {
  const started = Promise.withResolvers<void>();
  const fetcher = fixtureFetch((init) => {
    const pending = Promise.withResolvers<Response>();
    init?.signal?.addEventListener(
      "abort",
      () => pending.reject(init.signal?.reason),
      { once: true },
    );
    started.resolve();
    return pending.promise;
  });
  const abort = new AbortController();
  const result = streamText({
    model: createOpenUncensored(logger, waitForProviderStream(fetcher)).chat("fixture"),
    prompt: "fixture",
    abortSignal: abort.signal,
  });
  const consume = (async (): Promise<string[]> => {
    const parts: string[] = [];
    for await (const part of result.fullStream) {
      parts.push(part.type);
    }
    return parts;
  })();

  await started.promise;
  abort.abort(new DOMException("Stopped", "AbortError"));
  expect(await consume).toContain("abort");
  expect(fetcher).toHaveBeenCalledTimes(1);
});

it("preserves the transport settings of catalog and non-streaming requests", async () => {
  const fetcher = fixtureFetch(async () => new Response());
  const guarded = waitForProviderStream(fetcher);
  await guarded(input);
  const nonStreaming = { method: "POST", body: '{"stream":false}' };
  await guarded(input, nonStreaming);

  expect(fetcher.mock.calls).toEqual([
    [input, undefined],
    [input, nonStreaming],
  ]);
});

it("leaves a split tool call pending across a quiet period and executes it once at finish", async () => {
  const wire = new TransformStream<Uint8Array, Uint8Array>();
  const writer = wire.writable.getWriter();
  const fetcher = fixtureFetch(async () => new Response(wire.readable, { headers: sseHeaders }));
  const execute = mock(async ({ body }: { body: string }) => body.length);
  const result = streamText({
    model: createOpenUncensored(logger, waitForProviderStream(fetcher)).chat("fixture"),
    prompt: "fixture",
    tools: { write: tool({ inputSchema: z.object({ body: z.string() }), execute }) },
  });
  const consume = result.consumeStream();
  try {
    await writer.write(encoder.encode(": provider heartbeat\n\n"));
    await writer.write(toolArgs('{"body":"'));
    expect(execute).not.toHaveBeenCalled();

    const longBody = "x".repeat(90_000);
    await writer.write(toolArgs(`${longBody}"}`));
    await writer.write(encoder.encode(
      'data: {"choices":[{"index":0,"delta":{},"finish_reason":"tool_calls"}],"usage":{"prompt_tokens":12,"completion_tokens":9}}\n\ndata: [DONE]\n\n',
    ));
  } finally {
    await writer.close();
    await consume;
  }

  expect(fetcher).toHaveBeenCalledTimes(1);
  expect(await result.finishReason).toBe("tool-calls");
  expect(execute).toHaveBeenCalledTimes(1);
  expect((await result.toolResults)[0]?.output).toBe(90_000);
});

it.each(["close", "reset", "upstream error"])(
  "ends a partial response on %s and leaves the unfinished tool unexecuted",
  async (ending) => {
    const wire = new TransformStream<Uint8Array, Uint8Array>();
    const writer = wire.writable.getWriter();
    const fetcher = fixtureFetch(async () => new Response(wire.readable, { headers: sseHeaders }));
    const execute = mock(async () => "unexpected write");
    const result = streamText({
      model: createOpenUncensored(logger, waitForProviderStream(fetcher)).chat("fixture"),
      prompt: "fixture",
      maxRetries: 0,
      tools: { write: tool({ inputSchema: z.object({ body: z.string() }), execute }) },
    });
    let text = "";
    let sawError = false;
    const consume = (async (): Promise<void> => {
      try {
        for await (const part of result.fullStream) {
          if (part.type === "text-delta") {
            text += part.text;
          } else if (part.type === "error") {
            sawError = true;
          }
        }
      } catch {
        sawError = true;
      }
    })();
    await writer.write(encoder.encode(
      'data: {"choices":[{"index":0,"delta":{"content":"partial answer"}}]}\n\n',
    ));
    // Even valid JSON must wait for the real completion boundary.
    await writer.write(toolArgs('{"body":"complete JSON"}'));
    if (ending === "reset") {
      await writer.abort(new TypeError("Socket reset"));
    } else {
      if (ending === "upstream error") {
        await writer.write(encoder.encode(
          'data: {"error":{"message":"upstream closed the connection"}}\n\ndata: [DONE]\n\n',
        ));
      }
      await writer.close();
    }
    await consume;
    expect(text).toBe("partial answer");
    expect(sawError).toBe(true);
    expect(execute).not.toHaveBeenCalled();
    expect(fetcher).toHaveBeenCalledTimes(1);
  },
);

it.each(["structured", "sdk", "stopped", "upstream failure"])(
  "requires a successful follow-up with the exact validation tool result (%s)",
  async (scenario) => {
    const message = "Tool needs a body.";
    const validationError = {
      success: false,
      message,
      errorType: ErrorResponseTypes.VALIDATION_ERROR,
    };
    const first = new TextDecoder().decode(toolArgs(scenario === "sdk" ? "{}" : '{"body":"fixture"}')) +
      'data: {"choices":[{"index":0,"delta":{},"finish_reason":"tool_calls"}]}\n\ndata: [DONE]\n\n';
    const followup =
      'data: {"choices":[{"index":0,"delta":{"content":"I will supply a body."},"finish_reason":"stop"}]}\n\ndata: [DONE]\n\n';
    let attempts = 0;
    const fetcher = fixtureFetch(async () => {
      if (attempts++ === 0) {
        return new Response(first, { headers: sseHeaders });
      }
      return scenario === "upstream failure"
        ? new Response("Unavailable", { status: 503 })
        : new Response(followup, { headers: sseHeaders });
    });
    const timing = new TurnTiming(performance.now());
    const report = mock<(delivered: boolean) => void>(() => undefined);
    const wrongCall = mock<(delivered: boolean) => void>(() => undefined);
    const wrongResult = mock<(delivered: boolean) => void>(() => undefined);
    const execute = mock(async () => validationError);
    const model = ChatModelId.GLM_5_3_FLASH_UNCENSORED;
    const result = streamText({
      model: createOpenUncensored(logger, waitForProviderStream(fetcher, timing)).chat(model),
      prompt: "fixture",
      tools: { write: tool({ inputSchema: z.object({ body: z.string() }), execute }) },
      maxRetries: 0,
      stopWhen: stepCountIs(scenario === "stopped" ? 1 : 2),
      onStepStart: ({ stepNumber }) => timing.startStep(stepNumber),
      onStepEnd: (step) => {
        timing.sdkStepEnded(step.stepNumber, 10, 10, {}, {
          toolCalls: step.toolCalls,
          content: step.content,
          providerCompletion: { finishReason: step.finishReason, hasText: Boolean(step.text) },
        });
      },
      onError: () => undefined,
    });
    await result.consumeStream();
    const [firstStep] = await result.steps;
    const call = firstStep?.toolCalls[0];
    expect(call?.toolCallId).toBe("call-fixture");
    const kind = scenario === "sdk" ? "sdk" : "result";
    const correction = scenario === "sdk" ? getErrorMessage(call?.error) : message;
    timing.reportToolValidation(toolValidationReceipt("call-fixture", kind, correction), report);
    timing.reportToolValidation(toolValidationReceipt("another-call", kind, correction), wrongCall);
    timing.reportToolValidation(toolValidationReceipt("call-fixture", kind, "Different error"), wrongResult);
    expect(report).not.toHaveBeenCalled();
    timing.log({ ...logger, info: mock(() => undefined) }, model, "openuncensored", undefined);
    expect(attempts).toBe(scenario === "stopped" ? 1 : 2);
    expect(execute).toHaveBeenCalledTimes(scenario === "sdk" ? 0 : 1);
    expect(report).toHaveBeenCalledTimes(1);
    expect(report).toHaveBeenCalledWith(scenario === "structured" || scenario === "sdk");
    expect(wrongCall).toHaveBeenCalledWith(false);
    expect(wrongResult).toHaveBeenCalledWith(false);
  },
);
