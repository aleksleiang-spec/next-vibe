/**
 * Mojeek Search Repository
 * Static implementation with Mojeek Search API support
 */

import "server-only";

import type { ToolExecutionContext } from "next-vibe/core/execution-context";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";

import { createFixtureFetch } from "../../ai-stream/testing/fetch-cache";
import { agentEnv } from "../../env";
import { PROVIDER_SETUP_INSTRUCTIONS } from "../../env-availability";
import { SearchProvider } from "../enum";
import type { WebSearchOptions } from "../provider";
import { type RawSearchResultAge, readSearchResultAge } from "../result-age";
import type { MojeekSearchGetResponseOutput } from "./definition";
import type { MojeekT } from "./i18n";

interface MojeekSearchResult {
  title: string;
  url: string;
  snippet: string;
  age?: string;
  source?: string;
}
interface MojeekApiResult {
  title?: string;
  url?: string;
  desc?: string;
  date?: RawSearchResultAge;
}
interface MojeekApiResponse {
  response?: {
    status?: string;
    results?: MojeekApiResult[];
  };
}
interface MojeekSearchConfig {
  maxResults?: number;
  freshness?: "past_day" | "past_week" | "past_month" | "past_year";
  /** Mojeek `safe`: false = adult content allowed (our default) */
  safe?: boolean;
  observeSupplier?: WebSearchOptions["observeSupplier"];
}

/**
 * Mojeek Search Repository Implementation
 */
export class MojeekSearchRepository {
  private static readonly TIMEOUT = 10000; // 10 seconds
  private static readonly MAX_QUERY_LENGTH = 400;
  private static readonly DEFAULT_MAX_RESULTS = 5;
  private static readonly API_URL = "https://www.mojeek.com/search";
  private static readonly FRESHNESS_API_MAP: Record<string, string> = {
    past_day: "day",
    past_week: "week",
    past_month: "month",
    past_year: "year",
  };

