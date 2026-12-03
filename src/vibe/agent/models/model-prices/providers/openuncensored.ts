/**
 * OpenUncensored price fetcher. Public, keyless:
 *
 * - GET https://api.openuncensored.com/v1/models/<id>
 *   One model with every host OpenUncensored routes it to: status
 *   (online / degraded / offline), supports_tools and per-1M-token USD
 *   pricing (input, output, cache read).
 *
 * The model-level `pricing` on /v1/models is the minimum over ALL hosts,
 * offline ones included (checked 2026-11-26: GLM 5.3 Flash listed at an
 * offline host's $0.12 while the cheapest online one charged $0.20). The
 * provider sends `X-OU-Strategy: cheapest`, so a call lands on the cheapest
 * host that can serve it. This fetcher stores that host's price: the
 * cheapest ONLINE host that supports tool calls (every chat turn sends
 * tools). No such host = a failure, never a price, so routing keeps the
 * last verified price and the price report flags the route.
 */

import "server-only";

import { parseError } from "next-vibe/core/utils/parse-error";
import type { EndpointLogger } from "next-vibe/logger/types";
import { z } from "zod";

import { chatModelDefinitions } from "../../../ai-stream/models";
import type { Modality } from "../../enum";
import {
  ApiProvider,
  PRICE_REFERENCE_INPUT_TOKENS,
  PRICE_REFERENCE_OUTPUT_TOKENS,
} from "../../models";
import type { PriceFailure, ProviderPriceResult } from "./base";
import { PriceFetcher } from "./base";
import {
  collectTokenPriceUpdates,
  type TokenPriceEntry,
} from "./token-price-collector";

export const OPENUNCENSORED_BASE_URL = "https://api.openuncensored.com/v1";

const hostSchema = z.object({
  name: z.string(),
  status: z.string(),
  upstream_model: z.string().nullish(),
  supports_tools: z.boolean().nullish(),
  pricing: z
    .object({
      input_per_mtok: z.number().nonnegative().nullish(),
      output_per_mtok: z.number().nonnegative().nullish(),
      cache_read_per_mtok: z.number().nonnegative().nullish(),
      known: z.boolean().nullish(),
    })
    .nullish(),
});
type OpenUncensoredHost = z.infer<typeof hostSchema>;

const modelSchema = z.object({
  id: z.string(),
  available: z.boolean().nullish(),
  context_length: z.number().nullish(),
  tags: z.array(z.string()).nullish(),
  // One odd host entry must not sink the model: it is dropped instead.
  providers: z.array(hostSchema.nullable().catch(null)).nullish(),
});

interface PricedHost {
  name: string;
  input: number;
  output: number;
  cacheRead: number | undefined;
}

function referencePrice(host: PricedHost): number {
  return (
    host.input * PRICE_REFERENCE_INPUT_TOKENS +
    host.output * PRICE_REFERENCE_OUTPUT_TOKENS
  );
}

/** Read a published tariff independently of the host's availability. */
function readHostPrice(host: OpenUncensoredHost): PricedHost | undefined {
  const pricing = host.pricing;
  if (
    pricing?.known === false ||
    typeof pricing?.input_per_mtok !== "number" ||
    typeof pricing.output_per_mtok !== "number"
  ) {
    return undefined;
  }
  return {
    name: host.name,
    input: pricing.input_per_mtok,
    output: pricing.output_per_mtok,
    cacheRead: pricing.cache_read_per_mtok ?? undefined,
  };
}

/**
 * The price a call pays under the "cheapest" strategy: the cheapest serving
 * host. Undefined when no host can serve a tool-calling turn right now.
 */
export function cheapestServingHost(
  hosts: readonly OpenUncensoredHost[],
): PricedHost | undefined {
  return hosts
    .filter((host) => host.status === "online" && host.supports_tools !== false)
    .map(readHostPrice)
    .filter((host) => host !== undefined)
    .toSorted((a, b) => referencePrice(a) - referencePrice(b))[0];
}

