import "server-only";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { fetchPublicUrl } from "next-vibe/core/utils/ssrf-guard";
import type { EndpointLogger } from "next-vibe/logger/types";

import { agentEnv } from "../../env";
import {
  classifyImageProviderError,
  ImageProviderFailureKind,
} from "../../image-generation/provider-error";
import { readDeliveredMedia } from "../../shared/delivered-media";
import { pollDelay } from "../../shared/poll-delay";
import {
  extractHeaderRequestId,
  extractModelsLabJobId,
} from "../../shared/provider-job-id";
import { scopedTranslation } from "../i18n";
import { prepareInlineFrameImage } from "./inline-frame-image";

interface ModelsLabVideoResponse {
  /** v7 video-fusion reports a failed job as "failed", v6 as "error". */
  status: "success" | "processing" | "error" | "failed";
  id?: number;
  output?: string[];
  proxy_links?: string[];
  fetch_result?: string;
  future_links?: string[];
  eta?: number;
  generationTime?: number;
  message?: string;
}

/**
 * How a ModelsLab-hosted video model is called. ModelsLab serves the hosted
 * (closed) video models (Kling, LTX, Hailuo, Sora, Veo, Wan 2.6+, ...) only on
 * the v7 `video-fusion` routes. The legacy v6 `/video/text2video` and
 * `/video/img2video` routes take `num_frames` (max 25 frames) and SILENTLY
 * ignore an unknown model_id, generating with their default open model instead
 * (prod 2026-11-25: Kling V2.5 Turbo / LTX 2.3 Pro requests at 5-6 s came back
 * as 25-frame ~1.56 s 464x832 clips, billed at the requested length).
 * Params per model come from each model's page
 * (modelslab.com/models/<org>/<model_id>/llms.txt).
 */
export interface ModelsLabVideoModelSpec {
  /** model_id as ModelsLab spells it (case matters). */
  apiModelId: string;
  /** v7 video-fusion route the model lives on. */
  route: "text-to-video" | "image-to-video" | "video-to-video" | "lip-sync";
  /** How the aspect ratio is sent; absent = the model takes none. */
  aspect?: "ratio" | "size";
  /** resolution values by our resolution label; absent = not sent. */
  resolutions?: Readonly<Record<string, string>>;
  /** Sent when the request names no resolution (the billed base tier). */
  defaultResolution?: string;
  /** Extra fixed params the model requires. */
  extra?: Readonly<Record<string, string | boolean>>;
  /**
   * aspect_ratio sent when the request names none. Sora 2 Pro offers only
   * 16:9 here, so the repository passes no ratio; the provider's examples
   * always carry one and a submit without it came back as "OpenAI API request
   * failed" (prod 2026-11-27, 2 of 2 attempts).
   */
  defaultAspect?: string;
}

const V7_VIDEO_BASE = "https://modelslab.com/api/v7/video-fusion";

const LTX_RESOLUTIONS: Readonly<Record<string, string>> = {
  "1080p": "1920x1080",
  FHD: "1920x1080",
  "2K": "2560x1440",
  "4K": "3840x2160",
};
const WAN_RESOLUTIONS: Readonly<Record<string, string>> = {
  "720p": "720p",
  "1080p": "1080p",
};

/** providerModel (our models.ts value) -> ModelsLab v7 call shape. */
export const MODELSLAB_VIDEO_MODELS: Readonly<
  Record<string, ModelsLabVideoModelSpec>
