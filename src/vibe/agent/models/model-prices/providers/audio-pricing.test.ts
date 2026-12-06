import { describe, expect, it, spyOn } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import { CREDIT_VALUE_USD } from "@/products/constants";

import { ApiProvider } from "../../models";
import { roundUpPrice } from "./base";
import { FalAiPriceFetcher } from "./fal-ai";
import { OpenAiSttPriceFetcher } from "./openai-stt";
import { OpenAiTtsPriceFetcher } from "./openai-tts";

const logger = createEndpointLogger(false, defaultLocale);

// Price cards excerpted from the official model pages.
const ttsPage = `<div><span data-catalogue-label="">Cost / 1M characters</span></div><div class="text-2xl font-semibold">$15.00</div>`;
const whisperPage = `<div><span data-catalogue-label="">Cost / minute</span></div><div class="text-2xl font-semibold">$0.006</div>`;

describe("OpenAI audio prices", () => {
  it("uses the tts-1 character rate for every configured OpenAI voice", async () => {
    const request = spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(ttsPage),
    );
    try {
      const result = await new OpenAiTtsPriceFetcher().fetch(logger);
      expect(request).toHaveBeenCalledTimes(1);
      expect(request.mock.calls[0]?.[0]).toBe(
        "https://developers.openai.com/api/docs/models/tts-1",
      );
      expect(result.failures).toEqual([]);
      expect(result.updates.length).toBeGreaterThan(1);
      for (const update of result.updates) {
        expect(update.field).toBe("creditCostPerCharacter");
        expect(update.value).toBe(
          roundUpPrice(15 / 1_000_000 / CREDIT_VALUE_USD, 4),
        );
      }
    } finally {
      request.mockRestore();
    }
  });

  it("converts the Whisper minute rate to a price per second", async () => {
    const request = spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(whisperPage),
    );
    try {
      const result = await new OpenAiSttPriceFetcher().fetch(logger);
      expect(request).toHaveBeenCalledTimes(1);
      expect(request.mock.calls[0]?.[0]).toBe(
        "https://developers.openai.com/api/docs/models/whisper-1",
      );
      expect(result.failures).toEqual([]);
      expect(result.updates).toEqual([
        expect.objectContaining({
          providerModel: "whisper-1",
          field: "creditCostPerSecond",
          value: roundUpPrice(0.006 / 60 / CREDIT_VALUE_USD, 4),
        }),
      ]);
    } finally {
      request.mockRestore();
    }
  });

  it("reports an ambiguous model page and keeps the last verified price", async () => {
    const request = spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(`${ttsPage}${ttsPage}`),
    );
    const warn = spyOn(logger, "warn").mockImplementation(() => {});
    try {
      const result = await new OpenAiTtsPriceFetcher().fetch(logger);
      expect(result.updates).toEqual([]);
      expect(result.failedApiProviders).toEqual([ApiProvider.OPENAI_TTS]);
      expect(result.failures.length).toBeGreaterThan(0);
      expect(warn).toHaveBeenCalledWith(
        "OpenAI TTS price verification failed",
        {
          error: expect.stringContaining("/models/tts-1"),
        },
      );
    } finally {
      request.mockRestore();
      warn.mockRestore();
    }
  });
});

it("prices CassetteAI for the longest supported clip at the published per-minute rate", async () => {
  const result = await new FalAiPriceFetcher().fetch(logger);
  expect(
    result.failures.some((failure) => failure.modelId === "cassette-music"),
  ).toBe(false);
  expect(result.updates).toContainEqual(
    expect.objectContaining({
      modelId: "cassette-music",
      field: "creditCostPerClip",
      value: roundUpPrice(0.01 / CREDIT_VALUE_USD, 4),
    }),
  );
});
