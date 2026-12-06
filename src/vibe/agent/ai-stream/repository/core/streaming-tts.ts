/**
 * Streaming TTS Handler
 * Buffers streaming text and generates TTS audio chunks at sentence boundaries
 *
 * This is used in the ai-stream to emit AUDIO_CHUNK events as text streams in.
 */

import "server-only";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { getLanguageFromLocale } from "next-vibe/core/i18n/core/language-utils";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";

import { protectionEnv } from "@/credits/anti-farming/env";
import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";
import { CreditRepository } from "@/credits/repository";

import {
  DefaultFolderId,
  type ToolExecutionContext,
} from "../../../../core/execution-context";
import { ChatMessageRole } from "../../../chat/enum";
import { readSpeechLanguagePreference } from "../../../chat/settings/speech-language";
import { getStorageAdapter } from "../../../chat/storage/index";
import type { MessagesWsEmit } from "../../../chat/threads/[threadId]/messages/emitter";
import type { AgentEnvAvailability } from "../../../env-availability";
import { calculateTtsCreditCost } from "../../../models/models";
import { UncensoredConsentRepository } from "../../../models/uncensored-consent/repository";
import { checkMediaBalance } from "../../../shared/media-generation";
import { resolveTtsLanguage } from "../../../shared/speech-language";
import { ModelSelectionType } from "../../../skills/enum";
import { scopedTranslation as ttsTranslation } from "../../../text-to-speech/i18n";
import {
  TtsChargeMeter,
  type TtsModelOption,
  type VoiceModelSelection,
} from "../../../text-to-speech/models";
import {
  TtsSynthesis,
  type TtsSynthesizedAudio,
} from "../../../text-to-speech/synthesis";
import {
  calculateVoiceCloneCredits,
  PRIMARY_VOICE_CLONE_ROUTE,
  VOICE_CLONE_ROUTES,
  type VoiceCloneRoute,
} from "../../../text-to-speech/voices/clone-models";
import { VoicesRepository } from "../../../text-to-speech/voices/repository";
import type { VoiceForSynthesis } from "../../../text-to-speech/voices/types";
import { createFixtureFetch } from "../../testing/fetch-cache";
import { serializeError } from "../errors/error-utils";
import { findTtsChunkBoundary } from "./streaming-tts-boundary";
import { toStoredAudioUrl } from "./streaming-tts-storage";

/**
 * Streaming TTS Handler
 * Collects streaming text and emits TTS audio chunks
 *
 * Uses a look-ahead strategy: while a chunk is playing on the client (~5-10s),
 * the next chunk's TTS is already being generated in parallel so it's ready
 * the moment the client finishes playing the current one.
 */
/** A synthesized chunk: a stock voice or the caller's cloned voice route. */
type StreamingTtsAudio = Omit<TtsSynthesizedAudio, "model"> & {
  model: TtsSynthesizedAudio["model"] | VoiceCloneRoute;
};

export class StreamingTTSHandler {
  private buffer = "";
  private chunkIndex = 0;
  private isInsideThinkTag = false;
  private isInsideChatTag = false;
  private messageId: string | null = null;
  private threadId: string | null = null;
  private readonly wsEmit: MessagesWsEmit;
  private readonly logger: EndpointLogger;
  private readonly locale: CountryLanguage;
  private readonly languageOverride: string | undefined;
  private requestedLanguage: string | undefined;
  private readonly voiceModelSelection: VoiceModelSelection;
  private readonly user: JwtPayloadType;
  private readonly availability: AgentEnvAvailability;
  /** Bound fixture/live fetch for the external TTS provider calls. */
  private readonly fetchImpl: typeof globalThis.fetch;
  private readonly abortSignal: AbortSignal;
  /** Incognito threads have no server-side row: chunk files belong to the lead. */
  private readonly isIncognito: boolean;
  private isEnabled: boolean;
  private cancellation = new AbortController();

  private get isCancelled(): boolean {
    return this.cancellation.signal.aborted;
  }

