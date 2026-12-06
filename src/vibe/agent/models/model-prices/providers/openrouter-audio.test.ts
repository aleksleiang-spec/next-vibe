import { describe, expect, it, spyOn } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import { SttModelId, sttModelOptions } from "../../../speech-to-text/models";
import { TtsModelId, ttsModelOptions } from "../../../text-to-speech/models";
import { ContentLevel } from "../../../skills/enum";
import { CommercialUse, CommercialUseReason } from "../../commercial-use/enum";
import { ApiProvider } from "../../models";
import { OpenRouterAudioPriceFetcher } from "./openrouter-audio";

const qwenTtsId = "qwen/qwen3-tts-1.7b";
const orpheusId = "canopylabs/orpheus-3b-0.1-ft";
const parakeetId = "nvidia/parakeet-tdt-0.6b-v3";
const nemotronId = "nvidia/nemotron-3.5-transcribe";

function endpoint(prompt: string, completion = "0", status = 0) {
  return { status, pricing: { prompt, completion, discount: 0 } };
}

function catalog(id: string, modality: string, endpoints: ReturnType<typeof endpoint>[]): Response {
  return Response.json({
    data: {
      id,
      architecture: { output_modalities: [modality] },
      endpoints,
    },
  });
}

function catalogModel(input: string | Request | URL): string {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  return url.replace("https://openrouter.ai/api/v1/models/", "").replace("/endpoints", "");
}

/** Serve each model's endpoint catalog by URL; unknown models get `fallback`. */
function serveCatalogs(
  catalogs: Record<string, () => Response>,
  fallback: (model: string) => Response,
): { mockRestore: () => void } {
  return spyOn(globalThis, "fetch").mockImplementation(
    Object.assign(
      async (input: string | Request | URL): Promise<Response> => {
        const model = catalogModel(input);
        return catalogs[model]?.() ?? fallback(model);
      },
      { preconnect: fetch.preconnect },
    ),
  );
}

const openRouterRoutes = [
  ...ttsModelOptions.filter((row) => row.apiProvider === ApiProvider.OPENROUTER),
  ...sttModelOptions.filter((row) => row.apiProvider === ApiProvider.OPENROUTER),
];

/** A one-endpoint catalog at the route's own listed price (USD = credits / 100). */
function listedCatalog(model: string): Response {
  const row = openRouterRoutes.find((route) => route.providerModel.split(":")[0] === model);
  const credits = row?.creditCostPerCharacter ?? row?.creditCostPerSecond ?? 0;
  const modality = row?.creditCostPerCharacter === undefined ? "transcription" : "speech";
  return catalog(model, modality, [endpoint(String(Number((credits / 100).toPrecision(6))))]);
}

describe("OpenRouter speech model prices", () => {
  it("matches voice variants and reserves the highest active route's flat tariff", async () => {
    const transport = serveCatalogs(
      {
        [qwenTtsId]: () => catalog(qwenTtsId, "speech", [endpoint("0.00002")]),
        [orpheusId]: () =>
          catalog(orpheusId, "speech", [
            endpoint("0.000007"),
            endpoint("0.000015"),
            endpoint("1", "0", -2),
          ]),
        [parakeetId]: () =>
          catalog(parakeetId, "transcription", [endpoint("0.0000166667"), endpoint("0.000025")]),
        [nemotronId]: () =>
          catalog(nemotronId, "transcription", [endpoint("0.0000166667"), endpoint("0.0000333")]),
      },
      listedCatalog,
    );
    try {
      const result = await new OpenRouterAudioPriceFetcher().fetch(
        createEndpointLogger(false, defaultLocale),
      );
      expect(result.failures).toEqual([]);
      expect(result.updates).toHaveLength(openRouterRoutes.length);
      for (const row of openRouterRoutes) {
        const update = result.updates.find((price) => price.modelId === row.id);
        expect(update?.providerModel).toBe(row.providerModel);
        expect(update?.value).toBe(row.creditCostPerCharacter ?? row.creditCostPerSecond);
      }
      const openWeightModels = new Set([qwenTtsId, orpheusId, parakeetId, nemotronId]);
      for (const row of openRouterRoutes.filter((route) =>
        openWeightModels.has(route.providerModel.split(":")[0] ?? ""),
      )) {
        expect(row.content).toBe(ContentLevel.OPEN);
        expect(row.commercialUse).toEqual({
          status: CommercialUse.ALLOWED,
          reason: CommercialUseReason.OPEN_LICENSE,
        });
      }
      expect(result.updates).toContainEqual(
        expect.objectContaining({
          modelId: TtsModelId.ORPHEUS_TARA,
          field: "creditCostPerCharacter",
          value: 0.0015,
        }),
      );
      expect(result.updates).toContainEqual(
        expect.objectContaining({
          modelId: SttModelId.PARAKEET_TDT_V3,
          field: "creditCostPerSecond",
          value: 0.0025,
        }),
      );
    } finally {
      transport.mockRestore();
    }
  });

  it("reports incompatible and unavailable quotes without overwriting prices", async () => {
    const transport = serveCatalogs(
      {
        [qwenTtsId]: () => catalog(qwenTtsId, "speech", [endpoint("0.00002", "0.00001")]),
        [orpheusId]: () => new Response(null, { status: 503 }),
        [parakeetId]: () => catalog(parakeetId, "transcription", []),
      },
      () => new Response(null, { status: 404 }),
    );
    try {
      const result = await new OpenRouterAudioPriceFetcher().fetch(
        createEndpointLogger(false, defaultLocale),
      );
      expect(result.updates).toEqual([]);
      expect(result.failures).toHaveLength(openRouterRoutes.length);
      expect(result.failedApiProviders).toEqual([ApiProvider.OPENROUTER]);
      expect(result.error).toContain("503");
    } finally {
      transport.mockRestore();
    }
  });
});
