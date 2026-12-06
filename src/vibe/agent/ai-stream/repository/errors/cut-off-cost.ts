/**
 * Real cost of a step that was cut off mid-stream (user stop, client gone,
 * provider timeout after answer text).
 *
 * A cut step never receives the provider's final usage chunk, so it used to
 * be billed from a token estimate every time (prod 2026-11-29: four
 * "Upstream cost missing for cut-off step" rows, all user_cancelled). The
 * provider still records the request:
 * - OpenRouter: GET /api/v1/generation?id=<gen-id> reports the generation's
 *   `total_cost` (cancelled streams included). The stats appear a moment
 *   after the stream closes, so the lookup retries briefly (404 = not yet).
 * - OpenUncensored: no per-request usage or cost endpoint (only an account
 *   balance that settles every ~30 s), so the estimate is the bill.
 *
 * Only when the lookup cannot answer does the caller fall back to the
 * estimate, logging WHY (the `reason` below) as its own error class. Stats
 * that are not written yet get a second, longer lookup off the stop path.
 */

import "server-only";

import type { TextStreamPart, ToolSet } from "ai";
import { coreEnv } from "next-vibe/core/env";
import { Environment } from "next-vibe/env/env-util";
import { z } from "zod";

import { agentEnv } from "../../../env";
import { ApiProvider } from "../../../models/models";

const OPENROUTER_GENERATION_URL = "https://openrouter.ai/api/v1/generation";

/**
 * Waits before each lookup attempt. The first attempt runs right away; the
 * whole lookup stays under ~5 s so the stop finishes promptly.
 */
export const CUT_OFF_COST_RETRY_DELAYS_MS: readonly number[] = [
  0, 600, 1000, 1400, 2000,
];

/**
 * Waits of the late lookup that follows "stats-not-ready" off the stop path
 * (lateCutOffCostLookup): OpenRouter writes a cancelled generation's stats
 * once its upstream endpoint has stopped, which can take tens of seconds.
 * ~70 s in all; nothing waits on it.
 */
export const CUT_OFF_COST_LATE_RETRY_DELAYS_MS: readonly number[] = [
  5000, 10_000, 15_000, 40_000,
];

/** OpenRouter generation ids ("gen-<digits>-<alnum>"). Bounded for logs/URLs. */
const OPENROUTER_GENERATION_ID = /^gen-[a-z0-9_-]{1,120}$/i;

const rawChunkIdSchema = z.object({ id: z.string() });

/** The generation id OpenRouter streams on every chat-completion chunk. */
export function readOpenRouterGenerationId(
  part: Extract<TextStreamPart<ToolSet>, { type: "raw" }>,
): string | null {
  const parsed = rawChunkIdSchema.safeParse(part.rawValue);
  return parsed.success && OPENROUTER_GENERATION_ID.test(parsed.data.id)
    ? parsed.data.id
    : null;
}

const generationStatsSchema = z.object({
  data: z.object({
    total_cost: z.number().nonnegative(),
    provider_name: z.string().nullish(),
    native_tokens_prompt: z.number().nullish(),
    native_tokens_completion: z.number().nullish(),
    cancelled: z.boolean().nullish(),
  }),
});

/** Why the cut step could not be priced from the provider's own record. */
export type CutOffCostUnavailableReason =
  /** The provider has no per-request usage/cost lookup (OpenUncensored, ...). */
  | "provider-has-no-cost-lookup"
  /** The step was cut before its first chunk carried a generation id. */
  | "no-generation-id"
  /** Live lookups are production-only (fixtures must stay ordinal-stable). */
  | "lookup-disabled-outside-production"
  | "no-api-key"
  /** Every attempt within the deadline answered 404 (stats not written yet). */
  | "stats-not-ready"
  /** Non-404 HTTP status, network error, or an unexpected body. */
  | "lookup-failed";

export type CutOffCostResult =
  | {
      kind: "reconciled";
      costUsd: number;
      generationId: string;
      upstreamProvider: string | null;
      nativePromptTokens: number | null;
      nativeCompletionTokens: number | null;
      providerCancelled: boolean | null;
      attempts: number;
      elapsedMs: number;
    }
  | {
      kind: "unavailable";
      reason: CutOffCostUnavailableReason;
      generationId: string | null;
      attempts: number;
      elapsedMs: number;
      /** Last bounded failure category. */
      lastFailure: string | null;
      /** One entry per attempt. Null means the request failed before headers. */
      responseStatuses: (number | null)[];
    };

