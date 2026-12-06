/**
 * Quota fail-fast for native agent turns. A native turn spends the admin's
 * CLI subscription (Claude, ChatGPT, Google). When the saved usage snapshot
 * (the one `coding-agent-usage` reads) shows a window used up that has not
 * reset yet, the turn fails with a clear message before any credit hold or
 * CLI launch. No silent fallback to another model.
 */

import "server-only";

import { readSavedQuota } from "../../../coding-agent/usage/repository";
import { QuotaProvider } from "../../../coding-agent/usage/schema";

type QuotaProviderValue = (typeof QuotaProvider)[keyof typeof QuotaProvider];

/** A used-up quota window that blocks the turn. */
export interface NativeQuotaExhausted {
  provider: QuotaProviderValue;
  window: "weekly" | "fiveHour";
  /** ISO time the window resets. */
  resetsAt: string;
}

/**
 * The subscription quota a native model spends, from its providerModel
 * (`<cli>:<model>`). Antigravity serves Gemini and third-party Claude models
 * from separate quotas. null = not a native CLI we track.
 */
export function nativeQuotaProvider(
  providerModel: string,
): QuotaProviderValue | null {
  const separator = providerModel.indexOf(":");
  const cli =
    separator > 0
      ? providerModel.slice(0, separator)
      : providerModel.startsWith("claude-")
        ? "claude"
        : "";
  const model = providerModel.slice(separator + 1).toLowerCase();
  switch (cli) {
    case "claude":
      return QuotaProvider.CLAUDE_CODE;
    case "codex":
      return QuotaProvider.CODEX;
    case "agy":
    case "antigravity":
      return model.includes("claude")
        ? QuotaProvider.ANTIGRAVITY_CLAUDE
        : QuotaProvider.ANTIGRAVITY_GOOGLE;
    default:
      return null;
  }
}

/**
 * The first window at 100% whose reset is still ahead. A window without a
 * known reset, or one that already reset, never blocks (the snapshot may be
 * from the previous window).
 */
export function exhaustedWindow(
  provider: QuotaProviderValue,
  windows: {
    weekly: { usedPercent: number; resetsAt: string | null } | null;
    fiveHour: { usedPercent: number; resetsAt: string | null } | null;
  },
  nowMs: number,
): NativeQuotaExhausted | null {
  for (const window of ["fiveHour", "weekly"] as const) {
    const quota = windows[window];
    if (
      quota &&
      quota.usedPercent >= 100 &&
      quota.resetsAt !== null &&
      Date.parse(quota.resetsAt) > nowMs
    ) {
      return { provider, window, resetsAt: quota.resetsAt };
    }
  }
  return null;
}

/** Check the saved snapshot of the native model's subscription. */
export async function checkNativeQuota(
  providerModel: string,
): Promise<NativeQuotaExhausted | null> {
  const provider = nativeQuotaProvider(providerModel);
  if (!provider) {
    return null;
  }
  const quota = await readSavedQuota(provider);
  return exhaustedWindow(provider, quota, Date.now());
}
