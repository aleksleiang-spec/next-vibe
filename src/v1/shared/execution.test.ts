import { expect, it, mock, spyOn } from "bun:test";
import {
  ChatModelId,
  chatModelOptionsPool,
} from "next-vibe/agent/ai-stream/models";
import { createOpenUncensored } from "next-vibe/agent/ai-stream/providers/openuncensored";
import {
  AbortReason,
  StreamAbortError,
} from "next-vibe/agent/ai-stream/repository/core/constants";
import { ProviderFactory } from "next-vibe/agent/ai-stream/repository/core/infra";
import { readStepUpstreamCost } from "next-vibe/agent/ai-stream/repository/loop/token-accumulator";
import { ApiProvider } from "next-vibe/agent/models/models";
import { UncensoredConsentRepository } from "next-vibe/agent/models/uncensored-consent/repository";
import { rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes, fail } from "next-vibe/core/route/response.schema";
import { UserRole } from "next-vibe/identity/roles/enum";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { createEndpointLogger } from "next-vibe/logger/server";
import type { EndpointLogger } from "next-vibe/logger/types";

import { scopedTranslation } from "../i18n";
import {
  prepareV1Call,
  runV1Stream,
  type V1Call,
  v1CallDeliveredOutput,
  type V1CallInput,
  type V1StreamEncoder,
} from "./execution";
import {
  aiSdkRunner,
  type InferenceRunner,
  type InferenceStreamEvent,
} from "./inference";
import { openAiErrorResponse } from "./openai";

it.each([false, true])(
  "settles a partial OpenUncensored stream error (stalled: %s)",
  async (stalled) => {
    const model = chatModelOptionsPool.find(
      (route) =>
        route.id === ChatModelId.GLM_5_3_FLASH_UNCENSORED &&
        route.apiProvider === ApiProvider.OPENUNCENSORED,
    );
    if (!model) {
      expect.unreachable("missing OpenUncensored GLM 5.3 Flash route");
    }
    const logger = {
      ...createEndpointLogger(false, defaultLocale),
      error: mock<EndpointLogger["error"]>(),
      warn: mock<EndpointLogger["warn"]>(),
    };
    const upstream = [
      'data: {"id":"req_partial_fixture","choices":[{"index":0,"delta":{"content":"Partial answer"}}]}',
      'data: {"error":{"message":"stream stalled (ReadTimeout)"}}',
    ].join("\n\n");
    const upstreamAborted = mock(() => undefined);
    const provider = createOpenUncensored(
      logger,
      Object.assign(
        (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
          expect(input).toBeDefined();
          let cancelled = false;
          const body = new ReadableStream<Uint8Array>({
            start(controller): void {
              const encoder = new TextEncoder();
              controller.enqueue(encoder.encode(`${upstream}\n\n`));
              if (!stalled) {
                controller.enqueue(encoder.encode("data: [DONE]\n\n"));
                controller.close();
                return;
              }
              init?.signal?.addEventListener(
                "abort",
                () => {
                  upstreamAborted();
                  if (!cancelled) {
                    controller.enqueue(
                      encoder.encode(
                        'data: {"choices":[],"usage":{"prompt_tokens":300,"completion_tokens":200}}\n\ndata: [DONE]\n\n',
                      ),
                    );
                    controller.close();
                  }
                },
                { once: true },
              );
            },
            cancel(): void {
              cancelled = true;
            },
          });
          return Promise.resolve(
            new Response(body, {
              headers: {
                "content-type": "text/event-stream",
                "x-request-id": "req_partial_fixture",
              },
            }),
          );
        },
        { preconnect: fetch.preconnect },
      ),
      undefined,
      model,
    );
    const providerFactory = spyOn(
      ProviderFactory,
      "getProviderForModel",
    ).mockReturnValue(provider);
    try {
      const bill = mock<V1Call["bill"]>().mockResolvedValue({
        inputTokens: 3,
        outputTokens: 4,
        cachedInputTokens: 0,
        reasoningTokens: 0,
        credits: 0.1,
      });
      const renderFailure = mock<V1StreamEncoder["fail"]>().mockReturnValue(
        "failed",
      );
      const finish = mock<V1StreamEncoder["finish"]>();
      const output = await runV1Stream(
        {
          model,
          inference: {
            model,
            messages: [{ role: "user", content: "Please reply." }],
            logger,
            toolExecutionContext: rootlessToolExecutionContext(),
            temperature: undefined,
            topP: undefined,
            maxOutputTokens: undefined,
            stopSequences: undefined,
            abortSignal: undefined,
            tools: undefined,
            toolChoice: undefined,
          },
          estimatedInputTokens: 3,
          logger,
          logTag: "v1/fixture",
          bill,
        },
        aiSdkRunner,
        {
          start: () => "",
          event: (event) => (event.type === "text" ? event.text : ""),
          finish,
          fail: renderFailure,
          heartbeat: () => "",
        },
        {
          renderError: openAiErrorResponse,
          t: scopedTranslation.scopedT(defaultLocale).t,
        },
      );

      expect(await output.response.text()).toBe("Partial answerfailed");
      expect(renderFailure).toHaveBeenCalledWith(
        expect.stringContaining("ReadTimeout"),
        undefined,
        expect.objectContaining({ credits: 0.1 }),
      );
      expect(finish).not.toHaveBeenCalled();
      expect(bill).toHaveBeenCalledTimes(1);
      if (stalled) {
        expect(upstreamAborted).toHaveBeenCalledTimes(1);
        expect(bill).toHaveBeenCalledWith(undefined, 14, undefined, undefined);
        expect(logger.error).toHaveBeenCalledWith(
          "[v1/fixture] Stream failed",
          expect.objectContaining({
            streamFailureEvidence: expect.objectContaining({
              terminalUsageDrain: "timed-out",
              aborted: false,
            }),
          }),
        );
      } else {
        expect(upstreamAborted).not.toHaveBeenCalled();
        expect(bill.mock.calls[0]?.[3]).toBe("req_partial_fixture");
        expect(bill.mock.calls[0]?.[0]).toMatchObject({ outputTokens: 4 });
        expect(
          readStepUpstreamCost(bill.mock.calls[0]?.[2]).reportedUsage,
        ).toMatchObject({
          usageComplete: false,
          estimatedOutput: true,
          estimatedCost: expect.any(Number),
          streamFailureEvidence: { endKind: "read-timeout" },
        });
      }
    } finally {
      providerFactory.mockRestore();
    }
  },
);

