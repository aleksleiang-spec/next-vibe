/**
 * Media Model Presets
 *
 * Named preset constants for all non-chat model selections used in skill variants.
 * Skills import these instead of writing inline selection objects.
 *
 * Design principles:
 * - imageGen / musicGen / videoGen / vision: tier-based (open-cheap, open-smart, mainstream-smart, etc.)
 *   sorted cheapest within tier first
 * - voice (TTS): character-based (female-warm, male-deep, neutral, etc.)
 *   pinned to a specific voice since persona consistency matters more than price
 * - stt: price-sorted cheapest available (both models are cheap, accuracy matters equally)
 *
 * Usage:
 *   imageGenModelSelection: IMAGE_GEN.openCheap
 *   voiceModelSelection: VOICE.femaleWarm
 *   sttModelSelection: STT.cheap
 */

import type { AudioVisionModelSelection } from "../../../ai-stream/vision-models";
import { AudioVisionModelId } from "../../../ai-stream/vision-models";
import type { ImageGenModelSelection } from "../../../image-generation/models";
import { ImageGenModelId } from "../../../image-generation/models";
import type { MusicGenModelSelection } from "../../../music-generation/models";
import { MusicGenModelId } from "../../../music-generation/models";
import type { SttModelSelection } from "../../../speech-to-text/models";
import { SttModelId } from "../../../speech-to-text/models";
import type { VoiceModelSelection } from "../../../text-to-speech/models";
import { TtsModelId } from "../../../text-to-speech/models";
import type { VideoGenModelSelection } from "../../../video-generation/models";
import { VideoGenModelId } from "../../../video-generation/models";
import {
  ContentLevel,
  IntelligenceLevel,
  ModelSelectionType,
  ModelSortDirection,
  ModelSortField,
} from "../../enum";

// ─── Image Generation ────────────────────────────────────────────────────────
// Open = allows artistic/non-mainstream content; Mainstream = safe/filtered only.
// Cheap = lowest credit cost within tier; Smart = best quality within tier.

export const IMAGE_GEN = {
  /** Cheapest open-content image model. Good default for most skills. */
  openCheap: {
    selectionType: ModelSelectionType.FILTERS,
    contentRange: { min: ContentLevel.OPEN, max: ContentLevel.OPEN },
    sortBy: ModelSortField.PRICE,
    sortDirection: ModelSortDirection.ASC,
  } satisfies ImageGenModelSelection,

  /** Best-quality open-content image model, price as tiebreaker. */
  openSmart: {
    selectionType: ModelSelectionType.FILTERS,
    contentRange: { min: ContentLevel.OPEN, max: ContentLevel.OPEN },
    intelligenceRange: { min: IntelligenceLevel.SMART },
    sortBy: ModelSortField.INTELLIGENCE,
    sortDirection: ModelSortDirection.DESC,
    sortBy2: ModelSortField.PRICE,
    sortDirection2: ModelSortDirection.ASC,
  } satisfies ImageGenModelSelection,

  /**
   * Chroma - the platform default image model (Max, 2026-11-11): on-brand
   * uncensored via Venice, cheap (1 credit/image) and verified working. Set as
   * the default across ALL skills, not just the no-skill constant, since skills
   * resolve their own imageGenModelSelection and would otherwise override it.
   * Price sort as tiebreaker so an env without Venice still resolves a model.
   * Note Chroma is text-to-image only; a reference-image request resolves to an
   * image-input model via the capability guard instead.
   */
  mainstreamCheap: {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: ImageGenModelId.CHROMA,
    sortBy: ModelSortField.PRICE,
    sortDirection: ModelSortDirection.ASC,
  } satisfies ImageGenModelSelection,

  /**
   * Chroma for the "smart" tier too (Max, 2026-11-11): same platform default,
   * with intelligence then price fallback if Chroma is unavailable in an env.
   */
  mainstreamSmart: {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: ImageGenModelId.CHROMA,
    sortBy: ModelSortField.INTELLIGENCE,
    sortDirection: ModelSortDirection.DESC,
    sortBy2: ModelSortField.PRICE,
    sortDirection2: ModelSortDirection.ASC,
  } satisfies ImageGenModelSelection,

  /** Unrestricted - no content filter. Use only for explicitly uncensored skills. */
  uncensoredCheap: {
    selectionType: ModelSelectionType.FILTERS,
    sortBy: ModelSortField.PRICE,
    sortDirection: ModelSortDirection.ASC,
  } satisfies ImageGenModelSelection,

  /** Unrestricted best-quality. Use only for explicitly uncensored creative skills. */
  uncensoredSmart: {
    selectionType: ModelSelectionType.FILTERS,
    intelligenceRange: { min: IntelligenceLevel.SMART },
    sortBy: ModelSortField.INTELLIGENCE,
    sortDirection: ModelSortDirection.DESC,
    sortBy2: ModelSortField.PRICE,
    sortDirection2: ModelSortDirection.ASC,
  } satisfies ImageGenModelSelection,
} as const;

