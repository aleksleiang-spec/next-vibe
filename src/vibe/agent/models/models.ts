import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import type { IconKey } from "next-vibe/unified-ui/widgets/form-fields/icon-field/icons";

import {
  CREDIT_VALUE_USD,
  STANDARD_MARKUP_PERCENTAGE,
} from "@/products/constants";

import type { ChatModelId, ChatModelOption } from "../ai-stream/models";
import { OPENUNCENSORED_SETTLEMENT_MULTIPLIER } from "../ai-stream/providers/openuncensored-pricing";
import type {
  AudioVisionModelId,
  ImageVisionModelId,
  VideoVisionModelId,
} from "../ai-stream/vision-models";
import type { AgentEnvAvailability } from "../env-availability";
import type { AgentTranslationKey } from "../i18n";
import type {
  ImageGenModelId,
  ImageGenModelOption,
} from "../image-generation/models";
import type {
  MusicGenModelId,
  MusicGenModelOption,
} from "../music-generation/models";
import {
  ContentLevelDB,
  type ContentLevelValue,
  IntelligenceLevelDB,
  type IntelligenceLevelValue,
  ModelSelectionType,
  ModelSortDirection,
  ModelSortField,
  PriceLevel,
  PriceLevelDB,
} from "../skills/enum";
import type { SttModelId, SttModelOption } from "../speech-to-text/models";
import type { TtsModelId, TtsModelOption } from "../text-to-speech/models";
import type {
  VideoGenModelId,
  VideoGenModelOption,
} from "../video-generation/models";
import type { CommercialUseInfo } from "./commercial-use/enum";
import { type Modality, ModelUtility, type ModelUtilityValue } from "./enum";
import { roundUpPrice } from "./model-prices/providers/base";
import { activeTokenRates, type TokenTariff } from "./token-tariffs";

// ============================================
// CORE TYPES AND INTERFACES
// ============================================

/**
 * Model Features - Binary capabilities (slimmed down; modality handled via inputs/outputs)
 */
export interface ModelFeatures {
  streaming: boolean;
  toolCalling: boolean;
  /** When false, temperature must not be sent (e.g. gpt-5-image via OpenRouter rejects it) */
  supportsTemperature?: boolean;
}

/**
 * Model type discriminant - determines which interface the UI renders
 * and which backend endpoint to route to.
 */
export type ModelType = "text" | "image" | "video" | "audio";

/** Union of all model ID enums. Only use where role is truly unknown (e.g. credits validator). */
export type AnyModelId =
  | ChatModelId
  | ImageGenModelId
  | MusicGenModelId
  | VideoGenModelId
  | TtsModelId
  | SttModelId
  | ImageVisionModelId
  | VideoVisionModelId
  | AudioVisionModelId;

/** Embedding models billed via OpenRouter's embeddings API (Cortex + /v1/embeddings). */
export type EmbeddingModelId =
  | "openai/text-embedding-3-small"
  | "openai/text-embedding-3-large"
  | "openai/text-embedding-ada-002"
  | "baai/bge-m3"
  | "qwen/qwen3-embedding-8b"
  | "qwen/qwen3-embedding-4b"
  | "google/gemini-embedding-001"
  | "mistralai/mistral-embed-2312"
  | "mistralai/codestral-embed-2505"
  | "mongodb/voyage-4"
  | "mongodb/voyage-code-4"
  | "intfloat/multilingual-e5-large";

// ============================================
// API PROVIDER
// ============================================

/**
 * API Provider enum - determines which API to use for the model
 */
export enum ApiProvider {
  OPENROUTER = "openrouter",
  CLAUDE_CODE = "claude-code",
  NATIVE_AGENT = "native-agent",
  GAB_AI = "gab-ai",
  FREEDOMGPT = "freedomgpt",
  UNCENSORED_AI = "uncensored-ai",
  VENICE_AI = "venice-ai",
  NANO_GPT = "nano-gpt",
  OPENUNCENSORED = "openuncensored",
  REFUSELESS = "refuseless",
  OPENAI_IMAGES = "openai-images",
  REPLICATE = "replicate",
  FAL_AI = "fal-ai",
  OPENAI_TTS = "openai-tts",
  OPENAI_STT = "openai-stt",
  ELEVENLABS = "elevenlabs",
  DEEPGRAM = "deepgram",
  EDEN_AI_TTS = "eden-ai-tts",
  EDEN_AI_STT = "eden-ai-stt",
  MODELSLAB = "modelslab",
  AIMLAPI = "aimlapi",
  UNBOTTLED = "unbottled",
}

/**
 * Per-provider settlement multipliers applied to listed tariff prices at
 * runtime before platform markup. Providers omitted here settle at 1x.
 */
export const PROVIDER_SETTLEMENT_FACTORS: Readonly<
  Partial<Record<ApiProvider, number>>
> = {
  [ApiProvider.OPENUNCENSORED]: OPENUNCENSORED_SETTLEMENT_MULTIPLIER,
};

/** Runtime settlement multiplier for a provider (1 when none applies). */
export function getProviderSettlementFactor(apiProvider: ApiProvider): number {
  return PROVIDER_SETTLEMENT_FACTORS[apiProvider] ?? 1;
}

/**
 * Cash cost per dollar of provider charge, applied to every price path of the
 * provider (tariffs, fixed media prices, reported costs). Providers omitted
 * here cost 1x. Evidence and the 30% net margin guard: provider-margin.ts.
 * - OpenRouter: funding fee on credit purchases (December 2026 receipts).
 * - Venice: wallet debit 1.0046x the recorded tariff cost, 2026-12-04 13:00
 *   to 12-05 21:00 UTC (after that, image rows lost their cost metadata).
 * - Uncensored.ai: usage counter 1.0095x (48 h from 2026-12-04 13:00 UTC)
 *   to 1.019x (5 days from 12-01 16:00 UTC) the recorded tariff cost.
 * - ModelsLab: none. Every job matched its listed price (provider-margin.ts).
 */
const FUNDING_FACTOR_ENTRIES: ReadonlyArray<readonly [ApiProvider, number]> = [
  [ApiProvider.OPENROUTER, 1.134],
  [ApiProvider.VENICE_AI, 1.005],
  [ApiProvider.UNCENSORED_AI, 1.02],
];

export const PROVIDER_FUNDING_FACTORS: ReadonlyMap<string, number> = new Map(
  FUNDING_FACTOR_ENTRIES,
);

export function getProviderFundingFactor(
  apiProvider: string | undefined,
): number {
  return apiProvider === undefined
    ? 1
    : (PROVIDER_FUNDING_FACTORS.get(apiProvider) ?? 1);
}

/**
 * Rejected jobs a provider still bills, carried by the delivered output of the
 * same route (users are never charged for a failed job). Keyed by provider,
 * then providerModel prefix. Applied to every listed media price of the route
 * (model pages, blog tables, /v1 catalog, pre-flight and charge) through
 * {@link routeRetailCredits}; the model changelog diffs it like a list price.
 * - OpenRouter xAI Grok Imagine Video: OpenRouter /generation reports
 *   content_filter jobs at full price (12 jobs $3.43 on 1.5 Lite, 2 jobs $0.82
 *   on 1.5, 2026-12-01..12-04) against $7.94 billed for 31 delivered 1.5 Lite
 *   clips (2026-11-29..12-06): 1.43x, plus 4 later rejections whose model the
 *   merged error log no longer names. Veo, Wan 3.0, Flux 3 and Seedance
 *   rejections return 404 on /generation: OpenRouter bills them nothing.
 * Checked 2026-12-06; the finance-margin-guard cron re-measures daily.
 */
export const PROVIDER_FAILED_JOB_FACTORS: Readonly<
  Partial<Record<ApiProvider, Readonly<Record<string, number>>>>