interface CatalogFailure {
  stage:
    | "http"
    | "schema"
    | "invalid-json"
    | "body-read"
    | "transport"
    | "timeout";
  httpStatus: number | null;
  transportCode?: string;
}

const CATALOG_TRANSPORT_CODES = new Set([
  "ConnectionRefused",
  "EAI_AGAIN",
  "ECONNREFUSED",
  "ECONNRESET",
  "EHOSTUNREACH",
  "ENETUNREACH",
  "ENOTFOUND",
  "ETIMEDOUT",
  "ERR_TLS_CERT_ALTNAME_INVALID",
  "SELF_SIGNED_CERT_IN_CHAIN",
  "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
  "UND_ERR_CONNECT_TIMEOUT",
  "UND_ERR_SOCKET",
]);

type CatalogLookup =
  | { ok: true; model: z.infer<typeof modelSchema> }
  | { ok: false; reason: string; catalogFailure: CatalogFailure };

type ModelLookup =
  | { ok: true; entry: TokenPriceEntry; host: string }
  | { ok: false; reason: string };

async function fetchModelCatalog(
  providerModel: string,
  fetchImpl: typeof globalThis.fetch,
  timeoutMs = 5_000,
  requestSignal?: AbortSignal,
): Promise<CatalogLookup> {
  const url = `${OPENUNCENSORED_BASE_URL}/models/${encodeURIComponent(providerModel)}`;
  const timeout = AbortSignal.timeout(timeoutMs);
  const signal = requestSignal
    ? AbortSignal.any([timeout, requestSignal])
    : timeout;
  let httpStatus: number | null = null;
  try {
    const response = await fetchImpl(url, {
      headers: { Accept: "application/json" },
      signal,
    });
    httpStatus = response.status;
    if (!response.ok) {
      return {
        ok: false,
        reason: `${url} responded with ${response.status}`,
        catalogFailure: { stage: "http", httpStatus },
      };
    }
    const parsed = modelSchema.safeParse(await response.json());
    if (!parsed.success) {
      return {
        ok: false,
        reason: `${url} returned an unexpected shape`,
        catalogFailure: { stage: "schema", httpStatus },
      };
    }
    return { ok: true, model: parsed.data };
  } catch (err) {
    const error = parseError(err);
    const cause = error.cause instanceof Error ? error.cause : error;
    const transportCode =
      "code" in cause &&
      typeof cause.code === "string" &&
      CATALOG_TRANSPORT_CODES.has(cause.code)
        ? cause.code
        : undefined;
    const stage =
      timeout.aborted || error.name === "TimeoutError"
        ? "timeout"
        : httpStatus === null
          ? "transport"
          : err instanceof SyntaxError
            ? "invalid-json"
            : "body-read";
    return {
      ok: false,
      reason: `${url}: ${error.message}`,
      catalogFailure: {
        stage,
        httpStatus,
        ...(transportCode === undefined ? {} : { transportCode }),
      },
    };
  }
}

const CATALOG_FRESHNESS_MS = 60_000;

interface PricedRoutingQuote {
  status: "found";
  rates: PricedHost;
  upstreamModel: string | null;
}

type RoutingQuote =
  | PricedRoutingQuote
  | { status: "catalog-unavailable"; catalogFailure: CatalogFailure }
  | { status: "model-unavailable" | "no-eligible-tariff" };

// A successful serving-host lookup can also supply the next routing quote.
// Scope the catalog to the transport so fixture runs keep their own evidence.
const freshCatalogs = new WeakMap<
  typeof globalThis.fetch,
  Map<string, { lookup: Extract<CatalogLookup, { ok: true }>; expiresAt: number }>
>();

