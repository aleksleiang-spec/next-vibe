/**
 * Max 2026-12-06: always >= 30% net profit on every provider. Fails when a
 * markup, settlement factor, funding factor or new wallet evidence puts any
 * provider below the target. Fix the provider's cost factor in models.ts (or
 * the OpenUncensored settlement factor); never lower the target here.
 */

import { describe, expect, it } from "bun:test";

import { imageGenModelOptions } from "../image-generation/models";
import { musicGenModelOptions } from "../music-generation/models";
import {
  videoClipCredits,
  videoGenModelOptions,
} from "../video-generation/models";
import {
  ApiProvider,
  calculateCreditCost,
  getModelPrice,
  getRouteFailedJobFactor,
} from "./models";
import {
  MEDIA_MODEL_COST_EVIDENCE,
  type MediaModelCostEvidence,
  PAID_NET_CASH_PER_CREDIT_USD,
  PROVIDER_WALLET_EVIDENCE,
  providerNetMargin,
  providersBelowMarginTarget,
  TARGET_NET_MARGIN,
} from "./provider-margin";

/** Credits the live route config charges for one evidence entry. */
function chargedCredits(evidence: MediaModelCostEvidence): number | null {
  const video = videoGenModelOptions.find(
    (option) =>
      option.id === evidence.modelId &&
      option.apiProvider === evidence.apiProvider,
  );
  if (video) {
    return videoClipCredits(video, evidence.units, evidence.resolution);
  }
  const still =
    imageGenModelOptions.find(
      (option) =>
        option.id === evidence.modelId &&
        option.apiProvider === evidence.apiProvider,
    ) ??
    musicGenModelOptions.find(
      (option) =>
        option.id === evidence.modelId &&
        option.apiProvider === evidence.apiProvider,
    );
  return still ? calculateCreditCost(still, 0, 0) : null;
}

function mediaNetMargin(evidence: MediaModelCostEvidence): number | null {
  const credits = chargedCredits(evidence);
  return credits === null
    ? null
    : 1 - evidence.cashUsd / (credits * PAID_NET_CASH_PER_CREDIT_USD);
}

describe("provider net margin guard", () => {
  it("keeps every provider at or above 30% net margin", () => {
    expect(providersBelowMarginTarget()).toEqual([]);
  });

  it("lands the 1:1 providers on the 30% target the markup was set for", () => {
    expect(providerNetMargin(ApiProvider.REFUSELESS)).toBeCloseTo(0.3, 4);
    expect(providerNetMargin(ApiProvider.OPENROUTER)).toBeCloseTo(0.3, 4);
  });

  it("lifts OpenUncensored above target with the 1.20 settlement factor", () => {
    // margin-1205: 22.4% at the old 1.065 factor.
    expect(providerNetMargin(ApiProvider.OPENUNCENSORED)).toBeGreaterThan(
      TARGET_NET_MARGIN,
    );
    expect(providerNetMargin(ApiProvider.OPENUNCENSORED)).toBeCloseTo(0.304, 3);
  });

  it("keeps AI/ML API at target: its hand-kept tariff is the real per-job charge", () => {
    expect(providerNetMargin(ApiProvider.AIMLAPI)).toBeCloseTo(0.3, 4);
  });

  it("cites a source for every wallet factor", () => {
    for (const evidence of Object.values(PROVIDER_WALLET_EVIDENCE)) {
      expect(evidence.cashPerTariffUsd).toBeGreaterThan(0);
      expect(evidence.source.length).toBeGreaterThan(20);
    }
  });

  it("keeps ModelsLab at target: per-job wallet debits match listed prices", () => {
    expect(providerNetMargin(ApiProvider.MODELSLAB)).toBeCloseTo(0.3, 4);
  });
});

describe("media model net margin guard", () => {
  it("prices every measured media model from a live route", () => {
    for (const evidence of MEDIA_MODEL_COST_EVIDENCE) {
      expect({
        modelId: evidence.modelId,
        credits: chargedCredits(evidence),
      }).not.toEqual({ modelId: evidence.modelId, credits: null });
      expect(evidence.source.length).toBeGreaterThan(20);
    }
  });

  it("keeps every measured media model at or above 30% net margin", () => {
    const below = MEDIA_MODEL_COST_EVIDENCE.map((evidence) => ({
      modelId: evidence.modelId,
      apiProvider: evidence.apiProvider,
      netMargin: mediaNetMargin(evidence),
    })).filter(
      ({ netMargin }) => netMargin === null || netMargin < TARGET_NET_MARGIN,
    );
    expect(below).toEqual([]);
  });

  it("charges Grok video for the rejected jobs OpenRouter still bills", () => {
    const lite = videoGenModelOptions.find(
      (option) =>
        option.id === "grok-imagine-video-1.5-lite" &&
        option.apiProvider === ApiProvider.OPENROUTER,
    );
    expect(lite && getRouteFailedJobFactor(lite)).toBe(1.5);
    // Veo rejections are not billed by OpenRouter: no surcharge.
    const veo = videoGenModelOptions.find(
      (option) =>
        option.id === "veo-3-1-fast" &&
        option.apiProvider === ApiProvider.OPENROUTER,
    );
    expect(veo && getRouteFailedJobFactor(veo)).toBe(1);
  });

  it("shows the Grok surcharge in the listed price, not only in the charge", () => {
    const lite = videoGenModelOptions.find(
      (option) =>
        option.id === "grok-imagine-video-1.5-lite" &&
        option.apiProvider === ApiProvider.OPENROUTER,
    );
    expect(lite).toBeDefined();
    if (lite?.defaultDurationSeconds !== undefined) {
      // Model pages, the selector and blog tables read getModelPrice; the
      // pre-flight and the charge read videoClipCredits. They must agree.
      expect(getModelPrice(lite)).toBe(
        videoClipCredits(lite, lite.defaultDurationSeconds, undefined),
      );
    }
  });
});

