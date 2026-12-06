/**
 * Tool-call delta buffer: the AI SDK finalizes a streamed tool call on the
 * first parsable prefix of its arguments. Prod 2026-11-26/27: Kimi K3 on
 * OpenRouter (Wafer) recorded 120+ calls as `{"toolName": "<tool>"}` with the
 * nested input missing. The buffer holds tool deltas until the finish chunk,
 * repairs split arguments, drops nameless calls and re-sends NanoGPT's
 * malformed-tool-call attempts once.
 */

import { OpenAICompatibleChatLanguageModel } from "@ai-sdk/openai-compatible";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { jsonSchema, type JSONValue, streamText, tool } from "ai";
import { describe, expect, it, mock } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import {
  AbortReason,
  StreamAbortError,
  type StreamTimeoutDetail,
} from "../../repository/core/constants";
import {
  GARBLED_REPLACE_HEADER,
  garbledRetryMarkerSchema,
} from "../openrouter/garbled-guard";
import {
  preserveMalformedOpenRouterToolInput,
  repairToolArguments,
  takeToolCallWireEvidence,
  withBufferedToolCalls,
} from "./tool-call-delta-buffer";

const logger = createEndpointLogger(false, defaultLocale);
const encoder = new TextEncoder();

function sse(events: readonly string[]): Response {
  return new Response(
    new ReadableStream<Uint8Array>({
      start(controller): void {
        for (const event of events) {
          controller.enqueue(encoder.encode(event));
        }
        controller.close();
      },
    }),
    { status: 200, headers: { "content-type": "text/event-stream" } },
  );
}

function data(payload: Record<string, JSONValue>): string {
  return `data: ${JSON.stringify(payload)}\n\n`;
}

function toolDelta(
  index: number,
  args: string,
  head?: { id: string; name: string },
): string {
  return data({
    id: "gen-1",
    provider: "Wafer",
    model: "moonshotai/kimi-k3",
    choices: [
      {
        index: 0,
        delta: {
          tool_calls: [
            head
              ? {
                  index,
                  id: head.id,
                  type: "function",
                  function: { name: head.name, arguments: args },
                }
              : { index, function: { arguments: args } },
          ],
        },
        finish_reason: null,
      },
    ],
  });
}

function text(content: string): string {
  return data({
    id: "gen-1",
    provider: "Wafer",
    choices: [{ index: 0, delta: { content }, finish_reason: null }],
  });
}

function finish(reason: string): string {
  return `${data({
    id: "gen-1",
    provider: "Wafer",
    choices: [{ index: 0, delta: {}, finish_reason: reason }],
    usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
  })}data: [DONE]\n\n`;
}

const executeTool = tool({
  description: "Run a tool",
  inputSchema: jsonSchema<{ toolName: string; input?: { title: string } }>({
    type: "object",
    properties: {
      toolName: { type: "string" },
      input: { type: "object" },
    },
    required: ["toolName"],
  }),
});

describe("OpenUncensored structured stream interruption", () => {
  const interrupted = data({
    error: { message: "Model stopped responding" },
  });

  it("uses the existing replacement protocol when a partial answer can be replaced", async () => {
    const resend = mock(async () => sse([text("Recovered."), finish("stop")]));
    const result = await withBufferedToolCalls(
      sse([text("Partial."), interrupted]),
      {
        provider: "OpenUncensored",
        logger,
        retry: { resend, replaceVisible: true },
      },
    ).text();
    expect(resend).toHaveBeenCalledTimes(1);
    expect(result).toContain('"rule":"upstream-body-read"');
    expect(result).toContain("Recovered.");
    expect(result).not.toContain("Model stopped responding");
  });

  it("leaves a second interruption visible and does not issue another retry", async () => {
    const resend = mock(async () => sse([interrupted]));
    const result = await withBufferedToolCalls(sse([interrupted]), {
      provider: "OpenUncensored",
      logger,
      retry: { resend, replaceVisible: true },
    }).text();
    expect(resend).toHaveBeenCalledTimes(1);
    expect(result).toBe(interrupted);
  });

  it("protects a terminal tool call or text without replacement permission", async () => {
    const resend = mock(async () => sse([text("Unexpected retry.")]));
    const retry = { resend, replaceVisible: false };
    const options = { provider: "OpenUncensored", logger, retry };
    const terminal = finish("tool_calls").replace("data: [DONE]\n\n", "");
    const finishedResult = await withBufferedToolCalls(
      sse([terminal, interrupted]),
      { ...options, retry: { ...retry, replaceVisible: true } },
    ).text();
    const partialResult = await withBufferedToolCalls(
      sse([text("Keep this."), interrupted]),
      options,
    ).text();
    expect(finishedResult).toContain(terminal);
    expect(finishedResult).toContain(interrupted);
    expect(partialResult).toContain("Keep this.");
    expect(partialResult).toContain(interrupted);
    expect(resend).not.toHaveBeenCalled();
  });
});

