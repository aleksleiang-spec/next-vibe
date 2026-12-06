/**
 * Net margin per provider (Max 2026-12-06: always >= 30% net profit on every
 * provider). provider-margin.test.ts fails when any provider drops below the
 * target, so a markup, settlement or funding change that breaks the rule
 * cannot ship unnoticed.
 *
 *   revenue per listed tariff USD = settlement x funding x (1 + markup)
 *                                   x net cash per paid credit / credit value
 *   cost per listed tariff USD    = measured wallet cash per tariff USD
 *   net margin                    = 1 - cost / revenue
 *
 * Net cash per paid credit is $0.008909 per $0.01 credit: the 30-day payment
 * mix ending 2026-12-04 after Whop/NOWPayments fees and plan bonus credits
 * (a 10.91% haircut; dbc0fbc033, scratchpad/agy/margin-1205/REPORT.md). The
 * 1.6035x markup is exactly what turns that into 30% at 1:1 provider cost.
 *
 * Wallet evidence comes from finance_provider_snapshots (balance deltas or
 * usage counters on hours without top-ups) against the ledger's recorded
 * upstream/fallback cost for the same hours. Providers without evidence are
 * assumed to debit exactly their tariff times their funding factor.
 */

import {
  CREDIT_VALUE_USD,
  STANDARD_MARKUP_PERCENTAGE,
} from "@/products/constants";

import {
  ApiProvider,
  getProviderFundingFactor,
  getProviderSettlementFactor,
} from "./models";

export const TARGET_NET_MARGIN = 0.3;

/** Net cash per paid credit after payment fees and plan bonus credits (USD). */
export const PAID_NET_CASH_PER_CREDIT_USD = 0.008909;

export interface ProviderWalletEvidence {
  /** Real cash the provider costs per USD of its listed tariff (funding fees included). */
  readonly cashPerTariffUsd: number;
  readonly source: string;
}

export const PROVIDER_WALLET_EVIDENCE: Readonly<
  Partial<Record<ApiProvider, ProviderWalletEvidence>>
> = {
  [ApiProvider.OPENUNCENSORED]: {
    // Ledger recorded tariff x 1.065; the wallet debited 1.120x that.
    cashPerTariffUsd: 1.065 * 1.12,
    source:
      "balance delta $52.06 vs ledger $46.49 at the 1.065 factor, 42 clean hours 2026-12-04 13:00..12-06 13:00 UTC (margin-1205: 1.109x over 27 h)",
  },
  [ApiProvider.OPENROUTER]: {
    cashPerTariffUsd: 1.134,
    source:
      "1.134x funding fee; chat and image usage match the key counter (margin-1205). xAI moderation-rejected video jobs are billed by OpenRouter (verified per job id via /generation) and priced per route by PROVIDER_FAILED_JOB_FACTORS (models.ts)",
  },
  [ApiProvider.MODELSLAB]: {
    cashPerTariffUsd: 1,
    source:
      "every ModelsLab job 2026-11-26..12-06 matched its listed price in its wallet hour (MEDIA_MODEL_COST_EVIDENCE); the residual 0.4% over the window is wallet rounding and hour-boundary timing",
  },
  [ApiProvider.NANO_GPT]: {
    cashPerTariffUsd: 0.999,
    source:
      "balance delta $28.19 vs ledger $28.21, 43 clean hours 2026-12-04 13:00..12-06 13:00 UTC",
  },
  [ApiProvider.VENICE_AI]: {
    cashPerTariffUsd: 1.0046,
    source:
      "balance delta $19.72 vs ledger $19.63, 30 clean hours 2026-12-04 13:00..12-05 21:00 UTC",
  },
  [ApiProvider.UNCENSORED_AI]: {
    cashPerTariffUsd: 1.019,
    source:
      "usage counter $80.20 vs ledger $78.70, 115 hours 2026-12-01 16:00..12-06 13:00 UTC (48 h: 1.0095x)",
  },
  [ApiProvider.EDEN_AI_TTS]: {
    cashPerTariffUsd: 1,
    source:
      "balance delta $0.88 vs ledger $0.93 (TTS + STT), 48 hours 2026-12-04 13:00..12-06 13:00 UTC",
  },
  [ApiProvider.EDEN_AI_STT]: {
    cashPerTariffUsd: 1,
    source: "shares the Eden AI wallet with TTS (see EDEN_AI_TTS)",
  },
  [ApiProvider.AIMLAPI]: {
    cashPerTariffUsd: 1,
    source:
      "paid trial 2026-12-06: 22 jobs reported usd_spent $7.8025, balance delta $7.8025; the refused clip was not charged. Hand-kept tariff = those per-job charges (scratchpad/providers/trials-1206)",
  },
};

