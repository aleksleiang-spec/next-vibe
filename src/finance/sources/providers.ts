/**
 * Finance provider adapters (upstream spend / balance, READ-ONLY).
 *
 * Endpoints (found by probing our own accounts):
 *  - OpenRouter  GET  /api/v1/credits                 documented  total_credits, total_usage (balance)
 *                GET  /api/v1/key                     documented  data.usage (this key's spend)
 *  - NanoGPT     POST /api/check-balance              documented  usd_balance
 *  - Venice      GET  /api/v1/api_keys/rate_limits    documented  data.balances.USD
 *  - Gab         GET  /v1/credits and /v1/usage       documented balance and charges in credits
 *                The Gab Plus plan fee is booked separately in the USD rollup.
 *  - ModelsLab   POST /api/wallet_balance             documented  data.balance (USD), key in the body
 *  - Eden AI     GET  /v2/cost_management/credits/    credits (USD); the v3 billing
 *                endpoint refuses inference keys, this one accepts EDEN_AI_API_KEY
 *  - uncensored.ai and FreedomGPT use signed-in dashboard reads (dashboard.ts).
 * Every balance read is free: none of these endpoints bills a call.
 * The usage ledger supplies a USD estimate whenever dashboard usage cannot be
 * measured in dollars.
 */

/* eslint-disable i18next/no-literal-string */

import "server-only";

import { z } from "zod";

import {
  chatModelDefinitions,
  ChatModelId,
} from "@/vibe/agent/ai-stream/models-definitions";
import { ApiProvider } from "@/vibe/agent/models/models";

import { FINANCE_CONFIG } from "../config";
import { FinanceSource, type FinanceSourceValue } from "../enum";
import { financeEnv } from "../env";
import type { LedgerUsageBreakdown, SpendBasis } from "../logic";
import {
  type BraveCredentials,
  type BraveDeps,
  braveReadingToResult,
  liveBraveDeps,
  readBraveDashboard,
} from "./brave-dashboard";
import {
  freedomDashboard,
  type ProviderDashboard,
  uncensoredDashboard,
} from "./dashboard";
import type { FinanceHttp } from "./http";
import type { ProviderResult } from "./types";

/** Our own usage log, used to estimate and reconcile provider spend. */
export interface UsageLedgerPort {
  /** Distinct billed calls on these model IDs, optionally in [from, to). */
  billedCalls(
    modelIds: readonly ChatModelId[],
    window?: { from: Date; to: Date },
  ): Promise<number>;
  /** Who / what was billed by these APIs in [from, to). */
  usageBreakdown(
    apiProviders: readonly string[],
    from: Date,
    to: Date,
  ): Promise<LedgerUsageBreakdown>;
}

export interface ProviderAdapter {
  source: typeof FinanceSourceValue;
  label: string;
  /** null = no balance endpoint exists */
  endpoint: string | null;
  /** Why there is no endpoint (recorded as the skip reason). */
  noEndpointReason: string | null;
  /** provider-api = the provider's own figures; usage-ledger = estimated from ours. */
  spendBasis: SpendBasis;
  /** This prepaid wallet has no usage counter or top-up history in its balance API. */
  reconcileWalletTopUps?: true;
  /** Wallet debits are posted in daily batches. */
  dailyWalletDebits?: true;
  dashboard?: ProviderDashboard;
  estimateSpend?(
    ledger: UsageLedgerPort,
    from: Date,
    to: Date,
  ): Promise<number | null>;
  /** Ledger provider IDs billed by the monitored account. */
  apiProviders: readonly string[];
  fetchBalance(
    http: FinanceHttp,
    apiKey: string,
    ledger: UsageLedgerPort,
  ): Promise<ProviderResult>;
  /** Provider-reported charges in the balance's own unit, in [from, to). */
  fetchSpendNative?(
    http: FinanceHttp,
    apiKey: string,
    from: Date,
    to: Date,
  ): Promise<{ spend: number; reason: null } | { spend: null; reason: string }>;
}

const bearer = (apiKey: string): Record<string, string> => ({
  Authorization: `Bearer ${apiKey}`,
});

const numeric = z.union([z.number(), z.string()]).transform((v) => Number(v));

function httpFailure(
  status: number,
): Extract<ProviderResult, { status: "failed" }> {
  return { status: "failed", reason: `HTTP ${status}` };
}

