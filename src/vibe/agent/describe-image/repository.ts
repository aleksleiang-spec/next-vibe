/**
 * Describe Image Repository
 * Fetches an image by URL and describes it using the configured vision model.
 */

import "server-only";

import { generateText as aiGenerateText } from "ai";
import type { ToolExecutionContext } from "next-vibe/core/execution-context";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";

import { creditPolicyReason } from "@/credits/anti-farming/reason";
import { protectedBalance } from "@/credits/anti-farming/spending";
import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";
import { CreditRepository } from "@/credits/repository";
import { formatCreditAmount } from "@/products/credit-money";

import {
  type OpenUncensoredCharge,
  takeOpenUncensoredCharge,
} from "../ai-stream/providers/openuncensored";
import { isPdfMedia } from "../ai-stream/repository/context/image-media-type";
import { ProviderFactory } from "../ai-stream/repository/core/infra";
import { ModalityResolver } from "../ai-stream/repository/core/modality-resolver";
import { describeWithVisionFallback } from "../ai-stream/repository/handlers/vision-describe";
import { TokenAccumulator } from "../ai-stream/repository/loop/token-accumulator";
import { scopedTranslation as aiStreamTranslation } from "../ai-stream/stream/i18n";
import { mimeFromUrl } from "../chat/storage/url-utils";
import { getEnvAvailability } from "../env-availability";
import { VISION_MINIMUM_BALANCE } from "../shared/constants";
import { downloadVisionMedia } from "../shared/fixture-download";
import {
  parseBase64DataUri,
  rejectMissingRemoteImage,
  rejectPdfInImageTool,
  resolveMediaReference,
} from "../shared/media-generation";
import {
  extractLanguageModelRequestId,
  mergeProviderJobIds,
} from "../shared/provider-job-id";
import { describeOwnMediaPath } from "../shared/remote-media-reference";
import {
  resolveActiveFavoriteConfig,
  resolveFavoriteConfig,
} from "../skills/favorites/repository";
import type {
  DescribeImagePostRequestOutput,
  DescribeImagePostResponseOutput,
} from "./definition";
import type { DescribeImageT } from "./i18n";

export class DescribeImageRepository {
  // Leave time for media resolution, credit checks and the fallback inside the
  // 90-second endpoint budget. Both provider attempts are individually bounded.
  private static readonly VISION_ATTEMPT_TIMEOUT_MS = 35_000;