  /**
   * Cached resolved TTS model. `false` = not yet resolved. `null` = no provider available.
   * Resolved once on first TTS attempt to avoid per-chunk resolution overhead.
   */
  private resolvedTtsModel: TtsModelOption | null | false = false;
  /**
   * The caller's own cloned voice for this reply (picked in their skill or
   * favorite, or their read-aloud voice). `false` = not yet resolved,
   * `null` = none usable: the stock voice of the selection speaks.
   */
  private clonedVoice: VoiceForSynthesis | null | false = false;
  private totalSkillsProcessed = 0;
  /**
   * Bills each chunk at the voice's own rate (or the provider's real cost),
   * deducting only the growth of the rounded total across chunks.
   */
  private readonly chargeMeter = new TtsChargeMeter();
  /**
   * Sequential generation chain: at most one TTS API call in-flight at a time.
   * The next chunk's generation starts as soon as the previous one resolves,
   * giving exactly one chunk of look-ahead without hammering the API.
   */
  private generationChain: Promise<void> = Promise.resolve();

  constructor(params: {
    wsEmit: MessagesWsEmit;
    logger: EndpointLogger;
    locale: CountryLanguage;
    voiceModelSelection: VoiceModelSelection;
    language?: string;
    user: JwtPayloadType;
    enabled: boolean;
    availability: AgentEnvAvailability;
    toolExecutionContext: ToolExecutionContext;
  }) {
    this.wsEmit = params.wsEmit;
    this.logger = params.logger;
    this.locale = params.locale;
    this.languageOverride = params.language;
    this.voiceModelSelection = params.voiceModelSelection;
    this.user = params.user;
    this.availability = params.availability;
    this.fetchImpl = createFixtureFetch(
      params.toolExecutionContext,
      params.logger,
    );
    this.abortSignal = params.toolExecutionContext.abortSignal;
    this.isEnabled = params.enabled;
    this.isIncognito =
      params.toolExecutionContext.rootFolderId === DefaultFolderId.INCOGNITO;
  }

  /**
   * Set the current message ID (called when assistant message is created)
   */
  setMessageId(messageId: string): void {
    this.messageId = messageId;
  }

  /**
   * Set the thread ID (called when the stream starts for a thread)
   */
  setThreadId(threadId: string): void {
    this.threadId = threadId;
  }

  /**
   * Check if TTS is enabled
   */
  get enabled(): boolean {
    return this.isEnabled;
  }

  /**
   * Add a text delta to the buffer.
   * May trigger TTS generation if a boundary is detected.
   *
   * Buffer manipulation is synchronous and fast - TTS generation runs in
   * the background via `generationChain`, so this never blocks on the
   * Eden AI API.
   */
  addDelta(delta: string): void {
    this.addDeltaInternal(delta);
  }

  private addDeltaInternal(delta: string): void {
    if (!this.isEnabled || this.isCancelled) {
      return;
    }

    if (!this.messageId) {
      this.logger.debug("[Streaming TTS] Skipping - no messageId set yet");
      return;
    }

    // Track think tag state
    if (delta.includes("<think>")) {
      this.isInsideThinkTag = true;
      this.logger.debug("[Streaming TTS] Entered <think> tag");
    }
    if (delta.includes("</think>")) {
      this.isInsideThinkTag = false;
      // Clear any think content from buffer
      this.buffer = this.stripSpecialTags(this.buffer);
      this.logger.debug("[Streaming TTS] Exited </think> tag, buffer cleared");
      return;
    }

    // Track Chat tag state (case-insensitive)
    if (/<Chat>/i.test(delta)) {
      this.isInsideChatTag = true;
      this.logger.debug("[Streaming TTS] Entered <Chat> tag");
    }
    if (/<\/Chat>/i.test(delta)) {
      this.isInsideChatTag = false;
      // Clear any Chat content from buffer
      this.buffer = this.stripSpecialTags(this.buffer);
      this.logger.debug("[Streaming TTS] Exited </Chat> tag, buffer cleared");
      return;
    }

    // Skip content inside think or Chat tags
    if (this.isInsideThinkTag || this.isInsideChatTag) {
      this.logger.debug("[Streaming TTS] Skipping - inside special tag", {
        isInsideThinkTag: this.isInsideThinkTag,
        isInsideChatTag: this.isInsideChatTag,
      });
      return;
    }

    // Add to buffer
    this.buffer += delta;
    this.logger.debug("[Streaming TTS] Buffer updated", {
      newBufferLength: this.buffer.length,
      bufferPreview: this.buffer.slice(0, 100),
    });

    // Check if we should emit a chunk (non-blocking - generation runs in background)
    this.checkAndEmit();
  }

