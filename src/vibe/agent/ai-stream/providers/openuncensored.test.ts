/**
 * OpenUncensored chat provider: the request goes to api.openuncensored.com
 * with the "cheapest" routing strategy. Non-streaming uses the provider's
 * reported cost. Streaming uses the final usage and serving host's tariff.
 */

import { generateText, streamText, tool } from "ai";
import { OPENUNCENSORED_SETTLEMENT_MULTIPLIER } from "./openuncensored-pricing";
import { describe, expect, it, mock, spyOn } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";
import { z } from "zod";

import { OPENUNCENSORED_BASE_URL } from "../../models/model-prices/providers/openuncensored";
import {
  ApiProvider,
  listedCostToCredits,
  upstreamCostToCredits,
} from "../../models/models";
import { ChatModelId, chatModelOptionsPool } from "../models";
import {
  readStepUpstreamCost,
  TokenAccumulator,
} from "../repository/loop/token-accumulator";
import { isJsonRecord } from "./openrouter/routing";
import {
  createOpenUncensored,
  OU_KEYCHECK_THROTTLE_ATTEMPTS,
  takeOpenUncensoredCharge,
} from "./openuncensored";
import { clearRouteStalls, isRouteStalled } from "./route-stall-breaker";
import { takeToolCallWireEvidence } from "./shared/tool-call-delta-buffer";
import { readOpenUncensoredCostUsd } from "./shared/upstream-cost";

const logger = createEndpointLogger(false, defaultLocale);

interface SeenRequest {
  url: string;
  headers: Headers;
  body: BodyInit | null | undefined;
}

function fakeFetch(
  seen: SeenRequest[],
  respond: (request: SeenRequest) => Response | Promise<Response>,
): typeof globalThis.fetch {
  const handler = (
    input: RequestInfo | URL,
    init?: RequestInit,
  ): Promise<Response> => {
    const request = {
      url: String(input),
      headers: new Headers(init?.headers),
      body: init?.body,
    };
    seen.push(request);
    return Promise.resolve(respond(request));
  };
  return Object.assign(handler, { preconnect: fetch.preconnect });
}

const USAGE = { prompt_tokens: 12, completion_tokens: 3, total_tokens: 15 };
const BILLING_ROUTE = chatModelOptionsPool.find(
  (option) =>
    option.id === ChatModelId.GLM_5_3_UNCENSORED &&
    option.apiProvider === ApiProvider.OPENUNCENSORED,
);

it.each([
  ["req_cutoff_fixture", "req_cutoff_fixture"],
  ["invalid request id", null],
])("attaches a bounded request ID before a cancelled stream can finish", async (header, expected) => {
  const abort = new AbortController();
  const encoder = new TextEncoder();
  const provider = createOpenUncensored(
    logger,
    fakeFetch([], () => new Response(new ReadableStream<Uint8Array>({
      start(controller): void {
        controller.enqueue(encoder.encode('data: {"choices":[{"index":0,"delta":{"content":"partial"}}]}\n\n'));
        abort.signal.addEventListener("abort", () => controller.close(), { once: true });
      },
    }), {
      headers: { "content-type": "text/event-stream", "x-request-id": header ?? "" },
    })),
  );
  const result = streamText({ model: provider.chat("glm-fixture"), prompt: "fixture", abortSignal: abort.signal });
  let opened = false;
  let finishedStep = false;
  for await (const part of result.fullStream) {
    if (part.type === "text-start") {
      opened = true;
      expect(part.providerMetadata?.[ApiProvider.OPENUNCENSORED]?.["requestId"]).toBe(expected);
      abort.abort();
    } else if (part.type === "finish-step") {
      finishedStep = true;
    }
  }
  expect(opened).toBe(true);
  expect(finishedStep).toBe(false);
});

describe("readOpenUncensoredCostUsd", () => {
  it("reads ou.cost_usd, ignores missing or zero costs", () => {
    expect(readOpenUncensoredCostUsd({ ou: { cost_usd: 0.000021 } })).toBe(
      0.000021,
    );
    expect(readOpenUncensoredCostUsd({ ou: { cost_usd: 0 } })).toBeNull();
    expect(readOpenUncensoredCostUsd({ ou: { model: "x" } })).toBeNull();
    expect(readOpenUncensoredCostUsd({ usage: USAGE })).toBeNull();
    expect(readOpenUncensoredCostUsd("nope")).toBeNull();
  });
});