function unexpectedShape(
  label: string,
): Extract<ProviderResult, { status: "failed" }> {
  return { status: "failed", reason: `${label}: unexpected response shape` };
}

const openRouterSchema = z.object({
  data: z.object({ total_credits: numeric, total_usage: numeric }),
});

const openRouterKeySchema = z.object({
  data: z.object({ usage: numeric }),
});

const openRouter: ProviderAdapter = {
  source: FinanceSource.OPENROUTER,
  label: "OpenRouter",
  endpoint: "https://openrouter.ai/api/v1/credits",
  noEndpointReason: null,
  spendBasis: "provider-api",
  apiProviders: [ApiProvider.OPENROUTER],
  async fetchBalance(http, apiKey) {
    const res = await http({
      url: "https://openrouter.ai/api/v1/credits",
      method: "GET",
      headers: bearer(apiKey),
    });
    if (res.status !== 200) {
      return httpFailure(res.status);
    }
    const parsed = openRouterSchema.safeParse(res.json);
    if (!parsed.success) {
      return unexpectedShape("OpenRouter");
    }
    const { total_credits, total_usage } = parsed.data.data;
    const balance = total_credits - total_usage;
    // Spend comes from THIS key's usage counter (/api/v1/key), not the
    // account-wide total_usage: dev / local keys share the account and were
    // booked as prod cost (~11% of the week of 2026-11-09). The balance stays
    // account-wide (it is one shared wallet). No per-key reading = null usage,
    // so the spend delta falls back to the balance drop instead of mixing the
    // two counters.
    const keyRes = await http({
      url: "https://openrouter.ai/api/v1/key",
      method: "GET",
      headers: bearer(apiKey),
    });
    const keyParsed =
      keyRes.status === 200 ? openRouterKeySchema.safeParse(keyRes.json) : null;
    const keyUsage =
      keyParsed?.success && Number.isFinite(keyParsed.data.data.usage)
        ? keyParsed.data.data.usage
        : null;
    return {
      status: "ok",
      balanceUsd: balance,
      balanceNative: balance,
      unit: "usd",
      cumulativeUsageUsd: keyUsage,
      ...(keyUsage === null
        ? {
            note: `per-key usage unavailable (HTTP ${keyRes.status}); spend from account balance drop (account usage $${total_usage.toFixed(2)})`,
          }
        : {}),
    };
  },
};

const nanoSchema = z.object({ usd_balance: numeric });

const nanoGpt: ProviderAdapter = {
  source: FinanceSource.NANO_GPT,
  label: "NanoGPT",
  endpoint: "https://nano-gpt.com/api/check-balance",
  noEndpointReason: null,
  spendBasis: "provider-api",
  reconcileWalletTopUps: true,
  apiProviders: [ApiProvider.NANO_GPT],
  async fetchBalance(http, apiKey) {
    const res = await http({
      url: "https://nano-gpt.com/api/check-balance",
      method: "POST",
      headers: { "x-api-key": apiKey },
      body: {},
    });
    if (res.status !== 200) {
      return httpFailure(res.status);
    }
    const parsed = nanoSchema.safeParse(res.json);
    if (!parsed.success || Number.isNaN(parsed.data.usd_balance)) {
      return unexpectedShape("NanoGPT");
    }
    return {
      status: "ok",
      balanceUsd: parsed.data.usd_balance,
      balanceNative: parsed.data.usd_balance,
      unit: "usd",
      cumulativeUsageUsd: null,
    };
  },
};

const veniceSchema = z.object({
  data: z.object({ balances: z.object({ USD: numeric }) }),
});

const venice: ProviderAdapter = {
  source: FinanceSource.VENICE,
  label: "Venice",
  endpoint: "https://api.venice.ai/api/v1/api_keys/rate_limits",
  noEndpointReason: null,
  spendBasis: "provider-api",
  reconcileWalletTopUps: true,
  apiProviders: [ApiProvider.VENICE_AI],
  async fetchBalance(http, apiKey) {
    const res = await http({
      url: "https://api.venice.ai/api/v1/api_keys/rate_limits",
      method: "GET",
      headers: bearer(apiKey),
    });
    if (res.status !== 200) {
      return httpFailure(res.status);
    }
    const parsed = veniceSchema.safeParse(res.json);
    if (!parsed.success || Number.isNaN(parsed.data.data.balances.USD)) {
      return unexpectedShape("Venice");
    }
    const usd = parsed.data.data.balances.USD;
    return {
      status: "ok",
      balanceUsd: usd,
      balanceNative: usd,
      unit: "usd",
      cumulativeUsageUsd: null,
    };
  },
};