  /**
   * Check if buffer should be emitted.
   *
   * When a boundary is detected, the text is captured and generation + emission
   * is appended to `generationChain`.  The buffer is cleared immediately so new
   * deltas keep flowing without blocking on the TTS API.
   *
   * Because generation is sequential (one API call at a time), we get exactly
   * one chunk of look-ahead: while chunk N plays on the client, chunk N+1's
   * generation is already running - but N+2 won't start until N+1 finishes.
   */
  private checkAndEmit(): void {
    // Several sentences can arrive in one burst: cut every complete chunk.
    for (;;) {
      const cleanBuffer = this.stripSpecialTags(this.buffer).trimStart();
      const cut = findTtsChunkBoundary(cleanBuffer, this.chunkIndex === 0);
      if (cut <= 0) {
        return;
      }
      // Capture text & index, keep the rest buffered so deltas keep flowing
      const textToEmit = cleanBuffer.slice(0, cut).trim();
      this.buffer = cleanBuffer.slice(cut);
      if (textToEmit.length === 0) {
        continue;
      }
      const idx = this.chunkIndex++;

      // Chain onto generationChain: sequential generation (1 API call at a time)
      // but non-blocking for delta processing
      this.generationChain = this.generationChain.then(() =>
        this.generateAndEmitChunk(textToEmit, idx),
      );
    }
  }

  /**
   * Generate TTS audio for a chunk and emit it over WebSocket.
   * Runs inside `generationChain` - sequential, one at a time.
   */
  private async generateAndEmitChunk(
    text: string,
    chunkIdx: number,
  ): Promise<void> {
    if (!this.isEnabled || this.isCancelled) {
      return;
    }

    if (!this.messageId) {
      this.logger.warn("[Streaming TTS] No message ID set - skipping chunk");
      return;
    }

    const cleanText = this.stripMarkdownForTTS(text);
    if (cleanText.trim().length === 0) {
      this.logger.debug("[Streaming TTS] Empty text after cleanup - skipping");
      return;
    }

    this.logger.debug("[Streaming TTS] Generating TTS for chunk", {
      chunkIndex: chunkIdx,
      textLength: cleanText.length,
      textPreview: cleanText.slice(0, 100),
    });

    const audioSignal = this.cancellation.signal;
    const signal = AbortSignal.any([this.abortSignal, audioSignal]);
    let hasAudio = false;
    try {
      const generated = await this.generateTTS(
        cleanText,
        signal,
        audioSignal,
        chunkIdx,
      );
      if (signal.aborted) {
        return;
      }
      const audioDataUrl = generated
        ? await toStoredAudioUrl({
            audioUrl: generated.audioUrl,
            threadId: this.threadId,
            messageId: this.messageId,
            chunkIndex: chunkIdx,
            owner: this.isIncognito
              ? { leadId: this.user.leadId }
              : { userId: this.user.id },
            storage: getStorageAdapter(),
            logger: this.logger,
          })
        : null;

      if (signal.aborted) {
        return;
      }
      if (generated && audioDataUrl) {
        hasAudio = true;
        if (this.wsEmit) {
          this.wsEmit("audio-chunk", {
            urlPathParams: { threadId: this.threadId ?? "" },
            responseData: {
              audioMessageId: this.messageId,
              audioData: audioDataUrl,
              chunkIndex: chunkIdx,
              audioIsFinal: false,
              audioText: cleanText,
            },
          });
        }

        this.logger.debug("[Streaming TTS] Emitted audio chunk successfully", {
          chunkIndex: chunkIdx,
          textLength: cleanText.length,
          audioDataLength: audioDataUrl.length,
        });

        // Track skill count for credit deduction
        this.totalSkillsProcessed += cleanText.length;

        // Real upstream cost when the provider reported one (Eden AI),
        // otherwise the selected voice's own per-character rate.
        const creditsNeeded = this.chargeMeter.addChunk(
          generated.model,
          cleanText.length,
          generated.providerCostUsd,
        );
        if (creditsNeeded > 0) {
          const { t: creditsT } = creditsScopedTranslation.scopedT(this.locale);
          const { model, providerJobId } = generated;
          const deductResult = await CreditRepository.deductCreditsForTTS(
            this.user,
            creditsNeeded,
            this.logger,
            this.locale,
            creditsT,
            {
              modelId: model.id,
              apiProvider: model.apiProvider,
              providerJobId,
            },
            this.chargeMeter.consumePendingCost(model.apiProvider),
          );

          if (deductResult.success) {
            this.logger.debug("[Streaming TTS] Credits deducted", {
              skills: cleanText.length,
              credits: creditsNeeded,
              partial: deductResult.data.partialDeduction,
            });
          } else {
            this.logger.warn("[Streaming TTS] Failed to deduct credits", {
              skills: cleanText.length,
              creditsNeeded,
            });
          }
        }
      } else if (this.isEnabled) {
        this.reportProviderFailure();
        const modelOption = this.resolvedTtsModel || null;
        this.logger.warn("[Streaming TTS] TTS conversion returned null", {
          modelId: modelOption?.id ?? null,
          apiProvider: modelOption?.apiProvider ?? null,
          locale: this.locale,
          selectionType: this.voiceModelSelection.selectionType,
          ttsRequestEvidence: {
            chunkIndex: chunkIdx,
            inputChars: cleanText.length,
          },
        });
      }
    } catch (error) {
      if (signal.aborted) {
        return;
      }
      if (!hasAudio) {
        this.reportProviderFailure();
      }
      this.logger.error("[Streaming TTS] Error generating TTS", {
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
        chunkIndex: chunkIdx,
        textLength: cleanText.length,
      });
    }
  }

