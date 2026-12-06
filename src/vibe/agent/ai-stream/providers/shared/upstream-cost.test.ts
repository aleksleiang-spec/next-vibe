/**
 * NanoGPT and Venice report the real charge of every chat call (NanoGPT:
 * `x_nanogpt_pricing.costUsd` / `usage.cost`, Venice: `cost.usd`), on the
 * JSON body and on the last stream chunk. The providers must surface it as
 * provider metadata so the turn bills real cost x markup (readStepUpstreamCost).
 * Response shapes are the live ones captured 2026-11-17. No network: the
 * provider fetch is faked.
 */

import { describe, expect, it, spyOn } from "bun:test";
import { generateText, streamText } from "ai";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import { readCacheUsage, readStepUpstreamCost } from "../../repository/loop/token-accumulator";
import { createNanoGPT } from "../nano-gpt";
import { cacheOptions, type CacheControl } from "./prompt-cache";
import { createVeniceAI } from "../venice-ai";
import {
  readNanoGptCostUsd,
  readUncensoredAiCostUsd,
  readVeniceCostUsd,
} from "./upstream-cost";

const logger = createEndpointLogger(false, defaultLocale);

const NANO_USAGE = {
  prompt_tokens: 14,
  completion_tokens: 14,
  total_tokens: 28,
  prompt_cache_hit_tokens: 6,
  prompt_tokens_details: { cache_write_tokens: 2 },
  cost: 0.000014,
  currency: "USD",
};
const NANO_PRICING = {
  amount: 0.000014,
  currency: "USD",
  cost: 0.000014,
  costUsd: 0.000014,
};

function fakeFetch(
  respond: (body: string) => Response,
): typeof globalThis.fetch {
  const handler = (
    _input: RequestInfo | URL,
    init?: RequestInit,
  ): Promise<Response> =>
    Promise.resolve(
      respond(typeof init?.body === "string" ? init.body : "{}"),
    );
  return Object.assign(handler, { preconnect: fetch.preconnect });
}

function json(body: object): Response {
  return new Response(JSON.stringify(body), {
    headers: { "content-type": "application/json" },
  });
}

function sse(chunks: readonly object[]): Response {
  const text = `${chunks
    .map((chunk) => `data: ${JSON.stringify(chunk)}\n\n`)
    .join("")}data: [DONE]\n\n`;
  return new Response(text, {
    headers: { "content-type": "text/event-stream" },
  });
}

describe("cost readers", () => {
  it("NanoGPT: x_nanogpt_pricing first, usage.cost as fallback", () => {
    expect(
      readNanoGptCostUsd({ x_nanogpt_pricing: NANO_PRICING, usage: NANO_USAGE }),
    ).toBe(0.000014);
    expect(readNanoGptCostUsd({ usage: NANO_USAGE })).toBe(0.000014);
    expect(
      readNanoGptCostUsd({ usage: { cost: 0.2, currency: "EUR" } }),
    ).toBeNull();
    expect(readNanoGptCostUsd({ usage: { prompt_tokens: 1 } })).toBeNull();
    expect(readNanoGptCostUsd({ usage: { cost: 0 } })).toBeNull();
    expect(readNanoGptCostUsd("nope")).toBeNull();
  });

  it("Venice: cost.usd, none when paid in DIEM (usd 0)", () => {
    expect(readVeniceCostUsd({ cost: { usd: 0.0003238, diem: 0 } })).toBe(
      0.0003238,
    );
    expect(readVeniceCostUsd({ cost: { usd: 0, diem: 0.01 } })).toBeNull();
    expect(readVeniceCostUsd({ usage: { prompt_tokens: 1 } })).toBeNull();
  });

  it("Uncensored.ai: usage.cost, cost.usd, or numeric cost in USD only", () => {
    expect(readUncensoredAiCostUsd({ usage: { cost: 0.05 } })).toBe(0.05);
    expect(
      readUncensoredAiCostUsd({ usage: { cost: 0.05, currency: "EUR" } }),
    ).toBeNull();
    expect(readUncensoredAiCostUsd({ cost: { usd: 0.07 } })).toBe(0.07);
    expect(readUncensoredAiCostUsd({ cost: 0.06 })).toBe(0.06);
    expect(readUncensoredAiCostUsd({ cost: 0 })).toBeNull();
    expect(readUncensoredAiCostUsd({ usage: { prompt_tokens: 12 } })).toBeNull();
  });
});