  /**
   * Search the web with Mojeek Search API
   */
  static async search(
    query: string,
    options: {
      maxResults?: number;
      freshness?: "past_day" | "past_week" | "past_month" | "past_year";
      observeSupplier?: WebSearchOptions["observeSupplier"];
    },
    logger: EndpointLogger,
    t: MojeekT,
    user: JwtPayloadType,
    toolExecutionContext: ToolExecutionContext,
  ): Promise<ResponseType<MojeekSearchGetResponseOutput>> {
    // Guard: key not configured
    if (!agentEnv.MOJEEK_API_KEY) {
      const { envKey, url, label } = PROVIDER_SETUP_INSTRUCTIONS.mojeekSearch;
      return fail({
        message: t("get.errors.notConfigured.title", { label, envKey, url }),
        errorType: ErrorResponseTypes.BAD_REQUEST,
      });
    }

    // Validate query
    if (!query || typeof query !== "string" || query.trim() === "") {
      return fail({
        message: t("get.errors.queryEmpty.title"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }

    if (query.length > this.MAX_QUERY_LENGTH) {
      return fail({
        message: t("get.errors.queryTooLong.title", {
          maxLength: this.MAX_QUERY_LENGTH,
        }),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }

    const config: MojeekSearchConfig = {
      maxResults: options.maxResults,
      freshness: options.freshness,
      observeSupplier: options.observeSupplier,
    };

    const fetchResult = await this.fetchResults(
      query,
      config,
      agentEnv.MOJEEK_API_KEY,
      logger,
      t,
      createFixtureFetch(toolExecutionContext, logger),
    );

    if (!fetchResult.success) {
      return fetchResult;
    }

    const toolMessageId = toolExecutionContext?.currentToolMessageId;
    if (toolMessageId && !user.isPublic) {
      const userId = user.id;
      const month = new Date().toISOString().slice(0, 7);
      const slug = `${query
        .toLowerCase()
        .replaceAll(/[^a-z0-9]+/g, "-")
        .replaceAll(/^-|-$/g, "")
        .slice(0, 60)}-${toolMessageId}`;
      void Promise.all([
        import("../../cortex/mounts/searches"),
        import("../../cortex/embeddings/sync-virtual"),
      ])
        .then(([{ readSearchPath }, { syncVirtualNodeToEmbedding }]) => {
          const path = `/searches/${month}/${slug}.md`;
          return readSearchPath(userId, path)
            .then(
              (result) =>
                result &&
                syncVirtualNodeToEmbedding(
                  userId,
                  path,
                  result.content,
                  toolExecutionContext,
                  logger,
                ),
            )
            .catch(() => undefined);
        })
        .catch(() => undefined);
    }

    return success({
      results: fetchResult.data.results,
    });
  }

  /**
   * Build the Mojeek request URL (safe search OFF unless asked otherwise).
   * Mojeek has no `week` since-value: past_week maps to a YYYYMMDD date.
   */
  static buildRequestUrl(
    query: string,
    config: MojeekSearchConfig,
    apiKey: string,
    now: Date = new Date(),
  ): string {
    const params = new URLSearchParams({
      api_key: apiKey,
      q: query,
      fmt: "json",
      t: String(config.maxResults ?? this.DEFAULT_MAX_RESULTS),
      safe: config.safe ? "1" : "0",
      date: "1",
    });

    if (config.freshness) {
      if (config.freshness === "past_week") {
        const since = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        params.append(
          "since",
          since.toISOString().slice(0, 10).replaceAll("-", ""),
        );
      } else {
        params.append(
          "since",
          this.FRESHNESS_API_MAP[config.freshness] ?? "year",
        );
      }
    }

    return `${this.API_URL}?${params}`;
  }

  /**
   * Fetch results from Mojeek Search API
   */
  static async fetchResults(
    query: string,
    config: MojeekSearchConfig,
    apiKey: string,
    logger: EndpointLogger,
    t: MojeekT,
    fetchImpl: typeof globalThis.fetch,
  ): Promise<ResponseType<{ results: MojeekSearchResult[] }>> {
    const url = this.buildRequestUrl(query, config, apiKey);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, this.TIMEOUT);

    try {
      const response = await fetchImpl(url, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        logger.error("Mojeek Search API error", {
          status: response.status,
          statusText: response.statusText,
          query,
        });
        return fail({
          message: t("get.errors.searchFailed.title"),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }

      const data = (await response.json()) as MojeekApiResponse;
      const status = data.response?.status;
      if (status && status !== "OK") {
        logger.error("Mojeek Search API status error", { status, query });
        return fail({
          message: t("get.errors.searchFailed.title"),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }
      const results = this.parseResults(data, logger);
      config.observeSupplier?.({
        status: response.status,
        resultSectionPresent: Array.isArray(data.response?.results),
        suppliedCount: data.response?.results?.length ?? 0,
        acceptedCount: results.length,
      });
      return success({ results });
    } catch (error) {
      clearTimeout(timeoutId);
      const isTimeout = error instanceof Error && error.name === "AbortError";
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      logger.error("Mojeek Search fetch error", { error: errorMessage });
      if (isTimeout) {
        return fail({
          message: t("get.errors.timeout.title"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }
      return fail({
        message: t("get.errors.searchFailed.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Parse and normalize API results
   */
  static parseResults(
    data: MojeekApiResponse,
    logger: EndpointLogger,
  ): MojeekSearchResult[] {
    const results: MojeekSearchResult[] = [];
    for (const result of data.response?.results ?? []) {
      if (!result.url) {
        continue;
      }
      results.push({
        title: this.sanitizeText(result.title ?? result.url),
        url: result.url,
        snippet: this.sanitizeText(result.desc ?? ""),
        age: readSearchResultAge(
          result.date,
          logger,
          SearchProvider.MOJEEK,
          "date",
        ),
      });
    }
    return results;
  }

  /**
   * Sanitize text by removing HTML tags and normalizing whitespace
   */
  private static sanitizeText(text: string): string {
    return text
      .replaceAll(/<[^>]*>/g, "")
      .replaceAll(/\s+/g, " ")
      .trim();
  }
}
