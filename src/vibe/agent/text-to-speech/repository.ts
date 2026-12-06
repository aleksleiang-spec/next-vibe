/**
 * Text-to-Speech Repository
 * Routes TTS requests to the correct provider based on the voice model's ApiProvider.
 */

import "server-only";

import {
  DefaultFolderId,
  type ToolExecutionContext,
} from "next-vibe/core/execution-context";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { getLanguageFromLocale } from "next-vibe/core/i18n/core/language-utils";
import type { RequestDefaultsContext } from "next-vibe/core/route/handler";
import {
  type ErrorResponseType,
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import {
  httpCallerForLogger,
  withHttpFailureSource,
} from "next-vibe/logger/security-event";
import type { EndpointLogger } from "next-vibe/logger/types";

import { protectedBalance } from "@/credits/anti-farming/spending";
import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";
import { CreditRepository } from "@/credits/repository";
import { formatCreditAmount } from "@/products/credit-money";

import { createFixtureFetch } from "../ai-stream/testing/fetch-cache";
import { readSpeechLanguagePreference } from "../chat/settings/speech-language";
import { getStorageAdapter } from "../chat/storage/index";
import { getEnvAvailability } from "../env-availability";
import {
  MediaStudioRepository,
  type ProviderJobIdRecorder,
} from "../media-studio/repository";
import { toStudioSettings } from "../media-studio/settings";
import { calculateTtsCreditCost } from "../models/models";
import { UncensoredConsentRepository } from "../models/uncensored-consent/repository";
import { keepsExplicitMediaModel } from "../shared/media-generation";
import { resolveTtsLanguage } from "../shared/speech-language";
import { ModelSelectionType } from "../skills/enum";
import type {
  TextToSpeechPostRequestInput,
  TextToSpeechPostRequestOutput,
  TextToSpeechPostResponseOutput,
} from "./definition";
import type { TextToSpeechT } from "./i18n";
import {
  calculateTtsCharge,
  calculateTtsUpstreamCost,
  getBestTtsModel,
  TtsModelId,
  type VoiceModelSelection,
} from "./models";
import { isRetryableTtsNetworkError } from "./provider-retry";
import { type TtsOutputOptions, TtsSynthesis } from "./synthesis";

export { TTS_FORMATS_BY_PROVIDER, TTS_SPEED_PROVIDERS } from "./synthesis";

export class TextToSpeechRepository {
  static async getRequestDefaults(
    ctx: RequestDefaultsContext,
    requestedVoice: string | undefined,
  ): Promise<Partial<TextToSpeechPostRequestInput>> {
    const selection =
      ctx.toolExecutionContext.resolvedMediaSelections?.voiceModelSelection;
    if (
      !selection ||
      keepsExplicitMediaModel(ctx.platform, requestedVoice, (id) =>
        Object.values(TtsModelId).some((voice) => voice === id),
      )
    ) {
      return {};
    }

    const model = getBestTtsModel(
      selection,
      ctx.user,
      await getEnvAvailability(),
    );
    return model ? { voiceId: model.id } : {};
  }

  /**
   * Convert text to speech using model-based provider routing
   */
  static submit(
    data: TextToSpeechPostRequestOutput,
    user: JwtPayloadType,
    locale: CountryLanguage,
    logger: EndpointLogger,
    t: TextToSpeechT,
    toolExecutionContext: ToolExecutionContext,
  ): Promise<ResponseType<TextToSpeechPostResponseOutput>> {
    return MediaStudioRepository.run({
      save: !toolExecutionContext.threadId && data.saveToStudio,
      kind: "speech",
      model: data.voiceId,
      title: data.text,
      settings: toStudioSettings(data),
      user,
      locale,
      logger,
      generate: ({ recordProviderJobId }) =>
        TextToSpeechRepository.convertTextToSpeech(
          data,
          user,
          locale,
          logger,
          t,
          toolExecutionContext,
          {},
          recordProviderJobId,
        ),
    });
  }

  static async convertTextToSpeech(
    data: TextToSpeechPostRequestOutput,
    user: JwtPayloadType,
    locale: CountryLanguage,
    logger: EndpointLogger,
    t: TextToSpeechT,
    /** Fixture chain of the calling stream — provider calls bind it. */
    toolExecutionContext: ToolExecutionContext,
    /** Audio format + speed (the /v1/audio/speech API); default mp3, 1x. */
    output: TtsOutputOptions = {},
    onProviderJobId?: ProviderJobIdRecorder,
  ): Promise<
    ResponseType<TextToSpeechPostResponseOutput & { voiceId: TtsModelId }>
  > {
    if (!data.voiceId) {
      return fail({
        message: t("post.errors.not_found.title"),
        errorType: ErrorResponseTypes.NOT_FOUND,
      });
    }
    const availability = await getEnvAvailability();
    const selection: VoiceModelSelection = {
      selectionType: ModelSelectionType.MANUAL,
      manualModelId: data.voiceId,
    };
    const languagePreference =
      data.language ?? (await readSpeechLanguagePreference(user, "tts"));
    const requestedLanguage = resolveTtsLanguage(languagePreference, locale);
    const { primary, failureReason } = TtsSynthesis.resolvePrimaryWithReason({
      selection,
      user,
      availability,
      requestedLanguage,
      output,
    });
    if (!primary) {
      logger.warn("[TTS] No TTS provider available", {
        voiceId: data.voiceId,
        requestedLanguage: requestedLanguage ?? null,
        languageSource: data.language
          ? "request"
          : languagePreference
            ? "preference"
            : "locale",
        failureReason,
      });
      return fail({
        message:
          failureReason === "unsupported-language"
            ? t("post.errors.unsupportedLanguage")
            : t("post.errors.noTtsProviderConfigured"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
    const consent = await UncensoredConsentRepository.gate({
      content: primary.content,
      modelName: primary.name,
      user,
      locale,
      logger,
    });
    if (!consent.success) {
      return consent;
    }
    const language = requestedLanguage ?? getLanguageFromLocale(locale);

    logger.debug("[TTS] Starting text-to-speech conversion", {
      voiceId: data.voiceId,
      provider: primary.apiProvider,
      language,
      textLength: data.text.length,
    });

    const tCredits = creditsScopedTranslation.scopedT(locale).t;

    // Check minimum balance upfront
    const balanceResult = await CreditRepository.getBalance(
      user,
      logger,
      tCredits,
      locale,
    );

    if (!balanceResult.success) {
      logger.error("[TTS] Failed to check balance", {
        error: balanceResult.message,
      });
      return fail({
        message: t("post.errors.balanceCheckFailed"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }

    // Price of THIS request at the selected voice's own rate: the balance
    // must cover it (a deduction later only takes what is left).
    const characterCount = data.text.length;
    const authorizeBalance = async (
      modelOption: typeof primary,
    ): Promise<ErrorResponseType | undefined> => {
      const estimatedCredits = calculateTtsCreditCost(
        modelOption,
        characterCount,
      );

      const eligible = await protectedBalance(
        user.id,
        user.leadId,
        modelOption.id,
        balanceResult.data.total,
        estimatedCredits,
        tCredits,
        locale,
      );
      if (!eligible.success) {
        return eligible;
      }
      if (balanceResult.data.total < estimatedCredits) {
        const wallet = {
          free: balanceResult.data.free,
          expiring: balanceResult.data.expiring,
          permanent: balanceResult.data.permanent,
          earned: balanceResult.data.earned,
          freeStatus: balanceResult.data.freeStatus,
        };
        const creditsPerCharacter = modelOption.creditCostPerCharacter;
        // Read Aloud and Speech Studio handle this response and offer a
        // top-up. Keep the refusal and the quoted amounts in the request log.
        const browserUi =
          modelOption === primary &&
          toolExecutionContext.callerToolCallId === undefined &&
          httpCallerForLogger(logger)?.requestContext?.fetchSite === "same-origin";
        (browserUi ? logger.info : logger.warn).bind(logger)("[TTS] Insufficient credits", {
          apiProvider: modelOption.apiProvider,
          userKind: user.isPublic ? "public" : "user",
          // Per occurrence, outside the fingerprint (balance < minimum proves
          // the refusal; characterCount drives the minimum).
          refusalDetail: {
            balance: balanceResult.data.total,
            minimum: estimatedCredits,
            eligibleBalance: eligible.data,
            checkedVoice: modelOption.id === primary.id ? "primary" : "fallback",
            hadHttpRequest: toolExecutionContext.requestId !== undefined,
            calledByTool: toolExecutionContext.callerToolCallId !== undefined,
            shortfallCredits: estimatedCredits - balanceResult.data.total,
            voiceId: modelOption.id,
            creditsPerCharacter,
            characterCount,
            wallet,
            userId: user.isPublic ? null : user.id,
            leadId: user.leadId,
          },
        });
        return withHttpFailureSource(
          logger,
          fail({
            message: t("post.errors.insufficientCredits", {
              balance: formatCreditAmount(balanceResult.data.total, locale),
              minimum: formatCreditAmount(estimatedCredits, locale),
            }),
            errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
          }),
          "handler-result",
          "speech-wallet-below-text-estimate",
          {
            model: modelOption.id,
            balanceCredits: balanceResult.data.total,
            eligibleCredits: eligible.data,
            requiredCredits: estimatedCredits,
            creditsPerCharacter,
            characterCount,
            wallet,
          },
        );
      }

      return undefined;
    };
    const balanceError = await authorizeBalance(primary);
    if (balanceError) {
      return balanceError;
    }

    // One fixture-aware fetch per conversion - carries the repeat counter, so
    // it must not be recreated per call.
    const fetchImpl = createFixtureFetch(toolExecutionContext, logger);

    try {
      const generated = await TtsSynthesis.run({
        text: data.text,
        language,
        requestedLanguage,
        primary,
        selection,
        user,
        availability,
        logger,
        t,
        fetchImpl,
        output,
        signal: toolExecutionContext.abortSignal,
        caller: {
          kind: "endpoint",
          hasHttpRequest: toolExecutionContext.requestId !== undefined,
          hasToolCall: toolExecutionContext.callerToolCallId !== undefined,
        },
        authorizeFallback: async (model) => {
          const fallbackConsent = await UncensoredConsentRepository.gate({
            content: model.content,
            modelName: model.name,
            user,
            locale,
            logger,
          });
          return fallbackConsent.success
            ? authorizeBalance(model)
            : fallbackConsent;
        },
      });
      if (!generated.success) {
        return generated;
      }
      const {
        model: modelOption,
        providerCostUsd,
        providerJobId,
      } = generated.data;
      let { audioUrl } = generated.data;
      if (providerJobId) {
        onProviderJobId?.(providerJobId);
      }

      // Upload to storage so message history only ever carries a URL — a data
      // URI in the tool result blows up the model context on later turns.
      // Incognito threads have no server-side thread row — the file is owned
      // by the caller's leadId and served only to that lead (browser).
      const scThreadId =
        toolExecutionContext.threadId ??
        (data.saveToStudio ? crypto.randomUUID() : undefined);
      if (scThreadId && audioUrl.startsWith("data:")) {
        try {
          const commaIdx = audioUrl.indexOf(",");
          const mimeType =
            audioUrl.slice(5, commaIdx).split(";")[0] || "audio/mpeg";
          const audioBuffer = Buffer.from(
            audioUrl.slice(commaIdx + 1),
            "base64",
          );
          const isIncognito = toolExecutionContext.threadId
            ? toolExecutionContext.rootFolderId === DefaultFolderId.INCOGNITO
            : user.isPublic;
          const ext =
            mimeType === "audio/mpeg"
              ? "mp3"
              : (mimeType.split("/")[1] ?? "mp3");
          const storage = getStorageAdapter();
          const uploadResult = await storage.uploadFile(audioBuffer, {
            filename: `generated-speech-${Date.now()}.${ext}`,
            mimeType,
            threadId: scThreadId,
            userId: isIncognito ? undefined : user.id,
            leadId: isIncognito ? user.leadId : undefined,
          });
          audioUrl = uploadResult.url;
        } catch (uploadErr) {
          logger.error("[TTS] Failed to upload audio to storage", {
            error: parseError(uploadErr).message,
          });
        }
      }

      if (scThreadId && (!audioUrl || audioUrl.startsWith("data:"))) {
        return fail({
          message: t("post.errors.audioFetchFailed"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }

      logger.debug("[TTS] Text-to-speech conversion successful", {
        audioSize: audioUrl.length,
        provider: modelOption.apiProvider,
      });

      // Bill the real upstream charge when the provider reported one,
      // otherwise the voice's own per-character rate. Same markup either way.
      const creditsNeeded = calculateTtsCharge(
        modelOption,
        characterCount,
        providerCostUsd,
      );

      logger.debug("[TTS] Billing TTS request", {
        characterCount,
        creditsNeeded,
        providerCostUsd,
        voiceId: modelOption.id,
        apiProvider: modelOption.apiProvider,
      });

      // Deduct credits AFTER successful completion
      const deductResult = await CreditRepository.deductCreditsForTTS(
        user,
        creditsNeeded,
        logger,
        locale,
        tCredits,
        {
          modelId: modelOption.id,
          apiProvider: modelOption.apiProvider,
          providerJobId,
        },
        calculateTtsUpstreamCost(modelOption, characterCount, providerCostUsd),
      );

      if (!deductResult.success) {
        logger.error("[TTS] Failed to deduct credits", { creditsNeeded });
        return fail({
          message: t("post.errors.creditsFailed", {
            error: deductResult.message,
          }),
          errorType: ErrorResponseTypes.PAYMENT_ERROR,
        });
      }

      if (deductResult.data.partialDeduction) {
        logger.debug("[TTS] Partial credit deduction (insufficient funds)", {
          requestedCost: creditsNeeded,
          characterCount,
        });
      }

      return success({
        audioUrl,
        creditCost: creditsNeeded,
        voiceId: modelOption.id,
      });
    } catch (error) {
      const errorMessage = parseError(error).message;
      logger.error("[TTS] Failed to convert text to speech", {
        error: errorMessage,
        voiceId: data.voiceId,
      });

      return fail({
        message: isRetryableTtsNetworkError(
          error instanceof Error ? error : errorMessage,
        )
          ? t("post.errors.providerUnavailable")
          : t("post.errors.conversionFailed", { error: errorMessage }),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
  }
}