describe("OpenUncensored chat model", () => {
  it("holds the route for new turns when the key-check throttle exhausts every retry", async () => {
    clearRouteStalls();
    const seen: SeenRequest[] = [];
    const throttleLogger = createEndpointLogger(false, defaultLocale);
    spyOn(throttleLogger, "error").mockImplementation(() => {
      // The per-attempt 429 stays logged; keep the fixture quiet.
    });
    const throttled = (): Response =>
      Response.json(
        {
          error: {
            message:
              "Too many requests with unrecognised API keys right now. Retry shortly.",
            type: "rate_limit_error",
            param: null,
            code: "rate_limit_exceeded",
          },
        },
        { status: 429, headers: { "retry-after-ms": "1" } },
      );
    const route = {
      apiProvider: ApiProvider.OPENUNCENSORED,
      providerModel: "keycheck-fixture",
    };
    try {
      const provider = createOpenUncensored(
        throttleLogger,
        fakeFetch(seen, throttled),
      );
      await expect(
        generateText({
          model: provider.chat("keycheck-fixture"),
          prompt: "fixture",
        }),
      ).rejects.toThrow();
      expect(seen).toHaveLength(OU_KEYCHECK_THROTTLE_ATTEMPTS);
      expect(isRouteStalled(route)).toBe(true);
    } finally {
      clearRouteStalls();
    }
  });

  it("holds the route for new turns when the front proxy answers every retry with an empty 503", async () => {
    clearRouteStalls();
    const seen: SeenRequest[] = [];
    const proxyLogger = createEndpointLogger(false, defaultLocale);
    spyOn(proxyLogger, "error").mockImplementation(() => {
      // The per-attempt 503 stays logged; keep the fixture quiet.
    });
    const route = {
      apiProvider: ApiProvider.OPENUNCENSORED,
      providerModel: "front-proxy-fixture",
    };
    try {
      const provider = createOpenUncensored(
        proxyLogger,
        fakeFetch(
          seen,
          () =>
            new Response(null, {
              status: 503,
              statusText: "Service Unavailable",
              headers: { via: "1.1 fixture", "retry-after-ms": "1" },
            }),
        ),
      );
      await expect(
        generateText({
          model: provider.chat("front-proxy-fixture"),
          prompt: "fixture",
        }),
      ).rejects.toThrow();
      expect(seen).toHaveLength(OU_KEYCHECK_THROTTLE_ATTEMPTS);
      expect(isRouteStalled(route)).toBe(true);
    } finally {
      clearRouteStalls();
    }
  });

  it("does not hold the route for a 503 that carries an upstream error body", async () => {
    clearRouteStalls();
    const seen: SeenRequest[] = [];
    const proxyLogger = createEndpointLogger(false, defaultLocale);
    spyOn(proxyLogger, "error").mockImplementation(() => {
      // Fixture 503 log.
    });
    try {
      const provider = createOpenUncensored(
        proxyLogger,
        fakeFetch(seen, () =>
          Response.json(
            { error: { message: "Model host overloaded", code: "overloaded" } },
            { status: 503, headers: { "retry-after-ms": "1" } },
          ),
        ),
      );
      await expect(
        generateText({
          model: provider.chat("host-busy-fixture"),
          prompt: "fixture",
        }),
      ).rejects.toThrow();
      expect(seen).toHaveLength(OU_KEYCHECK_THROTTLE_ATTEMPTS);
      expect(
        isRouteStalled({
          apiProvider: ApiProvider.OPENUNCENSORED,
          providerModel: "host-busy-fixture",
        }),
      ).toBe(false);
    } finally {
      clearRouteStalls();
    }
  });

  it("does not hold the route when a key-check throttle recovers on retry", async () => {
    clearRouteStalls();
    const seen: SeenRequest[] = [];
    const throttleLogger = createEndpointLogger(false, defaultLocale);
    spyOn(throttleLogger, "error").mockImplementation(() => {
      // Fixture 429 log.
    });
    try {
      const provider = createOpenUncensored(
        throttleLogger,
        fakeFetch(seen, () =>
          seen.length === 1
            ? Response.json(
                {
                  error: {
                    message:
                      "Too many requests with unrecognised API keys right now.",
                    code: "rate_limit_exceeded",
                  },
                },
                { status: 429, headers: { "retry-after-ms": "1" } },
              )
            : Response.json({
                id: "fixture",
                object: "chat.completion",
                created: 0,
                model: "keycheck-recovered",
                choices: [
                  {
                    index: 0,
                    message: { role: "assistant", content: "ok" },
                    finish_reason: "stop",
                  },
                ],
                usage: USAGE,
              }),
        ),
      );
      await generateText({
        model: provider.chat("keycheck-recovered"),
        prompt: "fixture",
      });
      expect(seen).toHaveLength(2);
      expect(
        isRouteStalled({
          apiProvider: ApiProvider.OPENUNCENSORED,
          providerModel: "keycheck-recovered",
        }),
      ).toBe(false);
    } finally {
      clearRouteStalls();
    }
  });

  it("records the rejected request in wire bytes and preserves HTTP 413", async () => {
    const seen: SeenRequest[] = [];
    const failureLogger = createEndpointLogger(false, defaultLocale);
    const loggedError = spyOn(failureLogger, "error").mockImplementation(() => {
      // Capture the provider log without persisting a fixture error.
    });
    const provider = createOpenUncensored(
      failureLogger,
      fakeFetch(seen, () =>
        Response.json(
          { error: { message: "Upstream rejected the request body" } },
          {
            status: 413,
            headers: { "x-request-id": "fixture-provider-413" },
          },
        ),
      ),
    );

    await expect(
      generateText({
        model: provider.chat("fixture"),
        prompt: "Écrivez une réponse.",
        maxRetries: 0,
      }),
    ).rejects.toMatchObject({ statusCode: 413 });

    const body = String(seen[0]?.body);
    expect(Buffer.byteLength(body)).toBeGreaterThan(body.length);
    expect(loggedError).toHaveBeenCalledWith(
      "[OpenUncensored] API Error",
      expect.objectContaining({
        status: 413,
        providerStepEvidence: expect.objectContaining({
          providerRequestId: "fixture-provider-413",
          receiptSource: "header",
          requestBytes: Buffer.byteLength(body),
          requestedModel: "fixture",
          attemptKind: "sdk-request",
          responseBodyKind: "json-error",
        }),
      }),
    );
  });

  it("records the failed stream retry and its body-only receipt", async () => {
    const seen: SeenRequest[] = [];
    const failureLogger = createEndpointLogger(false, defaultLocale);
    const loggedError = spyOn(failureLogger, "error").mockImplementation(() => {
      // Capture the provider log without persisting a fixture error.
    });
    spyOn(failureLogger, "warn").mockImplementation(() => undefined);
    const provider = createOpenUncensored(
      failureLogger,
      fakeFetch(seen, () =>
        seen.length === 1
          ? new Response(
              'data: {"error":{"message":"Model stopped responding"}}\n\n',
              { headers: { "content-type": "text/event-stream" } },
            )
          : Response.json(
              {
                error: {
                  type: "gateway_error",
                  code: "upstream_unavailable",
                  message: "Upstream unavailable",
                },
                ou: { request_id: "fixture-ou-retry" },
              },
              {
                status: 502,
                headers: { "x-request-id": "invalid receipt header" },
              },
            ),
      ),
    );

    const result = streamText({
      model: provider.chat("fixture"),
      prompt: "fixture",
      maxRetries: 0,
    });
    let errors = 0;
    for await (const part of result.fullStream) {
      if (part.type === "error") {
        errors++;
      }
    }

    expect(seen).toHaveLength(2);
    expect(errors).toBe(1);
    expect(loggedError).toHaveBeenCalledWith(
      "[OpenUncensored] API Error",
      expect.objectContaining({
        status: 502,
        providerStepEvidence: expect.objectContaining({
          providerRequestId: "fixture-ou-retry",
          receiptSource: "body",
          requestedModel: "fixture",
          attemptKind: "mid-stream-retry",
          upstreamErrorType: "gateway_error",
          upstreamErrorCode: "upstream_unavailable",
        }),
      }),
    );
  });

  it("keeps wrapper input sent after an early closing brace and records wire evidence", async () => {
    const id = "ou_fixture_split_wrapper";
    const first = '{"toolName":"cortex-write"}';
    const last = ',"input":{"key":"fixture"}}';
    const chunks = [
      {
        choices: [
          {
            index: 0,
            delta: {
              tool_calls: [
                {
                  index: 0,
                  id,
                  type: "function",
                  function: { name: "execute-tool", arguments: first },
                },
              ],
            },
          },
        ],
      },
      {
        choices: [
          {
            index: 0,
            delta: {
              tool_calls: [{ index: 0, function: { arguments: last } }],
            },
          },
        ],
      },
      {
        choices: [{ index: 0, delta: {}, finish_reason: "tool_calls" }],
      },
      { choices: [], usage: USAGE, ou: { cost_usd: 0.000021 } },
    ];
    const body = chunks
      .map((chunk) => `data: ${JSON.stringify(chunk)}\n\n`)
      .join("");
    const provider = createOpenUncensored(
      logger,
      fakeFetch([], ({ url }) =>
        url.endsWith("/chat/completions")
          ? new Response(`${body}data: [DONE]\n\n`, {
              headers: {
                "content-type": "text/event-stream",
                "x-ou-provider": "fixture-host",
              },
            })
          : Response.json({ id: "glm-fixture", providers: [] }),
      ),
    );
    const result = streamText({
      model: provider.chat("glm-fixture"),
      prompt: "fixture",
      tools: {
        "execute-tool": tool({
          inputSchema: z.strictObject({
            toolName: z.literal("cortex-write"),
            input: z.strictObject({ key: z.string() }),
          }),
        }),
      },
    });
    expect(await result.toolCalls).toMatchObject([
      {
        toolCallId: id,
        input: { toolName: "cortex-write", input: { key: "fixture" } },
      },
    ]);
    expect(takeToolCallWireEvidence(id)).toEqual({
      provider: "OpenUncensored",
      host: "fixture-host",
      deltaCount: 2,
      firstParsableChars: first.length,
      finalChars: first.length + last.length,
      repair: "premature-close",
    });
    expect(readStepUpstreamCost(await result.providerMetadata).costUsd).toBe(
      0.000021,
    );
  });

  it.each([
    [
      "http",
      (): Response => new Response("private upstream diagnostic", { status: 503 }),
      503,
    ],
    ["invalid-json", (): Response => new Response("private upstream diagnostic"), 200],
    [
      "schema",
      (): Response => Response.json({ invalid: "private upstream diagnostic" }),
      200,
    ],
  ] as const)("keeps the catalog %s failure and status without including the body", async (stage, catalog, httpStatus) => {
    const provider = createOpenUncensored(logger, fakeFetch([], ({ url }) =>
      url.endsWith("/chat/completions")
        ? new Response('data: {"choices":[{"index":0,"delta":{"content":"Hi"},"finish_reason":"stop"}]}\n\ndata: {"choices":[],"usage":{"prompt_tokens":12,"completion_tokens":3,"total_tokens":15}}\n\ndata: [DONE]\n\n', {
            headers: { "content-type": "text/event-stream", "x-ou-provider": "openuncensored" },
          })
        : catalog(),
    ));
    const result = streamText({ model: provider.chat("glm-5.3-uncensored"), prompt: "Hi" });
    expect(await result.text).toBe("Hi");
    const evidence = readStepUpstreamCost(await result.providerMetadata);
    expect(evidence).toMatchObject({
      costUsd: null,
      reportedUsage: {
        catalogFailure: { stage, httpStatus },
        hostPriceStatus: "catalog-unavailable",
        inputTokens: 12,
        outputTokens: 3,
      },
    });
    expect(JSON.stringify(evidence)).not.toContain("private upstream diagnostic");
  });

  it("non-streaming: cheapest strategy header and real cost", async () => {
    const seen: SeenRequest[] = [];
    const provider = createOpenUncensored(
      logger,
      fakeFetch(seen, () =>
        Response.json({
          id: "chatcmpl-1",
          object: "chat.completion",
          created: 1,
          model: "glm-5.3-uncensored",
          choices: [
            {
              index: 0,
              message: { role: "assistant", content: "Hi" },
              finish_reason: "stop",
            },
          ],
          usage: USAGE,
          ou: { model: "glm-5.3-uncensored", cost_usd: 0.000021 },
        }),
      ),
    );
    const result = await generateText({
      model: provider.chat("glm-5.3-uncensored"),
      prompt: "Say hi",
    });
    expect(result.text).toBe("Hi");
    expect(seen[0]?.url).toBe(`${OPENUNCENSORED_BASE_URL}/chat/completions`);
    expect(seen[0]?.headers.get("x-ou-strategy")).toBe("cheapest");
    expect(readStepUpstreamCost(result.providerMetadata).costUsd).toBe(
      0.000021,
    );
  });

  it("streams usage and bills the host that served the response", async () => {
    const seen: SeenRequest[] = [];
    const chunks = [
      {
        id: "c",
        object: "chat.completion.chunk",
        created: 1,
        model: "m",
        choices: [{ index: 0, delta: { content: "Hi" } }],
      },
      {
        id: "c",
        object: "chat.completion.chunk",
        created: 1,
        model: "m",
        choices: [
          {
            index: 0,
            delta: {
              tool_calls: [
                {
                  index: 0,
                  id: "call_1",
                  type: "function",
                  function: { name: "lookup", arguments: "{}" },
                },
              ],
            },
            finish_reason: "tool_calls",
          },
        ],
      },
      {
        choices: [],
        usage: {
          ...USAGE,
          prompt_tokens_details: { cached_tokens: 2 },
        },
      },
    ];
    const body = `${chunks
      .map((chunk) => `data: ${JSON.stringify(chunk)}\n\n`)
      .join("")}data: [DONE]\n\n`;
    const provider = createOpenUncensored(
      logger,
      fakeFetch(seen, ({ url }) =>
        url.endsWith("/chat/completions")
          ? new Response(body, {
              headers: {
                "content-type": "text/event-stream",
                "X-OU-Model": "glm-5.3-uncensored",
                "X-OU-Provider": "served-host",
              },
            })
          : Response.json({
              id: "glm-5.3-uncensored",
              providers: [
                {
                  name: "cheapest-host",
                  status: "online",
                  pricing: { input_per_mtok: 0.1, output_per_mtok: 0.2 },
                },
                {
                  name: "served-host",
                  status: "degraded",
                  pricing: {
                    input_per_mtok: 1,
                    output_per_mtok: 2,
                    cache_read_per_mtok: 0.25,
                  },
                },
              ],
            }),
      ),
    );
    const result = streamText({
      model: provider.chat("requested-alias"),
      prompt: "Hi",
      tools: { lookup: tool({ inputSchema: z.object({}) }) },
    });
    expect(await result.text).toBe("Hi");
    expect(await result.toolCalls).toMatchObject([{ toolName: "lookup" }]);
    expect((await result.usage).inputTokens).toBe(12);
    const requestBody = seen[0]?.body;
    expect(
      typeof requestBody === "string" ? JSON.parse(requestBody) : null,
    ).toMatchObject({ stream: true, stream_options: { include_usage: true } });
    expect(seen[1]?.url).toBe(
      `${OPENUNCENSORED_BASE_URL}/models/glm-5.3-uncensored`,
    );
    expect(seen[1]?.headers.has("authorization")).toBe(false);

    const metadata = await result.providerMetadata;
    const upstream = readStepUpstreamCost(metadata);
    expect(upstream.provider).toBe("served-host");
    const costUsd = ((10 * 1 + 2 * 0.25 + 3 * 2) * OPENUNCENSORED_SETTLEMENT_MULTIPLIER) / 1_000_000;
    expect(upstream.costUsd).toBeCloseTo(costUsd, 12);

    if (!BILLING_ROUTE) {
      expect.unreachable("missing OpenUncensored GLM 5.3 route");
    }
    const charge = TokenAccumulator.chargeSingleCall(
      BILLING_ROUTE,
      {
        inputTokens: 12,
        outputTokens: 3,
        cachedInputTokens: 2,
        cacheWriteTokens: 0,
      },
      metadata,
      logger,
    );
    expect(charge.credits).toBe(upstreamCostToCredits(costUsd));
    expect(charge.credits).toBeGreaterThan(0);
    expect(charge.upstreamCost).toMatchObject({
      billingBasis: "upstream_cost",
      upstreamProvider: "served-host",
    });
  });

  it("prices replayed GLM usage when the router names itself", async () => {
    if (!BILLING_ROUTE) {
      expect.unreachable("missing OpenUncensored GLM 5.3 route");
    }
    const route = {
      ...BILLING_ROUTE,
      inputTokenCost: 0.39,
      outputTokenCost: 1.32,
      cacheReadTokenCost: 0.15,
    };
    const body = [
      { choices: [{ index: 0, delta: { content: "Hi" }, finish_reason: "stop" }] },
      {
        choices: [],
        usage: { ...USAGE, prompt_tokens_details: { cached_tokens: 2 } },
      },
    ].map((chunk) => `data: ${JSON.stringify(chunk)}\n\n`).join("");
    const provider = createOpenUncensored(
      logger,
      fakeFetch([], ({ url }) =>
        url.endsWith("/chat/completions")
          ? new Response(`${body}data: [DONE]\n\n`, {
              headers: {
                "content-type": "text/event-stream",
                "x-ou-provider": "openuncensored",
                "x-ou-upstream-model": "glm-5.3-uncensored",
                "x-request-id": "req_fixture123",
              },
            })
          : Response.json({
              id: "glm-5.3-uncensored",
              providers: [
                { name: "uncensuredai", status: "online", pricing: { input_per_mtok: 0.39, output_per_mtok: 1.32 } },
                { name: "refuseless", status: "online", pricing: { input_per_mtok: 1, output_per_mtok: 2 } },
              ],
            }),
      ),
      undefined,
      route,
    );
    const result = streamText({ model: provider.chat("glm-5.3-uncensored"), prompt: "Hi" });
    expect(await result.text).toBe("Hi");
    const metadata = await result.providerMetadata;
    const costUsd = ((10 * 0.39 + 2 * 0.15 + 3 * 1.32) * OPENUNCENSORED_SETTLEMENT_MULTIPLIER) / 1_000_000;
    const upstream = readStepUpstreamCost(metadata);
    expect(upstream).toMatchObject({
      costUsd: null,
      provider: "openuncensored",
      reportedUsage: {
        hostPriceStatus: "router-name-unlisted",
        missingHost: "openuncensored",
        catalogHosts: ["uncensuredai", "refuseless"],
        upstreamModelHeader: "glm-5.3-uncensored",
        providerRequestId: "req_fixture123",
        estimatedOutput: false,
        usageReported: true,
      },
    });
    expect(upstream.reportedUsage).toHaveProperty(
      "estimatedCost",
      expect.closeTo(costUsd, 12),
    );
    const warn = mock<typeof logger.warn>();
    const charge = TokenAccumulator.chargeSingleCall(
      BILLING_ROUTE,
      {
        inputTokens: 12,
        outputTokens: 3,
        cachedInputTokens: 2,
        cacheWriteTokens: 0,
      },
      metadata,
      { ...logger, warn },
    );
    expect(charge.credits).toBe(listedCostToCredits(costUsd));
    expect(charge.upstreamCost).toEqual({
      billingBasis: "token_price",
      upstreamCostUsd: 0,
      fallbackCostUsd: expect.closeTo(costUsd, 12),
      upstreamProvider: null,
    });
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0]?.[0]).toBe(
      "[AI Stream] OpenUncensored host tariff unavailable - billing listed route",
    );
    expect(warn.mock.calls[0]?.[1]).toMatchObject({
      missingHost: "openuncensored",
    });
  });

  it.each([
    { upstreamModel: "glm-5.3-abliterated", priced: true },
    { upstreamModel: "glm-5.3-uncensored", priced: true },
    { upstreamModel: "different-model", priced: false },
  ])("replays a router-labeled stream on a quoted host ($upstreamModel)", async ({
    upstreamModel,
    priced,
  }) => {
    if (!BILLING_ROUTE) {
      expect.unreachable("missing OpenUncensored GLM 5.3 route");
    }
    const seen: SeenRequest[] = [];
    const modelId = BILLING_ROUTE.providerModel;
    const chunks = [
      { choices: [{ index: 0, delta: { content: "Hi" }, finish_reason: "stop" }] },
      {
        choices: [],
        usage: { ...USAGE, prompt_tokens_details: { cached_tokens: 2 } },
      },
    ];
    const provider = createOpenUncensored(
      logger,
      fakeFetch(seen, ({ url }) =>
        url.endsWith("/chat/completions")
          ? new Response(`${chunks.map((part) => `data: ${JSON.stringify(part)}\n\n`).join("")}data: [DONE]\n\n`, {
              headers: {
                "content-type": "text/event-stream",
                "x-ou-model": modelId,
                "x-ou-provider": "openuncensored",
                "x-ou-upstream-model": upstreamModel,
                "x-request-id": "req_priced_fixture",
              },
            })
          : Response.json({
              id: modelId,
              providers: [{
                name: "uncensuredai",
                status: "online",
                upstream_model: "glm-5.3-abliterated",
                pricing: {
                  input_per_mtok: 1.2,
                  output_per_mtok: 3,
                  cache_read_per_mtok: 0.3,
                },
              }],
            }),
      ),
      undefined,
      BILLING_ROUTE,
    );
    const result = streamText({ model: provider.chat(modelId), prompt: "Hi" });
    expect(await result.text).toBe("Hi");
    expect(seen[0]?.url).toEndWith(`/models/${modelId}`);
    const requestBody = seen[1]?.body;
    expect(typeof requestBody === "string" ? JSON.parse(requestBody) : null)
      .toMatchObject({
        routing: { only: ["uncensuredai"], allow_fallbacks: false },
        stream_options: { include_usage: true },
      });
    const metadata = await result.providerMetadata;
    const upstream = readStepUpstreamCost(metadata);
    const serverCost = ((10 * 1.2 + 2 * 0.3 + 3 * 3) * OPENUNCENSORED_SETTLEMENT_MULTIPLIER) / 1_000_000;
    expect(upstream.costUsd).toEqual(priced ? expect.closeTo(serverCost, 12) : null);
    expect(metadata?.[ApiProvider.OPENUNCENSORED]?.requestId).toBe(
      "req_priced_fixture",
    );
    const charge = TokenAccumulator.chargeSingleCall(
      BILLING_ROUTE,
      { inputTokens: 12, outputTokens: 3, cachedInputTokens: 2, cacheWriteTokens: 0 },
      metadata,
      logger,
    );
    expect(charge.upstreamCost).toMatchObject(priced ? {
      billingBasis: "upstream_cost",
      upstreamCostUsd: expect.closeTo(serverCost, 12),
      fallbackCostUsd: 0,
      upstreamProvider: "uncensuredai",
    } : { billingBasis: "token_price", upstreamCostUsd: 0 });
  });

  it("quotes later stream steps from the catalog recovered after dispatch", async () => {
    if (!BILLING_ROUTE) {
      expect.unreachable("missing OpenUncensored GLM 5.3 route");
    }
    const modelId = BILLING_ROUTE.providerModel;
    const seen: SeenRequest[] = [];
    const chunks = [
      { choices: [{ index: 0, delta: { content: "Hi" }, finish_reason: "stop" }] },
      { choices: [], usage: USAGE },
    ];
    const body = chunks
      .map((part) => `data: ${JSON.stringify(part)}\n\n`)
      .join("");
    let catalogRequests = 0;
    const warn = mock<typeof logger.warn>();
    const info = mock<typeof logger.info>();
    const provider = createOpenUncensored(
      { ...logger, warn, info },
      fakeFetch(seen, ({ url }) => {
        if (url.endsWith("/chat/completions")) {
          return new Response(`${body}data: [DONE]\n\n`, {
            headers: {
              "content-type": "text/event-stream",
              "x-ou-provider": "openuncensored",
            },
          });
        }
        catalogRequests += 1;
        if (catalogRequests === 1) {
          return new Response(null, { status: 503 });
        }
        return Response.json({
          id: modelId,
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
    );
    const model = provider.chat(modelId);
    const first = streamText({ model, prompt: "Hi" });
    expect(await first.text).toBe("Hi");
    expect(readStepUpstreamCost(await first.providerMetadata)).toMatchObject({
      costUsd: null,
      reportedUsage: {
        hostPriceStatus: "router-name-unlisted",
        quoteStatus: "catalog-unavailable",
        quoteCatalogFailure: { stage: "http", httpStatus: 503 },
      },
    });

    for (const prompt of ["Again", "Third"]) {
      const step = streamText({ model, prompt });
      expect(await step.text).toBe("Hi");
      expect(readStepUpstreamCost(await step.providerMetadata)).toMatchObject({
        costUsd: expect.closeTo(
          ((12 * 0.39 + 3 * 1.32) * OPENUNCENSORED_SETTLEMENT_MULTIPLIER) / 1_000_000,
          12,
        ),
        provider: "uncensuredai",
        reportedUsage: { quoteStatus: "found" },
      });
    }

    const calls = seen.filter(({ url }) => url.endsWith("/chat/completions"));
    expect(calls).toHaveLength(3);
    for (const request of calls.slice(1)) {
      expect(JSON.parse(String(request.body))).toMatchObject({
        routing: { only: ["uncensuredai"], allow_fallbacks: false },
      });
    }
    expect(catalogRequests).toBe(2);

    await takeOpenUncensoredCharge(model, "chat-turn");
    expect(warn).toHaveBeenCalledWith(
      "[OpenUncensored] Chat attempt billed from estimated usage or tariff",
      expect.objectContaining({
        hostPriceStatus: "router-name-unlisted",
        estimatedInput: false,
        estimatedOutput: false,
        estimatePricingInputs: expect.objectContaining({
          rateSource: "listed-route",
          requestStartedAt: expect.any(Number),
        }),
        routingQuote: {
          status: "catalog-unavailable",
          quotedHost: null,
          pinnedHost: null,
          catalogFailure: { stage: "http", httpStatus: 503 },
        },
      }),
    );
    expect(info).toHaveBeenCalledWith(
      "[OpenUncensored] Chat attempt measured",
      expect.objectContaining({
        hostPriceStatus: "found",
        routingQuote: expect.objectContaining({
          status: "found",
          quotedHost: "uncensuredai",
          pinnedHost: "uncensuredai",
        }),
      }),
    );
    expect(catalogRequests).toBe(2);
  });

  it("retries a timed-out quote before dispatching a router-labelled stream", async () => {
    if (!BILLING_ROUTE) {
      expect.unreachable("missing OpenUncensored GLM 5.3 route");
    }
    const modelId = BILLING_ROUTE.providerModel;
    const seen: SeenRequest[] = [];
    const body = [
      { choices: [{ index: 0, delta: { content: "Hi" }, finish_reason: "stop" }] },
      { choices: [], usage: USAGE },
    ].map((part) => `data: ${JSON.stringify(part)}\n\n`).join("");
    const provider = createOpenUncensored(
      logger,
      fakeFetch(seen, ({ url }) => {
        if (url.endsWith("/chat/completions")) {
          return new Response(`${body}data: [DONE]\n\n`, {
            headers: {
              "content-type": "text/event-stream",
              "x-ou-provider": "openuncensored",
            },
          });
        }
        if (seen.length === 1) {
          return Promise.reject(new DOMException("Catalog timeout", "TimeoutError"));
        }
        return Response.json({
          id: modelId,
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
    );
    const result = streamText({ model: provider.chat(modelId), prompt: "Hi" });
    expect(await result.text).toBe("Hi");
    expect(seen).toHaveLength(3);
    expect(seen[0]?.url).toEndWith(`/models/${modelId}`);
    expect(seen[1]?.url).toBe(seen[0]?.url);
    expect(JSON.parse(String(seen[2]?.body))).toMatchObject({
      routing: { only: ["uncensuredai"], allow_fallbacks: false },
    });
    expect(readStepUpstreamCost(await result.providerMetadata)).toMatchObject({
      costUsd: expect.closeTo(((12 * 0.39 + 3 * 1.32) * OPENUNCENSORED_SETTLEMENT_MULTIPLIER) / 1_000_000, 12),
      provider: "uncensuredai",
      reportedUsage: { quoteStatus: "found" },
    });
  });

  it("uses a reported stream cost even without tariff or usage", async () => {
    const body = [
      { choices: [{ index: 0, delta: { content: "Hi" }, finish_reason: "stop" }] },
      { choices: [], ou: { cost_usd: 0.0123 } },
    ].map((chunk) => `data: ${JSON.stringify(chunk)}\n\n`).join("");
    const provider = createOpenUncensored(
      logger,
      fakeFetch([], () =>
        new Response(`${body}data: [DONE]\n\n`, {
          headers: { "content-type": "text/event-stream" },
        }),
      ),
    );
    const result = streamText({
      model: provider.chat("glm-5.3-uncensored"),
      prompt: "Hi",
    });
    expect(await result.text).toBe("Hi");
    expect(readStepUpstreamCost(await result.providerMetadata)).toMatchObject({
      costUsd: 0.0123,
      reportedUsage: { usageReported: false },
    });
  });

  it.each([
    { finishReason: "length", usageReported: false },
    { finishReason: "stop", usageReported: true },
  ])("prices delivered output at the serving tariff with incomplete usage ($finishReason)", async ({
    finishReason,
    usageReported,
  }) => {
    if (!BILLING_ROUTE) {
      expect.unreachable("missing OpenUncensored GLM 5.3 route");
    }
    const modelId = BILLING_ROUTE.providerModel;
    const chunk = {
      choices: [
        { index: 0, delta: { content: "Hi" }, finish_reason: finishReason },
      ],
    };
    const usageChunk = usageReported
      ? 'data: {"choices":[],"usage":{"prompt_tokens":12}}\n\n'
      : "";
    const provider = createOpenUncensored(
      logger,
      fakeFetch(
        [],
        ({ url }) =>
          url.endsWith("/chat/completions")
            ? new Response(
                `data: ${JSON.stringify(chunk)}\n\n${usageChunk}data: [DONE]\n\n`,
                {
                  headers: {
                    "content-type": "text/event-stream",
                    "x-ou-provider": "served-host",
                  },
                },
              )
            : Response.json({
                id: modelId,
                providers: [
                  {
                    name: "served-host",
                    status: "online",
                    pricing: { input_per_mtok: 1, output_per_mtok: 2 },
                  },
                ],
              }),
      ),
      undefined,
      BILLING_ROUTE,
    );
    const result = streamText({
      model: provider.chat(modelId),
      prompt: "Hi",
    });
    expect(await result.text).toBe("Hi");
    const usage = await result.usage;
    const metadata = await result.providerMetadata;
    const expectedCost = (((usage.inputTokens ?? 0) + 2) * OPENUNCENSORED_SETTLEMENT_MULTIPLIER) / 1_000_000;
    expect(await result.finishReason).toBe(finishReason);
    expect(usage.outputTokens).toBe(1);
    const warn = mock<typeof logger.warn>();
    const charge = TokenAccumulator.chargeSingleCall(
      BILLING_ROUTE,
      {
        inputTokens: usage.inputTokens ?? 0,
        outputTokens: usage.outputTokens ?? 0,
        cachedInputTokens: 0,
        cacheWriteTokens: 0,
      },
      metadata,
      { ...logger, warn },
    );
    const upstream = readStepUpstreamCost(metadata);
    expect(upstream.costUsd).toBeNull();
    expect(upstream.metadataProvider).toBe(ApiProvider.OPENUNCENSORED);
    expect(
      isJsonRecord(upstream.reportedUsage)
        ? upstream.reportedUsage.estimatedCost
        : null,
    ).toBeCloseTo(expectedCost, 12);
    expect(upstream.reportedUsage).toMatchObject({
      estimatedOutput: true,
      usageReported,
      usageComplete: false,
      hostPriceStatus: "found",
      streamFailureEvidence: {
        endKind: "finish",
        receivedUsage: usageReported,
        reportedInputTokens: usageReported ? 12 : null,
        reportedOutputTokens: null,
        wireAttempts: {
          samples: [
            expect.objectContaining({
              wireFinishReason: finishReason,
              wireError: null,
            }),
          ],
        },
      },
    });

    expect(charge.upstreamCost?.billingBasis).toBe("token_price");
    expect(charge.upstreamCost?.fallbackCostUsd).toBeCloseTo(expectedCost, 12);
    expect(charge.credits).toBeGreaterThan(0);
    expect(warn.mock.calls[0]?.[0]).toBe(
      "[AI Stream] OpenUncensored token usage incomplete - billing estimated usage",
    );
  });

  it("finds the serving host's tariff under the requested model when the response uses an alias", async () => {
    const seen: SeenRequest[] = [];
    const provider = createOpenUncensored(
      logger,
      fakeFetch(seen, ({ url }) =>
        url.endsWith("/chat/completions")
          ? Response.json(
              {
                id: "chatcmpl-host-1",
                object: "chat.completion",
                created: 1,
                model: "deepseek-v4.1-flash-uncensored",
                choices: [
                  {
                    index: 0,
                    message: { role: "assistant", content: "Described." },
                    finish_reason: "stop",
                  },
                ],
                usage: USAGE,
              },
              {
                headers: {
                  "X-OU-Model": "serving-deepseek-alias",
                  "X-OU-Provider": "self-hosted-deepseek",
                },
              },
            )
          : url.endsWith("/models/serving-deepseek-alias")
            ? new Response(null, { status: 404 })
            : Response.json({
              id: "deepseek-v4.1-flash-uncensored",
              providers: [
                {
                  name: "self-hosted-deepseek",
                  status: "online",
                  pricing: {
                    input_per_mtok: 0.28,
                    output_per_mtok: 1.12,
                    cache_read_per_mtok: 0.007,
                  },
                },
              ],
            }),
      ),
    );
    const result = await generateText({
      model: provider.chat("deepseek-v4.1-flash-uncensored"),
      prompt: "Describe image",
    });
    const upstream = readStepUpstreamCost(result.providerMetadata);
    expect(upstream.provider).toBe("self-hosted-deepseek");
    expect(upstream.costUsd).toBeCloseTo(
      ((12 * 0.28 + 3 * 1.12) * OPENUNCENSORED_SETTLEMENT_MULTIPLIER) / 1_000_000,
      12,
    );
    expect(upstream.reportedUsage).toMatchObject({
      hostPriceStatus: "found",
      catalogModel: "deepseek-v4.1-flash-uncensored",
      responseModelLookup: "catalog-unavailable",
    });
  });

  it("no reported cost: listed-price fallback (no cost metadata)", async () => {
    const provider = createOpenUncensored(
      logger,
      fakeFetch([], () =>
        Response.json({
          id: "chatcmpl-2",
          object: "chat.completion",
          created: 1,
          model: "m",
          choices: [
            {
              index: 0,
              message: { role: "assistant", content: "Hi" },
              finish_reason: "stop",
            },
          ],
          usage: USAGE,
        }),
      ),
    );
    const result = await generateText({
      model: provider.chat("m"),
      prompt: "Hi",
    });
    expect(readStepUpstreamCost(result.providerMetadata)).toMatchObject({
      costUsd: null,
      metadataProvider: ApiProvider.OPENUNCENSORED,
      reportedUsage: { hostPriceStatus: "host-header-missing" },
    });
  });

  it("resolves a single-host model when the router names itself", async () => {
    const provider = createOpenUncensored(
      logger,
      fakeFetch([], ({ url }) =>
        url.endsWith("/chat/completions")
          ? Response.json(
              {
                id: "chatcmpl-single-host",
                object: "chat.completion",
                created: 1,
                model: "kimi-k3.1-pro-uncensored",
                choices: [
                  {
                    index: 0,
                    message: { role: "assistant", content: "Hi" },
                    finish_reason: "stop",
                  },
                ],
                usage: USAGE,
              },
              {
                headers: {
                  "x-ou-model": "kimi-k3.1-pro-uncensored",
                  "x-ou-provider": "openuncensored",
                  "x-ou-upstream-model": "kimi-k3.1-pro-uncensored",
                },
              },
            )
          : Response.json({
              id: "kimi-k3.1-pro-uncensored",
              providers: [
                {
                  name: "refuseless",
                  status: "online",
                  upstream_model: "kimi-k3.1-pro-abliterated",
                  pricing: {
                    input_per_mtok: 1.5,
                    output_per_mtok: 3,
                    cache_read_per_mtok: 0.15,
                  },
                },
              ],
            }),
      ),
    );
    const result = await generateText({
      model: provider.chat("kimi-k3.1-pro-uncensored"),
      prompt: "Hi",
    });
    const upstream = readStepUpstreamCost(result.providerMetadata);
    expect(upstream.costUsd).toBeCloseTo(
      ((12 * 1.5 + 3 * 3) * OPENUNCENSORED_SETTLEMENT_MULTIPLIER) / 1_000_000,
      12,
    );
    expect(upstream.reportedUsage).toMatchObject({
      hostPriceStatus: "found",
      hostPriceFound: true,
    });
  });

  it.each([
    {
      endKind: "read-timeout",
      errorFrame: 'data: {"error":{"message":"stream stalled (ReadTimeout)"}}\n\n',
      wireError: {
        shape: "record",
        status: null,
        category: "errors.upstreamConnectionClosed",
      },
    },
    { endKind: "eof-before-finish", errorFrame: "", wireError: null },
  ])("attributes estimated billing to $endKind", async ({ endKind, errorFrame, wireError }) => {
    if (!BILLING_ROUTE) {
      expect.unreachable("missing OpenUncensored GLM 5.3 route");
    }
    const modelId = BILLING_ROUTE.providerModel;
    const body = `data: {"choices":[{"index":0,"delta":{"reasoning":"partial reasoning text"}}]}\n\n${errorFrame}data: [DONE]\n\n`;
    const providerWarn = mock<typeof logger.warn>();
    const provider = createOpenUncensored(
      { ...logger, warn: providerWarn },
      fakeFetch([], ({ url }) =>
        url.endsWith("/chat/completions")
          ? new Response(body, {
              headers: {
                "content-type": "text/event-stream",
                "x-ou-model": modelId,
                "x-ou-provider": "openuncensored",
                "x-ou-upstream-model": modelId,
                "x-request-id": "req_missing_usage_fixture",
              },
            })
          : Response.json({
              id: modelId,
              providers: [
                {
                  name: "uncensuredai",
                  status: "online",
                  upstream_model: "glm-5.3-abliterated",
                  pricing: {
                    input_per_mtok: 0.39,
                    output_per_mtok: 1.32,
                    cache_read_per_mtok: 0.15,
                  },
                },
              ],
            }),
      ),
      undefined,
      BILLING_ROUTE,
    );
    const prompt = "Summarize the thread so far. ".repeat(20);
    const result = streamText({ model: provider.chat(modelId), prompt });
    expect(await result.text).toBe("");
    const usage = await result.usage;
    const metadata = await result.providerMetadata;
    // The stalled stream never reported its prompt; the host still billed it.
    expect(usage.inputTokens).toBe(Math.ceil(prompt.length / 3.5));
    const estimated = readStepUpstreamCost(metadata).reportedUsage;
    expect(isJsonRecord(estimated) ? estimated.estimatedCost : null).toBeCloseTo(
      ((Math.ceil(prompt.length / 3.5) * 0.39 +
        (usage.outputTokens ?? 0) * 1.32) * OPENUNCENSORED_SETTLEMENT_MULTIPLIER) /
        1_000_000,
      12,
    );
    expect(estimated).toMatchObject({
      estimatedInput: true,
      estimatedOutput: true,
      usageComplete: false,
      cost: null,
    });
    const streamFailureEvidence = {
      endKind,
      requestId: "req_missing_usage_fixture",
      requestAborted: false,
      elapsedMs: expect.any(Number),
      lastOutputAgeMs: expect.any(Number),
      receivedUsage: false,
      wireAttempts: {
        count: 1,
        samples: [
          {
            number: 1,
            requestId: "req_missing_usage_fixture",
            status: 200,
            servingHost: "openuncensored",
            endedBy: "body",
            sawSseDone: true,
            streamUsageRequested: true,
            usagePayloadCount: 0,
            sawNullUsage: false,
            sawNonObjectUsage: false,
            wireFinishReason: null,
            wireError,
            invalidDataEventCount: 0,
            readErrorName: null,
          },
        ],
      },
      reportedInputTokens: null,
      reportedOutputTokens: null,
      wireUsage: {
        usagePayloadCount: 0,
        invalidDataEventCount: 0,
        sawSseDone: true,
        endedBy: "body",
        providerMarkedEstimated: false,
        inputTokens: null,
        outputTokens: null,
      },
    };
    expect(providerWarn).toHaveBeenCalledWith(
      "[OpenUncensored] Stream missing output usage",
      expect.objectContaining({
        providerReceiptId: "req_missing_usage_fixture",
        streamFailureEvidence,
      }),
    );
    const warn = mock<typeof logger.warn>();
    TokenAccumulator.chargeSingleCall(
      BILLING_ROUTE,
      {
        inputTokens: usage.inputTokens ?? 0,
        outputTokens: usage.outputTokens ?? 0,
        cachedInputTokens: 0,
        cacheWriteTokens: 0,
      },
      metadata,
      { ...logger, warn },
    );
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0]?.[0]).toBe(
      "[AI Stream] OpenUncensored token usage incomplete - billing estimated usage",
    );
    expect(warn.mock.calls[0]?.[1]).toMatchObject({
      upstreamCostEvidence: "stream-error-output-estimated",
      reportedUsage: { streamFailureEvidence },
    });
  });
});
