import { describe, expect, it, spyOn } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import { CREDIT_VALUE_USD } from "@/products/constants";

import {
  videoClipCredits,
  videoGenModelDefinitions,
  VideoGenModelId,
} from "../../../video-generation/models";
import { ApiProvider } from "../../models";
import { ModelslabPriceFetcher } from "./modelslab";

const HAILUO_FAST_PAGE =
  "/models/minimax/minimax-hailuo2.3-fast-image-to-video";
const HAILUO_FAST_USD_PER_SECOND = 0.038;
const LTX_PRO_PAGE = "/models/ltx/ltx-2-pro-t2v";

function modelPage(model: {
  model_id: string;
  model_price: string;
  model_price_type: string;
  price_rules?: {
    base_price: number;
    multipliers: {
      duration: { type: string };
      resolution: { type: string; values: Record<string, number> };
    };
  };
}): Response {
  const page = JSON.stringify({ props: { model } }).replaceAll('"', "&quot;");
  return new Response(`<div id="app" data-page="${page}"></div>`);
}

async function mockModelPage(request: RequestInfo | URL): Promise<Response> {
  switch (new URL(String(request)).pathname) {
    case HAILUO_FAST_PAGE:
      return modelPage({
        model_id: "Hailuo-2.3-Fast-i2v",
        model_price: String(HAILUO_FAST_USD_PER_SECOND),
        model_price_type: "per_second",
      });
    case LTX_PRO_PAGE:
      return modelPage({
        model_id: "ltx-2-pro-t2v",
        model_price: "0.070000",
        model_price_type: "multiplier",
        price_rules: {
          base_price: 0.07,
          multipliers: {
            duration: { type: "linear" },
            resolution: {
              type: "lookup",
              values: { "1920x1080": 1, "2560x1440": 2, "3840x2160": 4 },
            },
          },
        },
      });
    case "/models/alibaba_cloud/wan-2.7-text-to-video":
      return modelPage({
        model_id: "wan2.7-t2v",
        model_price: "0.500000",
        model_price_type: "per_generation",
      });
    case "/models/alibaba_cloud/wan-2.7-text-to-image":
      return modelPage({
        model_id: "wan-2.7-t2i",
        model_price: "0.030000",
        model_price_type: "per_generation",
      });
    default:
      return new Response(null, { status: 404 });
  }
}

describe("published ModelsLab video prices", () => {
  it("charges Hailuo Fast at the published $0.038/s tariff plus markup", () => {
    const routes =
      videoGenModelDefinitions[VideoGenModelId.HAILUO_2_3_FAST_I2V].providers;
    const direct = routes.find(
      (route) => route.apiProvider === ApiProvider.MODELSLAB,
    );
    const relay = routes.find(
      (route) => route.apiProvider === ApiProvider.UNBOTTLED,
    );
    expect(direct?.providerModel).toBe("Hailuo-2.3-Fast-i2v");
    if (
      direct?.creditCostPerSecond === undefined ||
      relay?.creditCostPerSecond === undefined
    ) {
      return expect.unreachable("Both Hailuo routes need a per-second tariff");
    }
    expect(direct.creditCostPerSecond * CREDIT_VALUE_USD).toBeCloseTo(
      HAILUO_FAST_USD_PER_SECOND,
      6,
    );
    expect(
      videoClipCredits(
        { creditCostPerSecond: direct.creditCostPerSecond },
        10,
        undefined,
      ),
    ).toBe(61);
    expect(relay.creditCostPerSecond).toBe(6.0934);
  });

  it("refreshes the Hailuo tariff and the billable LTX resolution tiers", async () => {
    const transport = spyOn(globalThis, "fetch").mockImplementation(
      Object.assign(mockModelPage, { preconnect: fetch.preconnect }),
    );
    try {
      const result = await new ModelslabPriceFetcher().fetch(
        createEndpointLogger(false, defaultLocale),
      );
      expect(result.updates).toContainEqual(
        expect.objectContaining({
          providerModel: "Hailuo-2.3-Fast-i2v",
          value: 3.8,
        }),
      );
      expect(result.updates).toContainEqual(
        expect.objectContaining({ providerModel: "ltx-2-pro-t2v", value: 7 }),
      );
      expect(result.settingsUpdates).toContainEqual(
        expect.objectContaining({
          providerModel: "ltx-2-pro-t2v",
          field: "pricingByResolution",
          tsLiteral: '{"1080p":7, "2K":14, "4K":28}',
        }),
      );
      expect(result.failures).toContainEqual(
        expect.objectContaining({
          modelId: VideoGenModelId.WAN_2_7_T2V,
          reason: expect.stringContaining("Unsupported per_generation tariff"),
        }),
      );
      expect(result.updates).toContainEqual(
        expect.objectContaining({
          providerModel: "wan-2.7-t2i",
          field: "creditCostPerImage",
          value: 3,
        }),
      );
    } finally {
      transport.mockRestore();
    }
  });
});