/**
 * Look up the real cost of the cut-off request. Never throws.
 * `fetchImpl` / `sleep` / `production` are injectable for tests.
 */
export async function reconcileCutOffStepCost(params: {
  apiProvider: ApiProvider;
  generationId: string | null;
  fetchImpl?: typeof globalThis.fetch;
  sleep?: (ms: number) => Promise<void>;
  production?: boolean;
  apiKey?: string | undefined;
  /** Waits before each attempt (default: the stop path's short schedule). */
  delaysMs?: readonly number[];
}): Promise<CutOffCostResult> {
  const startedAt = Date.now();
  const generationId = params.generationId;
  const responseStatuses: (number | null)[] = [];
  const unavailable = (
    reason: CutOffCostUnavailableReason,
    attempts = 0,
    lastFailure: string | null = null,
  ): CutOffCostResult => ({
    kind: "unavailable",
    reason,
    generationId,
    attempts,
    elapsedMs: Date.now() - startedAt,
    lastFailure,
    responseStatuses,
  });

  if (params.apiProvider !== ApiProvider.OPENROUTER) {
    return unavailable("provider-has-no-cost-lookup");
  }
  if (!generationId || !OPENROUTER_GENERATION_ID.test(generationId)) {
    return unavailable("no-generation-id");
  }
  const production =
    params.production ?? coreEnv.NODE_ENV === Environment.PRODUCTION;
  if (!production) {
    return unavailable("lookup-disabled-outside-production");
  }
  const apiKey =
    "apiKey" in params ? params.apiKey : agentEnv.OPENROUTER_API_KEY;
  if (!apiKey) {
    return unavailable("no-api-key");
  }
  // oxlint-disable-next-line restricted/restricted-syntax -- external OpenRouter generation-stats API
  const fetchImpl = params.fetchImpl ?? fetch;
  const sleep =
    params.sleep ??
    ((ms: number): Promise<void> =>
      new Promise((resolve) => {
        setTimeout(resolve, ms);
      }));

  let attempts = 0;
  let lastFailure: string | null = null;
  let onlyNotFound = true;
  for (const delay of params.delaysMs ?? CUT_OFF_COST_RETRY_DELAYS_MS) {
    if (delay > 0) {
      await sleep(delay);
    }
    attempts += 1;
    let responseStatus: number | null = null;
    try {
      // oxlint-disable-next-line restricted/no-raw-fetch -- external OpenRouter generation-stats API
      const response = await fetchImpl(
        `${OPENROUTER_GENERATION_URL}?id=${encodeURIComponent(generationId)}`,
        {
          headers: {
            // eslint-disable-next-line i18next/no-literal-string
            Authorization: `Bearer ${apiKey}`,
          },
          signal: AbortSignal.timeout(3000),
        },
      );
      responseStatus = response.status;
      if (response.status === 404) {
        void response.body?.cancel().catch(() => undefined);
        lastFailure = "HTTP 404";
        continue;
      }
      onlyNotFound = false;
      if (!response.ok) {
        void response.body?.cancel().catch(() => undefined);
        lastFailure = `HTTP ${response.status}`;
        // Auth/permission errors will not heal within the deadline.
        if (response.status === 401 || response.status === 403) {
          break;
        }
        continue;
      }
      const parsed = generationStatsSchema.safeParse(await response.json());
      if (!parsed.success) {
        lastFailure = "unexpected body";
        continue;
      }
      const stats = parsed.data.data;
      return {
        kind: "reconciled",
        costUsd: stats.total_cost,
        generationId,
        upstreamProvider: stats.provider_name ?? null,
        nativePromptTokens: stats.native_tokens_prompt ?? null,
        nativeCompletionTokens: stats.native_tokens_completion ?? null,
        providerCancelled: stats.cancelled ?? null,
        attempts,
        elapsedMs: Date.now() - startedAt,
      };
    } catch (error) {
      onlyNotFound = false;
      lastFailure =
        responseStatus !== null
          ? "invalid generation response"
          : error instanceof Error && error.name === "TimeoutError"
            ? "request timed out"
            : "request failed before headers";
    } finally {
      responseStatuses.push(responseStatus);
    }
  }
  return unavailable(
    onlyNotFound ? "stats-not-ready" : "lookup-failed",
    attempts,
    lastFailure,
  );
}
