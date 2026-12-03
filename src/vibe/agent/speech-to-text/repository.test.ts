import {
  afterEach,
  describe,
  expect,
  it,
  type Mock,
  mock,
  spyOn,
} from "bun:test";
import { rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import {
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import type { JWTPublicPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import type { EndpointLogger } from "next-vibe/logger/types";

import * as spending from "@/credits/anti-farming/spending";
import { CreditRepository } from "@/credits/repository";

import * as fixtures from "../ai-stream/testing/fetch-cache";
import { agentEnv } from "../env";
import * as providers from "../env-availability";
import { EDEN_AI_URLS } from "../models/eden-ai";
import { ApiProvider } from "../models/models";
import sttEndpoints, {
  type SpeechToTextPostResponseOutput,
} from "./definition";
import { scopedTranslation } from "./i18n";
import { SttModelId } from "./models";
import { SpeechToTextRepository } from "./repository";

const locale = "en-US";
const { t } = scopedTranslation.scopedT(locale);
const nanoUrl = "https://api.nano-gpt.com/api/v1/audio/transcriptions";
const nanoKey = agentEnv.NANO_GPT_API_KEY;
const user: JWTPublicPayloadType = {
  isPublic: true,
  leadId: "stt-fixture",
  roles: [UserPermissionRole.PUBLIC],
};
const availability: providers.AgentEnvAvailability = {
  nanoGPT: true,
  voice: true,
  edenAiStt: true,
  openAiStt: false,
  deepgram: false,
  openRouter: false,
  claudeCode: false,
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
  replicate: false,
  falAi: false,
  modelsLab: false,
  openAiTts: false,
  edenAiTts: false,
  elevenlabs: false,
  unbottledSystem: false,
  unbottledForce: false,
};

function limited(currentUsd = "10.10"): Response {
  return Response.json(
    {
      error: {
        code: "api_key_usd_limit",
        message: `API key daily spend limit exceeded ($${currentUsd} current + $0.20 estimated = $10.20 projected > $10.00 limit). Resets at midnight UTC.`,
      },
    },
    { status: 429, headers: { "x-request-id": "nano-fixture-429" } },
  );
}

interface SttFixture {
  authorize: Mock<typeof spending.protectedBalance>;
  calls: string[];
  deduction: Mock<typeof CreditRepository.deductCreditsForSTT>;
  error: Mock<EndpointLogger["error"]>;
  info: Mock<EndpointLogger["info"]>;
  providerAvailability: Mock<typeof providers.getEnvAvailability>;
  submit: () => Promise<ResponseType<SpeechToTextPostResponseOutput>>;
}

function setup(nanoResponse = limited): SttFixture {
  agentEnv.NANO_GPT_API_KEY = "fixture-only";
  const providerAvailability = spyOn(
    providers,
    "getEnvAvailability",
  ).mockResolvedValue(availability);
  const authorize = spyOn(spending, "protectedBalance").mockResolvedValue(
    success(50),
  );
  spyOn(CreditRepository, "getBalance").mockResolvedValue(
    success({
      total: 50,
      free: 50,
      permanent: 0,
      expiring: 0,
      earned: 0,
      capacity: 50,
      expiresAt: null,
    }),
  );
  const deduction = spyOn(
    CreditRepository,
    "deductCreditsForSTT",
  ).mockResolvedValue(success({}));
  const error = mock<EndpointLogger["error"]>(() => undefined);
  const info = mock<EndpointLogger["info"]>(() => undefined);
  const logger: EndpointLogger = {
    error,
    info,
    warn: () => undefined,
    vibe: () => undefined,
    debug: () => undefined,
    isDebugEnabled: false,
  };

  const calls: string[] = [];
  const providerFetch = async (
    input: RequestInfo | URL,
    init?: RequestInit,
  ): Promise<Response> => {
    const url = String(input);
    calls.push(url);
    if (url === nanoUrl) {
      expect(init?.body).toBeInstanceOf(FormData);
      if (init?.body instanceof FormData) {
        expect(init.body.get("model")).toBe("Whisper-Large-V3");
      }
      return nanoResponse();
    }
    if (url === EDEN_AI_URLS.upload) {
      return Response.json({
        file_id: "eden-file",
        metadata: { duration: 12 },
      });
    }
    expect(url).toBe(EDEN_AI_URLS.universalAiAsync);
    expect(init?.body).toBe(
      JSON.stringify({
        model: "audio/speech_to_text_async/openai",
        input: { file: "eden-file", language: "en" },
      }),
    );
    return Response.json({
      public_id: "eden-job",
      status: "success",
      cost: "0.003",
      output: { text: "English test transcript." },
    });
  };
  spyOn(fixtures, "createFixtureFetch").mockReturnValue(
    Object.assign(providerFetch, { preconnect: globalThis.fetch.preconnect }),
  );

  return {
    authorize,
    calls,
    deduction,
    error,
    info,
    providerAvailability,
    submit: (): Promise<ResponseType<SpeechToTextPostResponseOutput>> =>
      SpeechToTextRepository.submit(
        sttEndpoints.POST.requestSchema.parse({
          fileUpload: {
            files: [
              new File(
                [new Uint8Array(SpeechToTextRepository.MIN_AUDIO_BYTES)],
                "speech.wav",
                { type: "audio/wav" },
              ),
            ],
          },
          modelId: SttModelId.WHISPER_LARGE_V3,
          language: "en",
        }),
        user,
        locale,
        logger,
        rootlessToolExecutionContext(),
      ),
  };
}

describe("STT NanoGPT rate limit", () => {
  afterEach(() => {
    mock.restore();
    agentEnv.NANO_GPT_API_KEY = nanoKey;
  });

  it("avoids a confirmed daily key limit until midnight and bills each serving provider", async () => {
    let now = Date.UTC(2001, 0, 1, 18);
    spyOn(Date, "now").mockImplementation(() => now);
    const {
      authorize,
      calls,
      deduction,
      error,
      info,
      providerAvailability,
      submit,
    } = setup();
    const result = await submit();

    expect(calls).toEqual([
      nanoUrl,
      EDEN_AI_URLS.upload,
      EDEN_AI_URLS.universalAiAsync,
    ]);
    expect(result).toMatchObject({
      success: true,
      data: {
        creditCost: 0.4,
        response: {
          text: "English test transcript.",
          provider: ApiProvider.EDEN_AI_STT,
        },
      },
    });
    expect(authorize.mock.calls.map((call) => call[2])).toEqual([
      SttModelId.WHISPER_LARGE_V3,
      SttModelId.OPENAI_WHISPER,
    ]);
    expect(deduction).toHaveBeenCalledTimes(1);
    expect(deduction.mock.calls[0]?.[1]).toBeCloseTo(0.4);
    expect(deduction.mock.calls[0]?.[5]).toMatchObject({
      apiProvider: ApiProvider.EDEN_AI_STT,
      modelId: SttModelId.OPENAI_WHISPER,
      providerJobId: "eden-job",
    });
    expect(deduction.mock.calls[0]?.[6]).toMatchObject({
      upstreamCostUsd: 0.003,
      fallbackCostUsd: 0,
      billingBasis: "upstream_cost",
    });
    expect(error).toHaveBeenCalledWith(
      "[STT] Transcription API error",
      expect.objectContaining({
        target: "nanoGPT",
        status: 429,
        model: "Whisper-Large-V3",
        upstreamErrorCode: "api_key_usd_limit",
        providerStepEvidence: expect.objectContaining({
          providerRequestId: "nano-fixture-429",
          keyFullySpent: true,
          retryAfter: null,
        }),
      }),
    );
    expect(info).toHaveBeenCalledWith(
      "[STT] Alternate transcription route completed",
      expect.objectContaining({
        provider: ApiProvider.EDEN_AI_STT,
        model: SttModelId.OPENAI_WHISPER,
        providerStepEvidence: expect.objectContaining({ duration: 12 }),
      }),
    );

    calls.length = 0;
    expect(await submit()).toMatchObject({ success: true });
    expect(calls).toEqual([EDEN_AI_URLS.upload, EDEN_AI_URLS.universalAiAsync]);
    expect(error).toHaveBeenCalledTimes(1);
    expect(deduction).toHaveBeenCalledTimes(2);

    calls.length = 0;
    providerAvailability.mockResolvedValueOnce({
      ...availability,
      edenAiStt: false,
    });
    expect(await submit()).toMatchObject({ success: false });
    expect(calls).toEqual([nanoUrl]);
    expect(deduction).toHaveBeenCalledTimes(2);

    calls.length = 0;
    now = Date.UTC(2001, 0, 2);
    expect(await submit()).toMatchObject({ success: true });
    expect(calls).toEqual([
      nanoUrl,
      EDEN_AI_URLS.upload,
      EDEN_AI_URLS.universalAiAsync,
    ]);
    expect(deduction).toHaveBeenCalledTimes(3);
  });

  it("tries the selected provider again when only projected spend exceeded the limit", async () => {
    spyOn(Date, "now").mockReturnValue(Date.UTC(2001, 0, 3));
    const { calls, submit } = setup(() => limited("9.99"));

    expect(await submit()).toMatchObject({ success: true });
    expect(await submit()).toMatchObject({ success: true });
    expect(calls.filter((url) => url === nanoUrl)).toHaveLength(2);
  });

  it("keeps a supplier input error and does not send the recording to Eden", async () => {
    const body = JSON.stringify({ error: "Invalid audio format" });
    const { calls, deduction, submit } = setup(
      () => new Response(body, { status: 400 }),
    );
    expect(await submit()).toMatchObject({
      success: false,
      message: t("post.errors.transcriptionFailed", { error: body }),
    });
    expect(calls).toEqual([nanoUrl]);
    expect(deduction).not.toHaveBeenCalled();
  });
});