// ─── Music Generation ─────────────────────────────────────────────────────────

export const MUSIC_GEN = {
  /** Cheapest open-content music model. */
  openCheap: {
    selectionType: ModelSelectionType.FILTERS,
    contentRange: { min: ContentLevel.OPEN },
    sortBy: ModelSortField.PRICE,
    sortDirection: ModelSortDirection.ASC,
  } satisfies MusicGenModelSelection,

  /** Best-quality open-content music model. */
  openSmart: {
    selectionType: ModelSelectionType.FILTERS,
    contentRange: { min: ContentLevel.OPEN },
    intelligenceRange: { min: IntelligenceLevel.SMART },
    sortBy: ModelSortField.INTELLIGENCE,
    sortDirection: ModelSortDirection.DESC,
    sortBy2: ModelSortField.PRICE,
    sortDirection2: ModelSortDirection.ASC,
  } satisfies MusicGenModelSelection,

  /** Sonauto Song (ModelsLab) - cheapest available mainstream music model. */
  mainstreamCheap: {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: MusicGenModelId.SONAUTO_SONG,
    sortBy: ModelSortField.PRICE,
    sortDirection: ModelSortDirection.ASC,
  } satisfies MusicGenModelSelection,

  /** Sonauto Song (ModelsLab) - best mainstream music model with intelligence/price fallback. */
  mainstreamSmart: {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: MusicGenModelId.SONAUTO_SONG,
    sortBy: ModelSortField.INTELLIGENCE,
    sortDirection: ModelSortDirection.DESC,
    sortBy2: ModelSortField.PRICE,
    sortDirection2: ModelSortDirection.ASC,
  } satisfies MusicGenModelSelection,

  /** Unrestricted cheapest music model. */
  uncensoredCheap: {
    selectionType: ModelSelectionType.FILTERS,
    sortBy: ModelSortField.PRICE,
    sortDirection: ModelSortDirection.ASC,
  } satisfies MusicGenModelSelection,
} as const;

// ─── Video Generation ─────────────────────────────────────────────────────────
// Note: all current video models are OPEN content, none MAINSTREAM.
// Cheap/smart distinction is the main differentiator.

export const VIDEO_GEN = {
  /** VEO_3_1_FAST - cheapest high-quality video model. Falls back by price if unavailable. */
  cheap: {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: VideoGenModelId.VEO_3_1_FAST,
    sortBy: ModelSortField.PRICE,
    sortDirection: ModelSortDirection.ASC,
  } satisfies VideoGenModelSelection,

  /** Veo 3.1 - best-quality video model with intelligence/price fallback. */
  smart: {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: VideoGenModelId.VEO_3_1,
    sortBy: ModelSortField.INTELLIGENCE,
    sortDirection: ModelSortDirection.DESC,
    sortBy2: ModelSortField.PRICE,
    sortDirection2: ModelSortDirection.ASC,
  } satisfies VideoGenModelSelection,
} as const;

