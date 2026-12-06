/**
 * Provider margin guard: pure evaluation (client+server safe, no I/O).
 *
 * Max 2026-12-06: every provider and every model makes >= 30% net. Two
 * checks over the same closed UTC day, each comparing like with like:
 *  - provider: wallet cash the provider debited in the window (hourly
 *    snapshots) against the cash our charged credits bring in that window.
 *    Window totals only: one wallet hour is never set against one job
 *    (ModelsLab and others debit several jobs, refunds and failed jobs in one
 *    hour; that comparison raised false alarms before).
 *  - model: the provider cost recorded on each job's ledger row plus the
 *    absorbed cost of the model's attempts (billed by the provider, charged
 *    to no user) against the credits charged that day. Media models are
 *    always checked; any other model once it has absorbed attempts.
 * Every provider also gets a reconcile line: wallet debits = ledger cost +
 * absorbed attempt cost + unexplained rest.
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
  /** Recorded attempts the provider billed that no ledger row charged. */
  absorbedCostUsd: number;
  /** Credits charged in the window. */
  credits: number;
}

export interface ModelWindowTotals {
  modelId: string;
  apiProvider: string;
  jobs: number;
  ledgerCostUsd: number;
  /** Unledgered attempt cost of this model (provider USD, before markup). */
  absorbedCostUsd: number;
  absorbedAttempts: number;
  credits: number;
  /** Cash per recorded cost USD (the provider's funding fee). */
  costCashFactor: number;
}

export interface MarginFinding {
  scope: "provider" | "model";
  key: string;
  cashUsd: number;
  /** Part of cashUsd from absorbed attempts. */
  absorbedCashUsd: number;
  revenueUsd: number;
  netMargin: number;
  jobs: number | null;
}

/** Wallet debits split into what our records explain and the rest. */
export interface ProviderReconcile {
  label: string;
  walletUsd: number;
  ledgerCostUsd: number;
  absorbedCostUsd: number;
  /** walletUsd - ledger - absorbed; negative = records above the wallet. */
  unexplainedUsd: number;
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
      // Already inside the wallet debits; shown so the line explains itself.
      absorbedCashUsd: Math.min(
        provider.absorbedCostUsd * provider.walletCashFactor,
        cashUsd,
      ),
      revenueUsd: provider.credits * PAID_NET_CASH_PER_CREDIT_USD,
      netMargin: netMargin(cashUsd, provider.credits),
      jobs: null,
    });
  }
  for (const model of input.models) {
    const absorbedCashUsd = model.absorbedCostUsd * model.costCashFactor;
    const cashUsd =
      model.ledgerCostUsd * model.costCashFactor + absorbedCashUsd;
    // A thin model is still judged once its absorbed cost alone is material:
    // that is money lost on calls nobody paid for.
    if (
      (model.credits < MARGIN_GUARD_MIN_MODEL_CREDITS &&
        absorbedCashUsd < MARGIN_GUARD_MIN_PROVIDER_COST_USD) ||
      !(cashUsd > 0)
    ) {
      continue;
    }
    checked.push({
      scope: "model",
      key: `${model.modelId} (${model.apiProvider})`,
      cashUsd,
      absorbedCashUsd,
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
  const absorbed =
    finding.absorbedCashUsd > 0
      ? ` incl. absorbed $${finding.absorbedCashUsd.toFixed(2)}`
      : "";
  return `${finding.scope === "provider" ? "Provider" : "Model"} ${finding.key}: ${(finding.netMargin * 100).toFixed(1)}% net (cash $${finding.cashUsd.toFixed(2)}${absorbed} vs net revenue $${finding.revenueUsd.toFixed(2)}${jobs})`;
}

/** Wallet debits = ledger + absorbed + unexplained, per provider. */
export function reconcileProvider(
  provider: ProviderWindowTotals,
): ProviderReconcile {
  return {
    label: provider.label,
    walletUsd: provider.walletUsd,
    ledgerCostUsd: provider.ledgerCostUsd,
    absorbedCostUsd: provider.absorbedCostUsd,
    unexplainedUsd:
      provider.walletUsd - provider.ledgerCostUsd - provider.absorbedCostUsd,
  };
}

/** One plain-text reconcile line (provider USD, before the funding fee). */
export function formatReconcile(reconcile: ProviderReconcile): string {
  const share =
    reconcile.walletUsd > 0
      ? ` (${((reconcile.unexplainedUsd / reconcile.walletUsd) * 100).toFixed(1)}% of wallet)`
      : "";
  return `Reconcile ${reconcile.label}: wallet $${reconcile.walletUsd.toFixed(2)} = ledger $${reconcile.ledgerCostUsd.toFixed(2)} + absorbed $${reconcile.absorbedCostUsd.toFixed(2)} + unexplained $${reconcile.unexplainedUsd.toFixed(2)}${share}`;
}
