/**
 * ModelsLab / Eden AI balance adapters and the USD low-balance floor: no network.
 */

import { describe, expect, it } from "vitest";

import { FinanceSource } from "../enum";
import {
  AUTO_TOP_UP_THRESHOLDS,
  CREDIT_BALANCE_THRESHOLDS,
  detectCreditLowBalance,
  USD_BALANCE_FLOOR_SOURCES,
} from "../logic";
import kagiEnrichBalanceFixture from "./fixtures/kagi-enrich-balance.json";
import type { FinanceHttp, HttpRequest, JsonValue } from "./http";
import {
  createPrepaidSearchAdapter,
  fetchOpenUncensoredRemainingUsd,
  GBP_TO_USD,
  PROVIDER_ADAPTERS,
  prepaidBalanceUsd,
  type UsageLedgerPort,
} from "./providers";
import type { ProviderResult } from "./types";

const ledger: UsageLedgerPort = {
  billedCalls: () => Promise.resolve(0),
  usageBreakdown: () =>
    Promise.resolve({
      calls: 0,
      billedCredits: 0,
      upstreamCostUsd: 0,
      packCredits: 0,
      freeCredits: 0,
      walletCount: 0,
      topWallets: [],
    }),
};

function fakeHttp(
  status: number,
  json: JsonValue,
): { http: FinanceHttp; calls: HttpRequest[] } {
  const calls: HttpRequest[] = [];
  return {
    calls,
    http: (request) => {
      calls.push(request);
      return Promise.resolve({ status, json });
    },
  };
}

/** Run one adapter's balance read; a missing adapter fails the test. */
async function readBalance(
  source:
    | typeof FinanceSource.MODELSLAB
    | typeof FinanceSource.EDEN_AI
    | typeof FinanceSource.MOJEEK
    | typeof FinanceSource.YEP
    | typeof FinanceSource.KAGI
    | typeof FinanceSource.OPEN_UNCENSORED,
  http: FinanceHttp,
  apiKey: string,
): Promise<ProviderResult> {
  const found = PROVIDER_ADAPTERS.find((a) => a.source === source);
  expect(found).toBeDefined();
  return found
    ? await found.fetchBalance(http, apiKey, ledger)
    : { status: "failed", reason: "no adapter" };
}

describe("ModelsLab balance", () => {
  it("reads data.balance in USD with the key in the body", async () => {
    const { http, calls } = fakeHttp(200, {
      status: "success",
      data: { balance: 8.40042625, currency: "USD" },
    });
    const result = await readBalance(FinanceSource.MODELSLAB, http, "ml-key");
    expect(result).toMatchObject({
      status: "ok",
      balanceUsd: 8.40042625,
      unit: "usd",
    });
    expect(calls[0]).toMatchObject({
      method: "POST",
      url: "https://modelslab.com/api/wallet_balance",
      body: { key: "ml-key" },
    });
  });

  it("refuses a non-USD wallet instead of mislabelling it", async () => {
    const { http } = fakeHttp(200, { data: { balance: 5, currency: "EUR" } });
    const result = await readBalance(FinanceSource.MODELSLAB, http, "k");
    expect(result.status).toBe("failed");
  });
});

describe("Eden AI balance", () => {
  it("reads USD credits with the inference key as Bearer", async () => {
    const { http, calls } = fakeHttp(200, { credits: 6.080947282 });
    const result = await readBalance(FinanceSource.EDEN_AI, http, "eden-key");
    expect(result).toMatchObject({ status: "ok", balanceUsd: 6.080947282 });
    expect(calls[0]?.headers.Authorization).toBe("Bearer eden-key");
  });

  it("reports an HTTP failure", async () => {
    const { http } = fakeHttp(401, { detail: "nope" });
    const result = await readBalance(FinanceSource.EDEN_AI, http, "k");
    expect(result).toEqual({ status: "failed", reason: "HTTP 401" });
  });
});

describe("USD low-balance floor", () => {
  it("covers Eden AI and speaks dollars", () => {
    expect(USD_BALANCE_FLOOR_SOURCES.has(FinanceSource.EDEN_AI)).toBe(true);
    const alert = detectCreditLowBalance({
      provider: FinanceSource.EDEN_AI,
      providerLabel: "Eden AI",
      balance: 2,
      warningFloor: 5,
      unit: "usd",
    });
    expect(alert?.message).toContain("$2.00 remaining, below $2.50");
  });

  it("judges ModelsLab like the other auto top-up wallets", () => {
    expect(USD_BALANCE_FLOOR_SOURCES.has(FinanceSource.MODELSLAB)).toBe(false);
    expect(CREDIT_BALANCE_THRESHOLDS[FinanceSource.MODELSLAB]).toBeUndefined();
    expect(AUTO_TOP_UP_THRESHOLDS[FinanceSource.MODELSLAB]).toEqual({
      floorUsd: "modelsLabAutoTopUpFloorUsd",
      graceHours: "modelsLabAutoTopUpGraceHours",
    });
  });
});

