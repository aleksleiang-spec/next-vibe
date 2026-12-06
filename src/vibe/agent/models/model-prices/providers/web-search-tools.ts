/**
 * Web search tool price fetcher (Brave, Mojeek, Yep, Kagi FastGPT).
 *
 * Each provider's public pricing page is read live and parsed to USD per
 * request. The repository feeds the result into the same diff/update path as
 * model prices (tool-prices.ts), with the same suspect guard.
 *
 * Page formats (2026-11):
 *   Brave:  "$ 5.00 per 1,000 requests" (first plan = Search)
 *   Mojeek: "Business £3 per 1,000 requests" (GBP, converted at GBP_TO_USD)
 *   Yep:    "Balanced $0.004 per completed request"
 *   Kagi:   "1.5¢ per query ($15 USD per 1000 queries) when web_search is enabled"
 */

import "server-only";

import { parseError } from "next-vibe/core/utils/parse-error";
import type { EndpointLogger } from "next-vibe/logger/types";

import { TOOL_COST_PROVIDERS } from "@/credits/tool-cost-providers";
import { GBP_TO_USD } from "@/finance/sources/providers";

import type { ProviderPriceResult, ToolPriceUpdate } from "./base";
import { PriceFetcher } from "./base";

export const BRAVE_PRICING_URL =
  "https://api-dashboard.search.brave.com/documentation/pricing";
export const MOJEEK_PRICING_URL =
  "https://www.mojeek.com/services/search/web-search-api/";
export const YEP_PRICING_URL = "https://platform.yep.com/pricing";
export const KAGI_PRICING_URL = "https://help.kagi.com/kagi/api/fastgpt.html";

function pageText(html: string): string {
  return html
    .replaceAll(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replaceAll(/<[^>]+>/g, " ")
    .replaceAll("&nbsp;", " ")
    .replaceAll("&amp;", "&")
    .replaceAll("&#163;", "£")
    .replaceAll(/\s+/g, " ");
}

function firstNumber(text: string, regex: RegExp): number | undefined {
  const raw = regex.exec(text)?.[1];
  const value = raw === undefined ? NaN : parseFloat(raw.replaceAll(",", ""));
  return Number.isFinite(value) && value > 0 ? value : undefined;
}

/** USD per request, or undefined when the page layout changed. */
export function parseBravePrice(html: string): number | undefined {
  const per1000 = firstNumber(
    pageText(html),
    /\$\s*([\d.,]+)\s*per\s*1,000\s*requests/i,
  );
  return per1000 === undefined ? undefined : per1000 / 1000;
}

export function parseMojeekPrice(html: string): number | undefined {
  const gbpPer1000 = firstNumber(
    pageText(html),
    /Business\s*£\s*([\d.,]+)\s*per\s*1,000\s*requests/i,
  );
  return gbpPer1000 === undefined
    ? undefined
    : (gbpPer1000 * GBP_TO_USD) / 1000;
}

export function parseYepPrice(html: string): number | undefined {
  return firstNumber(
    pageText(html),
    /Balanced\s*\$\s*([\d.]+)\s*per\s*completed\s*request/i,
  );
}

export function parseKagiPrice(html: string): number | undefined {
  const text = pageText(html);
  const per1000 = firstNumber(
    text,
    /\$\s*([\d.,]+)\s*USD\s*per\s*1000\s*queries\)\s*when\s*web_search\s*is\s*enabled/i,
  );
  if (per1000 !== undefined) {
    return per1000 / 1000;
  }
  const cents = firstNumber(text, /([\d.]+)\s*¢\s*per\s*query/i);
  return cents === undefined ? undefined : cents / 100;
}

interface ToolPriceSource {
  toolId: string;
  label: string;
  url: string;
  parse: (html: string) => number | undefined;
}

const SOURCES: readonly ToolPriceSource[] = [
  {
    toolId: TOOL_COST_PROVIDERS.BRAVE.modelId,
    label: "Brave Search",
    url: BRAVE_PRICING_URL,
    parse: parseBravePrice,
  },
  {
    toolId: TOOL_COST_PROVIDERS.MOJEEK.modelId,
    label: "Mojeek",
    url: MOJEEK_PRICING_URL,
    parse: parseMojeekPrice,
  },
  {
    toolId: TOOL_COST_PROVIDERS.YEP.modelId,
    label: "Yep",
    url: YEP_PRICING_URL,
    parse: parseYepPrice,
  },
  {
    toolId: TOOL_COST_PROVIDERS.KAGI.modelId,
    label: "Kagi FastGPT",
    url: KAGI_PRICING_URL,
    parse: parseKagiPrice,
  },
];

export class WebSearchToolPriceFetcher extends PriceFetcher {
  readonly providerName = "web-search-tools";

  async fetch(logger: EndpointLogger): Promise<ProviderPriceResult> {
    const toolPriceUpdates: ToolPriceUpdate[] = [];
    const failures: ProviderPriceResult["failures"] = [];
    const errors: string[] = [];

    await Promise.all(
      SOURCES.map(async (source) => {
        let stage: "response-headers" | "response-body" | "parse-price" =
          "response-headers";
        const evidence = { toolId: source.toolId, source: source.label };
        try {
          // oxlint-disable-next-line restricted/no-raw-fetch -- external API
          const response = await fetch(source.url, {
            headers: {
              "User-Agent": "Mozilla/5.0 (compatible; unbottled-ai/1.0)",
            },
          });
          if (!response.ok) {
            errors.push(
              `${source.label} pricing page returned ${response.status.toString()}`,
            );
            logger.warn("Web search tool price fetch failed", {
              ...evidence,
              failure: "http-status",
              httpStatus: response.status,
            });
            return;
          }
          stage = "response-body";
          const html = await response.text();
          stage = "parse-price";
          const usdPerRequest = source.parse(html);
          if (usdPerRequest === undefined) {
            errors.push(
              `No price parsed from ${source.url} - page layout changed? Update the parser in web-search-tools.ts`,
            );
            logger.warn("Web search tool price fetch failed", {
              ...evidence,
              failure: "price-not-found",
              refusalDetail: {
                responseChars: html.length,
                mentionsBusinessPlan: /\bbusiness\b/i.test(html),
                mentionsGbpAmount: /(?:£|&(?:pound|#163|#x0*a3);)\s*\d/i.test(
                  html,
                ),
                mentionsRequestUnit: /\brequests?\b/i.test(html),
                htmlContentType:
                  response.headers
                    .get("content-type")
                    ?.startsWith("text/html") === true,
              },
            });
            return;
          }
          toolPriceUpdates.push({
            toolId: source.toolId,
            usdPerRequest,
            source: source.url,
          });
        } catch (err) {
          const error = parseError(err);
          errors.push(`${source.label}: ${error.message}`);
          logger.warn("Web search tool price fetch failed", {
            ...evidence,
            failure: stage,
            errorName: error.name,
          });
        }
      }),
    );

    return {
      provider: this.providerName,
      modelsFound: toolPriceUpdates.length,
      modelsUpdated: toolPriceUpdates.length,
      updates: [],
      toolPriceUpdates,
      failures,
      error: errors.length > 0 ? errors.join("; ") : undefined,
    };
  }
}
