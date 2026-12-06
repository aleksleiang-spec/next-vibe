import "server-only";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import type { EndpointLogger } from "next-vibe/logger/types";

import { agentEnv } from "../../env";
import { extractHeaderRequestId } from "../../shared/provider-job-id";
import { scopedTranslation } from "../i18n";

/**
 * AI/ML API (aimlapi.com) image generation, OpenAI format:
 * POST /v1/images/generations -> { data: [{ url }], meta.usage.usd_spent }.
 *
 * Their default size is "2K", billed $0.042; every size up to 2,601,123 px is
 * $0.024 (docs.aimlapi.com, 2026-12-06). So an explicit width x height under
 * that limit is always sent, picked from the requested aspect ratio.
 * `meta.usage.usd_spent` is the real charge (matched the balance delta on
 * every trial image) and goes to the repository as the upstream cost.
 */

const AIMLAPI_IMAGES_URL = "https://api.aimlapi.com/v1/images/generations";

/** ~2.1 MP per ratio, below the 2,601,123 px price step; multiples of 16. */
const SIZE_BY_ASPECT_RATIO: Readonly<
  Record<string, { width: number; height: number }>
> = {
  "1:1": { width: 1440, height: 1440 },
  "16:9": { width: 1920, height: 1088 },
  "9:16": { width: 1088, height: 1920 },
  "4:3": { width: 1600, height: 1200 },
  "3:4": { width: 1200, height: 1600 },
  "3:2": { width: 1776, height: 1184 },
  "2:3": { width: 1184, height: 1776 },
  "21:9": { width: 2240, height: 960 },
};
const DEFAULT_ASPECT_RATIO = "1:1";

/** Explicit size for a ratio; unknown ratios fall back to square. */
export function aimlapiImageSize(aspectRatio: string | undefined): {
  width: number;
  height: number;
} {
  return (
    (aspectRatio ? SIZE_BY_ASPECT_RATIO[aspectRatio] : undefined) ??
    SIZE_BY_ASPECT_RATIO[DEFAULT_ASPECT_RATIO] ?? { width: 1440, height: 1440 }
  );
}

interface AimlapiImageResponse {
  data?: Array<{ url?: string | null; b64_json?: string | null }> | null;
  meta?: {
    usage?: { usd_spent?: number | null; credits_used?: number | null } | null;
  } | null;
  error?: { name?: string; message?: string } | string | null;
  message?: string | string[];
}

function errorTextOf(body: AimlapiImageResponse | null, raw: string): string {
  if (body) {
    if (typeof body.error === "string" && body.error) {
      return body.error;
    }
    if (body.error && typeof body.error === "object" && body.error.message) {
      return body.error.message;
    }
    if (Array.isArray(body.message) && body.message.length > 0) {
      return body.message.join("; ");
    }
    if (typeof body.message === "string" && body.message) {
      return body.message;
    }
  }
  return raw.slice(0, 300);
}

export async function generateWithAimlapi(params: {
  providerModel: string;
  prompt: string;
  aspectRatio?: string;
  onProviderJobId?: (providerJobId: string) => void;
  logger: EndpointLogger;
  locale: CountryLanguage;
  /** Fixture-aware fetch bound once per generation (see createFixtureFetch). */
  fetchImpl: typeof globalThis.fetch;
}): Promise<
  ResponseType<{
    imageUrl: string;
    upstreamCostUsd?: number;
    providerJobId?: string;
    submittedSize?: string;
  }>
> {
  const {
    providerModel,
    prompt,
    aspectRatio,
    onProviderJobId,
    logger,
    locale,
    fetchImpl,
  } = params;
  const { t } = scopedTranslation.scopedT(locale);

  if (!agentEnv.AIMLAPI_API_KEY) {
    return fail({
      message: t("post.errors.notConfigured", {
        label: "AI/ML API",
        envKey: "AIMLAPI_API_KEY",
        url: "https://aimlapi.com/app/keys",
      }),
      errorType: ErrorResponseTypes.BAD_REQUEST,
    });
  }

  const size = aimlapiImageSize(aspectRatio);
  const submittedSize = `${String(size.width)}x${String(size.height)}`;
  logger.debug("[AIMLAPI Images] Generating image", {
    model: providerModel,
    size: submittedSize,
    promptLength: prompt.length,
  });

  try {
    const response = await fetchImpl(AIMLAPI_IMAGES_URL, {
      method: "POST",
      headers: {
        // eslint-disable-next-line i18next/no-literal-string
        Authorization: `Bearer ${agentEnv.AIMLAPI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: providerModel,
        prompt,
        size,
        response_format: "url",
      }),
    });
    const text = await response.text();
    let data: AimlapiImageResponse | null = null;
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
    const providerJobId = extractHeaderRequestId(response.headers, [
      "x-request-id",
      "request-id",
    ]);
    if (providerJobId) {
      onProviderJobId?.(providerJobId);
    }
    if (!response.ok || !data) {
      const detail = `${errorTextOf(data, text)} (HTTP ${String(response.status)})`;
      logger.error("[AIMLAPI Images] API error", {
        status: response.status,
        error: detail.slice(0, 300),
        model: providerModel,
        size: submittedSize,
      });
      return fail({
        message: t("post.errors.externalServiceError", { message: detail }),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }

    const imageUrl = data.data?.find((item) => item.url)?.url ?? undefined;
    if (!imageUrl) {
      logger.error("[AIMLAPI Images] No image URL in response", {
        model: providerModel,
        error: errorTextOf(data, text).slice(0, 300),
      });
      return fail({
        message: t("post.errors.noImageUrl"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
    const spent = data.meta?.usage?.usd_spent;
    const upstreamCostUsd =
      typeof spent === "number" && Number.isFinite(spent) && spent >= 0
        ? spent
        : undefined;

    logger.debug("[AIMLAPI Images] Image generated", {
      providerJobId: providerJobId ?? null,
      upstreamCostUsd: upstreamCostUsd ?? null,
    });
    return success({ imageUrl, upstreamCostUsd, providerJobId, submittedSize });
  } catch (error) {
    const errorMessage = parseError(error).message;
    logger.error("[AIMLAPI Images] Request failed", { error: errorMessage });
    return fail({
      message: t("post.errors.requestFailed", { message: errorMessage }),
      errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
    });
  }
}