describe("Mojeek / Yep ledger-tracked balance", () => {
  const asOf = new Date("2026-11-28T00:00:00Z");
  const spending = (upstreamCostUsd: number): UsageLedgerPort => ({
    ...ledger,
    usageBreakdown: (apiProviders) => {
      spendQueries.push([...apiProviders]);
      return Promise.resolve({
        calls: 100,
        billedCredits: 0,
        upstreamCostUsd,
        packCredits: 0,
        freeCredits: 0,
        walletCount: 0,
        topWallets: [],
      });
    },
  });
  const spendQueries: string[][] = [];

  it("converts a GBP balance to USD and subtracts ledger spend", () => {
    expect(
      prepaidBalanceUsd({ balance: 10, toUsd: GBP_TO_USD, spendUsd: 3.3 }),
    ).toBe(10);
    expect(prepaidBalanceUsd({ balance: 4, toUsd: 1, spendUsd: 0.4 })).toBe(
      3.6,
    );
  });

  it("builds an adapter that reads config and queries its own provider id", async () => {
    const adapter = createPrepaidSearchAdapter({
      source: FinanceSource.MOJEEK,
      label: "Mojeek",
      apiProvider: "mojeek",
      dashboardUrl: "https://example.test",
      toUsd: GBP_TO_USD,
      envNames: { balance: "B", asOf: "A" },
      readConfig: () => ({ balance: 5, asOf }),
      now: () => new Date("2026-11-29T00:00:00Z"),
    });
    const result = await adapter.fetchBalance(
      fakeHttp(200, {}).http,
      "k",
      spending(1.5),
    );
    expect(result).toMatchObject({ status: "ok", balanceUsd: 5.15, unit: "usd" });
    expect(spendQueries.at(-1)).toEqual(["mojeek"]);
  });

  it("skips with the env names when nothing is configured", async () => {
    const adapter = createPrepaidSearchAdapter({
      source: FinanceSource.YEP,
      label: "Yep",
      apiProvider: "yep",
      dashboardUrl: "https://example.test",
      toUsd: 1,
      envNames: { balance: "YEP_BALANCE_USD", asOf: "YEP_BALANCE_AS_OF" },
      readConfig: () => ({ balance: null, asOf: null }),
    });
    const result = await adapter.fetchBalance(
      fakeHttp(200, {}).http,
      "k",
      ledger,
    );
    expect(result.status).toBe("skipped");
    expect(result.status === "skipped" ? result.reason : "").toContain(
      "YEP_BALANCE_USD",
    );
  });

  it("registers both adapters with the $5 USD floor", async () => {
    expect(USD_BALANCE_FLOOR_SOURCES.has(FinanceSource.MOJEEK)).toBe(true);
    expect(USD_BALANCE_FLOOR_SOURCES.has(FinanceSource.YEP)).toBe(true);
    // Unconfigured env in tests: registered adapters skip, never fail.
    const { http } = fakeHttp(200, {});
    expect((await readBalance(FinanceSource.MOJEEK, http, "k")).status).toBe(
      "skipped",
    );
    expect((await readBalance(FinanceSource.YEP, http, "k")).status).toBe(
      "skipped",
    );
  });
});

describe("Kagi balance", () => {
  it("reads meta.api_balance from a zero-result Enrichment API call", async () => {
    // Saved live HTTP 200 response from GET /api/v0/enrich/web?q= (2026-11-30, key redacted).
    const { http, calls } = fakeHttp(200, kagiEnrichBalanceFixture);
    const result = await readBalance(FinanceSource.KAGI, http, "kagi-key");
    expect(result).toEqual({
      status: "ok",
      balanceUsd: 3.995,
      balanceNative: 3.995,
      unit: "usd",
      cumulativeUsageUsd: null,
    });
    expect(calls[0]).toEqual({
      method: "GET",
      url: "https://kagi.com/api/v0/enrich/web?q=",
      headers: { Authorization: "Bot kagi-key" },
    });
  });

  it("fails on an unexpected shape and on HTTP errors", async () => {
    expect(
      await readBalance(FinanceSource.KAGI, fakeHttp(200, {}).http, "k"),
    ).toMatchObject({ status: "failed" });
    expect(
      await readBalance(FinanceSource.KAGI, fakeHttp(400, {}).http, "k"),
    ).toMatchObject({ status: "failed", reason: "HTTP 400" });
    expect(
      await readBalance(FinanceSource.KAGI, fakeHttp(401, {}).http, "k"),
    ).toMatchObject({ status: "failed", reason: "HTTP 401" });
  });

  it("alerts below its USD floor", () => {
    expect(USD_BALANCE_FLOOR_SOURCES.has(FinanceSource.KAGI)).toBe(true);
    expect(USD_BALANCE_FLOOR_SOURCES.has(FinanceSource.BRAVE)).toBe(true);
  });
});

