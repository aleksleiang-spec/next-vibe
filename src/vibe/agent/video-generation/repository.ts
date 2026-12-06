/**
 * Video Generation Repository
 * Handles video generation via multiple AI providers
 */

import "server-only";

import {
  DefaultFolderId,
  type ToolExecutionContext,
} from "next-vibe/core/execution-context";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import {
  markHttpRefusalReported,
  withHttpFailureSource,
} from "next-vibe/logger/security-event";
import type { EndpointLogger } from "next-vibe/logger/types";
import { Platform } from "next-vibe/platforms/platforms";

import { trackOpenRouterFetch } from "../ai-stream/provider-costs/recorder";
import { createFixtureFetch } from "../ai-stream/testing/fetch-cache";
import { getStorageAdapter } from "../chat/storage/index";
import {
  classifyImageProviderError,
  ImageProviderFailureKind,
} from "../image-generation/provider-error";
import { findUnusableReference } from "../image-generation/reference-probe";
import {
  MediaStudioRepository,
  type ProviderJobIdRecorder,
  type StudioProgress,
} from "../media-studio/repository";
import { toStudioSettings } from "../media-studio/settings";
import { ApiProvider, getRouteFailedJobFactor } from "../models/models";
import { UncensoredConsentRepository } from "../models/uncensored-consent/repository";
import {
  type MediaDownload,
  readDeliveredMedia,
} from "../shared/delivered-media";
import {
  chargeMediaGeneration,
  checkMediaBalance,
  deductMediaCredits,
  keepsExplicitMediaModel,
  resolveMediaReference,
} from "../shared/media-generation";
import { DEFAULT_VIDEO_DURATION_SECONDS, VIDEO_GEN_ALIAS } from "./constants";
import {
  type VideoGenerationPostRequestInput,
  type VideoGenerationPostRequestOutput,
  type VideoGenerationPostResponseOutput,
} from "./definition";
import type { VideoGenerationT } from "./i18n";
import {
  filterVideoGenModels,
  getVideoGenModelById,
  isRetiredVideoModel,
  resolveVideoClipSeconds,
  resolveVideoGenRouteForImageInput,
  videoClipCredits,
  videoGenModelDefinitions,
  videoGenModelRequiresImage,
  type VideoGenModelSelection,
} from "./models";
import { billableVideoSeconds, readMp4DurationSeconds } from "./mp4-duration";
import { generateVideoWithAimlapi } from "./providers/aimlapi";
import { generateVideoWithModelsLab } from "./providers/modelslab";
import {
  detectMediaKind,
  generateVideoWithOpenRouter,
} from "./providers/openrouter";
import { generateVideoWithUnbottled } from "./providers/unbottled";
import { generateVideoWithVenice } from "./providers/venice";

/**
 * What a provider hands back: a URL to download (OpenRouter, ModelsLab,
 * remote instance) or the finished bytes (Venice: its result is a POST
 * response / a one-time link, never a URL worth keeping).
 */
type GeneratedVideo = {
  /** Final credits to bill for a remote instance's result (UNBOTTLED). */
  creditCost?: number;
  /** Real upstream USD charge (no markup), when the provider reports one. */
  upstreamCostUsd?: number;
  durationSeconds?: number;
  /** Provider request/job/generation ID for dashboard charge matching. */
  providerJobId?: string;
} & (
  | {
      videoUrl: string;
      /** Bytes already verified by the provider adapter. */
      videoBuffer?: Buffer;
      /** Headers required to download videoUrl (e.g. OpenRouter Bearer auth). */
      downloadHeaders?: Record<string, string>;
      videoBytes?: never;
    }
  | {
      videoBytes: Uint8Array;
      mimeType: string;
      videoUrl?: never;
      videoBuffer?: never;
    }
);

/**
 * A provider failure the user can act on: a content-filter refusal reads
 * differently from an outage (same classifier as image generation; providers
 * carry the upstream English reason in the message).
 */
