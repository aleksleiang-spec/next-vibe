import { describe, expect, spyOn, test } from "bun:test";
import type { generateText } from "ai";
import { APICallError, JSONParseError } from "ai";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { createEndpointLogger } from "next-vibe/logger/server";

import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";

import { getEnvAvailability } from "../../../env-availability";
import { ContentLevel } from "../../../skills/enum";
import { VideoVisionModelId, videoVisionModelOptions } from "../../vision-models";
import {
  type BridgeAttemptOutcome,
  type BridgeAttemptRecord,
  describeBridgeResponse,
  resolveVideoBridgeModel,
  retriesSameModel,
  runBridgeChain,
} from "./bridge-call";

test("a deadline falls back to the next model, a request error retries once (prod 7BhWFW)", () => {
  expect(retriesSameModel(0, "provider-or-sdk")).toBe(true);
  expect(retriesSameModel(0, "attempt-deadline")).toBe(false);
  expect(retriesSameModel(1, "provider-or-sdk")).toBe(false);
  expect(retriesSameModel(0, "parent-stream")).toBe(false);
});

test("records a markup response rejected by the JSON decoder without its content", () => {
  const body = "<html>Fixture gateway response</html>";
  const error = new APICallError({
    message: "Invalid JSON response",
    url: "https://example.test/",
    requestBodyValues: {},
    statusCode: 200,
    responseHeaders: { "content-type": "text/html; charset=utf-8" },
    responseBody: body,
    cause: new JSONParseError({ text: body, cause: new SyntaxError() }),
  });
  expect(describeBridgeResponse(error)).toEqual({
    contentType: "html",
    bodyShape: "markup",
    bodyCharacters: body.length,
    decoder: "json",
  });
});

type GenerateResult = Awaited<ReturnType<typeof generateText>>;

function model(id: VideoVisionModelId): (typeof videoVisionModelOptions)[number] {
  const option = videoVisionModelOptions.find((m) => m.id === id);
  if (!option) {
    throw new Error(`fixture model ${id} missing`);
  }
  return option;
}

const gemini = model(VideoVisionModelId.GEMINI_3_5_FLASH_LITE);
const mimo = model(VideoVisionModelId.MIMO_V2_6_FLASH);
const glm = model(VideoVisionModelId.GLM_5_3_FLASH);
const minimax = model(VideoVisionModelId.MINIMAX_M3_1_FLASH);

function okOutcome(): BridgeAttemptOutcome {
  const partial: Pick<GenerateResult, "text" | "finishReason"> = {
    text: "A long description",
    finishReason: "stop",
  };
  return {
    kind: "ok",
    requestStartedAt: Date.now(),
    result: partial as GenerateResult,
    output: "A long description",
  };
}

function loggerSpies(): {
  logger: ReturnType<typeof createEndpointLogger>;
  info: ReturnType<typeof spyOn>;
  warn: ReturnType<typeof spyOn>;
  error: ReturnType<typeof spyOn>;
} {
  const logger = createEndpointLogger(false, "en-US");
  return {
    logger,
    info: spyOn(logger, "info").mockImplementation(() => undefined),
    warn: spyOn(logger, "warn").mockImplementation(() => undefined),
    error: spyOn(logger, "error").mockImplementation(() => undefined),
  };
}

const base = {
  bridgeType: "vision" as const,
  modality: "video" as const,
  inputContext: { mediaType: "video/quicktime" },
  errorLabel: "Video vision",
};

