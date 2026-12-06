/**
 * OpenAI STT prices per minute from each configured model's documentation.
 */

import "server-only";

import type { EndpointLogger } from "next-vibe/logger/types";

import { sttModelDefinitions } from "../../../speech-to-text/models";
import { ApiProvider } from "../../models";
import type { ProviderPriceResult } from "./base";
import { PriceFetcher } from "./base";
import { fetchOpenAiAudioPrice } from "./openai-audio-price";

export class OpenAiSttPriceFetcher extends PriceFetcher {
  readonly providerName = "openai-stt";

  async fetch(logger: EndpointLogger): Promise<ProviderPriceResult> {
    const updates: ProviderPriceResult["updates"] = [];
    const failures: ProviderPriceResult["failures"] = [];

    const prices = new Map<
      string,
      Awaited<ReturnType<typeof fetchOpenAiAudioPrice>>
    >();
    const errors: string[] = [];

    for (const def of Object.values(sttModelDefinitions)) {
      for (const providerConfig of def.providers) {
        if (
          providerConfig.apiProvider !== ApiProvider.OPENAI_STT ||
          !("creditCostPerSecond" in providerConfig)
        ) {
          continue;
        }

        const modelId = providerConfig.providerModel;
        let price = prices.get(modelId);
        if (price === undefined) {
          price = await fetchOpenAiAudioPrice(modelId, "minute");
          prices.set(modelId, price);
          if ("error" in price) {
            errors.push(price.error);
            logger.warn("OpenAI STT price verification failed", {
              modelId,
              error: price.error,
            });
          }
        }
        if ("error" in price) {
          failures.push({
            modelId: providerConfig.id,
            provider: ApiProvider.OPENAI_STT,
            reason: price.error,
          });
          continue;
        }

        updates.push({
          modelId: providerConfig.id,
          name: def.name,
          provider: ApiProvider.OPENAI_STT,
          field: "creditCostPerSecond",
          value: this.usdToCredits(price.usd / 60),
          source: price.source,
          providerModel: providerConfig.providerModel,
        });
      }
    }

    return {
      provider: this.providerName,
      modelsFound: prices.size - errors.length,
      modelsUpdated: updates.length,
      updates,
      failures,
      ...(errors.length > 0
        ? {
            error: errors.join("; "),
            failedApiProviders: [ApiProvider.OPENAI_STT],
          }
        : {}),
    };
  }
}
