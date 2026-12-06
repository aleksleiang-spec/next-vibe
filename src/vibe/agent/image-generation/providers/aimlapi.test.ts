import { afterEach, beforeEach, describe, expect, test } from "bun:test";

import { createEndpointLogger } from "next-vibe/logger/server";

import { agentEnv } from "../../env";
import { calculateCreditCost } from "../../models/models";
import { ContentLevel } from "../../skills/enum";
import {
  getImageGenModelById,
  ImageGenModelId,
  imageGenModelDefinitions,
} from "../models";
import { aimlapiImageSize, generateWithAimlapi } from "./aimlapi";

/** Above this pixel count AI/ML API bills $0.042 instead of $0.024. */
const PRICE_STEP_PIXELS = 2_601_123;

interface RecordedCall {
  url: string;
  body: string | undefined;
}

function scriptedFetch(responses: Response[]): {
  fetchImpl: typeof globalThis.fetch;
  calls: RecordedCall[];
} {
  const calls: RecordedCall[] = [];
  const queue = [...responses];
  const handler = async (
    input: RequestInfo | URL,
    init?: RequestInit,
  ): Promise<Response> => {
    calls.push({
      url: String(input),
      body: typeof init?.body === "string" ? init.body : undefined,
    });
    return queue.shift() ?? new Response("{}", { status: 500 });
  };
  return {
    fetchImpl: Object.assign(handler, { preconnect: fetch.preconnect }),
    calls,
  };
}

const json = (body: object, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

const logger = createEndpointLogger(false, "en-GLOBAL");

describe("aimlapiImageSize", () => {
  test("every offered ratio stays under the $0.024 price step", () => {
    const [route] =
      imageGenModelDefinitions[ImageGenModelId.SEEDREAM_5_5_UNCENSORED]
        .providers;
    const ratios =
      route && "supportedAspectRatios" in route
        ? (route.supportedAspectRatios ?? [])
        : [];
    expect(ratios.length).toBeGreaterThan(0);
    for (const ratio of ratios) {
      const { width, height } = aimlapiImageSize(ratio);
      const [w = 1, h = 1] = ratio.split(":").map(Number);
      expect(width * height).toBeLessThanOrEqual(PRICE_STEP_PIXELS);
      expect(width * height).toBeGreaterThan(1_900_000);
      expect(Math.abs(width / height - w / h)).toBeLessThan(0.02);
    }
    expect(aimlapiImageSize(undefined)).toEqual({ width: 1440, height: 1440 });
  });
});

describe("generateWithAimlapi", () => {
  let originalKey: typeof agentEnv.AIMLAPI_API_KEY;
  beforeEach(() => {
    originalKey = agentEnv.AIMLAPI_API_KEY;
    agentEnv.AIMLAPI_API_KEY = "local-provider-fixture";
  });
  afterEach(() => {
    agentEnv.AIMLAPI_API_KEY = originalKey;
  });

  test("sends an explicit size and returns the url with the real cost", async () => {
    const { fetchImpl, calls } = scriptedFetch([
      json({
        data: [{ url: "https://files.aimlapi.com/files/a.png" }],
        meta: { usage: { credits_used: 48000, usd_spent: 0.024 } },
      }),
    ]);
    const result = await generateWithAimlapi({
      providerModel: "aimlapi/seedream-5.5-uncensored",
      prompt: "a red apple",
      aspectRatio: "9:16",
      logger,
      locale: "en-GLOBAL",
      fetchImpl,
    });
    expect(result.success && result.data).toEqual({
      imageUrl: "https://files.aimlapi.com/files/a.png",
      upstreamCostUsd: 0.024,
      providerJobId: undefined,
      submittedSize: "1088x1920",
    });
    expect(calls[0]?.url).toBe("https://api.aimlapi.com/v1/images/generations");
    expect(JSON.parse(calls[0]?.body ?? "{}")).toEqual({
      model: "aimlapi/seedream-5.5-uncensored",
      prompt: "a red apple",
      size: { width: 1088, height: 1920 },
      response_format: "url",
    });
  });

  test("an error reply keeps the provider's words for the refusal classifier", async () => {
    const { fetchImpl } = scriptedFetch([
      json({ error: { name: "ProviderError", message: "Content policy violation" } }, 400),
    ]);
    const result = await generateWithAimlapi({
      providerModel: "aimlapi/seedream-5.5-uncensored",
      prompt: "x",
      logger,
      locale: "en-GLOBAL",
      fetchImpl,
    });
    expect(!result.success && result.message).toContain(
      "Content policy violation (HTTP 400)",
    );
  });

  test("names the env key when AIMLAPI_API_KEY is missing", async () => {
    agentEnv.AIMLAPI_API_KEY = undefined;
    const { fetchImpl, calls } = scriptedFetch([]);
    const result = await generateWithAimlapi({
      providerModel: "aimlapi/seedream-5.5-uncensored",
      prompt: "x",
      logger,
      locale: "en-GLOBAL",
      fetchImpl,
    });
    expect(!result.success && result.message).toContain("AIMLAPI_API_KEY");
    expect(calls).toHaveLength(0);
  });
});

describe("Seedream 5.5 Uncensored catalogue entry", () => {
  test("hand-kept price is the trial's real charge ($0.024, 2026-12-06), uncensored tier", () => {
    const option = getImageGenModelById(
      ImageGenModelId.SEEDREAM_5_5_UNCENSORED,
    );
    expect(option && "creditCostPerImage" in option && option.creditCostPerImage).toBe(2.4);
    expect(option && calculateCreditCost(option, 0, 0)).toBeGreaterThan(2.4);
    expect(
      imageGenModelDefinitions[ImageGenModelId.SEEDREAM_5_5_UNCENSORED].content,
    ).toBe(ContentLevel.UNCENSORED);
  });
});
