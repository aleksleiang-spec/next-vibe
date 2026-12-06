import { generateText, streamText } from "ai";
import { describe, expect, it, mock, spyOn } from "bun:test";
import { createEndpointLogger } from "next-vibe/logger/server";

import { createNanoGPT } from "./nano-gpt";

const rateLimitBody = JSON.stringify({
  error: {
    message: "The selected model is rate limited.",
    type: "rate_limit_error",
    code: "rate_limit_exceeded",
  },
});

function rateLimited(
  retryAfter: string,
  header: "retry-after" | "retry-after-ms" = "retry-after",
): Response {
  return new Response(rateLimitBody, {
    status: 429,
    headers: {
      "content-type": "application/json",
      [header]: retryAfter,
      "x-request-id": "nano-rate-limit-fixture",
    },
  });
}

function completion(): Response {
  return Response.json({
    choices: [{ message: { content: "Complete" }, finish_reason: "stop" }],
    usage: {
      prompt_tokens: 4,
      completion_tokens: 1,
      total_tokens: 5,
      cost: 0.001,
    },
  });
}

describe("NanoGPT upstream errors", () => {
  it.each([
    ["deepseek/deepseek-v4.1-flash-uncensored", "20736"],
    ["yetalabs/kimi-k3.1-pro-abliterated", "21854"],
  ])(
    "surfaces the quota window for %s and lets a fresh request proceed",
    async (modelId, retryAfter) => {
      const reporter = createEndpointLogger(false, "en-US");
      const error = spyOn(reporter, "error").mockImplementation(
        () => undefined,
      );
      const request = mock(async () => completion()).mockImplementationOnce(
        async () => rateLimited(retryAfter),
      );
      const model = createNanoGPT(
        reporter,
        Object.assign(request, { preconnect: fetch.preconnect }),
      ).chat(modelId);

      await expect(
        generateText({ model, prompt: "Offline fixture" }),
      ).rejects.toMatchObject({
        statusCode: 429,
        isRetryable: false,
        message: "The selected model is rate limited.",
        responseBody: rateLimitBody,
        responseHeaders: {
          "retry-after": retryAfter,
          "x-request-id": "nano-rate-limit-fixture",
        },
      });
      expect(request).toHaveBeenCalledTimes(1);
      expect(error).toHaveBeenCalledTimes(1);
      expect(error).toHaveBeenCalledWith(
        "[NanoGPT] API Error",
        expect.objectContaining({
          upstreamErrorCode: "rate_limit_exceeded",
          model: modelId,
          rateLimitEvidence: expect.objectContaining({
            retryDelayMs: Number(retryAfter) * 1000,
          }),
        }),
      );

      const result = await generateText({ model, prompt: "Fresh fixture" });
      expect(result.text).toBe("Complete");
      expect(result.providerMetadata?.["nano-gpt"]).toMatchObject({
        usage: { cost: 0.001 },
      });
      expect(request).toHaveBeenCalledTimes(2);
    },
  );

  it("preserves a typed quota rejection before any streamed output", async () => {
    const reporter = createEndpointLogger(false, "en-US");
    spyOn(reporter, "error").mockImplementation(() => undefined);
    const request = mock(async () => rateLimited("21854"));
    const model = createNanoGPT(
      reporter,
      Object.assign(request, { preconnect: fetch.preconnect }),
    ).chat("yetalabs/kimi-k3.1-pro-abliterated");

    const result = streamText({
      model,
      prompt: "Offline fixture",
      maxRetries: 1,
      onError: () => undefined,
    });
    const errors = [];
    for await (const part of result.fullStream) {
      if (part.type === "error") {
        errors.push(part.error);
      }
    }
    expect(errors).toHaveLength(1);
    expect(errors[0]).toMatchObject({
      name: "AI_APICallError",
      statusCode: 429,
      isRetryable: false,
      responseHeaders: { "retry-after": "21854" },
    });
    expect(request).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["retry-after", new Date(Date.now() + 120_000).toUTCString()],
    ["retry-after-ms", "120000"],
  ] satisfies ["retry-after" | "retry-after-ms", string][])(
    "honors a long %s window",
    async (header, value) => {
      const reporter = createEndpointLogger(false, "en-US");
      spyOn(reporter, "error").mockImplementation(() => undefined);
      const request = mock(async () => rateLimited(value, header));
      const model = createNanoGPT(
        reporter,
        Object.assign(request, { preconnect: fetch.preconnect }),
      ).chat("fixture-model");

      await expect(
        generateText({ model, prompt: "Offline fixture" }),
      ).rejects.toMatchObject({ statusCode: 429, isRetryable: false });
      expect(request).toHaveBeenCalledTimes(1);
    },
  );

  it("still retries a short NanoGPT throttle and retains the successful receipt", async () => {
    const reporter = createEndpointLogger(false, "en-US");
    spyOn(reporter, "error").mockImplementation(() => undefined);
    const request = mock(async () => completion()).mockImplementationOnce(
      async () => rateLimited("0"),
    );
    const model = createNanoGPT(
      reporter,
      Object.assign(request, { preconnect: fetch.preconnect }),
    ).chat("fixture-model");

    const result = await generateText({ model, prompt: "Offline fixture" });
    expect(result.providerMetadata?.["nano-gpt"]).toMatchObject({
      usage: { cost: 0.001 },
    });
    expect(request).toHaveBeenCalledTimes(2);
  });

  it.each(["model_temporarily_unavailable", "all_fallbacks_failed"])(
    "preserves the SDK error and retry hint while grouping %s",
    async (code) => {
      const reporter = createEndpointLogger(false, "en-US");
      const error = spyOn(reporter, "error").mockImplementation(
        () => undefined,
      );
      const modelId = "TheDrummer/Artemis-v1.1";
      const body = JSON.stringify({
        error: {
          message: "Model temporarily unavailable. Supplier detail fixture.",
          type: "service_unavailable",
          code,
        },
      });
      const fetchImpl = Object.assign(
        async () =>
          new Response(body, {
            status: 503,
            headers: {
              "content-type": "application/json",
              "retry-after": "30",
              "x-request-id": "nano-outage-fixture",
            },
          }),
        { preconnect: fetch.preconnect },
      );
      const model = createNanoGPT(reporter, fetchImpl).chat(modelId);

      await expect(
        generateText({ model, prompt: "Offline fixture", maxRetries: 0 }),
      ).rejects.toMatchObject({
        statusCode: 503,
        isRetryable: true,
        responseBody: body,
        responseHeaders: { "retry-after": "30" },
      });
      expect(error).toHaveBeenCalledTimes(1);
      expect(error).toHaveBeenCalledWith("[NanoGPT] API Error", {
        status: 503,
        upstreamResponseKind: "api",
        upstreamErrorCode: code,
        model: modelId,
        providerStepEvidence: expect.objectContaining({
          providerRequestId: "nano-outage-fixture",
          retryAfter: "30",
          requestShape: expect.objectContaining({ parsed: true, messages: 1 }),
        }),
      });
      expect(JSON.stringify(error.mock.calls)).not.toContain(
        "Supplier detail fixture.",
      );
    },
  );

  it("records the rejected inline image shape without its contents", async () => {
    const reporter = createEndpointLogger(false, "en-US");
    const error = spyOn(reporter, "error").mockImplementation(() => undefined);
    const body = JSON.stringify({
      error: {
        message: "Invalid request parameters. Check your input and try again.",
        type: "invalid_request_error",
        code: "invalid_request_error",
        param: "messages",
      },
    });
    const fetchImpl = Object.assign(
      async () =>
        new Response(body, {
          status: 400,
          headers: { "content-type": "application/json" },
        }),
      { preconnect: fetch.preconnect },
    );
    const model = createNanoGPT(reporter, fetchImpl).chat(
      "deepseek/deepseek-v4.1-flash-uncensored",
    );
    const imageBytes = Uint8Array.of(42, 43, 44);

    await expect(
      model.doGenerate({
        prompt: [
          {
            role: "user",
            content: [
              {
                type: "file",
                mediaType: "image/webp",
                data: { type: "data", data: imageBytes },
              },
            ],
          },
        ],
      }),
    ).rejects.toMatchObject({ statusCode: 400, responseBody: body });
    expect(error).toHaveBeenCalledWith(
      "[NanoGPT] API Error",
      expect.objectContaining({
        providerStepEvidence: {
          upstreamErrorType: "invalid_request_error",
          upstreamErrorCode: "invalid_request_error",
          upstreamErrorParam: "messages",
          inlineImageShape: { mediaTypes: ["image/webp"], maxEncodedChars: 4 },
        },
      }),
    );
    expect(JSON.stringify(error.mock.calls)).not.toContain("Kiss");
  });
});
