/**
 * Per-step token accounting for the StreamLoop.
 *
 * Stateless: the running counters live on the ToolExecutionContextImpl (core state);
 * these static ops read/write them so multi-step billing stays accurate
 * without a per-loop instance.
 */

import "server-only";

import type { JSONValue, ProviderMetadata } from "ai";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import type { EndpointLogger } from "next-vibe/logger/types";

import type { UsageUpstreamCost } from "@/credits/db";
import { CREDIT_VALUE_USD } from "@/products/constants";

import {
  ApiProvider,
  calculateCreditCost,
  calculateTokenCostUsd,
  DEFAULT_ESTIMATED_IMAGE_OUTPUT_TOKENS,
  getProviderSettlementFactor,
  listedCostToCredits,
  type ModelOptionTokenBased,
  upstreamCostToCredits,
} from "../../../models/models";
import { activeTokenRates } from "../../../models/token-tariffs";
import type { ChatModelOption } from "../../models";
import { OPENROUTER_TOKEN_FALLBACK_MULTIPLIER } from "../../providers/openrouter/pricing";
import type { ToolExecutionContextImpl } from "../core/stream";

/** The per-step token counters these ops read and write on the stream context. */
export type TokenCounters = Pick<
  ToolExecutionContextImpl,
  | "tokenUncachedInput"
  | "tokenCachedInput"
  | "tokenCacheWrite"
  | "tokenOutput"
  | "tokenImageOutput"
  | "tokenLastInput"
  | "tokensBilled"
  | "tokenStepCount"
  | "upstreamCostUsd"
  | "upstreamFallbackCostUsd"
  | "upstreamCostSteps"
  | "upstreamCostMissingSteps"
  | "upstreamProvider"
>;

/** One finished step's token usage (full input, cached part included). */
export interface StepTokens {
  inputTokens: number;
  outputTokens: number;
  cachedInputTokens: number;
  cacheWriteTokens: number;
  hourWriteTokens?: number;
  requestStartedAt?: number;
  promptCountKnown?: boolean;
  /** IMAGE part of outputTokens (image-output models). Billed at the model's
   *  imageOutputTokenCost in the token-price fallback. Absent = 0. */
  imageOutputTokens?: number;
}

/** The real upstream cost one step reported, read from provider metadata. */
export interface StepUpstreamCost {
  /** USD, null when the step reported none. */
  costUsd: number | null;
  /** Upstream endpoint that served the step, when reported. */
  provider: string | null;
  /** The provider-metadata usage object as reported (null when absent), for
   *  logging a missing cost. */
  reportedUsage: JSONValue | null;
  /** Upstream fields the NanoGPT adapter saw without a billable cost. */
  nanoGptCostEvidence?: JSONValue;
  /** Provider key carrying this usage, which may differ from the initial route. */
  metadataProvider?: ApiProvider;
}

/** What a turn (or a set of finished steps) is charged. */
export interface TurnCharge {
  credits: number;
  /** Set when the charge is based on the real upstream cost. */
  upstreamCost: UsageUpstreamCost | undefined;
}

/**
 * Providers that report the real charge of a call:
 * OpenRouter (`usage.cost`; it load-balances a model across endpoints up to
 * ~5x pricier than the cheapest one we list), NanoGPT (`usage.cost` /
 * `x_nanogpt_pricing`), Venice (`cost.usd`), OpenUncensored (reported
 * `ou.cost_usd` or final usage at the serving host's tariff) and Uncensored.ai
 * (reported cost if present, otherwise its verified flat request / token
 * tariff). Providers surface it as metadata `{ <apiProvider>: { usage: { cost } } }`.
 * Native agent turns are NOT here: they bill their metered requests at the
 * token price list (core/native-run-meter.ts); the CLI's own cost is evidence.
 */
const UPSTREAM_COST_PROVIDERS: ReadonlySet<ApiProvider> = new Set([
  ApiProvider.OPENROUTER,
  ApiProvider.NANO_GPT,
  ApiProvider.VENICE_AI,
  ApiProvider.OPENUNCENSORED,
  ApiProvider.UNCENSORED_AI,
]);

/** Model shapes the actual-cost rules bill (chat + vision bridge models). */
export type UpstreamBilledModel = ChatModelOption | ModelOptionTokenBased;