  private reportProviderFailure(): void {
    if (this.isEnabled) {
      this.isEnabled = false;
      this.emitVoiceError(
        ttsTranslation
          .scopedT(this.locale)
          .t("post.errors.server_error.description"),
        ErrorResponseTypes.EXTERNAL_SERVICE_ERROR.errorKey,
      );
    }
  }

  private emitVoiceError(
    message: string,
    errorCode:
      | typeof ErrorResponseTypes.EXTERNAL_SERVICE_ERROR.errorKey
      | typeof ErrorResponseTypes.PAYMENT_REQUIRED.errorKey,
  ): void {
    if (this.wsEmit && !this.isCancelled && !this.abortSignal.aborted) {
      this.wsEmit("error", {
        urlPathParams: { threadId: this.threadId ?? "" },
        responseData: {
          messages: [
            {
              id: crypto.randomUUID(),
              role: ChatMessageRole.ERROR,
              content: message,
              parentId: null,
              sequenceId: null,
              model: null,
              skill: null,
              metadata: null,
              errorMessage: message,
              errorCode,
              createdAt: new Date(),
              updatedAt: new Date(),
            },
          ],
        },
      });
    }
  }

  private async generateTTS(
    text: string,
    signal: AbortSignal,
    audioSignal: AbortSignal,
    chunkIndex: number,
  ): Promise<StreamingTtsAudio | null> {
    if (this.clonedVoice === false) {
      this.clonedVoice = await VoicesRepository.resolveChatVoice(
        this.user,
        this.voiceModelSelection,
        this.locale,
        this.logger,
      );
    }
    if (this.clonedVoice) {
      return this.generateClonedTTS(text, this.clonedVoice, signal);
    }
    // Resolve model once and cache. Emit WS error only on first failed resolution.
    if (this.resolvedTtsModel === false) {
      const languagePreference =
        this.languageOverride ??
        (await readSpeechLanguagePreference(this.user, "tts"));
      this.requestedLanguage = resolveTtsLanguage(
        languagePreference,
        this.locale,
      );
      const { primary, failureReason } = TtsSynthesis.resolvePrimaryWithReason({
        selection: this.voiceModelSelection,
        user: this.user,
        availability: this.availability,
        requestedLanguage: this.requestedLanguage,
        output: {},
      });
      this.resolvedTtsModel = primary;

      if (!primary) {
        const { t } = ttsTranslation.scopedT(this.locale);
        const message =
          failureReason === "unsupported-language"
            ? t("post.errors.unsupportedLanguage")
            : t("post.errors.noTtsProviderConfigured");
        this.logger.error("[Streaming TTS] No TTS provider available", {
          selectionType: this.voiceModelSelection.selectionType,
          voiceId:
            this.voiceModelSelection.selectionType === ModelSelectionType.MANUAL
              ? this.voiceModelSelection.manualModelId
              : null,
          requestedLanguage: this.requestedLanguage ?? null,
          languageSource: this.languageOverride
            ? "request"
            : languagePreference
              ? "preference"
              : "locale",
          failureReason,
        });
        this.emitVoiceError(
          message,
          ErrorResponseTypes.EXTERNAL_SERVICE_ERROR.errorKey,
        );
        // Disable TTS for this session to avoid per-chunk error spam
        this.isEnabled = false;
      }
    }

    const modelOption = this.resolvedTtsModel;
    if (!modelOption) {
      return null;
    }

    if (
      protectionEnv.FREE_MODEL_MODE === "enforce" ||
      protectionEnv.FREE_CLUSTER_MODE === "enforce"
    ) {
      const gate = await checkMediaBalance(
        this.user,
        calculateTtsCreditCost(modelOption, text.length),
        this.locale,
        this.logger,
        modelOption.id,
      );
      if (!gate.success) {
        this.emitVoiceError(serializeError(gate), gate.errorType.errorKey);
        this.isEnabled = false;
        return null;
      }
    }
    const { t } = ttsTranslation.scopedT(this.locale);
    const generated = await TtsSynthesis.run({
      text,
      language: this.requestedLanguage ?? getLanguageFromLocale(this.locale),
      requestedLanguage: this.requestedLanguage,
      primary: modelOption,
      selection: this.voiceModelSelection,
      user: this.user,
      availability: this.availability,
      logger: this.logger,
      t,
      fetchImpl: this.fetchImpl,
      output: {},
      signal,
      caller: {
        kind: "streaming",
        turnSignal: this.abortSignal,
        audioSignal,
        chunkIndex,
      },
      authorizeFallback: async (model) => {
        const consent = await UncensoredConsentRepository.gate({
          content: model.content,
          modelName: model.name,
          user: this.user,
          locale: this.locale,
          logger: this.logger,
        });
        if (!consent.success) {
          return consent;
        }
        const balance = await checkMediaBalance(
          this.user,
          calculateTtsCreditCost(model, text.length),
          this.locale,
          this.logger,
          model.id,
        );
        return balance.success ? undefined : balance;
      },
    });
    if (!generated.success) {
      if (generated.availabilityFailure && !signal.aborted) {
        this.emitVoiceError(
          generated.message,
          ErrorResponseTypes.EXTERNAL_SERVICE_ERROR.errorKey,
        );
        this.isEnabled = false;
      }
      return null;
    }
    // The remaining chunks keep the working voice unless its route also fails.
    this.resolvedTtsModel = generated.data.model;
    return generated.data;
  }