// ─── Voice (TTS) ─────────────────────────────────────────────────────────────
// Voice presets are pinned to specific voices - persona consistency matters
// more than dynamic price selection. Voices differ in character, not just quality.
// Every preset is a voice a configured provider serves on prod (Eden AI for
// the OpenAI voices, NanoGPT for Kokoro / Inworld / Gemini, OpenRouter for
// ElevenLabs v3). The direct ElevenLabs route and the OpenAI-only voices (echo,
// shimmer, fable) have no key there; a preset on them would silently fall back
// to whatever voice is cheapest.
//
// Available voices (from ttsModelDefinitions voiceMeta):
//   OPENAI_ALLOY        - neutral, conversational
//   OPENAI_NOVA         - female, warm
//   OPENAI_ONYX         - male, deep
//   KOKORO_SARAH        - female, clear
//   KOKORO_MICHAEL      - male, confident
//   INWORLD_MINI_ASHLEY - female, lively
//   GEMINI_PUCK         - male, upbeat
//   ELEVENLABS_GEORGE_V3 - male, warm storyteller (ElevenLabs v3 audio tags)

export const VOICE = {
  /** Neutral, conversational. Safe default for general-purpose skills. */
  neutral: {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: TtsModelId.OPENAI_ALLOY,
  } satisfies VoiceModelSelection,

  /** Female, warm. Suits companion / friendly / Thea-style personas. */
  femaleWarm: {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: TtsModelId.OPENAI_NOVA,
  } satisfies VoiceModelSelection,

  /** Male, deep. Suits authoritative / Hermes-style assistant personas. */
  maleDeep: {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: TtsModelId.OPENAI_ONYX,
  } satisfies VoiceModelSelection,

  /** Male, upbeat. Suits storyteller / roleplay / creative personas. */
  maleExpressive: {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: TtsModelId.GEMINI_PUCK,
  } satisfies VoiceModelSelection,

  /**
   * Male, warm narrator on ElevenLabs v3: natural breathing and emotion, and
   * audio tags such as [whispers] or [sighs]. Suits reading stories aloud.
   */
  narrator: {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: TtsModelId.ELEVENLABS_GEORGE_V3,
  } satisfies VoiceModelSelection,

  /** Female, clear. Suits writing assistant / editor / teacher personas. */
  femaleCalm: {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: TtsModelId.KOKORO_SARAH,
  } satisfies VoiceModelSelection,

  /** Female, lively. Suits social / marketer / coach personas. */
  femaleFriendly: {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: TtsModelId.INWORLD_MINI_ASHLEY,
  } satisfies VoiceModelSelection,

  /** Male, confident. Suits legal / financial / professional personas. */
  maleAuthoritative: {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: TtsModelId.KOKORO_MICHAEL,
  } satisfies VoiceModelSelection,
} as const;

// ─── Speech-to-Text ───────────────────────────────────────────────────────────
// Both available models (Whisper, Deepgram Nova 2) are comparable quality/price.
// Use cheapest available as the default.

export const STT = {
  /** Cheapest available STT model. Suitable for all skills. */
  cheap: {
    selectionType: ModelSelectionType.FILTERS,
    sortBy: ModelSortField.PRICE,
    sortDirection: ModelSortDirection.ASC,
  } satisfies SttModelSelection,

  /** OpenAI Whisper - pinned for skills needing consistent STT behavior. */
  whisper: {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: SttModelId.OPENAI_WHISPER,
  } satisfies SttModelSelection,
} as const;

// ─── Audio Vision ─────────────────────────────────────────────────────────────
// Models that analyze audio input (music, speech, sounds).
// Gemini 2.5 Flash is the primary capable model.

export const AUDIO_VISION = {
  /** Cheapest audio analysis model. */
  cheap: {
    selectionType: ModelSelectionType.FILTERS,
    sortBy: ModelSortField.PRICE,
    sortDirection: ModelSortDirection.ASC,
  } satisfies AudioVisionModelSelection,

  /** Gemini 3.8 Flash - pinned for quality-sensitive audio analysis. */
  geminiFlash: {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: AudioVisionModelId.GEMINI_3_8_FLASH,
  } satisfies AudioVisionModelSelection,
} as const;
