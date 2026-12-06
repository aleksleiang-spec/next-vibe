/**
 * Cost-basis floors from the 2026-12-03 upstream price audit.
 *
 * Listed token prices drive pre-flight credit gates, the OpenRouter fallback
 * charge when a stream ends without a reported cost, displayed prices and
 * route choice. A listed price below the provider's real tariff undercharges
 * every one of those paths, so the audited upstream prices are pinned as
 * floors here (a later price drop may go lower only by updating the floor
 * with its source). Pure catalogue tests, no network.
 */

import { describe, expect, it } from "bun:test";

import { ApiProvider, getProviderPrice } from "../models/models";
import { chatModelDefinitions, ChatModelId } from "./models";

type Route = (typeof chatModelDefinitions)[ChatModelId]["providers"][number];

function route(
  modelId: ChatModelId,
  apiProvider: ApiProvider,
  providerModel: string,
): Route | undefined {
  return chatModelDefinitions[modelId].providers.find(
    (p) => p.apiProvider === apiProvider && p.providerModel === providerModel,
  );
}

interface Floor {
  modelId: ChatModelId;
  apiProvider: ApiProvider;
  providerModel: string;
  input: number;
  output: number;
  /** Long-context tier floor (OpenRouter "overrides"). */
  tier?: { minPromptTokens: number; input: number; output: number };
}

// https://openrouter.ai/api/v1/models and
// https://api.openuncensored.com/v1/models/<id>, read 2026-12-03.
const FLOORS: Floor[] = [
  // Google's $2 / $10 introductory price ended 2026-11-30.
  {
    modelId: ChatModelId.GEMINI_4_CARBON,
    apiProvider: ApiProvider.OPENROUTER,
    providerModel: "google/gemini-4-carbon",
    input: 4,
    output: 20,
  },
  {
    modelId: ChatModelId.GEMINI_4_ARGON,
    apiProvider: ApiProvider.OPENROUTER,
    providerModel: "google/gemini-4-argon",
    input: 4,
    output: 20,
  },
  {
    modelId: ChatModelId.GPT_5_6_SOL,
    apiProvider: ApiProvider.OPENROUTER,
    providerModel: "openai/gpt-5.6-sol",
    input: 5,
    output: 30,
    tier: { minPromptTokens: 272000, input: 10, output: 45 },
  },
  {
    modelId: ChatModelId.GPT_5_6_SOL_PRO,
    apiProvider: ApiProvider.OPENROUTER,
    providerModel: "openai/gpt-5.6-sol-pro",
    input: 5,
    output: 30,
    tier: { minPromptTokens: 272000, input: 10, output: 45 },
  },
  {
    modelId: ChatModelId.KIMI_K3_1_PRO,
    apiProvider: ApiProvider.OPENROUTER,
    providerModel: "moonshotai/kimi-k3.1-pro",
    // 2026-12-06: Wafer cut output to 8.1 (input 0.253); Relace lists
    // 0.2403 / 8.1523. The listed row keeps the higher rate of each.
    input: 0.253,
    output: 8.1523,
  },
  {
    modelId: ChatModelId.HY_4_FLASH,
    apiProvider: ApiProvider.OPENROUTER,
    providerModel: "tencent/hy4-flash",
    input: 0.07,
    output: 0.281,
  },
  // Cheapest online tool-capable host (redpill); the $0.25 / $1.20 host is offline.
  {
    modelId: ChatModelId.QWEN_3_8_27B_UNCENSORED,
    apiProvider: ApiProvider.OPENUNCENSORED,
    providerModel: "qwen3.8-27b-uncensored",
    input: 0.3,
    output: 1.5,
  },
  // NanoGPT dropped GLM 5.3 Uncensored to $0.55 / $1.40 on 2026-12-01.
  {
    modelId: ChatModelId.GLM_5_3_UNCENSORED,
    apiProvider: ApiProvider.NANO_GPT,
    providerModel: "z-ai/glm-5.3-uncensored",
    input: 0.55,
    output: 1.4,
  },
];

describe("audited upstream cost floors", () => {
  for (const floor of FLOORS) {
    it(`${floor.modelId}/${floor.apiProvider} lists at least the upstream tariff`, () => {
      const r = route(floor.modelId, floor.apiProvider, floor.providerModel);
      expect(r).toBeDefined();
      if (!r) {
        return;
      }
      expect(r.inputTokenCost ?? 0).toBeGreaterThanOrEqual(floor.input);
      expect(r.outputTokenCost ?? 0).toBeGreaterThanOrEqual(floor.output);
      if (floor.tier) {
        const tiers = "pricingTiers" in r ? (r.pricingTiers ?? []) : [];
        const tier = tiers.find(
          (t) =>
            "minPromptTokens" in t &&
            t.minPromptTokens === floor.tier?.minPromptTokens,
        );
        expect(tier?.inputTokenCost ?? 0).toBeGreaterThanOrEqual(
          floor.tier.input,
        );
        expect(tier?.outputTokenCost ?? 0).toBeGreaterThanOrEqual(
          floor.tier.output,
        );
      }
    });
  }
});

describe("unbottled.ai resale routes", () => {
  // A self-hosted instance bills its users from the UNBOTTLED route while
  // unbottled.ai bills that instance at least the direct upstream cost. A
  // route listed below the cheapest direct one sells every turn at a loss.
  for (const modelId of Object.values(ChatModelId)) {
    const def = chatModelDefinitions[modelId];
    if (!def) {
      continue;
    }
    const resale = def.providers.filter(
      (p) => p.apiProvider === ApiProvider.UNBOTTLED,
    );
    const direct = def.providers.filter(
      (p) =>
        p.apiProvider !== ApiProvider.UNBOTTLED &&
        p.adminOnly !== true &&
        typeof p.inputTokenCost === "number",
    );
    if (!resale.length || !direct.length) {
      continue;
    }
    it(`${modelId} resale price covers the cheapest direct route`, () => {
      const cheapest = Math.min(...direct.map(getProviderPrice));
      for (const r of resale) {
        expect(getProviderPrice(r)).toBeGreaterThanOrEqual(cheapest);
      }
    });
  }
});