  /** One chunk in the caller's own cloned voice (Fish Audio via OpenRouter). */
  private async generateClonedTTS(
    text: string,
    voice: VoiceForSynthesis,
    signal: AbortSignal,
  ): Promise<StreamingTtsAudio | null> {
    if (
      protectionEnv.FREE_MODEL_MODE === "enforce" ||
      protectionEnv.FREE_CLUSTER_MODE === "enforce"
    ) {
      const gate = await checkMediaBalance(
        this.user,
        calculateVoiceCloneCredits(text.length),
        this.locale,
        this.logger,
        PRIMARY_VOICE_CLONE_ROUTE.id,
      );
      if (!gate.success) {
        this.emitVoiceError(serializeError(gate), gate.errorType.errorKey);
        this.isEnabled = false;
        return null;
      }
    }
    const { t } = ttsTranslation.scopedT(this.locale);
    const generated = await TtsSynthesis.runClone({
      text,
      voice,
      routes: VOICE_CLONE_ROUTES,
      logger: this.logger,
      t,
      fetchImpl: this.fetchImpl,
      output: {},
      signal,
    });
    if (!generated.success) {
      if (!signal.aborted) {
        this.emitVoiceError(
          generated.message,
          ErrorResponseTypes.EXTERNAL_SERVICE_ERROR.errorKey,
        );
        this.isEnabled = false;
      }
      return null;
    }
    const { route, ...audio } = generated.data;
    return { ...audio, model: route };
  }