> = {
  "kling-v2-5-turbo-t2v": {
    apiModelId: "kling-v2-5-turbo-t2v",
    route: "text-to-video",
    aspect: "ratio",
  },
  "kling-v2-5-turbo-i2v": {
    apiModelId: "Kling-V2-5-Turbo-i2v",
    route: "image-to-video",
  },
  "kling-v2-1-master-t2v": {
    apiModelId: "kling-v2-1-master-t2v",
    route: "text-to-video",
  },
  "kling-v2-1-master-i2v": {
    apiModelId: "kling-v2-1-master-i2v",
    route: "image-to-video",
  },
  "kling-v3-t2v": {
    apiModelId: "kling-v3-t2v",
    route: "text-to-video",
    aspect: "ratio",
    extra: { mode: "std", generate_audio: false },
  },
  "ltx-2-pro-t2v": {
    apiModelId: "ltx-2-pro-t2v",
    route: "text-to-video",
    resolutions: LTX_RESOLUTIONS,
    defaultResolution: "1920x1080",
  },
  "ltx-2-3-pro-i2v": {
    apiModelId: "ltx-2-3-pro-i2v",
    route: "image-to-video",
    resolutions: LTX_RESOLUTIONS,
    defaultResolution: "1920x1080",
  },
  "Hailuo-2.3-t2v": { apiModelId: "Hailuo-2.3-t2v", route: "text-to-video" },
  "Hailuo-2.3-i2v": { apiModelId: "Hailuo-2.3-i2v", route: "image-to-video" },
  "Hailuo-2.3-Fast-i2v": {
    apiModelId: "Hailuo-2.3-Fast-i2v",
    route: "image-to-video",
  },
  "sora-2": {
    apiModelId: "sora-2",
    route: "text-to-video",
    aspect: "size",
    defaultAspect: "1280x720",
  },
  "sora-2-pro-t2v": {
    apiModelId: "sora-2-pro-t2v",
    route: "text-to-video",
    aspect: "size",
    defaultAspect: "1280x720",
  },
  "veo-3.1-fast": {
    apiModelId: "veo-3.1-fast",
    route: "text-to-video",
    aspect: "ratio",
    extra: { generate_audio: true },
  },
  "wan2.7-t2v": {
    apiModelId: "wan2.7-t2v",
    route: "text-to-video",
    resolutions: WAN_RESOLUTIONS,
    defaultResolution: "720p",
  },
  "wan2.6-i2v": {
    apiModelId: "wan2.6-i2v",
    route: "image-to-video",
    resolutions: WAN_RESOLUTIONS,
    defaultResolution: "720p",
  },
  "wan2.6-i2v-flash": {
    apiModelId: "wan2.6-i2v-flash",
    route: "image-to-video",
    resolutions: WAN_RESOLUTIONS,
    defaultResolution: "720p",
  },
  "seedance-1-5-pro": {
    apiModelId: "seedance-1-5-pro",
    route: "image-to-video",
    resolutions: { "480p": "480p", "720p": "720p", "1080p": "1080p" },
  },
  "omni-human-1.5": { apiModelId: "omni-human-1.5", route: "image-to-video" },
  "grok-t2v": {
    apiModelId: "grok-imagine-video-t2v",
    route: "text-to-video",
    resolutions: { "480p": "480P", "720p": "720P" },
  },
  "grok-i2v": {
    apiModelId: "grok-imagine-video-i2v",
    route: "image-to-video",
    resolutions: { "480p": "480p", "720p": "HD" },
  },
  gen4_aleph: { apiModelId: "gen4_aleph", route: "video-to-video" },
  "lipsync-2": { apiModelId: "lipsync-2", route: "lip-sync" },
};

/** Sora takes WxH strings instead of ratios. */
const SORA_SIZE_BY_RATIO: Readonly<Record<string, string>> = {
  "16:9": "1280x720",
  "9:16": "720x1280",
};

export type ModelsLabVideoRequest =
  | {
      ok: true;
      endpoint: string;
      body: Record<string, string | number | boolean>;
    }
  | {
      ok: false;
      reason: "imageRequired" | "unsupportedInput" | "imageNotStaged";
    };

/**
 * Pure request builder (no key, no I/O): endpoint + JSON body for one clip.
 * `durationSeconds` is already snapped to the route's listed durations by the
 * repository; ModelsLab takes it as a seconds STRING.
 */