const gabCredits = numeric.pipe(z.number().nonnegative());

const gabSchema = z.object({
  total_available: gabCredits,
  monthly_allotment: z
    .object({ used: gabCredits, total: gabCredits })
    .optional(),
  purchased: z.object({ available: gabCredits }).optional(),
  monthly_used: gabCredits.optional(),
  monthly_credits: gabCredits.optional(),
  purchased_credits: gabCredits.optional(),
});

const gabUsageSchema = z.object({
  data: z.array(
    z.object({
      created: z.number().int(),
      credits_used: gabCredits,
    }),
  ),
  has_more: z.boolean(),
  last_id: z.string().min(1).nullish(),
});

const gab: ProviderAdapter = {
  source: FinanceSource.GAB,
  label: "Gab AI",
  endpoint: "https://gab.ai/v1/credits",
  noEndpointReason: null,
  spendBasis: "provider-api",
  apiProviders: [ApiProvider.GAB_AI],
  async fetchBalance(http, apiKey) {
    const res = await http({
      url: "https://gab.ai/v1/credits",
      method: "GET",
      headers: bearer(apiKey),
    });
    if (res.status !== 200) {
      return httpFailure(res.status);
    }
    const parsed = gabSchema.safeParse(res.json);
    if (!parsed.success) {
      return unexpectedShape("Gab");
    }
    const used =
      parsed.data.monthly_allotment?.used ?? parsed.data.monthly_used;
    const total =
      parsed.data.monthly_allotment?.total ?? parsed.data.monthly_credits;
    const purchased =
      parsed.data.purchased?.available ?? parsed.data.purchased_credits ?? 0;
    const allotment =
      used !== undefined && total !== undefined ? { used, total } : null;
    return {
      status: "ok",
      balanceUsd: null,
      balanceNative: parsed.data.total_available,
      unit: "gab-credits",
      cumulativeUsageUsd: null,
      note: `flat-rate plan: $${FINANCE_CONFIG.fixedMonthlyCostUsd.gab.toFixed(2)}/month counted as fixed daily cost${
        allotment
          ? `; ${allotment.used.toFixed(1)} of ${allotment.total.toFixed(0)} monthly credits used`
          : ""
      }${purchased > 0 ? `; ${purchased} purchased credits available` : ""}`,
    };
  },
  async fetchSpendNative(http, apiKey, from, to) {
    const fromSeconds = from.getTime() / 1_000;
    const toSeconds = to.getTime() / 1_000;
    const url = new URL("https://gab.ai/v1/usage");
    url.searchParams.set("start_date", from.toISOString());
    // Gab's upper bound is inclusive and its usage timestamps are Unix seconds.
    url.searchParams.set(
      "end_date",
      new Date(to.getTime() - 1_000).toISOString(),
    );
    url.searchParams.set("limit", "1000");
    const cursors = new Set<string>();
    let spend = 0;
    for (let page = 0; page < FINANCE_CONFIG.maxPages; page += 1) {
      const result = await http({
        url: url.toString(),
        method: "GET",
        headers: bearer(apiKey),
      }).catch(() => null);
      if (result?.status !== 200) {
        return {
          spend: null,
          reason: result
            ? `Gab usage unavailable (HTTP ${result.status})`
            : "Gab usage request failed",
        };
      }
      const parsed = gabUsageSchema.safeParse(result.json);
      if (!parsed.success) {
        return {
          spend: null,
          reason: "Gab usage response has an unexpected shape",
        };
      }
      for (const record of parsed.data.data) {
        if (record.created >= fromSeconds && record.created < toSeconds) {
          spend += record.credits_used;
        }
      }
      if (!parsed.data.has_more) {
        return { spend, reason: null };
      }
      const cursor = parsed.data.last_id;
      if (!cursor || cursors.has(cursor)) {
        return {
          spend: null,
          reason: "Gab usage pagination stopped advancing",
        };
      }
      cursors.add(cursor);
      url.searchParams.set("before", cursor);
    }
    return { spend: null, reason: "Gab usage exceeded the page limit" };
  },
};