describe("OpenUncensored balance", () => {
  it("reads credits_cents and the auto top-up rule from the dashboard API", async () => {
    // Shape captured from the live endpoint 2026-11-28 (key redacted).
    const { http, calls } = fakeHttp(200, {
      credits_cents: 1653,
      hint: "d987",
      autopay: { threshold_cents: 1000, amount_cents: 1000, failed_at: null },
      routing: "default",
    });
    const result = await readBalance(FinanceSource.OPEN_UNCENSORED, http, "ou-key");
    expect(result).toMatchObject({
      status: "ok",
      balanceUsd: 16.53,
      unit: "usd",
    });
    expect(result.status === "ok" ? result.note : "").toContain("auto top-up on");
    expect(calls[0]).toMatchObject({
      method: "POST",
      url: "https://openuncensored.com/api/credits/balance",
      body: { key: "ou-key" },
    });
  });

  it("flags a failed or missing auto top-up in the note", async () => {
    const failed = await readBalance(
      FinanceSource.OPEN_UNCENSORED,
      fakeHttp(200, {
        credits_cents: 300,
        autopay: { threshold_cents: 1000, amount_cents: 1000, failed_at: "2026-11-28T10:00:00Z" },
      }).http,
      "k",
    );
    expect(failed.status === "ok" ? failed.note : "").toContain("FAILED");
    const off = await readBalance(
      FinanceSource.OPEN_UNCENSORED,
      fakeHttp(200, { credits_cents: 300, autopay: null }).http,
      "k",
    );
    expect(off.status === "ok" ? off.note : "").toContain("OFF");
  });

  it("fails on bad shape and HTTP errors; $5 USD floor", async () => {
    expect(
      await readBalance(FinanceSource.OPEN_UNCENSORED, fakeHttp(200, {}).http, "k"),
    ).toMatchObject({ status: "failed" });
    expect(
      await readBalance(FinanceSource.OPEN_UNCENSORED, fakeHttp(401, {}).http, "k"),
    ).toMatchObject({ status: "failed", reason: "HTTP 401" });
    expect(USD_BALANCE_FLOOR_SOURCES.has(FinanceSource.OPEN_UNCENSORED)).toBe(true);
  });
});

describe("OpenUncensored daily credits evidence", () => {
  it("uses the authenticated credits envelope and includes pending spend", async () => {
    const { http, calls } = fakeHttp(200, {
      object: "credits",
      data: {
        remaining_usd: 14.927735,
        balance_usd: 14.93,
        pending_usage_usd: 0.002265,
        currency: "usd",
        top_up_url: "https://example.test/credits",
      },
    });
    expect(await fetchOpenUncensoredRemainingUsd(http, "ou-key")).toEqual({
      status: "ok",
      remainingUsd: 14.927735,
    });
    expect(calls).toEqual([
      {
        method: "GET",
        url: "https://api.openuncensored.com/v1/credits",
        headers: { Authorization: "Bearer ou-key" },
        rejectRedirects: true,
      },
    ]);
  });

  it("rejects missing, invalid, inconsistent and unauthenticated readings", async () => {
    const valid = {
      remaining_usd: 4.18,
      balance_usd: 4.2,
      pending_usage_usd: 0.02,
      currency: "usd",
    };
    for (const data of [
      null,
      { balance_usd: 4.2 },
      { ...valid, remaining_usd: "" },
      { ...valid, remaining_usd: Number.POSITIVE_INFINITY },
      { ...valid, remaining_usd: 4.2 },
      { ...valid, pending_usage_usd: -0.02 },
      { ...valid, currency: "eur" },
    ]) {
      expect(
        await fetchOpenUncensoredRemainingUsd(fakeHttp(200, { object: "credits", data }).http, "k"),
      ).toMatchObject({ status: "failed" });
    }
    expect(await fetchOpenUncensoredRemainingUsd(fakeHttp(401, null).http, "k")).toEqual({
      status: "failed",
      reason: "HTTP 401",
    });
  });

  it("retains a signed balance when in-flight usage exceeds prepaid credits", async () => {
    const { http } = fakeHttp(200, {
      object: "credits",
      data: { remaining_usd: -0.02, balance_usd: -0.01, pending_usage_usd: 0.01, currency: "usd" },
    });
    expect(await fetchOpenUncensoredRemainingUsd(http, "k")).toEqual({
      status: "ok",
      remainingUsd: -0.02,
    });
  });
});