> = {
  [ApiProvider.OPENROUTER]: {
    "x-ai/grok-imagine-video": 1.5,
  },
};

/** Failed-job cost factor of one route (1 when its failures are free). */
export function getRouteFailedJobFactor(route: {
  apiProvider?: ApiProvider;
  providerModel?: string;
}): number {
  const { apiProvider, providerModel } = route;
  if (apiProvider === undefined || !providerModel) {
    return 1;
  }
  const factors = PROVIDER_FAILED_JOB_FACTORS[apiProvider];
  if (factors === undefined) {
    return 1;
  }
  const key = Object.keys(factors).find((prefix) =>
    providerModel.startsWith(prefix),
  );
  return key === undefined ? 1 : (factors[key] ?? 1);
}

// eslint-disable-next-line i18next/no-literal-string -- API provider names are technical identifiers
export const apiProviderDisplayNames: Record<ApiProvider, string> = {
  [ApiProvider.OPENROUTER]: "OpenRouter",
  [ApiProvider.CLAUDE_CODE]: "Claude Code",
  [ApiProvider.NATIVE_AGENT]: "Native agent",
  [ApiProvider.GAB_AI]: "Gab AI",
  [ApiProvider.FREEDOMGPT]: "FreedomGPT",
  [ApiProvider.UNCENSORED_AI]: "Uncensored.ai",
  [ApiProvider.VENICE_AI]: "Venice.ai",
  [ApiProvider.NANO_GPT]: "NanoGPT",
  [ApiProvider.OPENUNCENSORED]: "OpenUncensored",
  [ApiProvider.REFUSELESS]: "Refuseless",
  [ApiProvider.OPENAI_IMAGES]: "OpenAI Images",
  [ApiProvider.REPLICATE]: "Replicate",
  [ApiProvider.FAL_AI]: "Fal.ai",
  [ApiProvider.OPENAI_TTS]: "OpenAI TTS",
  [ApiProvider.OPENAI_STT]: "OpenAI STT",
  [ApiProvider.ELEVENLABS]: "ElevenLabs",
  [ApiProvider.DEEPGRAM]: "Deepgram",
  [ApiProvider.EDEN_AI_TTS]: "Eden AI TTS",
  [ApiProvider.EDEN_AI_STT]: "Eden AI STT",
  [ApiProvider.MODELSLAB]: "ModelsLab",
  [ApiProvider.AIMLAPI]: "AI/ML API",
  [ApiProvider.UNBOTTLED]: "Unbottled AI",
};

// ============================================
// PROVIDER CONFIG INTERFACES
// ============================================

/**
 * Provider-specific config for a model variant
 */
interface LongContextPricing {
  minPromptTokens: number;
  inputTokenCost: number;
  outputTokenCost: number;
  cacheReadTokenCost: number;
  cacheWriteTokenCost: number;
  cacheWrite1hTokenCost?: number;
}

export interface ModelProviderConfigTokenBased {
  longContextPricing?: LongContextPricing;
  pricingTiers?: readonly TokenTariff[];
  id: ChatModelId | ImageGenModelId | VideoGenModelId | MusicGenModelId;
  apiProvider: ApiProvider;
  providerModel: string;
  creditCost: typeof calculateCreditCost;
  inputTokenCost: number;
  outputTokenCost: number;
  cacheReadTokenCost?: number;
  cacheWriteTokenCost?: number;
  cacheWrite1hTokenCost?: number;
  /** USD per 1M IMAGE output tokens (image-output chat models). Unset = outputTokenCost. */
  imageOutputTokenCost?: number;
  /**
   * USD per 1M input tokens on the most expensive endpoint a router
   * (OpenRouter) may pick for this model. The listed inputTokenCost is the
   * cheapest endpoint; the pre-flight input-cost gate prices the prompt at
   * this. Unset = inputTokenCost.
   */
  maxInputTokenCost?: number;
  /**
   * Input modalities THIS route accepts, when narrower than the model's
   * `inputs` (an aggregator serving a text-only build of a vision model).
   * Unset = the model's `inputs`. A route that drops images must say so:
   * otherwise the vision bridge / gap fill sends it images it never sees and
   * it answers from the prompt alone.
   */
  inputs?: Modality[];
  adminOnly?: boolean;
  creditCostPerImage?: never;
  creditCostPerSecond?: never;
  creditCostPerClip?: never;
  creditCostPerCharacter?: never;
  defaultDurationSeconds?: never;
}
export interface ModelProviderConfigCreditBased {
  id: ChatModelId | ImageGenModelId | VideoGenModelId | MusicGenModelId;
  apiProvider: ApiProvider;
  providerModel: string;
  creditCost: number;
  inputTokenCost?: never;
  outputTokenCost?: never;
  adminOnly?: boolean;
  creditCostPerImage?: never;
  creditCostPerSecond?: never;
  creditCostPerClip?: never;
  creditCostPerCharacter?: never;
  defaultDurationSeconds?: never;
}
export interface ModelProviderConfigImageBased {
  id: ImageGenModelId;
  apiProvider: ApiProvider;
  providerModel: string;
  /** Fixed credits per generated image (base price) */
  creditCostPerImage: number;
  /** Which image sizes this model supports (empty = no size option; undefined = all sizes) */
  supportedSizes?: readonly string[];
  /** Which quality options this model supports (empty/undefined = no quality option) */
  supportedQualities?: readonly string[];
  /** Override creditCostPerImage per size (key = ImageSize value) */
  pricingBySize?: Partial<Record<string, number>>;
  /** Override creditCostPerImage per quality (key = ImageQuality value) */
  pricingByQuality?: Partial<Record<string, number>>;
  /** Override creditCostPerImage per resolution (key = resolution string e.g. "1024px") */
  pricingByResolution?: Partial<Record<string, number>>;
  /** Which resolution options this model supports (e.g. ["1024px", "2048px"]) */
  supportedResolutions?: readonly string[];
  /** Which aspect ratios this model supports (e.g. ["16:9", "9:16", "1:1"]) */
  supportedAspectRatios?: readonly string[];
  /**
   * Edits always take the reference image's shape. A requested ratio is not
   * sent (Venice Qwen Edit answered one with a solid black square).
   */
  editKeepsReferenceAspectRatio?: true;
  creditCost?: never;
  inputTokenCost?: never;
  outputTokenCost?: never;
  adminOnly?: boolean;
  creditCostPerSecond?: never;
  creditCostPerClip?: never;
  creditCostPerCharacter?: never;
  defaultDurationSeconds?: never;
}
export interface ModelProviderConfigVideoBased {
  id: VideoGenModelId;
  apiProvider: ApiProvider;
  providerModel: string;
  /** Credits per second of generated video (base/lowest resolution price) */
  creditCostPerSecond: number;
  /** Default duration for upfront balance check */
  defaultDurationSeconds: number;
  /** Which duration options this model supports (undefined = all) */
  supportedDurations?: readonly string[];
  /** Maximum duration in seconds this model supports */
  maxDurationSeconds?: number;
  /** Minimum duration in seconds this model supports */
  minDurationSeconds?: number;
  /** Which resolution options this model supports (e.g. ["720p","1080p"]) */
  supportedResolutions?: readonly string[];
  /** Which aspect ratios this model supports (e.g. ["16:9","9:16"]) */
  supportedAspectRatios?: readonly string[];
  /** Override creditCostPerSecond per resolution (e.g. { "1080p": 15 }) */
  pricingByResolution?: Partial<Record<string, number>>;
  /** Which frame image types are supported: "first_frame", "last_frame" */
  supportedFrameImages?: readonly string[];
  /** Image-to-video only: the route animates a first frame and fails without one */
  requiresFrameImage?: boolean;
  /** Whether this provider endpoint generates audio alongside video */
  generateAudio?: boolean;
  /** Exact pixel dimensions supported (e.g. ["1280x720", "1920x1080"]) */
  supportedSizes?: readonly string[];
  /** Extra parameters this model's provider accepts (e.g. ["negative_prompt", "cfg_scale"]) */
  allowedPassthroughParameters?: readonly string[];
  /** Existing media this route edits (e.g. ModelsLab init_video / init_audio); shown as model inputs */
  sourceMedia?: readonly Extract<Modality, "video" | "audio">[];
  creditCost?: never;
  inputTokenCost?: never;
  outputTokenCost?: never;
  adminOnly?: boolean;
  creditCostPerImage?: never;
  creditCostPerClip?: never;
  creditCostPerCharacter?: never;
}
export interface ModelProviderConfigAudioBased {
  id: MusicGenModelId;
  apiProvider: ApiProvider;
  providerModel: string;
  /** Fixed credits per generated audio clip */
  creditCostPerClip: number;
  /** Default duration in seconds for upfront balance check */
  defaultDurationSeconds: number;
  /** Which duration options this model supports (undefined = all) */
  supportedDurations?: readonly string[];
  /** Minimum duration in seconds this model supports (e.g. 30 for ModelsLab) */
  minDurationSeconds?: number;
  creditCost?: never;
  inputTokenCost?: never;
  outputTokenCost?: never;
  adminOnly?: boolean;
  creditCostPerImage?: never;
  creditCostPerSecond?: never;
  creditCostPerCharacter?: never;
}
export interface ModelProviderConfigTtsBased {
  id: TtsModelId;
  apiProvider: ApiProvider;
  providerModel: string;
  creditCostPerCharacter: number;
  adminOnly?: boolean;
  creditCost?: never;
  inputTokenCost?: never;
  outputTokenCost?: never;
  creditCostPerImage?: never;
  creditCostPerSecond?: never;
  creditCostPerClip?: never;
  defaultDurationSeconds?: never;
}
export interface ModelProviderConfigSttBased {
  id: SttModelId;
  apiProvider: ApiProvider;
  providerModel: string;
  creditCostPerSecond: number;
  roundUpAudioSeconds?: boolean;
  adminOnly?: boolean;
  creditCost?: never;
  inputTokenCost?: never;
  outputTokenCost?: never;
  creditCostPerImage?: never;
  creditCostPerClip?: never;
  creditCostPerCharacter?: never;
  defaultDurationSeconds?: never;
}
export type ModelProviderConfig =
  | ModelProviderConfigTokenBased
  | ModelProviderConfigCreditBased
  | ModelProviderConfigImageBased
  | ModelProviderConfigVideoBased
  | ModelProviderConfigAudioBased
  | ModelProviderConfigTtsBased
  | ModelProviderConfigSttBased;

