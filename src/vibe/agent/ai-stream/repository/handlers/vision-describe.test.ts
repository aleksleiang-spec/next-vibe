import type { generateText } from "ai";
import { describe, expect, mock, test } from "bun:test";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { createEndpointLogger } from "next-vibe/logger/server";

import { ApiProvider } from "../../../models/models";

import {
  type ImageVisionModelOption,
  imageVisionModelOptions,
} from "../../vision-models";
import { AbortReason, StreamAbortError } from "../core/constants";
import { describeWithVisionFallback } from "./vision-describe";

type GenerateResult = Awaited<ReturnType<typeof generateText>>;

const logger = createEndpointLogger(false, "en-US");
const primary = imageVisionModelOptions[0];
const fallback = imageVisionModelOptions.find((m) => m.id !== primary?.id);

function fakeResult(text: string, finishReason: string): GenerateResult {
  const partial: Pick<GenerateResult, "text" | "finishReason"> = {
    text,
    finishReason: finishReason as GenerateResult["finishReason"],
  };
  return partial as GenerateResult;
}

describe("describeWithVisionFallback", () => {
  test("a refusal on the primary model falls back once", async () => {
    const calls: string[] = [];
    const warn = mock(logger.warn);
    const outcome = await describeWithVisionFallback<ImageVisionModelOption>({
      model: primary!,
      mediaSource: "remote-url",
      mediaContext: { remoteHost: "example.test", urlExt: "png", mimeType: "image/png" },
      resolveFallback: () => fallback!,
      run: async (model) => {
        calls.push(model.id);
        return model.id === primary!.id
          ? fakeResult("I'm sorry, I can't describe this image.", "stop")
          : fakeResult("A red bicycle leaning on a brick wall.", "stop");
      },
      logger: { ...logger, warn },
      logTag: "[Test]",
    });
    expect(warn).toHaveBeenCalledWith(
      "[Test] Vision model refused",
      expect.objectContaining({
        remoteHost: "example.test",
        urlExt: "png",
        mimeType: "image/png",
        visionAttempt: expect.objectContaining({ isFallback: false }),
      }),
    );
    expect(calls).toEqual([primary!.id, fallback!.id]);
    expect(outcome.ok).toBe(true);
    if (outcome.ok) {
      expect(outcome.model.id).toBe(fallback!.id);
    }
  });

  test("a moderation error falls back; both failing returns the reasons", async () => {
    const warn = mock(logger.warn);
    const error = mock<typeof logger.error>();
    const outcome = await describeWithVisionFallback<ImageVisionModelOption>({
      model: primary!,
      mediaSource: "remote-url",
      readMediaDownload: () => ({
        disposition: "downloaded",
        status: 200,
        requestedMimeType: "video/mp4",
      }),
      resolveFallback: () => fallback!,
      run: async (model) => {
        if (model.id === primary!.id) {
          return Promise.reject(new Error("PROHIBITED_CONTENT"));
        }
        return fakeResult("", "content-filter");
      },
      logger: { ...logger, warn, error },
      logTag: "[Test]",
    });
    expect(warn).toHaveBeenCalledWith(
      "[Test] Vision model refused by provider moderation",
      expect.objectContaining({
        mediaSource: "remote-url",
        visionAttempt: expect.objectContaining({
          apiProvider: primary!.apiProvider,
          providerModel: primary!.providerModel,
          isFallback: false,
          mediaDownload: {
            disposition: "downloaded",
            status: 200,
            requestedMimeType: "video/mp4",
          },
        }),
      }),
    );
    expect(error).toHaveBeenCalledWith(
      "[Test] No vision model produced a description",
      expect.objectContaining({
        visionAttempt: {
          attemptedModels: [primary!.id, fallback!.id],
          failedAttempts: [
            {
              apiProvider: primary!.apiProvider,
              providerModel: primary!.providerModel,
              isFallback: false,
              outcome: "moderation",
              upstreamStatus: undefined,
              upstreamRetryable: undefined,
              errorName: "Error",
            },
            {
              apiProvider: fallback!.apiProvider,
              providerModel: fallback!.providerModel,
              isFallback: true,
              outcome: "unusable-output",
              finishReason: "content-filter",
              outputEmpty: true,
            },
          ],
        },
      }),
    );
    expect(outcome.ok).toBe(false);
    if (!outcome.ok) {
      expect(outcome.reason).toContain("PROHIBITED_CONTENT");
      expect(outcome.reason).toContain(fallback!.id);
    }
  });

  test("no fallback available returns the primary reason", async () => {
    const outcome = await describeWithVisionFallback<ImageVisionModelOption>({
      model: primary!,
      mediaSource: "remote-url",
      resolveFallback: () => null,
      run: async () => fakeResult("", "stop"),
      logger,
      logTag: "[Test]",
    });
    expect(outcome.ok).toBe(false);
  });

  test("cancels a stalled primary attempt and gives fallback a fresh deadline", async () => {
    if (!primary || !fallback) {
      expect.unreachable("expected two vision routes");
    }
    const modelIds: string[] = [];
    const warn = mock<typeof logger.warn>();
    const outcome = await describeWithVisionFallback({
      model: primary,
      mediaSource: "inline-upload",
      resolveFallback: () => fallback,
      attemptBudget: {
        timeoutMs: 10,
        callerSignal: new AbortController().signal,
      },
      run: (model, signal) => {
        modelIds.push(model.id);
        if (!signal) {
          return Promise.reject(new Error("Missing attempt signal"));
        }
        if (model.id === primary.id) {
          const { promise, reject } = Promise.withResolvers<never>();
          signal.addEventListener("abort", () => reject(signal.reason), {
            once: true,
          });
          return promise;
        }
        expect(signal.aborted).toBe(false);
        return Promise.resolve(fakeResult("Red bicycle.", "stop"));
      },
      logger: { ...logger, warn },
      logTag: "[Test]",
    });
    expect(modelIds).toEqual([primary.id, fallback.id]);
    expect(warn).toHaveBeenCalledWith(
      "[Test] Vision model failed",
      expect.objectContaining({
        visionAttempt: expect.objectContaining({
          deadlineMs: 10,
          endReason: "deadline",
        }),
      }),
    );
    expect(warn).toHaveBeenCalledWith(
      "[Test] Retrying with fallback vision model",
      expect.objectContaining({
        visionAttempt: expect.objectContaining({
          failedAttempt: expect.objectContaining({
            outcome: "deadline",
            errorName: "TimeoutError",
          }),
        }),
      }),
    );
    expect(outcome).toMatchObject({ ok: true, text: "Red bicycle." });
  });

  test("counts a user Stop on the primary NanoGPT description and never starts fallback", async () => {
    if (!primary) {
      expect.unreachable("expected a vision route");
    }
    const caller = new AbortController();
    const resolveFallback = mock(() => null);
    const warn = mock<typeof logger.warn>();
    const info = mock<typeof logger.info>();
    const abort = new StreamAbortError(AbortReason.USER_CANCELLED, undefined, "cancel-request");
    const outcome = await describeWithVisionFallback({
      model: { ...primary, apiProvider: ApiProvider.NANO_GPT },
      mediaSource: "storage-file",
      resolveFallback,
      attemptBudget: { timeoutMs: 1_000, callerSignal: caller.signal },
      run: (_model, signal) => {
        caller.abort(abort);
        expect(signal?.reason).toBe(abort);
        return Promise.reject(abort);
      },
      logger: { ...logger, info, warn },
      logTag: "[DescribeImage]",
    });

    expect(outcome).toEqual({ ok: false, reason: "Vision description cancelled", cancelledByUser: true });
    expect(resolveFallback).not.toHaveBeenCalled();
    expect(warn).not.toHaveBeenCalled();
    expect(info).toHaveBeenCalledWith(
      OperationalOutcome.VISION_DESCRIPTION_USER_CANCELLED,
      expect.objectContaining({ visionAttempt: expect.objectContaining({ endReason: "caller-cancelled" }) }),
    );
  });

  test("a caller cancellation ends the description without starting fallback", async () => {
    if (!primary) {
      expect.unreachable("expected a vision route");
    }
    const caller = new AbortController();
    const resolveFallback = mock(() => null);
    const warn = mock<typeof logger.warn>();
    const outcome = await describeWithVisionFallback({
      model: primary,
      mediaSource: "inline-upload",
      resolveFallback,
      attemptBudget: { timeoutMs: 1_000, callerSignal: caller.signal },
      run: (model, signal) => {
        expect(model.id).toBe(primary.id);
        caller.abort();
        expect(signal?.aborted).toBe(true);
        return Promise.reject(new Error("Cancelled fixture"));
      },
      logger: { ...logger, warn },
      logTag: "[Test]",
    });
    expect(outcome).toEqual({ ok: false, reason: "Vision description cancelled" });
    expect(resolveFallback).not.toHaveBeenCalled();
    expect(warn).toHaveBeenCalledWith(
      "[Test] Vision model failed",
      expect.objectContaining({
        visionAttempt: expect.objectContaining({ endReason: "caller-cancelled" }),
      }),
    );
  });
});
