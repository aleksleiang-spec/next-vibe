import { generateText, streamText } from "ai";
import { describe, expect, it, mock } from "bun:test";
import { OPENUNCENSORED_SETTLEMENT_MULTIPLIER } from "./openuncensored-pricing";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import { ApiProvider, upstreamCostToCredits } from "../../models/models";
import { ChatModelId, chatModelOptionsPool } from "../models";
import {
  AbortReason,
  StreamAbortError,
  type StreamTimeoutDetail,
} from "../repository/core/constants";
import { readStepUpstreamCost } from "../repository/loop/token-accumulator";
import { GARBLED_REPLACE_HEADER } from "./openrouter/garbled-guard";
import {
  createOpenUncensored,
  takeOpenUncensoredCharge,
} from "./openuncensored";
import { OpenUncensoredAttempts } from "./openuncensored-attempts";

const logger = createEndpointLogger(false, defaultLocale);
const BILLING_ROUTE = chatModelOptionsPool.find(
  (option) =>
    option.id === ChatModelId.GLM_5_3_UNCENSORED &&
    option.apiProvider === ApiProvider.OPENUNCENSORED,
);

function fakeFetch(
  respond: (url: string) => Response,
): typeof globalThis.fetch {
  return Object.assign(
    (input: RequestInfo | URL) => Promise.resolve(respond(String(input))),
    { preconnect: fetch.preconnect },
  );
}

function sse(id: string, lines: string[]): Response {
  return new Response(`${lines.join("\n\n")}\n\n`, {
    headers: {
      "content-type": "text/event-stream",
      "x-ou-provider": "openuncensored",
      "x-request-id": id,
    },
  });
}

function catalog(): Response {
  return Response.json({
    id: "glm-5.3-uncensored",
    providers: [
      {
        name: "uncensuredai",
        status: "online",
        pricing: {
          input_per_mtok: 0.39,
          output_per_mtok: 1.32,
          cache_read_per_mtok: 0.15,
        },
      },
    ],
  });
}

