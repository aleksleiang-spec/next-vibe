/**
 * Daily spend caps set on our own provider API keys (provider dashboards).
 * Keep in sync when a cap changes there: the alert compares today's ledger
 * spend for the provider with this number. Empty means no key has a cap: a
 * real provider spend-cap 429 still mails once per day (notifyExhausted).
 */

import type { ApiProvider } from "next-vibe/agent/models/models";

export interface ProviderDailyCap {
  apiProvider: ApiProvider;
  capUsd: number;
}

// NanoGPT's $30/day key cap (hit 2026-12-03) was removed: Max decided on
// 2026-12-06 that the key runs without a daily limit. Never re-add one here
// unless the cap is set on the provider dashboard again.
export const PROVIDER_DAILY_CAPS: readonly ProviderDailyCap[] = [];

/** Percent of the cap that triggers a mail; 100 also fires on a cap 429. */
export const PROVIDER_CAP_THRESHOLDS = [80, 100] as const;
export const PROVIDER_CAP_EXHAUSTED_THRESHOLD = 100;