function openRouterReplayModel(
  upstream: Response,
): ReturnType<typeof preserveMalformedOpenRouterToolInput> {
  const provider = createOpenRouter({
    apiKey: "test",
    fetch: Object.assign(
      async (): Promise<Response> =>
        withBufferedToolCalls(upstream, { provider: "OpenRouter", logger }),
      { preconnect: fetch.preconnect },
    ),
  });
  return preserveMalformedOpenRouterToolInput(
    provider.chat("moonshotai/kimi-k3"),
  );
}

async function openRouterToolInputs(upstream: Response): Promise<{
  inputs: string[];
  errors: number;
}> {
  const result = streamText({
    model: openRouterReplayModel(upstream),
    prompt: "Rename the thread.",
    tools: { "execute-tool": executeTool },
  });
  const inputs: string[] = [];
  let errors = 0;
  for await (const part of result.fullStream) {
    if (part.type === "tool-call") {
      inputs.push(JSON.stringify(part.input));
    } else if (part.type === "error" || part.type === "tool-error") {
      errors++;
    }
  }
  return { inputs, errors };
}

describe("repairToolArguments", () => {
  it("leaves valid JSON alone", () => {
    expect(repairToolArguments('{"a":1}')).toEqual({
      text: '{"a":1}',
      repair: "none",
    });
  });

  it("rejoins an object closed before its remaining members", () => {
    const { text: repaired, repair } = repairToolArguments(
      '{"toolName": "rename-thread"}, "input": {"title": "Trip"}}',
    );
    expect(repair).toBe("premature-close");
    expect(JSON.parse(repaired)).toEqual({
      toolName: "rename-thread",
      input: { title: "Trip" },
    });
  });

  it("keeps the fuller object of a repeated call", () => {
    const { text: repaired, repair } = repairToolArguments(
      '{"toolName": "rename-thread"}{"toolName": "rename-thread", "input": {"title": "Trip"}}',
    );
    expect(repair).toBe("repeated-object");
    expect(JSON.parse(repaired)).toEqual({
      toolName: "rename-thread",
      input: { title: "Trip" },
    });
  });

  it("reports other broken JSON unchanged", () => {
    expect(repairToolArguments('{"a": "unterminated').repair).toBe(
      "unparsable",
    );
  });
});