/**
 * Models billed by the provider's REAL per-step cost x markup instead of the
 * listed price when the provider reports one (see UPSTREAM_COST_PROVIDERS).
 */
export function billsUpstreamCost(
  modelConfig: Pick<ChatModelOption, "apiProvider">,
): boolean {
  return UPSTREAM_COST_PROVIDERS.has(modelConfig.apiProvider);
}

/**
 * IMAGE output tokens of one step. OpenRouter reports them in the raw usage
 * (`completion_tokens_details.image_tokens`), which the provider package
 * passes through as `usage.raw` but does not map. When the provider gives no
 * split but the step produced an image, ALL its output tokens count as image
 * tokens: the image rate is 4-20x the text rate, so this never bills under
 * the real cost. Clamped to outputTokens.
 */
export function readImageOutputTokens(
  usage: { outputTokens?: number; raw?: JSONValue },
  producedImage: boolean,
): number {
  const outputTokens = Math.max(0, usage.outputTokens ?? 0);
  const raw = usage.raw;
  if (isJsonRecord(raw)) {
    const details = raw.completion_tokens_details;
    if (isJsonRecord(details)) {
      const imageTokens = details.image_tokens;
      if (
        typeof imageTokens === "number" &&
        Number.isFinite(imageTokens) &&
        imageTokens >= 0
      ) {
        return Math.min(imageTokens, outputTokens);
      }
    }
  }
  return producedImage ? outputTokens : 0;
}

const count = (value: JSONValue | undefined): number | undefined =>
  typeof value === "number" && Number.isSafeInteger(value) && value >= 0
    ? value
    : undefined;

/** Cache splits can be absent in SDK mappings even when present on the wire. */
export function readCacheUsage(
  usage: {
    inputTokenDetails?: { cacheReadTokens?: number; cacheWriteTokens?: number };
    cachedInputTokens?: number;
    raw?: JSONValue;
  },
  providerMetadata?: ProviderMetadata,
  hourCacheRequested = false,
): {
  cachedInputTokens: number;
  cacheWriteTokens: number;
  hourWriteTokens: number;
} {
  const raw = isJsonRecord(usage.raw) ? usage.raw : {};
  const details = isJsonRecord(raw.prompt_tokens_details)
    ? raw.prompt_tokens_details
    : {};
  const cacheWriteTokens =
    count(details.cache_write_tokens) ??
    count(raw.cache_creation_input_tokens) ??
    count(providerMetadata?.["claude-code"]?.cacheWriteTokens) ??
    usage.inputTokenDetails?.cacheWriteTokens ??
    0;
  const breakdown = isJsonRecord(raw.cache_creation) ? raw.cache_creation : {};
  const hourWriteTokens =
    count(breakdown.ephemeral_1h_input_tokens) ??
    count(providerMetadata?.["claude-code"]?.hourWriteTokens) ??
    (hourCacheRequested ? cacheWriteTokens : 0);
  return {
    cachedInputTokens:
      count(details.cached_tokens) ??
      count(raw.cache_read_input_tokens) ??
      count(raw.prompt_cache_hit_tokens) ??
      count(raw.cachedContentTokenCount) ??
      usage.inputTokenDetails?.cacheReadTokens ??
      usage.cachedInputTokens ??
      0,
    cacheWriteTokens,
    hourWriteTokens,
  };
}