export function buildModelsLabVideoRequest(params: {
  providerModel: string;
  prompt: string;
  durationSeconds: number;
  aspectRatio?: string;
  resolution?: string;
  initImage?: string;
  isUltra?: boolean;
}): ModelsLabVideoRequest {
  const {
    providerModel,
    prompt,
    durationSeconds,
    aspectRatio,
    resolution,
    initImage,
  } = params;
  const spec = MODELSLAB_VIDEO_MODELS[providerModel];
  if (!spec) {
    // Legacy v6 takes inline data URIs behind the flag; without it: "init
    // image must be a valid url when base64 is a representation of false"
    // (prod 2026-11-18).
    const imageFields = initImage
      ? {
          init_image: initImage,
          ...(initImage.startsWith("data:") ? { base64: true } : {}),
        }
      : {};
    // Legacy v6 open models (wan2.1 / wan2.2 / ltx-2.3 community ids):
    // frame-based, max 25 frames.
    const isUltraModel =
      params.isUltra ??
      (providerModel === "wan2.1" || providerModel === "wan2.2");
    return {
      ok: true,
      endpoint: initImage
        ? "https://modelslab.com/api/v6/video/img2video"
        : isUltraModel
          ? "https://modelslab.com/api/v6/video/text2video_ultra"
          : "https://modelslab.com/api/v6/video/text2video",
      body: {
        model_id: providerModel,
        prompt,
        // eslint-disable-next-line i18next/no-literal-string
        output_type: "mp4",
        num_frames: Math.min(Math.round(durationSeconds * 8), 25),
        ...imageFields,
        ...(aspectRatio ? { aspect_ratio: aspectRatio } : {}),
        ...(resolution ? { resolution } : {}),
      },
    };
  }

  if (spec.route === "video-to-video" || spec.route === "lip-sync") {
    // These edit an existing video (init_video / init_audio), which this
    // endpoint does not take. Fail before submitting: nothing is billed.
    return { ok: false, reason: "unsupportedInput" };
  }
  if (spec.route === "image-to-video" && !initImage) {
    return { ok: false, reason: "imageRequired" };
  }
  // v7 validates init_image as a URL ("init_image(s) must be a valid URL.",
  // prod 2026-11-27 ltx-2-3-pro-i2v with a data URI): the caller stages
  // inline bytes through stageModelsLabImage first.
  if (initImage?.startsWith("data:")) {
    return { ok: false, reason: "imageNotStaged" };
  }

  const body: Record<string, string | number | boolean> = {
    model_id: spec.apiModelId,
    prompt,
    duration: String(durationSeconds),
    ...(spec.route === "image-to-video" && initImage
      ? { init_image: initImage }
      : {}),
    ...spec.extra,
  };
  if (aspectRatio && spec.aspect === "ratio") {
    body.aspect_ratio = aspectRatio;
  }
  if (spec.aspect === "size") {
    const size =
      (aspectRatio ? SORA_SIZE_BY_RATIO[aspectRatio] : undefined) ??
      spec.defaultAspect;
    if (size) {
      body.aspect_ratio = size;
    }
  }
  if (spec.resolutions) {
    const mapped = resolution ? spec.resolutions[resolution] : undefined;
    const value = mapped ?? spec.defaultResolution;
    if (value) {
      body.resolution = value;
    }
  }
  return { ok: true, endpoint: `${V7_VIDEO_BASE}/${spec.route}`, body };
}

const MODELSLAB_BASE64_UPLOAD_URL =
  "https://modelslab.com/api/v6/base64_to_url";

/**
 * Stage an inline image (browser upload, own storage file) with ModelsLab's
 * temporary upload API and return the hosted URL v7 routes accept. Same call
 * the ModelsLab image adapter uses for init_image.
 */
async function stageModelsLabImage(params: {
  dataUri: string;
  key: string;
  providerModel: string;
  logger: EndpointLogger;
  signal?: AbortSignal;
  fetchImpl: typeof globalThis.fetch;
}): Promise<string | null> {
  const { dataUri, key, providerModel, logger, signal, fetchImpl } = params;
  const uploadDataUri = await prepareInlineFrameImage(
    dataUri,
    logger,
    "[ModelsLab Video] WebP frame conversion failed",
  );
  const response = await fetchImpl(MODELSLAB_BASE64_UPLOAD_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ key, base64_string: uploadDataUri }),
    signal,
  });
  const text = await response.text();
  let parsed: ModelsLabVideoResponse | null = null;
  try {
    parsed = JSON.parse(text) as ModelsLabVideoResponse;
  } catch {
    parsed = null;
  }
  const url =
    response.ok && parsed?.status === "success" ? parsed.output?.[0] : null;
  if (url && /^https?:\/\//.test(url)) {
    return url;
  }
  logger.error("[ModelsLab Video] Input image upload failed", {
    providerModel,
    status: response.status,
    providerStatus: parsed?.status ?? null,
    providerMessage: parsed?.message ?? text.slice(0, 300),
    mimeType: dataUri.slice(5, dataUri.indexOf(";")),
    uploadedMimeType: uploadDataUri.slice(5, uploadDataUri.indexOf(";")),
    base64Chars: dataUri.length,
  });
  return null;
}