const modelsLabSchema = z.object({
  status: z.string().optional(),
  data: z.object({ balance: numeric, currency: z.string().optional() }),
});

const modelsLab: ProviderAdapter = {
  source: FinanceSource.MODELSLAB,
  label: "ModelsLab",
  endpoint: "https://modelslab.com/api/wallet_balance",
  noEndpointReason: null,
  spendBasis: "provider-api",
  dailyWalletDebits: true,
  apiProviders: [ApiProvider.MODELSLAB],
  async fetchBalance(http, apiKey) {
    const res = await http({
      url: "https://modelslab.com/api/wallet_balance",
      method: "POST",
      headers: {},
      body: { key: apiKey },
    });
    if (res.status !== 200) {
      return httpFailure(res.status);
    }
    const parsed = modelsLabSchema.safeParse(res.json);
    if (
      !parsed.success ||
      Number.isNaN(parsed.data.data.balance) ||
      (parsed.data.data.currency !== undefined &&
        parsed.data.data.currency.toLowerCase() !== "usd")
    ) {
      return unexpectedShape("ModelsLab");
    }
    const usd = parsed.data.data.balance;
    return {
      status: "ok",
      balanceUsd: usd,
      balanceNative: usd,
      unit: "usd",
      cumulativeUsageUsd: null,
    };
  },
};

const edenAiSchema = z.object({ credits: numeric });

const edenAi: ProviderAdapter = {
  source: FinanceSource.EDEN_AI,
  label: "Eden AI",
  endpoint: "https://api.edenai.run/v2/cost_management/credits/",
  noEndpointReason: null,
  spendBasis: "provider-api",
  reconcileWalletTopUps: true,
  apiProviders: [ApiProvider.EDEN_AI_TTS, ApiProvider.EDEN_AI_STT],
  async fetchBalance(http, apiKey) {
    const res = await http({
      url: "https://api.edenai.run/v2/cost_management/credits/",
      method: "GET",
      headers: bearer(apiKey),
    });
    if (res.status !== 200) {
      return httpFailure(res.status);
    }
    const parsed = edenAiSchema.safeParse(res.json);
    if (!parsed.success || Number.isNaN(parsed.data.credits)) {
      return unexpectedShape("Eden AI");
    }
    // Eden AI credits are US dollars.
    const usd = parsed.data.credits;
    return {
      status: "ok",
      balanceUsd: usd,
      balanceNative: usd,
      unit: "usd",
      cumulativeUsageUsd: null,
    };
  },
};

/** Model ids served by a provider and its raw per-call price (USD). */
export interface UsagePricing {
  modelIds: ChatModelId[];
  /** null when the provider's models are not priced per call, or disagree */
  unitPriceUsd: number | null;
}

/**
 * Per-call price of a provider from the model definitions: the creditCost of
 * each model's entry for that apiProvider (raw upstream cost, before markup).
 * One call count can only be priced when every model on the provider agrees.
 */
export function usagePricing(apiProvider: ApiProvider): UsagePricing {
  const modelIds: ChatModelId[] = [];
  const prices = new Set<number>();
  for (const modelId of Object.values(ChatModelId)) {
    for (const p of chatModelDefinitions[modelId].providers) {
      if (p.apiProvider !== apiProvider) {
        continue;
      }
      modelIds.push(modelId);
      prices.add(typeof p.creditCost === "number" ? p.creditCost : Number.NaN);
    }
  }
  const [only] = [...prices];
  return {
    modelIds,
    unitPriceUsd:
      prices.size === 1 && only !== undefined && Number.isFinite(only)
        ? only * FINANCE_CONFIG.creditValueUsd
        : null,
  };
}

