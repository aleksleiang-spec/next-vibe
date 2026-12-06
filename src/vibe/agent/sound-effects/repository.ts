/**
 * Sound Effect Repository
 * Venice audio routes, billed per generated second after the file is stored.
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
import type { EndpointLogger } from "next-vibe/logger/types";

import { createFixtureFetch } from "../ai-stream/testing/fetch-cache";
import { getStorageAdapter } from "../chat/storage/index";
import { getEnvAvailability } from "../env-availability";
import {
  MediaStudioRepository,
  type ProviderJobIdRecorder,
  type StudioProgress,
} from "../media-studio/repository";
import { toStudioSettings } from "../media-studio/settings";
import { ApiProvider, isApiProviderAvailable } from "../models/models";
import { UncensoredConsentRepository } from "../models/uncensored-consent/repository";
import {
  checkMediaBalance,
  deductMediaCredits,
} from "../shared/media-generation";
import { SOUND_EFFECT_ALIAS } from "./constants";
import type {
  SoundEffectPostRequestOutput,
  SoundEffectPostResponseOutput,
} from "./definition";
import type { SoundEffectsT } from "./i18n";
import {
  getSoundEffectModel,
  resolveSoundEffectSeconds,
  soundEffectCredits,
} from "./models";
import { generateSoundWithVenice } from "./providers/venice";

const EXTENSIONS: Readonly<Record<string, string>> = {
  "audio/mpeg": "mp3",
  "audio/mp3": "mp3",
  "audio/wav": "wav",
  "audio/x-wav": "wav",
  "audio/flac": "flac",
  "audio/mp4": "m4a",
};

export class SoundEffectRepository {
  static submit(
    data: SoundEffectPostRequestOutput,
    user: JwtPayloadType,
    locale: CountryLanguage,
    logger: EndpointLogger,
    t: SoundEffectsT,
    toolExecutionContext: ToolExecutionContext,
  ): Promise<ResponseType<SoundEffectPostResponseOutput>> {
    const model = getSoundEffectModel(data.model);
    return MediaStudioRepository.run({
      save: !toolExecutionContext.threadId && data.saveToStudio,
      kind: "sound",
      model: model.id,
      title: data.prompt,
      settings: toStudioSettings({ ...data, model: model.id }),
      user,
      locale,
      logger,
      generate: ({ progress, recordProviderJobId }) =>
        SoundEffectRepository.generate(
          data,
          user,
          locale,
          logger,
          t,
          toolExecutionContext,
          progress,
          recordProviderJobId,
        ),
    });
  }

  static async generate(
    data: SoundEffectPostRequestOutput,
    user: JwtPayloadType,
    locale: CountryLanguage,
    logger: EndpointLogger,
    t: SoundEffectsT,
    toolExecutionContext: ToolExecutionContext,
    onProgress?: StudioProgress,
    onProviderJobId?: ProviderJobIdRecorder,
  ): Promise<ResponseType<SoundEffectPostResponseOutput>> {
    const model = getSoundEffectModel(data.model);
    if (
      !isApiProviderAvailable(model.apiProvider, await getEnvAvailability())
    ) {
      return fail({
        message: t("post.errors.providerUnavailable", { model: model.name }),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
    const prompt = data.prompt.trim();
    if (prompt.length > model.promptLimit) {
      return fail({
        message: t("post.errors.promptTooLong", {
          model: model.name,
          limit: model.promptLimit,
        }),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }
    const consent = await UncensoredConsentRepository.gate({
      content: model.content,
      modelName: model.name,
      user,
      locale,
      logger,
    });
    if (!consent.success) {
      return consent;
    }

    const seconds = resolveSoundEffectSeconds(model, data.durationSeconds);
    const creditCost = soundEffectCredits(model, seconds);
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
      const fetchImpl = createFixtureFetch(toolExecutionContext, logger);
      await onProgress?.("running");
      let providerJobId: string | undefined;
      const generated = await generateSoundWithVenice({
        providerModel: model.providerModel,
        prompt,
        durationSeconds: seconds,
        loop: model.supportsLoop && data.loop === true,
        onProviderJobId: (id) => {
          providerJobId = id;
          onProviderJobId?.(id);
        },
        logger,
        t,
        fetchImpl,
      });
      if (!generated.success) {
        return generated;
      }
      if (!generated.data.ok) {
        const { failure } = generated.data;
        return fail({
          message:
            failure.kind === "contentRejected"
              ? t("post.errors.contentRejected")
              : t("post.errors.generationFailed", { error: failure.message }),
          errorType:
            failure.kind === "contentRejected"
              ? ErrorResponseTypes.BAD_REQUEST
              : ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }
      const { audio, mimeType } = generated.data.result;
      if (audio.length === 0) {
        logger.error("[SoundFX] Provider returned an empty file - not billed", {
          model: model.id,
          providerJobId: providerJobId ?? null,
        });
        return fail({
          message: t("post.errors.noAudio"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }

      await onProgress?.("saving");
      // Always our own storage: the provider answers with raw bytes, and a
      // data: URI must never reach a tool result. Incognito chats and guests
      // own the file by lead, never by user id.
      const threadId = toolExecutionContext.threadId ?? crypto.randomUUID();
      const leadOwned = toolExecutionContext.threadId
        ? toolExecutionContext.rootFolderId === DefaultFolderId.INCOGNITO
        : user.isPublic;
      const ext = EXTENSIONS[mimeType] ?? "mp3";
      const uploaded = await getStorageAdapter().uploadFile(audio, {
        filename: `sound-effect-${Date.now()}.${ext}`,
        mimeType,
        threadId,
        userId: leadOwned ? undefined : user.id,
        leadId: leadOwned ? user.leadId : undefined,
      });

      const deducted = await deductMediaCredits(
        user,
        creditCost,
        SOUND_EFFECT_ALIAS,
        locale,
        logger,
        tCredits,
        {
          modelId: model.id,
          apiProvider: ApiProvider.VENICE_AI,
          providerJobId,
        },
        undefined,
        holdId ? [holdId] : undefined,
      );
      if (!deducted.success) {
        return deducted;
      }
      holdSettled = true;

      logger.debug("[SoundFX] Sound effect generated", {
        model: model.id,
        seconds,
        creditCost,
        bytes: audio.length,
      });
      return success({
        audioUrl: uploaded.url,
        creditCost,
        generatedSeconds: seconds,
      });
    } finally {
      await releaseHold?.(holdSettled);
    }
  }
}
