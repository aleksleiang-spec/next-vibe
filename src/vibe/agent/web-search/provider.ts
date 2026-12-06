/**
 * Search Provider Abstraction
 * Typesafe registry for web search providers with normalized response shape
 */

import "server-only";

import type { ToolExecutionContext } from "next-vibe/core/execution-context";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";

import {
  TOOL_COST_PROVIDERS,
  type ToolChargeAttribution,
} from "@/credits/tool-cost-providers";
import { FEATURE_COSTS } from "@/products/repository-client";

import { agentPublicFlags } from "../env";
import { SearchProvider, type SearchProviderValue } from "./enum";

/**
 * Normalized search result - common shape across all providers
 */
export interface WebSearchResult {
  title: string;
  url: string;
  snippet: string;
  age?: string;
  source?: string;
}

/**
 * Unified response from any search provider
 */
export interface WebSearchResponse {
  usedProvider: SearchProviderValue;
  /** AI-generated answer (provider-specific, e.g. Kagi FastGPT) */
  output?: string;
  results: WebSearchResult[];
}

/**
 * Options passed from the unified endpoint to a provider adapter
 */
export interface WebSearchOptions {
  maxResults?: number;
  includeNews?: boolean;
  freshness?: "past_day" | "past_week" | "past_month" | "past_year";
  observeSupplier?: (evidence: SearchSupplierEvidence) => void;
}

export type SearchSupplierEvidence = {
  status: number;
  resultSectionPresent: boolean;
  suppliedCount: number;
  acceptedCount: number;
};

/**
 * Provider adapter contract - each provider implements this
 */
export interface SearchProviderConfig {
  id: SearchProviderValue;
  creditAttribution: ToolChargeAttribution;
  isAvailable: () => boolean;
  creditCost: number;
  search: (
    query: string,
    options: WebSearchOptions,
    logger: EndpointLogger,
    locale: CountryLanguage,
    user: JwtPayloadType,
    toolExecutionContext: ToolExecutionContext,
  ) => Promise<ResponseType<WebSearchResponse>>;
}

/**
 * Brave Search adapter
 */
const braveProvider: SearchProviderConfig = {
  id: SearchProvider.BRAVE,
  creditAttribution: TOOL_COST_PROVIDERS.BRAVE,
  isAvailable: (): boolean => agentPublicFlags.NEXT_PUBLIC_AGENT_BRAVE_SEARCH,
  creditCost: FEATURE_COSTS.BRAVE_SEARCH,
  search: async (
    query,
    options,
    logger,
    locale,
    user,
    toolExecutionContext,
  ) => {
    const { BraveSearchRepository } = await import("./brave/repository");
    const { scopedTranslation } = await import("./brave/i18n");
    const { t } = scopedTranslation.scopedT(locale);

    const result = await BraveSearchRepository.search(
      query,
      {
        maxResults: options.maxResults,
        includeNews: options.includeNews,
        freshness: options.freshness,
        observeSupplier: options.observeSupplier,
      },
      logger,
      t,
      user,
      toolExecutionContext,
    );

    if (!result.success) {
      return result;
    }

    return success({
      usedProvider: SearchProvider.BRAVE,
      results: result.data.results,
    });
  },
};

/**
 * Mojeek Search adapter
 */
const mojeekProvider: SearchProviderConfig = {
  id: SearchProvider.MOJEEK,
  creditAttribution: TOOL_COST_PROVIDERS.MOJEEK,
  isAvailable: (): boolean => agentPublicFlags.NEXT_PUBLIC_AGENT_MOJEEK_SEARCH,
  creditCost: FEATURE_COSTS.MOJEEK_SEARCH,
  search: async (
    query,
    options,
    logger,
    locale,
    user,
    toolExecutionContext,
  ) => {
    const { MojeekSearchRepository } = await import("./mojeek/repository");
    const { scopedTranslation } = await import("./mojeek/i18n");
    const { t } = scopedTranslation.scopedT(locale);

    const result = await MojeekSearchRepository.search(
      query,
      {
        maxResults: options.maxResults,
        freshness: options.freshness,
        observeSupplier: options.observeSupplier,
      },
      logger,
      t,
      user,
      toolExecutionContext,
    );

    if (!result.success) {
      return result;
    }

    return success({
      usedProvider: SearchProvider.MOJEEK,
      results: result.data.results,
    });
  },
};

