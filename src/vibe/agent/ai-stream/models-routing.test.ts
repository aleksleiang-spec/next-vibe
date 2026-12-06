/**
 * Cheapest-route selection across providers of the same model.
 *
 * A model ("of a kind": one ChatModelId) can be served by several providers
 * (NanoGPT, Venice, OpenUncensored, ...). Every turn must run on the cheapest
 * route whose provider is configured here, so an aggregator that is pricier
 * for a model is skipped and one that is cheaper wins. Route-only providers
 * (OpenUncensored) never become the availability-blind static primary that
 * listed prices and display use. Pure catalogue tests, no network.
 */

import { describe, expect, it } from "bun:test";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";

import type { AgentEnvAvailability } from "../env-availability";
import {
  ApiProvider,
  calculateCreditCost,
  getProviderFundingFactor,
  getProviderPrice,
  isApiProviderAvailable,
  type ModelDefinition,
} from "../models/models";
import {
  chatModelDefinitions,
  ChatModelId,
  chatModelOptionsIndex,
  compareRoutesByPrice,
  compareStaticPrimaryRoutes,
  getChatModelForUser,
  getEffectiveRoutePrice,
  getProviderSettlementFactor,
  PROVIDER_SETTLEMENT_FACTORS,
} from "./models";
import { OPENUNCENSORED_SETTLEMENT_MULTIPLIER } from "./providers/openuncensored-pricing";

type Route = ModelDefinition["providers"][number];

const publicUser: JwtPayloadType = {
  isPublic: true,
  leadId: "00000000-0000-4000-8000-000000000001",
  roles: [UserPermissionRole.PUBLIC],
};

const directOnly: AgentEnvAvailability = {
  openRouter: true,
  claudeCode: false,
  voice: false,
  braveSearch: false,
  mojeekSearch: false,
  yepSearch: false,
  kagiSearch: false,
  anySearch: false,
  uncensoredAI: false,
  freedomGPT: false,
  gabAI: false,
  veniceAI: true,
  nanoGPT: true,
  scrappey: false,
  openAiImages: false,
  openAiStt: false,
  replicate: false,
  falAi: false,
  modelsLab: false,
  edenAiStt: false,
  deepgram: false,
  openAiTts: false,
  edenAiTts: false,
  elevenlabs: false,
  unbottledSystem: false,
  unbottledForce: false,
};

const withOpenUncensored: AgentEnvAvailability = {
  ...directOnly,
  openUncensored: true,
};

const withRefuseless: AgentEnvAvailability = {
  ...directOnly,
  refuseless: true,
};

const withOpenUncensoredAndRefuseless: AgentEnvAvailability = {
  ...directOnly,
  openUncensored: true,
  refuseless: true,
};

const modelsWithOpenUncensored = Object.values(ChatModelId).filter((id) =>
  chatModelDefinitions[id]?.providers.some(
    (route) => route.apiProvider === ApiProvider.OPENUNCENSORED,
  ),
);

const modelsWithRefuseless = Object.values(ChatModelId).filter((id) =>
  chatModelDefinitions[id]?.providers.some(
    (route) => route.apiProvider === ApiProvider.REFUSELESS,
  ),
);

/** The route a public user must get: cheapest configured, first on ties. */
function expectedRoute(
  id: ChatModelId,
  availability: AgentEnvAvailability,
): Route | undefined {
  return chatModelDefinitions[id]?.providers
    .filter(
      (route) =>
        route.adminOnly !== true &&
        isApiProviderAvailable(route.apiProvider, availability),
    )
    .toSorted(compareRoutesByPrice)[0];
}

function route(
  apiProvider: ApiProvider,
  inputTokenCost: number,
  outputTokenCost: number,
): Route {
  return {
    id: ChatModelId.GLM_5_3_UNCENSORED,
    apiProvider,
    providerModel: `${apiProvider}-model`,
    creditCost: calculateCreditCost,
    inputTokenCost,
    outputTokenCost,
  };
}

