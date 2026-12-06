/**
 * Provider margin guard: pure evaluation (client+server safe, no I/O).
 *
 * Max 2026-12-06: every provider and every model makes >= 30% net. Two
 * checks over the same 24-hour window, each comparing like with like:
 *  - provider: wallet cash the provider debited in the window (hourly
 *    snapshots) against the cash our charged credits bring in that window.
 *    Window totals only: one wallet hour is never set against one job
 *    (ModelsLab and others debit several jobs, refunds and failed jobs in one
 *    hour; that comparison raised false alarms before).
 *  - media model: the provider cost recorded on each job's ledger row
 *    against the credits charged for those same jobs.
 * Net cash per paid credit and the target come from provider-margin.ts.
 */

import {
  PAID_NET_CASH_PER_CREDIT_USD,
  TARGET_NET_MARGIN,
} from "@/vibe/agent/models/provider-margin";

/** Minimum window volume before a margin is judged (smaller is noise). */
export const MARGIN_GUARD_MIN_PROVIDER_COST_USD = 2;
export const MARGIN_GUARD_MIN_MODEL_CREDITS = 100;
/** Wallet hours with spend evidence required out of the 24 in the window. */
export const MARGIN_GUARD_MIN_WALLET_HOURS = 20;

export interface ProviderWindowTotals {
  /** Finance source label, e.g. "ModelsLab". */
  label: string;
  /** Wallet debits in the window, in the wallet's own USD. */
  walletUsd: number;
  walletHours: number;
  /** Cash per wallet USD (OpenRouter credits cost the card funding fee). */
  walletCashFactor: number;
  /** Ledger provider cost (reported or listed, before markup) in the window. */
  ledgerCostUsd: number;
  /** Credits charged in the window. */
  credits: number;
}

export interface ModelWindowTotals {
  modelId: string;
  apiProvider: string;
  jobs: number;
  ledgerCostUsd: number;
  credits: number;
  /** Cash per recorded cost USD (the provider's funding fee). */
  costCashFactor: number;
}

export interface MarginFinding {
  scope: "provider" | "model";
  key: string;
  cashUsd: number;
  revenueUsd: number;
  netMargin: number;
  jobs: number | null;
}

export function netMargin(cashUsd: number, credits: number): number {
  const revenue = credits * PAID_NET_CASH_PER_CREDIT_USD;
  return revenue > 0 ? 1 - cashUsd / revenue : Number.NEGATIVE_INFINITY;
}

export function evaluateMargins(input: {
  providers: readonly ProviderWindowTotals[];
  models: readonly ModelWindowTotals[];
}): { checked: MarginFinding[]; below: MarginFinding[] } {
  const checked: MarginFinding[] = [];
  for (const provider of input.providers) {
    if (
      provider.walletHours < MARGIN_GUARD_MIN_WALLET_HOURS ||
      Math.max(provider.walletUsd, provider.ledgerCostUsd) <
        MARGIN_GUARD_MIN_PROVIDER_COST_USD
    ) {
      continue;
    }
    const cashUsd = provider.walletUsd * provider.walletCashFactor;
    checked.push({
      scope: "provider",
      key: provider.label,
      cashUsd,
      revenueUsd: provider.credits * PAID_NET_CASH_PER_CREDIT_USD,
      netMargin: netMargin(cashUsd, provider.credits),
      jobs: null,
    });
  }
  for (const model of input.models) {
    if (
      model.credits < MARGIN_GUARD_MIN_MODEL_CREDITS ||
      !(model.ledgerCostUsd > 0)
    ) {
      continue;
    }
    const cashUsd = model.ledgerCostUsd * model.costCashFactor;
    checked.push({
      scope: "model",
      key: `${model.modelId} (${model.apiProvider})`,
      cashUsd,
      revenueUsd: model.credits * PAID_NET_CASH_PER_CREDIT_USD,
      netMargin: netMargin(cashUsd, model.credits),
      jobs: model.jobs,
    });
  }
  return {
    checked,
    below: checked.filter((finding) => finding.netMargin < TARGET_NET_MARGIN),
  };
}

/** One plain-text line per finding, for the alert mail and the response. */
export function formatFinding(finding: MarginFinding): string {
  const jobs = finding.jobs === null ? "" : `, ${finding.jobs} jobs`;
  return `${finding.scope === "provider" ? "Provider" : "Model"} ${finding.key}: ${(finding.netMargin * 100).toFixed(1)}% net (cash $${finding.cashUsd.toFixed(2)} vs net revenue $${finding.revenueUsd.toFixed(2)}${jobs})`;
}
