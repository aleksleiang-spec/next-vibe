import { describe, expect, it } from "bun:test";

import { PAID_NET_CASH_PER_CREDIT_USD } from "@/vibe/agent/models/provider-margin";

import {
  evaluateMargins,
  formatFinding,
  formatReconcile,
  netMargin,
  reconcileProvider,
} from "./logic";

const provider = {
  label: "ModelsLab",
  walletHours: 24,
  walletCashFactor: 1,
  ledgerCostUsd: 3,
  absorbedCostUsd: 0,
} as const;

describe("margin guard evaluation", () => {
  it("lands a provider charged at 1:1 tariff x 1.6035 on 30% net", () => {
    const credits = (3 * 1.603523265) / 0.01;
    expect(netMargin(3, credits)).toBeCloseTo(0.3, 4);
  });

  it("flags a provider whose window wallet debits outrun our charges", () => {
    const credits = (3 * 1.603523265) / 0.01;
    const result = evaluateMargins({
      providers: [{ ...provider, walletUsd: 3.5, credits }],
      models: [],
    });
    expect(result.below.map((f) => f.key)).toEqual(["ModelsLab"]);
  });

  it("judges window totals only: one costly hour inside a matching day passes", () => {
    // 12-03: one wallet hour read $2.40 against a $0.38 job, but the day's
    // ledger and wallet totals agree.
    const credits = (3 * 1.603523265 * 1.01) / 0.01;
    const result = evaluateMargins({
      providers: [{ ...provider, walletUsd: 3, credits }],
      models: [],
    });
    expect(result.below).toEqual([]);
    expect(result.checked).toHaveLength(1);
  });

  it("skips thin windows instead of guessing", () => {
    const result = evaluateMargins({
      providers: [
        { ...provider, walletUsd: 0.5, ledgerCostUsd: 0.4, credits: 10 },
        { ...provider, walletUsd: 9, walletHours: 12, credits: 10 },
      ],
      models: [
        {
          modelId: "hailuo-2-3-fast-i2v",
          apiProvider: "modelslab",
          jobs: 1,
          ledgerCostUsd: 0.38,
          absorbedCostUsd: 0,
          absorbedAttempts: 0,
          credits: 61,
          costCashFactor: 1,
        },
      ],
    });
    expect(result.checked).toEqual([]);
  });

  it("flags a media model priced below its recorded job cost", () => {
    const result = evaluateMargins({
      providers: [],
      models: [
        {
          modelId: "grok-imagine-video-1.5-lite",
          apiProvider: "openrouter",
          jobs: 10,
          ledgerCostUsd: 1.5,
          absorbedCostUsd: 0,
          absorbedAttempts: 0,
          credits: 150,
          costCashFactor: 1.134,
        },
      ],
    });
    expect(result.below).toHaveLength(1);
    expect(result.below[0]?.revenueUsd).toBeCloseTo(
      150 * PAID_NET_CASH_PER_CREDIT_USD,
      6,
    );
  });

  it("counts a model's absorbed attempts as its cost", () => {
    // Charged at 1:1 x 1.6035 (30% net on the ledger cost alone), plus
    // $0.50 of attempts the provider billed and nobody was charged for.
    const credits = (3 * 1.603523265) / 0.01;
    const result = evaluateMargins({
      providers: [],
      models: [
        {
          modelId: "kimi-k3",
          apiProvider: "openrouter",
          jobs: 40,
          ledgerCostUsd: 3,
          absorbedCostUsd: 0.5,
          absorbedAttempts: 12,
          credits,
          costCashFactor: 1,
        },
      ],
    });
    expect(result.below).toHaveLength(1);
    expect(result.below[0]?.cashUsd).toBeCloseTo(3.5, 6);
    expect(result.below[0]?.absorbedCashUsd).toBeCloseTo(0.5, 6);
    expect(result.below.map(formatFinding).join("\n")).toContain(
      "incl. absorbed $0.50",
    );
  });

  it("judges a thin model once its absorbed cost alone is material", () => {
    const result = evaluateMargins({
      providers: [],
      models: [
        {
          modelId: "grok-imagine-video-1.5-lite",
          apiProvider: "openrouter",
          jobs: 0,
          ledgerCostUsd: 0,
          absorbedCostUsd: 2.4,
          absorbedAttempts: 9,
          credits: 0,
          costCashFactor: 1,
        },
      ],
    });
    expect(result.below.map((f) => f.key)).toEqual([
      "grok-imagine-video-1.5-lite (openrouter)",
    ]);
  });

  it("reconciles wallet debits into ledger, absorbed and unexplained", () => {
    const reconcile = reconcileProvider({
      ...provider,
      label: "OpenRouter",
      walletUsd: 41.2,
      ledgerCostUsd: 38.9,
      absorbedCostUsd: 1.95,
      credits: 9000,
    });
    expect(reconcile.unexplainedUsd).toBeCloseTo(0.35, 6);
    expect(formatReconcile(reconcile)).toBe(
      "Reconcile OpenRouter: wallet $41.20 = ledger $38.90 + absorbed $1.95 + unexplained $0.35 (0.8% of wallet)",
    );
  });
});
