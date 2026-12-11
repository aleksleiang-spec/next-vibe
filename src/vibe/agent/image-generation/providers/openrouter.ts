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
import { z } from "zod";

import { agentEnv } from "../../env";
import {
  extractHeaderRequestId,
  normalizeProviderJobId,
} from "../../shared/provider-job-id";
import { scopedTranslation } from "../i18n";
import {
  classifyImageProviderError,
  ImageProviderFailureKind,
} from "../provider-error";
import { probeReferenceUrl } from "../reference-probe";

/**
 * OpenRouter dedicated image generation via POST /api/v1/images.
 *
 * Only dedicated text-to-image / image-edit models are routed here (flux.2-*,
 * qwen-image-3*, seedream, riverflow, grok-imagine). Multimodal LLM image
 * models (gemini/gpt image preview) are token-based and go through the headless
 * AI runner instead, never this provider.
 *
 * The old chat/completions path 404s for these models with
 * "... is an image generation model and cannot be used with the
 * chat/completions endpoint. Use the /api/v1/images endpoint instead."
 *
 * Image-to-image/edit: a reference image URL is passed in `input_references`.
 * Aspect ratio: `aspect_ratio` (per-model enum, see
 * GET /api/v1/images/models/<id>/endpoints). A model that rejects the ratio
 * is retried once without it; the repository then reports the real size.
 * Response images come back as base64 in `data[i].b64_json` (no hosted URL), so
 * the bytes are wrapped as a `data:` URI for the repository's storage step to
 * fetch and persist (never inlined into model context).
 */

const OPENROUTER_IMAGES_URL = "https://openrouter.ai/api/v1/images";

const openRouterImagesResponseSchema = z.object({
  id: z.string().optional(),
  data: z
    .array(
      z.object({
        b64_json: z.string().optional(),
        media_type: z.string().optional(),
        url: z.string().optional(),
      }),
    )
    .nullish(),
  error: z
    .object({
      message: z.string().optional(),
      code: z.number().int().min(400).max(599).optional().catch(undefined),
      metadata: z.object({ provider_name: z.string().optional() }).nullish(),
    })
    .nullish(),
  usage: z.object({ cost: z.number().optional() }).nullish(),
});

/** Coerce the provider-reported media type to a safe image mime. */
function safeImageMime(mediaType: string | undefined): string {
  if (mediaType && mediaType.startsWith("image/")) {
    return mediaType.split(";")[0].trim();
  }
  // eslint-disable-next-line i18next/no-literal-string
  return "image/png";
}

/** OpenRouter's 4xx for a ratio the model does not offer. */
function isAspectRatioRejection(status: number, message: string): boolean {
  return status >= 400 && status < 500 && /aspect[_ ]?ratio/i.test(message);
}

export async function generateWithOpenRouter(params: {
  providerModel: string;
  prompt: string;
  /** Requested ratio ("16:9"); omitted = provider default (square). */
  aspectRatio?: string;
  logger: EndpointLogger;
  locale: CountryLanguage;
  inputMediaUrl?: string | null;
  onProviderJobId?: (providerJobId: string) => void;
  /** Fixture-aware fetch bound once per generation (see createFixtureFetch). */
  fetchImpl: typeof globalThis.fetch;
}): Promise<
  ResponseType<{
    imageUrl: string;
    upstreamCostUsd?: number;
    providerJobId?: string;
    refusal?: { kind: "contentPolicy" | "reference"; message: string };
  }>
