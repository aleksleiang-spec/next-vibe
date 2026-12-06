/**
 * Voice cloning routes. A cloned voice is stateless: every request sends the
 * stored reference clip with the text (OpenRouter `input_references`), so
 * there is no one-off save cost to pass through. Fish Audio S2.1 Pro is the
 * primary; S2 Pro (same provider, same price) takes over when S2.1 is down.
 *
 * Client-safe: the Studio price hint and the server bill with the same rates.
 */

import type { ModelOptionTtsBased } from "../../models/models";
import { ApiProvider, calculateTtsCreditCost } from "../../models/models";
import { chunkTextForTTS } from "../chunking";

export enum VoiceCloneModelId {
  FISH_AUDIO_S2_1_PRO_CLONE = "fish-audio-s2.1-pro-clone",
  FISH_AUDIO_S2_PRO_CLONE = "fish-audio-s2-pro-clone",
}

export interface VoiceCloneRoute extends Pick<
  ModelOptionTtsBased,
  "apiProvider" | "creditCostPerCharacter" | "providerModel" | "name"
> {
  id: VoiceCloneModelId;
}

/** Primary route: the price users see and the balance check. */
export const PRIMARY_VOICE_CLONE_ROUTE: VoiceCloneRoute = {
  id: VoiceCloneModelId.FISH_AUDIO_S2_1_PRO_CLONE,
  name: "Fish Audio S2.1 Pro",
  apiProvider: ApiProvider.OPENROUTER,
  providerModel: "fish-audio/s2.1-pro",
  creditCostPerCharacter: 0.0015, // updated: 2026-12-06 from openrouter-audio-api ($15/1M chars)
};

/** In fallback order. Rates: provider list price in credits per character, no markup. */
export const VOICE_CLONE_ROUTES: readonly VoiceCloneRoute[] = [
  PRIMARY_VOICE_CLONE_ROUTE,
  {
    id: VoiceCloneModelId.FISH_AUDIO_S2_PRO_CLONE,
    name: "Fish Audio S2 Pro",
    apiProvider: ApiProvider.OPENROUTER,
    providerModel: "fish-audio/s2-pro",
    creditCostPerCharacter: 0.0015, // updated: 2026-12-06 from openrouter-audio-api ($15/1M chars)
  },
];

/** Credits to speak `characterCount` characters with a cloned voice. */
export function calculateVoiceCloneCredits(
  characterCount: number,
  route: VoiceCloneRoute = PRIMARY_VOICE_CLONE_ROUTE,
): number {
  return calculateTtsCreditCost(route, characterCount);
}

export function isVoiceCloneModelId(value: string): value is VoiceCloneModelId {
  return Object.values(VoiceCloneModelId).some((id) => id === value);
}

/**
 * Price hint for reading `text` aloud in a cloned voice: one request per
 * chunk (chunkTextForTTS), each billed on its own, like estimateReadAloudCredits.
 */
export function estimateClonedReadAloudCredits(text: string): number {
  const total = chunkTextForTTS(text).reduce(
    (sum, chunk) => sum + calculateVoiceCloneCredits(chunk.length),
    0,
  );
  return Math.round(total * 10) / 10;
}