describe("cheapest route per model", () => {
  it("has OpenUncensored routes to check", () => {
    expect(modelsWithOpenUncensored.length).toBeGreaterThan(0);
  });

  it("picks the cheapest configured route, OpenUncensored included", () => {
    for (const id of modelsWithOpenUncensored) {
      const expected = expectedRoute(id, withOpenUncensored);
      const picked = getChatModelForUser(id, publicUser, withOpenUncensored);
      expect(`${id} ${picked.apiProvider} ${picked.providerModel}`).toBe(
        `${id} ${expected?.apiProvider ?? ""} ${expected?.providerModel ?? ""}`,
      );
    }
  });

  it("prefers OpenUncensored for GLM 5.3 and DeepSeek V4.1 Flash when configured", () => {
    for (const id of [
      ChatModelId.GLM_5_3_UNCENSORED,
      ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED,
    ]) {
      expect(
        getChatModelForUser(id, publicUser, withOpenUncensored).apiProvider,
      ).toBe(ApiProvider.OPENUNCENSORED);
    }
  });

  it("never routes to OpenUncensored without its key", () => {
    for (const id of modelsWithOpenUncensored) {
      const picked = getChatModelForUser(id, publicUser, directOnly);
      expect(picked.apiProvider).not.toBe(ApiProvider.OPENUNCENSORED);
      expect(picked.providerModel).toBe(
        expectedRoute(id, directOnly)?.providerModel ?? "",
      );
    }
  });

  it("static primary (listed price, display) is never a route-only provider", () => {
    for (const id of modelsWithOpenUncensored) {
      expect(chatModelOptionsIndex[id]?.apiProvider).not.toBe(
        ApiProvider.OPENUNCENSORED,
      );
    }
    for (const id of modelsWithRefuseless) {
      expect(chatModelOptionsIndex[id]?.apiProvider).not.toBe(
        ApiProvider.REFUSELESS,
      );
    }
  });

  it("has Refuseless routes and picks them automatically when configured and cheapest", () => {
    expect(modelsWithRefuseless.length).toBeGreaterThan(0);
    let refuselessPicks = 0;
    for (const id of modelsWithRefuseless) {
      const expected = expectedRoute(id, withRefuseless);
      const picked = getChatModelForUser(id, publicUser, withRefuseless);
      expect(`${id} ${picked.apiProvider} ${picked.providerModel}`).toBe(
        `${id} ${expected?.apiProvider ?? ""} ${expected?.providerModel ?? ""}`,
      );
      if (picked.apiProvider === ApiProvider.REFUSELESS) {
        refuselessPicks += 1;
      }
    }
    // A cheaper public route (e.g. NanoGPT GLM 5.3 Uncensored since
    // 2026-12-01) may beat Refuseless; it still wins wherever it is cheapest.
    expect(refuselessPicks).toBeGreaterThan(0);
  });

  it("never routes to Refuseless without its key", () => {
    for (const id of modelsWithRefuseless) {
      const picked = getChatModelForUser(id, publicUser, directOnly);
      expect(picked.apiProvider).not.toBe(ApiProvider.REFUSELESS);
      expect(picked.providerModel).toBe(
        expectedRoute(id, directOnly)?.providerModel ?? "",
      );
    }
  });

  it("prefers NanoGPT over OpenUncensored for Kimi K3.1 Pro and MiMo when settlement factor makes OU pricier", () => {
    const kimi = getChatModelForUser(
      ChatModelId.KIMI_K3_1_PRO_UNCENSORED,
      publicUser,
      withOpenUncensored,
    );
    expect(kimi.apiProvider).toBe(ApiProvider.NANO_GPT);
    expect(kimi.providerModel).toBe("yetalabs/kimi-k3.1-pro-abliterated");

    const mimo = getChatModelForUser(
      ChatModelId.MIMO_V2_6_FLASH_ABLITERATED,
      publicUser,
      withOpenUncensored,
    );
    expect(mimo.apiProvider).toBe(ApiProvider.NANO_GPT);
  });

  it("picks the cheapest settled route when both alternate providers are configured", () => {
    const expected = [
      { id: ChatModelId.GLM_5_3_UNCENSORED, provider: ApiProvider.OPENUNCENSORED },
      { id: ChatModelId.GLM_5_3_FLASH_UNCENSORED, provider: ApiProvider.REFUSELESS },
      { id: ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED, provider: ApiProvider.REFUSELESS },
      // NanoGPT's YetaLabs route dropped to $1.40 / $2.80 (2026-12-06), under Refuseless's $1.50 / $3.
      { id: ChatModelId.KIMI_K3_1_PRO_UNCENSORED, provider: ApiProvider.NANO_GPT },
    ];
    for (const { id, provider } of expected) {
      expect(getChatModelForUser(id, publicUser, withOpenUncensoredAndRefuseless).apiProvider).toBe(provider);
    }
  });
});