/**
 * Optional voice metadata for TTS models
 */
export interface TtsVoiceMeta {
  gender?: "male" | "female" | "neutral";
  preview?: string;
  language?: string;
  style?: string;
}

export type UncensoredModelMethod =
  | "abliterated"
  | "fineTuned"
  | "ownWorldview";

/**
 * Model definition - canonical source of truth for each conceptual model.
 * Provider-specific details (id, apiProvider, costs) live in `providers`.
 */
export interface ModelDefinition {
  name: string;
  by: ModelProviderId;
  description: AgentTranslationKey;
  parameterCount: number | undefined;
  contextWindow: number;
  /** Source for context window updates when the primary route has a different limit. */
  contextWindowProvider?: ApiProvider;
  icon: IconKey;
  providers: ModelProviderConfig[];
  utilities: (typeof ModelUtilityValue)[];
  supportsTools: boolean;
  intelligence: typeof IntelligenceLevelValue;
  content: typeof ContentLevelValue;
  /** Documented method for an uncensored model. Omit when the method is unconfirmed. */
  uncensoredMethod?: UncensoredModelMethod;
  features: ModelFeatures;
  weaknesses?: (typeof ModelUtilityValue)[];
  /** Native input modalities this model accepts */
  inputs: Modality[];
  /** Native output modalities this model produces */
  outputs: Modality[];
  /** Optional voice metadata for TTS models */
  voiceMeta?: TtsVoiceMeta;
  /** Commercial use of outputs (media models). Descriptive, never a gate. */
  commercialUse?: CommercialUseInfo;
  /**
   * Set to false by the price updater when no price can be fetched.
   * Disabled models are excluded from option indexes unless enabledWithoutPrice is true.
   */
  enabled?: boolean;
  /**
   * When true, always included in model options even if price data is unavailable.
   */
  enabledWithoutPrice?: boolean;
  /**
   * Why a legacy model left the catalog, when we know it. The public model
   * changelog shows it next to the retirement entry.
   */
  retirement?: ModelRetirement;
}

/** Recorded reasons a model was retired (model changelog keys). */
export type ModelRetirementReason = "providerRetired";

export interface ModelRetirement {
  reason: ModelRetirementReason;
  /** YYYY-MM-DD the reason was verified against the provider. */
  checkedOn: string;
}

// ============================================
// MODEL OPTION INTERFACES
// ============================================

/**
 * Configuration interface for AI model options.
 * Contains all necessary information for model selection and API integration.
 * Derived from ModelDefinition + ModelProviderConfig for backward compat.
 */
export interface ModelOptionBase extends CreditCostInput {
  /** Unique identifier for the model */
  id: string;
  /** Human-readable display name */
  name: string;
  /** AI provider company name */
  provider: ModelProviderId;
  /** API provider to use for requests */
  apiProvider: ApiProvider;
  /** Brief description of model capabilities */
  description: AgentTranslationKey;
  /** Number of parameters in billions */
  parameterCount: number | undefined;
  /** Maximum context window size in tokens */
  contextWindow: number;
  /** Icon key from ICON_REGISTRY for UI display */
  icon: IconKey;
  /** Provider-specific model identifier */
  providerModel: string;

  /** Utility categories this model belongs to (strengths) */
  utilities: (typeof ModelUtilityValue)[];
  /** Whether this model supports tool/function calling (for search, etc.) */
  supportsTools: boolean;

  // Tier properties for the new model selection system
  /** Intelligence tier: quick, smart, or brilliant */
  intelligence: typeof IntelligenceLevelValue;
  /** Content policy tier: mainstream, open, or uncensored */
  content: typeof ContentLevelValue;
  /** Binary features the model supports */
  features: ModelFeatures;
  /** What the model is NOT good at (optional) */
  weaknesses?: (typeof ModelUtilityValue)[];
  /** Whether this model variant is only visible to admin users */
  adminOnly?: boolean;
  /** Native input modalities this model accepts */
  inputs: Modality[];
  /** Native output modalities this model produces */
  outputs: Modality[];
  /** Optional voice metadata for TTS models */
  voiceMeta?: TtsVoiceMeta;
  /** Commercial use of outputs (media models). Descriptive, never a gate. */
  commercialUse?: CommercialUseInfo;
}
export interface ModelOptionTokenBased extends ModelOptionBase {
  longContextPricing?: LongContextPricing;
  pricingTiers?: readonly TokenTariff[];
  creditCost: typeof calculateCreditCost;
  inputTokenCost: number;
  /**
   * USD per 1M input tokens on the most expensive endpoint a router
   * (OpenRouter) may pick for this model. The listed inputTokenCost is the
   * cheapest endpoint; the pre-flight input-cost gate prices the prompt at
   * this. Unset = inputTokenCost.
   */
  maxInputTokenCost?: number;
  outputTokenCost: number;
  cacheReadTokenCost?: number;
  cacheWriteTokenCost?: number;
  cacheWrite1hTokenCost?: number;
  /** USD per 1M IMAGE output tokens (image-output chat models). Unset = outputTokenCost. */
  imageOutputTokenCost?: number;
  /** Estimated IMAGE output tokens per generated image, for price display on
   *  image-output models. Unset = DEFAULT_ESTIMATED_IMAGE_OUTPUT_TOKENS. */
  estimatedImageOutputTokens?: number;
  creditCostPerImage?: never;
  creditCostPerSecond?: never;
  creditCostPerClip?: never;
  creditCostPerCharacter?: never;
  defaultDurationSeconds?: never;
}
export interface ModelOptionCreditBased extends ModelOptionBase {
  id: ChatModelId;
  creditCost: number;
  inputTokenCost?: never;
  maxInputTokenCost?: never;
  outputTokenCost?: never;
  creditCostPerImage?: never;
  creditCostPerSecond?: never;
  creditCostPerClip?: never;
  creditCostPerCharacter?: never;
  defaultDurationSeconds?: never;
}
/** Union of all billing-shape interfaces - used for type-safe guard discrimination. */
export type AnyModelOptionShape =
  | ModelOptionTokenBased
  | ModelOptionCreditBased
  | ModelOptionImageBased
  | ModelOptionVideoBased
  | ModelOptionAudioBased
  | ModelOptionTtsBased
  | ModelOptionSttBased;

