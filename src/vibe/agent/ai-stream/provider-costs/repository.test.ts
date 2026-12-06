/**
 * Provider cost settle: what a recorded attempt row starts as, and what each
 * deferred generation-stats lookup result does to it (pure, no live calls).
 */

import { describe, expect, it } from "bun:test";

import type { CutOffCostResult } from "../repository/errors/cut-off-cost";
import {
  PROVIDER_ATTEMPT_JITTER_MS,
  PROVIDER_ATTEMPT_RETRY_DELAYS_MS,
  PROVIDER_ATTEMPT_SETTLE_DELAY_MS,
} from "./constants";
import { attemptRow } from "./recorder";
import { applyLookupResult } from "./repository";

const GEN_ID = "gen-1796519575-HmtoLZFosD34OBe3XnXJ";
const now = new Date("2026-12-06T12:00:00Z");
const noJitter = (): number => 0;

const record = {
  id: "9b0f1c39-58f4-4c1f-9d55-2a8f8d5ac0f1",
  generationId: GEN_ID,
  modelId: "claude-sonnet-5",
  providerModel: "anthropic/claude-sonnet-5",
  upstreamProvider: null,
  threadId: null,
  messageId: null,
  attempt: 1,
  httpStatus: 200,
  endedBy: "cancelled" as const,
  finishReason: null,
  reportedCostUsd: null,
  startedAt: new Date("2026-12-06T11:59:50Z"),
  endedAt: now,
};

const unavailable = (
  reason: Extract<CutOffCostResult, { kind: "unavailable" }>["reason"],
  lastFailure: string | null = null,
): CutOffCostResult => ({
  kind: "unavailable",
  reason,
  generationId: GEN_ID,
  attempts: 1,
  elapsedMs: 5,
  lastFailure,
  responseStatuses: [reason === "stats-not-ready" ? 404 : 500],
});

describe("attemptRow", () => {
  it("schedules a cut-off attempt for a lookup after the settle delay", () => {
    const row = attemptRow(record, noJitter);
    expect(row).toMatchObject({
      apiProvider: "openrouter",
      generationId: GEN_ID,
      lookupState: "pending",
      providerCostUsd: null,
      costSource: null,
      settledAt: null,
    });
    expect(row.nextLookupAt?.getTime()).toBe(
      now.getTime() + PROVIDER_ATTEMPT_SETTLE_DELAY_MS,
    );
  });

  it("takes the streamed cost as the provider cost", () => {
    const row = attemptRow(
      { ...record, endedBy: "body", reportedCostUsd: 0.0123 },
      () => 0.5,
    );
    expect(row).toMatchObject({
      providerCostUsd: 0.0123,
      costSource: "stream-usage",
      lookupState: "pending",
    });
    expect(row.nextLookupAt?.getTime()).toBe(
      now.getTime() +
        PROVIDER_ATTEMPT_SETTLE_DELAY_MS +
        PROVIDER_ATTEMPT_JITTER_MS / 2,
    );
  });

  it("settles an attempt without a generation id at once", () => {
    expect(attemptRow({ ...record, generationId: null })).toMatchObject({
      lookupState: "no-id",
      settledAt: now,
    });
    // Still in flight (start write): not settled yet.
    expect(
      attemptRow({ ...record, generationId: null, endedAt: null }).settledAt,
    ).toBeNull();
  });
});

describe("applyLookupResult", () => {
  const row = { lookupAttempts: 0, upstreamProvider: null };

  it("fills the provider cost from the generation stats", () => {
    const update = applyLookupResult(
      row,
      {
        kind: "reconciled",
        costUsd: 0.195,
        generationId: GEN_ID,
        upstreamProvider: "Google",
        nativePromptTokens: 51_000,
        nativeCompletionTokens: 220,
        providerCancelled: true,
        attempts: 1,
        elapsedMs: 80,
      },
      now,
      noJitter,
    );
    expect(update).toEqual({
      providerCostUsd: 0.195,
      costSource: "generation-lookup",
      upstreamProvider: "Google",
      lookupState: "settled",
      lookupAttempts: 1,
      lastLookupFailure: null,
      settledAt: now,
    });
  });

  it("backs off on 404 and gives up as never billed", () => {
    let attempts = 0;
    for (const delay of PROVIDER_ATTEMPT_RETRY_DELAYS_MS) {
      const update = applyLookupResult(
        { lookupAttempts: attempts, upstreamProvider: null },
        unavailable("stats-not-ready"),
        now,
        noJitter,
      );
      expect(update.lookupState).toBeUndefined();
      expect(update.nextLookupAt?.getTime()).toBe(now.getTime() + delay);
      attempts += 1;
      expect(update.lookupAttempts).toBe(attempts);
    }
    expect(
      applyLookupResult(
        { lookupAttempts: attempts, upstreamProvider: null },
        unavailable("stats-not-ready"),
        now,
        noJitter,
      ),
    ).toMatchObject({
      lookupState: "not-found",
      providerCostUsd: 0,
      lastLookupFailure: "HTTP 404",
    });
  });

  it("marks repeated lookup failures as failed, not as free", () => {
    const update = applyLookupResult(
      {
        lookupAttempts: PROVIDER_ATTEMPT_RETRY_DELAYS_MS.length,
        upstreamProvider: null,
      },
      unavailable("lookup-failed", "HTTP 500"),
      now,
      noJitter,
    );
    expect(update).toMatchObject({
      lookupState: "failed",
      lastLookupFailure: "HTTP 500",
    });
    expect(update.providerCostUsd).toBeUndefined();
  });

  it("stays offline outside production", () => {
    expect(
      applyLookupResult(
        row,
        unavailable("lookup-disabled-outside-production"),
        now,
        noJitter,
      ),
    ).toEqual({ lookupState: "lookup-disabled", settledAt: now });
  });
});