  /**
   * Flush any remaining content in the buffer.
   * Call this when the stream ends.
   *
   * 1. Enqueues any remaining buffer text for generation
   * 2. Awaits ALL pending background generations
   * 3. Emits the final isFinal marker
   */
  async flush(): Promise<void> {
    this.logger.debug("[Streaming TTS] flush() called", {
      isEnabled: this.isEnabled,
      hasMessageId: !!this.messageId,
      messageId: this.messageId,
      bufferLength: this.buffer.length,
      bufferPreview: this.buffer.slice(0, 100),
    });

    if (!this.isEnabled || !this.messageId || this.isCancelled) {
      this.logger.debug(
        "[Streaming TTS] flush() skipped - not enabled, no messageId, or cancelled",
      );
      return;
    }

    // Enqueue remaining buffer content for generation
    const cleanBuffer = this.stripSpecialTags(this.buffer).trim();
    this.logger.debug("[Streaming TTS] flush() cleanBuffer", {
      cleanBufferLength: cleanBuffer.length,
      cleanBufferPreview: cleanBuffer.slice(0, 100),
    });

    if (cleanBuffer.length > 0) {
      const idx = this.chunkIndex++;
      this.buffer = "";

      // Chain like normal chunks
      this.generationChain = this.generationChain.then(() =>
        this.generateAndEmitChunk(cleanBuffer, idx),
      );
    } else {
      this.logger.debug("[Streaming TTS] flush() - no content to emit");
    }

    // Wait for ALL background generations + emissions to finish
    await this.generationChain;

    // Emit final chunk marker
    if (this.chunkIndex > 0 && this.wsEmit && !this.isCancelled) {
      this.wsEmit("audio-chunk", {
        urlPathParams: { threadId: this.threadId ?? "" },
        responseData: {
          audioMessageId: this.messageId,
          audioData: "",
          chunkIndex: this.chunkIndex,
          audioIsFinal: true,
          audioText: "",
        },
      });
    }

    // Reset state
    this.buffer = "";
    this.isInsideThinkTag = false;
    this.isInsideChatTag = false;
  }

  /**
   * Cancel all pending and future TTS generation.
   * Call this on stream abort / client disconnect to stop wasting API calls
   * and credit deductions for audio that will never be played.
   */
  cancel(): void {
    this.cancellation.abort();
    this.buffer = "";
    this.logger.debug(
      "[Streaming TTS] Cancelled - no further chunks will generate",
    );
  }

  /**
   * Reset the handler for a new message
   */
  reset(): void {
    this.buffer = "";
    this.chunkIndex = 0;
    this.isInsideThinkTag = false;
    this.isInsideChatTag = false;
    this.messageId = null;
    this.cancellation = new AbortController();
    this.generationChain = Promise.resolve();
  }

  /**
   * Strip special tags (think and Chat) from text
   */
  private stripSpecialTags(text: string): string {
    let result = text;

    // Remove closed think tags
    result = result.replaceAll(/<think>[\s\S]*?<\/think>/gi, "");
    // Remove unclosed think tags
    result = result.replaceAll(/<think>[\s\S]*/gi, "");
    // Remove orphaned closing tags
    result = result.replaceAll("</think>", "");

    // Remove closed Chat tags
    result = result.replaceAll(/<Chat>[\s\S]*?<\/Chat>/gi, "");
    // Remove unclosed Chat tags
    result = result.replaceAll(/<Chat>[\s\S]*/gi, "");

    return result;
  }

  /**
   * Strip markdown formatting for TTS
   */
  private stripMarkdownForTTS(text: string): string {
    let result = text;

    // Remove code blocks
    result = result.replaceAll(/```[\s\S]*?```/g, "");

    // Remove inline code
    result = result.replaceAll(/`([^`]+)`/g, "$1");

    // Remove bold/italic markers
    result = result.replaceAll(/(\*\*|__)(.*?)\1/g, "$2");
    result = result.replaceAll(/(\*|_)(.*?)\1/g, "$2");

    // Remove heading markers
    result = result.replaceAll(/^#{1,6}\s+/gm, "");

    // Remove blockquote markers
    result = result.replaceAll(/^>\s+/gm, "");

    // Remove list markers
    result = result.replaceAll(/^[\s]*[-*+]\s+/gm, "");
    result = result.replaceAll(/^[\s]*\d+\.\s+/gm, "");

    // Remove links - keep text
    result = result.replaceAll(/\[([^\]]+)\]\([^)]+\)/g, "$1");

    // Clean up extra whitespace
    result = result.replaceAll(/\s+/g, " ").trim();

    return result;
  }
}

/**
 * Create a streaming TTS handler
 */
export function createStreamingTTSHandler(params: {
  wsEmit: MessagesWsEmit;
  logger: EndpointLogger;
  locale: CountryLanguage;
  voiceModelSelection: VoiceModelSelection;
  language?: string;
  user: JwtPayloadType;
  enabled: boolean;
  availability: AgentEnvAvailability;
  /** The stream's fixture chain — binds record/replay for the TTS provider calls. */
  toolExecutionContext: ToolExecutionContext;
}): StreamingTTSHandler {
  return new StreamingTTSHandler(params);
}
