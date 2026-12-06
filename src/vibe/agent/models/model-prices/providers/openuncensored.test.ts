/**
 * OpenUncensored prices come from the per-model host list: the cheapest
 * ONLINE host that supports tool calls, never the model-level minimum (which
 * includes offline hosts). Host data shape captured live on 2026-11-26.
 */

import { describe, expect, it, spyOn } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import { chatModelDefinitions, ChatModelId } from "../../../ai-stream/models";
import { ApiProvider } from "../../models";
import {
  cheapestServingHost,
  fetchOpenUncensoredHostPrice,
  fetchOpenUncensoredPricedHost,
  OpenUncensoredPriceFetcher,
} from "./openuncensored";
import { collectTokenPriceUpdates } from "./token-price-collector";

const HOSTS = [
  {
    name: "heabsy",
    status: "online",
    supports_tools: true,
    pricing: {
      input_per_mtok: 0.2,
      output_per_mtok: 0.8001,
      cache_read_per_mtok: 0.0641,
      known: true,
    },
  },
  {
    // Cheapest, but offline: must not set the price.
    name: "refuseless",
    status: "offline",
    supports_tools: true,
    pricing: {
      input_per_mtok: 0.12,
      output_per_mtok: 0.5,
      cache_read_per_mtok: 0.025,
      known: true,
    },
  },
  {
    // Cheaper than heabsy, but no tool calls: a chat turn cannot use it.
    name: "nanogpt",
    status: "online",
    supports_tools: false,
    pricing: { input_per_mtok: 0.1, output_per_mtok: 0.4, known: true },
  },
  {
    name: "uncensuredai",
    status: "online",
    supports_tools: true,
    pricing: {
      input_per_mtok: 0.22,
      output_per_mtok: 0.8,
      cache_read_per_mtok: 0.08,
      known: true,
    },
  },
];

/** fetch stub: a handler with fetch's preconnect, as typeof fetch requires. */
function stubFetch(
  respond: (input: RequestInfo | URL) => Response | Promise<Response>,
): typeof globalThis.fetch {
  const handler = (input: RequestInfo | URL): Promise<Response> =>
    Promise.resolve(respond(input));
  return Object.assign(handler, { preconnect: fetch.preconnect });
}

const ouProviderModels = Object.values(chatModelDefinitions).flatMap((def) =>
  def.providers
    .filter((route) => route.apiProvider === ApiProvider.OPENUNCENSORED)
    .map((route) => route.providerModel),
);

describe("cheapestServingHost", () => {
  it("skips offline and tool-less hosts", () => {
    expect(cheapestServingHost(HOSTS)).toEqual({
      name: "heabsy",
      input: 0.2,
      output: 0.8001,
      cacheRead: 0.0641,
    });
  });

  it("none when no host can serve a tool-calling turn", () => {
    expect(
      cheapestServingHost(HOSTS.filter((host) => host.name === "refuseless")),
    ).toBeUndefined();
  });
});