/** "{"status":"error","message":"..."}" body -> the provider's message. */
function submitErrorMessage(errorText: string): string | undefined {
  try {
    const parsed = JSON.parse(errorText) as { message?: string };
    return typeof parsed.message === "string" ? parsed.message : undefined;
  } catch {
    return undefined;
  }
}

// Real interval ALWAYS — never a test-only shortcut. pollDelay() collapses to
// 10ms on REPLAY (via the fixture-replay header), so replays stay fast; a
// RECORDING run must actually wait the real cadence or it times out before the
// job finishes and records a bogus future_links fallback.
// Hosted v7 video takes minutes: Kling V2.5 Turbo T2V 5 s took 343 s on
// 2026-11-25 (a 4.5 min budget timed out on it). 3s × 300 = 15 min.
const POLL_INTERVAL_MS = 3000;
const MAX_POLL_ATTEMPTS = 300;

export interface ModelsLabVideoPolicyRefusal {
  policyRefused: true;
  stage: "poll";
  providerJobId: string | null;
  httpStatus: number;
}

export async function generateVideoWithModelsLab(params: {
  providerModel: string;
  prompt: string;
  durationSeconds: number;
  logger: EndpointLogger;
  locale: CountryLanguage;
  signal?: AbortSignal;
  isUltra?: boolean;
  aspectRatio?: string;
  resolution?: string;
  inputImageUrl?: string;
  onProviderJobId?: (providerJobId: string) => void;
  /** Fixture-aware fetch bound once per generation (see createFixtureFetch). */
  fetchImpl: typeof globalThis.fetch;
}): Promise<
  ResponseType<
    | {
        videoUrl: string;
        videoBuffer: Buffer;
        providerJobId?: string;
      }
    | ModelsLabVideoPolicyRefusal
  >