/**
 * Yep Search adapter
 */
const yepProvider: SearchProviderConfig = {
  id: SearchProvider.YEP,
  creditAttribution: TOOL_COST_PROVIDERS.YEP,
  isAvailable: (): boolean => agentPublicFlags.NEXT_PUBLIC_AGENT_YEP_SEARCH,
  creditCost: FEATURE_COSTS.YEP_SEARCH,
  search: async (
    query,
    options,
    logger,
    locale,
    user,
    toolExecutionContext,
  ) => {
    const { YepSearchRepository } = await import("./yep/repository");
    const { scopedTranslation } = await import("./yep/i18n");
    const { t } = scopedTranslation.scopedT(locale);

    const result = await YepSearchRepository.search(
      query,
      {
        maxResults: options.maxResults,
        freshness: options.freshness,
        observeSupplier: options.observeSupplier,
      },
      logger,
      t,
      user,
      toolExecutionContext,
    );

    if (!result.success) {
      return result;
    }

    return success({
      usedProvider: SearchProvider.YEP,
      results: result.data.results,
    });
  },
};

/**
 * Kagi FastGPT adapter
 */
const kagiProvider: SearchProviderConfig = {
  id: SearchProvider.KAGI,
  creditAttribution: TOOL_COST_PROVIDERS.KAGI,
  isAvailable: (): boolean => agentPublicFlags.NEXT_PUBLIC_AGENT_KAGI_SEARCH,
  creditCost: FEATURE_COSTS.KAGI_SEARCH,
  search: async (
    query,
    options,
    logger,
    locale,
    user,
    toolExecutionContext,
  ) => {
    void options; // Kagi doesn't support maxResults/freshness/includeNews
    const { KagiSearchRepository } = await import("./kagi/repository");
    const { scopedTranslation } = await import("./kagi/i18n");
    const { t } = scopedTranslation.scopedT(locale);

    const result = await KagiSearchRepository.search(
      { query },
      logger,
      t,
      user,
      toolExecutionContext,
    );

    if (!result.success) {
      return result;
    }

    return success({
      usedProvider: SearchProvider.KAGI,
      output: result.data.output,
      results: result.data.references.map((ref) => ({
        title: ref.title,
        url: ref.url,
        snippet: ref.snippet ?? "",
      })),
    });
  },
};

/**
 * Provider registry - typesafe lookup by enum value
 * To add a new provider: add enum value, create adapter, add to registry.
 */
export const SEARCH_PROVIDER_REGISTRY: Partial<
  Record<SearchProviderValue, SearchProviderConfig>
> = {
  [SearchProvider.BRAVE]: braveProvider,
  [SearchProvider.MOJEEK]: mojeekProvider,
  [SearchProvider.YEP]: yepProvider,
  [SearchProvider.KAGI]: kagiProvider,
};

/**
 * AUTO priority list: independent indexes first (Brave, Mojeek, Yep), Kagi
 * last. Providers without a configured key are skipped.
 */
const AUTO_PROVIDER_PRIORITY: readonly SearchProviderConfig[] = [
  braveProvider,
  mojeekProvider,
  yepProvider,
  kagiProvider,
];

/**
 * Ordered failover chain for a provider choice.
 * - AUTO or unset: every available provider in priority order.
 * - Explicit provider: only that provider (empty when its key is missing).
 */
export function resolveSearchProviderChain(
  explicit?: SearchProviderValue | null,
): SearchProviderConfig[] {
  if (!explicit || explicit === SearchProvider.AUTO) {
    return AUTO_PROVIDER_PRIORITY.filter((p) => p.isAvailable());
  }
  const provider = SEARCH_PROVIDER_REGISTRY[explicit];
  return provider?.isAvailable() ? [provider] : [];
}

/**
 * Resolve which provider to use given an explicit choice or auto-detect.
 * Returns the first provider of the chain or null if none available.
 */
export function resolveSearchProvider(
  explicit?: SearchProviderValue | null,
): SearchProviderConfig | null {
  return resolveSearchProviderChain(explicit)[0] ?? null;
}
