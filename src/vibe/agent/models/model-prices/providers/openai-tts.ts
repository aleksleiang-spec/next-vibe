/**
 * Our OPENAI_TTS providerModel is the VOICE ("alloy", "echo", ...), not the
 * model: every voice is synthesized with RUNTIME_TTS_MODEL (hardcoded in
 * text-to-speech/repository.ts and ai-stream/.../streaming-tts.ts), so each
 * voice is priced at that model's per-character rate.
 */

import "server-only";

import type { EndpointLogger } from "next-vibe/logger/types";

import { ttsModelDefinitions } from "../../../text-to-speech/models";
import { ApiProvider } from "../../models";
import type { ProviderPriceResult } from "./base";
import { PriceFetcher } from "./base";
import { fetchOpenAiAudioPrice } from "./openai-audio-price";

/** Model every OpenAI TTS voice runs on (see header). */
const RUNTIME_TTS_MODEL = "tts-1";

export class OpenAiTtsPriceFetcher extends PriceFetcher {
  readonly providerName = "openai-tts";

  async fetch(logger: EndpointLogger): Promise<ProviderPriceResult> {
    const updates: ProviderPriceResult["updates"] = [];
    const failures: ProviderPriceResult["failures"] = [];

    const price = await fetchOpenAiAudioPrice(
      RUNTIME_TTS_MODEL,
      "1M characters",
    );
    if ("error" in price) {
      logger.warn("OpenAI TTS price verification failed", {
        error: price.error,
      });
    }

    for (const def of Object.values(ttsModelDefinitions)) {
      for (const providerConfig of def.providers) {
        if (
          providerConfig.apiProvider !== ApiProvider.OPENAI_TTS ||
          !("creditCostPerCharacter" in providerConfig)
        ) {
          continue;
        }

        if ("error" in price) {
          failures.push({
            modelId: providerConfig.id,
            provider: ApiProvider.OPENAI_TTS,
            reason: `Voice "${providerConfig.providerModel}": ${price.error}`,
          });
          continue;
        }

        updates.push({
          modelId: providerConfig.id,
          name: def.name,
          provider: ApiProvider.OPENAI_TTS,
          field: "creditCostPerCharacter",
          value: this.usdToCredits(price.usd / 1_000_000),
          source: price.source,
          providerModel: providerConfig.providerModel,
        });
      }
    }

    return {
      provider: this.providerName,
      modelsFound: "error" in price ? 0 : 1,
      modelsUpdated: updates.length,
      updates,
      failures,
      ...("error" in price
        ? { error: price.error, failedApiProviders: [ApiProvider.OPENAI_TTS] }
        : {}),
    };
  }
}
