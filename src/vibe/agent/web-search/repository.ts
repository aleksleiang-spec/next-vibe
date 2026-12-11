/**
 * Unified Web Search Repository
 * Dispatches to the user's preferred search provider and normalizes the response
 */

import "server-only";

import { eq } from "drizzle-orm";
import type { ToolExecutionContext } from "next-vibe/core/execution-context";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { db } from "next-vibe/database";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { UserRole } from "next-vibe/identity/roles/enum";
import type { EndpointLogger } from "next-vibe/logger/types";
import { isAgentPlatform, type Platform } from "next-vibe/platforms/platforms";

import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";
import { CreditRepository } from "@/credits/repository";
import { resolveToolChargeCost } from "@/credits/tool-charge-attribution";
import { FEATURE_COSTS } from "@/products/repository-client";

import { chatSettings } from "../chat/settings/db";
import { WEB_SEARCH_ALIAS } from "./constants";
import type { WebSearchGetRequestOutput } from "./definition";
import { mergeDiverseResults, selectSearchEngine } from "./engine-selection";
import { SearchProvider, type SearchProviderValue } from "./enum";
import type { WebSearchT } from "./i18n";
import {
  resolveSearchProviderChain,
  SEARCH_PROVIDER_REGISTRY,
  type SearchProviderConfig,
  type SearchSupplierEvidence,
  type WebSearchResponse,
} from "./provider";

/**
 * Unified Web Search Repository
 */
export class WebSearchRepository {
  private static readonly MAX_QUERY_LENGTH = 400;

  /**
   * Fetch the user's preferred search provider from chat settings.
   * Returns null for public users or if no preference is set.
   */
  private static async getUserSearchProvider(
    user: JwtPayloadType,
    logger: EndpointLogger,
  ): Promise<SearchProviderValue | null> {
    if (user.isPublic) {
      return null;
    }

    try {
      const result = await db
        .select({ searchProvider: chatSettings.searchProvider })
        .from(chatSettings)
        .where(eq(chatSettings.userId, user.id))
        .limit(1);

      return (result[0]?.searchProvider as SearchProviderValue | null) ?? null;
    } catch (error) {
      logger.warn("Failed to fetch user search provider preference", {
        userId: user.id,
        error: error instanceof Error ? error.message : String(error),
      });
      return null;
    }
  }