export function isModelOptionTokenBased(
  opt: AnyModelOptionShape,
): opt is ModelOptionTokenBased {
  return typeof opt.creditCost === "function";
}
export function isModelOptionImageBased(
  opt: AnyModelOptionShape,
): opt is ModelOptionImageBased {
  return opt.creditCostPerImage !== undefined;
}
export interface ModelOptionImageBased extends ModelOptionBase {
  creditCostPerImage: number;
  /** Which image sizes this model supports (empty = no size option; undefined = all sizes) */
  supportedSizes?: readonly string[];
  /** Which quality options this model supports (empty/undefined = no quality option) */
  supportedQualities?: readonly string[];
  /** Override creditCostPerImage per size */
  pricingBySize?: Partial<Record<string, number>>;
  /** Override creditCostPerImage per quality */
  pricingByQuality?: Partial<Record<string, number>>;
  /** Override creditCostPerImage per resolution */
  pricingByResolution?: Partial<Record<string, number>>;
  /** Which resolution options this model supports */
  supportedResolutions?: readonly string[];
  /** Which aspect ratios this model supports */
  supportedAspectRatios?: readonly string[];
  /** Edits keep the reference image's shape; a requested ratio is not sent */
  editKeepsReferenceAspectRatio?: true;
  creditCost?: never;
  inputTokenCost?: never;
  outputTokenCost?: never;
  creditCostPerSecond?: never;
  creditCostPerClip?: never;
  creditCostPerCharacter?: never;
  defaultDurationSeconds?: never;
}
export interface ModelOptionVideoBased extends ModelOptionBase {
  creditCostPerSecond: number;
  defaultDurationSeconds: number;
  /** Which duration options this model supports (undefined = all) */
  supportedDurations?: readonly string[];
  /** Maximum duration in seconds */
  maxDurationSeconds?: number;
  /** Minimum duration in seconds */
  minDurationSeconds?: number;
  /** Which resolution options this model supports */
  supportedResolutions?: readonly string[];
  /** Which aspect ratios this model supports */
  supportedAspectRatios?: readonly string[];
  /** Override creditCostPerSecond per resolution */
  pricingByResolution?: Partial<Record<string, number>>;
  /** Which frame image types are supported: "first_frame", "last_frame" */
  supportedFrameImages?: readonly string[];
  /** Whether this provider endpoint generates audio alongside video */
  generateAudio?: boolean;
  /** Exact pixel dimensions supported (e.g. ["1280x720", "1920x1080"]) */
  supportedSizes?: readonly string[];
  /** Extra parameters this model's provider accepts (e.g. ["negative_prompt", "cfg_scale"]) */
  allowedPassthroughParameters?: readonly string[];
  creditCost?: never;
  inputTokenCost?: never;
  outputTokenCost?: never;
  creditCostPerImage?: never;
  creditCostPerClip?: never;
  creditCostPerCharacter?: never;
}

export interface ModelOptionAudioBased extends ModelOptionBase {
  creditCostPerClip: number;
  defaultDurationSeconds: number;
  /** Which duration options this model supports (undefined = all) */
  supportedDurations?: readonly string[];
  /** Minimum duration in seconds (e.g. 30 for ModelsLab) */
  minDurationSeconds?: number;
  creditCost?: never;
  inputTokenCost?: never;
  outputTokenCost?: never;
  creditCostPerImage?: never;
  creditCostPerSecond?: never;
  creditCostPerCharacter?: never;
}

export interface ModelOptionTtsBased extends ModelOptionBase {
  id: TtsModelId;
  creditCostPerCharacter: number;
  creditCost?: never;
  inputTokenCost?: never;
  outputTokenCost?: never;
  creditCostPerImage?: never;
  creditCostPerSecond?: never;
  creditCostPerClip?: never;
  defaultDurationSeconds?: never;
}

export interface ModelOptionSttBased extends ModelOptionBase {
  id: SttModelId;
  creditCostPerSecond: number;
  roundUpAudioSeconds?: boolean;
  defaultDurationSeconds?: never;
  creditCost?: never;
  inputTokenCost?: never;
  outputTokenCost?: never;
  creditCostPerImage?: never;
  creditCostPerClip?: never;
  creditCostPerCharacter?: never;
}

/** Union of all role-specific model options across all modalities. */
export type AnyModelOption =
  | ChatModelOption
  | SttModelOption
  | TtsModelOption
  | ImageGenModelOption
  | MusicGenModelOption
  | VideoGenModelOption;

// ============================================
// MODEL PROVIDERS
// ============================================

export interface ModelProvider {
  name: string;
  icon: IconKey;
}

export type ModelProviderId = keyof typeof modelProviders;

export const modelProviders: Record<string, ModelProvider> = {
  openAI: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "OpenAI",
    icon: "si-openai",
  },
  google: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Google",
    icon: "si-googlegemini",
  },
  mistralAI: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Mistral AI",
    icon: "si-mistralai",
  },
  moonshotAI: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Moonshot AI",
    icon: "si-moonshotai",
  },
  deepSeek: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "DeepSeek",
    icon: "si-deepseek",
  },
  alibaba: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Alibaba",
    icon: "si-alibabacloud",
  },
  xAI: {
    name: "xAI",
    icon: "si-x",
  },
  uncensoredAI: {
    name: "Uncensored.ai",
    icon: "uncensored-ai",
  },
  anthropic: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Anthropic",
    icon: "si-anthropic",
  },
  zAi: {
    name: "Z.AI",
    icon: "si-zdotai",
  },
  veniceAI: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Venice.ai",
    icon: "venice-ai-logo",
  },
  abliterationAI: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Abliteration.ai",
    icon: "shield-off",
  },
  jiunsong: { name: "Jiunsong", icon: "brain" },
  jcartu: { name: "jcartu", icon: "si-deepseek" },
  tencent: { name: "Tencent", icon: "brain" },
  stepfun: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "StepFun",
    icon: "brain",
  },
  hemmingway: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Hemmingway AI",
    icon: "pen-tool",
  },
  microsoft: { name: "Microsoft", icon: "image" },
  theDrummer: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "TheDrummer",
    icon: "theater",
  },
  nousResearch: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Nous Research",
    icon: "brain",
  },
  freedomGPT: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "FreedomGPT",
    icon: "freedom-gpt-logo",
  },
  gabAI: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Gab AI",
    icon: "gab-ai-logo",
  },
  blackForestLabs: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Black Forest Labs",
    icon: "image",
  },
  stabilityAI: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Stability AI",
    icon: "image",
  },
  meta: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Meta",
    icon: "si-meta",
  },
  udio: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Udio",
    icon: "music",
  },
  miniMax: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "MiniMax",
    icon: "si-minimax",
  },
  xiaomi: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Xiaomi",
    icon: "si-xiaomi",
  },
  byteDanceSeed: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "ByteDance",
    icon: "si-bytedance",
  },
  recraft: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Recraft",
    icon: "pen-tool",
  },
  elevenlabs: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "ElevenLabs",
    icon: "volume-2",
  },
  sonilo: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Sonilo",
    icon: "volume-2",
  },
  mmaudio: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "MMAudio",
    icon: "music",
  },
  amazon: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Amazon",
    icon: "volume-2",
  },
  deepgram: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Deepgram",
    icon: "mic",
  },
  canopyLabs: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Canopy Labs",
    icon: "volume-2",
  },
  hexgrad: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Hexgrad",
    icon: "volume-2",
  },
  inworld: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Inworld",
    icon: "volume-2",
  },
  nvidia: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "NVIDIA",
    icon: "mic",
  },
  sonauto: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Sonauto",
    icon: "music",
  },
  sourceful: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Sourceful",
    icon: "image",
  },
  modelsLab: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "ModelsLab",
    icon: "music",
  },
  cassetteAi: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "CassetteAI",
    icon: "music",
  },
  byteplus: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "BytePlus",
    icon: "video",
  },
  klingai: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Kling AI",
    icon: "video",
  },
  ltx: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "LTX",
    icon: "video",
  },
  minimax: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "MiniMax",
    icon: "video",
  },
  runway: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Runway",
    icon: "video",
  },
  sync: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "Sync",
    icon: "video",
  },
  xai: {
    // eslint-disable-next-line i18next/no-literal-string -- Provider name is technical identifier
    name: "xAI",
    icon: "video",
  },
};