it("never bills a /v1 call that delivered nothing", () => {
  // Provider error or client abort before the first token, empty completion.
  expect(v1CallDeliveredOutput(0, undefined)).toBe(false);
  expect(v1CallDeliveredOutput(0, { imageOutputTokens: 0 })).toBe(false);
  // Text, reasoning or tool-call characters reached the client.
  expect(v1CallDeliveredOutput(14, undefined)).toBe(true);
  expect(v1CallDeliveredOutput(0, { imageOutputTokens: 1_120 })).toBe(true);
});

it("rejects image input for a text-only route before consent and billing", async () => {
  const textOnly = chatModelOptionsPool.find(
    (route) =>
      route.id === ChatModelId.DEEPSEEK_V4_1_FLASH_CSF &&
      route.apiProvider === ApiProvider.NANO_GPT,
  );
  const vision = chatModelOptionsPool.find((route) =>
    route.inputs.includes("image"),
  );
  if (!textOnly || !vision) {
    expect.unreachable("missing text-only or vision route fixture");
  }
  const { t } = scopedTranslation.scopedT(defaultLocale);
  const logger = {
    ...createEndpointLogger(false, defaultLocale),
    warn: mock<EndpointLogger["warn"]>(),
  };
  const gate = spyOn(UncensoredConsentRepository, "gate").mockResolvedValue(
    fail({
      message: t("openai.invalidKey"),
      errorType: ErrorResponseTypes.FORBIDDEN,
    }),
  );
  const input: V1CallInput = {
    payer: {
      id: crypto.randomUUID(),
      leadId: crypto.randomUUID(),
      isPublic: false,
      roles: [UserRole.CUSTOMER],
    },
    model: textOnly,
    messages: [{ role: "user", content: [{ type: "image", image: "YQ==" }] }],
    estimatedInputTokens: 85,
    tools: [],
    toolChoice: undefined,
    temperature: undefined,
    topP: undefined,
    maxOutputTokens: undefined,
    stopSequences: undefined,
    request: undefined,
    locale: defaultLocale,
    logger,
    t,
    toolExecutionContext: rootlessToolExecutionContext(),
    logTag: "v1/fixture",
  };
  try {
    expect(await prepareV1Call(input)).toMatchObject({
      ok: false,
      error: {
        status: 400,
        type: "invalid_request_error",
        code: "images_not_supported",
        param: "model",
        message: t("openai.imagesUnsupportedByModel"),
      },
    });
    expect(gate).not.toHaveBeenCalled();
    expect(logger.warn).toHaveBeenCalledWith(
      "[v1/fixture] Model does not accept image input",
      { model: textOnly.id, apiProvider: ApiProvider.NANO_GPT },
    );
    expect(await prepareV1Call({ ...input, model: vision })).toMatchObject({
      ok: false,
      error: { status: 403 },
    });
    expect(gate).toHaveBeenCalledTimes(1);
  } finally {
    gate.mockRestore();
  }
});