function usageLedgerAdapter(input: {
  source: typeof FinanceSourceValue;
  label: string;
  apiProvider: ApiProvider;
  dashboard: ProviderDashboard;
}): ProviderAdapter {
  return {
    source: input.source,
    label: input.label,
    endpoint: input.dashboard.balanceUrl,
    noEndpointReason: null,
    spendBasis: "usage-ledger",
    apiProviders: [input.apiProvider],
    dashboard: input.dashboard,
    async estimateSpend(ledger, from, to) {
      const { modelIds, unitPriceUsd } = usagePricing(input.apiProvider);
      if (modelIds.length === 0 || unitPriceUsd === null) {
        return null;
      }
      const calls = await ledger.billedCalls(modelIds, { from, to });
      return calls * unitPriceUsd;
    },
    // oxlint-disable-next-line no-unused-vars
    async fetchBalance(_http, _apiKey, ledger) {
      const pricing = usagePricing(input.apiProvider);
      if (pricing.modelIds.length === 0 || pricing.unitPriceUsd === null) {
        return {
          status: "skipped",
          reason:
            "no single per-call price in the model definitions to estimate from",
        };
      }
      const calls = await ledger.billedCalls(pricing.modelIds);
      return {
        status: "ok",
        balanceUsd: null,
        balanceNative: null,
        unit: "usd",
        cumulativeUsageUsd: calls * pricing.unitPriceUsd,
        note: `USD spend ${FINANCE_CONFIG.usageLedgerNote} at $${pricing.unitPriceUsd.toFixed(2)}/call`,
      };
    },
  };
}

const uncensoredAi = usageLedgerAdapter({
  source: FinanceSource.UNCENSORED_AI,
  label: "uncensored.ai",
  apiProvider: ApiProvider.UNCENSORED_AI,
  dashboard: uncensoredDashboard,
});

const freedomGpt = usageLedgerAdapter({
  source: FinanceSource.FREEDOM_GPT,
  label: "FreedomGPT",
  apiProvider: ApiProvider.FREEDOMGPT,
  dashboard: freedomDashboard,
});

/**
 * Prepaid search wallets without a balance API (Mojeek, Yep: the docs list no
 * balance endpoint and search responses carry no credit fields; Yep's headers
 * are request-rate buckets only). The closest reliable signal: the balance read
 * from the provider dashboard at a known time (env) minus our own usage-ledger
 * spend since then. The ledger spend is the raw upstream cost of every billed
 * call stamped with the provider, so it tracks real spend within rounding.
 */
export interface PrepaidSearchConfig {
  /** Dashboard balance in the wallet's own currency, null = not configured. */
  balance: number | null;
  asOf: Date | null;
}

/** Mojeek bills in GBP; a fixed rate is enough for a $5 floor (about 1.33). */
export const GBP_TO_USD = 1.33;

export function prepaidBalanceUsd(input: {
  balance: number;
  /** USD per 1 unit of the wallet currency */
  toUsd: number;
  spendUsd: number;
}): number {
  return Math.round((input.balance * input.toUsd - input.spendUsd) * 100) / 100;
}

export function createPrepaidSearchAdapter(input: {
  source: typeof FinanceSourceValue;
  label: string;
  apiProvider: string;
  /** Dashboard page the balance is read from by hand (informational). */
  dashboardUrl: string;
  toUsd: number;
  envNames: { balance: string; asOf: string };
  readConfig: () => PrepaidSearchConfig;
  now?: () => Date;
}): ProviderAdapter {
  return {
    source: input.source,
    label: input.label,
    endpoint: input.dashboardUrl,
    noEndpointReason: `${input.label} has no balance API; balance tracked from the usage ledger`,
    spendBasis: "usage-ledger",
    apiProviders: [input.apiProvider],
    // oxlint-disable-next-line no-unused-vars -- adapter signature
    async fetchBalance(_http, _apiKey, ledger) {
      const config = input.readConfig();
      if (config.balance === null || config.asOf === null) {
        return {
          status: "skipped",
          reason: `set ${input.envNames.balance} and ${input.envNames.asOf} to monitor the ${input.label} balance`,
        };
      }
      const now = input.now ? input.now() : new Date();
      const usage = await ledger.usageBreakdown(
        [input.apiProvider],
        config.asOf,
        now,
      );
      const usd = prepaidBalanceUsd({
        balance: config.balance,
        toUsd: input.toUsd,
        spendUsd: usage.upstreamCostUsd,
      });
      return {
        status: "ok",
        balanceUsd: usd,
        balanceNative: usd,
        unit: "usd",
        cumulativeUsageUsd: null,
        note: `${config.balance} on ${config.asOf.toISOString()} minus $${usage.upstreamCostUsd.toFixed(2)} ledger spend over ${usage.calls} calls`,
      };
    },
  };
}

const configOf = (
  balance: number | undefined,
  asOf: string | undefined,
): PrepaidSearchConfig => ({
  balance: balance ?? null,
  asOf: asOf ? new Date(asOf) : null,
});