function isJsonRecord(
  value: JSONValue | undefined,
): value is { readonly [key: string]: JSONValue | undefined } {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** True when any generated file of the step is an image. */
export function producedImageFile(
  files: ReadonlyArray<{ mediaType: string }> | undefined,
): boolean {
  return files?.some((file) => file.mediaType.startsWith("image/")) ?? false;
}

/** Estimated charge of a step cut off before the provider reported usage. */
export interface CutOffStepEstimate {
  credits: number;
  /** Raw USD cost behind `credits` (buffered fallback or flat tariff; 0 for flat-plan Gab). */
  estimatedUsd: number;
  /** Text estimate + the estimated image tokens. */
  completionTokens: number;
  /** IMAGE part of completionTokens. */
  imageOutputTokens: number;
  fallbackPricing?: OpenRouterFallbackPrice;
}

interface OpenRouterFallbackPrice {
  listedUsd: number;
  fallbackUsd: number;
  fallbackMultiplier: number;
  maxInputTokenCost: number | undefined;
}

function tokenCostUsd(model: UpstreamBilledModel, step: StepTokens): number {
  return (
    calculateTokenCostUsd(
      model,
      step.inputTokens,
      step.outputTokens,
      step.cachedInputTokens,
      step.cacheWriteTokens,
      step.imageOutputTokens ?? 0,
      step.hourWriteTokens ?? 0,
      step.requestStartedAt,
      step.promptCountKnown,
    ) * getProviderSettlementFactor(model.apiProvider)
  );
}

function openRouterFallbackPrice(
  model: UpstreamBilledModel,
  step: StepTokens,
  listedUsd: number,
): OpenRouterFallbackPrice | undefined {
  if (
    model.apiProvider !== ApiProvider.OPENROUTER ||
    typeof model.creditCost === "number"
  ) {
    return undefined;
  }
  const rates = activeTokenRates(
    model,
    step.promptCountKnown === false ? undefined : step.inputTokens,
    step.requestStartedAt,
  );
  const listedInput = rates.inputTokenCost ?? 0;
  const inputPremium = Math.max(
    0,
    (model.maxInputTokenCost ?? 0) - listedInput,
  );
  const uncachedInput = Math.max(
    0,
    step.inputTokens - step.cachedInputTokens - step.cacheWriteTokens,
  );
  return {
    listedUsd,
    fallbackUsd: Math.max(
      listedUsd * OPENROUTER_TOKEN_FALLBACK_MULTIPLIER,
      listedUsd + (uncachedInput * inputPremium) / 1_000_000,
    ),
    fallbackMultiplier: OPENROUTER_TOKEN_FALLBACK_MULTIPLIER,
    maxInputTokenCost: model.maxInputTokenCost,
  };
}

/**
 * Credits for an in-flight step that was cut off (user stop, disconnect):
 * no usage arrives, so the prompt and the streamed text are estimated from
 * context. Images the step already delivered never show up in that text
 * estimate, so each adds the model's estimated image tokens, priced at its
 * imageOutputTokenCost (models without one fall back to the output rate).
 */
export function estimateCutOffStepCost(
  modelConfig: ChatModelOption,
  promptTokens: number,
  textCompletionTokens: number,
  imageCount: number,
  requestStartedAt?: number,
): CutOffStepEstimate {
  const imageOutputTokens =
    Math.max(0, imageCount) *
    (modelConfig.estimatedImageOutputTokens ??
      DEFAULT_ESTIMATED_IMAGE_OUTPUT_TOKENS);
  const completionTokens =
    Math.max(0, textCompletionTokens) + imageOutputTokens;
  const step = {
    inputTokens: promptTokens,
    outputTokens: completionTokens,
    cachedInputTokens: 0,
    cacheWriteTokens: 0,
    imageOutputTokens,
    requestStartedAt,
    promptCountKnown: false,
  };
  const listedUsd = tokenCostUsd(modelConfig, step);
  const fallbackPricing = openRouterFallbackPrice(modelConfig, step, listedUsd);
  const estimatedUsd =
    typeof modelConfig.creditCost === "number"
      ? modelConfig.apiProvider === ApiProvider.GAB_AI
        ? 0
        : modelConfig.creditCost * CREDIT_VALUE_USD
      : (fallbackPricing?.fallbackUsd ?? listedUsd);
  return {
    credits:
      typeof modelConfig.creditCost === "number"
        ? calculateCreditCost(modelConfig, 0, 0)
        : fallbackPricing
          ? upstreamCostToCredits(
              fallbackPricing.fallbackUsd,
              modelConfig.apiProvider,
            )
          : listedCostToCredits(listedUsd, modelConfig.apiProvider),
    estimatedUsd,
    completionTokens,
    imageOutputTokens,
    fallbackPricing,
  };
}

/**
 * A step's real upstream usage.cost + serving endpoint from provider metadata
 * under the ApiProvider key. OpenRouter wins when several are present.
 */
export function readStepUpstreamCost(
  providerMetadata: ProviderMetadata | undefined,
): StepUpstreamCost {
  const costKey = [...UPSTREAM_COST_PROVIDERS].find(
    (key) => providerMetadata?.[key]?.usage !== undefined,
  );
  const entry = costKey ? providerMetadata?.[costKey] : undefined;
  const provider =
    typeof entry?.provider === "string" && entry.provider !== ""
      ? entry.provider
      : null;
  const usage = entry?.usage;
  const reportedUsage = usage ?? null;
  if (!isJsonRecord(usage)) {
    const nanoGptCostEvidence =
      providerMetadata?.[ApiProvider.NANO_GPT]?.missingCostEvidence;
    return {
      costUsd: null,
      provider,
      reportedUsage,
      ...(nanoGptCostEvidence === undefined ? {} : { nanoGptCostEvidence }),
    };
  }
  const upstream = isJsonRecord(usage.costDetails)
    ? usage.costDetails.upstreamInferenceCost
    : undefined;
  const costs = [usage.cost, upstream].filter(
    (value): value is number =>
      typeof value === "number" && Number.isFinite(value) && value >= 0,
  );
  return {
    costUsd: costs.length ? Math.max(...costs) : null,
    provider,
    reportedUsage,
    ...(costs.length === 0 && costKey !== undefined
      ? { metadataProvider: costKey }
      : {}),
  };
}

/** Billable token totals in the shape calculateCreditCost expects.
 *  inputTokens is the FULL input: calculateCreditCost subtracts cached itself. */
export type BillableTokens = StepTokens;

/** Accumulates per-step token counts for accurate multi-step credit billing. */
export class TokenAccumulator {
  static accumulate(ctx: TokenCounters, step: StepTokens): void {
    ctx.tokenStepCount += 1;
    if (step.inputTokens > 0) {
      ctx.tokenLastInput = step.inputTokens;
    }
    // Sum uncached input across steps (not raw inputTokens) to avoid counting
    // cached history multiple times — each step re-sends the full prompt.
    ctx.tokenUncachedInput += Math.max(
      0,
      step.inputTokens - step.cachedInputTokens,
    );
    ctx.tokenCachedInput += step.cachedInputTokens;
    ctx.tokenCacheWrite += step.cacheWriteTokens;
    ctx.tokenOutput += step.outputTokens;
    ctx.tokenImageOutput += step.imageOutputTokens ?? 0;
  }

  /**
   * Merge accumulated step data with the SDK's aggregate totals.
   * For models with supportsTools=false, onStepFinish is never registered so
   * accumulators stay at zero — fall back to SDK aggregate (single-step, accurate).
   */
  static finalize(
    ctx: TokenCounters,
    sdk: {
      inputTokens: number;
      outputTokens: number;
      cachedInputTokens: number;
      imageOutputTokens: number;
    },
    providerCacheWriteTokens: number,
  ): {
    inputTokens: number;
    outputTokens: number;
    cachedInputTokens: number;
    uncachedInputTokens: number;
    cacheWriteTokens: number;
    imageOutputTokens: number;
  } {
    // A billed step that reported zero usage (flat-priced providers) still
    // counts as step data: the SDK aggregate would also carry the tokens of
    // empty steps that are deliberately left unbilled.
    const noStepData =
      ctx.tokenStepCount === 0 &&
      ctx.tokenLastInput === 0 &&
      ctx.tokenOutput === 0;
    const cacheWriteTokens =
      ctx.tokenCacheWrite > 0 ? ctx.tokenCacheWrite : providerCacheWriteTokens;
    return noStepData
      ? {
          inputTokens: sdk.inputTokens,
          outputTokens: sdk.outputTokens,
          cachedInputTokens: sdk.cachedInputTokens,
          uncachedInputTokens: Math.max(
            0,
            sdk.inputTokens - sdk.cachedInputTokens,
          ),
          cacheWriteTokens,
          imageOutputTokens: sdk.imageOutputTokens,
        }
      : {
          inputTokens: ctx.tokenLastInput,
          outputTokens: ctx.tokenOutput,
          cachedInputTokens: ctx.tokenCachedInput,
          uncachedInputTokens: ctx.tokenUncachedInput,
          cacheWriteTokens,
          imageOutputTokens: ctx.tokenImageOutput,
        };
  }

  /**
   * Record one finished step's REAL upstream cost (actual-cost models only).
   * A step without a reported cost (stream cut, provider omitted it) falls
   * back to an estimate and logs a warning. Returns the step's credit cost
   * when invoice or tariff accounting applies, for the live usage event.
   */
  static recordUpstreamCost(
    ctx: TokenCounters,
    modelConfig: UpstreamBilledModel,
    step: StepTokens,
    upstream: StepUpstreamCost,
    logger: EndpointLogger,
    completedStep?: {
      finishReason: string | null;
      providerRequestId: string | null;
      deliveredText: boolean;
      deliveredToolCalls: number;
      deliveredFiles: number;
    },
  ): number | undefined {
    const usesInvoice = billsUpstreamCost(modelConfig);
    if (
      !usesInvoice &&
      !modelConfig.pricingTiers?.length &&
      !modelConfig.longContextPricing
    ) {
      return undefined;
    }
    if (usesInvoice && upstream.costUsd !== null) {
      ctx.upstreamCostUsd += upstream.costUsd;
      ctx.upstreamCostSteps += 1;
      if (upstream.provider) {
        ctx.upstreamProvider = upstream.provider;
      }
      return upstreamCostToCredits(upstream.costUsd, modelConfig.apiProvider);
    }
    const usage = isJsonRecord(upstream.reportedUsage)
      ? upstream.reportedUsage
      : undefined;
    const estimatedCost = usage?.estimatedCost;
    const providerEstimate =
      (upstream.metadataProvider === ApiProvider.OPENUNCENSORED ||
        upstream.metadataProvider === ApiProvider.UNCENSORED_AI) &&
      typeof estimatedCost === "number" &&
      Number.isFinite(estimatedCost) &&
      estimatedCost >= 0
        ? estimatedCost
        : undefined;
    const flatCost = modelConfig.creditCost;
    const listedUsd =
      typeof flatCost === "number"
        ? flatCost * CREDIT_VALUE_USD
        : (providerEstimate ?? tokenCostUsd(modelConfig, step));
    const fallbackPricing = openRouterFallbackPrice(
      modelConfig,
      step,
      listedUsd,
    );
    const fallbackUsd = fallbackPricing?.fallbackUsd ?? listedUsd;
    ctx.upstreamFallbackCostUsd += fallbackUsd;
    ctx.upstreamCostMissingSteps += 1;
    const credits =
      typeof flatCost === "number"
        ? calculateCreditCost(modelConfig, 0, 0)
        : fallbackPricing
          ? upstreamCostToCredits(fallbackUsd, modelConfig.apiProvider)
          : listedCostToCredits(fallbackUsd, modelConfig.apiProvider);
    if (!usesInvoice) {
      return credits;
    }
    const hostPriceStatus = usage?.hostPriceStatus;
    const missingHost =
      typeof usage?.missingHost === "string"
        ? usage.missingHost
        : (upstream.provider ?? null);
    const upstreamCostEvidence =
      usage?.estimatedOutput === true && usage?.finishReason === "error"
        ? "stream-error-output-estimated"
        : usage?.estimatedOutput === true
          ? "output-usage-estimated"
          : usage?.usageReported === true && usage.usageComplete === false
            ? "usage-incomplete"
            : typeof hostPriceStatus === "string" && hostPriceStatus !== "found"
              ? hostPriceStatus
              : upstream.reportedUsage === null
                ? "usage-missing"
                : usage?.cost === null
                  ? "cost-null"
                  : usage && "cost" in usage
                    ? "cost-invalid"
                    : "cost-field-missing";
    const isOpenUncensoredEstimate =
      upstream.metadataProvider === ApiProvider.OPENUNCENSORED &&
      providerEstimate !== undefined;
    const billingWarning = isOpenUncensoredEstimate
      ? usage?.usageComplete === false
        ? "[AI Stream] OpenUncensored token usage incomplete - billing estimated usage"
        : "[AI Stream] OpenUncensored host tariff unavailable - billing listed route"
      : "[AI Stream] Upstream cost missing for step - billing fallback price";
    // NanoGPT reported the step's token usage but no dollar cost (prod
    // 2026-12-05/06: pricing.cost null, or no pricing object, with prompt and
    // completion tokens present). The charge is those reported tokens at the
    // model's listed token rates: a complete charge, not a missing one. Only
    // a step without provider usage, or whose billed tokens differ from the
    // reported ones, stays a warning.
    const nanoGptEvidence = isJsonRecord(upstream.nanoGptCostEvidence)
      ? upstream.nanoGptCostEvidence
      : undefined;
    const billedFromReportedUsage =
      !isOpenUncensoredEstimate &&
      typeof flatCost !== "number" &&
      fallbackPricing === undefined &&
      providerEstimate === undefined &&
      nanoGptEvidence?.sawUsage === true &&
      step.outputTokens > 0 &&
      nanoGptEvidence.promptTokens === step.inputTokens &&
      nanoGptEvidence.completionTokens === step.outputTokens;
    const billingEvidence = {
      model: modelConfig.id,
      apiProvider: modelConfig.apiProvider,
      providerModel: modelConfig.providerModel,
      upstreamProvider: upstream.provider,
      missingHost,
      metadataProvider: upstream.metadataProvider,
      ...step,
      ...fallbackPricing,
      fallbackUsd,
      // What the provider DID report, so the next missing cost is diagnosable.
      reportedUsage: upstream.reportedUsage,
      nanoGptCostEvidence: upstream.nanoGptCostEvidence,
      upstreamCostEvidence,
      completedStep,
      fallbackRateEvidence: {
        credits,
        basis:
          typeof flatCost === "number"
            ? "flat"
            : fallbackPricing
              ? "openrouter"
              : providerEstimate === undefined
                ? "listed"
                : "provider-estimate",
        baseUsd: listedUsd,
        reportedCostPresent: usage !== undefined && "cost" in usage,
      },
      // No tokens at all = the step failed upstream before any usage (its
      // error part is logged separately). Flat pricing may omit usage.
      emptyStep: step.inputTokens === 0 && step.outputTokens === 0,
    };
    if (billedFromReportedUsage) {
      logger.info(
        OperationalOutcome.UPSTREAM_COST_FROM_REPORTED_USAGE,
        billingEvidence,
      );
    } else {
      logger.warn(billingWarning, billingEvidence);
    }
    return credits;
  }

  /**
   * What the accumulated finished steps are charged. Actual-cost models with
   * at least one costed step: (real cost + fallback token cost of uncosted
   * steps) x markup, ceil to 0.1 credit. Everything else (other providers,
   * or no step reported a cost at all): fallback token rates or one flat
   * charge per finished request.
   */
  static resolveCharge(
    ctx: TokenCounters,
    modelConfig: UpstreamBilledModel,
    tokens: StepTokens,
  ): TurnCharge {
    if (billsUpstreamCost(modelConfig) && ctx.upstreamCostSteps > 0) {
      return {
        credits: upstreamCostToCredits(
          ctx.upstreamCostUsd + ctx.upstreamFallbackCostUsd,
          modelConfig.apiProvider,
        ),
        upstreamCost: {
          upstreamCostUsd: ctx.upstreamCostUsd,
          fallbackCostUsd: ctx.upstreamFallbackCostUsd,
          upstreamProvider: ctx.upstreamProvider,
          billingBasis:
            ctx.upstreamCostMissingSteps > 0 ? "mixed" : "upstream_cost",
        },
      };
    }
    if (typeof modelConfig.creditCost === "number") {
      // Standalone calls and streams without tools resolve one request
      // without running the step accumulator.
      const requestCount = Math.max(1, ctx.tokenStepCount);
      const fallbackCostUsd =
        modelConfig.apiProvider === ApiProvider.GAB_AI
          ? 0
          : ctx.upstreamCostMissingSteps > 0
            ? ctx.upstreamFallbackCostUsd
            : modelConfig.creditCost * CREDIT_VALUE_USD * requestCount;
      return {
        credits: calculateCreditCost(modelConfig, 0, 0) * requestCount,
        upstreamCost:
          modelConfig.apiProvider === ApiProvider.UNBOTTLED
            ? undefined
            : {
                upstreamCostUsd: 0,
                fallbackCostUsd,
                upstreamProvider: null,
                billingBasis: "token_price",
              },
      };
    }
    if (ctx.upstreamCostMissingSteps > 0) {
      // Tier thresholds and one-hour writes belong to individual calls.
      return {
        credits:
          modelConfig.apiProvider === ApiProvider.OPENROUTER
            ? upstreamCostToCredits(
                ctx.upstreamFallbackCostUsd,
                modelConfig.apiProvider,
              )
            : listedCostToCredits(
                ctx.upstreamFallbackCostUsd,
                modelConfig.apiProvider,
              ),
        upstreamCost:
          modelConfig.apiProvider === ApiProvider.UNBOTTLED
            ? undefined
            : {
                upstreamCostUsd: 0,
                fallbackCostUsd: ctx.upstreamFallbackCostUsd,
                upstreamProvider: null,
                billingBasis: "token_price",
              },
      };
    }
    const credits = calculateCreditCost(
      modelConfig,
      tokens.inputTokens,
      tokens.outputTokens,
      tokens.cachedInputTokens,
      tokens.cacheWriteTokens,
      tokens.imageOutputTokens ?? 0,
      tokens.hourWriteTokens ?? 0,
      tokens.requestStartedAt,
      tokens.promptCountKnown,
    );
    const fallbackCostUsd =
      modelConfig.apiProvider === ApiProvider.UNBOTTLED
        ? 0
        : tokenCostUsd(modelConfig, tokens);
    return {
      credits,
      upstreamCost:
        modelConfig.apiProvider === ApiProvider.UNBOTTLED ||
        !(fallbackCostUsd > 0)
          ? undefined
          : {
              upstreamCostUsd: 0,
              fallbackCostUsd,
              upstreamProvider: null,
              billingBasis: "token_price",
            },
    };
  }

  /**
   * Credits the finished steps of this turn will be charged (not yet
   * deducted: model usage is billed once at turn end). 0 before any step.
   */
  static spentCredits(
    ctx: TokenCounters,
    modelConfig: ChatModelOption,
  ): number {
    if (ctx.tokenStepCount === 0) {
      return 0;
    }
    return TokenAccumulator.resolveCharge(ctx, modelConfig, {
      inputTokens: ctx.tokenUncachedInput + ctx.tokenCachedInput,
      outputTokens: ctx.tokenOutput,
      cachedInputTokens: ctx.tokenCachedInput,
      cacheWriteTokens: ctx.tokenCacheWrite,
      imageOutputTokens: ctx.tokenImageOutput,
    }).credits;
  }

  /**
   * Charge for ONE standalone model call outside the turn loop (compacting,
   * /v1, describe-image/video): same actual-cost rules, with throwaway counters.
   */
  static chargeSingleCall(
    modelConfig: UpstreamBilledModel,
    tokens: StepTokens,
    providerMetadata: ProviderMetadata | undefined,
    logger: EndpointLogger,
  ): TurnCharge {
    const counters: TokenCounters = {
      tokenUncachedInput: 0,
      tokenCachedInput: 0,
      tokenCacheWrite: 0,
      tokenOutput: 0,
      tokenImageOutput: 0,
      tokenLastInput: 0,
      tokensBilled: false,
      tokenStepCount: 0,
      upstreamCostUsd: 0,
      upstreamFallbackCostUsd: 0,
      upstreamCostSteps: 0,
      upstreamCostMissingSteps: 0,
      upstreamProvider: null,
    };
    TokenAccumulator.recordUpstreamCost(
      counters,
      modelConfig,
      tokens,
      readStepUpstreamCost(providerMetadata),
      logger,
    );
    return TokenAccumulator.resolveCharge(counters, modelConfig, tokens);
  }

  /**
   * Billable totals of the steps that already FINISHED, for a turn that ends
   * without complete(): endLoop / approve / wait park-aborts, user stop,
   * client disconnect, superseded, provider error. Those paths used to drop
   * every finished step on the floor (a new thread's first turn ends with
   * rename-thread + endLoop, so it was never billed). null when no step
   * finished or the turn was already billed. Token counts can be all zero for
   * flat-priced requests; resolveCharge still charges them.
   */
  static unbilledCompletedSteps(ctx: TokenCounters): BillableTokens | null {
    if (ctx.tokensBilled) {
      return null;
    }
    if (ctx.tokenStepCount === 0) {
      return null;
    }
    return {
      inputTokens: ctx.tokenUncachedInput + ctx.tokenCachedInput,
      outputTokens: ctx.tokenOutput,
      cachedInputTokens: ctx.tokenCachedInput,
      cacheWriteTokens: ctx.tokenCacheWrite,
      imageOutputTokens: ctx.tokenImageOutput,
    };
  }
}
