import {
  type ApiProvider,
  listedTokenRateToCredits,
} from "next-vibe/agent/models/models";
import {
  type TieredTokenRates,
  type TokenRates,
  tokenTariffs,
} from "next-vibe/agent/models/token-tariffs";

type CreditRates = Record<
  `${"input" | "output" | "cache_read" | "cache_write" | "cache_write_1h"}_credits_per_million_tokens`,
  number | null
>;
type CreditTier = CreditRates &
  ({ min_prompt_tokens: number } | { utc_start: number; utc_end: number });

function rate(
  usd: number | undefined,
  apiProvider: ApiProvider,
): number | null {
  return usd === undefined ? null : listedTokenRateToCredits(usd, apiProvider);
}

/** Customer credits per million at the base context tier, before per-request rounding. */
function creditRates(model: TokenRates, apiProvider: ApiProvider): CreditRates {
  return {
    input_credits_per_million_tokens: rate(model.inputTokenCost, apiProvider),
    output_credits_per_million_tokens: rate(model.outputTokenCost, apiProvider),
    cache_read_credits_per_million_tokens: rate(
      model.cacheReadTokenCost,
      apiProvider,
    ),
    cache_write_credits_per_million_tokens: rate(
      model.cacheWriteTokenCost,
      apiProvider,
    ),
    cache_write_1h_credits_per_million_tokens: rate(
      model.cacheWrite1hTokenCost,
      apiProvider,
    ),
  };
}

export function chatTokenPricing(
  model: TieredTokenRates & { apiProvider: ApiProvider },
): CreditRates & { tiers?: CreditTier[] } {
  const tiers = tokenTariffs(model);
  return {
    ...creditRates(model, model.apiProvider),
    ...(tiers.length
      ? {
          tiers: tiers.map((tier) => ({
            ...("minPromptTokens" in tier
              ? { min_prompt_tokens: tier.minPromptTokens }
              : { utc_start: tier.utcStart, utc_end: tier.utcEnd }),
            ...creditRates(tier, model.apiProvider),
          })),
        }
      : {}),
  };
}