const mojeek = createPrepaidSearchAdapter({
  source: FinanceSource.MOJEEK,
  label: "Mojeek",
  apiProvider: "mojeek",
  dashboardUrl: "https://www.mojeek.com/account/",
  toUsd: GBP_TO_USD,
  envNames: { balance: "MOJEEK_BALANCE_GBP", asOf: "MOJEEK_BALANCE_AS_OF" },
  readConfig: () =>
    configOf(financeEnv.MOJEEK_BALANCE_GBP, financeEnv.MOJEEK_BALANCE_AS_OF),
});

const yep = createPrepaidSearchAdapter({
  source: FinanceSource.YEP,
  label: "Yep",
  apiProvider: "yep",
  dashboardUrl: "https://platform.yep.com/usage/",
  toUsd: 1,
  envNames: { balance: "YEP_BALANCE_USD", asOf: "YEP_BALANCE_AS_OF" },
  readConfig: () =>
    configOf(financeEnv.YEP_BALANCE_USD, financeEnv.YEP_BALANCE_AS_OF),
});

const bravePrepaid = createPrepaidSearchAdapter({
  source: FinanceSource.BRAVE,
  label: "Brave Search",
  apiProvider: "brave",
  dashboardUrl: "https://api-dashboard.search.brave.com/",
  toUsd: 1,
  envNames: { balance: "BRAVE_BALANCE_USD", asOf: "BRAVE_BALANCE_AS_OF" },
  readConfig: () =>
    configOf(financeEnv.BRAVE_BALANCE_USD, financeEnv.BRAVE_BALANCE_AS_OF),
});

/**
 * Brave has no balance API. With BRAVE_DASHBOARD_EMAIL/PASSWORD set, the
 * reader signs in to the dashboard (proof-of-work captcha + emailed code,
 * brave-dashboard.ts) and reads real month-to-date spend (and the prepaid
 * balance when a prepaid plan exists). Without them it falls back to the
 * BRAVE_BALANCE_USD snapshot minus ledger spend, and skips when that is unset.
 */
export function createBraveAdapter(input: {
  credentials: () => BraveCredentials | null;
  deps: () => BraveDeps | null;
}): ProviderAdapter {
  return {
    ...bravePrepaid,
    spendBasis: "provider-api",
    noEndpointReason: null,
    async fetchBalance(http, apiKey, ledger) {
      const credentials = input.credentials();
      if (!credentials) {
        return await bravePrepaid.fetchBalance(http, apiKey, ledger);
      }
      const deps = input.deps();
      if (!deps) {
        return {
          status: "skipped",
          reason:
            "Brave dashboard needs Thea's mailbox (THEA_MAIL_ADDRESS, THEA_MAIL_HOST, THEA_MAIL_PASSWORD) for the sign-in code",
        };
      }
      const result = await readBraveDashboard(deps, credentials);
      return result.status === "ok"
        ? braveReadingToResult(result.reading)
        : { status: "failed", reason: result.reason };
    },
  };
}

const brave = createBraveAdapter({
  credentials: () =>
    financeEnv.BRAVE_DASHBOARD_EMAIL && financeEnv.BRAVE_DASHBOARD_PASSWORD
      ? {
          email: financeEnv.BRAVE_DASHBOARD_EMAIL,
          password: financeEnv.BRAVE_DASHBOARD_PASSWORD,
        }
      : null,
  deps: liveBraveDeps,
});

/**
 * Kagi reports the remaining API balance in USD in `meta.api_balance` of every
 * API response. The Enrichment API (`GET /api/v0/enrich/web`, documented at
 * help.kagi.com/kagi/api/enrich.html) only bills when non-zero results are
 * returned: querying with an empty `q=` returns HTTP 200 with `data: []` and
 * the live `meta.api_balance` at zero cost (verified live 2026-11-30 across
 * back-to-back calls). Spend is the balance drop between readings.
 */
const kagiSchema = z.object({ meta: z.object({ api_balance: numeric }) });

const KAGI_BALANCE_ENDPOINT = "https://kagi.com/api/v0/enrich/web?q=";

