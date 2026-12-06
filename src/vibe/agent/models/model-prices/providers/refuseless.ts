/**
 * Refuseless price fetcher.
 *
 * - GET https://api.refuseless.com/v1/models
 *   OpenAI-compatible model catalog with per-1M-token USD pricing
 *   (input, cached input, output) and context lengths.
 *
 * Refuseless sits behind Cloudflare, which may return 403 to unauthenticated
 * automated requests. When `REFUSELESS_API_KEY` is configured we send it as a
 * Bearer token; any transport/HTTP/Cloudflare failure marks `ApiProvider.REFUSELESS`
 * in `failedApiProviders` so existing routes keep their last verified prices.
 */

import "server-only";

import { parseError } from "next-vibe/core/utils/parse-error";
import type { EndpointLogger } from "next-vibe/logger/types";
import { z } from "zod";

import { agentEnv } from "../../../env";
import type { Modality } from "../../enum";
import { ApiProvider } from "../../models";
import type { TokenTariff } from "../../token-tariffs";
import type { ProviderPriceResult } from "./base";
import { PriceFetcher } from "./base";
import {
  collectTokenPriceUpdates,
  type TokenPriceEntry,
} from "./token-price-collector";

export const REFUSELESS_BASE_URL = "https://api.refuseless.com/v1";

const numericPriceSchema = z.union([
  z.number().nonnegative(),
  z
    .string()
    .regex(/^\d+(?:\.\d+)?$/)
    .transform((value) => Number(value)),
]);

const pricingSchema = z.object({
  // Refuseless documented per-1M USD fields
  input_per_m: numericPriceSchema.nullish(),
  output_per_m: numericPriceSchema.nullish(),
  cached_input_per_m: numericPriceSchema.nullish(),
  // Alternative per-1M USD aliases seen across OpenAI-compatible catalogs
  input_per_mtok: numericPriceSchema.nullish(),
  output_per_mtok: numericPriceSchema.nullish(),
  cache_read_per_mtok: numericPriceSchema.nullish(),
  input: numericPriceSchema.nullish(),
  output: numericPriceSchema.nullish(),
  cached_input: numericPriceSchema.nullish(),
  cache_read: numericPriceSchema.nullish(),
  // Optional extended-context surcharge tier
  long_context_threshold: z.number().positive().nullish(),
  long_context_input_per_m: numericPriceSchema.nullish(),
  long_context_output_per_m: numericPriceSchema.nullish(),
  long_context_cached_input_per_m: numericPriceSchema.nullish(),
});

const modelSchema = z.object({
  id: z.string(),
  context_length: z.number().positive().nullish(),
  max_context_length: z.number().positive().nullish(),
  pricing: pricingSchema.nullish(),
  // Flattened top-level per-1M fallbacks
  input_per_m: numericPriceSchema.nullish(),
  output_per_m: numericPriceSchema.nullish(),
  cached_input_per_m: numericPriceSchema.nullish(),
  architecture: z
    .object({
      input_modalities: z.array(z.string()).nullish(),
    })
    .nullish(),
  capabilities: z
    .object({
      vision: z.boolean().nullish(),
    })
    .nullish(),
  tags: z.array(z.string()).nullish(),
});
export type RefuselessCatalogModel = z.infer<typeof modelSchema>;

const catalogResponseSchema = z.object({
  // One malformed row must not sink the rest of the catalog.
  data: z.array(modelSchema.nullable().catch(null)),
});

function firstDefinedNumber(
  ...values: readonly (number | null | undefined)[]
): number | undefined {
  for (const value of values) {
    if (typeof value === "number" && Number.isFinite(value)) {
      return value;
    }
  }
  return undefined;
}

