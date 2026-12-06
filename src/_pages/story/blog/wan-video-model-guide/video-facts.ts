/**
 * Video model facts for the Wan and Seedance guides, read from the video
 * model registry (src/vibe/agent/video-generation/models.ts) with the same
 * route resolution, length snapping and billing math the generator uses.
 * Nothing numeric is hardcoded in copy.
 */

import type { AgentEnvAvailability } from "next-vibe/agent/env-availability";
import { CommercialUse } from "next-vibe/agent/models/commercial-use/enum";
import {
  ApiProvider,
  apiProviderDisplayNames,
  routeRetailCredits,
} from "next-vibe/agent/models/models";
import type { ContentLevelValue } from "next-vibe/agent/skills/enum";
import {
  getVideoGenModelById,
  resolveVideoClipSeconds,
  videoClipCredits,
  videoGenModelDefinitions,
  type VideoGenModelId,
} from "next-vibe/agent/video-generation/models";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { formatCurrency } from "next-vibe/core/i18n/core/localization-utils";

import { listMediaFacts } from "@/_pages/models/_shared/model-media-facts";
import { getCreditUnitPrice } from "@/products/credit-money";

/** Charged rate per second at one resolution (markup included). */
export interface VideoRate {
  resolution: string;
  creditsPerSecond: number;
}

/** One clip priced exactly as the generator would bill it before upstream cost. */
export interface VideoClipCost {
  seconds: number;
  resolution: string;
  credits: number;
  price: string;
}

export interface VideoFacts {
  id: VideoGenModelId;
  slug: string;
  name: string;
  lab: string;
  /** Display name of the API provider the generator calls for this model. */
  provider: string;
  /** The route calls Venice.ai (true) or another provider (false). */
  viaVenice: boolean;
  content: typeof ContentLevelValue;
  /** Our catalog marks commercial use of outputs as unclear. */
  commercialUnclear: boolean;
  imageInput: boolean;
  firstFrame: boolean;
  lastFrame: boolean;
  audio: boolean;
  /** The negative prompt field reaches the provider on this route. */
  negativePrompt: boolean;
  minSeconds: number;
  maxSeconds: number;
  /** Seconds a chat request (no explicit length) runs at. */
  chatSeconds: number;
  resolutions: string[];
  aspectRatios: string[];
  rates: VideoRate[];
  /** Lowest and highest listed resolution (provider default when none). */
  lowRes: string;
  highRes: string;
}

/**
 * Facts for one live, non-legacy video model, or null when this instance
 * does not sell it (missing key, disabled, legacy).
 */
export function loadVideoFacts(
  id: VideoGenModelId,
  availability: AgentEnvAvailability,
  defaultSeconds: number,
): VideoFacts | null {
  const facts = listMediaFacts(availability).find(
    (f) => f.type === "video" && f.modelId === id,
  );
  const option = getVideoGenModelById(id);
  if (!facts || facts.isLegacy || !option) {
    return null;
  }
  const route = videoGenModelDefinitions[id].providers.find(
    (p) => p.apiProvider === option.apiProvider,
  );
  const passthrough =
    route !== undefined && "allowedPassthroughParameters" in route
      ? (route.allowedPassthroughParameters ?? [])
      : [];
  const viaVenice = option.apiProvider === ApiProvider.VENICE_AI;
  const frames = option.supportedFrameImages ?? [];
  const resolutions = [...(option.supportedResolutions ?? [])];
  const rates: VideoRate[] =
    resolutions.length > 0
      ? resolutions.map((resolution) => ({
          resolution,
          creditsPerSecond: routeRetailCredits(
            option,
            option.pricingByResolution?.[resolution] ??
              option.creditCostPerSecond,
          ),
        }))
      : [
          {
            resolution: "",
            creditsPerSecond: routeRetailCredits(
              option,
              option.creditCostPerSecond,
            ),
          },
        ];
  return {
    id,
    slug: facts.slug,
    name: facts.name,
    lab: facts.labName,
    provider: apiProviderDisplayNames[option.apiProvider],
    viaVenice,
    content: facts.content,
    commercialUnclear: facts.commercialUse?.status === CommercialUse.UNCLEAR,
    imageInput: facts.inputs.includes("image"),
    firstFrame: frames.includes("first_frame"),
    lastFrame: frames.includes("last_frame"),
    audio: option.generateAudio === true,
    negativePrompt:
      viaVenice ||
      passthrough.includes("negative_prompt") ||
      passthrough.includes("negativePrompt"),
    minSeconds: resolveVideoClipSeconds(option, 1),
    maxSeconds: resolveVideoClipSeconds(option, Number.MAX_SAFE_INTEGER),
    chatSeconds: resolveVideoClipSeconds(option, defaultSeconds),
    resolutions,
    aspectRatios: [...(option.supportedAspectRatios ?? [])],
    rates,
    lowRes: resolutions[0] ?? "",
    highRes: resolutions.at(-1) ?? "",
  };
}

/** Price one clip of `seconds` (snapped to a supported length) at `resolution`. */
export function priceVideoClip(
  facts: VideoFacts,
  seconds: number,
  resolution: string,
  locale: CountryLanguage,
): VideoClipCost {
  const option = getVideoGenModelById(facts.id);
  if (!option) {
    return { seconds, resolution, credits: 0, price: "" };
  }
  const snapped = resolveVideoClipSeconds(option, seconds);
  const credits = videoClipCredits(
    option,
    snapped,
    resolution === "" ? undefined : resolution,
  );
  const { amount, currency } = getCreditUnitPrice(locale);
  return {
    seconds: snapped,
    resolution,
    credits,
    price: formatCurrency(credits * amount, currency, locale),
  };
}

/** Pick `preferred` when the model lists it, else its highest resolution. */
export function pickResolution(facts: VideoFacts, preferred: string): string {
  return facts.resolutions.includes(preferred) ? preferred : facts.highRes;
}