describe("NanoGPT chat model surfaces the real cost", () => {
  it("non-streaming", async () => {
    const provider = createNanoGPT(
      logger,
      fakeFetch(() =>
        json({
          id: "chatcmpl-1",
          object: "chat.completion",
          created: 1,
          model: "z-ai/glm-5.3-flash-uncensored",
          choices: [
            {
              index: 0,
              message: { role: "assistant", content: "Hi" },
              finish_reason: "stop",
            },
          ],
          usage: NANO_USAGE,
          x_nanogpt_pricing: NANO_PRICING,
        }),
      ),
    );
    const result = await generateText({
      model: provider.chat("z-ai/glm-5.3-flash-uncensored"),
      prompt: "Say hi",
    });
    expect(readCacheUsage(result.usage)).toMatchObject({ cachedInputTokens: 6, cacheWriteTokens: 2 });
    expect(readStepUpstreamCost(result.providerMetadata).costUsd).toBe(
      0.000014,
    );
  });

  it("preserves missing NanoGPT cost evidence from a complete response", async () => {
    const provider = createNanoGPT(
      logger,
      fakeFetch(() =>
        json({
          id: "chatcmpl-no-usd-cost",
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
          usage: { prompt_tokens: 14, completion_tokens: 2, total_tokens: 16 },
          x_nanogpt_pricing: { costUsd: 0, currency: "EUR" },
        }),
      ),
    );
    const result = await generateText({ model: provider.chat("m"), prompt: "Hi" });

    expect(result.text).toBe("Hi");
    expect(result.usage.inputTokens).toBe(14);
    expect(readStepUpstreamCost(result.providerMetadata)).toMatchObject({
      costUsd: null,
      nanoGptCostEvidence: {
        responseMode: "body",
        sawUsage: true,
        sawPricing: true,
        currency: "non-USD",
        rawUsageCost: null,
        rawPricingCost: 0,
        promptTokens: 14,
        completionTokens: 2,
      },
    });
  });

  it("streaming: cost from the last chunk", async () => {
    const provider = createNanoGPT(
      logger,
      fakeFetch(() =>
        sse([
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
            choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
            x_nanogpt_pricing: { ...NANO_PRICING, costUsd: 0.0000188 },
            usage: { ...NANO_USAGE, cost: 0.0000188 },
          },
        ]),
      ),
    );
    const result = streamText({
      model: provider.chat("m"),
      prompt: "Say hi",
    });
    expect(await result.text).toBe("Hi");
    expect(readCacheUsage(await result.usage)).toMatchObject({ cachedInputTokens: 6, cacheWriteTokens: 2 });
    expect(readStepUpstreamCost(await result.providerMetadata).costUsd).toBe(
      0.0000188,
    );
  });

  it("preserves evidence when NanoGPT reports tokens without a cost", async () => {
    const provider = createNanoGPT(
      logger,
      fakeFetch(() =>
        sse([
          {
            id: "c",
            choices: [{ index: 0, delta: { content: "Hi" } }],
          },
          {
            id: "c",
            choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
            usage: { prompt_tokens: 14, completion_tokens: 2 },
          },
        ]),
      ),
    );
    const result = streamText({ model: provider.chat("m"), prompt: "Hi" });

    expect(await result.text).toBe("Hi");
    expect((await result.usage).inputTokens).toBe(14);
    expect(readStepUpstreamCost(await result.providerMetadata)).toMatchObject({
      costUsd: null,
      nanoGptCostEvidence: {
        sawUsage: true,
        sawPricing: false,
        rawUsageCost: null,
        rawPricingCost: null,
        promptTokens: 14,
        completionTokens: 2,
        chunkCount: 2,
      },
    });
  });
});