describe("OpenUncensoredPriceFetcher", () => {
  it("uses OpenUncensored for the shared GLM 5.3 Uncensored context window", () => {
    const modelId = ChatModelId.GLM_5_3_UNCENSORED;
    const nanoGpt = collectTokenPriceUpdates({
      apiProvider: ApiProvider.NANO_GPT,
      source: "nano-gpt-api",
      label: "NanoGPT",
      lookup: (providerModel) =>
        providerModel === "z-ai/glm-5.3-uncensored"
          ? {
              input: 0.55,
              output: 1.4,
              contextWindow: 1_048_576,
              inputs: ["text"],
              outputs: ["text"],
            }
          : undefined,
    });
    const openUncensored = collectTokenPriceUpdates({
      apiProvider: ApiProvider.OPENUNCENSORED,
      source: "openuncensored-api",
      label: "OpenUncensored",
      lookup: (providerModel) =>
        providerModel === "glm-5.3-uncensored"
          ? {
              input: 0.39,
              output: 1.32,
              contextWindow: 1_000_000,
              inputs: ["text"],
              outputs: ["text"],
            }
          : undefined,
    });

    expect(chatModelDefinitions[modelId].contextWindow).toBe(1_000_000);
    expect(
      [...nanoGpt.updates, ...openUncensored.updates]
        .filter((update) => update.modelId === modelId && update.field === "contextWindow")
        .map((update) => [update.provider, update.value]),
    ).toEqual([[ApiProvider.OPENUNCENSORED, 1_000_000]]);
  });

  it("prices every OpenUncensored route from its serving host", async () => {
    expect(ouProviderModels.length).toBeGreaterThan(0);
    const fetchMock = spyOn(globalThis, "fetch").mockImplementation(
      stubFetch((input) =>
        Response.json({
          id: decodeURIComponent(String(input).split("/").pop() ?? ""),
          available: true,
          context_length: 1048576,
          tags: [],
          providers: [...HOSTS, "not-a-host"],
        }),
      ),
    );
    try {
      const result = await new OpenUncensoredPriceFetcher().fetch(
        createEndpointLogger(false, defaultLocale),
      );
      expect(result.error).toBeUndefined();
      expect(result.failures).toEqual([]);
      for (const providerModel of ouProviderModels) {
        const fields = Object.fromEntries(
          result.updates
            .filter((update) => update.providerModel === providerModel)
            .map((update) => [update.field, update.value]),
        );
        expect(fields).toMatchObject({
          inputTokenCost: 0.2,
          outputTokenCost: 0.8001,
          cacheReadTokenCost: 0.0641,
        });
      }
    } finally {
      fetchMock.mockRestore();
    }
  });

  it("reports a failure (no price) when every host is offline", async () => {
    const fetchMock = spyOn(globalThis, "fetch").mockImplementation(
      stubFetch((input) =>
        Response.json({
          id: String(input).split("/").pop(),
          available: true,
          providers: HOSTS.map((host) => ({ ...host, status: "offline" })),
        }),
      ),
    );
    try {
      const result = await new OpenUncensoredPriceFetcher().fetch(
        createEndpointLogger(false, defaultLocale),
      );
      expect(result.updates).toEqual([]);
      expect(result.error).toContain("no online host");
    } finally {
      fetchMock.mockRestore();
    }
  });
});

describe("fetchOpenUncensoredPricedHost", () => {
  it("uses the catalog recovered after a routing outage for the next turn", async () => {
    const model = "glm-5.3-uncensored";
    let catalogRequests = 0;
    const fetchImpl = stubFetch(() => {
      catalogRequests++;
      return catalogRequests === 1
        ? new Response(null, { status: 503 })
        : Response.json({ id: model, providers: HOSTS });
    });

    expect(await fetchOpenUncensoredPricedHost(model, fetchImpl)).toMatchObject({
      status: "catalog-unavailable",
    });
    expect(await fetchOpenUncensoredHostPrice(model, "openuncensored", fetchImpl))
      .toMatchObject({ status: "router-name-unlisted", rates: undefined });
    expect(await fetchOpenUncensoredPricedHost(model, fetchImpl)).toMatchObject({
      status: "found",
      rates: { name: "heabsy" },
    });
    expect(await fetchOpenUncensoredHostPrice(model, "uncensuredai", fetchImpl))
      .toMatchObject({ status: "found", rates: { name: "uncensuredai" } });
    expect(catalogRequests).toBe(2);
  });

  it("reuses a verified quote across requests until it expires", async () => {
    let catalogRequests = 0;
    const fetchImpl = stubFetch(() => {
      catalogRequests++;
      return catalogRequests === 1
        ? Response.json({ id: "glm-5.3-uncensored", providers: HOSTS })
        : new Response(null, { status: 503 });
    });
    const now = spyOn(Date, "now").mockReturnValue(10_000);
    try {
      const first = await fetchOpenUncensoredPricedHost("glm-5.3-uncensored", fetchImpl);
      expect(first).toMatchObject({ status: "found", rates: { name: "heabsy" } });
      now.mockReturnValue(69_999);
      expect(await fetchOpenUncensoredPricedHost("glm-5.3-uncensored", fetchImpl)).toEqual(first);
      expect(catalogRequests).toBe(1);
      now.mockReturnValue(70_000);
      expect(await fetchOpenUncensoredPricedHost("glm-5.3-uncensored", fetchImpl)).toEqual({
        status: "catalog-unavailable",
        catalogFailure: { stage: "http", httpStatus: 503 },
      });
      expect(catalogRequests).toBe(2);
    } finally {
      now.mockRestore();
    }
  });
});