function providerFailure(
  message: string,
  t: VideoGenerationT,
  logger: EndpointLogger,
  evidence: {
    model: string;
    apiProvider: ApiProvider;
    referenceCount: number;
  },
): ResponseType<never> {
  const kind = classifyImageProviderError(message);
  // The templates add their own sentence break after {{error}}; a provider
  // reason ending in "." rendered as "moderation.. This is a refusal".
  const reason = message.replace(/[.\s]+$/u, "");
  if (kind === ImageProviderFailureKind.CONTENT_POLICY) {
    return withHttpFailureSource(
      logger,
      fail({
        message: t("post.errors.contentRejected", { error: reason }),
        errorType: ErrorResponseTypes.BAD_REQUEST,
      }),
      "handler-result",
      "video-provider-content-rejected",
      evidence,
    );
  }
  if (kind === ImageProviderFailureKind.OUTAGE) {
    return fail({
      message: t("post.errors.providerOutage", { error: reason }),
      errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
    });
  }
  return fail({
    message: t("post.errors.generationFailed", { error: reason }),
    errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
  });
}

function invalidBookend(
  frame: NonNullable<
    VideoGenerationPostRequestOutput["frameReferences"]
  >[number],
): boolean {
  return (
    (frame.role === "first" || frame.role === "last") &&
    (detectMediaKind(frame.url) !== "image_url" ||
      (frame.url.startsWith("data:") && !frame.url.startsWith("data:image/")))
  );
}

function parseAspectRatio(r: string): number {
  const [w, h] = r.split(":").map(Number);
  return (w ?? 1) / (h ?? 1);
}

/**
 * The single image URL that seeds providers taking one input image
 * (modelslab). Prefer an explicit first frame, else the first reference
 * (role omitted or "reference"). Ignores role "last".
 */
function resolveSeedImageUrl(
  frameReferences: VideoGenerationPostRequestOutput["frameReferences"],
): string | undefined {
  const first = frameReferences?.find((f) => f.role === "first");
  if (first) {
    return first.url;
  }
  return frameReferences?.find((f) => f.role !== "last")?.url;
}

export class VideoGenerationRepository {
  /**
   * Generate a video from a text prompt
   */
  static submit(
    data: VideoGenerationPostRequestOutput,
    user: JwtPayloadType,
    locale: CountryLanguage,
    logger: EndpointLogger,
    t: VideoGenerationT,
    toolExecutionContext: ToolExecutionContext,
    platform: Platform,
  ): Promise<ResponseType<VideoGenerationPostResponseOutput>> {
    return MediaStudioRepository.run({
      save: !toolExecutionContext.threadId && data.saveToStudio,
      kind: "video",
      model: data.model,
      title: data.prompt,
      settings: toStudioSettings(data),
      user,
      locale,
      logger,
      generate: ({ progress: onProgress, recordProviderJobId }) =>
        VideoGenerationRepository.generateVideo(
          { ...data, saveToStudio: undefined },
          user,
          locale,
          logger,
          t,
          toolExecutionContext,
          platform,
          onProgress,
          recordProviderJobId,
        ),
    });
  }

