import { describe, expect, it } from "bun:test";

import { PAID_NET_CASH_PER_CREDIT_USD } from "@/vibe/agent/models/provider-margin";

import { evaluateMargins, netMargin } from "./logic";

const provider = {
  label: "ModelsLab",
  walletHours: 24,
  walletCashFactor: 1,
  ledgerCostUsd: 3,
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
});
