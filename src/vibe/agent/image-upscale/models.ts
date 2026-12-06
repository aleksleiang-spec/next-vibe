/**
 * Image upscaling route: Venice's upscaler, priced per output at the
 * provider's list price for the factor (no markup here). The Studio estimate,
 * the AI tool and the charge all go through upscaleCredits().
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

export enum ImageUpscaleModelId {
  VENICE_UPSCALER = "venice-upscaler",
}

export const UPSCALE_FACTORS = [2, 4] as const;
export type UpscaleFactor = (typeof UPSCALE_FACTORS)[number];
export const DEFAULT_UPSCALE_FACTOR: UpscaleFactor = 2;

export interface ImageUpscaleModel {
  id: ImageUpscaleModelId;
  name: string;
  /** Model maker (modelProviders key) */
  by: string;
  apiProvider: ApiProvider;
  providerModel: string;
  /** Provider list price in credits per upscaled image, per factor (no markup). */
  creditCostByFactor: Readonly<Record<UpscaleFactor, number>>;
  /** Smallest input the provider accepts, in pixels (width x height). */
  minInputPixels: number;
  /** Largest output the provider renders, in pixels; bigger 4x inputs are scaled down first. */
  maxOutputPixels: number;
  /** Largest input file the provider accepts, in bytes. */
  maxInputBytes: number;
  commercialUse: CommercialUseInfo;
}

export const IMAGE_UPSCALER: ImageUpscaleModel = {
  id: ImageUpscaleModelId.VENICE_UPSCALER,
  name: "Venice Upscaler",
  by: "veniceAI",
  apiProvider: ApiProvider.VENICE_AI,
  providerModel: "upscaler",
  creditCostByFactor: {
    2: 2, // updated: 2026-12-06 from venice-api ($0.02 per 2x upscale)
    4: 8, // updated: 2026-12-06 from venice-api ($0.08 per 4x upscale)
  },
  minInputPixels: 65_536,
  maxOutputPixels: 16_777_216,
  maxInputBytes: 25 * 1024 * 1024,
  commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
};

export function isUpscaleFactor(value: number): value is UpscaleFactor {
  return UPSCALE_FACTORS.some((factor) => factor === value);
}

/** Credits one upscale costs: list price x standard markup, rounded up to 0.1. */
export function upscaleCredits(
  factor: UpscaleFactor,
  model: ImageUpscaleModel = IMAGE_UPSCALER,
): number {
  return chargeForRouteCredits(model, model.creditCostByFactor[factor]);
}

/** Output size the provider will deliver for an input of width x height. */
export function upscaledSize(
  width: number,
  height: number,
  factor: UpscaleFactor,
  model: ImageUpscaleModel = IMAGE_UPSCALER,
): { width: number; height: number } {
  const scaled = width * factor * height * factor;
  const shrink =
    scaled > model.maxOutputPixels
      ? Math.sqrt(model.maxOutputPixels / scaled)
      : 1;
  return {
    width: Math.floor(width * factor * shrink),
    height: Math.floor(height * factor * shrink),
  };
}

export function isImageUpscaleAvailable(
  availability: AgentEnvAvailability,
  model: ImageUpscaleModel = IMAGE_UPSCALER,
): boolean {
  return isApiProviderAvailable(model.apiProvider, availability);
}