/**
 * Returns true when the given API provider is configured in the environment.
 * Works on both server and client without pulling in server-only env modules.
 */
export function isApiProviderAvailable(
  provider: ApiProvider,
  availability: AgentEnvAvailability,
): boolean {
  const env = availability;
  switch (provider) {
    case ApiProvider.OPENROUTER:
      return env.openRouter;
    case ApiProvider.CLAUDE_CODE:
      return env.claudeCode;
    case ApiProvider.NATIVE_AGENT:
      return env.nativeAgent === true;
    case ApiProvider.UNCENSORED_AI:
      return env.uncensoredAI;
    case ApiProvider.FREEDOMGPT:
      return env.freedomGPT;
    case ApiProvider.GAB_AI:
      return env.gabAI;
    case ApiProvider.VENICE_AI:
      return env.veniceAI;
    case ApiProvider.NANO_GPT:
      return env.nanoGPT;
    case ApiProvider.OPENUNCENSORED:
      return env.openUncensored === true;
    case ApiProvider.REFUSELESS:
      return env.refuseless === true;
    case ApiProvider.OPENAI_IMAGES:
      return env.openAiImages;
    case ApiProvider.REPLICATE:
      return env.replicate;
    case ApiProvider.FAL_AI:
      return env.falAi;
    case ApiProvider.MODELSLAB:
      return env.modelsLab;
    case ApiProvider.AIMLAPI:
      return env.aimlApi === true;
    case ApiProvider.UNBOTTLED:
      return env.unbottledSystem;
    case ApiProvider.OPENAI_STT:
      return env.openAiStt;
    case ApiProvider.EDEN_AI_STT:
      return env.edenAiStt;
    case ApiProvider.DEEPGRAM:
      return env.deepgram;
    case ApiProvider.OPENAI_TTS:
      return env.openAiTts;
    case ApiProvider.EDEN_AI_TTS:
      return env.edenAiTts;
    case ApiProvider.ELEVENLABS:
      return env.elevenlabs;
    default:
      return true;
  }
}

/**
 * Returns true when the given model's API provider is configured in the environment.
 * Extracted here so it works on both server and client
 * without pulling in server-only env modules.
 */
export function isModelProviderAvailable(
  model: ModelOptionBase,
  availability: AgentEnvAvailability,
): boolean {
  return isApiProviderAvailable(model.apiProvider, availability);
}

/**
 * Media / fixed-price charges in credits, rounded UP to 0.1 credit: rounding to
 * nearest under-billed every charge that landed below a .05 boundary. Same
 * float tolerance as roundUpPrice (an exact 0.3 computed as 0.30000000000000004
 * stays 0.3). Zero or invalid stays 0; whole numbers come back as integers.
 */
export function roundMediaCost(v: number): number {
  if (!(v > 0)) {
    return 0;
  }
  const up = roundUpPrice(v, 1);
  // Snap float noise (0.30000000000000004) back onto the 0.1 grid.
  const r = Math.round(up * 10) / 10;
  return r % 1 === 0 ? Math.round(r) : r;
}

/**
 * What a user pays for a media call whose upstream cost is `providerCredits`
 * (provider price in credits, no markup): standard markup, rounded UP to 0.1
 * credit like every other media charge. A real provider-reported USD cost goes
 * in as `costUsd / CREDIT_VALUE_USD`.
 */
export function chargeForProviderCredits(
  providerCredits: number,
  apiProvider?: ApiProvider,
): number {
  return roundMediaCost(
    providerUsdToCredits(providerCredits * CREDIT_VALUE_USD, apiProvider),
  );
}

/** The fields that decide what a media route's listed price costs a user. */
export interface RetailPriceRoute {
  apiProvider?: ApiProvider;
  providerModel?: string;
}

/**
 * Unrounded retail credits for `providerCredits` of a media route's listed
 * price (credits per image, clip, second or character, no markup): the
 * route's failed-job factor, its provider's funding factor and the standard
 * markup. The single source for displayed media rates ("credits per second"
 * on model pages, blog tables and the /v1 catalog). Charges round it with
 * {@link chargeForRouteCredits}.
 */
export function routeRetailCredits(
  route: RetailPriceRoute,
  providerCredits: number,
): number {
  return providerUsdToCredits(
    providerCredits * CREDIT_VALUE_USD * getRouteFailedJobFactor(route),
    route.apiProvider,
  );
}

/**
 * What a user pays for `providerCredits` of a media route's listed price:
 * {@link routeRetailCredits} rounded UP to 0.1 credit like every media charge.
 */
export function chargeForRouteCredits(
  route: RetailPriceRoute,
  providerCredits: number,
): number {
  return roundMediaCost(routeRetailCredits(route, providerCredits));
}

/**
 * What a media call (image / video / music) is charged: the provider's REAL
 * reported USD cost x markup when it gave a finite cost > 0, otherwise the
 * listed price (`listedCredits`, markup already applied). `fromUpstreamCost`
 * tells the caller which one it got, so a missing cost can be logged.
 */
export function resolveMediaCharge(
  upstreamCostUsd: number | undefined,
  listedCredits: number,
  apiProvider?: ApiProvider,
): { credits: number; fromUpstreamCost: boolean } {
  if (
    upstreamCostUsd !== undefined &&
    Number.isFinite(upstreamCostUsd) &&
    upstreamCostUsd > 0
  ) {
    return {
      credits: chargeForProviderCredits(
        upstreamCostUsd / CREDIT_VALUE_USD,
        apiProvider,
      ),
      fromUpstreamCost: true,
    };
  }
  return { credits: listedCredits, fromUpstreamCost: false };
}

/**
 * Credits billed for speaking `characterCount` characters with a voice route:
 * that route's own per-character rate x standard markup, rounded up to 0.1.
 * Single source for billing, pre-flight checks and price hints.
 */
export function calculateTtsCreditCost(
  option: Pick<ModelOptionTtsBased, "apiProvider" | "creditCostPerCharacter">,
  characterCount: number,
): number {
  return chargeForProviderCredits(
    option.creditCostPerCharacter * Math.max(0, characterCount),
    option.apiProvider,
  );
}