/**
 * Real cash cost of one priced media unit, measured against the provider's
 * wallet (or OpenRouter's per-generation cost), funding fees and
 * provider-billed failed jobs included. media-margin.test.ts prices each one
 * with the live route config and fails below TARGET_NET_MARGIN.
 */
export interface MediaModelCostEvidence {
  readonly modelId: string;
  readonly apiProvider: ApiProvider;
  /** Clip seconds for video; 1 for an image or a music clip. */
  readonly units: number;
  readonly resolution?: string;
  readonly cashUsd: number;
  readonly source: string;
}

/** Venice wallet debit per USD of recorded tariff (see PROVIDER_WALLET_EVIDENCE). */
const VENICE_WALLET_RATIO = 1.0046;

export const MEDIA_MODEL_COST_EVIDENCE: readonly MediaModelCostEvidence[] = [
  {
    modelId: "hailuo-2-3-fast-i2v",
    apiProvider: ApiProvider.MODELSLAB,
    units: 10,
    cashUsd: 0.38,
    source:
      "job 195388186 2026-12-03 06:57 UTC; the $2.40 wallet hour also held 3 undelivered Wan 2.6 Flash jobs ($2.00, fixed in 139ef3b4d4) and 4 z-image images",
  },
  {
    modelId: "ltx-2-pro-t2v",
    apiProvider: ApiProvider.MODELSLAB,
    units: 6,
    cashUsd: 0.42,
    source:
      "job 195047917 2026-12-01 05:57 UTC: wallet $0.42; job 195723609 2026-12-05: $0.89 hour, $0.45 refunded at 08:00",
  },
  {
    modelId: "ltx-2-3-pro-i2v",
    apiProvider: ApiProvider.MODELSLAB,
    units: 6,
    cashUsd: 0.576,
    source:
      "job 195899837 2026-12-06 08:36 UTC: wallet $0.5995 incl. 5 z-image images",
  },
  {
    modelId: "kling-v2-5-turbo-i2v",
    apiProvider: ApiProvider.MODELSLAB,
    units: 5,
    cashUsd: 0.21,
    source:
      "2026-11-26 13:00 and 14:00 UTC wallet hours: 4 clips $0.84, 6 clips $1.26",
  },
  {
    modelId: "kling-v2-5-turbo-t2v",
    apiProvider: ApiProvider.MODELSLAB,
    units: 10,
    cashUsd: 0.42,
    source:
      "job 195547763 2026-12-04 05:15 UTC: wallet $0.4341 incl. 3 z-image images",
  },
  {
    modelId: "kling-3-0-t2v",
    apiProvider: ApiProvider.MODELSLAB,
    units: 5,
    cashUsd: 0.42,
    source: "jobs 194474102 and 194481631 2026-11-27 UTC: wallet $0.42 each",
  },
  {
    modelId: "z-image-base",
    apiProvider: ApiProvider.MODELSLAB,
    units: 1,
    cashUsd: 0.0047,
    source: "2026-11-29..12-04 UTC wallet hours: $0.0047 per image",
  },
  {
    modelId: "z-image-turbo",
    apiProvider: ApiProvider.MODELSLAB,
    units: 1,
    cashUsd: 0.0047,
    source: "2026-12-06 06:00 UTC wallet hour: 18 images + Flux Pro = $0.1446",
  },
  {
    modelId: "flux-pro",
    apiProvider: ApiProvider.MODELSLAB,
    units: 1,
    cashUsd: 0.06,
    source: "2026-11-24, 11-28, 11-29 UTC wallet hours: $0.06 per image",
  },
  {
    modelId: "lyria-3",
    apiProvider: ApiProvider.MODELSLAB,
    units: 1,
    cashUsd: 0.05,
    source: "job 5148930 2026-12-05 21:00 UTC: wallet $0.05",
  },
  {
    modelId: "qwen-edit",
    apiProvider: ApiProvider.VENICE_AI,
    units: 1,
    cashUsd: 0.04 * VENICE_WALLET_RATIO,
    source:
      "Venice wallet hours without chat, 2026-12-02..12-03 UTC (15 edits $0.60, 11 edits $0.44)",
  },
  {
    modelId: "firered-image-edit",
    apiProvider: ApiProvider.VENICE_AI,
    units: 1,
    cashUsd: 0.04 * VENICE_WALLET_RATIO,
    source: "Venice wallet hours 2026-12-02..12-03 UTC: $0.04 per edit",
  },
  {
    modelId: "chroma",
    apiProvider: ApiProvider.VENICE_AI,
    units: 1,
    cashUsd: 0.01 * VENICE_WALLET_RATIO,
    source: "Venice wallet hours 2026-12-01..12-02 UTC (9 images $0.09)",
  },
  {
    modelId: "lustify-v8",
    apiProvider: ApiProvider.VENICE_AI,
    units: 1,
    cashUsd: 0.01 * VENICE_WALLET_RATIO,
    source: "Venice wallet hours 2026-11-29..12-01 UTC: $0.01 per image",
  },
  {
    modelId: "grok-imagine-video-1.5-lite",
    apiProvider: ApiProvider.OPENROUTER,
    units: 5,
    resolution: "720p",
    // $0.03/s reported x card funding fee x 1.43 failed-job share
    cashUsd: 0.15 * 1.134 * 1.43,
    source:
      "OpenRouter /generation: 12 content_filter jobs $3.43 vs $7.94 for 31 delivered clips, 2026-11-29..12-06 UTC",
  },
  {
    modelId: "seedance-2-5-uncensored",
    apiProvider: ApiProvider.AIMLAPI,
    units: 5,
    resolution: "480p",
    cashUsd: 0.5695,
    source:
      "AI/ML API paid trial 2026-12-06: 9 clips usd_spent $0.5695 each, equal to the balance delta; the copyright-refused clip was not charged",
  },
  {
    modelId: "seedance-2-5-uncensored",
    apiProvider: ApiProvider.AIMLAPI,
    units: 5,
    resolution: "720p",
    cashUsd: 1.225,
    source:
      "AI/ML API paid trial 2026-12-06: 720p clip vid720_M2 usd_spent $1.225",
  },
  {
    modelId: "seedance-2-5-flash-uncensored",
    apiProvider: ApiProvider.AIMLAPI,
    units: 5,
    resolution: "480p",
    cashUsd: 0.4200005,
    source:
      "AI/ML API 2026-12-06: 3 trial clips + the recorded fixture clip mbO0VVB1IkBUNXUKLhZTB, usd_spent $0.4200005 each",
  },
  {
    modelId: "seedream-5.5-uncensored",
    apiProvider: ApiProvider.AIMLAPI,
    units: 1,
    cashUsd: 0.024,
    source:
      "AI/ML API 2026-12-06: 8 trial images + the recorded 1920x1088 fixture image, usd_spent $0.024 each",
  },
];

/** Revenue (net cash) the platform keeps per USD of listed provider tariff. */
export function revenuePerTariffUsd(apiProvider: ApiProvider): number {
  return (
    (getProviderSettlementFactor(apiProvider) *
      getProviderFundingFactor(apiProvider) *
      (1 + STANDARD_MARKUP_PERCENTAGE) *
      PAID_NET_CASH_PER_CREDIT_USD) /
    CREDIT_VALUE_USD
  );
}

/** Net margin on paid usage served by one provider. */
export function providerNetMargin(apiProvider: ApiProvider): number {
  const cost =
    PROVIDER_WALLET_EVIDENCE[apiProvider]?.cashPerTariffUsd ??
    getProviderFundingFactor(apiProvider);
  return 1 - cost / revenuePerTariffUsd(apiProvider);
}

/** Every provider whose net margin is below TARGET_NET_MARGIN. */
export function providersBelowMarginTarget(): Array<{
  apiProvider: ApiProvider;
  netMargin: number;
}> {
  return Object.values(ApiProvider)
    .map((apiProvider) => ({
      apiProvider,
      netMargin: providerNetMargin(apiProvider),
    }))
    .filter(({ netMargin }) => netMargin < TARGET_NET_MARGIN);
}
