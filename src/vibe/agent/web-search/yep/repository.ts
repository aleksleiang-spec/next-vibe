/**
 * Yep Search Repository
 * Static implementation with Yep Search API support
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
import { z } from "zod";

import { createFixtureFetch } from "../../ai-stream/testing/fetch-cache";
import { agentEnv } from "../../env";
import { PROVIDER_SETUP_INSTRUCTIONS } from "../../env-availability";
import { SearchProvider } from "../enum";
import type { WebSearchOptions } from "../provider";
import { type RawSearchResultAge, readSearchResultAge } from "../result-age";
import type { YepSearchGetResponseOutput } from "./definition";
import type { YepT } from "./i18n";

interface YepSearchResult {
  title: string;
  url: string;
  snippet: string;
  age?: string;
  source?: string;
}
interface YepApiResult {
  rank?: number;
  fields?: {
    url?: string | null;
    title?: string | null;
    description?: string | null;
    highlights?: string[] | null;
    publish_time?: RawSearchResultAge;
    site_name?: string | null;
  };
}
interface YepApiResponse {
  results?: YepApiResult[];
}
interface YepSearchConfig {
  maxResults?: number;
  freshness?: "past_day" | "past_week" | "past_month" | "past_year";
  observeSupplier?: WebSearchOptions["observeSupplier"];
}

/**
 * Yep Search Repository Implementation
 */
export class YepSearchRepository {
  private static readonly TIMEOUT = 10000; // 10 seconds
  private static readonly MAX_QUERY_LENGTH = 400;
  private static readonly DEFAULT_MAX_RESULTS = 5;
  private static readonly API_URL = "https://platform.yep.com/api/v1/search";
  private static readonly FAILURE_SCHEMA = z.object({
    reason: z
      .enum([
        "malformed_request",
        "authentication_required",
        "permission_denied",
        "api_key_name_invalid",
        "spend_policy_invalid",
        "rate_policy_invalid",
        "resource_not_found",
        "state_conflict",
        "insufficient_funds",
        "spend_limit_exceeded",
        "rate_limit_exceeded",
        "dependency_unavailable",
        "internal_failure",
      ])
      .nullish()
      .catch(null),
    request_id: z.uuid().nullish().catch(null),
    validation: z
      .object({
        issues: z.array(z.object({ path: z.string() })).max(8),
        truncated: z.boolean(),
      })
      .transform((value) => ({ shape: "structured", ...value }))
      .or(
        z
          .null()
          .transform(() => ({ shape: "null", issues: [], truncated: null })),
      )
      .optional()
      .catch({ shape: "unrecognized", issues: [], truncated: null }),
  });