describe("runBridgeChain", () => {
  test("a first-call success writes no row", async () => {
    const { logger, warn, error } = loggerSpies();
    const chain = await runBridgeChain({
      ...base,
      logger,
      model: gemini,
      resolveFallback: () => null,
      attempt: async (m, attempts: BridgeAttemptRecord[]) => {
        attempts.push({ modelId: m.id, apiProvider: m.apiProvider, attempt: 1, stage: "ok", durationMs: 5, deadlineMs: 150_000 });
        return okOutcome();
      },
    });
    expect(chain.kind).toBe("ok");
    expect(warn).not.toHaveBeenCalled();
    expect(error).not.toHaveBeenCalled();
  });

  test("recovery after content-refusal-only fallbacks is counted at info without warning", async () => {
    const { logger, info, warn, error } = loggerSpies();
    const fallbacks = [mimo, glm];
    let calls = 0;
    const chain = await runBridgeChain({
      ...base,
      logger,
      model: gemini,
      resolveFallback: () => fallbacks.shift() ?? null,
      attempt: async (m, attempts) => {
        calls++;
        if (calls <= 2) {
          attempts.push({
            modelId: m.id,
            apiProvider: m.apiProvider,
            attempt: 1,
            stage: "refusal-reply",
            durationMs: 900,
            deadlineMs: 150_000,
            error: "model refused: I cannot",
          });
          return {
            kind: "fail",
            reason: "model refused: I cannot",
            failureClass: "content-refusal",
          };
        }
        attempts.push({
          modelId: m.id,
          apiProvider: m.apiProvider,
          attempt: 1,
          stage: "ok",
          durationMs: 1200,
          deadlineMs: 150_000,
        });
        return okOutcome();
      },
    });
    expect(chain.kind === "ok" && chain.model.id).toBe(glm.id);
    expect(error).not.toHaveBeenCalled();
    expect(warn).not.toHaveBeenCalled();
    expect(info).toHaveBeenCalledTimes(1);
    expect(info).toHaveBeenCalledWith(
      OperationalOutcome.GAP_FILL_BRIDGE_REFUSAL_FALLBACK_RECOVERED,
      expect.objectContaining({
        outcome: "recovered",
        modelId: glm.id,
        attemptStages: [
          `${gemini.id}:refusal-reply`,
          `${mimo.id}:refusal-reply`,
          `${glm.id}:ok`,
        ],
      }),
    );
  });

  test("recovery after a provider error is ONE warn row carrying both attempts", async () => {
    const { logger, info, warn, error } = loggerSpies();
    let calls = 0;
    const chain = await runBridgeChain({
      ...base,
      logger,
      model: gemini,
      resolveFallback: () => mimo,
      attempt: async (m, attempts) => {
        calls++;
        if (calls === 1) {
          attempts.push({
            modelId: m.id,
            apiProvider: m.apiProvider,
            attempt: 1,
            stage: "request-error",
            durationMs: 900,
            deadlineMs: 150_000,
            error: "upstream 502",
          });
          return {
            kind: "fail",
            reason: "upstream 502",
            failureClass: "provider-error",
          };
        }
        attempts.push({
          modelId: m.id,
          apiProvider: m.apiProvider,
          attempt: 1,
          stage: "ok",
          durationMs: 1200,
          deadlineMs: 150_000,
        });
        return okOutcome();
      },
    });
    expect(chain.kind === "ok" && chain.model.id).toBe(mimo.id);
    expect(error).not.toHaveBeenCalled();
    expect(info).not.toHaveBeenCalled();
    expect(warn).toHaveBeenCalledTimes(1);
    const [message, meta] = warn.mock.calls[0] ?? [];
    expect(message).toBe(
      "[GapFill] Video vision bridge recovered after failed attempts",
    );
    expect(meta).toMatchObject({
      outcome: "recovered",
      attemptStages: [`${gemini.id}:request-error`, `${mimo.id}:ok`],
    });
  });

  test("explicit content refusals on every model try four models and count at info without error", async () => {
    const { logger, info, warn, error } = loggerSpies();
    const chain = [mimo, glm, minimax];
    const chainResult = await runBridgeChain({
      ...base,
      logger,
      model: gemini,
      resolveFallback: () => chain.shift() ?? null,
      attempt: async (m, attempts) => {
        attempts.push({
          modelId: m.id,
          apiProvider: m.apiProvider,
          attempt: 1,
          stage: "provider-moderation",
          durationMs: 300,
          deadlineMs: 150_000,
        });
        return {
          kind: "fail",
          reason: "refused by provider moderation",
          failureClass: "content-refusal",
        };
      },
    });
    expect(chainResult.kind).toBe("fail");
    expect(warn).not.toHaveBeenCalled();
    expect(error).not.toHaveBeenCalled();
    expect(info).toHaveBeenCalledTimes(1);
    expect(info).toHaveBeenCalledWith(
      OperationalOutcome.GAP_FILL_BRIDGE_CONTENT_REFUSED,
      expect.objectContaining({
        outcome: "refused",
        modelsTried: 4,
      }),
    );
  });

  test("empty-output or mixed provider-error chains keep logging an error", async () => {
    const emptyRun = loggerSpies();
    const emptyFallbacks = [mimo, glm, minimax];
    const emptyResult = await runBridgeChain({
      ...base,
      logger: emptyRun.logger,
      model: gemini,
      resolveFallback: () => emptyFallbacks.shift() ?? null,
      attempt: async (m, attempts) => {
        attempts.push({
          modelId: m.id,
          apiProvider: m.apiProvider,
          attempt: 1,
          stage: m.id === gemini.id ? "refusal-reply" : "empty-output",
          durationMs: 300,
          deadlineMs: 150_000,
          error: "empty description",
        });
        return {
          kind: "fail",
          reason: "empty description",
          failureClass: "content-refusal",
        };
      },
    });
    expect(emptyResult.kind).toBe("fail");
    expect(emptyRun.info).not.toHaveBeenCalled();
    expect(emptyRun.warn).not.toHaveBeenCalled();
    expect(emptyRun.error).toHaveBeenCalledTimes(1);
    expect(emptyRun.error.mock.calls[0]?.[0]).toBe(
      "[GapFill] Video vision bridge failed",
    );

    const mixedRun = loggerSpies();
    const mixedFallbacks = [mimo, glm];
    let mixedCalls = 0;
    const mixedResult = await runBridgeChain({
      ...base,
      logger: mixedRun.logger,
      model: gemini,
      resolveFallback: () => mixedFallbacks.shift() ?? null,
      attempt: async (m, attempts) => {
        mixedCalls++;
        if (mixedCalls === 1) {
          attempts.push({
            modelId: m.id,
            apiProvider: m.apiProvider,
            attempt: 1,
            stage: "refusal-reply",
            durationMs: 300,
            deadlineMs: 150_000,
            error: "model refused",
          });
          return {
            kind: "fail",
            reason: "model refused",
            failureClass: "content-refusal",
          };
        }
        attempts.push({
          modelId: m.id,
          apiProvider: m.apiProvider,
          attempt: 1,
          stage: "request-error",
          durationMs: 1000,
          deadlineMs: 150_000,
          error: "upstream 502",
        });
        return {
          kind: "fail",
          reason: "upstream 502",
          failureClass: "provider-error",
        };
      },
    });
    expect(mixedResult.kind).toBe("fail");
    expect(mixedRun.info).not.toHaveBeenCalled();
    expect(mixedRun.error).toHaveBeenCalledTimes(1);
    expect(mixedRun.error.mock.calls[0]?.[1]).toMatchObject({
      outcome: "failed",
      modelsTried: 3,
    });
  });

  test("a provider error chain stops after two models", async () => {
    const { logger, error } = loggerSpies();
    let fallbacks = 0;
    await runBridgeChain({
      ...base,
      logger,
      model: gemini,
      resolveFallback: () => {
        fallbacks++;
        return fallbacks === 1 ? mimo : glm;
      },
      attempt: async (m, attempts) => {
        attempts.push({ modelId: m.id, apiProvider: m.apiProvider, attempt: 1, stage: "request-error", durationMs: 10_000, deadlineMs: 150_000, error: "Connect Timeout Error" });
        return { kind: "fail", reason: "Connect Timeout Error", failureClass: "provider-error" };
      },
    });
    expect(fallbacks).toBe(1);
    expect(error).toHaveBeenCalledTimes(1);
    expect(error.mock.calls[0]?.[1]).toMatchObject({ outcome: "failed", modelsTried: 2 });
  });

  test("a clean user-cancelled stream is counted at info without warning", async () => {
    const { logger, info, warn, error } = loggerSpies();
    const chain = await runBridgeChain({
      ...base,
      logger,
      model: gemini,
      resolveFallback: () => mimo,
      attempt: async (m, attempts) => {
        attempts.push({ modelId: m.id, apiProvider: m.apiProvider, attempt: 1, stage: "aborted", durationMs: 40, deadlineMs: 150_000, endedBy: "parent-stream", abortReason: "user_cancelled" });
        return { kind: "aborted" };
      },
    });
    expect(chain.kind).toBe("aborted");
    expect(error).not.toHaveBeenCalled();
    expect(warn).not.toHaveBeenCalled();
    expect(info).toHaveBeenCalledTimes(1);
    expect(info).toHaveBeenCalledWith(
      OperationalOutcome.GAP_FILL_BRIDGE_USER_CANCELLED,
      expect.objectContaining({ abortReason: "user_cancelled" }),
    );
  });

  test("a user stop during the refusal fallback is counted at info (prod 1NBVoQ)", async () => {
    const { logger, info, warn, error } = loggerSpies();
    let calls = 0;
    const chain = await runBridgeChain({
      ...base,
      logger,
      model: gemini,
      resolveFallback: () => mimo,
      attempt: async (m, attempts) => {
        calls++;
        if (calls === 1) {
          attempts.push({ modelId: m.id, apiProvider: m.apiProvider, attempt: 1, stage: "refusal-reply", durationMs: 19_561, deadlineMs: 150_000, error: "model refused: explicit content", finishReason: "stop" });
          return { kind: "fail", reason: "model refused", failureClass: "content-refusal" };
        }
        attempts.push({ modelId: m.id, apiProvider: m.apiProvider, attempt: 1, stage: "aborted", durationMs: 108, deadlineMs: 150_000, endedBy: "parent-stream", abortReason: "user_cancelled" });
        return { kind: "aborted" };
      },
    });
    expect(chain.kind).toBe("aborted");
    expect(error).not.toHaveBeenCalled();
    expect(warn).not.toHaveBeenCalled();
    expect(info).toHaveBeenCalledWith(
      OperationalOutcome.GAP_FILL_BRIDGE_USER_CANCELLED,
      expect.objectContaining({ abortReason: "user_cancelled", modelsTried: 2 }),
    );
  });

  test("non-user aborts and aborts after earlier failures keep their warning", async () => {
    const shutdown = loggerSpies();
    const shutdownChain = await runBridgeChain({
      ...base,
      logger: shutdown.logger,
      model: gemini,
      resolveFallback: () => mimo,
      attempt: async (m, attempts) => {
        attempts.push({ modelId: m.id, apiProvider: m.apiProvider, attempt: 1, stage: "aborted", durationMs: 40, deadlineMs: 150_000, endedBy: "parent-stream", abortReason: "server_shutdown" });
        return { kind: "aborted" };
      },
    });
    expect(shutdownChain.kind).toBe("aborted");
    expect(shutdown.info).not.toHaveBeenCalled();
    expect(shutdown.warn).toHaveBeenCalledTimes(1);
    expect(shutdown.warn.mock.calls[0]?.[1]).toMatchObject({
      abortReason: "server_shutdown",
    });

    const afterFailure = loggerSpies();
    let calls = 0;
    const afterFailureChain = await runBridgeChain({
      ...base,
      logger: afterFailure.logger,
      model: gemini,
      resolveFallback: () => mimo,
      attempt: async (m, attempts) => {
        calls++;
        if (calls === 1) {
          attempts.push({ modelId: m.id, apiProvider: m.apiProvider, attempt: 1, stage: "request-error", durationMs: 250, deadlineMs: 150_000, error: "upstream 502" });
          return { kind: "fail", reason: "upstream 502", failureClass: "provider-error" };
        }
        attempts.push({ modelId: m.id, apiProvider: m.apiProvider, attempt: 1, stage: "aborted", durationMs: 40, deadlineMs: 150_000, endedBy: "parent-stream", abortReason: "user_cancelled" });
        return { kind: "aborted" };
      },
    });
    expect(afterFailureChain.kind).toBe("aborted");
    expect(afterFailure.info).not.toHaveBeenCalled();
    expect(afterFailure.warn).toHaveBeenCalledTimes(1);
    expect(afterFailure.warn.mock.calls[0]?.[1]).toMatchObject({
      abortReason: "user_cancelled",
    });
  });
});

describe("resolveVideoBridgeModel", () => {
  const user: JwtPayloadType = {
    isPublic: false,
    id: "00000000-0000-4000-8000-000000000003",
    leadId: "00000000-0000-4000-8000-000000000001",
    roles: [UserPermissionRole.CUSTOMER],
  };

  test("an uncensored chat starts its video bridge on GLM instead of the refusing default (prod kz4O5L)", async () => {
    const availability = { ...(await getEnvAvailability()), openRouter: true };
    const noChoice = { skill: null, favorite: null };
    expect(resolveVideoBridgeModel(noChoice, user, availability)?.id).toBe(
      gemini.id,
    );
    expect(
      resolveVideoBridgeModel(
        { ...noChoice, chatModelContent: ContentLevel.MAINSTREAM },
        user,
        availability,
      )?.id,
    ).toBe(gemini.id);
    expect(
      resolveVideoBridgeModel(
        { ...noChoice, chatModelContent: ContentLevel.OPEN },
        user,
        availability,
      )?.id,
    ).toBe(gemini.id);
    expect(
      resolveVideoBridgeModel(
        { ...noChoice, chatModelContent: ContentLevel.UNCENSORED },
        user,
        availability,
      )?.id,
    ).toBe(glm.id);
  });
});