  static async generateVideo(
    data: VideoGenerationPostRequestOutput,
    user: JwtPayloadType,
    locale: CountryLanguage,
    logger: EndpointLogger,
    t: VideoGenerationT,
    toolExecutionContext: ToolExecutionContext,
    platform: Platform,
    onProgress?: StudioProgress,
    onProviderJobId?: ProviderJobIdRecorder,
  ): Promise<ResponseType<VideoGenerationPostResponseOutput>> {
    // model is resolved via fieldDefaults in route.ts (from favorites/skill config)
    if (!data.model) {
      return fail({
        message: t("post.errors.not_found.title"),
        errorType: ErrorResponseTypes.NOT_FOUND,
      });
    }
    let videoModel = getVideoGenModelById(data.model);

    if (!videoModel) {
      return fail({
        message: isRetiredVideoModel(data.model)
          ? t("post.errors.modelDiscontinued", {
              model: videoGenModelDefinitions[data.model].name,
            })
          : t("post.errors.not_found.title"),
        errorType: ErrorResponseTypes.NOT_FOUND,
      });
    }

    // Modality-aware resolution: image-to-video needs an image-capable route.
    // The model usually comes from the favorite's videoGenModelSelection —
    // chosen for text-to-video — and the model field is hidden from the AI
    // (hiddenForPlatforms), so nobody upstream can correct a t2v default for
    // an i2v request. Move to an image-capable route (same model first), or
    // reject: a text-only route would drop the image or fail upstream with a
    // misleading init_image error.
    if (data.frameReferences?.some(invalidBookend)) {
      return fail({
        message: t("post.errors.inputMediaRequired"),
        errorType: ErrorResponseTypes.BAD_REQUEST,
      });
    }
    const seedImageUrl = resolveSeedImageUrl(data.frameReferences);
    const hasFrameImage = (data.frameReferences?.length ?? 0) > 0;
    if (hasFrameImage) {
      const imageRoute = resolveVideoGenRouteForImageInput(videoModel);
      if (!imageRoute) {
        return fail({
          message: t("post.errors.noImageCapableModel"),
          errorType: ErrorResponseTypes.BAD_REQUEST,
        });
      }
      if (imageRoute !== videoModel) {
        logger.debug(
          "[VideoGen] Resolved image-capable route for image-to-video request",
          {
            requested: `${videoModel.id}/${videoModel.apiProvider}`,
            resolved: `${imageRoute.id}/${imageRoute.apiProvider}`,
          },
        );
        videoModel = imageRoute;
      }
    }

    const consent = await UncensoredConsentRepository.gate({
      content: videoModel.content,
      modelName: videoModel.name,
      user,
      locale,
      logger,
    });
    if (!consent.success) {
      return consent;
    }

    // If this model requires image input, validate it's provided
    if (
      videoModel.inputs.includes("image") &&
      !videoModel.inputs.includes("text") &&
      !seedImageUrl
    ) {
      return fail({
        message: t("post.errors.inputMediaRequired"),
        errorType: ErrorResponseTypes.BAD_REQUEST,
      });
    }
    // Image-to-video only models (every route animates a first frame): reject
    // before any credit check or provider call, with the model named.
    if (!seedImageUrl && videoGenModelRequiresImage(videoModel.id)) {
      logger.warn("[VideoGen] Model requires a start image", {
        model: videoModel.id,
        provider: videoModel.apiProvider,
        refusalDetail: {
          reason: "missing-start-image",
          stage: "before-provider-request",
          frameRoles: data.frameReferences?.map(
            (frame) => frame.role ?? "reference",
          ),
        },
      });
      return fail({
        message: t("post.errors.imageRequiredForModel", {
          model: videoModel.name,
        }),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }

    // Veo accepts shorter text and bookend clips, but its reference-image
    // mode requires eight seconds. Price that length before dispatch and
    // let callers correct an explicit shorter duration before they spend.
    const requiresEightSeconds =
      videoModel.apiProvider === ApiProvider.OPENROUTER &&
      (videoModel.providerModel === "google/veo-3.1-fast" ||
        videoModel.providerModel === "google/veo-3.1") &&
      data.frameReferences?.some(
        (frame) => frame.role === undefined || frame.role === "reference",
      );
    // AI and MCP callers get the nearest supported length (here: 8) instead
    // of a refusal; only a person who picked the length corrects it first.
    const snapsDuration = platform === Platform.AI || platform === Platform.MCP;
    if (
      requiresEightSeconds &&
      !snapsDuration &&
      data.duration !== undefined &&
      data.duration !== 8
    ) {
      return fail({
        message: t("post.errors.unsupportedDuration", {
          model: videoModel.name,
          duration: String(data.duration),
          supported: "8",
        }),
        errorType: ErrorResponseTypes.BAD_REQUEST,
      });
    }
    const rawDuration = requiresEightSeconds
      ? 8
      : (data.duration ?? DEFAULT_VIDEO_DURATION_SECONDS);

    // Clamp to the route's range, then snap to its listed durations.
    const durationSeconds = resolveVideoClipSeconds(videoModel, rawDuration);

    // Snap aspect ratio to nearest supported
    let aspectRatio = data.aspectRatio;
    if (
      aspectRatio &&
      videoModel.supportedAspectRatios &&
      videoModel.supportedAspectRatios.length > 0 &&
      !videoModel.supportedAspectRatios.includes(aspectRatio)
    ) {
      const target = parseAspectRatio(aspectRatio);
      const nearest = videoModel.supportedAspectRatios.reduce((prev, curr) =>
        Math.abs(parseAspectRatio(curr) - target) <
        Math.abs(parseAspectRatio(prev) - target)
          ? curr
          : prev,
      );
      aspectRatio = nearest as typeof aspectRatio;
    }

    // Validate resolution
    if (
      data.resolution &&
      videoModel.supportedResolutions &&
      videoModel.supportedResolutions.length > 0 &&
      !videoModel.supportedResolutions.includes(data.resolution)
    ) {
      return fail({
        message: t("post.errors.unsupportedResolution", {
          model: data.model,
          resolution: data.resolution,
          supported: videoModel.supportedResolutions.join(", "),
        }),
        errorType: ErrorResponseTypes.BAD_REQUEST,
      });
    }

    // Per-second rate (resolution override first) x seconds x markup,
    // rounded UP to 0.1 credit (never under-bills).
    const creditCost = videoClipCredits(
      videoModel,
      durationSeconds,
      data.resolution,
    );

    logger.debug("[VideoGen] Starting video generation", {
      model: data.model,
      provider: videoModel.apiProvider,
      creditCost,
      durationSeconds,
      promptLength: data.prompt.length,
    });

    // Fail-closed: a paid model with a resolved cost of 0 must never generate for free.
    if (creditCost <= 0) {
      return fail({
        message: t("post.errors.modelUnavailable"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }

    const balanceCheck = await checkMediaBalance(
      user,
      creditCost,
      locale,
      logger,
      videoModel.id,
      { reserve: true },
    );
    if (!balanceCheck.success) {
      return balanceCheck;
    }
    const { tCredits, holdId, releaseHold } = balanceCheck.data;
    let holdSettled = false;

    try {
      // One fixture-aware fetch per generation - carries the repeat counter for
      // poll loops, so it must not be recreated per call.
      const fetchImpl = createFixtureFetch(toolExecutionContext, logger);

      // Own storage URLs sit behind the auth-gated files route: read them here
      // with the caller's permissions and hand providers a data URI (they have
      // no session, so a private-thread URL 404s for them). See
      // resolveMediaReference.
      let resolvedFrameReferences: typeof data.frameReferences;
      if (data.frameReferences) {
        resolvedFrameReferences = [];
        for (const frame of data.frameReferences) {
          const url = await resolveMediaReference(
            frame.url,
            user,
            logger,
            locale,
          );
          if (!url) {
            return withHttpFailureSource(
              logger,
              fail({
                message: t("post.errors.referenceUnavailable"),
                errorType: ErrorResponseTypes.NOT_FOUND,
              }),
              "handler-result",
              "video-reference-unavailable",
            );
          }
          const resolvedFrame = { ...frame, url };
          if (url !== frame.url && invalidBookend(resolvedFrame)) {
            return fail({
              message: t("post.errors.inputMediaRequired"),
              errorType: ErrorResponseTypes.BAD_REQUEST,
            });
          }
          resolvedFrameReferences.push(resolvedFrame);
        }
      }
      let resolvedSeedImageUrl: string | undefined;
      if (seedImageUrl) {
        const url = await resolveMediaReference(
          seedImageUrl,
          user,
          logger,
          locale,
        );
        if (!url) {
          return withHttpFailureSource(
            logger,
            fail({
              message: t("post.errors.referenceUnavailable"),
              errorType: ErrorResponseTypes.NOT_FOUND,
            }),
            "handler-result",
            "video-reference-unavailable",
          );
        }
        resolvedSeedImageUrl = url;
      }

      let generationResult: ResponseType<GeneratedVideo>;
      await onProgress?.("running");
      switch (videoModel.apiProvider) {
        case ApiProvider.MODELSLAB: {
          const result = await generateVideoWithModelsLab({
            providerModel: videoModel.providerModel,
            prompt: data.prompt,
            durationSeconds,
            aspectRatio: aspectRatio,
            resolution: data.resolution,
            inputImageUrl: resolvedSeedImageUrl,
            signal: toolExecutionContext.abortSignal,
            onProviderJobId,
            logger,
            locale,
            fetchImpl,
          });
          if (!result.success) {
            generationResult = result;
            break;
          }
          const { data: providerResult } = result;
          if (!("policyRefused" in providerResult)) {
            generationResult = success(providerResult);
            break;
          }
          const evidence = {
            model: videoModel.id,
            providerModel: videoModel.providerModel,
            stage: providerResult.stage,
            providerJobId: providerResult.providerJobId,
            httpStatus: providerResult.httpStatus,
          };
          const refusal = withHttpFailureSource(
            logger,
            fail({
              message: t(
                platform === Platform.AI ||
                  toolExecutionContext.currentToolMessageId
                  ? "post.errors.providerPolicyRefusedTool"
                  : "post.errors.providerPolicyRefused",
              ),
              errorType: ErrorResponseTypes.BAD_REQUEST,
            }),
            "handler-result",
            "video-provider-content-rejected",
            evidence,
          );
          logger.info(
            OperationalOutcome.MODELSLAB_VIDEO_POLICY_REFUSED,
            evidence,
          );
          markHttpRefusalReported(refusal);
          return refusal;
        }

        case ApiProvider.UNBOTTLED:
          generationResult = await generateVideoWithUnbottled({
            // The remote instance cannot read our storage: send the resolved
            // references (data URIs for own files), never our portable paths.
            input: resolvedFrameReferences
              ? { ...data, frameReferences: resolvedFrameReferences }
              : data,
            user,
            locale,
            logger,
            toolExecutionContext,
            platform,
          });
          break;

        case ApiProvider.OPENROUTER: {
          const result = await generateVideoWithOpenRouter({
            providerModel: videoModel.providerModel,
            prompt: data.prompt,
            durationSeconds: durationSeconds,
            aspectRatio: aspectRatio,
            resolution: data.resolution,
            frameReferences: resolvedFrameReferences,
            negativePrompt: data.negativePrompt,

            generateAudio: videoModel.generateAudio ?? false,
            supportedFrameImages: videoModel.supportedFrameImages,
            allowedPassthroughParameters:
              videoModel.allowedPassthroughParameters,
            onProviderJobId,
            logger,
            locale,
            // Records the job from submit to its terminal poll (id + cost).
            fetchImpl: trackOpenRouterFetch(fetchImpl, {
              logger,
              modelId: videoModel.id,
              threadId: toolExecutionContext.threadId,
              messageId: toolExecutionContext.aiMessageId,
            }),
          });
          if (!result.success) {
            generationResult = result;
            break;
          }
          const { data: providerResult } = result;
          if (!("policyRefused" in providerResult)) {
            generationResult = success(providerResult);
            break;
          }
          const evidence = {
            model: videoModel.id,
            providerModel: videoModel.providerModel,
            stage: providerResult.stage,
            providerJobId: providerResult.providerJobId,
            providerRequestId: providerResult.providerRequestId,
            httpStatus: providerResult.httpStatus,
            policySubject: providerResult.policySubject ?? null,
          };
          const refusal = withHttpFailureSource(
            logger,
            fail({
              message: t(
                platform === Platform.AI ||
                  toolExecutionContext.currentToolMessageId
                  ? "post.errors.providerPolicyRefusedTool"
                  : "post.errors.providerPolicyRefused",
              ),
              errorType: ErrorResponseTypes.BAD_REQUEST,
            }),
            "handler-result",
            "video-provider-content-rejected",
            evidence,
          );
          // One provider decision, one count. The caller still receives the refusal.
          logger.info(
            OperationalOutcome.OPENROUTER_VIDEO_POLICY_REFUSED,
            evidence,
          );
          markHttpRefusalReported(refusal);
          return refusal;
        }

        case ApiProvider.AIMLAPI:
          generationResult = await generateVideoWithAimlapi({
            providerModel: videoModel.providerModel,
            prompt: data.prompt,
            durationSeconds,
            // Unset, AI/ML API renders 720p; the route's first resolution is
            // the one creditCostPerSecond prices.
            resolution: data.resolution ?? videoModel.supportedResolutions?.[0],
            generateAudio: videoModel.generateAudio ?? false,
            onProviderJobId,
            logger,
            locale,
            fetchImpl,
          });
          break;

        case ApiProvider.VENICE_AI:
          generationResult = await generateVideoWithVenice({
            providerModel: videoModel.providerModel,
            prompt: data.prompt,
            durationSeconds,
            aspectRatio,
            resolution: data.resolution,
            negativePrompt: data.negativePrompt,
            generateAudio: videoModel.generateAudio ?? true,
            inputImageUrl: resolvedSeedImageUrl,
            onProviderJobId,
            logger,
            locale,
            fetchImpl,
          });
          break;

        default:
          return fail({
            message: t("post.errors.providerUnsupported", {
              label: videoModel.apiProvider,
            }),
            errorType: ErrorResponseTypes.BAD_REQUEST,
          });
      }

      if (!generationResult.success) {
        if (
          videoModel.apiProvider === ApiProvider.OPENROUTER &&
          (generationResult.errorType?.errorKey ===
            ErrorResponseTypes.NOT_FOUND.errorKey ||
            generationResult.errorType?.errorKey ===
              ErrorResponseTypes.VALIDATION_ERROR.errorKey)
        ) {
          return generationResult;
        }
        // A third-party reference link the provider could not use (a web page,
        // a 404 like the made-up example.com frame of prod 2026-11-27): name
        // the link problem, not the provider's wording.
        const referenceUrls = [
          ...(resolvedFrameReferences ?? []).map((frame) => frame.url),
          ...(resolvedSeedImageUrl ? [resolvedSeedImageUrl] : []),
        ];
        const unusable =
          videoModel.apiProvider === ApiProvider.UNBOTTLED
            ? null
            : await findUnusableReference({
                urls: [...new Set(referenceUrls)],
                fetchImpl,
                logger,
                logTag: "VideoGen",
                model: videoModel.id,
                provider: videoModel.apiProvider,
                providerError: generationResult.message,
              });
        if (unusable) {
          return withHttpFailureSource(
            logger,
            fail({
              message:
                unusable.reason === "notMedia"
                  ? t("post.errors.referenceNotImage", { host: unusable.host })
                  : t("post.errors.referenceUnreachable", {
                      host: unusable.host,
                      status: String(unusable.status ?? "-"),
                    }),
              errorType: ErrorResponseTypes.BAD_REQUEST,
            }),
            "handler-result",
            unusable.reason === "notMedia"
              ? "video-reference-not-media"
              : "video-reference-unreachable",
          );
        }
        return providerFailure(generationResult.message, t, logger, {
          model: videoModel.id,
          apiProvider: videoModel.apiProvider,
          referenceCount: referenceUrls.length,
        });
      }

      await onProgress?.("saving");
      const generated = generationResult.data;
      let finalDurationSeconds = generated.durationSeconds ?? durationSeconds;
      // Remote instance: what it charged (never marked up twice). Otherwise the
      // provider's real cost x markup when reported (OpenRouter usage.cost),
      // else the priced estimate. A route whose rejected jobs the provider
      // still bills carries that cost on its delivered clips (failed-job factor).
      // The ledger keeps the reported cost as is.
      let finalCreditCost =
        generated.creditCost ??
        chargeMediaGeneration({
          apiProvider: videoModel.apiProvider,
          upstreamCostUsd:
            generated.upstreamCostUsd === undefined
              ? undefined
              : generated.upstreamCostUsd * getRouteFailedJobFactor(videoModel),
          listedCredits: creditCost,
          reportsUpstreamCost:
            videoModel.apiProvider === ApiProvider.OPENROUTER ||
            videoModel.apiProvider === ApiProvider.AIMLAPI,
          model: videoModel.id,
          logTag: "VideoGen",
          logger,
        });

      // Upload to our storage so the URL is persistent and access-controlled.
      // Incognito threads have no server-side thread row — the file is owned by
      // the caller's leadId and served only to that lead (browser).
      // Standalone calls (tool page, no thread) MUST be re-hosted too: provider
      // URLs like OpenRouter's are authed, so a raw one is unplayable in the
      // browser. They get a fresh thread-less namespace: owned by the account
      // when logged in (never swept as guest media), by the leadId for guests.
      const scThreadId = toolExecutionContext.threadId ?? crypto.randomUUID();
      const isLeadOwned = toolExecutionContext.threadId
        ? toolExecutionContext.rootFolderId === DefaultFolderId.INCOGNITO
        : user.isPublic;
      // Provider URL fallback for a failed upload; byte results have none.
      let videoUrl: string | undefined = generated.videoUrl;
      // Measured clip length (mp4 mvhd) of what was actually delivered.
      let measuredSeconds: number | undefined;
      let undelivered: Extract<MediaDownload, { delivered: false }> | null =
        null;
      try {
        const storage = getStorageAdapter();
        let videoBuffer: Buffer | null = null;
        let ext = "mp4";
        if (generated.videoBuffer) {
          videoBuffer = generated.videoBuffer;
          ext = generated.videoUrl.includes("webm") ? "webm" : "mp4";
        } else if (generated.videoBytes) {
          if (generated.videoBytes.byteLength === 0) {
            undelivered = { delivered: false, reason: "empty", status: 200 };
          } else {
            videoBuffer = Buffer.from(generated.videoBytes);
            ext = generated.mimeType.includes("webm") ? "webm" : "mp4";
          }
        } else {
          // Some providers (OpenRouter) serve the finished video from an authed
          // endpoint — download WITH the provider's headers, else it 401s and we
          // store a tiny error JSON as a broken .mp4.
          const download = await readDeliveredMedia(
            await fetchImpl(generated.videoUrl, {
              headers: generated.downloadHeaders,
            }),
          );
          if (download.delivered) {
            videoBuffer = download.buffer;
            ext = generated.videoUrl.includes("webm") ? "webm" : "mp4";
          } else if (
            // A remote instance's own file URL is not readable from here (its
            // repository already verified delivery): keep its URL as before.
            download.reason === "empty" ||
            videoModel.apiProvider !== ApiProvider.UNBOTTLED
          ) {
            undelivered = download;
          }
        }
        if (videoBuffer) {
          measuredSeconds =
            ext === "mp4" ? readMp4DurationSeconds(videoBuffer) : undefined;
          const uploadResult = await storage.uploadFile(videoBuffer, {
            filename: `generated-video-${Date.now()}.${ext}`,
            mimeType: `video/${ext}`,
            threadId: scThreadId,
            userId: isLeadOwned ? undefined : user.id,
            leadId: isLeadOwned ? user.leadId : undefined,
          });
          videoUrl = uploadResult.url;
        } else if (!undelivered) {
          // eslint-disable-next-line restricted/restricted-syntax -- intentional throw to fall through to catch
          throw new Error("Remote video not readable from this instance");
        }
      } catch (uploadErr) {
        logger.error(
          "[VideoGen] Failed to upload to storage, using provider URL",
          {
            error:
              uploadErr instanceof Error
                ? uploadErr.message
                : String(uploadErr),
            hasProviderUrl: generated.videoUrl !== undefined,
          },
        );
      }
      // A 4xx/5xx or zero-byte video is no video: never bill for it.
      if (undelivered) {
        logger.error("[VideoGen] Provider returned no video - not billed", {
          model: videoModel.id,
          provider: videoModel.apiProvider,
          reason: undelivered.reason,
          status: undelivered.status,
        });
        return fail({
          message: t("post.errors.generationFailedUnknown"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }
      // Byte results (Venice) have no URL to fall back to: never bill for a
      // video the user cannot open, never inline the bytes as a data: URI.
      if (!videoUrl) {
        return fail({
          message: t("post.errors.storageFailed"),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }

      // Never bill seconds that were not delivered: a clip measurably shorter
      // than requested is billed at its real length (logged as an error so a
      // provider param regression surfaces in the error log).
      const billableSeconds = billableVideoSeconds(
        finalDurationSeconds,
        measuredSeconds,
      );
      if (billableSeconds < finalDurationSeconds) {
        logger.error("[VideoGen] Delivered clip shorter than requested", {
          model: videoModel.id,
          provider: videoModel.apiProvider,
          providerModel: videoModel.providerModel,
          requestedSeconds: finalDurationSeconds,
          measuredSeconds,
          listedCredits: finalCreditCost,
        });
        if (videoModel.apiProvider !== ApiProvider.UNBOTTLED) {
          finalCreditCost = Math.min(
            finalCreditCost,
            videoClipCredits(videoModel, billableSeconds, data.resolution),
          );
        }
        finalDurationSeconds = billableSeconds;
      }

      // Billed only here, after the clip is stored: a remote (UNBOTTLED)
      // result is billed at the remote's charge, never before these checks.
      const deductResult = await deductMediaCredits(
        user,
        finalCreditCost,
        VIDEO_GEN_ALIAS, // ledger id, translated when shown
        locale,
        logger,
        tCredits,
        {
          modelId: videoModel.id,
          apiProvider: videoModel.apiProvider,
          providerJobId: generated.providerJobId,
        },
        generated.upstreamCostUsd,
        holdId ? [holdId] : undefined,
      );
      if (!deductResult.success) {
        return deductResult;
      }
      holdSettled = true;

      logger.debug("[VideoGen] Video generated successfully", {
        model: data.model,
        creditCost: finalCreditCost,
        durationSeconds: finalDurationSeconds,
      });

      const toolMessageId = toolExecutionContext.currentToolMessageId;
      if (toolMessageId && !user.isPublic) {
        const month = new Date().toISOString().slice(0, 7);
        const slug = `${data.prompt
          .toLowerCase()
          .replaceAll(/[^a-z0-9]+/g, "-")
          .replaceAll(/^-|-$/g, "")
          .slice(0, 60)}-${toolMessageId}`;
        void Promise.all([
          import("../cortex/mounts/gens"),
          import("../cortex/embeddings/sync-virtual"),
        ])
          .then(([{ readGenPath }, { syncVirtualNodeToEmbedding }]) => {
            const path = `/gens/video/${month}/${slug}.md`;
            return readGenPath(user.id, path)
              .then(
                (result) =>
                  result &&
                  syncVirtualNodeToEmbedding(
                    user.id,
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
        videoUrl,
        creditCost: finalCreditCost,
        durationSeconds: finalDurationSeconds,
      });
    } finally {
      await releaseHold?.(holdSettled);
    }
  }

  /**
   * A human's explicit model pick wins; AI/MCP callers (or an empty pick) get
   * the favorite/skill model.
   */
  static async getRequestDefaults(
    ctx: {
      user: JwtPayloadType;
      toolExecutionContext: ToolExecutionContext;
      platform: Platform;
    },
    requestedModel: string | undefined,
  ): Promise<Partial<VideoGenerationPostRequestInput>> {
    if (
      keepsExplicitMediaModel(ctx.platform, requestedModel, (model) =>
        Object.hasOwn(videoGenModelDefinitions, model),
      )
    ) {
      return {};
    }
    const { getEnvAvailability } = await import("../env-availability");
    const availability = await getEnvAvailability();
    const userId =
      ctx.user && !ctx.user.isPublic && "id" in ctx.user
        ? ctx.user.id
        : undefined;
    // The stream already resolved this (client favorite config -> favorite
    // -> skill -> default) in setup and advertised it in the system prompt.
    // Re-querying the favorite from the DB diverged whenever the client's
    // favorite was not a saved row: a different model generated than the
    // one the user picked. Only stream-less callers re-run the cascade.
    let sel: VideoGenModelSelection | undefined =
      ctx.toolExecutionContext.resolvedMediaSelections?.videoGenModelSelection;
    if (!sel && userId) {
      const { resolveSkillFavoriteContext } =
        await import("../skills/resolver");
      const { ModalityResolver } =
        await import("../ai-stream/repository/core/modality-resolver");
      const { favorite, skill } = await resolveSkillFavoriteContext({
        favoriteId: ctx.toolExecutionContext.favoriteId ?? null,
        skillId: ctx.toolExecutionContext.skillId ?? null,
        userId,
      });
      sel = ModalityResolver.resolveVideoGenSelection({ favorite, skill });
    }
    const model = filterVideoGenModels(sel, ctx.user, availability)[0]?.id;
    if (!model) {
      return {};
    }
    return { model };
  }
}