async function fetchPricingCatalog(
  providerModel: string,
  fetchImpl: typeof globalThis.fetch,
  retryAfterHeaders: boolean,
  requestSignal?: AbortSignal,
): Promise<CatalogLookup> {
  const cached = freshCatalogs.get(fetchImpl)?.get(providerModel);
  if (cached && Date.now() < cached.expiresAt && !requestSignal?.aborted) {
    return cached.lookup;
  }
  const first = await fetchModelCatalog(
    providerModel,
    fetchImpl,
    5_000,
    requestSignal,
  );
  // The host must be agreed before dispatch. A catalog lookup after the
  // response cannot identify the host behind a generic router header.
  const lookup =
    !first.ok &&
    first.catalogFailure.stage === "timeout" &&
    (retryAfterHeaders || first.catalogFailure.httpStatus === null) &&
    !requestSignal?.aborted
      ? await fetchModelCatalog(providerModel, fetchImpl, 1_500, requestSignal)
      : first;
  if (lookup.ok) {
    const entry = {
      lookup,
      expiresAt: Date.now() + CATALOG_FRESHNESS_MS,
    };
    const catalogs = freshCatalogs.get(fetchImpl);
    if (catalogs) {
      catalogs.set(providerModel, entry);
    } else {
      freshCatalogs.set(fetchImpl, new Map([[providerModel, entry]]));
    }
  }
  return lookup;
}

/** Select one published host before making a request that needs an agreed tariff. */
export async function fetchOpenUncensoredPricedHost(
  providerModel: string,
  fetchImpl: typeof globalThis.fetch,
  requestSignal?: AbortSignal,
): Promise<RoutingQuote> {
  const lookup = await fetchPricingCatalog(
    providerModel,
    fetchImpl,
    true,
    requestSignal,
  );
  if (!lookup.ok) {
    return {
      status: "catalog-unavailable",
      catalogFailure: lookup.catalogFailure,
    };
  }
  if (lookup.model.available === false) {
    return { status: "model-unavailable" };
  }
  const hosts = (lookup.model.providers ?? []).filter(
    (host): host is OpenUncensoredHost =>
      typeof host?.pricing?.cache_read_per_mtok === "number",
  );
  const rates = cheapestServingHost(hosts);
  if (rates === undefined) {
    return { status: "no-eligible-tariff" };
  }
  return {
    status: "found",
    rates,
    upstreamModel:
      hosts.find((host) => host.name === rates.name)?.upstream_model ?? null,
  };
}

/** Look up the host that already served the call, irrespective of current status. */
export async function fetchOpenUncensoredHostPrice(
  providerModel: string,
  hostName: string,
  fetchImpl: typeof globalThis.fetch,
  upstreamModel?: string,
): Promise<
  | {
      rates: undefined;
      status: "catalog-unavailable";
      catalogFailure: CatalogFailure;
    }
  | { rates: PricedHost; status: "found" }
  | {
      rates: undefined;
      status:
        | "catalog-unavailable"
        | "router-name-unlisted"
        | "host-unlisted"
        | "tariff-missing";
      catalogHosts?: string[];
    }
> {
  const lookup = await fetchPricingCatalog(providerModel, fetchImpl, false);
  if (!lookup.ok) {
    return {
      rates: undefined,
      status: "catalog-unavailable",
      catalogFailure: lookup.catalogFailure,
    };
  }
  const providers = (lookup.model.providers ?? []).filter(
    (entry): entry is OpenUncensoredHost => entry !== null,
  );
  const host = providers.find(
    (entry) => entry.name.toLowerCase() === hostName.toLowerCase(),
  );
  if (!host) {
    if (hostName.toLowerCase() === "openuncensored") {
      // When the router names itself on a single-host model (e.g. kimi-k3.1-pro),
      // the catalog's only host served it, unless the upstream-model header
      // contradicts it. Several listed hosts (even if only one is priced)
      // never identify the request: an unpriced one may have served it.
      const sole = providers.length === 1 ? providers[0] : undefined;
      const soleRates = sole ? readHostPrice(sole) : undefined;
      if (
        sole &&
        soleRates &&
        (!upstreamModel ||
          upstreamModel === providerModel ||
          upstreamModel === sole.upstream_model)
      ) {
        return { rates: soleRates, status: "found" };
      }
    }
    // The router may name itself even when the catalog lists several
    // different tariffs. None of those tariffs identifies this request.
    return {
      rates: undefined,
      status:
        hostName.toLowerCase() === "openuncensored"
          ? "router-name-unlisted"
          : "host-unlisted",
      catalogHosts: providers
        .flatMap((entry) =>
          /^[a-z0-9_.-]{1,64}$/i.test(entry.name) ? [entry.name] : [],
        )
        .slice(0, 16),
    };
  }
  const rates = readHostPrice(host);
  return rates
    ? { rates, status: "found" }
    : { rates: undefined, status: "tariff-missing" };
}

