/**
 * Refuseless price fetcher tests with mocked /v1/models payloads (no key).
 */

import { describe, expect, it, spyOn } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import { chatModelDefinitions } from "../../../ai-stream/models";
import { ApiProvider } from "../../models";
import { RefuselessPriceFetcher, toRefuselessTokenEntry } from "./refuseless";

function stubFetch(
  respond: (input: RequestInfo | URL) => Response,
): typeof globalThis.fetch {
  const handler = (input: RequestInfo | URL): Promise<Response> =>
    Promise.resolve(respond(input));
  return Object.assign(handler, { preconnect: fetch.preconnect });
}

const refuselessProviderModels = Object.values(chatModelDefinitions).flatMap(
  (def) =>
    def.providers
      .filter((route) => route.apiProvider === ApiProvider.REFUSELESS)
      .map((route) => route.providerModel),
);

describe("toRefuselessTokenEntry", () => {
  it("parses input_per_m / output_per_m / cached_input_per_m and long context tiers", () => {
    expect(
      toRefuselessTokenEntry({
        id: "glm-5.3-abliterated",
        context_length: 1_048_576,
        pricing: {
          input_per_m: 1,
          output_per_m: 2,
          cached_input_per_m: 0.15,
          long_context_threshold: 200_000,
          long_context_input_per_m: 2,
          long_context_output_per_m: 4,
          long_context_cached_input_per_m: 0.3,
        },
        architecture: { input_modalities: ["text", "image"] },
      }),
    ).toEqual({
      input: 1,
      output: 2,
      cacheRead: 0.15,
      pricingTiers: [
        {
          minPromptTokens: 200_001,
          inputTokenCost: 2,
          outputTokenCost: 4,
          cacheReadTokenCost: 0.3,
        },
      ],
      contextWindow: 1_048_576,
      inputs: ["text", "image"],
      outputs: ["text"],
    });
  });

  it("accepts input_per_mtok string/number aliases and returns undefined when missing prices", () => {
    expect(
      toRefuselessTokenEntry({
        id: "deepseek-v4.1-flash-abliterated",
        context_length: 1_048_576,
        pricing: {
          input_per_mtok: 0.12,
          output_per_mtok: 0.45,
          cache_read_per_mtok: 0.025,
        },
      }),
    ).toMatchObject({
      input: 0.12,
      output: 0.45,
      cacheRead: 0.025,
      inputs: ["text"],
    });

    expect(
      toRefuselessTokenEntry({
        id: "unpriced-model",
        context_length: 131_072,
      }),
    ).toBeUndefined();
  });
});

describe("RefuselessPriceFetcher", () => {
  it("prices every configured Refuseless route from mocked /v1/models", async () => {
    expect(refuselessProviderModels.length).toBeGreaterThan(0);
    const catalog = [
      {
        id: "glm-5.3-abliterated",
        context_length: 1_048_576,
        pricing: {
          input_per_m: 1,
          output_per_m: 2,
          cached_input_per_m: 0.15,
        },
      },
      {
        id: "glm-5.3-flash-abliterated",
        context_length: 1_048_576,
        pricing: {
          input_per_m: 0.12,
          output_per_m: 0.5,
          cached_input_per_m: 0.025,
        },
      },
      {
        id: "deepseek-v4.1-flash-abliterated",
        context_length: 1_048_576,
        pricing: {
          input_per_m: 0.12,
          output_per_m: 0.45,
          cached_input_per_m: 0.025,
        },
      },
      {
        id: "kimi-k3.1-pro-abliterated",
        context_length: 1_048_576,
        pricing: {
          input_per_m: 1.5,
          output_per_m: 3,
          cached_input_per_m: 0.15,
        },
      },
      "malformed-row",
    ];
    const fetchMock = spyOn(globalThis, "fetch").mockImplementation(
      stubFetch(() => Response.json({ object: "list", data: catalog })),
    );
    try {
      const result = await new RefuselessPriceFetcher().fetch(
        createEndpointLogger(false, defaultLocale),
      );
      expect(result.error).toBeUndefined();
      expect(result.failures).toEqual([]);
      expect(result.modelsFound).toBe(4);
      expect(result.modelsUpdated).toBe(refuselessProviderModels.length);
      const glmFields = Object.fromEntries(
        result.updates
          .filter((u) => u.providerModel === "glm-5.3-abliterated")
          .map((u) => [u.field, u.value]),
      );
      expect(glmFields).toMatchObject({
        inputTokenCost: 1,
        outputTokenCost: 2,
        cacheReadTokenCost: 0.15,
      });
    } finally {
      fetchMock.mockRestore();
    }
  });

  it("marks ApiProvider.REFUSELESS as failed on Cloudflare 403", async () => {
    const fetchMock = spyOn(globalThis, "fetch").mockImplementation(
      stubFetch(
        () =>
          new Response("<html><title>Attention Required!</title></html>", {
            status: 403,
            headers: { "cf-ray": "saved-edge-request" },
          }),
      ),
    );
    const logger = createEndpointLogger(false, defaultLocale);
    const warn = spyOn(logger, "warn").mockImplementation(() => {});
    try {
      const result = await new RefuselessPriceFetcher().fetch(logger);
      expect(result.updates).toEqual([]);
      expect(result.error).toContain("403");
      expect(result.failedApiProviders).toEqual([ApiProvider.REFUSELESS]);
      expect(warn).toHaveBeenCalledWith(
        "Refuseless pricing catalog request failed",
        {
          url: "https://api.refuseless.com/v1/models",
          status: 403,
          sentBearerToken: expect.any(Boolean),
          upstreamRequestId: "saved-edge-request",
        },
      );
    } finally {
      fetchMock.mockRestore();
      warn.mockRestore();
    }
  });

  it("reports a per-model failure when a route is absent from /v1/models", async () => {
    const fetchMock = spyOn(globalThis, "fetch").mockImplementation(
      stubFetch(() =>
        Response.json({
          object: "list",
          data: [
            {
              id: "glm-5.3-abliterated",
              pricing: { input_per_m: 1, output_per_m: 2 },
            },
          ],
        }),
      ),
    );
    try {
      const result = await new RefuselessPriceFetcher().fetch(
        createEndpointLogger(false, defaultLocale),
      );
      expect(result.error).toBeUndefined();
      expect(result.modelsUpdated).toBe(1);
      expect(result.failures.length).toBe(refuselessProviderModels.length - 1);
    } finally {
      fetchMock.mockRestore();
    }
  });
});