/** Parse one Refuseless `/v1/models` row into a per-1M-token price entry. */
export function toRefuselessTokenEntry(
  model: RefuselessCatalogModel,
): TokenPriceEntry | undefined {
  const pricing = model.pricing;
  const input = firstDefinedNumber(
    pricing?.input_per_m,
    pricing?.input_per_mtok,
    pricing?.input,
    model.input_per_m,
  );
  const output = firstDefinedNumber(
    pricing?.output_per_m,
    pricing?.output_per_mtok,
    pricing?.output,
    model.output_per_m,
  );
  if (input === undefined || output === undefined) {
    return undefined;
  }
  const cacheRead = firstDefinedNumber(
    pricing?.cached_input_per_m,
    pricing?.cache_read_per_mtok,
    pricing?.cached_input,
    pricing?.cache_read,
    model.cached_input_per_m,
  );
  const pricingTiers: TokenTariff[] = [];
  if (
    typeof pricing?.long_context_threshold === "number" &&
    typeof pricing.long_context_input_per_m === "number" &&
    typeof pricing.long_context_output_per_m === "number"
  ) {
    pricingTiers.push({
      minPromptTokens: pricing.long_context_threshold + 1,
      inputTokenCost: pricing.long_context_input_per_m,
      outputTokenCost: pricing.long_context_output_per_m,
      cacheReadTokenCost: pricing.long_context_cached_input_per_m ?? undefined,
    });
  }
  const supportsVision =
    model.capabilities?.vision === true ||
    model.architecture?.input_modalities?.includes("image") === true ||
    model.tags?.includes("vision") === true;
  const inputs: Modality[] = supportsVision ? ["text", "image"] : ["text"];
  return {
    input,
    output,
    cacheRead,
    pricingTiers,
    contextWindow:
      model.context_length ?? model.max_context_length ?? undefined,
    inputs,
    outputs: ["text"],
  };
}

export class RefuselessPriceFetcher extends PriceFetcher {
  readonly providerName = "refuseless";

  async fetch(logger: EndpointLogger): Promise<ProviderPriceResult> {
    const url = `${REFUSELESS_BASE_URL}/models`;
    const headers: Record<string, string> = {
      Accept: "application/json",
    };
    if (agentEnv.REFUSELESS_API_KEY) {
      // eslint-disable-next-line i18next/no-literal-string
      headers.Authorization = `Bearer ${agentEnv.REFUSELESS_API_KEY}`;
    }

    let models: RefuselessCatalogModel[];
    try {
      // oxlint-disable-next-line restricted/no-raw-fetch -- external API
      const response = await fetch(url, {
        headers,
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) {
        logger.warn("Refuseless pricing catalog request failed", {
          url,
          status: response.status,
          sentBearerToken: Boolean(headers.Authorization),
          upstreamRequestId: response.headers.get("cf-ray") ?? undefined,
        });
        return {
          provider: this.providerName,
          modelsFound: 0,
          modelsUpdated: 0,
          updates: [],
          failures: [],
          error: `${url} responded with ${response.status}`,
          failedApiProviders: [ApiProvider.REFUSELESS],
        };
      }
      const parsed = catalogResponseSchema.safeParse(await response.json());
      if (!parsed.success) {
        return {
          provider: this.providerName,
          modelsFound: 0,
          modelsUpdated: 0,
          updates: [],
          failures: [],
          error: `${url} returned an unexpected shape`,
          failedApiProviders: [ApiProvider.REFUSELESS],
        };
      }
      models = parsed.data.data.filter(
        (item): item is RefuselessCatalogModel => item !== null,
      );
      logger.debug("Refuseless models API fetched", { count: models.length });
    } catch (err) {
      return {
        provider: this.providerName,
        modelsFound: 0,
        modelsUpdated: 0,
        updates: [],
        failures: [],
        error: `${url}: ${parseError(err).message}`,
        failedApiProviders: [ApiProvider.REFUSELESS],
      };
    }

    const byId = new Map(models.map((model) => [model.id, model]));
    const { updates, modalityUpdates, settingsUpdates, failures } =
      collectTokenPriceUpdates({
        apiProvider: ApiProvider.REFUSELESS,
        source: "refuseless-api",
        label: "Refuseless",
        lookup: (providerModel) => {
          const model = byId.get(providerModel);
          return model ? toRefuselessTokenEntry(model) : undefined;
        },
      });

    return {
      provider: this.providerName,
      modelsFound: models.length,
      modelsUpdated: updates.filter((u) => u.field === "inputTokenCost").length,
      updates,
      modalityUpdates,
      settingsUpdates,
      failures,
    };
  }
}