describe("withBufferedToolCalls through the OpenRouter SDK", () => {
  it("reports the stream boundary and JSON failure in wire evidence", async () => {
    const { inputs, errors } = await openRouterToolInputs(
      sse([
        toolDelta(0, '{"toolName": "private', {
          id: "call-truncated-json",
          name: "execute-tool",
        }),
        finish("length"),
      ]),
    );
    expect(errors).toBe(1);
    expect(inputs).not.toContain(JSON.stringify({ toolName: "private" }));
    expect(takeToolCallWireEvidence("call-truncated-json")).toEqual({
      provider: "OpenRouter",
      host: "Wafer",
      deltaCount: 1,
      firstParsableChars: null,
      finalChars: 21,
      repair: "unparsable",
      streamBoundary: "length",
      jsonFailure: "unterminated-string",
    });
  });

  it("never executes a tool with an empty-object fallback for malformed JSON", async () => {
    const execute = mock(async (): Promise<string> => "executed");
    const malformedArguments = '{"optional": "unterminated';
    const result = streamText({
      model: openRouterReplayModel(
        sse([
          toolDelta(0, malformedArguments, {
            id: "call-malformed-optional",
            name: "optional-tool",
          }),
          toolDelta(1, "{}", {
            id: "call-valid-empty",
            name: "optional-tool",
          }),
          finish("tool_calls"),
        ]),
      ),
      prompt: "Call a tool.",
      tools: {
        "optional-tool": tool({
          inputSchema: jsonSchema<{ optional?: string }>({
            type: "object",
            properties: { optional: { type: "string" } },
          }),
          execute,
        }),
      },
    });

    const rejected: string[] = [];
    for await (const part of result.fullStream) {
      if (part.type === "tool-error") {
        rejected.push(part.toolCallId);
        expect(part.input).toBe(malformedArguments);
      }
    }
    expect(rejected).toEqual(["call-malformed-optional"]);
    expect(execute).toHaveBeenCalledTimes(1);
  });

  it("delivers the complete arguments when a prefix was already valid JSON", async () => {
    const { inputs, errors } = await openRouterToolInputs(
      sse([
        text("Done."),
        toolDelta(0, '{"toolName": "rename-thread"}', {
          id: "call-split-1",
          name: "execute-tool",
        }),
        toolDelta(0, ', "input": {"title": "Trip plan"}}'),
        finish("tool_calls"),
      ]),
    );
    expect(errors).toBe(0);
    expect(inputs).toEqual([
      JSON.stringify({
        toolName: "rename-thread",
        input: { title: "Trip plan" },
      }),
    ]);
    expect(takeToolCallWireEvidence("call-split-1")).toMatchObject({
      provider: "OpenRouter",
      host: "Wafer",
      deltaCount: 2,
      repair: "premature-close",
    });
  });

  it("streams a normal call unchanged and keeps parallel calls apart", async () => {
    const { inputs, errors } = await openRouterToolInputs(
      sse([
        toolDelta(0, '{"toolName": "rena', { id: "a", name: "execute-tool" }),
        toolDelta(0, 'me-thread", "input": {"title": "A"}}'),
        toolDelta(1, '{"toolName": "web-search"}', {
          id: "b",
          name: "execute-tool",
        }),
        finish("tool_calls"),
      ]),
    );
    expect(errors).toBe(0);
    expect(inputs).toEqual([
      JSON.stringify({ toolName: "rename-thread", input: { title: "A" } }),
      JSON.stringify({ toolName: "web-search" }),
    ]);
    expect(takeToolCallWireEvidence("a")?.repair).toBe("none");
  });

  it("drops a call without a function name instead of failing the turn", async () => {
    const { inputs, errors } = await openRouterToolInputs(
      sse([
        text("Here you go."),
        data({
          id: "gen-1",
          choices: [
            {
              index: 0,
              delta: {
                tool_calls: [
                  {
                    index: 0,
                    id: "nameless",
                    type: "function",
                    function: { arguments: '{"title": "x"}' },
                  },
                ],
              },
            },
          ],
        }),
        finish("tool_calls"),
      ]),
    );
    expect(errors).toBe(0);
    expect(inputs).toEqual([]);
  });
});

function nanoModel(responses: Array<() => Response>): {
  model: OpenAICompatibleChatLanguageModel;
  calls: { count: number };
} {
  const calls = { count: 0 };
  const next = (): Response => {
    const make = responses[calls.count];
    calls.count += 1;
    return make ? make() : sse([finish("stop")]);
  };
  const fetchImpl = async (
    ...[, init]: [input: RequestInfo | URL, init?: RequestInit]
  ): Promise<Response> => {
    const headers = new Headers(init?.headers);
    const replaceVisible = headers.get(GARBLED_REPLACE_HEADER) === "1";
    return withBufferedToolCalls(next(), {
      provider: "NanoGPT",
      logger,
      retry: { replaceVisible, resend: async () => next() },
    });
  };
  return {
    calls,
    model: new OpenAICompatibleChatLanguageModel("z-ai/glm-5.3-uncensored", {
      provider: "nano-gpt",
      headers: (): Record<string, string> => ({}),
      url: ({ path }) => `https://nano.test${path}`,
      fetch: Object.assign(fetchImpl, { preconnect: fetch.preconnect }),
    }),
  };
}

