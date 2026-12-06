/**
 * Image Upscale Repository
 * Venice upscaler, billed per image after the result is stored.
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
import { fetchPublicUrl } from "next-vibe/core/utils/ssrf-guard";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";

import { createFixtureFetch } from "../ai-stream/testing/fetch-cache";
import { getStorageAdapter } from "../chat/storage/index";
import { getEnvAvailability } from "../env-availability";
import { readImageDimensions } from "../image-generation/image-dimensions";
import { MediaStudioRepository } from "../media-studio/repository";
import { toStudioSettings } from "../media-studio/settings";
import {
  checkMediaBalance,
  deductMediaCredits,
  parseBase64DataUri,
  resolveMediaReference,
} from "../shared/media-generation";
import { UPSCALE_IMAGE_ALIAS } from "./constants";
import type {
  ImageUpscalePostRequestOutput,
  ImageUpscalePostResponseOutput,
} from "./definition";
import type { ImageUpscaleT } from "./i18n";
import {
  DEFAULT_UPSCALE_FACTOR,
  IMAGE_UPSCALER,
  isImageUpscaleAvailable,
  upscaleCredits,
} from "./models";
import { upscaleWithVenice } from "./providers/venice";

const BYTES_PER_MB = 1024 * 1024;

export class ImageUpscaleRepository {
  static submit(
    data: ImageUpscalePostRequestOutput,
    user: JwtPayloadType,
    locale: CountryLanguage,
    logger: EndpointLogger,
    t: ImageUpscaleT,
    toolExecutionContext: ToolExecutionContext,
  ): Promise<ResponseType<ImageUpscalePostResponseOutput>> {
    const factor = data.scale ?? DEFAULT_UPSCALE_FACTOR;
    return MediaStudioRepository.run({
      save: !toolExecutionContext.threadId && data.saveToStudio,
      kind: "image",
      model: IMAGE_UPSCALER.id,
      // A stable, locale-free title: the gallery shows "Upscaled 2x" in the
      // viewer's language from the stored settings.
      title: `${String(factor)}x`,
      settings: toStudioSettings({ ...data, scale: factor }),
      user,
      locale,
      logger,
      generate: () =>
        ImageUpscaleRepository.upscale(
          data,
          user,
          locale,
          logger,
          t,
          toolExecutionContext,
        ),
    });
  }

  /** The source image as bytes, or a user-facing failure. */
  private static async loadSource(
    inputMediaUrl: string,
    user: JwtPayloadType,
    locale: CountryLanguage,
    logger: EndpointLogger,
    t: ImageUpscaleT,
    fetchImpl: typeof globalThis.fetch,
  ): Promise<ResponseType<Buffer>> {
    const reference = await resolveMediaReference(
      inputMediaUrl,
      user,
      logger,
      locale,
      (reason) =>
        logger.info("[Upscale] Source image not resolvable", { reason }),
    );
    if (!reference) {
      return fail({
        message: t("post.errors.imageUnavailable"),
        errorType: ErrorResponseTypes.NOT_FOUND,
      });
    }
    const inline = parseBase64DataUri(reference);
    if (inline) {
      return success(Buffer.from(inline.base64, "base64"));
    }
    const response = await fetchPublicUrl(reference, fetchImpl);
    if (!response?.ok) {
      const host = URL.canParse(reference) ? new URL(reference).host : "-";
      logger.info("[Upscale] Source image download failed", {
        host,
        status: response?.status ?? null,
        blocked: response === null,
      });
      void response?.body?.cancel().catch(() => undefined);
      return fail({
        message: t("post.errors.imageUnreachable", {
          host,
          status: String(response?.status ?? "-"),
        }),
        errorType: ErrorResponseTypes.NOT_FOUND,
      });
    }
    return success(Buffer.from(await response.arrayBuffer()));
  }

  static async upscale(
    data: ImageUpscalePostRequestOutput,
    user: JwtPayloadType,
    locale: CountryLanguage,
    logger: EndpointLogger,
    t: ImageUpscaleT,
    toolExecutionContext: ToolExecutionContext,
  ): Promise<ResponseType<ImageUpscalePostResponseOutput>> {
    const model = IMAGE_UPSCALER;
    const factor = data.scale ?? DEFAULT_UPSCALE_FACTOR;
    if (!isImageUpscaleAvailable(await getEnvAvailability(), model)) {
      return fail({
        message: t("post.errors.providerUnavailable"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
    const fetchImpl = createFixtureFetch(toolExecutionContext, logger);
    const source = await ImageUpscaleRepository.loadSource(
      data.inputMediaUrl,
      user,
      locale,
      logger,
      t,
      fetchImpl,
    );
    if (!source.success) {
      return source;
    }
    const input = source.data;
    if (input.length > model.maxInputBytes) {
      return fail({
        message: t("post.errors.tooLarge", {
          limit: Math.round(model.maxInputBytes / BYTES_PER_MB),
        }),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }
    const inputSize = readImageDimensions(input);
    if (!inputSize) {
      return fail({
        message: t("post.errors.notAnImage"),
        errorType: ErrorResponseTypes.INVALID_FORMAT_ERROR,
      });
    }
    if (inputSize.width * inputSize.height < model.minInputPixels) {
      return fail({
        message: t("post.errors.tooSmall", {
          width: inputSize.width,
          height: inputSize.height,
        }),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }

    const creditCost = upscaleCredits(factor, model);
    const balance = await checkMediaBalance(
      user,
      creditCost,
      locale,
      logger,
      model.id,
      { reserve: true },
    );
    if (!balance.success) {
      return balance;
    }
    const { tCredits, holdId, releaseHold } = balance.data;
    let holdSettled = false;
    try {
      const upscaled = await upscaleWithVenice({
        providerModel: model.providerModel,
        image: input,
        factor,
        logger,
        t,
        fetchImpl,
      });
      if (!upscaled.success) {
        return upscaled;
      }
      const outcome = upscaled.data;
      if (!outcome.ok) {
        return fail({
          message:
            outcome.kind === "contentRejected"
              ? t("post.errors.contentRejected")
              : t("post.errors.upscaleFailed", { error: outcome.message }),
          errorType:
            outcome.kind === "contentRejected"
              ? ErrorResponseTypes.BAD_REQUEST
              : ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }
      const outputSize = readImageDimensions(outcome.image);
      if (outcome.image.length === 0 || !outputSize) {
        logger.error("[Upscale] Provider returned no image - not billed", {
          bytes: outcome.image.length,
          providerJobId: outcome.providerJobId ?? null,
        });
        return fail({
          message: t("post.errors.noImage"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }

      // Always our own storage: a data: URI must never reach a tool result.
      // Incognito chats and guests own the file by lead, never by user id.
      const threadId = toolExecutionContext.threadId ?? crypto.randomUUID();
      const leadOwned = toolExecutionContext.threadId
        ? toolExecutionContext.rootFolderId === DefaultFolderId.INCOGNITO
        : user.isPublic;
      const uploaded = await getStorageAdapter().uploadFile(outcome.image, {
        filename: `upscaled-${String(factor)}x-${Date.now()}.png`,
        mimeType: "image/png",
        threadId,
        userId: leadOwned ? undefined : user.id,
        leadId: leadOwned ? user.leadId : undefined,
      });

      const deducted = await deductMediaCredits(
        user,
        creditCost,
        UPSCALE_IMAGE_ALIAS,
        locale,
        logger,
        tCredits,
        {
          modelId: model.id,
          apiProvider: model.apiProvider,
          providerJobId: outcome.providerJobId,
        },
        undefined,
        holdId ? [holdId] : undefined,
      );
      if (!deducted.success) {
        return deducted;
      }
      holdSettled = true;

      logger.debug("[Upscale] Image upscaled", {
        factor,
        creditCost,
        inputWidth: inputSize.width,
        inputHeight: inputSize.height,
        outputWidth: outputSize.width,
        outputHeight: outputSize.height,
      });
      return success({
        imageUrl: uploaded.url,
        creditCost,
        width: outputSize.width,
        height: outputSize.height,
      });
    } finally {
      await releaseHold?.(holdSettled);
    }
  }
}