it("NanoGPT distinguishes text arrays from media in rejected requests", async () => {
  const errorLogger = createEndpointLogger(false, defaultLocale);
  const report = spyOn(errorLogger, "error").mockImplementation(() => {});
  const provider = createNanoGPT(
    errorLogger,
    fakeFetch(() =>
      new Response(
        JSON.stringify({ error: { message: "Model does not support image input" } }),
        { status: 400, headers: { "content-type": "application/json" } },
      ),
    ),
  );

  try {
    await expect(
      generateText({
        model: provider.chat("z-ai/glm-5.3-uncensored"),
        messages: [{
          role: "user",
          content: [
            { type: "text", text: "First part" },
            { type: "text", text: 'Literal JSON: {"type":"image_url"}' },
          ],
        }],
        maxRetries: 0,
      }),
    ).rejects.toBeDefined();
    expect(report).toHaveBeenCalledWith(
      "[NanoGPT] API Error",
      expect.objectContaining({
        model: "z-ai/glm-5.3-uncensored",
        requestShape: expect.objectContaining({
          parsed: true,
          messages: 1,
          multipartMessages: 1,
          textOnlyMultipartMessages: 1,
          images: 0,
        }),
      }),
    );
    await expect(generateText({
      model: provider.chat("z-ai/glm-5.3-uncensored"),
      experimental_download: async (urls) => urls.map(() => null),
      messages: [{role: "user", content: [
        {type: "image", image: new URL("https://example.test/image.png?private-fixture=1")},
        {type: "image", image: new Uint8Array([1,2,3]), mediaType: "image/png"},
      ]}],
      maxRetries: 0,
    })).rejects.toBeDefined();
    expect(report).toHaveBeenLastCalledWith("[NanoGPT] API Error", expect.objectContaining({
      imageTransportCounts: expect.objectContaining({
        remote: 1,
        inline: 1,
        other: 0,
        textDataUris: 0,
      }),
    }));
    expect(JSON.stringify(report.mock.calls)).not.toContain("private-fixture");
  } finally {
    report.mockRestore();
  }
});