const kagi: ProviderAdapter = {
  source: FinanceSource.KAGI,
  label: "Kagi",
  endpoint: KAGI_BALANCE_ENDPOINT,
  noEndpointReason: null,
  spendBasis: "provider-api",
  apiProviders: ["kagi"],
  async fetchBalance(http, apiKey) {
    const res = await http({
      url: KAGI_BALANCE_ENDPOINT,
      method: "GET",
      headers: { Authorization: `Bot ${apiKey}` },
    });
    if (res.status !== 200) {
      return httpFailure(res.status);
    }
    const parsed = kagiSchema.safeParse(res.json);
    if (!parsed.success || Number.isNaN(parsed.data.meta.api_balance)) {
      return unexpectedShape("Kagi");
    }
    return {
      status: "ok",
      balanceUsd: parsed.data.meta.api_balance,
      balanceNative: parsed.data.meta.api_balance,
      unit: "usd",
      cumulativeUsageUsd: null,
    };
  },
};

const OPEN_UNCENSORED_CREDITS_URL = "https://api.openuncensored.com/v1/credits";

const openUncensoredCreditsSchema = z.object({
  object: z.literal("credits"),
  data: z.object({
    balance_usd: z.number(),
    pending_usage_usd: z.number().nonnegative(),
    remaining_usd: z.number(),
    currency: z.literal("usd"),
  }),
});

/** Account-wide remaining USD, including usage that has yet to settle. */
export async function fetchOpenUncensoredRemainingUsd(
  http: FinanceHttp,
  apiKey: string,
): Promise<
  { status: "ok"; remainingUsd: number } | { status: "failed"; reason: string }
> {
  const res = await http({
    url: OPEN_UNCENSORED_CREDITS_URL,
    method: "GET",
    headers: bearer(apiKey),
    rejectRedirects: true,
  });
  if (res.status !== 200) {
    return httpFailure(res.status);
  }
  const parsed = openUncensoredCreditsSchema.safeParse(res.json);
  if (!parsed.success) {
    return unexpectedShape("OpenUncensored");
  }
  const { balance_usd, pending_usage_usd, remaining_usd } = parsed.data.data;
  if (Math.abs(balance_usd - pending_usage_usd - remaining_usd) > 0.000002) {
    return unexpectedShape("OpenUncensored");
  }
  return { status: "ok", remainingUsd: remaining_usd };
}

/** Keep the settled balance and autopay diagnostics from the credits page. */
const openUncensoredDashboardSchema = z.object({
  credits_cents: numeric,
  autopay: z
    .object({
      threshold_cents: numeric,
      amount_cents: numeric,
      failed_at: z.union([z.string(), z.number()]).nullish(),
    })
    .nullish(),
});

const openUncensored: ProviderAdapter = {
  source: FinanceSource.OPEN_UNCENSORED,
  label: "OpenUncensored",
  endpoint: "https://openuncensored.com/api/credits/balance",
  noEndpointReason: null,
  spendBasis: "provider-api",
  reconcileWalletTopUps: true,
  apiProviders: [ApiProvider.OPENUNCENSORED],
  async fetchBalance(http, apiKey) {
    const res = await http({
      url: "https://openuncensored.com/api/credits/balance",
      method: "POST",
      headers: {},
      body: { key: apiKey },
    });
    if (res.status !== 200) {
      return httpFailure(res.status);
    }
    const parsed = openUncensoredDashboardSchema.safeParse(res.json);
    if (!parsed.success || Number.isNaN(parsed.data.credits_cents)) {
      return unexpectedShape("OpenUncensored");
    }
    const usd = parsed.data.credits_cents / 100;
    const autopay = parsed.data.autopay;
    const note = !autopay
      ? "auto top-up is OFF"
      : autopay.failed_at
        ? `auto top-up last charge FAILED (${autopay.failed_at})`
        : `auto top-up on: $${(autopay.amount_cents / 100).toFixed(2)} below $${(autopay.threshold_cents / 100).toFixed(2)}`;
    return {
      status: "ok",
      balanceUsd: usd,
      balanceNative: usd,
      unit: "usd",
      cumulativeUsageUsd: null,
      note,
    };
  },
};

export const PROVIDER_ADAPTERS: readonly ProviderAdapter[] = [
  openRouter,
  nanoGpt,
  venice,
  gab,
  uncensoredAi,
  freedomGpt,
  modelsLab,
  edenAi,
  mojeek,
  yep,
  brave,
  kagi,
  openUncensored,
];

export function providerLabel(source: typeof FinanceSourceValue): string {
  return (
    PROVIDER_ADAPTERS.find((a) => a.source === source)?.label ?? String(source)
  );
}