  static async describeImage(
    data: DescribeImagePostRequestOutput,
    user: JwtPayloadType,
    locale: CountryLanguage,
    logger: EndpointLogger,
    t: DescribeImageT,
    favoriteId: string | undefined,
    /** Fixture chain of the calling stream — the vision model call binds it. */
    toolExecutionContext: ToolExecutionContext,
  ): Promise<ResponseType<DescribeImagePostResponseOutput>> {
    const tCredits = creditsScopedTranslation.scopedT(locale).t;
    const userId = !user.isPublic && "id" in user ? user.id : undefined;

    // Own storage files sit behind the auth-gated files route: read them with
    // the caller's permissions and send the bytes. The provider fetching our
    // URL has no session, so a private-thread file 404s for it.
    const fileReference = await resolveMediaReference(
      data.fileUrl,
      user,
      logger,
      locale,
    );
    if (!fileReference) {
      return fail({
        message: t("post.errors.not_found.description"),
        errorType: ErrorResponseTypes.NOT_FOUND,
      });
    }
    const inlineFile = parseBase64DataUri(fileReference);
    if (inlineFile && isPdfMedia(inlineFile.mimeType, inlineFile.base64)) {
      return rejectPdfInImageTool("describe-image", locale, logger);
    }
    const remoteUrl = inlineFile ? null : URL.parse(fileReference);
    if (!inlineFile && !remoteUrl) {
      return fail({
        message: t("post.errors.not_found.description"),
        errorType: ErrorResponseTypes.NOT_FOUND,
      });
    }

    // Resolve favorite on demand from favoriteId - picks up latest DB state
    const favorite =
      (await resolveFavoriteConfig(favoriteId, userId)) ??
      (await resolveActiveFavoriteConfig(userId));
    const availability = await getEnvAvailability();
    const visionModel = ModalityResolver.resolveImageVisionModel(
      { skill: null, favorite },
      user,
      availability,
    );
    if (!visionModel) {
      return fail({
        message: t("post.errors.noVisionModel"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }

    // Check balance
    const balanceResult = await CreditRepository.getBalance(
      user,
      logger,
      tCredits,
      locale,
    );
    if (!balanceResult.success) {
      return fail({
        message: t("post.errors.balanceCheckFailed"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
    // Cost is only known after the call — refuse up front when the account
    // can't cover even the smallest description instead of going negative.
    if (balanceResult.data.total < VISION_MINIMUM_BALANCE) {
      return fail({
        message: t("post.errors.insufficientCredits", {
          balance: formatCreditAmount(balanceResult.data.total, locale),
          minimum: formatCreditAmount(VISION_MINIMUM_BALANCE, locale),
        }),
        errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
      });
    }

    try {
      const downloaded = remoteUrl
        ? await downloadVisionMedia(remoteUrl, toolExecutionContext, logger)
        : undefined;
      if (downloaded && !downloaded.ok) {
        const { evidence } = downloaded;
        const ownPath = describeOwnMediaPath(remoteUrl);
        const redirectedAppPage =
          ownPath.ownPathKind === "app-page" &&
          evidence.terminalOwnPathKind === "app-page";
        const directPublicLink =
          evidence.redirectHops === 0 &&
          (ownPath.ownPathKind === null || ownPath.ownPathKind === "app-page");
        if (
          evidence.disposition === "http-failure" &&
          evidence.status === 404 &&
          (directPublicLink || redirectedAppPage)
        ) {
          return rejectMissingRemoteImage(
            "describe-image",
            locale,
            logger,
            redirectedAppPage,
          );
        }
        logger.warn("[DescribeImage] Remote media could not be loaded", {
          mediaDownload: evidence,
          ...ownPath,
        });
        return evidence.disposition === "policy-refusal"
          ? fail({
              message: t("post.errors.validation_failed.description"),
              errorType: ErrorResponseTypes.VALIDATION_ERROR,
            })
          : fail({
              message: t("post.errors.not_found.description"),
              errorType: ErrorResponseTypes.NOT_FOUND,
            });
      }
      if (downloaded?.ok && isPdfMedia(downloaded.mediaType, downloaded.data)) {
        return rejectPdfInImageTool("describe-image", locale, logger);
      }
      const mediaData = inlineFile?.base64 ?? downloaded?.data;
      if (!mediaData) {
        return fail({
          message: t("post.errors.not_found.description"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }
      const mimeType =
        inlineFile?.mimeType ??
        (downloaded?.mediaType?.startsWith("image/")
          ? downloaded.mediaType
          : mimeFromUrl(data.fileUrl));
      const wireBilling: {
        charge?: OpenUncensoredCharge;
        deduction?: Awaited<
          ReturnType<typeof CreditRepository.deductCreditsForModelUsage>
        >;
      } = {};
      const outcome = await describeWithVisionFallback({
        model: visionModel,
        mediaSource: inlineFile
          ? data.fileUrl.startsWith("data:")
            ? "inline-upload"
            : "storage-file"
          : "remote-url",
        mediaContext: {
          remoteHost: remoteUrl?.hostname,
          urlExt: remoteUrl
            ? (/\.([a-z0-9]{2,6})$/i
                .exec(remoteUrl.pathname)?.[1]
                ?.toLowerCase() ?? null)
            : undefined,
          mimeType,
        },
        readMediaDownload: () =>
          downloaded && { ...downloaded.evidence, requestedMimeType: mimeType },
        checkCredits: (model) =>
          protectedBalance(
            user.id,
            user.leadId,
            model.id,
            balanceResult.data.total,
            VISION_MINIMUM_BALANCE,
            tCredits,
            locale,
          ),
        resolveFallback: (failedId) =>
          ModalityResolver.resolveImageVisionFallback(
            failedId,
            user,
            availability,
          ),
        logger,
        logTag: "[DescribeImage]",
        attemptBudget: {
          timeoutMs: DescribeImageRepository.VISION_ATTEMPT_TIMEOUT_MS,
          callerSignal: toolExecutionContext.abortSignal,
        },
        run: async (model, abortSignal) => {
          const languageModel = ProviderFactory.getProviderForModel(
            model,
            logger,
            toolExecutionContext,
          ).chat(model.providerModel);
          wireBilling.charge = undefined;
          wireBilling.deduction = undefined;
          try {
            return await aiGenerateText({
              model: languageModel,
              abortSignal,
              messages: [
                {
                  role: "user" as const,
                  content: [
                    // An explicit image media type: a bare image part reaches
                    // OpenRouter as a generic "file" the model can't see.
                    {
                      type: "file" as const,
                      data: mediaData,
                      mediaType: mimeType,
                    },
                    {
                      type: "text" as const,
                      text: data.context
                        ? `${data.context}\n\nDescribe this image in detail.`
                        : "Describe this image in detail. Be comprehensive - include colors, objects, text, layout, and any notable features.",
                    },
                  ],
                },
              ],
            });
          } finally {
            const charge = await takeOpenUncensoredCharge(
              languageModel,
              "describe-image",
            );
            if (charge) {
              wireBilling.charge = charge;
              if (charge.credits > 0) {
                wireBilling.deduction =
                  await CreditRepository.deductCreditsForModelUsage(
                    user,
                    charge.credits,
                    model.id,
                    logger,
                    tCredits,
                    locale,
                    charge.upstreamCost,
                    model.apiProvider,
                    charge.tokenUsage,
                    charge.providerJob,
                  );
              }
            }
          }
        },
      });
      if (!outcome.ok) {
        if (outcome.creditRefusal) {
          return outcome.creditRefusal;
        }
        if (outcome.cancelledByUser) {
          const { t: aiStreamT } = aiStreamTranslation.scopedT(locale);
          return fail({
            message: aiStreamT("errors.userDeclinedTool"),
            errorType: ErrorResponseTypes.VALIDATION_ERROR,
          });
        }
        return fail({
          message: t("post.errors.descriptionFailed", {
            error: outcome.reason,
          }),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }
      const { result, model: usedModel, text: description } = outcome;
      // Same rule as chat turns: providers that report the call's real cost
      // (OpenRouter, NanoGPT, Venice) bill it x markup; others (or a missing
      // cost, logged) bill the listed token price.
      const { credits: creditCost, upstreamCost } =
        wireBilling.charge ??
        TokenAccumulator.chargeSingleCall(
          usedModel,
          {
            inputTokens: result.usage.inputTokens ?? 0,
            outputTokens: result.usage.outputTokens ?? 0,
            cachedInputTokens: 0,
            cacheWriteTokens: 0,
          },
          result.providerMetadata,
          logger,
        );

      logger.debug("[DescribeImage] Description generated", {
        modelId: usedModel.id,
        textLength: description.length,
        creditCost,
      });

      // Deduct credits
      if (creditCost > 0) {
        const deductResult =
          wireBilling.deduction ??
          (await CreditRepository.deductCreditsForModelUsage(
            user,
            creditCost,
            usedModel.id,
            logger,
            tCredits,
            locale,
            upstreamCost,
            usedModel.apiProvider,
            undefined,
            mergeProviderJobIds([
              extractLanguageModelRequestId(result.response),
            ]),
          ));
        if (!deductResult.success) {
          if (creditPolicyReason(deductResult.errorType.errorKey)) {
            return deductResult;
          }
          logger.error("[DescribeImage] Failed to deduct credits", {
            creditCost,
          });
          return fail({
            message: t("post.errors.creditsFailed"),
            errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
          });
        }
      }

      return success({
        text: description,
        model: usedModel.id,
        creditCost,
      });
    } catch (error) {
      const msg = parseError(error).message;
      logger.error("[DescribeImage] Failed", {
        error: msg,
        modelId: visionModel.id,
      });
      return fail({
        message: t("post.errors.descriptionFailed", { error: msg }),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
  }
}