it.each(["already-aborted", "request-signal", "response-body"])(
  "attributes a /v1 disconnect from %s and completes once",
  async (source) => {
    const model = chatModelOptionsPool[0];
    if (!model) {
      expect.unreachable("missing model fixture");
    }
    const caller = new AbortController();
    if (source === "already-aborted") {
      caller.abort();
    }
    const logged = Promise.withResolvers<void>();
    const logger = {
      ...createEndpointLogger(false, defaultLocale),
      error: mock<EndpointLogger["error"]>(() => logged.resolve()),
    };
    const seenReason = mock<
      (
        reason: AbortReason | undefined,
        source: StreamAbortError["cancelSource"],
      ) => void
    >();
    const stream: InferenceRunner["stream"] = async function* (request) {
      const { abortSignal } = request;
      if (!abortSignal) {
        expect.unreachable("missing provider signal");
      }
      if (!abortSignal.aborted) {
        yield { type: "text", text: "partial" };
        await new Promise<void>((resolve) => {
          if (abortSignal.aborted) {
            resolve();
          } else {
            abortSignal.addEventListener("abort", () => resolve(), {
              once: true,
            });
          }
        });
      }
      const reason = abortSignal.reason;
      seenReason(
        reason instanceof StreamAbortError ? reason.reason : undefined,
        reason instanceof StreamAbortError ? reason.cancelSource : undefined,
      );
      yield { type: "error", message: "fixture disconnected" };
    };
    const bill = mock<V1Call["bill"]>().mockResolvedValue({
      inputTokens: 0,
      outputTokens: 0,
      cachedInputTokens: 0,
      reasoningTokens: 0,
      credits: 0,
    });
    const onDone = mock();
    const output = await runV1Stream(
      {
        model,
        inference: {
          model,
          messages: [],
          logger,
          toolExecutionContext: rootlessToolExecutionContext(),
          temperature: undefined,
          topP: undefined,
          maxOutputTokens: undefined,
          stopSequences: undefined,
          abortSignal: caller.signal,
          tools: undefined,
          toolChoice: undefined,
        },
        estimatedInputTokens: 0,
        logger,
        logTag: "v1/fixture",
        bill,
      },
      { ...aiSdkRunner, stream },
      {
        start: () => "",
        event: (event) => (event.type === "text" ? event.text : ""),
        finish: () => "",
        fail: () => "",
        heartbeat: () => "",
      },
      {
        renderError: openAiErrorResponse,
        t: scopedTranslation.scopedT(defaultLocale).t,
        onDone,
      },
    );

    if (source === "already-aborted") {
      await output.response.text();
    } else {
      const reader = output.response.body?.getReader();
      if (!reader) {
        expect.unreachable("missing streaming response body");
      }
      try {
        expect((await reader.read()).done).toBe(false);
        if (source === "response-body") {
          await reader.cancel();
        } else {
          caller.abort();
          expect((await reader.read()).done).toBe(true);
        }
      } finally {
        reader.releaseLock();
      }
    }
    await logged.promise;
    expect(seenReason).toHaveBeenCalledWith(
      AbortReason.CLIENT_DISCONNECTED,
      source === "already-aborted" ? "request-signal" : source,
    );
    expect(bill).toHaveBeenCalledTimes(1);
    expect(onDone).toHaveBeenCalledTimes(1);
    expect(logger.error).toHaveBeenCalledWith(
      "[v1/fixture] Stream failed",
      expect.objectContaining({
        streamFailureEvidence: expect.objectContaining({
          aborted: true,
          disconnectSource:
            source === "already-aborted" ? "request-signal" : source,
        }),
      }),
    );
  },
);