describe("Venice chat model surfaces the real cost", () => {
  it("records the submitted image shapes when the provider rejects decoding", async () => {
    const failureLogger = createEndpointLogger(false, defaultLocale);
    const error = spyOn(failureLogger, "error").mockImplementation(() => undefined);
    const provider = createVeniceAI(
      failureLogger,
      fakeFetch(() => Response.json({
        error: { message: "Image data could not be decoded" },
      }, { status: 400 })),
    );
    await expect(generateText({
      model: provider.chat("fixture"),
      maxRetries: 0,
      experimental_download: async (urls) => urls.map(() => null),
      messages: [{
        role: "user", content: [
          { type: "image", image: new URL("https://example.test/fixture.png?private-shape") },
          { type: "image", image: new Uint8Array([1, 2, 3]), mediaType: "image/png" },
        ],
      }],
    })).rejects.toMatchObject({ statusCode: 400 });
    expect(error).toHaveBeenCalledWith(
      expect.stringContaining("API Error"),
      expect.objectContaining({
        providerStepEvidence: expect.objectContaining({
          imageSources: { inline: 1, remote: 1, other: 0, longestInlineChars: expect.any(Number) },
        }),
      }),
    );
    expect(JSON.stringify(error.mock.calls)).not.toContain("private-shape");
  });

  it("passes explicit system and user cache breakpoints through the Venice adapter", async () => {
    const control: CacheControl = {type:"ephemeral", ttl:"5m"};
    const messages = [
      {role:"system" as const, content:"system prefix", ...cacheOptions(control)},
      {role:"user" as const, content:[{type:"text" as const, text:"user prefix", ...cacheOptions(control)}, {type:"text" as const, text:"suffix"}]},
    ];
    let sent = "";
    const provider = createVeniceAI(logger, fakeFetch(body => {
      sent = body;
      return json({id:"cache", object:"chat.completion", created:1, model:"test", choices:[{index:0,message:{role:"assistant",content:"ok"},finish_reason:"stop"}]});
    }), {messages,tools:new Map()});
    await generateText({model:provider.chat("test"),messages, allowSystemInMessages:true});
    expect(JSON.parse(sent)).toMatchObject({messages:[
      {role:"system", content:[{text:"system prefix",cache_control:control}]},
      {role:"user", content:[{text:"user prefix",cache_control:control},{text:"suffix"}]},
    ]});
  });
  it("non-streaming", async () => {
    const provider = createVeniceAI(
      logger,
      fakeFetch(() =>
        json({
          id: "chatcmpl-v",
          object: "chat.completion",
          created: 1,
          model: "venice-uncensored-1-2",
          choices: [
            {
              index: 0,
              message: { role: "assistant", content: "Hello!" },
              finish_reason: "stop",
            },
          ],
          usage: {
            prompt_tokens: 1574,
            completion_tokens: 10,
            total_tokens: 1584,
            prompt_tokens_details: { cached_tokens: 1000, cache_creation_input_tokens: 200 },
          },
          cost: { usd: 0.0003238, diem: 0 },
        }),
      ),
    );
    const result = await generateText({
      model: provider.chat("venice-uncensored-1-2"),
      prompt: "Say hi",
    });
    expect(result.text).toBe("Hello!");
    expect(readCacheUsage(result.usage)).toMatchObject({ cachedInputTokens: 1000, cacheWriteTokens: 200 });
    expect(readStepUpstreamCost(result.providerMetadata).costUsd).toBe(
      0.0003238,
    );
  });

  it("streaming: cost from the usage-only chunk", async () => {
    const provider = createVeniceAI(
      logger,
      fakeFetch(() =>
        sse([
          {
            id: "v",
            object: "chat.completion.chunk",
            created: 1,
            model: "venice-uncensored-1-2",
            choices: [{ index: 0, delta: { content: "Hello" } }],
          },
          {
            id: "v",
            object: "chat.completion.chunk",
            created: 1,
            model: "venice-uncensored-1-2",
            choices: [{ index: 0, delta: { content: "" }, finish_reason: "stop" }],
          },
          {
            id: "v",
            object: "chat.completion.chunk",
            created: 1,
            model: "venice-uncensored-1-2",
            choices: [],
            usage: {
              prompt_tokens: 559,
              completion_tokens: 10,
              total_tokens: 569,
              prompt_tokens_details: { cached_tokens: 150, cache_creation_input_tokens: 10 },
            },
            cost: { usd: 0.0001208, diem: 0 },
          },
        ]),
      ),
    );
    const result = streamText({
      model: provider.chat("venice-uncensored-1-2"),
      prompt: "Say hi",
    });
    expect(await result.text).toBe("Hello");
    expect(readCacheUsage(await result.usage)).toMatchObject({ cachedInputTokens: 150, cacheWriteTokens: 10 });
    expect(readStepUpstreamCost(await result.providerMetadata).costUsd).toBe(
      0.0001208,
    );
  });

  it("concurrent calls on one model keep their own cost", async () => {
    const provider = createVeniceAI(
      logger,
      fakeFetch((body) =>
        json({
          id: "x",
          object: "chat.completion",
          created: 1,
          model: "m",
          choices: [
            {
              index: 0,
              message: { role: "assistant", content: "ok" },
              finish_reason: "stop",
            },
          ],
          usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
          cost: { usd: body.includes("second") ? 0.002 : 0.001 },
        }),
      ),
    );
    const model = provider.chat("m");
    const [first, second] = await Promise.all([
      generateText({ model, prompt: "first" }),
      generateText({ model, prompt: "second" }),
    ]);
    expect(readStepUpstreamCost(first.providerMetadata).costUsd).toBe(0.001);
    expect(readStepUpstreamCost(second.providerMetadata).costUsd).toBe(0.002);
  });
});