describe("route comparators", () => {
  const nano = route(ApiProvider.NANO_GPT, 1.25, 2.25);
  const openRouter = route(ApiProvider.OPENROUTER, 1.2, 2.16);
  // Same effective price as nano once Venice's 1.005 funding factor applies.
  const veniceSame = route(
    ApiProvider.VENICE_AI,
    1.25 / getProviderFundingFactor(ApiProvider.VENICE_AI),
    2.25 / getProviderFundingFactor(ApiProvider.VENICE_AI),
  );
  const ouCheaper = route(ApiProvider.OPENUNCENSORED, 0.39, 1.32);
  const ouPricier = route(ApiProvider.OPENUNCENSORED, 2, 4);
  const ouSame = route(ApiProvider.OPENUNCENSORED, 1.25, 2.25);
  // Listed cheaper than NanoGPT (1.5/3 vs 1.54/3.08), but pricier after settlement.
  const kimiNano = route(ApiProvider.NANO_GPT, 1.54, 3.08);
  const kimiOu = route(ApiProvider.OPENUNCENSORED, 1.5, 3);
  // Effective price matches nano (1.25/2.25) after settlement.
  const ouEffectiveTie = route(
    ApiProvider.OPENUNCENSORED,
    1.25 / OPENUNCENSORED_SETTLEMENT_MULTIPLIER,
    2.25 / OPENUNCENSORED_SETTLEMENT_MULTIPLIER,
  );

  it("applies per-provider settlement factors to effective route price", () => {
    expect(PROVIDER_SETTLEMENT_FACTORS[ApiProvider.OPENUNCENSORED]).toBe(
      OPENUNCENSORED_SETTLEMENT_MULTIPLIER,
    );
    expect(getProviderSettlementFactor(ApiProvider.OPENUNCENSORED)).toBe(
      OPENUNCENSORED_SETTLEMENT_MULTIPLIER,
    );
    expect(getProviderSettlementFactor(ApiProvider.NANO_GPT)).toBe(1);
    expect(getEffectiveRoutePrice(kimiOu)).toBeCloseTo(
      getProviderPrice(kimiOu) * OPENUNCENSORED_SETTLEMENT_MULTIPLIER,
      10,
    );
    expect(getEffectiveRoutePrice(kimiNano)).toBe(getProviderPrice(kimiNano));
  });

  it("compares OpenRouter after its top-up fee", () => {
    expect(getProviderPrice(openRouter)).toBeLessThan(getProviderPrice(nano));
    expect(compareRoutesByPrice(openRouter, nano)).toBeGreaterThan(0);
  });

  it("routing: cheaper effective aggregator first, pricier aggregator last", () => {
    expect([nano, ouCheaper].toSorted(compareRoutesByPrice)[0]).toBe(
      ouCheaper,
    );
    expect([ouPricier, nano].toSorted(compareRoutesByPrice)[0]).toBe(nano);
    expect(getEffectiveRoutePrice(ouCheaper)).toBeLessThan(
      getEffectiveRoutePrice(nano),
    );
  });

  it("routing: settlement multiplier flips OpenUncensored when listed price is within factor", () => {
    expect(getProviderPrice(kimiOu)).toBeLessThan(getProviderPrice(kimiNano));
    expect(getEffectiveRoutePrice(kimiOu)).toBeGreaterThan(
      getEffectiveRoutePrice(kimiNano),
    );
    expect([kimiOu, kimiNano].toSorted(compareRoutesByPrice)[0]).toBe(kimiNano);
    expect([ouSame, nano].toSorted(compareRoutesByPrice)[0]).toBe(nano);
  });

  it("routing: an effective price tie keeps the definition order", () => {
    expect([nano, veniceSame].toSorted(compareRoutesByPrice)[0]).toBe(nano);
    expect([veniceSame, nano].toSorted(compareRoutesByPrice)[0]).toBe(
      veniceSame,
    );
    expect([nano, ouEffectiveTie].toSorted(compareRoutesByPrice)[0]).toBe(nano);
    expect([ouEffectiveTie, nano].toSorted(compareRoutesByPrice)[0]).toBe(
      ouEffectiveTie,
    );
  });

  it("static primary: direct routes before route-only, admin-only last", () => {
    const admin = { ...route(ApiProvider.CLAUDE_CODE, 0, 0), adminOnly: true };
    expect(
      [admin, ouCheaper, nano].toSorted(compareStaticPrimaryRoutes),
    ).toEqual([nano, ouCheaper, admin]);
  });
});