async function fetchModel(providerModel: string): Promise<ModelLookup> {
  const lookup = await fetchModelCatalog(providerModel, fetch);
  if (!lookup.ok) {
    return lookup;
  }
  const { model } = lookup;
  if (model.available === false) {
    return { ok: false, reason: `${providerModel} is unavailable` };
  }
  const cheapest = cheapestServingHost(
    (model.providers ?? []).filter((host) => host !== null),
  );
  if (!cheapest) {
    return {
      ok: false,
      reason: `${providerModel}: no online host with tool calls and a known price`,
    };
  }
  const inputs: Modality[] = model.tags?.includes("vision")
    ? ["text", "image"]
    : ["text"];
  return {
    ok: true,
    host: cheapest.name,
    entry: {
      input: cheapest.input,
      output: cheapest.output,
      cacheRead: cheapest.cacheRead,
      contextWindow: model.context_length ?? undefined,
      inputs,
      outputs: ["text"],
    },
  };
}

export class OpenUncensoredPriceFetcher extends PriceFetcher {
  readonly providerName = "openuncensored";

  async fetch(logger: EndpointLogger): Promise<ProviderPriceResult> {
    const providerModels = new Set<string>();
    for (const def of Object.values(chatModelDefinitions)) {
      for (const route of def.providers) {
        if (route.apiProvider === ApiProvider.OPENUNCENSORED) {
          providerModels.add(route.providerModel);
        }
      }
    }

    const lookups = new Map<string, ModelLookup>();
    await Promise.all(
      [...providerModels].map(async (providerModel) => {
        lookups.set(providerModel, await fetchModel(providerModel));
      }),
    );
    const failed = [...lookups.values()].filter((lookup) => !lookup.ok);
    if (providerModels.size > 0 && failed.length === providerModels.size) {
      return {
        provider: this.providerName,
        modelsFound: 0,
        modelsUpdated: 0,
        updates: [],
        failures: [],
        error: failed[0]?.ok === false ? failed[0].reason : "no models",
      };
    }
    logger.debug("OpenUncensored model prices fetched", {
      models: providerModels.size,
      hosts: Object.fromEntries(
        [...lookups].map(([id, lookup]) => [id, lookup.ok ? lookup.host : ""]),
      ),
    });

    const { updates, modalityUpdates, settingsUpdates, failures } =
      collectTokenPriceUpdates({
        apiProvider: ApiProvider.OPENUNCENSORED,
        source: "openuncensored-api",
        label: "OpenUncensored",
        lookup: (providerModel) => {
          const lookup = lookups.get(providerModel);
          return lookup?.ok ? lookup.entry : undefined;
        },
      });

    // Say WHY a route got no price (offline hosts, unavailable model)
    // instead of the collector's generic "not found".
    const reasons: PriceFailure[] = failures.map((failure) => {
      const route = [...lookups].find(([id]) =>
        failure.reason.includes(`(${id})`),
      );
      const lookup = route?.[1];
      return lookup && !lookup.ok
        ? { ...failure, reason: `OpenUncensored: ${lookup.reason}` }
        : failure;
    });

    return {
      provider: this.providerName,
      modelsFound: providerModels.size,
      modelsUpdated: updates.filter((u) => u.field === "inputTokenCost").length,
      updates,
      modalityUpdates,
      settingsUpdates,
      failures: reasons,
    };
  }
}
