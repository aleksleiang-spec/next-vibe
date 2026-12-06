/**
 * TTS / STT billing: every voice and transcription route bills its OWN
 * provider rate x the standard markup (rounded up to 0.1 credit), never the
 * old flat Polly / Whisper constants. Real provider costs win when reported.
 */

import { describe, expect, it } from "bun:test";

import { ApiProvider, calculateSttCreditCost, calculateTtsCreditCost } from "../models/models";
import sttEndpoints from "../speech-to-text/definition";
import sttHotkeyEndpoints from "../speech-to-text/hotkey/definition";
import {
  buildSttUpstreamCost,
  calculateSttCharge,
  SttModelId,
  sttModelOptions,
} from "../speech-to-text/models";
import ttsEndpoints from "./definition";
import {
  calculateTtsCharge,
  calculateTtsUpstreamCost,
  estimateReadAloudCredits,
  TtsChargeMeter,
  TtsModelId,
  ttsModelOptions,
} from "./models";

function ttsRate(id: TtsModelId, apiProvider: ApiProvider): { creditCostPerCharacter: number; apiProvider: ApiProvider } {
  const option = ttsModelOptions.find((o) => o.id === id && o.apiProvider === apiProvider);
  expect(option, `${apiProvider} route for ${id}`).toBeDefined();
  return { apiProvider, creditCostPerCharacter: option?.creditCostPerCharacter ?? Number.NaN };
}

function sttRate(id: SttModelId, apiProvider: ApiProvider): { creditCostPerSecond: number; apiProvider: ApiProvider } {
  const option = sttModelOptions.find((o) => o.id === id && o.apiProvider === apiProvider);
  expect(option, `${apiProvider} route for ${id}`).toBeDefined();
  return { apiProvider, creditCostPerSecond: option?.creditCostPerSecond ?? Number.NaN };
}

describe("TTS charge per voice", () => {
  it("bills an ElevenLabs voice at its own rate (12.9 credits per 1k chars)", () => {
    const rate = ttsRate(TtsModelId.ELEVENLABS_RACHEL, ApiProvider.ELEVENLABS);
    expect(rate.creditCostPerCharacter).toBe(0.008);
    expect(calculateTtsCharge(rate, 1000, undefined)).toBe(12.9);
  });

  it("bills the same ElevenLabs voice on v4 Turbo at half the v4 rate", () => {
    const v4 = ttsModelOptions.find(
      (o) => o.id === TtsModelId.ELEVENLABS_RACHEL && o.apiProvider === ApiProvider.ELEVENLABS,
    );
    const turbo = ttsModelOptions.find(
      (o) => o.id === TtsModelId.ELEVENLABS_RACHEL_TURBO && o.apiProvider === ApiProvider.ELEVENLABS,
    );
    expect(v4?.providerModel).toBe("eleven_v4:21m00Tcm4TlvDq8ikWAM");
    expect(turbo?.providerModel).toBe("eleven_v4_turbo:21m00Tcm4TlvDq8ikWAM");
    const rate = ttsRate(TtsModelId.ELEVENLABS_RACHEL_TURBO, ApiProvider.ELEVENLABS);
    expect(rate.creditCostPerCharacter).toBe(0.004);
    expect(calculateTtsCharge(rate, 1000, undefined)).toBe(6.5);
  });

  it("bills a cheap Kokoro voice at its own rate, rounded up to 0.1", () => {
    const rate = ttsRate(TtsModelId.KOKORO_BELLA, ApiProvider.NANO_GPT);
    expect(calculateTtsCharge(rate, 1000, undefined)).toBe(0.3);
  });

  it("bills the default OpenAI voice at its own rate", () => {
    const rate = ttsRate(TtsModelId.OPENAI_NOVA, ApiProvider.OPENAI_TTS);
    expect(calculateTtsCharge(rate, 1000, undefined)).toBe(2.5);
  });

  it("prefers the provider's real cost (Eden AI) over the list rate", () => {
    const rate = ttsRate(TtsModelId.OPENAI_NOVA, ApiProvider.EDEN_AI_TTS);
    expect(calculateTtsCharge(rate, 1000, 0.016)).toBe(2.6);
    // Zero or missing cost falls back to the per-character rate.
    expect(calculateTtsCharge(rate, 1000, 0)).toBe(2.6);
  });

  it("never bills zero characters", () => {
    const rate = ttsRate(TtsModelId.OPENAI_NOVA, ApiProvider.OPENAI_TTS);
    expect(calculateTtsCharge(rate, 0, undefined)).toBe(0);
  });
});

