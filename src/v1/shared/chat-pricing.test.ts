import { describe, expect, it } from "bun:test";
import { CREDIT_VALUE_USD } from "@/products/constants";
import { ProductIds, productsRepository } from "@/products/repository-client";
import {
  ApiProvider,
  calculateCreditCost,
  upstreamCostToCredits,
} from "next-vibe/agent/models/models";

import { chatTokenPricing } from "./chat-pricing";

describe("fee-adjusted chat rates", () => {
  it("redeems a USD credit pack at the same per-token price that v1 publishes and bills", () => {
    const pack = productsRepository.getProduct(ProductIds.CREDIT_PACK, "en-US", "one_time");
    const option = { apiProvider: ApiProvider.NANO_GPT, inputTokenCost: 1, outputTokenCost: 2 };
    const rate = chatTokenPricing(option).input_credits_per_million_tokens;
    expect(pack.price / pack.credits).toBe(CREDIT_VALUE_USD);
    expect((rate ?? 0) * (pack.price / pack.credits)).toBeCloseTo(1.603523265, 8);
    expect(calculateCreditCost(option, 1_000_000, 0)).toBe(160.36);
  });

  it("quotes the cost of funding OpenRouter in each tier", () => {
    const option = {
      apiProvider: ApiProvider.OPENROUTER,
      inputTokenCost: 1,
      cacheReadTokenCost: 0.1,
      outputTokenCost: 2,
      pricingTiers: [{ minPromptTokens: 1_000_000, inputTokenCost: 2 }],
    };
    const pricing = chatTokenPricing(option);
    expect(pricing.input_credits_per_million_tokens).toBeCloseTo(181.839538, 6);
    expect(pricing.cache_read_credits_per_million_tokens).toBeCloseTo(
      18.183954,
      6,
    );
    expect(pricing.tiers?.[0]?.input_credits_per_million_tokens).toBeCloseTo(
      363.679076502,
      6,
    );
    expect(calculateCreditCost(option, 1_000_000, 0)).toBe(363.68);
    expect(upstreamCostToCredits(1, option.apiProvider)).toBe(181.9);
  });

  it("uses the OpenUncensored settlement factor only on listed rates", () => {
    const option = {
      apiProvider: ApiProvider.OPENUNCENSORED,
      inputTokenCost: 1,
      outputTokenCost: 2,
    };
    const pricing = chatTokenPricing(option);
    expect(pricing.input_credits_per_million_tokens).toBeCloseTo(192.4227918, 6);
    expect(calculateCreditCost(option, 1_000_000, 0)).toBe(192.43);
    expect(upstreamCostToCredits(1, option.apiProvider)).toBe(160.4);
  });
});
