/**
 * Absorbed provider cost against the database: only settled attempts that
 * no ledger row charged count (ledgered = false with a known cost), on the
 * UTC day they started; ledgered attempts only feed the share, unchecked
 * ones are reported as unsettled. The finance report shapes the same rows
 * per day + provider and per model.
 */

import { afterAll, describe, expect, it } from "bun:test";
import { inArray } from "drizzle-orm";
import { ApiProvider } from "next-vibe/agent/models/models";
import { db } from "next-vibe/database";

import { shapeAbsorbedCosts } from "@/finance/absorbed-costs/repository";

import { absorbedCostGroups, absorbedCostUsd } from "./absorbed";
import { type NewProviderGenerationAttempt, providerGenerationAttempts } from "./db";

// A window no other test or real traffic writes to.
const DAY_1 = new Date(Date.UTC(2001, 0, 1, 10));
const DAY_2 = new Date(Date.UTC(2001, 0, 2, 23, 30));
const FROM = new Date(Date.UTC(2001, 0, 1));
const TO = new Date(Date.UTC(2001, 0, 3));
const stamp = Date.now();
const rowIds: string[] = [];

afterAll(async () => {
  if (rowIds.length > 0) {
    await db
      .delete(providerGenerationAttempts)
      .where(inArray(providerGenerationAttempts.id, rowIds));
  }
});

async function insert(
  row: Partial<NewProviderGenerationAttempt> &
    Pick<NewProviderGenerationAttempt, "startedAt">,
): Promise<void> {
  const id = crypto.randomUUID();
  rowIds.push(id);
  await db.insert(providerGenerationAttempts).values({
    id,
    apiProvider: ApiProvider.OPENROUTER,
    generationId: `gen-${stamp}-${rowIds.length}`,
    lookupState: "settled",
    ...row,
  });
}

describe("absorbed provider cost", () => {
  it("counts unledgered settled attempts per UTC day and model", async () => {
    // Day 1, kimi: one absorbed cut-off ($0.20), one charged step ($1.00).
    await insert({
      startedAt: DAY_1,
      modelId: "kimi-k3",
      ledgered: false,
      providerCostUsd: 0.2,
    });
    await insert({
      startedAt: DAY_1,
      modelId: "kimi-k3",
      ledgered: true,
      providerCostUsd: 1,
    });
    // Day 2, video model: failed job billed $0.30, a 404 never billed ($0),
    // one still waiting for the task, one whose lookup gave up (no cost).
    await insert({
      startedAt: DAY_2,
      modelId: "grok-imagine-video-1.5-lite",
      ledgered: false,
      providerCostUsd: 0.3,
    });
    await insert({
      startedAt: DAY_2,
      modelId: "grok-imagine-video-1.5-lite",
      ledgered: false,
      providerCostUsd: 0,
      lookupState: "not-found",
    });
    await insert({
      startedAt: DAY_2,
      modelId: "grok-imagine-video-1.5-lite",
      ledgered: null,
      reportedCostUsd: 0.05,
      providerCostUsd: 0.05,
      lookupState: "pending",
    });
    await insert({
      startedAt: DAY_2,
      modelId: "grok-imagine-video-1.5-lite",
      ledgered: false,
      providerCostUsd: null,
      lookupState: "failed",
    });

    const groups = await absorbedCostGroups({ from: FROM, to: TO });
    expect(groups).toEqual([
      {
        day: "2001-01-01",
        apiProvider: ApiProvider.OPENROUTER,
        modelId: "kimi-k3",
        attempts: 1,
        absorbedUsd: 0.2,
        attemptCostUsd: 1.2,
        unsettledAttempts: 0,
      },
      {
        day: "2001-01-02",
        apiProvider: ApiProvider.OPENROUTER,
        modelId: "grok-imagine-video-1.5-lite",
        attempts: 2,
        absorbedUsd: 0.3,
        attemptCostUsd: 0.3,
        unsettledAttempts: 1,
      },
    ]);
    expect(
      await absorbedCostUsd({
        from: FROM,
        to: TO,
        apiProviders: [ApiProvider.OPENROUTER],
      }),
    ).toBeCloseTo(0.5, 9);
    expect(
      await absorbedCostUsd({
        from: FROM,
        to: TO,
        apiProviders: [ApiProvider.MODELSLAB],
      }),
    ).toBe(0);

    const report = shapeAbsorbedCosts(groups, { from: FROM, to: TO });
    expect(report).toMatchObject({
      windowFrom: "2001-01-01",
      windowTo: "2001-01-02",
      totalAbsorbedUsd: 0.5,
      totalAttempts: 3,
      sharePct: 33.3,
      unsettledAttempts: 1,
    });
    expect(report.daily.map((d) => [d.day, d.providerLabel, d.sharePct])).toEqual(
      [
        ["2001-01-02", "OpenRouter", 100],
        ["2001-01-01", "OpenRouter", 16.7],
      ],
    );
    expect(report.models.map((m) => [m.modelId, m.absorbedUsd])).toEqual([
      ["grok-imagine-video-1.5-lite", 0.3],
      ["kimi-k3", 0.2],
    ]);
  });
});