describe("malformed tool call retry (NanoGPT shape)", () => {
  const malformed = data({
    error: {
      message:
        "Partial response received, but the final tool call was malformed and was not executed.",
    },
  });

  it("re-sends once and the replace marker drops the failed attempt's text", async () => {
    const { model, calls } = nanoModel([
      (): Response =>
        sse([
          text("Writing the file now."),
          toolDelta(0, '{"toolName": "cortex-write", "input": {"pa', {
            id: "w1",
            name: "execute-tool",
          }),
          malformed,
        ]),
      (): Response =>
        sse([
          text("Writing it."),
          toolDelta(
            0,
            '{"toolName": "rename-thread", "input": {"title": "Notes"}}',
            {
              id: "w2",
              name: "execute-tool",
            },
          ),
          finish("tool_calls"),
        ]),
    ]);
    const result = streamText({
      model,
      prompt: "Save a note.",
      tools: { "execute-tool": executeTool },
      includeRawChunks: true,
      headers: { [GARBLED_REPLACE_HEADER]: "1" },
    });
    let markers = 0;
    let errors = 0;
    let textAfterMarker = "";
    const inputs: string[] = [];
    for await (const part of result.fullStream) {
      if (part.type === "raw") {
        if (garbledRetryMarkerSchema.safeParse(part.rawValue).success) {
          markers++;
        }
      } else if (part.type === "text-delta" && markers > 0) {
        textAfterMarker += part.text;
      } else if (part.type === "tool-call") {
        inputs.push(JSON.stringify(part.input));
      } else if (part.type === "error") {
        errors++;
      }
    }
    expect(calls.count).toBe(2);
    expect(errors).toBe(0);
    expect(markers).toBe(1);
    expect(textAfterMarker).toBe("Writing it.");
    expect(inputs).toEqual([
      JSON.stringify({ toolName: "rename-thread", input: { title: "Notes" } }),
    ]);
  });

  it("retries only once, then passes the error through", async () => {
    const { model, calls } = nanoModel([
      (): Response => sse([malformed]),
      (): Response => sse([malformed]),
    ]);
    const result = streamText({ model, prompt: "Save a note." });
    let errors = 0;
    for await (const part of result.fullStream) {
      if (part.type === "error") {
        errors++;
      }
    }
    expect(calls.count).toBe(2);
    expect(errors).toBe(1);
  });

  it("does not retry visible text without the replace opt-in", async () => {
    const { model, calls } = nanoModel([
      (): Response => sse([text("Partial."), malformed]),
    ]);
    const result = streamText({ model, prompt: "Save a note." });
    let errors = 0;
    for await (const part of result.fullStream) {
      if (part.type === "error") {
        errors++;
      }
    }
    expect(calls.count).toBe(1);
    expect(errors).toBe(1);
  });

  it("re-sends once when the upstream closes the socket mid-body", async () => {
    let sent = false;
    const broken = (): Response =>
      new Response(
        new ReadableStream<Uint8Array>({
          pull(controller): void {
            if (sent) {
              controller.error(new TypeError("terminated"));
              return;
            }
            sent = true;
            controller.enqueue(encoder.encode(text("Half an ans")));
          },
        }),
        { status: 200, headers: { "content-type": "text/event-stream" } },
      );
    const { model, calls } = nanoModel([
      broken,
      (): Response => sse([text("Full answer."), finish("stop")]),
    ]);
    const result = streamText({
      model,
      prompt: "Hi",
      includeRawChunks: true,
      headers: { [GARBLED_REPLACE_HEADER]: "1" },
    });
    let markers = 0;
    let errors = 0;
    let textAfterMarker = "";
    for await (const part of result.fullStream) {
      if (part.type === "raw") {
        if (garbledRetryMarkerSchema.safeParse(part.rawValue).success) {
          markers++;
        }
      } else if (part.type === "text-delta" && markers > 0) {
        textAfterMarker += part.text;
      } else if (part.type === "error") {
        errors++;
      }
    }
    expect(calls.count).toBe(2);
    expect(errors).toBe(0);
    expect(markers).toBe(1);
    expect(textAfterMarker).toBe("Full answer.");
  });

  it("releases the upstream body after [DONE] without reading the socket again", async () => {
    const warn = mock<typeof logger.warn>(() => undefined);
    const pull = mock((controller: ReadableStreamDefaultController<Uint8Array>) => {
      controller.error(new DOMException("Connection closed", "AbortError"));
    });
    const cancel = mock(() => undefined);
    const body = new ReadableStream<Uint8Array>(
      {
        start(controller): void {
          controller.enqueue(
            encoder.encode(
              toolDelta(0, '{"toolName":"rename-thread"}', {
                id: "call_1",
                name: "execute-tool",
              }) + finish("tool_calls"),
            ),
          );
        },
        pull,
        cancel,
      },
      { highWaterMark: 0 },
    );
    const result = await withBufferedToolCalls(
      new Response(body, {
        headers: { "content-type": "text/event-stream" },
      }),
      {
        provider: "OpenUncensored",
        logger: { ...logger, warn },
      },
    ).text();
    expect(result).toContain("rename-thread");
    expect(result).toContain('"total_tokens":15');
    expect(result.endsWith("data: [DONE]\n\n")).toBe(true);
    expect(pull).not.toHaveBeenCalled();
    expect(cancel).toHaveBeenCalledTimes(1);
    expect(body.locked).toBe(false);
    expect(warn).not.toHaveBeenCalled();
  });

  it("cancels a pending SSE read even when the provider cancel hook has not settled", async () => {
    const reading = Promise.withResolvers<void>();
    const pendingCancel = Promise.withResolvers<void>();
    let activeUpstream: ReadableStreamDefaultController<Uint8Array> | undefined;
    const cancel = mock((): Promise<void> => pendingCancel.promise);
    const upstream = new ReadableStream<Uint8Array>(
      {
        start(controller): void {
          activeUpstream = controller;
        },
        pull: (): void => reading.resolve(),
        cancel,
      },
      { highWaterMark: 0 },
    );
    const buffered = withBufferedToolCalls(
      new Response(upstream, {
        headers: { "content-type": "text/event-stream" },
      }),
      { provider: "OpenUncensored", logger, requiresTerminalEvent: true },
    );
    const reader = buffered.body?.getReader();
    expect(reader).toBeDefined();
    const read = reader?.read();
    await reading.promise;
    const cancelled = reader?.cancel();
    try {
      expect(
        await Promise.race([
          cancelled?.then(() => "cancelled"),
          Bun.sleep(200).then(() => "pending"),
        ]),
      ).toBe("cancelled");
      expect(await read).toEqual({ done: true, value: undefined });
      expect(cancel).toHaveBeenCalledTimes(1);
      expect(upstream.locked).toBe(false);
    } finally {
      if (cancel.mock.calls.length === 0) {
        activeUpstream?.close();
      }
      pendingCancel.resolve();
      await cancelled;
      reader?.releaseLock();
    }
  });

  it("reports native socket evidence and wire output before a nonterminal failure", async () => {
    const warn = mock<typeof logger.warn>(() => undefined);
    const cause = Object.assign(new Error("fixture socket detail"), {
      code: "UND_ERR_SOCKET",
    });
    const failure = new TypeError("terminated", { cause });
    const reasoning = data({
      choices: [{ index: 0, delta: { reasoning_content: "Think" } }],
    });
    const usage = data({ choices: [], usage: { prompt_tokens: 10 } });
    const resend = mock(async () => sse([text("Unexpected retry.")]));
    const body = new ReadableStream<Uint8Array>(
      {
        start(controller): void {
          controller.enqueue(
            encoder.encode(reasoning + text("Answer") + usage),
          );
        },
        pull(controller): void {
          controller.error(failure);
        },
      },
      { highWaterMark: 0 },
    );
    const buffered = withBufferedToolCalls(
      new Response(body, {
        headers: {
          "content-type": "text/event-stream",
          "x-request-id": "req_partial",
          "cf-ray": "0123456789abcdef-FRA",
        },
      }),
      {
        provider: "OpenUncensored",
        logger: { ...logger, warn },
        retry: { resend, replaceVisible: true, bodyReadBeforeFirstByteOnly: true },
      },
    );

    await expect(buffered.text()).rejects.toBe(failure);
    expect(resend).not.toHaveBeenCalled();
    expect(warn).toHaveBeenCalledWith(
      "[OpenUncensored] Upstream response body read failed",
      expect.objectContaining({
        providerRequestId: "req_partial",
        retryBlockedBy: "response-bytes-received",
        streamFailureEvidence: expect.objectContaining({
          providerEdgeId: "0123456789abcdef-FRA",
          nativeErrorCode: null,
          nativeCauseCode: "UND_ERR_SOCKET",
          nativeCauseName: "Error",
          finishBoundary: null,
          answerChars: 6,
          reasoningChars: 5,
          usageEvents: 1,
        }),
      }),
    );
    expect(JSON.stringify(warn.mock.calls)).not.toContain(
      "fixture socket detail",
    );
  });

  it.each([
    {
      abortReason: AbortReason.USER_CANCELLED,
      source: "cancel-request",
      message: "User cancelled upstream response body read",
    },
    {
      abortReason: AbortReason.CLIENT_DISCONNECTED,
      source: "request-signal",
      message: "Client disconnected during upstream response body read",
    },
    {
      abortReason: AbortReason.PROVIDER_STALL_TIMEOUT,
      source: undefined,
      message: "Upstream response body read failed",
    },
  ] satisfies {
    abortReason: AbortReason;
    source: ConstructorParameters<typeof StreamAbortError>[2];
    message: string;
  }[])(
    "attributes an aborted body read to $abortReason",
    async ({ abortReason, source, message }) => {
      const abort = new AbortController();
      const failure = new DOMException(
        "The operation was aborted",
        "AbortError",
      );
      const warn = mock<typeof logger.warn>(() => undefined);
      const info = mock<typeof logger.info>(() => undefined);
      const resend = mock(async () => sse([text("Unexpected retry.")]));
      const upstream = new Response(
        new ReadableStream<Uint8Array>({
          start(controller): void {
            controller.enqueue(encoder.encode(text("Partial answer.")));
            abort.signal.addEventListener(
              "abort",
              () => controller.error(failure),
              {
                once: true,
              },
            );
          },
        }),
        {
          headers: {
            "content-type": "text/event-stream",
            "x-request-id": "req_partial",
          },
        },
      );
      const buffered = withBufferedToolCalls(upstream, {
        provider: "OpenUncensored",
        logger: { ...logger, info, warn },
        retry: { resend, replaceVisible: true, signal: abort.signal },
      });
      const reader = buffered.body?.getReader();
      expect(await reader?.read()).toEqual({
        value: encoder.encode(text("Partial answer.")),
        done: false,
      });
      const timeout: StreamTimeoutDetail | undefined = source
        ? undefined
        : {
            kind: "stall",
            timeoutMs: 60_000,
            elapsedMs: 60_010,
            retryAttempted: false,
            provider: "OpenUncensored",
          };
      abort.abort(
        new StreamAbortError(
          abortReason,
          timeout,
          source,
        ),
      );
      await expect(reader?.read()).rejects.toBe(failure);
      expect(resend).not.toHaveBeenCalled();
      expect(source ? info : warn).toHaveBeenCalledWith(
        "[OpenUncensored] " + message,
        expect.objectContaining({
          providerRequestId: "req_partial",
          visibleForwarded: true,
          retrying: false,
          streamFailureEvidence: expect.objectContaining({
            enabled: true,
            upstreamAborted: true,
            abortReason,
            mayReplaceVisible: true,
            timeout: timeout ?? null,
            cancelSource: source ?? null,
            parsedEvents: 1,
            finishBoundary: null,
            answerChars: 15,
            reasoningChars: 0,
            usageEvents: 0,
            lastEventAgeMs: expect.any(Number),
          }),
        }),
      );
    },
  );

  it("reports the original and replacement hosts when the retry also fails", async () => {
    const first = new Response(
      new ReadableStream<Uint8Array>({
        start(controller): void {
          controller.error(new TypeError("terminated"));
        },
      }),
      { headers: { "content-type": "text/event-stream" } },
    );
    const warn = mock<typeof logger.warn>(() => undefined);
    const replacement = sse([
      data({ error: { message: "provider overloaded" } }),
    ]);
    replacement.headers.set("x-ou-provider", "replacement-host");
    const resend = mock(async () => replacement);
    const buffered = withBufferedToolCalls(first, {
      provider: "OpenUncensored",
      logger: { ...logger, warn },
      responseHost: "original-host",
      readResponseHost: (response) =>
        response.headers.get("x-ou-provider") ?? undefined,
      retry: { resend, replaceVisible: true },
    });

    await buffered.text();
    expect(resend).toHaveBeenCalledTimes(1);
    expect(warn).toHaveBeenCalledWith(
      "[OpenUncensored] Upstream reported busy mid-stream",
      expect.objectContaining({
        responseHost: "replacement-host",
        firstFailure: expect.objectContaining({
          kind: "body-read",
          host: "original-host",
        }),
        retryBlockedBy: "attempt-already-retried",
      }),
    );
  });

  it("re-sends a busy error part after a short pause", async () => {
    const { model, calls } = nanoModel([
      (): Response =>
        sse([
          data({
            error: {
              message:
                "The requested service is temporarily unavailable. Please try again later.",
            },
          }),
        ]),
      (): Response => sse([text("Recovered."), finish("stop")]),
    ]);
    const result = streamText({ model, prompt: "Hi" });
    let answer = "";
    let errors = 0;
    for await (const part of result.fullStream) {
      if (part.type === "text-delta") {
        answer += part.text;
      } else if (part.type === "error") {
        errors++;
      }
    }
    expect(calls.count).toBe(2);
    expect(errors).toBe(0);
    expect(answer).toBe("Recovered.");
  });
});

