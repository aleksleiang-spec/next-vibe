import { describe, expect, it, mock, spyOn } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import { ApiProvider } from "../../../models/models";
import { scopedTranslation } from "../../stream/i18n";
import { AbortReason, StreamAbortError } from "../core/constants";
import { abortInterruptionMessage } from "./abort-message";
import type { reconcileCutOffStepCost } from "./cut-off-cost";
import { CUT_OFF_COST_LATE_RETRY_DELAYS_MS } from "./cut-off-cost";
import { lateCutOffCostLookup, resolveCutOffUpstreamCost } from "./errors";

const { t } = scopedTranslation.scopedT("en-US");

describe("abortInterruptionMessage", () => {
  it("timeouts and a user stop keep the stopped text", () => {
    expect(
      abortInterruptionMessage(
        new StreamAbortError(AbortReason.STREAM_TIMEOUT),
        t,
      ),
    ).toBe(t("info.streamInterrupted"));
    expect(
      abortInterruptionMessage(
        new StreamAbortError(AbortReason.USER_CANCELLED),
        t,
      ),
    ).toBe(t("info.streamInterrupted"));
    expect(abortInterruptionMessage(null, t)).toBe(t("info.streamInterrupted"));
  });

  it("a repetition-loop stop says the model repeated itself", () => {
    expect(
      abortInterruptionMessage(
        new StreamAbortError(AbortReason.REPETITION_LOOP),
        t,
      ),
    ).toBe(t("info.repetitionLoop"));
  });

  it("billing, budget and watchdog stops keep their own text", () => {
    expect(
      abortInterruptionMessage(
        new StreamAbortError(AbortReason.BILLING_FAILED),
        t,
      ),
    ).toBe(t("info.billingFailed"));
    expect(
      abortInterruptionMessage(
        new StreamAbortError(AbortReason.BUDGET_EXCEEDED),
        t,
      ),
    ).toBe(t("info.budgetExceeded"));
    expect(
      abortInterruptionMessage(
        new StreamAbortError(AbortReason.TASK_WATCHDOG),
        t,
      ),
    ).toBe(t("info.taskWatchdog"));
  });

  it("provider first-token and stall timeouts return clear actionable text", () => {
    expect(
      abortInterruptionMessage(
        new StreamAbortError(AbortReason.PROVIDER_FIRST_TOKEN_TIMEOUT),
        t,
        { modelName: "GLM 5.3 Uncensored" },
      ),
    ).toBe(
      t("errors.providerFirstTokenTimeout", { model: "GLM 5.3 Uncensored" }),
    );
    expect(
      abortInterruptionMessage(
        new StreamAbortError(AbortReason.PROVIDER_STALL_TIMEOUT),
        t,
        { modelName: "GLM 5.3 Uncensored", hasPartialContent: true },
      ),
    ).toBe(
      t("errors.providerStallTimeoutPartial", { model: "GLM 5.3 Uncensored" }),
    );
    expect(
      abortInterruptionMessage(
        new StreamAbortError(AbortReason.PROVIDER_STALL_TIMEOUT),
        t,
        { modelName: "GLM 5.3 Uncensored", hasPartialContent: false },
      ),
    ).toBe(t("errors.providerStallTimeout", { model: "GLM 5.3 Uncensored" }));
    expect(
      abortInterruptionMessage(
        new StreamAbortError(AbortReason.PROVIDER_FIRST_TOKEN_TIMEOUT),
        t,
      ),
    ).toBe(t("errors.timeout"));
  });
});

