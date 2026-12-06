import { describe, expect, it } from "bun:test";

import { ApiProvider } from "../../../models/models";
import {
  CUT_OFF_COST_LATE_RETRY_DELAYS_MS,
  CUT_OFF_COST_RETRY_DELAYS_MS,
  readOpenRouterGenerationId,
  reconcileCutOffStepCost,
} from "./cut-off-cost";

const GEN_ID = "gen-1795970123-AbCdEf123";
const noSleep = (): Promise<void> => Promise.resolve();

function fetchSequence(
  responses: Array<() => Response>,
): typeof globalThis.fetch & { calls: string[] } {
  const calls: string[] = [];
  let index = 0;
  const impl = (input: RequestInfo | URL): Promise<Response> => {
    calls.push(String(input));
    const next = responses[Math.min(index, responses.length - 1)];
    index += 1;
    return Promise.resolve(next ? next() : new Response(null, { status: 500 }));
  };
  return Object.assign(impl, { calls, preconnect: fetch.preconnect });
}

const stats = (totalCost: number): Response =>
  Response.json({
    data: {
      id: GEN_ID,
      total_cost: totalCost,
      provider_name: "xAI",
      native_tokens_prompt: 3302,
      native_tokens_completion: 512,
      cancelled: true,
    },
  });

describe("readOpenRouterGenerationId", () => {
  it("reads the gen id of a raw OpenRouter chunk", () => {
    expect(
      readOpenRouterGenerationId({
        type: "raw",
        rawValue: { id: GEN_ID, choices: [] },
      }),
    ).toBe(GEN_ID);
  });

  it("ignores chunks without a gen id", () => {
    expect(
      readOpenRouterGenerationId({
        type: "raw",
        rawValue: { id: "chatcmpl-123", choices: [] },
      }),
    ).toBeNull();
    expect(
      readOpenRouterGenerationId({ type: "raw", rawValue: "data" }),
    ).toBeNull();
  });
});

describe("reconcileCutOffStepCost", () => {
  it("prices the cut step from OpenRouter generation stats after a 404", async () => {
    const fetchImpl = fetchSequence([
      (): Response => new Response(null, { status: 404 }),
      (): Response => stats(0.0123),
    ]);
    const result = await reconcileCutOffStepCost({
      apiProvider: ApiProvider.OPENROUTER,
      generationId: GEN_ID,
      fetchImpl,
      sleep: noSleep,
      production: true,
      apiKey: "test-key",
    });
    expect(result.kind).toBe("reconciled");
    if (result.kind === "reconciled") {
      expect(result.costUsd).toBe(0.0123);
      expect(result.upstreamProvider).toBe("xAI");
      expect(result.providerCancelled).toBe(true);
      expect(result.attempts).toBe(2);
    }
    expect(fetchImpl.calls[0]).toContain(`id=${GEN_ID}`);
  });

  it("reports stats-not-ready when every attempt is a 404", async () => {
    const fetchImpl = fetchSequence([
      (): Response => new Response(null, { status: 404 }),
    ]);
    const result = await reconcileCutOffStepCost({
      apiProvider: ApiProvider.OPENROUTER,
      generationId: GEN_ID,
      fetchImpl,
      sleep: noSleep,
      production: true,
      apiKey: "test-key",
    });
    expect(result).toMatchObject({
      kind: "unavailable",
      reason: "stats-not-ready",
      attempts: CUT_OFF_COST_RETRY_DELAYS_MS.length,
      responseStatuses: CUT_OFF_COST_RETRY_DELAYS_MS.map(() => 404),
    });
  });

  it("waits the late schedule when one is given", async () => {
    const waits: number[] = [];
    const fetchImpl = fetchSequence([
      (): Response => new Response(null, { status: 404 }),
    ]);
    const result = await reconcileCutOffStepCost({
      apiProvider: ApiProvider.OPENROUTER,
      generationId: GEN_ID,
      fetchImpl,
      sleep: (ms) => {
        waits.push(ms);
        return Promise.resolve();
      },
      production: true,
      apiKey: "test-key",
      delaysMs: CUT_OFF_COST_LATE_RETRY_DELAYS_MS,
    });
    expect(waits).toEqual([...CUT_OFF_COST_LATE_RETRY_DELAYS_MS]);
    expect(result).toMatchObject({
      kind: "unavailable",
      reason: "stats-not-ready",
      attempts: CUT_OFF_COST_LATE_RETRY_DELAYS_MS.length,
    });
  });

  it("reports lookup-failed on auth errors without retrying", async () => {
    const fetchImpl = fetchSequence([
      (): Response => new Response(null, { status: 401 }),
    ]);
    const result = await reconcileCutOffStepCost({
      apiProvider: ApiProvider.OPENROUTER,
      generationId: GEN_ID,
      fetchImpl,
      sleep: noSleep,
      production: true,
      apiKey: "test-key",
    });
    expect(result).toMatchObject({
      kind: "unavailable",
      reason: "lookup-failed",
      attempts: 1,
      lastFailure: "HTTP 401",
      responseStatuses: [401],
    });
  });

  it("names why no lookup ran", async () => {
    const fetchImpl = fetchSequence([(): Response => stats(1)]);
    const base = {
      fetchImpl,
      sleep: noSleep,
      production: true,
      apiKey: "test-key",
    };
    expect(
      await reconcileCutOffStepCost({
        ...base,
        apiProvider: ApiProvider.OPENUNCENSORED,
        generationId: "req_344f3bba6d624068b314",
      }),
    ).toMatchObject({ reason: "provider-has-no-cost-lookup" });
    expect(
      await reconcileCutOffStepCost({
        ...base,
        apiProvider: ApiProvider.OPENROUTER,
        generationId: null,
      }),
    ).toMatchObject({ reason: "no-generation-id" });
    expect(
      await reconcileCutOffStepCost({
        ...base,
        apiProvider: ApiProvider.OPENROUTER,
        generationId: GEN_ID,
        production: false,
      }),
    ).toMatchObject({ reason: "lookup-disabled-outside-production" });
    expect(
      await reconcileCutOffStepCost({
        ...base,
        apiProvider: ApiProvider.OPENROUTER,
        generationId: GEN_ID,
        apiKey: undefined,
      }),
    ).toMatchObject({ reason: "no-api-key" });
    expect(fetchImpl.calls).toHaveLength(0);
  });
});