> {
  const {
    providerModel,
    prompt,
    aspectRatio,
    logger,
    locale,
    inputMediaUrl,
    onProviderJobId,
    fetchImpl,
  } = params;
  const { t } = scopedTranslation.scopedT(locale);

  if (!agentEnv.OPENROUTER_API_KEY) {
    return fail({
      message: t("post.errors.apiKeyNotConfigured"),
      errorType: ErrorResponseTypes.BAD_REQUEST,
    });
  }

  logger.debug("[OpenRouter Image] Generating image", {
    model: providerModel,
    promptLength: prompt.length,
    imageToImage: Boolean(inputMediaUrl),
  });

  const request = (withAspectRatio: boolean): Promise<Response> =>
    fetchImpl(OPENROUTER_IMAGES_URL, {
      method: "POST",
      headers: {
        // eslint-disable-next-line i18next/no-literal-string
        Authorization: `Bearer ${agentEnv.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        // eslint-disable-next-line i18next/no-literal-string
        "HTTP-Referer": "https://unbottled.ai",
        // eslint-disable-next-line i18next/no-literal-string
        "X-Title": "Unbottled AI",
      },
      body: JSON.stringify({
        model: providerModel,
        prompt,
        ...(withAspectRatio && aspectRatio
          ? { aspect_ratio: aspectRatio }
          : {}),
        ...(inputMediaUrl
          ? {
              input_references: [
                { type: "image_url", image_url: { url: inputMediaUrl } },
              ],
            }
          : {}),
      }),
    });

  try {
    let response = await request(true);
    let rawText = await response.text();

    const retriedWithoutAspectRatio =
      Boolean(aspectRatio) && isAspectRatioRejection(response.status, rawText);
    if (retriedWithoutAspectRatio) {
      logger.warn("[OpenRouter Image] Model rejected the aspect ratio", {
        model: providerModel,
        aspectRatio,
        status: response.status,
      });
      response = await request(false);
      rawText = await response.text();
    }

    const headerRequestId = extractHeaderRequestId(response.headers, [
      "x-generation-id",
      "x-request-id",
    ]);
    let responseShape:
      | ReturnType<typeof openRouterImagesResponseSchema.safeParse>
      | undefined;
    try {
      responseShape = openRouterImagesResponseSchema.safeParse(
        JSON.parse(rawText),
      );
    } catch {
      // The response body can contain private prompt or reference data.
    }
    if (!responseShape?.success) {
      logger.error("[OpenRouter Image] Invalid response", {
        model: providerModel,
        status: response.status,
        providerJobId: headerRequestId ?? null,
        failureKind: responseShape ? "invalid-envelope" : "invalid-json",
        responseChars: rawText.length,
      });
      return fail({
        message: t("post.errors.generationFailed"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }

    const data = responseShape.data;
    const providerJobId = headerRequestId ?? normalizeProviderJobId(data.id);
    if (!response.ok || data.error) {
      const errorMsg = data.error?.message ?? `HTTP ${response.status}`;
      const errorStatus = data.error?.code ?? response.status;
      const errorWithStatus = `${errorMsg} (HTTP ${errorStatus})`;
      const reportedKind = classifyImageProviderError(errorWithStatus);
      const providerName = data.error?.metadata?.provider_name;
      const callerRejection =
        (errorStatus === 400 || errorStatus === 422) &&
        (response.ok || response.status === 400 || response.status === 422);
      const contentRefusal =
        (callerRejection ||
          (errorStatus === 403 && (response.ok || response.status === 403))) &&
        reportedKind === ImageProviderFailureKind.CONTENT_POLICY;
      // An upstream 400 mentioning a network or gateway can describe its
      // attempt to read a reference. Only matching HTTP/envelope evidence
      // can establish an outage for this response.
      const failureKind =
        callerRejection && reportedKind === ImageProviderFailureKind.OUTAGE
          ? ImageProviderFailureKind.OTHER
          : reportedKind;
      const configurationError =
        /no model found|invalid model|does not support image output|no provider.+supports|openrouter_key_limit/i.test(
          errorMsg,
        );
      const reference =
        callerRejection &&
        reportedKind === ImageProviderFailureKind.OTHER &&
        !configurationError &&
        inputMediaUrl &&
        /^https?:\/\//i.test(inputMediaUrl)
          ? await probeReferenceUrl({ url: inputMediaUrl, fetchImpl })
          : null;
      const badReference = reference?.usable === false ? reference : null;
      const evidence = {
        status: response.status,
        providerErrorCode: data.error?.code ?? null,
        providerJobId: providerJobId ?? null,
        upstreamProvider:
          typeof providerName === "string" &&
          /^[A-Za-z0-9][A-Za-z0-9 ._-]{0,63}$/.test(providerName)
            ? providerName
            : null,
        model: providerModel,
        imageToImage: Boolean(inputMediaUrl),
        streamFailureEvidence: {
          // Only attribute an explicit provider reason. Never infer it from
          // the user's prompt or reference image.
          hasErrorEnvelope: Boolean(data.error),
          hasProviderErrorMessage: Boolean(data.error?.message),
          reportedFailureKind: reportedKind,
          requestFailureClass: configurationError
            ? "model-configuration"
            : contentRefusal
              ? "content-policy"
              : badReference
                ? badReference.reason
                : callerRejection
                  ? "upstream-rejected-request"
                  : null,
          referenceProbe: reference?.usable ?? null,
          reportedPolicyCategory:
            failureKind !== "contentPolicy"
              ? null
              : /flagged for[^.\n]{0,80}\bsexual\b/i.test(errorMsg)
                ? "sexual-content"
                : "unclassified",
          promptChars: prompt.length,
          inlineReference: inputMediaUrl?.startsWith("data:") ?? false,
          hasResponseContentType: response.headers.has("content-type"),
        },
        requestedAspectRatio: aspectRatio ?? null,
        retriedWithoutAspectRatio,
        failureKind: badReference
          ? badReference.reason
          : configurationError
            ? "model-configuration"
            : failureKind,
        referenceHost: badReference?.host,
        referenceStatus: badReference?.status,
      };
      if (contentRefusal || badReference) {
        logger.info("[OpenRouter Image] Request refused", evidence);
        return success({
          imageUrl: "",
          refusal: badReference
            ? {
                kind: "reference",
                message:
                  badReference.reason === "notMedia"
                    ? t("post.errors.referenceNotImage", {
                        host: badReference.host,
                      })
                    : t("post.errors.referenceUnreachable", {
                        host: badReference.host,
                        status: String(badReference.status ?? "-"),
                      }),
              }
            : {
                kind: "contentPolicy",
                message: t("post.errors.contentRejected", {
                  error: errorMsg.replace(/[.\s]+$/u, ""),
                }),
              },
        });
      }
      logger.error("[OpenRouter Image] API error", evidence);
      return fail({
        message:
          failureKind === ImageProviderFailureKind.OUTAGE
            ? t("post.errors.providerOutage", { error: `HTTP ${errorStatus}` })
            : callerRejection
              ? t("post.errors.generationFailedWithReason", {
                  error: `HTTP ${errorStatus}`,
                })
              : t("post.errors.generationFailed"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }

    // Images are returned as base64 in data[i].b64_json (no hosted URL). Wrap as
    // a data: URI so the repository's storage step fetches + persists it. Some
    // providers may return a hosted url instead — honor it when present.
    const first = data.data?.[0];
    const imageUrl = first?.b64_json
      ? `data:${safeImageMime(first.media_type)};base64,${first.b64_json}`
      : first?.url;

    if (!imageUrl) {
      logger.error("[OpenRouter Image] No image in response", {
        model: providerModel,
        providerJobId: providerJobId ?? null,
        hasData: Boolean(data.data),
        dataCount: data.data?.length ?? 0,
      });
      return fail({
        message: t("post.errors.noImageUrl"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }

    if (providerJobId) {
      onProviderJobId?.(providerJobId);
    }

    logger.debug("[OpenRouter Image] Image generated successfully", {
      providerJobId: providerJobId ?? null,
      upstreamCostUsd: data.usage?.cost ?? null,
    });
    // The real charge (usage.cost) is billed x markup by the repository.
    return success({
      imageUrl,
      upstreamCostUsd: data.usage?.cost,
      providerJobId,
    });
  } catch (error) {
    const errorMessage = parseError(error).message;
    logger.error("[OpenRouter Image] Request failed", { error: errorMessage });
    return fail({
      message: t("post.errors.requestFailed", { message: errorMessage }),
      errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
    });
  }
}