it("counts pre-output upstream content-filter refusals on /v1 streams without logging an error", async () => {
  const model = chatModelOptionsPool.find(
    (route) => route.apiProvider === ApiProvider.OPENROUTER,
  );
  if (!model) {
    expect.unreachable("missing OpenRouter chat model route");
  }
  const error = mock<EndpointLogger["error"]>();
  const info = mock<EndpointLogger["info"]>();
  const logger = {
    ...createEndpointLogger(false, defaultLocale),
    error,
    info,
  };
  const bill = mock<V1Call["bill"]>().mockResolvedValue({
    inputTokens: 50,
    outputTokens: 0,
    cachedInputTokens: 0,
    reasoningTokens: 0,
    credits: 0.05,
  });
  const renderFailure = mock<V1StreamEncoder["fail"]>().mockImplementation(
    (message) => `error:${message}`,
  );
  const encoder: V1StreamEncoder = {
    start: () => "",
    heartbeat: () => "",
    event: (event) => (event.type === "text" ? event.text : ""),
    finish: () => "done",
    fail: renderFailure,
  };
  const refusalMessage =
    "This content was flagged for possible cybersecurity risk.";
  const runner: InferenceRunner = {
    generate: () => Promise.reject(new Error("unused")),
    stream: async function* (): AsyncGenerator<InferenceStreamEvent> {
      yield {
        type: "error",
        message: refusalMessage,
        errorClass: "upstream_AIStreamProviderError",
      };
      yield {
        type: "finish",
        finishReason: "stop",
        providerJobId: "gen-content-filter-fixture",
        providerMetadata: undefined,
        usage: {
          inputTokens: 50,
          outputTokens: 0,
          cachedInputTokens: 0,
          reasoningTokens: 0,
        },
      };
    },
  };
  const output = await runV1Stream(
    {
      model,
      inference: {
        model,
        messages: [{ role: "user", content: "fixture" }],
        logger,
        toolExecutionContext: rootlessToolExecutionContext(),
        temperature: undefined,
        topP: undefined,
        maxOutputTokens: 128,
        stopSequences: undefined,
        abortSignal: undefined,
        tools: undefined,
        toolChoice: undefined,
      },
      estimatedInputTokens: 50,
      logger,
      logTag: "v1/chat/completions",
      bill,
    },
    runner,
    encoder,
    {
      renderError: openAiErrorResponse,
      t: scopedTranslation.scopedT(defaultLocale).t,
    },
  );

  expect(await output.response.text()).toBe(`error:${refusalMessage}`);
  expect(bill).toHaveBeenCalledTimes(1);
  expect(error).not.toHaveBeenCalled();
  expect(info).toHaveBeenCalledWith(
    OperationalOutcome.V1_CONTENT_FILTER_REFUSED,
    expect.objectContaining({
      logTag: "v1/chat/completions",
      model: model.id,
      apiProvider: ApiProvider.OPENROUTER,
      usageReported: true,
      providerRequestId: "gen-content-filter-fixture",
    }),
  );
});
