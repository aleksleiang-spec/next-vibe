/**
 * Sound effect models. Each one is a Venice audio route billed per generated
 * second at the provider's list price (no markup here): the Studio estimate,
 * the AI tool and the charge all go through soundEffectCredits().
 *
 * Client-safe: no server-only imports.
 */

import type { AgentEnvAvailability } from "../env-availability";
import {
  commercialUse,
  type CommercialUseInfo,
  CommercialUseReason,
} from "../models/commercial-use/enum";
import {
  ApiProvider,
  chargeForRouteCredits,
  isApiProviderAvailable,
} from "../models/models";
import {
  ContentLevel,
  type ContentLevelValue,
  IntelligenceLevel,
  type IntelligenceLevelValue,
} from "../skills/enum";

export enum SoundEffectModelId {
  ELEVENLABS_SFX_V2 = "elevenlabs-sound-effects-v2",
  SONILO_SFX_V1_1 = "sonilo-v1.1-sound-effects",
  MMAUDIO_V2 = "mmaudio-v2",
}

export interface SoundEffectModel {
  id: SoundEffectModelId;
  name: string;
  /** Model maker (modelProviders key) */
  by: string;
  apiProvider: ApiProvider;
  providerModel: string;
  /** Provider list price in credits per generated second (no markup). */
  creditCostPerSecond: number;
  minSeconds: number;
  maxSeconds: number;
  defaultSeconds: number;
  /** Longest prompt the provider accepts. */
  promptLimit: number;
  /** The clip can end where it starts, for seamless loops. */
  supportsLoop: boolean;
  content: typeof ContentLevelValue;
  intelligence: typeof IntelligenceLevelValue;
  commercialUse: CommercialUseInfo;
}

/** Cheapest-first is not the default: ElevenLabs sounds best for most prompts. */
export const DEFAULT_SOUND_EFFECT_MODEL = SoundEffectModelId.ELEVENLABS_SFX_V2;

/** Longest clip any route renders; the form and the tool schema cap here. */
export const SOUND_EFFECT_MAX_SECONDS = 30;

export const soundEffectModels: Readonly<
  Record<SoundEffectModelId, SoundEffectModel>
> = {
  [SoundEffectModelId.ELEVENLABS_SFX_V2]: {
    id: SoundEffectModelId.ELEVENLABS_SFX_V2,
    name: "ElevenLabs Sound Effects v2",
    by: "elevenlabs",
    apiProvider: ApiProvider.VENICE_AI,
    providerModel: "elevenlabs-sound-effects-v2",
    creditCostPerSecond: 0.23, // updated: 2026-12-06 from venice-api ($0.0023/s)
    minSeconds: 1,
    maxSeconds: 22,
    defaultSeconds: 5,
    promptLimit: 450,
    supportsLoop: true,
    content: ContentLevel.MAINSTREAM,
    intelligence: IntelligenceLevel.BRILLIANT,
    commercialUse: commercialUse.restricted(CommercialUseReason.USE_LIMITS),
  },
  [SoundEffectModelId.SONILO_SFX_V1_1]: {
    id: SoundEffectModelId.SONILO_SFX_V1_1,
    name: "Sonilo Sound Effects v1.1",
    by: "sonilo",
    apiProvider: ApiProvider.VENICE_AI,
    providerModel: "sonilo-v1-1-sound-effects",
    creditCostPerSecond: 0.207, // updated: 2026-12-06 from venice-api ($0.00207/s)
    minSeconds: 1,
    maxSeconds: SOUND_EFFECT_MAX_SECONDS,
    defaultSeconds: 5,
    promptLimit: 4096,
    supportsLoop: false,
    content: ContentLevel.MAINSTREAM,
    intelligence: IntelligenceLevel.SMART,
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
  },
  [SoundEffectModelId.MMAUDIO_V2]: {
    id: SoundEffectModelId.MMAUDIO_V2,
    name: "MMAudio V2",
    by: "mmaudio",
    apiProvider: ApiProvider.VENICE_AI,
    providerModel: "mmaudio-v2-text-to-audio",
    creditCostPerSecond: 0.092, // updated: 2026-12-06 from venice-api ($0.00092/s)
    minSeconds: 1,
    maxSeconds: SOUND_EFFECT_MAX_SECONDS,
    defaultSeconds: 5,
    promptLimit: 500,
    supportsLoop: false,
    content: ContentLevel.OPEN,
    intelligence: IntelligenceLevel.QUICK,
    commercialUse: commercialUse.restricted(
      CommercialUseReason.NON_COMMERCIAL_LICENSE,
    ),
  },
};

export const SoundEffectModelIdOptions = (
  Object.entries(SoundEffectModelId) as [
    keyof typeof SoundEffectModelId,
    SoundEffectModelId,
  ][]
).map(([key, id]) => ({
  value: id,
  label:
    `models.names.${key}` as `models.names.${keyof typeof SoundEffectModelId}`,
}));

export function isSoundEffectModelId(
  value: string,
): value is SoundEffectModelId {
  return Object.values(SoundEffectModelId).some((id) => id === value);
}

export function getSoundEffectModel(
  id: SoundEffectModelId | undefined,
): SoundEffectModel {
  return soundEffectModels[id ?? DEFAULT_SOUND_EFFECT_MODEL];
}

/** Seconds the route will render for a request: clamped to its range. */
export function resolveSoundEffectSeconds(
  model: SoundEffectModel,
  requested: number | undefined,
): number {
  const seconds = Math.round(requested ?? model.defaultSeconds);
  return Math.min(model.maxSeconds, Math.max(model.minSeconds, seconds));
}

/** Credits a clip of `seconds` costs: list price x standard markup, rounded up to 0.1. */
export function soundEffectCredits(
  model: SoundEffectModel,
  seconds: number,
): number {
  return chargeForRouteCredits(model, model.creditCostPerSecond * seconds);
}

/** Credits per second as shown next to each model (one-second clip price). */
export function soundEffectRatePerSecond(model: SoundEffectModel): number {
  return soundEffectCredits(model, 1);
}

/** Models whose provider is configured on this instance. */
export function availableSoundEffectModels(
  availability: AgentEnvAvailability,
): SoundEffectModel[] {
  return Object.values(soundEffectModels).filter((model) =>
    isApiProviderAvailable(model.apiProvider, availability),
  );
}