describe("streamed TTS (call mode) bills the total once, not per chunk", () => {
  it("sums to the single-request charge, no per-chunk round-up and no double charge", () => {
    const rate = ttsRate(TtsModelId.KOKORO_BELLA, ApiProvider.NANO_GPT);
    const meter = new TtsChargeMeter();
    let deducted = 0;
    // 20 chunks of 50 chars = 1000 chars
    for (let i = 0; i < 20; i++) {
      deducted += meter.addChunk(rate, 50, undefined);
    }
    expect(Math.round(deducted * 10) / 10).toBe(calculateTtsCharge(rate, 1000, undefined));
    expect(meter.total).toBe(0.3);
  });

  it("mixes real-cost and rate chunks", () => {
    const rate = ttsRate(TtsModelId.OPENAI_NOVA, ApiProvider.EDEN_AI_TTS);
    const meter = new TtsChargeMeter();
    const a = meter.addChunk(rate, 500, 0.008);
    const b = meter.addChunk(rate, 500, undefined);
    expect(Math.round((a + b) * 10) / 10).toBe(2.6);
  });
});

describe("read-aloud price hint", () => {
  it("prices each player chunk at the voice's rate", () => {
    const sentence = "This sentence is exactly long enough to matter here. ";
    const text = sentence.repeat(40);
    const eleven = estimateReadAloudCredits(text, TtsModelId.ELEVENLABS_RACHEL);
    const kokoro = estimateReadAloudCredits(text, TtsModelId.KOKORO_BELLA);
    expect(eleven).toBeGreaterThan(kokoro * 20);
    expect(estimateReadAloudCredits("", TtsModelId.OPENAI_NOVA)).toBe(0);
  });
});

describe("STT charge per model", () => {
  it("bills Whisper (OpenAI) 60 s at its own rate", () => {
    const rate = sttRate(SttModelId.OPENAI_WHISPER, ApiProvider.OPENAI_STT);
    expect(calculateSttCharge(rate, [{ duration: 60, providerCostUsd: undefined }]).credits).toBe(1);
  });

  it("bills Whisper Large V3 (NanoGPT) at its cheap rate, not the flat Whisper rate", () => {
    const rate = sttRate(SttModelId.WHISPER_LARGE_V3, ApiProvider.NANO_GPT);
    expect(calculateSttCharge(rate, [{ duration: 60, providerCostUsd: undefined }]).credits).toBe(0.1);
  });

  it("bills Nemotron ASR above its upstream cost", () => {
    const rate = sttRate(SttModelId.NEMOTRON_ASR, ApiProvider.NANO_GPT);
    const { credits } = calculateSttCharge(rate, [{ duration: 60, providerCostUsd: undefined }]);
    expect(credits).toBe(2.2);
    expect(credits).toBeGreaterThan(60 * rate.creditCostPerSecond);
  });

  it("prefers the provider's real cost (NanoGPT usage.cost, Eden AI cost)", () => {
    const rate = sttRate(SttModelId.WHISPER_LARGE_V3, ApiProvider.NANO_GPT);
    const charge = calculateSttCharge(rate, [{ duration: 30, providerCostUsd: 0.001 }]);
    expect(charge.credits).toBe(0.2);
    expect(charge.providerCostChunks).toBe(1);
  });

  it("adds chunks once and charges a 1 s minimum when the provider reports nothing", () => {
    const rate = sttRate(SttModelId.OPENAI_WHISPER, ApiProvider.OPENAI_STT);
    const charge = calculateSttCharge(rate, [
      { duration: 30, providerCostUsd: undefined },
      { duration: 30, providerCostUsd: undefined },
      { duration: 0, providerCostUsd: undefined },
    ]);
    expect(charge.credits).toBe(1);
    expect(charge.minimumChunks).toBe(1);
  });
});