describe("malformed tool call retry (OpenRouter host shape)", () => {
  it("re-sends a mismatched-argument-tags failure and names the failed host", async () => {
    const hosts: Array<string | null> = [];
    const response = withBufferedToolCalls(
      sse([
        toolDelta(0, '{"toolName": "tool-help", "input": {"tool', {
          id: "h1",
          name: "execute-tool",
        }),
        data({
          provider: "Inferact",
          error: {
            message:
              "Upstream error from Inferact vLLM: Treat this response as failed. The model generated a tool call with mismatched argument tags. Retry the request.",
          },
        }),
      ]),
      {
        provider: "OpenRouter",
        logger,
        retry: {
          replaceVisible: true,
          resend: async (failedHost) => {
            hosts.push(failedHost);
            return sse([text("Retried."), finish("stop")]);
          },
        },
      },
    );
    const body = await response.text();
    expect(hosts).toEqual(["Inferact"]);
    expect(body).toContain("Retried.");
    expect(body).not.toContain("mismatched argument tags");
  });
});

describe("host context overflow retry (OpenRouter)", () => {
  const overflow = data({
    provider: "Amazon Bedrock",
    error: {
      message:
        "Mantle streaming error for requestId 29a7c8cb: Your input exceeds the context window of this model. Please adjust your input and try again.",
    },
  });

  it("re-sends once past the host that rejected the prompt", async () => {
    const hosts: Array<string | null> = [];
    const response = withBufferedToolCalls(sse([overflow]), {
      provider: "OpenRouter",
      logger,
      retry: {
        replaceVisible: true,
        routesPastHost: true,
        resend: async (failedHost) => {
          hosts.push(failedHost);
          return sse([text("Seen."), finish("stop")]);
        },
      },
    });
    const body = await response.text();
    expect(hosts).toEqual(["Amazon Bedrock"]);
    expect(body).toContain("Seen.");
    expect(body).not.toContain("exceeds the context window");
  });

  it("passes the overflow through when the resend cannot route past the host", async () => {
    const hosts: Array<string | null> = [];
    const response = withBufferedToolCalls(sse([overflow]), {
      provider: "NanoGPT",
      logger,
      retry: {
        replaceVisible: true,
        resend: async (failedHost) => {
          hosts.push(failedHost);
          return sse([text("Seen."), finish("stop")]);
        },
      },
    });
    const body = await response.text();
    expect(hosts).toEqual([]);
    expect(body).toContain("exceeds the context window");
  });
});