/**
 * Credits billed for transcribing `seconds` of audio with an STT route: that
 * route's own per-second rate x standard markup, rounded up to 0.1.
 * Single source for billing, pre-flight checks and price hints.
 */
export function calculateSttCreditCost(
  option: Pick<
    ModelOptionSttBased,
    "apiProvider" | "creditCostPerSecond" | "roundUpAudioSeconds"
  >,
  seconds: number,
): number {
  return chargeForProviderCredits(
    option.creditCostPerSecond *
      Math.max(0, option.roundUpAudioSeconds ? Math.ceil(seconds) : seconds),
    option.apiProvider,
  );
}

/**
 * Calculate credit cost based on token pricing
 * 1 credit = $0.01 (1 cent)
 */
/**
 * Pricing fields shared by provider configs and resolved model options.
 * A structural type keeps provider configs independent of option builders.
 */
interface CreditCostInput {
  apiProvider: ApiProvider;
  /** Media routes: decides the failed-job factor (getRouteFailedJobFactor). */
  providerModel?: string;
  longContextPricing?: LongContextPricing;
  pricingTiers?: readonly TokenTariff[];
  creditCostPerImage?: number;
  creditCostPerClip?: number;
  creditCostPerSecond?: number;
  defaultDurationSeconds?: number;
  creditCostPerCharacter?: number;
  creditCost?: number | typeof calculateCreditCost;
  inputTokenCost?: number;
  outputTokenCost?: number;
  cacheReadTokenCost?: number;
  cacheWriteTokenCost?: number;
  cacheWrite1hTokenCost?: number;
  imageOutputTokenCost?: number;
  estimatedImageOutputTokens?: number;
}

/**
 * Upstream USD cost of a token usage at the model's LISTED token prices
 * (no markup). actualInputTokens is the FULL input (uncached + cached); it is
 * clamped so a caller passing an already-uncached count never goes negative.
 * imageOutputTokens is the IMAGE part of actualOutputTokens (clamped to it):
 * image-output models price it at imageOutputTokenCost, 4-20x the text rate.
 */
export function calculateTokenCostUsd(
  modelOption: Pick<
    CreditCostInput,
    | "longContextPricing"
    | "pricingTiers"
    | "inputTokenCost"
    | "outputTokenCost"
    | "cacheReadTokenCost"
    | "cacheWriteTokenCost"
    | "cacheWrite1hTokenCost"
    | "imageOutputTokenCost"
  >,
  actualInputTokens: number,
  actualOutputTokens: number,
  cachedInputTokens = 0,
  cacheWriteTokens = 0,
  imageOutputTokens = 0,
  hourWriteTokens = 0,
  requestStartedAt?: number,
  promptCountKnown = true,
): number {
  const rates = activeTokenRates(
    modelOption,
    promptCountKnown ? actualInputTokens : undefined,
    requestStartedAt,
  );
  const inputTokenCost = rates.inputTokenCost ?? 0;
  const outputTokenCost = rates.outputTokenCost ?? 0;
  const uncachedInputTokens = Math.max(
    0,
    actualInputTokens - cachedInputTokens - cacheWriteTokens,
  );
  const uncachedInputCost = (inputTokenCost / 1_000_000) * uncachedInputTokens;
  const cachedInputCost =
    ((rates.cacheReadTokenCost ?? inputTokenCost) / 1_000_000) *
    cachedInputTokens;
  const writeRate = rates.cacheWriteTokenCost ?? inputTokenCost;
  const extendedWrites = Math.min(cacheWriteTokens, hourWriteTokens);
  // Anthropic's one-hour writes cost twice the base input tariff.
  const cacheWriteCost =
    (writeRate * (cacheWriteTokens - extendedWrites) +
      (rates.cacheWrite1hTokenCost ?? Math.max(writeRate, inputTokenCost * 2)) *
        extendedWrites) /
    1_000_000;
  const imageTokens = Math.min(
    Math.max(0, imageOutputTokens),
    Math.max(0, actualOutputTokens),
  );
  const outputCost =
    (outputTokenCost / 1_000_000) * (actualOutputTokens - imageTokens) +
    ((modelOption.imageOutputTokenCost ?? outputTokenCost) / 1_000_000) *
      imageTokens;
  return uncachedInputCost + cachedInputCost + cacheWriteCost + outputCost;
}

/**
 * Credits for a REAL upstream charge (e.g. OpenRouter's per-step
 * `usage.cost`): the same markup as token pricing, converted at the platform
 * credit value, rounded UP to 0.1 credit. Zero stays zero. The 1e-9 epsilon
 * keeps float noise on an exact boundary from ceiling up a full tenth.
 */
export function upstreamCostToCredits(
  costUsd: number,
  apiProvider?: ApiProvider,
): number {
  if (!(costUsd > 0)) {
    return 0;
  }
  const credits = providerUsdToCredits(costUsd, apiProvider);
  const rounded = Math.ceil(credits * 10 - 1e-9) / 10;
  // Every positive provider charge reaches the ledger.
  return Math.max(0.1, Math.round(rounded * 10) / 10);
}

/**
 * Strip the platform markup from a turn charge: what is left is the provider's
 * real cost in credits. Used for a turn that delivered no answer (empty or
 * reasoning-only output): the provider still charged for the tokens, the
 * platform waives its own share. Rounded UP to 0.01 credit, zero stays zero.
 */
export function creditsWithoutPlatformMarkup(credits: number): number {
  if (!(credits > 0)) {
    return 0;
  }
  const providerCredits = credits / (1 + STANDARD_MARKUP_PERCENTAGE);
  const rounded = Math.ceil(providerCredits * 100 - 1e-9) / 100;
  return Math.round(rounded * 100) / 100;
}

export function calculateCreditCost(
  modelOption: CreditCostInput,
  actualInputTokens: number,
  actualOutputTokens: number,
  cachedInputTokens = 0,
  cacheWriteTokens = 0,
  imageOutputTokens = 0,
  hourWriteTokens = 0,
  requestStartedAt?: number,
  promptCountKnown = true,
): number {
  if (modelOption.creditCostPerImage !== undefined) {
    return chargeForRouteCredits(modelOption, modelOption.creditCostPerImage);
  }
  if (modelOption.creditCostPerClip !== undefined) {
    return chargeForRouteCredits(modelOption, modelOption.creditCostPerClip);
  }
  if (
    modelOption.creditCostPerSecond !== undefined &&
    modelOption.defaultDurationSeconds !== undefined
  ) {
    return chargeForRouteCredits(
      modelOption,
      modelOption.creditCostPerSecond * modelOption.defaultDurationSeconds,
    );
  }
  if (modelOption.creditCostPerSecond !== undefined) {
    return chargeForRouteCredits(modelOption, modelOption.creditCostPerSecond);
  }
  if (modelOption.creditCostPerCharacter !== undefined) {
    return chargeForProviderCredits(
      modelOption.creditCostPerCharacter,
      modelOption.apiProvider,
    );
  }
  if (typeof modelOption.creditCost === "number") {
    // Fixed-credit models store raw API cost; apply markup here like all other billing types.
    return chargeForProviderCredits(
      modelOption.creditCost,
      modelOption.apiProvider,
    );
  }

  return listedCostToCredits(
    calculateTokenCostUsd(
      modelOption,
      actualInputTokens,
      actualOutputTokens,
      cachedInputTokens,
      cacheWriteTokens,
      imageOutputTokens,
      hourWriteTokens,
      requestStartedAt,
      promptCountKnown,
    ) * getProviderSettlementFactor(modelOption.apiProvider),
    modelOption.apiProvider,
  );
}