> {
  const {
    providerModel,
    prompt,
    durationSeconds,
    logger,
    locale,
    signal,
    isUltra,
    aspectRatio,
    resolution,
    inputImageUrl,
    onProviderJobId,
    fetchImpl,
  } = params;
  const { t } = scopedTranslation.scopedT(locale);

  if (!agentEnv.MODELSLAB_API_KEY) {
    return fail({
      message: t("post.errors.notConfigured", {
        label: "ModelsLab",
        envKey: "MODELSLAB_API_KEY",
        url: "https://modelslab.com",
      }),
      errorType: ErrorResponseTypes.BAD_REQUEST,
    });
  }

  logger.debug("[ModelsLab Video] Submitting generation request", {
    providerModel,
    durationSeconds,
    resolution,
    aspectRatio,
    hasImage: inputImageUrl !== undefined,
    promptLength: prompt.length,
  });

  try {
    // ModelsLab fetches init_image itself and rejects URLs that redirect
    // ("The init_image is invalid. Make sure init_image is accessible without
    // redirecting"). CDN-backed sources (Unsplash etc.) routinely 30x to their
    // final asset — resolve redirects here and hand the provider the final
    // direct URL. Resolution failure is non-fatal: submit the original URL
    // and let the provider report its own error. (Our own storage URLs are
    // already inlined to data URIs by the repository before this call.)
    let resolvedInitImage = inputImageUrl;
    const spec = MODELSLAB_VIDEO_MODELS[providerModel];
    if (
      inputImageUrl?.startsWith("data:") &&
      spec?.route === "image-to-video"
    ) {
      const staged = await stageModelsLabImage({
        dataUri: inputImageUrl,
        key: agentEnv.MODELSLAB_API_KEY,
        providerModel,
        logger,
        signal,
        fetchImpl,
      });
      if (!staged) {
        return fail({
          message: t("post.errors.referenceStagingFailed"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }
      resolvedInitImage = staged;
    } else if (inputImageUrl && inputImageUrl.startsWith("http")) {
      try {
        // The link is user-supplied: every redirect hop is re-checked so a
        // public URL that 302s to an internal host is never dialed by us.
        const probe = await fetchPublicUrl(inputImageUrl, fetchImpl, {
          method: "HEAD",
          signal,
        });
        if (probe?.url && probe.url !== inputImageUrl) {
          logger.debug("[ModelsLab Video] Resolved init_image redirect", {
            from: inputImageUrl,
            to: probe.url,
          });
          resolvedInitImage = probe.url;
        }
      } catch {
        // Keep the original URL.
      }
    }
    const request = buildModelsLabVideoRequest({
      providerModel,
      prompt,
      durationSeconds,
      aspectRatio,
      resolution,
      initImage: resolvedInitImage,
      isUltra,
    });
    if (!request.ok) {
      if (request.reason === "imageNotStaged") {
        // stageModelsLabImage covers every v7 image route; reaching this
        // means a route was added without staging.
        logger.error("[ModelsLab Video] Inline image reached a v7 route", {
          providerModel,
          route: spec?.route ?? null,
        });
        return fail({
          message: t("post.errors.referenceStagingFailed"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }
      return fail({
        message:
          request.reason === "imageRequired"
            ? t("post.errors.inputMediaRequired")
            : t("post.errors.providerUnsupported", {
                label: `ModelsLab ${providerModel}`,
              }),
        errorType: ErrorResponseTypes.BAD_REQUEST,
      });
    }
    const submitResponse = await fetchImpl(request.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        key: agentEnv.MODELSLAB_API_KEY,
        ...request.body,
      }),
      signal,
    });

    if (!submitResponse.ok) {
      const errorText = await submitResponse.text();
      const providerMessage = submitErrorMessage(errorText);
      // A retired model id answers 404 "has been discontinued" (prod
      // 2026-11-27 kling-v2-1-master): say so instead of a raw JSON body.
      const discontinued =
        providerMessage !== undefined &&
        /discontinued|no longer available/i.test(providerMessage);
      // The request shape (never the prompt or key) so a provider-side
      // failure ("OpenAI API request failed") can be replayed by hand.
      logger.error("[ModelsLab Video] Failed to submit request", {
        status: submitResponse.status,
        error: errorText.slice(0, 500),
        providerModel,
        apiModelId: request.body.model_id ?? null,
        endpoint: request.endpoint,
        sentFields: Object.keys(request.body).toSorted().join(","),
        duration: request.body.duration ?? null,
        aspectRatio: request.body.aspect_ratio ?? null,
        resolution: request.body.resolution ?? null,
        imageSource: resolvedInitImage
          ? resolvedInitImage.startsWith("data:")
            ? "data-uri"
            : (/^https?:\/\/([^/]+)/.exec(resolvedInitImage)?.[1] ?? "other")
          : null,
        reason: discontinued ? "model-discontinued" : null,
        providerJobId:
          extractHeaderRequestId(submitResponse.headers, [
            "x-request-id",
            "request-id",
            "cf-ray",
          ]) ?? null,
      });
      return fail({
        message: discontinued
          ? t("post.errors.modelDiscontinued", { model: providerModel })
          : t("post.errors.providerError", {
              error: providerMessage ?? errorText.slice(0, 500),
            }),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }

    const result = (await submitResponse.json()) as ModelsLabVideoResponse;
    const providerJobId = extractModelsLabJobId(
      result.id,
      result.fetch_result,
      submitResponse.headers,
    );
    if (providerJobId) {
      onProviderJobId?.(providerJobId);
    }

    const downloadEvidence: {
      attempts: number;
      status: number | null;
      failure: "httpStatus" | "empty" | "request" | "body" | null;
    } = { attempts: 0, status: null, failure: null };
    const downloadVideo = async (videoUrl: string): Promise<Buffer | null> => {
      downloadEvidence.attempts++;
      downloadEvidence.status = null;
      try {
        const response = await fetchImpl(videoUrl, { signal });
        downloadEvidence.status = response.status;
        const download = await readDeliveredMedia(response);
        if (download.delivered) {
          return download.buffer;
        }
        downloadEvidence.failure = download.reason;
      } catch {
        downloadEvidence.failure =
          downloadEvidence.status === null ? "request" : "body";
      }
      return null;
    };

    const submittedVideoUrl =
      result.status === "success"
        ? (result.output?.[0] ?? result.proxy_links?.[0])
        : undefined;
    if (submittedVideoUrl) {
      const videoBuffer = await downloadVideo(submittedVideoUrl);
      if (videoBuffer) {
        return success({
          videoUrl: submittedVideoUrl,
          videoBuffer,
          providerJobId,
        });
      }
    }

    // A job can expose an empty CDN placeholder before its video is ready.
    if (
      (result.status === "processing" || result.status === "success") &&
      result.fetch_result
    ) {
      const fetchUrl = result.fetch_result;
      const futureUrl = result.future_links?.[0];
      logger.debug("[ModelsLab Video] Request queued, polling", {
        providerJobId: providerJobId ?? null,
        eta: result.eta,
      });

      // Some jobs stay "processing" after the video is available. Start
      // probing the advertised URL around the ETA, at least two polls in.
      const etaAttempts = Math.max(
        2,
        Math.ceil((result.eta ?? 60) / (POLL_INTERVAL_MS / 1000)),
      );

      let lastResponse: Response = submitResponse;
      let finalJobId = providerJobId;
      let lastJobStatus: "processing" | "success" | null = result.status;
      let pollHttpFailures = 0;
      const pollStartedAt = Date.now();
      for (let attempt = 0; attempt < MAX_POLL_ATTEMPTS; attempt++) {
        if (signal?.aborted) {
          return fail({
            message: t("post.errors.requestAborted"),
            errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
          });
        }
        await pollDelay(POLL_INTERVAL_MS, lastResponse, signal);
        if (signal?.aborted) {
          return fail({
            message: t("post.errors.requestAborted"),
            errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
          });
        }

        const pollResponse = await fetchImpl(fetchUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ key: agentEnv.MODELSLAB_API_KEY }),
          signal,
        });
        lastResponse = pollResponse;

        if (!pollResponse.ok) {
          pollHttpFailures++;
          logger.debug("[ModelsLab Video] Poll request failed, retrying", {
            status: pollResponse.status,
            attempt: attempt + 1,
          });
          continue;
        }

        const pollResult =
          (await pollResponse.json()) as ModelsLabVideoResponse;
        const resolvedJobId = extractModelsLabJobId(
          pollResult.id,
          pollResult.fetch_result,
        );
        if (resolvedJobId && resolvedJobId !== finalJobId) {
          finalJobId = resolvedJobId;
          onProviderJobId?.(finalJobId);
        }
        if (pollResult.status === "error" || pollResult.status === "failed") {
          const failureKind = classifyImageProviderError(
            pollResult.message ?? pollResult.status,
          );
          const outputUrlCount = pollResult.output?.length ?? 0;
          const proxyUrlCount = pollResult.proxy_links?.length ?? 0;
          if (
            failureKind === ImageProviderFailureKind.CONTENT_POLICY &&
            outputUrlCount === 0 &&
            proxyUrlCount === 0
          ) {
            return success<ModelsLabVideoPolicyRefusal>({
              policyRefused: true,
              stage: "poll",
              providerJobId: finalJobId ?? null,
              httpStatus: pollResponse.status,
            });
          }
          logger.error("[ModelsLab Video] Job terminal failure", {
            providerJobId: finalJobId ?? null,
            providerModel,
            providerStatus: pollResult.status,
            failureKind,
            submitHttpStatus: submitResponse.status,
            pollHttpStatus: pollResponse.status,
            pollAttempts: attempt + 1,
            pollHttpFailures,
            elapsedMs: Date.now() - pollStartedAt,
            hasProviderMessage: Boolean(pollResult.message),
            outputUrlCount,
            proxyUrlCount,
            futureUrlCount: pollResult.future_links?.length ?? 0,
            downloadEvidence,
          });
          return fail({
            message: pollResult.message
              ? t("post.errors.generationFailed", { error: pollResult.message })
              : t("post.errors.generationFailedUnknown"),
            errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
          });
        }
        lastJobStatus =
          pollResult.status === "success" || pollResult.status === "processing"
            ? pollResult.status
            : null;
        const videoUrl =
          pollResult.status === "success"
            ? (pollResult.output?.[0] ?? pollResult.proxy_links?.[0])
            : undefined;
        if (videoUrl) {
          const videoBuffer = await downloadVideo(videoUrl);
          if (videoBuffer) {
            return success({
              videoUrl,
              videoBuffer,
              providerJobId: finalJobId,
            });
          }
        }

        if (futureUrl && futureUrl !== videoUrl && attempt + 1 >= etaAttempts) {
          const head = await fetchImpl(futureUrl, {
            method: "HEAD",
            signal,
          }).catch(() => undefined);
          if (head?.ok && head.headers.get("content-length") !== "0") {
            const videoBuffer = await downloadVideo(futureUrl);
            if (videoBuffer) {
              return success({
                videoUrl: futureUrl,
                videoBuffer,
                providerJobId: finalJobId,
              });
            }
          }
        }

        logger.debug("[ModelsLab Video] Still waiting for video bytes", {
          providerJobId: finalJobId ?? null,
          attempt: attempt + 1,
          eta: pollResult.eta,
        });
      }

      if (futureUrl) {
        const videoBuffer = await downloadVideo(futureUrl);
        if (videoBuffer) {
          return success({
            videoUrl: futureUrl,
            videoBuffer,
            providerJobId: finalJobId,
          });
        }
      }
      logger.error("[ModelsLab Video] Poll timed out without video bytes", {
        providerJobId: finalJobId ?? null,
        providerModel,
        durationSeconds,
        resolution: request.body.resolution ?? null,
        downloadStatus: downloadEvidence.status,
        downloadEvidence,
        supplierPollEvidence: {
          lastJobStatus,
          submitHttpStatus: submitResponse.status,
          lastPollHttpStatus: lastResponse.status,
          pollAttempts: MAX_POLL_ATTEMPTS,
          pollHttpFailures,
          elapsedMs: Date.now() - pollStartedAt,
          hasFutureUrl: futureUrl !== undefined,
        },
      });
      return fail({
        message: t("post.errors.requestTimedOut"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }

    if (result.status === "success") {
      logger.error("[ModelsLab Video] Completed job had no video bytes", {
        providerJobId: providerJobId ?? null,
        providerModel,
        durationSeconds,
        resolution: request.body.resolution ?? null,
        downloadStatus: downloadEvidence.status,
        downloadEvidence,
        providerStatus: result.status,
        submitHttpStatus: submitResponse.status,
        outputUrlCount: result.output?.length ?? 0,
        proxyUrlCount: result.proxy_links?.length ?? 0,
      });
    }

    // Error response. init_image rejections are misleading as-is (the URL is
    // fine — the model/endpoint combination doesn't support image-to-video),
    // so translate them into an actionable hint the AI can act on.
    const rawError = result.message;
    if (inputImageUrl && rawError && /init_image/i.test(rawError)) {
      const takesImages =
        MODELSLAB_VIDEO_MODELS[providerModel]?.route === "image-to-video";
      // The provider's own words, without the image URL (user content).
      logger.warn("[ModelsLab Video] Provider rejected the input image", {
        providerModel,
        takesImages,
        providerError: rawError.slice(0, 300),
        imageSource: inputImageUrl.startsWith("data:")
          ? "data-uri"
          : (/^https?:\/\/([^/]+)/.exec(inputImageUrl)?.[1] ?? "other"),
      });
      // An image-to-video model does take images: "does not support
      // image-to-video, retry without the model" sent the user (prod
      // 2026-11-26 11:00, grok-i2v and kling-v2-5-turbo-i2v on /create/video)
      // in circles. Its rejection is about THIS image, so show the reason.
      return fail({
        message: takesImages
          ? t("post.errors.providerError", { error: rawError })
          : t("post.errors.imageInputUnsupported", {
              model: providerModel,
            }),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
    return fail({
      message: rawError
        ? t("post.errors.providerError", { error: rawError })
        : t("post.errors.providerErrorUnknown"),
      errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
    });
  } catch (error) {
    if (signal?.aborted) {
      return fail({
        message: t("post.errors.requestAborted"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
    const errorMessage = parseError(error).message;
    logger.error("[ModelsLab Video] Request failed", { error: errorMessage });
    return fail({
      message: t("post.errors.generationFailed", { error: errorMessage }),
      errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
    });
  }
}