  /**
   * Search the web using the resolved provider
   */
  static async search(
    data: WebSearchGetRequestOutput,
    user: JwtPayloadType,
    logger: EndpointLogger,
    t: WebSearchT,
    locale: CountryLanguage,
    toolExecutionContext: ToolExecutionContext,
    platform?: Platform,
  ): Promise<ResponseType<WebSearchResponse>> {
    // Validate query
    if (
      !data.query ||
      typeof data.query !== "string" ||
      data.query.trim() === ""
    ) {
      return fail({
        message: t("get.errors.queryEmpty.title"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }

    if (data.query.length > this.MAX_QUERY_LENGTH) {
      return fail({
        message: t("get.errors.queryTooLong.title", {
          maxLength: this.MAX_QUERY_LENGTH,
        }),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }

    // Engine choice: an AI pick is a hint, the user's saved engine wins over it;
    // a human's explicit form choice wins over the saved one.
    const saved = await this.getUserSearchProvider(user, logger);
    const selection = selectSearchEngine({
      requested: data.provider ?? null,
      saved,
      diverse: data.diverse === true,
      agent: platform !== undefined && isAgentPlatform(platform),
    });
    const explicitProvider = selection.provider;
    const preferredProvider = explicitProvider;
    let chain = resolveSearchProviderChain(preferredProvider);

    // A saved preference whose key is missing falls back to AUTO
    if (chain.length === 0 && saved && preferredProvider === saved) {
      chain = resolveSearchProviderChain(SearchProvider.AUTO);
    }

    if (chain.length === 0) {
      if (explicitProvider && explicitProvider !== SearchProvider.AUTO) {
        return fail({
          message: t("get.errors.providerUnavailable.title"),
          errorType: ErrorResponseTypes.BAD_REQUEST,
        });
      }
      const isAdmin = !user.isPublic && user.roles.includes(UserRole.ADMIN);
      return fail({
        message: isAdmin
          ? t("get.errors.noProviderAdmin.title")
          : t("get.errors.noProviderUser.title"),
        errorType: ErrorResponseTypes.BAD_REQUEST,
      });
    }

    const options = {
      maxResults: data.maxResults,
      includeNews: data.includeNews,
      freshness: data.freshness,
    };

    if (selection.diverse) {
      const diverse = await this.searchDiverse(
        data,
        options,
        user,
        logger,
        locale,
        toolExecutionContext,
      );
      if (diverse) {
        return diverse;
      }
    }

    // Failover: on error or empty results continue with the next provider
    // (explicit providers have a chain of one, so no failover there).
    const unsuccessfulAttempts: Array<{
      provider: SearchProviderValue;
      outcome: "empty" | "failed";
      errorKey?: string;
      supplier?: SearchSupplierEvidence;
    }> = [];
    let lastResult: ResponseType<WebSearchResponse> | null = null;
    let lastProvider: SearchProviderValue | null = null;
    for (const [index, providerConfig] of chain.entries()) {
      logger.info("Web search dispatching", {
        provider: providerConfig.id,
        query: data.query.slice(0, 50),
      });

      lastProvider = providerConfig.id;
      let supplier: SearchSupplierEvidence | undefined;
      const result = await providerConfig.search(
        data.query,
        {
          ...options,
          observeSupplier: (evidence) => {
            supplier = evidence;
          },
        },
        logger,
        locale,
        user,
        toolExecutionContext,
      );
      lastResult = result;
      if (
        result.success &&
        (result.data.results.length > 0 || result.data.output?.trim())
      ) {
        break;
      }
      if (!result.success) {
        logger.warn("Web search provider failed", {
          provider: providerConfig.id,
          phases: {
            errorKey: result.errorType.errorKey,
            nextProvider: chain[index + 1]?.id ?? null,
          },
        });
      }
      unsuccessfulAttempts.push(
        result.success
          ? {
              provider: providerConfig.id,
              outcome: "empty",
              ...(supplier && { supplier }),
            }
          : {
              provider: providerConfig.id,
              outcome: "failed",
              errorKey: result.errorType.errorKey,
            },
      );
    }

    const resultCount = lastResult?.success
      ? lastResult.data.results.length
      : 0;
    const hasAnswer =
      lastResult?.success === true && Boolean(lastResult.data.output?.trim());
    if (unsuccessfulAttempts.length > 0) {
      const evidence = {
        provider: lastProvider,
        phases: {
          attempts: unsuccessfulAttempts,
          providerCount: chain.length,
          freshness: options.freshness ?? null,
          includeNews: options.includeNews ?? false,
          maxResults: options.maxResults ?? null,
          resultCount,
          hasAnswer,
        },
      };
      if (resultCount > 0 || hasAnswer) {
        logger.info("Web search recovered through provider fallback", evidence);
      } else {
        logger.error(
          "Web search exhausted providers without results",
          undefined,
          evidence,
        );
      }
    }

    if (lastResult?.success && resultCount > 0) {
      await this.settleCharge(
        user,
        [lastResult.data.usedProvider],
        logger,
        locale,
      );
    }

    return (
      lastResult ??
      fail({
        message: t("get.errors.searchFailed.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      })
    );
  }

  /**
   * Two independent indexes in parallel (Brave + Mojeek, Yep as stand-in),
   * merged, deduped by URL and interleaved. Returns null when fewer than two
   * independent engines are configured (the normal chain then runs).
   */
  private static async searchDiverse(
    data: WebSearchGetRequestOutput,
    options: {
      maxResults: number | undefined;
      includeNews: boolean | undefined;
      freshness: WebSearchGetRequestOutput["freshness"];
    },
    user: JwtPayloadType,
    logger: EndpointLogger,
    locale: CountryLanguage,
    toolExecutionContext: ToolExecutionContext,
  ): Promise<ResponseType<WebSearchResponse> | null> {
    const independent = resolveSearchProviderChain(SearchProvider.AUTO).filter(
      (p) => p.id !== SearchProvider.KAGI,
    );
    if (independent.length < 2) {
      return null;
    }
    const run = (config: SearchProviderConfig): Promise<DiverseRun> =>
      config
        .search(data.query, options, logger, locale, user, toolExecutionContext)
        .then((response) => ({ config, response }));

    const runs: DiverseRun[] = await Promise.all(
      independent.slice(0, 2).map(run),
    );
    // A failed or empty engine is replaced by the next independent one.
    for (const spare of independent.slice(2)) {
      const failedIndex = runs.findIndex(
        ({ response }) =>
          !response.success || response.data.results.length === 0,
      );
      if (failedIndex < 0) {
        break;
      }
      runs[failedIndex] = await run(spare);
    }
    const served = runs.flatMap((r) =>
      r.response.success && r.response.data.results.length > 0
        ? [{ config: r.config, data: r.response.data }]
        : [],
    );
    if (served.length === 0) {
      return null;
    }
    const merged = mergeDiverseResults(
      served.map((s) => s.data.results),
      (data.maxResults ?? 5) * served.length,
    );
    await this.settleCharge(
      user,
      served.map((s) => s.config.id),
      logger,
      locale,
    );
    return success({
      usedProvider: served[0].config.id,
      output: `Diverse mode: merged results from ${served.map((s) => s.config.creditAttribution.label).join(" and ")}.`,
      results: merged,
    });
  }

  /**
   * The endpoint pre-charges one Brave-priced search. The first served engine
   * keeps that row (re-stamped to it after the handler); pay the difference
   * when it costs more, and every additional engine in full, attributed to the
   * engine that actually ran. Best effort: a refusal here never fails a search
   * that already returned results.
   */
  private static async settleCharge(
    user: JwtPayloadType,
    served: readonly SearchProviderValue[],
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<void> {
    const tCredits = creditsScopedTranslation.scopedT(locale).t;
    for (const [index, providerId] of served.entries()) {
      const config = SEARCH_PROVIDER_REGISTRY[providerId];
      if (!config) {
        continue;
      }
      const owed =
        index === 0
          ? Math.max(0, config.creditCost - FEATURE_COSTS.BRAVE_SEARCH)
          : config.creditCost;
      if (owed <= 0) {
        continue;
      }
      const billedCredits = Math.round(owed * 100) / 100;
      const result = await CreditRepository.deductCreditsForFeature(
        user,
        billedCredits,
        WEB_SEARCH_ALIAS,
        logger,
        tCredits,
        locale,
        config.creditAttribution,
        resolveToolChargeCost(config.creditAttribution, billedCredits),
      );
      if (!result.success) {
        logger.warn("Web search settlement charge refused", {
          provider: providerId,
          owed,
          errorKey: result.errorType.errorKey,
        });
      }
    }
  }
}

interface DiverseRun {
  config: SearchProviderConfig;
  response: ResponseType<WebSearchResponse>;
}