describe("OpenUncensored attempt settlement", () => {
  it.each([undefined, "different-weights"])(
    "prices a JSON completion only when the serving response agrees with the pinned route (upstream: %s)",
    async (upstreamModel) => {
      const warn = mock<typeof logger.warn>(() => undefined);
      const fetchImpl = Object.assign(
        async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
          if (String(input).includes("/models/")) {
            return catalog();
          }
          expect(typeof init?.body === "string" && JSON.parse(init.body)).toMatchObject({
            model: "glm-5.3-uncensored",
            routing: { only: ["uncensuredai"], allow_fallbacks: false },
          });
          const headers = new Headers({
            "x-ou-model": "glm-5.3-uncensored",
            "x-ou-provider": "openuncensored",
            "x-request-id": "req_non_stream",
          });
          if (upstreamModel) {
            headers.set("x-ou-upstream-model", upstreamModel);
          }
          return Response.json({
            id: "chatcmpl_non_stream",
            choices: [{ index: 0, message: { role: "assistant", content: "Hi" }, finish_reason: "stop" }],
            usage: { prompt_tokens: 51, completion_tokens: 4000, total_tokens: 4051 },
            ou: { provider: "openuncensored", usage_estimated: false },
          }, { headers });
        },
        { preconnect: fetch.preconnect },
      );
      const model = createOpenUncensored(
        { ...logger, warn }, fetchImpl, undefined, BILLING_ROUTE,
      ).chat("glm-5.3-uncensored");
      const result = await generateText({ model, prompt, maxRetries: 0 });
      expect(result.text).toBe("Hi");
      expect(result.usage).toMatchObject({ inputTokens: 51, outputTokens: 4000 });
      const charge = await takeOpenUncensoredCharge(model, "v1");
      const warning = "[OpenUncensored] Chat attempt billed from estimated usage or tariff";
      expect(charge?.upstreamCost.providerRequests).toMatchObject([{
        billingBasis: upstreamModel ? "estimate" : "host-tariff",
        host: upstreamModel ? "openuncensored" : "uncensuredai",
        tokens: { input: 51, output: 4000, estimatedInput: false, estimatedOutput: false },
        settlementMultiplier: OPENUNCENSORED_SETTLEMENT_MULTIPLIER,
      }]);
      if (upstreamModel) {
        expect(warn).toHaveBeenCalledWith(warning, expect.anything());
      } else {
        const cost = ((51 * 0.39 + 4000 * 1.32) * OPENUNCENSORED_SETTLEMENT_MULTIPLIER) / 1_000_000;
        expect(readStepUpstreamCost(result.providerMetadata)).toMatchObject({
          provider: "uncensuredai",
          costUsd: expect.closeTo(cost, 12),
        });
        expect(charge?.upstreamCost.fallbackCostUsd).toBe(0);
        expect(charge?.upstreamCost.upstreamCostUsd).toBeCloseTo(cost, 12);
        expect(warn).not.toHaveBeenCalledWith(warning, expect.anything());
      }
    },
  );

  it("retries once after a socket failure with zero body bytes and charges only the replacement", async () => {
    let attempts = 0;
    const model = createOpenUncensored(
      logger,
      fakeFetch((url) => {
        if (url.includes("/models/")) {
          return catalog();
        }
        if (++attempts === 1) {
          return new Response(
            new ReadableStream<Uint8Array>({
              start(controller): void {
                controller.error(new TypeError("terminated"));
              },
            }),
            { headers: { "content-type": "text/event-stream" } },
          );
        }
        return sse("req_retry", [
          'data: {"choices":[{"index":0,"delta":{"content":"hi"},"finish_reason":"stop"}]}',
          'data: {"choices":[],"usage":{"prompt_tokens":12,"completion_tokens":2},"ou":{"cost_usd":0.012}}',
          "data: [DONE]",
        ]);
      }),
      undefined,
      BILLING_ROUTE,
    ).chat("glm-5.3-uncensored");

    expect(await streamText({ model, prompt, maxRetries: 0 }).text).toBe("hi");
    const charge = await takeOpenUncensoredCharge(model, "v1");
    expect(attempts).toBe(2);
    expect(charge?.upstreamCost.providerRequests).toMatchObject([
      { status: 200, endedBy: "body-error", billingBasis: "no-charge-evidence", usd: 0 },
      { status: 200, billingBasis: "reported-cost", usd: 0.012 },
    ]);
  });

  it("prices complete long-context usage at the provider named in the final event", async () => {
    if (!BILLING_ROUTE) {
      expect.unreachable("missing OpenUncensored GLM 5.3 route");
    }
    let catalogRequests = 0;
    const model = createOpenUncensored(
      logger,
      fakeFetch((url) => {
        if (url.endsWith("/chat/completions")) {
          return sse("req_long_context", [
            'data: {"choices":[{"index":0,"delta":{"content":"hi"},"finish_reason":"stop"}]}',
            'data: {"choices":[],"usage":{"prompt_tokens":573355,"completion_tokens":195,"total_tokens":573550,"prompt_tokens_details":{"cached_tokens":572800}},"ou":{"provider":"uncensuredai","usage_estimated":false}}',
            "data: [DONE]",
          ]);
        }
        catalogRequests++;
        if (catalogRequests === 1) {
          return new Response(null, { status: 503 });
        }
        return Response.json({
          id: BILLING_ROUTE.providerModel,
          providers: [
            {
              name: "uncensuredai",
              status: "online",
              pricing: {
                input_per_mtok: 0.39,
                output_per_mtok: 1.32,
                cache_read_per_mtok: 0.15,
              },
            },
            {
              name: "refuseless",
              status: "online",
              pricing: { input_per_mtok: 1, output_per_mtok: 2 },
            },
          ],
        });
      }),
      undefined,
      BILLING_ROUTE,
    ).chat(BILLING_ROUTE.providerModel);
    const result = streamText({ model, prompt: "Hi" });
    expect(await result.text).toBe("hi");
    const cost = ((555 * 0.39 + 572800 * 0.15 + 195 * 1.32) * OPENUNCENSORED_SETTLEMENT_MULTIPLIER) / 1_000_000;
    expect(readStepUpstreamCost(await result.providerMetadata)).toMatchObject({
      costUsd: expect.closeTo(cost, 12),
      provider: "uncensuredai",
    });
    expect((await takeOpenUncensoredCharge(model, "v1"))?.upstreamCost).toMatchObject({
      upstreamCostUsd: expect.closeTo(cost, 12),
      fallbackCostUsd: 0,
      providerRequests: [{
        host: "uncensuredai",
        billingBasis: "host-tariff",
        tokens: { input: 573355, output: 195, cacheRead: 572800 },
      }],
    });
    expect(catalogRequests).toBe(2);
  });

  it("counts split UTF-8 output and preserves valid receipt fields beside malformed choices", async () => {
    const body =
      'data: {"choices":[null,{"delta":{"content":"café"},"finish_reason":"length"}],"usage":null}\r\n\r\n' +
      'data: {"usage":{\r\ndata: "prompt_tokens":12},\r\n' +
      'data: "ou":{"request_id":"fragmented"}}\r\n\r\n' +
      'data: {"usage":{"completion_tokens":3,"total_tokens":1e999},"choices":[0]}\n\n' +
      'data: {"usage":false,"error":{"status":"402","message":"insufficient API credits for private fixture"}}\n\n' +
      "data: {invalid JSON}\n\n" +
      "data: [DONE]\n\n";
    const bytes = new TextEncoder().encode(body);
    const split = bytes.indexOf(0xc3) + 1;
    const attempts = new OpenUncensoredAttempts();
    const fetchImpl = attempts.wrap(
      fakeFetch(
        () =>
          new Response(
            new ReadableStream<Uint8Array>({
              start(controller): void {
                controller.enqueue(bytes.subarray(0, split));
                controller.enqueue(bytes.subarray(split));
                controller.close();
              },
            }),
            { headers: { "content-type": "text/event-stream" } },
          ),
      ),
    );
    const response = await fetchImpl("https://example.test/stream", {
      method: "POST",
    });
    expect(await response.text()).toBe(body);
    const streamAttemptEvidence = attempts.streamAttemptEvidence();
    expect(streamAttemptEvidence).toMatchObject({
      count: 1,
      samples: [
        {
          wireFinishReason: "length",
          sawNullUsage: true,
          sawNonObjectUsage: true,
          wireError: {
            shape: "record",
            status: 402,
            category: "errors.providerCreditsUnavailable",
          },
        },
      ],
    });
    expect(JSON.stringify(streamAttemptEvidence)).not.toContain(
      "private fixture",
    );
    const receipts = attempts.take();
    expect(receipts).toMatchObject([
      {
        requestId: "fragmented",
        outputBytes: 5,
        usage: { prompt_tokens: 12, completion_tokens: 3 },
        usagePayloadCount: 2,
        invalidDataEventCount: 1,
        endedBy: "body",
        bodyKind: "sse",
        sawSseDone: true,
        startedAt: expect.any(Number),
        endedAt: expect.any(Number),
      },
    ]);
    expect(receipts[0]?.usage).toEqual({
      prompt_tokens: 12,
      completion_tokens: 3,
    });
  });

  it("distinguishes a stream that ends without a DONE marker from a non-stream response", async () => {
    const body = '{"choices":[{"delta":{"content":"hi"}}]}';
    const responses = [
      sse("req_eof", [`data: ${body}`]),
      Response.json({ choices: [{ message: { content: "hi" } }] }),
      new Response(null, { status: 204 }),
    ];
    let responseIndex = 0;
    const attempts = new OpenUncensoredAttempts();
    const fetchImpl = attempts.wrap(
      fakeFetch(() => responses[responseIndex++] ?? new Response(null)),
    );
    for (let index = 0; index < responses.length; index++) {
      if (index === 1) {
        attempts.beginCall();
      }
      const response = await fetchImpl("https://example.test/stream", {
        method: "POST",
      });
      await response.text();
    }

    expect(attempts.streamAttemptEvidence()).toMatchObject({
      count: 2,
      samples: [
        { number: 1, requestId: null, status: 200, sawSseDone: false },
        { number: 2, requestId: null, status: 204, sawSseDone: false },
      ],
    });
    const receipts = attempts.take();
    expect(receipts).toMatchObject([
      { bodyKind: "sse", sawSseDone: false, endedBy: "body", usage: {} },
      { bodyKind: "non-sse", endedBy: "body" },
      { bodyKind: "empty", endedBy: "body" },
    ]);
    expect(receipts[1]?.sawSseDone).toBeUndefined();
    expect(receipts[2]?.sawSseDone).toBeUndefined();
  });

  const prompt = "Saved fixture for request accounting";
  const finished = [
    'data: {"choices":[{"index":0,"delta":{"content":"hi"},"finish_reason":"stop"}]}',
    'data: {"choices":[],"usage":{"prompt_tokens":12,"prompt_tokens_details":{"cached_tokens":4},"completion_tokens_details":{"reasoning_tokens":2}}}',
    'data: {"choices":[],"usage":{"completion_tokens":3,"prompt_tokens_details":{"cache_write_tokens":1,"cached_tokens":null},"completion_tokens_details":{"reasoning_tokens":null}}}',
    "data: [DONE]",
  ];

  it("uses split wire counts when the SDK's last usage frame is incomplete", async () => {
    const warn = mock<typeof logger.warn>();
    const model = createOpenUncensored(
      { ...logger, warn },
      fakeFetch((url) =>
        url.includes("/models/") ? catalog() : sse("req_split", finished),
      ),
      undefined,
      BILLING_ROUTE,
    ).chat("glm-5.3-uncensored");

    const result = streamText({ model, prompt });
    expect(await result.text).toBe("hi");
    expect(await result.usage).toMatchObject({
      inputTokens: 12,
      outputTokens: 3,
      inputTokenDetails: { cacheReadTokens: 4, cacheWriteTokens: 1 },
      outputTokenDetails: { reasoningTokens: 2 },
    });
    expect(readStepUpstreamCost(await result.providerMetadata).reportedUsage)
      .toMatchObject({ usageComplete: true, estimatedInput: false });
    expect(warn).not.toHaveBeenCalled();
    expect((await takeOpenUncensoredCharge(model, "chat-turn"))?.requestCount)
      .toBe(1);
  });

  it("adds a replaced busy attempt and merged usage from its successful retry", async () => {
    let attempts = 0;
    const model = createOpenUncensored(
      logger,
      fakeFetch((url) => {
        if (url.includes("/models/")) {
          return catalog();
        }
        attempts++;
        return attempts === 1
          ? sse("req_busy", [
              'data: {"choices":[{"index":0,"delta":{"reasoning":"thinking"}}]}',
              'data: {"error":{"message":"stream stalled (ReadTimeout)"}}',
            ])
          : sse("req_retry", finished);
      }),
      undefined,
      BILLING_ROUTE,
    ).chat("glm-5.3-uncensored");

    const result = streamText({
      model,
      prompt,
      headers: { [GARBLED_REPLACE_HEADER]: "1" },
    });
    expect(await result.text).toBe("hi");
    const charge = await takeOpenUncensoredCharge(model, "chat-turn");
    const measured = ((8 * 0.39 + 4 * 0.15 + 3 * 1.32) * OPENUNCENSORED_SETTLEMENT_MULTIPLIER) / 1_000_000;
    expect(charge?.requestCount).toBe(2);
    expect(charge?.providerJob.providerJobIds).toEqual([
      "req_busy",
      "req_retry",
    ]);
    expect(charge?.upstreamCost.billingBasis).toBe("mixed");
    expect(charge?.upstreamCost.upstreamCostUsd).toBeCloseTo(measured, 12);
    expect(charge?.upstreamCost.fallbackCostUsd).toBeGreaterThan(0);
    expect(charge?.tokenUsage.cachedInputTokens).toBe(4);
    expect(charge?.upstreamCost.providerRequests?.[1]).toMatchObject({
      tokens: {
        input: 12,
        output: 3,
        reasoning: 2,
        cacheRead: 4,
        cacheWrite: 1,
        estimatedInput: false,
        estimatedOutput: false,
      },
      tariff: {
        input: 0.39,
        output: 1.32,
        cacheRead: 0.15,
        cacheWrite: 0.39,
      },
      settlementMultiplier: OPENUNCENSORED_SETTLEMENT_MULTIPLIER,
    });
    expect(charge?.credits).toBe(
      upstreamCostToCredits(
        measured + (charge?.upstreamCost.fallbackCostUsd ?? 0),
      ),
    );
    expect((await takeOpenUncensoredCharge(model, "chat-turn"))?.credits).toBe(
      0,
    );
  });

  it("estimates the prompt when an accepted request is cancelled before output", async () => {
    const abort = new AbortController();
    const info = mock<typeof logger.info>(() => undefined);
    const warn = mock<typeof logger.warn>(() => undefined);
    const model = createOpenUncensored(
      { ...logger, info, warn },
      fakeFetch((url) =>
        url.includes("/models/")
          ? catalog()
          : new Response(
              new ReadableStream<Uint8Array>({
                start(controller): void {
                  const failure = new DOMException("Aborted", "AbortError");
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
                  "x-request-id": "req_cancelled",
                },
              },
            ),
      ),
      undefined,
      BILLING_ROUTE,
    ).chat("glm-5.3-uncensored");
    const result = await model.doStream({
      prompt: [{ role: "user", content: [{ type: "text", text: prompt }] }],
      abortSignal: abort.signal,
    });
    abort.abort(new StreamAbortError(AbortReason.USER_CANCELLED));
    await result.stream.cancel().catch(() => undefined);

    const charge = await takeOpenUncensoredCharge(model, "chat-turn");
    expect(charge?.providerJob.providerJobId).toBe("req_cancelled");
    expect(charge?.upstreamCost.billingBasis).toBe("token_price");
    expect(charge?.upstreamCost.fallbackCostUsd).toBeGreaterThan(0);
    expect(charge?.upstreamCost.providerRequests?.[0]).toMatchObject({
      abortReason: AbortReason.USER_CANCELLED,
      billingBasis: "estimate",
      tokens: { estimatedInput: true, estimatedOutput: true },
    });
    expect(info).toHaveBeenCalledWith(
      "[OpenUncensored] User-cancelled chat attempt billed from estimated usage",
      expect.objectContaining({
        streamFailureEvidence: expect.objectContaining({
          providerRequestId: "req_cancelled",
          responseHeadersReceived: true,
          upstreamCostReported: false,
          wireUsagePayloadCount: 0,
          outputBytes: 0,
        }),
      }),
    );
    expect(warn).not.toHaveBeenCalledWith(
      "[OpenUncensored] Chat attempt billed from estimated usage or tariff",
      expect.anything(),
    );
  });

  it("uses the reasoning count as a floor when the observed completion total is too small", async () => {
    const model = createOpenUncensored(
      logger,
      fakeFetch((url) =>
        url.includes("/models/")
          ? catalog()
          : sse("req_reasoning", [
              'data: {"choices":[{"index":0,"delta":{"content":"hi"},"finish_reason":"stop"}]}',
              'data: {"choices":[],"usage":{"prompt_tokens":200000,"completion_tokens":2,"total_tokens":200002,"completion_tokens_details":{"reasoning_tokens":8000}}}',
              "data: [DONE]",
            ]),
      ),
      undefined,
      BILLING_ROUTE,
    ).chat("glm-5.3-uncensored");

    expect(await streamText({ model, prompt }).text).toBe("hi");
    const charge = await takeOpenUncensoredCharge(model, "chat-turn");
    expect(charge?.upstreamCost.fallbackCostUsd).toBeCloseTo(
      ((200_000 * 0.39 + 8_000 * 1.32) * OPENUNCENSORED_SETTLEMENT_MULTIPLIER) / 1_000_000,
      12,
    );
    expect(charge?.upstreamCost.providerRequests?.[0]).toMatchObject({
      billingBasis: "estimate",
      tokens: {
        input: 200_000,
        output: 8_000,
        reasoning: 8_000,
        estimatedOutput: true,
      },
    });
  });

  it("uses the invoice for a failed non-stream request and skips a rejected retry", async () => {
    let attempts = 0;
    const model = createOpenUncensored(
      logger,
      fakeFetch((url) => {
        if (url.includes("/models/")) {
          return catalog();
        }
        attempts++;
        return attempts === 1
          ? Response.json(
              {
                error: { message: "provider failed" },
                ou: { request_id: "req_failed", cost_usd: 0.012 },
              },
              { status: 500 },
            )
          : Response.json(
              { error: { message: "invalid request" } },
              {
                status: 400,
                headers: { "x-request-id": "req_rejected" },
              },
            );
      }),
      undefined,
      BILLING_ROUTE,
    ).chat("glm-5.3-uncensored");

    await expect(
      generateText({ model, prompt, maxRetries: 1 }),
    ).rejects.toBeDefined();
    const charge = await takeOpenUncensoredCharge(model, "v1");
    expect(charge?.requestCount).toBe(2);
    expect(charge?.providerJob.providerJobIds).toEqual([
      "req_failed",
      "req_rejected",
    ]);
    expect(charge?.upstreamCost.upstreamCostUsd).toBe(0.012);
    expect(charge?.upstreamCost.fallbackCostUsd).toBe(0);
    expect(charge?.credits).toBe(upstreamCostToCredits(0.012));
  });

  it.each([false, true])("reports a transport failure before headers (timed abort %s)", async (timed) => {
    const warn = mock<typeof logger.warn>(() => undefined);
    const abort = new AbortController();
    const timeout: StreamTimeoutDetail = {
      kind: "first-token",
      timeoutMs: 20_000,
      elapsedMs: 20_003,
      retryAttempted: true,
      provider: "OpenUncensored",
    };
    const failure = timed
      ? new StreamAbortError(AbortReason.PROVIDER_FIRST_TOKEN_TIMEOUT, timeout)
      : new TypeError("fetch failed", {
          cause: Object.assign(new Error("private upstream address"), {
            code: "ECONNRESET",
          }),
        });
    const model = createOpenUncensored(
      { ...logger, warn },
      Object.assign(
        (input: RequestInfo | URL) => {
          if (String(input).includes("/models/")) {
            return Promise.resolve(catalog());
          }
          if (timed) {
            abort.abort(failure);
          }
          return Promise.reject(failure);
        },
        { preconnect: fetch.preconnect },
      ),
      undefined,
      BILLING_ROUTE,
    ).chat("glm-5.3-uncensored");

    await expect(
      generateText({ model, prompt, maxRetries: 0, abortSignal: abort.signal }),
    ).rejects.toBeDefined();
    const charge = await takeOpenUncensoredCharge(model, "v1");
    expect(charge?.requestCount).toBe(1);
    expect(charge?.credits).toBe(0);
    expect(charge?.upstreamCost.providerRequests).toMatchObject([
      {
        endedBy: "transport-error",
        readErrorName: failure.name,
        billingBasis: "no-charge-evidence",
      },
    ]);
    expect(warn).toHaveBeenCalledWith(
      "[OpenUncensored] Chat attempt has no charge evidence",
      expect.objectContaining({
        status: null,
        readErrorName: failure.name,
        transportFailure: {
          signalAborted: timed,
          nativeErrorCode: null,
          nativeCauseCode: timed ? null : "ECONNRESET",
        },
        ...(timed
          ? {
              abortReason: AbortReason.PROVIDER_FIRST_TOKEN_TIMEOUT,
              streamFailureEvidence: expect.objectContaining({
                timeout,
                responseHeadersReceived: false,
              }),
            }
          : {}),
      }),
    );
    expect(JSON.stringify(warn.mock.calls)).not.toContain(
      "private upstream address",
    );
  });

  it("uses the invoice as sent even on the route with a settlement multiplier", async () => {
    const model = createOpenUncensored(
      logger,
      fakeFetch((url) =>
        url.includes("/models/")
          ? catalog()
          : sse("req_invoiced", [
              ...finished.slice(0, -1),
              'data: {"choices":[],"ou":{"cost_usd":0.042}}',
              "data: [DONE]",
            ]),
      ),
      undefined,
      BILLING_ROUTE,
    ).chat("glm-5.3-uncensored");

    expect(await streamText({ model, prompt }).text).toBe("hi");
    const charge = await takeOpenUncensoredCharge(model, "chat-turn");
    expect(charge?.upstreamCost.upstreamCostUsd).toBe(0.042);
    expect(charge?.upstreamCost.providerRequests?.[0]).toMatchObject({
      billingBasis: "reported-cost",
      settlementMultiplier: 1,
    });
  });

  it("keeps a failed attempt separate from a later cancellation on the same signal", async () => {
    const abort = new AbortController();
    const attempts = new OpenUncensoredAttempts();
    const fetchImpl = attempts.wrap(
      fakeFetch(
        () =>
          new Response(
            new ReadableStream<Uint8Array>({
              start(controller): void {
                controller.error(new TypeError("terminated"));
              },
            }),
            { headers: { "content-type": "text/event-stream" } },
          ),
      ),
    );
    const response = await fetchImpl("https://example.test/stream", {
      method: "POST",
      signal: abort.signal,
    });
    await expect(response.text()).rejects.toBeDefined();
    abort.abort(new StreamAbortError(AbortReason.USER_CANCELLED));
    const [receipt] = attempts.take();
    expect(receipt?.endedBy).toBe("body-error");
    expect(receipt?.sawSseDone).toBe(false);
    expect(receipt?.abortReason).toBeUndefined();
  });
});