  /**
   * Search the web with Yep Search API
   */
  static async search(
    query: string,
    options: {
      maxResults?: number;
      freshness?: "past_day" | "past_week" | "past_month" | "past_year";
      observeSupplier?: WebSearchOptions["observeSupplier"];
    },
    logger: EndpointLogger,
    t: YepT,
    user: JwtPayloadType,
    toolExecutionContext: ToolExecutionContext,
  ): Promise<ResponseType<YepSearchGetResponseOutput>> {
    // Guard: key not configured
    if (!agentEnv.YEP_API_KEY) {
      const { envKey, url, label } = PROVIDER_SETUP_INSTRUCTIONS.yepSearch;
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

    const config: YepSearchConfig = {
      maxResults: options.maxResults,
      freshness: options.freshness,
      observeSupplier: options.observeSupplier,
    };

    const fetchResult = await this.fetchResults(
      query,
      config,
      agentEnv.YEP_API_KEY,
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
   * Build the Yep POST body. No safe-search filter is sent (adult content
   * is not excluded). Freshness becomes a `publish_time` filter.
   */
  static buildRequestBody(
    query: string,
    config: YepSearchConfig,
    now: Date = new Date(),
  ): Record<string, string | number | string[]> {
    const body: Record<string, string | number | string[]> = {
      query,
      limit: config.maxResults ?? this.DEFAULT_MAX_RESULTS,
      select: [
        "url",
        "title",
        "description",
        "highlights",
        "publish_time",
        "site_name",
      ],
    };

    if (config.freshness) {
      const days: Record<string, number> = {
        past_day: 1,
        past_week: 7,
        past_month: 30,
        past_year: 365,
      };
      const since = new Date(
        now.getTime() - (days[config.freshness] ?? 365) * 24 * 60 * 60 * 1000,
      );
      body.filter = `@publish_time >= "${since.toISOString().slice(0, 10)}"`;
    }

    return body;
  }

  /**
   * Fetch results from Yep Search API
   */
  static async fetchResults(
    query: string,
    config: YepSearchConfig,
    apiKey: string,
    logger: EndpointLogger,
    t: YepT,
    fetchImpl: typeof globalThis.fetch,
  ): Promise<ResponseType<{ results: YepSearchResult[] }>> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, this.TIMEOUT);

    try {
      const response = await fetchImpl(this.API_URL, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(this.buildRequestBody(query, config)),
        signal: controller.signal,
      });

      if (!response.ok) {
        const reported = await this.readFailure(response);
        const requestId = z
          .uuid()
          .safeParse(response.headers.get("x-request-id"));
        const retryAfter = response.headers.get("retry-after");
        logger.error("Yep Search API error", {
          status: response.status,
          phases: {
            upstreamRequestId: requestId.data ?? reported?.request_id ?? null,
            reason: reported?.reason ?? null,
            validationFields:
              reported?.validation?.issues.map(({ path }) =>
                /^\/(?:query|limit|filter|lang|ranking|max_results_per_domain|select)(?:\/\d{1,2})?$/.test(
                  path,
                )
                  ? path
                  : path === ""
                    ? "body"
                    : "other",
              ) ?? [],
            validationTruncated: reported?.validation?.truncated ?? null,
            validationShape: reported
              ? (reported.validation?.shape ?? "omitted")
              : "unreadable",
            retryAfterSeconds:
              retryAfter && /^\d{1,9}$/.test(retryAfter)
                ? Number(retryAfter)
                : null,
            queryLength: query.length,
            ...(reported?.reason === "malformed_request" && {
              queryUtf8Bytes: Buffer.byteLength(query),
              queryHasOuterWhitespace: query.trim() !== query,
              queryHasControlCharacters: /\p{Cc}/u.test(query),
            }),
            maxResults: config.maxResults ?? this.DEFAULT_MAX_RESULTS,
            freshness: config.freshness ?? null,
          },
        });
        return fail({
          message: t("get.errors.searchFailed.title"),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }

      const data = (await response.json()) as YepApiResponse;
      const results = this.parseResults(data, logger);
      config.observeSupplier?.({
        status: response.status,
        resultSectionPresent: Array.isArray(data.results),
        suppliedCount: data.results?.length ?? 0,
        acceptedCount: results.length,
      });
      return success({ results });
    } catch (error) {
      const isTimeout = error instanceof Error && error.name === "AbortError";
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      logger.error("Yep Search fetch error", { error: errorMessage });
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
    } finally {
      clearTimeout(timeoutId);
    }
  }

  private static async readFailure(
    response: Response,
  ): Promise<z.output<typeof YepSearchRepository.FAILURE_SCHEMA> | undefined> {
    const reader = response.body?.getReader();
    if (!reader) {
      return undefined;
    }
    const decoder = new TextDecoder();
    let bytes = 0;
    let body = "";
    try {
      for (;;) {
        const next = await reader.read();
        if (next.done) {
          return this.FAILURE_SCHEMA.safeParse(
            JSON.parse(body + decoder.decode()),
          ).data;
        }
        bytes += next.value.byteLength;
        if (bytes > 16_384) {
          return undefined;
        }
        body += decoder.decode(next.value, { stream: true });
      }
    } catch {
      return undefined;
    } finally {
      void reader.cancel().catch(() => undefined);
      reader.releaseLock();
    }
  }

  /**
   * Parse and normalize API results
   */
  static parseResults(
    data: YepApiResponse,
    logger: EndpointLogger,
  ): YepSearchResult[] {
    const results: YepSearchResult[] = [];
    for (const result of data.results ?? []) {
      const fields = result.fields;
      if (!fields?.url) {
        continue;
      }
      const snippet =
        fields.description ?? fields.highlights?.join(" ... ") ?? "";
      results.push({
        title: this.sanitizeText(fields.title ?? fields.url),
        url: fields.url,
        snippet: this.sanitizeText(snippet),
        age: readSearchResultAge(
          fields.publish_time,
          logger,
          SearchProvider.YEP,
          "publish_time",
        ),
        source: fields.site_name ?? undefined,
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
