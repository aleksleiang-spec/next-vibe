/**
 * Audited media model price updates (2026-12-03).
 *
 * Pure catalogue assertions pinning the lowered upstream rates for Seedance 2.5
 * Flash on Venice and MusicGen Stereo on Replicate (plus its unbottled resale).
 */

import { describe, expect, it } from "bun:test";

import {
  MusicGenModelId,
  musicGenModelDefinitions,
} from "../music-generation/models";
import {
  VideoGenModelId,
  videoGenModelDefinitions,
} from "../video-generation/models";
import { ApiProvider } from "./models";

describe("audited media prices (2026-12-03)", () => {
  it("Seedance 2.5 Flash on Venice reflects current video/quote rates", () => {
    const def = videoGenModelDefinitions[VideoGenModelId.SEEDANCE_2_5_FLASH];
    const venice = def.providers.find(
      (p) =>
        p.apiProvider === ApiProvider.VENICE_AI &&
        p.providerModel === "seedance-2-5-flash-text-to-video-basic",
    );
    expect(venice).toBeDefined();
    if (
      !venice ||
      !("creditCostPerSecond" in venice) ||
      !("pricingByResolution" in venice)
    ) {
      return;
    }
    // POST https://api.venice.ai/api/v1/video/quote (2026-12-06):
    // 10s default/720p = $1.23 -> 12.3 cr/s; 10s 480p = $0.55 -> 5.5 cr/s.
    expect(venice.creditCostPerSecond).toBe(12.3);
    expect(venice.pricingByResolution).toEqual({
      "480p": 5.5,
      "720p": 12.3,
    });
  });

  it("MusicGen Stereo on Replicate reflects current p50 price and unbottled resale", () => {
    const def = musicGenModelDefinitions[MusicGenModelId.MUSICGEN_STEREO];
    const replicate = def.providers.find(
      (p) =>
        p.apiProvider === ApiProvider.REPLICATE &&
        p.providerModel === "meta/musicgen",
    );
    const unbottled = def.providers.find(
      (p) => p.apiProvider === ApiProvider.UNBOTTLED,
    );
    expect(replicate).toBeDefined();
    expect(unbottled).toBeDefined();
    if (
      !replicate ||
      !("creditCostPerClip" in replicate) ||
      !unbottled ||
      !("creditCostPerClip" in unbottled)
    ) {
      return;
    }
    // https://replicate.com/meta/musicgen (2026-12-03): p50price "$0.046" -> 4.6 cr.
    expect(replicate.creditCostPerClip).toBe(4.6);
    // The unbottled relay row refreshes from prod (markup moves); it must
    // never resell below the upstream clip price.
    expect(unbottled.creditCostPerClip ?? 0).toBeGreaterThanOrEqual(
      replicate.creditCostPerClip ?? 0,
    );
  });
});