/** Unrounded customer credits. Round once after summing all token categories. */
export function providerUsdToCredits(
  usd: number,
  apiProvider?: ApiProvider,
): number {
  return (
    (usd / CREDIT_VALUE_USD) *
    getProviderFundingFactor(apiProvider) *
    (1 + STANDARD_MARKUP_PERCENTAGE)
  );
}

/** Unrounded retail credits for a published USD tariff. */
export function listedTokenRateToCredits(
  usd: number,
  apiProvider: ApiProvider,
): number {
  return providerUsdToCredits(
    usd * getProviderSettlementFactor(apiProvider),
    apiProvider,
  );
}

/** Token tariffs and charges use the same USD conversion and hundredth-credit ceiling. */
export function listedCostToCredits(
  costUsd: number,
  apiProvider?: ApiProvider,
): number {
  const credits = providerUsdToCredits(costUsd, apiProvider);
  return credits > 0
    ? Math.max(0.01, Math.ceil(credits * 100 - 1e-9) / 100)
    : 0;
}

// Default features for models without specific features
export const defaultFeatures: ModelFeatures = {
  streaming: true,
  toolCalling: false,
};

// Default modality declarations for LLMs (text-only)
export const defaultLlmModality = {
  inputs: ["text"] as Modality[],
  outputs: ["text"] as Modality[],
};

// ============================================
// CENTRAL PRICE UTILITIES
// ============================================

/** Default token counts for representative price comparison per message */
export const PRICE_REFERENCE_INPUT_TOKENS = 5000;
export const PRICE_REFERENCE_OUTPUT_TOKENS = 1500;

/** Normal chat scenario shown on model pages, in the selector, and on skill pages. */
export const CHAT_MESSAGE_PRICE_REFERENCE = {
  inputTokens: 16_000,
  outputTokens: 1_500,
};

/**
 * Image output tokens per generated image, used to ESTIMATE (display, sort)
 * the price of image-output chat models. A live Nano Banana 2.1 turn reported
 * 1,120 image tokens for a 1K image (the probe: $0.035 at $30/M = ~1,170), and
 * Gemini 3 image models document 1,120 per 1K/2K image. Billing never uses
 * this: it reads the real image token count from the provider usage.
 */
export const DEFAULT_ESTIMATED_IMAGE_OUTPUT_TOKENS = 1_120;

/**
 * Estimated image tokens of one generated image for an image-output model
 * (one with an imageOutputTokenCost); 0 for every other model.
 */
export function getEstimatedImageOutputTokens(model: CreditCostInput): number {
  if (model.imageOutputTokenCost === undefined) {
    return 0;
  }
  return (
    model.estimatedImageOutputTokens ?? DEFAULT_ESTIMATED_IMAGE_OUTPUT_TOKENS
  );
}

/**
 * ESTIMATED credits of one reference turn (display, sorting, comparison; never
 * billing). Image-output models also generate one image per turn, its tokens
 * priced at imageOutputTokenCost (4-20x the text rate): pricing them as text
 * showed 3-6x too little. Every price surface (selector badge, model pages,
 * getModelPrice) goes through here so they agree.
 */
export function estimateTurnCredits(
  model: CreditCostInput,
  inputTokens: number,
  textOutputTokens: number,
): number {
  const imageTokens = getEstimatedImageOutputTokens(model);
  return calculateCreditCost(
    model,
    inputTokens,
    textOutputTokens + imageTokens,
    0,
    0,
    imageTokens,
  );
}

export function estimateReferenceChatTurnCredits(
  model: CreditCostInput,
): number {
  return estimateTurnCredits(
    model,
    CHAT_MESSAGE_PRICE_REFERENCE.inputTokens,
    CHAT_MESSAGE_PRICE_REFERENCE.outputTokens,
  );
}

/** Reference sizes for TTS/STT representative pricing (typical single usage) */
export const PRICE_REFERENCE_TTS_CHARS = 600; // ~100 words spoken aloud
export const PRICE_REFERENCE_STT_SECONDS = 30; // typical voice message

/**
 * Get the representative credit cost for a model option (with the standard markup).
 * Use for display, sorting, and comparison - NOT for actual billing.
 * For actual billing, use calculateCreditCost() with real token counts.
 *
 * TTS/STT models return an average-usage cost (e.g. 600 chars for TTS,
 * 30 seconds for STT) so the value is meaningful for display and sorting.
 */
export function getModelPrice(model: CreditCostInput): number {
  // TTS: per-character billing → use reference message size
  if (model.creditCostPerCharacter !== undefined) {
    return chargeForRouteCredits(
      model,
      model.creditCostPerCharacter * PRICE_REFERENCE_TTS_CHARS,
    );
  }
  // STT: per-second billing without fixed duration → use reference recording length
  if (
    model.creditCostPerSecond !== undefined &&
    model.defaultDurationSeconds === undefined
  ) {
    return chargeForRouteCredits(
      model,
      model.creditCostPerSecond * PRICE_REFERENCE_STT_SECONDS,
    );
  }
  return estimateTurnCredits(
    model,
    PRICE_REFERENCE_INPUT_TOKENS,
    PRICE_REFERENCE_OUTPUT_TOKENS,
  );
}

/**
 * Extract a raw representative cost from a provider config (no markup).
 * Used to sort providers by price within buildXxxModelOptions().
 */
export function getProviderPrice(p: ModelProviderConfig): number {
  if ("creditCostPerImage" in p && p.creditCostPerImage !== undefined) {
    return p.creditCostPerImage;
  }
  if ("creditCostPerClip" in p && p.creditCostPerClip !== undefined) {
    return p.creditCostPerClip;
  }
  if (
    "creditCostPerSecond" in p &&
    p.creditCostPerSecond !== undefined &&
    "defaultDurationSeconds" in p &&
    p.defaultDurationSeconds !== undefined
  ) {
    return p.creditCostPerSecond * p.defaultDurationSeconds;
  }
  if ("creditCostPerSecond" in p && p.creditCostPerSecond !== undefined) {
    return p.creditCostPerSecond;
  }
  if ("creditCostPerCharacter" in p && p.creditCostPerCharacter !== undefined) {
    return p.creditCostPerCharacter;
  }
  if ("inputTokenCost" in p && p.inputTokenCost !== undefined) {
    return (
      (p.inputTokenCost * PRICE_REFERENCE_INPUT_TOKENS +
        (p.outputTokenCost ?? 0) * PRICE_REFERENCE_OUTPUT_TOKENS) /
      1_000_000
    );
  }
  if ("creditCost" in p && typeof p.creditCost === "number") {
    return p.creditCost;
  }
  return 0;
}

/**
 * Fail-closed sellability guard for generation (image/video/music/tts/stt)
 * providers: a provider whose resolved per-unit price is 0 (or missing) must
 * never be offered, otherwise a pricing gap means free generation.
 * Function-priced providers (token-based creditCost) are priced at runtime.
 * Genuinely free models opt in explicitly via enabledWithoutPrice.
 */
export function isProviderSellable(
  def: Pick<ModelDefinition, "enabledWithoutPrice">,
  p: ModelProviderConfig,
): boolean {
  if (def.enabledWithoutPrice) {
    return true;
  }
  if ("creditCost" in p && typeof p.creditCost === "function") {
    return true;
  }
  return getProviderPrice(p) > 0;
}

// Cross-domain aggregates (getModelDisplayName, getAvailableModelCount, etc.)
// live in ./all-models.ts to break the circular dependency with domain models files.

// ============================================================
// GENERIC ROLE FILTER UTIL
// ============================================================

/**
 * Price tier bounds in credits per reference message ({@link getModelPrice}).
 * The model selector's tier descriptions interpolate these, so a bound change
 * updates the copy too.
 */
export const PRICE_TIER_CHEAP_MAX_CREDITS = 3;
export const PRICE_TIER_STANDARD_MAX_CREDITS = 9;