describe("resolveCutOffUpstreamCost", () => {
  it("records reconciled upstream invoice cost when provider returned stats", () => {
    expect(
      resolveCutOffUpstreamCost({
        modelConfig: {
          apiProvider: ApiProvider.OPENROUTER,
          creditCost: () => 0,
        },
        costResult: {
          kind: "reconciled",
          generationId: "gen-1",
          costUsd: 0.042,
          upstreamProvider: "DeepInfra",
          nativePromptTokens: 1000,
          nativeCompletionTokens: 500,
          providerCancelled: true,
          attempts: 1,
          elapsedMs: 120,
        },
        stepEstimate: { estimatedUsd: 0.05 },
        billsCutOffStep: true,
      }),
    ).toEqual({
      upstreamCostUsd: 0.042,
      fallbackCostUsd: 0,
      upstreamProvider: "DeepInfra",
      billingBasis: "upstream_cost",
    });
  });

  it("records fallbackCostUsd when billing an estimated or flat cut-off step", () => {
    expect(
      resolveCutOffUpstreamCost({
        modelConfig: {
          apiProvider: ApiProvider.UNCENSORED_AI,
          creditCost: 5,
        },
        costResult: null,
        stepEstimate: { estimatedUsd: 0.05 },
        billsCutOffStep: true,
      }),
    ).toEqual({
      upstreamCostUsd: 0,
      fallbackCostUsd: 0.05,
      upstreamProvider: null,
      billingBasis: "token_price",
    });

    expect(
      resolveCutOffUpstreamCost({
        modelConfig: {
          apiProvider: ApiProvider.UNBOTTLED,
          creditCost: () => 0,
        },
        costResult: null,
        stepEstimate: { estimatedUsd: 0.02 },
        billsCutOffStep: true,
      }),
    ).toBeUndefined();
  });
});

describe("lateCutOffCostLookup", () => {
  const evidence = { model: "fixture", abortReason: "repetition_loop" };

  function lookupReturning(
    result: Awaited<ReturnType<typeof reconcileCutOffStepCost>>,
  ): ReturnType<typeof mock<typeof reconcileCutOffStepCost>> {
    return mock<typeof reconcileCutOffStepCost>(async () => result);
  }

  it("records the provider's real cost next to the billed estimate", async () => {
    const logger = createEndpointLogger(false, defaultLocale);
    const info = spyOn(logger, "info");
    const warn = spyOn(logger, "warn");
    const lookup = lookupReturning({
      kind: "reconciled",
      generationId: "gen-1-late",
      costUsd: 0.0123,
      upstreamProvider: "DeepInfra",
      nativePromptTokens: 900,
      nativeCompletionTokens: 120,
      providerCancelled: true,
      attempts: 2,
      elapsedMs: 15_000,
    });
    const result = await lateCutOffCostLookup({
      apiProvider: ApiProvider.OPENROUTER,
      generationId: "gen-1-late",
      billedCredits: 2.1,
      billedEstimateUsd: 0.014,
      evidence,
      logger,
      lookup,
    });
    expect(result.kind).toBe("reconciled");
    expect(lookup.mock.calls[0]?.[0].delaysMs).toBe(
      CUT_OFF_COST_LATE_RETRY_DELAYS_MS,
    );
    expect(warn).not.toHaveBeenCalled();
    const [message, data] = info.mock.calls.at(-1) ?? [];
    expect(message).toBe(
      "[AI Stream] Cut-off step cost read after the stop - estimate was billed",
    );
    expect(data).toMatchObject({
      costUsd: 0.0123,
      billedCredits: 2.1,
      billedEstimateUsd: 0.014,
      generationId: "gen-1-late",
    });
  });

  it("keeps the stats-not-ready warning only when the stats never appear", async () => {
    const logger = createEndpointLogger(false, defaultLocale);
    const warn = spyOn(logger, "warn");
    await lateCutOffCostLookup({
      apiProvider: ApiProvider.OPENROUTER,
      generationId: "gen-1-never",
      billedCredits: 2.1,
      billedEstimateUsd: 0.014,
      evidence,
      logger,
      lookup: lookupReturning({
        kind: "unavailable",
        reason: "stats-not-ready",
        generationId: "gen-1-never",
        attempts: 4,
        elapsedMs: 70_000,
        lastFailure: "HTTP 404",
        responseStatuses: [404, 404, 404, 404],
      }),
    });
    expect(warn.mock.calls.map(([message]) => message)).toEqual([
      "[AI Stream] Upstream cost missing for cut-off step - generation stats not ready within the lookup window, billing estimate",
    ]);
  });
});