describe("fetchOpenUncensoredHostPrice", () => {
  type CatalogHost = Omit<(typeof HOSTS)[number], "pricing"> & {
    pricing?: (typeof HOSTS)[number]["pricing"];
    upstream_model?: string;
  };
  const catalog = (providers: CatalogHost[]): typeof globalThis.fetch =>
    stubFetch(() => Response.json({ id: "kimi-k3.1-pro-uncensored", providers }));

  it("retries a pre-header timeout and uses the named host's returned tariff", async () => {
    let attempts = 0;
    const lookup = await fetchOpenUncensoredHostPrice(
      "glm-5.3-flash-uncensored",
      "heabsy",
      stubFetch(() => {
        attempts++;
        if (attempts === 1) {
          return Promise.reject(new DOMException("Saved catalog timeout", "TimeoutError"));
        }
        return Response.json({ id: "glm-5.3-flash-uncensored", providers: [HOSTS[0]] });
      }),
    );
    expect(attempts).toBe(2);
    expect(lookup).toMatchObject({ status: "found", rates: { name: "heabsy" } });
  });

  it("keeps only a recognized transport code from a failed catalog request", async () => {
    for (const code of ["EAI_AGAIN", "PRIVATE_FIXTURE_VALUE"]) {
      const error = new TypeError("fetch failed", {
        cause: Object.assign(new Error("private diagnostic"), { code }),
      });
      const lookup = await fetchOpenUncensoredHostPrice(
        "glm-5.3-flash-uncensored",
        "openuncensored",
        stubFetch(() => Promise.reject(error)),
      );
      expect(lookup).toEqual({
        rates: undefined,
        status: "catalog-unavailable",
        catalogFailure: {
          stage: "transport",
          httpStatus: null,
          ...(code === "EAI_AGAIN" ? { transportCode: code } : {}),
        },
      });
    }
  });

  it("prices the router name from the only listed host", async () => {
    const lookup = await fetchOpenUncensoredHostPrice(
      "kimi-k3.1-pro-uncensored",
      "openuncensored",
      catalog([HOSTS[0]]),
      "kimi-k3.1-pro-uncensored",
    );
    expect(lookup).toMatchObject({ status: "found", rates: { name: "heabsy" } });
  });

  it("never guesses a host when several are listed, priced or not", async () => {
    const unpriced = { ...HOSTS[3], pricing: undefined };
    const lookup = await fetchOpenUncensoredHostPrice(
      "kimi-k3.1-pro-uncensored",
      "openuncensored",
      catalog([HOSTS[0], unpriced]),
    );
    expect(lookup).toMatchObject({
      status: "router-name-unlisted",
      rates: undefined,
    });
  });

  it("rejects the only host when the upstream model contradicts it", async () => {
    const lookup = await fetchOpenUncensoredHostPrice(
      "kimi-k3.1-pro-uncensored",
      "openuncensored",
      catalog([{ ...HOSTS[0], upstream_model: "kimi-k3.1-pro-abliterated" }]),
      "some-other-model",
    );
    expect(lookup.rates).toBeUndefined();
  });
});