/** Price tier of a reference-message price (Budget / Standard / Premium). */
export function getModelPriceLevel(creditCost: number): string {
  if (creditCost <= PRICE_TIER_CHEAP_MAX_CREDITS) {
    return PriceLevel.CHEAP;
  }
  if (creditCost <= PRICE_TIER_STANDARD_MAX_CREDITS) {
    return PriceLevel.STANDARD;
  }
  return PriceLevel.PREMIUM;
}

export function meetsRangeConstraint<T>(
  modelValue: T,
  range: { min?: T; max?: T } | undefined,
  order: readonly T[],
): boolean {
  if (!range) {
    return true;
  }
  const modelIndex = order.indexOf(modelValue);
  if (range.min !== undefined && modelIndex < order.indexOf(range.min)) {
    return false;
  }
  if (range.max !== undefined && modelIndex > order.indexOf(range.max)) {
    return false;
  }
  return true;
}

/**
 * True when the model satisfies the intelligence / content / price ranges of a
 * FILTERS selection. Single source of truth: used by the backend resolver
 * (filterRoleModels) and by the model selector's visible list.
 */
export function modelMeetsFilterRanges(
  model: CreditCostInput & Pick<ModelOptionBase, "intelligence" | "content">,
  ranges: {
    intelligenceRange?: { min?: string; max?: string };
    contentRange?: { min?: string; max?: string };
    priceRange?: { min?: string; max?: string };
  },
): boolean {
  return (
    meetsRangeConstraint(
      model.intelligence,
      ranges.intelligenceRange,
      IntelligenceLevelDB,
    ) &&
    meetsRangeConstraint(model.content, ranges.contentRange, ContentLevelDB) &&
    meetsRangeConstraint(
      getModelPriceLevel(getModelPrice(model)),
      ranges.priceRange,
      PriceLevelDB,
    )
  );
}

/**
 * Generic pool filter for any model role.
 * Handles: null → all available, MANUAL → lookup by id (fallback to FILTERS on unavailable), FILTERS → range constraints + sort.
 */
export function filterRoleModels<
  TOption extends ModelOptionBase,
  TSelection extends {
    selectionType: string;
    manualModelId?: string;
    intelligenceRange?: { min?: string; max?: string };
    contentRange?: { min?: string; max?: string };
    priceRange?: { min?: string; max?: string };
    sortBy?: string;
    sortDirection?: string;
    sortBy2?: string;
    sortDirection2?: string;
  },
>(
  pool: TOption[],
  selection: TSelection | null | undefined,
  user: JwtPayloadType,
  availability: AgentEnvAvailability,
): TOption[] {
  const isAdmin =
    !user.isPublic && user.roles.includes(UserPermissionRole.ADMIN);
  if (!selection) {
    const available = pool.filter(
      (m) =>
        (!m.adminOnly || isAdmin) && isModelProviderAvailable(m, availability),
    );
    return deduplicateCheapestPerModel(preferCurrentModels(available), isAdmin);
  }
  if (selection.selectionType === ModelSelectionType.MANUAL) {
    if (selection.manualModelId) {
      // Collect all pool entries for this model ID (multi-provider pools like TTS/STT
      // have one entry per provider, sorted cheapest-first).
      const allCandidates = pool.filter(
        (m) => m.id === selection.manualModelId,
      );
      // Admin-only providers (e.g. Claude Code) are skipped for non-admins;
      // a model served ONLY by admin-only providers stays unavailable to them.
      const candidates = allCandidates.filter((m) => !m.adminOnly || isAdmin);
      if (allCandidates.length > 0 && candidates.length === 0) {
        return [];
      }
      // Admins see all available providers for this model; non-admins pick cheapest.
      // Both fall through to filter fallback when no provider is available.
      const availableCandidates = candidates.filter((m) =>
        isModelProviderAvailable(m, availability),
      );
      if (availableCandidates.length > 0) {
        return isAdmin ? availableCandidates : [availableCandidates[0]!];
      }
      // No provider available for this specific model - fall through to filter fallback.
    }
    // Fall through to filter fallback
  }
  const filtered = pool.filter((m) => {
    if (m.adminOnly && !isAdmin) {
      return false;
    }
    if (!isModelProviderAvailable(m, availability)) {
      return false;
    }
    return modelMeetsFilterRanges(m, selection);
  });
  const deduped = deduplicateCheapestPerModel(
    preferCurrentModels(filtered),
    isAdmin,
  );
  if (!selection.sortBy) {
    return deduped;
  }
  return deduped.toSorted((a, b) => {
    const dir1 = selection.sortDirection ?? ModelSortDirection.DESC;
    const v1a = getRoleModelSortValue(a, selection.sortBy);
    const v1b = getRoleModelSortValue(b, selection.sortBy);
    const primary = dir1 === ModelSortDirection.ASC ? v1a - v1b : v1b - v1a;
    if (primary !== 0 || !selection.sortBy2) {
      return primary;
    }
    const dir2 = selection.sortDirection2 ?? ModelSortDirection.DESC;
    const v2a = getRoleModelSortValue(a, selection.sortBy2);
    const v2b = getRoleModelSortValue(b, selection.sortBy2);
    return dir2 === ModelSortDirection.ASC ? v2a - v2b : v2b - v2a;
  });
}

/**
 * True for models flagged ModelUtility.LEGACY: hidden from every model picker
 * (chat, skills, media studio), still callable by id. Stored picks of a legacy
 * id move to its successor through the role's successor map.
 */
export function isLegacyModel(
  model: Pick<ModelOptionBase, "utilities">,
): boolean {
  return model.utilities.includes(ModelUtility.LEGACY);
}

/**
 * Automatic picks (no selection / FILTERS) never land on a LEGACY model while a
 * current one qualifies. Legacy models stay resolvable by id (MANUAL) and are
 * only used here as a last resort when nothing current matches.
 */
function preferCurrentModels<TOption extends ModelOptionBase>(
  options: TOption[],
): TOption[] {
  const current = options.filter((m) => !isLegacyModel(m));
  return current.length > 0 ? current : options;
}

function getRoleModelSortValue(
  model: ModelOptionBase,
  sortBy: string | undefined,
): number {
  switch (sortBy) {
    case ModelSortField.INTELLIGENCE: {
      const idx = IntelligenceLevelDB.indexOf(model.intelligence);
      return idx === -1 ? 0 : idx;
    }
    case ModelSortField.PRICE:
      return getModelPrice(model);
    case ModelSortField.CONTENT: {
      const idx = ContentLevelDB.indexOf(model.content);
      return idx === -1 ? 0 : idx;
    }
    default:
      return 0;
  }
}

/**
 * Deduplicate a cheapest-first pool to one entry per model ID.
 * Non-admins see only the cheapest available provider per model.
 * Admins see all provider variants (cheapest-first within each model).
 */
export function deduplicateCheapestPerModel<TOption extends ModelOptionBase>(
  options: TOption[],
  isAdmin: boolean,
): TOption[] {
  if (isAdmin) {
    return options;
  }
  const seen = new Set<string>();
  return options.filter((m) => {
    if (seen.has(m.id)) {
      return false;
    }
    seen.add(m.id);
    return true;
  });
}

/**
 * Build an index (Record<id, option>) from a flat options array.
 * The LAST entry for a given ID wins (cheapest-first arrays → cheapest overall).
 * Use for by-id lookups when you only need the default (cheapest) provider.
 */
export function buildModelOptionsIndex<TOption extends ModelOptionBase>(
  options: TOption[],
): Partial<Record<string, TOption>> {
  const index: Partial<Record<string, TOption>> = {};
  for (const opt of options) {
    // First entry wins - caller must pass cheapest-first array
    if (!index[opt.id]) {
      index[opt.id] = opt;
    }
  }
  return index;
}
