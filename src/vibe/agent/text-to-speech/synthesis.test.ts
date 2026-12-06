import { afterEach, beforeEach, describe, expect, it, spyOn } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes, fail } from "next-vibe/core/route/response.schema";
import type { JWTPublicPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";

import { agentEnv } from "../env";
import type { AgentEnvAvailability } from "../env-availability";
import { ApiProvider } from "../models/models";
import { ModelSelectionType } from "../skills/enum";
import { scopedTranslation } from "./i18n";
import { getBestTtsModel, TtsModelId } from "./models";
import type { TtsFetchImpl } from "./provider-retry";
import { TtsSynthesis } from "./synthesis";

const { t } = scopedTranslation.scopedT(defaultLocale);
const logger = createEndpointLogger(false, defaultLocale);
const text = "Olá! Esta é uma demonstração de síntese de voz em português.";
const nanoSpeech = "https://api.nano-gpt.com/api/v1/audio/speech";
const openAiSpeech = "https://api.openai.com/v1/audio/speech";
const edenSpeech = "https://api.edenai.run/v3/universal-ai";
const audioUrl = "https://audio.example.test/fixture.mp3";
const user: JWTPublicPayloadType = {
  isPublic: true,
  roles: [UserPermissionRole.PUBLIC],
  leadId: "test-lead",
};
const availability: AgentEnvAvailability = {
  nanoGPT: true,
  openAiTts: true,
  edenAiTts: false,
  openRouter: false,
  elevenlabs: false,
  claudeCode: false,
  voice: false,
  braveSearch: false,
  mojeekSearch: false,
  yepSearch: false,
  kagiSearch: false,
  anySearch: false,
  uncensoredAI: false,
  freedomGPT: false,
  gabAI: false,
  veniceAI: false,
  scrappey: false,
  openAiImages: false,
  openAiStt: false,
  replicate: false,
  falAi: false,
  modelsLab: false,
  edenAiStt: false,
  deepgram: false,
  unbottledSystem: false,
  unbottledForce: false,
};

const restricted = (): Response =>
  Response.json(
    {
      error: {
        code: "restricted_jurisdiction",
        type: "permission_error",
        message: "Service is not available in your region.",
      },
    },
    { status: 403 },
  );

const audio = (): Response =>
  new Response(new Uint8Array([0x49, 0x44, 0x33]), {
    headers: { "content-type": "audio/mpeg", "x-request-id": "tts_fixture_id" },
  });

function run(
  fetchImpl: TtsFetchImpl,
  options: Partial<Parameters<typeof TtsSynthesis.run>[0]> = {},
  voiceId = TtsModelId.GEMINI_PUCK,
): ReturnType<typeof TtsSynthesis.run> {
  const configured = options.availability ?? availability;
  const selection = {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: voiceId,
  } satisfies Parameters<typeof getBestTtsModel>[0];
  const primary = getBestTtsModel(selection, user, configured);
  if (!primary) {
    return Promise.resolve(
      fail({
        message: t("post.errors.noTtsProviderConfigured"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      }),
    );
  }
  return TtsSynthesis.run({
    primary,
    user,
    availability: configured,
    selection,
    logger,
    t,
    text,
    language: "en",
    fetchImpl,
    output: {},
    signal: new AbortController().signal,
    caller: { kind: "endpoint", hasHttpRequest: true, hasToolCall: false },
    authorizeFallback: async () => undefined,
    ...options,
  });
}

describe("shared TTS synthesis fallback", () => {
  const original = {
    nano: agentEnv.NANO_GPT_API_KEY,
    openAi: agentEnv.OPENAI_API_KEY,
    eden: agentEnv.EDEN_AI_API_KEY,
  };

  beforeEach(() => {
    agentEnv.NANO_GPT_API_KEY = "fixture-only";
    agentEnv.OPENAI_API_KEY = "fixture-only";
    agentEnv.EDEN_AI_API_KEY = "fixture-only";
  });

  afterEach(() => {
    agentEnv.NANO_GPT_API_KEY = original.nano;
    agentEnv.OPENAI_API_KEY = original.openAi;
    agentEnv.EDEN_AI_API_KEY = original.eden;
  });

  it("distinguishes an unavailable voice catalog from an unsupported language", () => {
    const request = {
      selection: {
        selectionType: ModelSelectionType.MANUAL,
        manualModelId: TtsModelId.KOKORO_BELLA,
      },
      user,
      availability: { ...availability, openAiTts: false },
      requestedLanguage: "de",
      output: {},
    } satisfies Parameters<typeof TtsSynthesis.resolvePrimaryWithReason>[0];

    expect(TtsSynthesis.resolvePrimaryWithReason(request)).toEqual({
      primary: null,
      failureReason: "unsupported-language",
    });
    expect(
      TtsSynthesis.resolvePrimaryWithReason({
        ...request,
        availability: { ...request.availability, nanoGPT: false },
      }),
    ).toEqual({ primary: null, failureReason: "no-available-model" });
    expect(
      TtsSynthesis.resolvePrimaryWithReason({ ...request, requestedLanguage: "en" }).primary?.id,
    ).toBe(TtsModelId.KOKORO_BELLA);
  });

  it("recovers Portuguese text from the NanoGPT 403 and returns the route that delivered audio", async () => {
    const calls: string[] = [];
    const result = await run(async (url, init) => {
      calls.push(url);
      expect(init?.body).toContain(text);
      return url === nanoSpeech ? restricted() : audio();
    });

    expect(calls).toEqual([nanoSpeech, openAiSpeech]);
    expect(result.success && result.data.model.id).toBe(TtsModelId.OPENAI_NOVA);
    expect(result.success && result.data.model.apiProvider).toBe(
      ApiProvider.OPENAI_TTS,
    );
    expect(result.success && result.data.providerJobId).toBe("tts_fixture_id");
    expect(result.success && result.data.audioUrl).toBe(
      "data:audio/mpeg;base64,SUQz",
    );
  });

  it("hints the requested Portuguese variant without rewriting text", async () => {
    for (const language of ["pt-PT", "pt-BR"]) {
      const result = await run(
        async (url, init) => {
          expect(url).toBe(nanoSpeech);
          expect(init?.body).toContain(text);
          expect(init?.body).toContain(
            language === "pt-PT"
              ? "European Portuguese"
              : "Brazilian Portuguese",
          );
          return audio();
        },
        { requestedLanguage: language },
      );
      expect(result.success).toBe(true);
    }
  });

  it("uses the matching Polly voice when NanoGPT refuses a regional request", async () => {
    for (const [requestedLanguage, voice] of [
      ["pt-PT", "Ines"],
      ["pt-BR", "Camila"],
    ]) {
      const calls: string[] = [];
      const result = await run(
        async (url, init) => {
          calls.push(url);
          if (url === nanoSpeech) {
            return restricted();
          }
          if (url === edenSpeech) {
            expect(init?.body).toContain(text);
            expect(init?.body).toContain(voice);
            expect(init?.body).toContain("audio/tts/amazon/neural");
            return Response.json({
              status: "success",
              cost: 0.001,
              output: { audio_resource_url: audioUrl },
            });
          }
          return audio();
        },
        {
          requestedLanguage,
          availability: { ...availability, openAiTts: false, edenAiTts: true },
        },
      );

      expect(calls).toEqual([nanoSpeech, edenSpeech, audioUrl]);
      expect(result.success && result.data.model.voiceMeta?.language).toBe(
        requestedLanguage,
      );
    }
  });

  it("keeps the original voice when a second gateway serves it", async () => {
    const calls: string[] = [];
    const result = await run(
      async (url, init) => {
        calls.push(url);
        if (url === openAiSpeech) {
          return restricted();
        }
        if (url === edenSpeech) {
          expect(init?.body).toContain("nova");
          return Response.json({
            status: "success",
            cost: 0.001,
            public_id: "eden_fixture_id",
            output: { audio_resource_url: audioUrl },
          });
        }
        return audio();
      },
      { availability: { ...availability, edenAiTts: true } },
      TtsModelId.OPENAI_NOVA,
    );

    expect(calls).toEqual([openAiSpeech, edenSpeech, audioUrl]);
    expect(result.success && result.data.model.id).toBe(TtsModelId.OPENAI_NOVA);
    expect(result.success && result.data.model.apiProvider).toBe(
      ApiProvider.EDEN_AI_TTS,
    );
    expect(result.success && result.data.providerCostUsd).toBe(0.001);
  });

  it("reports unavailability after an eligible fallback also fails", async () => {
    const calls: string[] = [];
    const result = await run(async (url) => {
      calls.push(url);
      return restricted();
    });

    expect(calls).toEqual([nanoSpeech, openAiSpeech]);
    expect(result.success).toBe(false);
    expect(result.message).toBe(t("post.errors.providerUnavailable"));
    expect(result.message).not.toContain("your region");
  });

  it("does not send text to a fallback that cannot honor the requested format", async () => {
    const calls: string[] = [];
    const result = await run(
      async (url) => {
        calls.push(url);
        return restricted();
      },
      {
        output: { format: "wav" },
        availability: { ...availability, openAiTts: false, edenAiTts: true },
      },
    );

    expect(calls).toEqual([nanoSpeech]);
    expect(result.message).toBe(t("post.errors.providerUnavailable"));
  });

  it("checks fallback eligibility before dispatching", async () => {
    const calls: string[] = [];
    const result = await run(
      async (url) => {
        calls.push(url);
        return restricted();
      },
      {
        authorizeFallback: async () =>
          fail({
            message: t("post.errors.balanceCheckFailed"),
            errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
          }),
      },
    );

    expect(calls).toEqual([nanoSpeech]);
    expect(result.message).toBe(t("post.errors.providerUnavailable"));
  });

  it("does not dispatch an alternate provider after cancellation", async () => {
    const calls: string[] = [];
    const controller = new AbortController();
    await run(
      async (url) => {
        calls.push(url);
        return restricted();
      },
      {
        signal: controller.signal,
        authorizeFallback: async () => {
          controller.abort();
          return undefined;
        },
      },
    );

    expect(calls).toEqual([nanoSpeech]);
  });

  it("does not start Eden synthesis for a queued chunk after its turn stops", async () => {
    const turn = new AbortController();
    const audioController = new AbortController();
    const signal = AbortSignal.any([turn.signal, audioController.signal]);
    turn.abort();
    const calls: string[] = [];

    const result = await run(
      async (url) => {
        calls.push(url);
        return new Response(null, { status: 400 });
      },
      {
        signal,
        caller: {
          kind: "streaming",
          turnSignal: turn.signal,
          audioSignal: audioController.signal,
          chunkIndex: 2,
        },
        availability: {
          ...availability,
          nanoGPT: false,
          openAiTts: false,
          edenAiTts: true,
        },
      },
      TtsModelId.OPENAI_NOVA,
    );

    expect(result.success).toBe(false);
    expect(calls).toEqual([]);
  });

  it("attributes an aborted Eden request to the caller without recording its abort reason", async () => {
    const calls: string[] = [];
    const controller = new AbortController();
    const logError = spyOn(logger, "error").mockImplementation(() => undefined);
    try {
      await run(
        (url) => {
          calls.push(url);
          controller.abort("fixture-only-reason");
          return Promise.reject(new DOMException("Aborted", "AbortError"));
        },
        {
          signal: controller.signal,
          availability: {
            ...availability,
            nanoGPT: false,
            openAiTts: false,
            edenAiTts: true,
          },
        },
        TtsModelId.OPENAI_NOVA,
      );

      expect(calls).toEqual([edenSpeech]);
      expect(logError).toHaveBeenCalledWith(
        "[TTS] Eden AI TTS API network error",
        expect.objectContaining({
          attempts: 1,
          ttsRequestEvidence: expect.objectContaining({
            abortSource: "caller",
            callerKind: "endpoint",
            hasHttpRequest: true,
            hasToolCall: false,
            errorName: "AbortError",
            retryEnd: "non-retryable",
          }),
        }),
      );
      expect(JSON.stringify(logError.mock.calls)).not.toContain(
        "fixture-only-reason",
      );
    } finally {
      logError.mockRestore();
    }
  });

  it("keeps the first streaming cancellation source when both signals abort", async () => {
    const turn = new AbortController();
    const audio = new AbortController();
    const signal = AbortSignal.any([turn.signal, audio.signal]);
    const logError = spyOn(logger, "error").mockImplementation(() => undefined);
    try {
      await run(
        () => {
          audio.abort("fixture-audio");
          turn.abort("fixture-turn");
          return Promise.reject(new DOMException("Aborted", "AbortError"));
        },
        {
          signal,
          caller: {
            kind: "streaming",
            turnSignal: turn.signal,
            audioSignal: audio.signal,
            chunkIndex: 2,
          },
          availability: {
            ...availability,
            nanoGPT: false,
            openAiTts: false,
            edenAiTts: true,
          },
        },
        TtsModelId.OPENAI_NOVA,
      );

      expect(logError).toHaveBeenCalledWith(
        "[TTS] Eden AI TTS API network error",
        expect.objectContaining({
          ttsRequestEvidence: expect.objectContaining({
            abortSource: "caller",
            callerKind: "streaming",
            chunkIndex: 2,
            streamAbortSource: "audio",
          }),
        }),
      );
      expect(JSON.stringify(logError.mock.calls)).not.toContain("fixture-audio");
      expect(JSON.stringify(logError.mock.calls)).not.toContain("fixture-turn");
    } finally {
      logError.mockRestore();
    }
  });

  it("does not reroute a request rejected for invalid input", async () => {
    const calls: string[] = [];
    const result = await run(async (url) => {
      calls.push(url);
      return Response.json(
        { error: { message: "Invalid voice setting." } },
        { status: 400 },
      );
    });

    expect(calls).toEqual([nanoSpeech]);
    expect(result.message).toBe(
      t("post.errors.conversionFailed", {
        error: "Invalid voice setting.",
      }),
    );
  });
});