describe("OpenRouter audio funding", () => {
  it("includes the 1.134 funding factor in quotes and settled TTS and STT", () => {
    const voice = { apiProvider: ApiProvider.OPENROUTER, creditCostPerCharacter: 0.001 };
    const transcription = { apiProvider: ApiProvider.OPENROUTER, creditCostPerSecond: 0.01 };
    const meter = new TtsChargeMeter();
    meter.addChunk(voice, 500, undefined);
    meter.addChunk(voice, 500, 0.005);
    expect(calculateTtsCreditCost(voice, 1000)).toBe(1.9);
    expect(calculateTtsCharge(voice, 1000, 0.01)).toBe(1.9);
    expect(meter.total).toBe(1.9);
    expect(calculateSttCreditCost(transcription, 100)).toBe(1.9);
    expect(calculateSttCharge(transcription, [{ duration: 100, providerCostUsd: 0.01 }]).credits).toBe(1.9);
  });
});

describe("no double charge", () => {
  it("TTS, STT and the STT hotkey carry no endpoint-level credits on top of the per-model charge", () => {
    expect(ttsEndpoints.POST.credits).toBeUndefined();
    expect(sttEndpoints.POST.credits).toBeUndefined();
    expect(sttHotkeyEndpoints.POST.credits).toBeUndefined();
  });
});

describe("TTS and STT upstream cost recording", () => {
  it("records provider-reported cost as upstream_cost and list-rate TTS as token_price fallback", () => {
    const edenCost = calculateTtsUpstreamCost(
      { creditCostPerCharacter: 0.0016, apiProvider: ApiProvider.EDEN_AI_TTS },
      1000,
      0.016,
    );
    expect(edenCost).toEqual({
      upstreamCostUsd: 0.016,
      fallbackCostUsd: 0,
      upstreamProvider: null,
      billingBasis: "upstream_cost",
    });

    const fallbackCost = calculateTtsUpstreamCost(
      { creditCostPerCharacter: 0.0016, apiProvider: ApiProvider.EDEN_AI_TTS },
      1000,
      undefined,
    );
    expect(fallbackCost?.upstreamCostUsd).toBe(0);
    expect(fallbackCost?.fallbackCostUsd).toBeCloseTo(0.016, 12);
    expect(fallbackCost?.billingBasis).toBe("token_price");

    expect(
      calculateTtsUpstreamCost(
        { creditCostPerCharacter: 0.0016, apiProvider: ApiProvider.UNBOTTLED },
        1000,
        undefined,
      ),
    ).toBeUndefined();
  });

  it("carries pending chunk cost across 0-credit streamed TTS chunks and drains on debit", () => {
    const rate = ttsRate(TtsModelId.KOKORO_BELLA, ApiProvider.NANO_GPT);
    const meter = new TtsChargeMeter();
    let totalFallbackUsd = 0;
    for (let i = 0; i < 20; i++) {
      const due = meter.addChunk(rate, 50, undefined);
      if (due > 0) {
        const cost = meter.consumePendingCost(ApiProvider.NANO_GPT);
        expect(cost?.billingBasis).toBe("token_price");
        totalFallbackUsd += cost?.fallbackCostUsd ?? 0;
      }
    }
    // Drain any final fractional carryover for conservation check
    const tail = meter.consumePendingCost(ApiProvider.NANO_GPT);
    totalFallbackUsd += tail?.fallbackCostUsd ?? 0;
    // 1000 chars x 0.00017 credits/char x $0.01/credit = $0.0017
    expect(totalFallbackUsd).toBeCloseTo(0.0017, 12);
  });

  it("separates reported upstreamCostUsd and listed fallbackCostUsd in STT charges", () => {
    const rate = sttRate(SttModelId.OPENAI_WHISPER, ApiProvider.OPENAI_STT);
    const mixed = calculateSttCharge(rate, [
      { duration: 30, providerCostUsd: 0.002 },
      { duration: 30, providerCostUsd: undefined },
    ]);
    expect(mixed.upstreamCostUsd).toBeCloseTo(0.002, 12);
    expect(mixed.fallbackCostUsd).toBeCloseTo(0.003, 12);
    const meta = buildSttUpstreamCost(ApiProvider.EDEN_AI_STT, mixed);
    expect(meta?.billingBasis).toBe("mixed");
    expect(meta?.upstreamCostUsd).toBeCloseTo(0.002, 12);
    expect(meta?.fallbackCostUsd).toBeCloseTo(0.003, 12);
    expect(buildSttUpstreamCost(ApiProvider.UNBOTTLED, mixed)).toBeUndefined();
  });
});
