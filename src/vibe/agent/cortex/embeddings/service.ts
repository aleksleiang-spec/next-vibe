import "server-only";

/**
 * Cortex Embedding Service
 * Generates text embeddings via OpenRouter (baai/bge-m3, 1024 dims, 8192-token input limit).
 * Used for semantic search across cortex nodes and chat messages.
 */
import { createHash } from "node:crypto";

import type { ToolExecutionContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { parseError } from "next-vibe/core/utils/parse-error";
import { createEndpointLogger } from "next-vibe/logger/server";

import type { UsageAttribution, UsageUpstreamCost } from "@/credits/db";

import { trackOpenRouterFetch } from "../../ai-stream/provider-costs/recorder";
import { readGenerationId } from "../../ai-stream/providers/openrouter/generation-attempts";
import { createFixtureFetch } from "../../ai-stream/testing/fetch-cache";
import { agentEnv } from "../../env";
import { ApiProvider, listedCostToCredits } from "../../models/models";
import {
  chunkTextForEmbedding,
  EMBEDDING_MIN_SPLIT_CHARS,
  estimateEmbeddingTokens,
  isInputTooLongError,
  splitChunkInHalf,
} from "./chunking";

/** Logs failed attempt writes (callers pass no logger into this service). */
const embeddingAttemptLogger = createEndpointLogger(false, defaultLocale);

/** Embedding model used for all cortex and message embeddings */
export const EMBEDDING_MODEL = "baai/bge-m3";

/** Embedding model dimension (baai/bge-m3 native = 1024) */
export const EMBEDDING_DIMENSIONS = 1024;

/**
 * bge-m3 list price on OpenRouter, USD per 1M input tokens. Only the fallback
 * when a response carries no `usage.cost` (OpenRouter normally reports the
 * real charge, e.g. 161 tokens = $0.00000161).
 */
export const EMBEDDING_USD_PER_MILLION_TOKENS = 0.01;

/**
 * An embedding plus what the provider charged for it.
 */

export interface EmbeddingResult {
  embedding: number[];
  /** Upstream USD cost summed over every chunk request (0 = unknown). */
  costUsd: number;
  /** Portion of costUsd reported directly by OpenRouter (`usage.cost`). */
  reportedCostUsd: number;
  /** Portion of costUsd estimated from listed token rates when `usage.cost` was absent. */
  fallbackCostUsd: number;
  /** OpenRouter generation id of every chunk request that returned a vector. */
  providerJobIds?: string[];
}

/**
 * Ledger attribution for a billed embedding: the generation ids let the
 * provider-cost task mark those attempts as charged (unmatched = absorbed).
 */
export function embeddingAttribution(
  result: Pick<EmbeddingResult, "providerJobIds">,
): UsageAttribution {
  const ids = result.providerJobIds ?? [];
  return {
    modelId: EMBEDDING_MODEL,
    apiProvider: ApiProvider.OPENROUTER,
    ...(ids[0] ? { providerJobId: ids[0] } : {}),
    ...(ids.length > 1 ? { providerJobIds: ids } : {}),
  };
}

/** Provider cost metadata for a billed Cortex embedding deduction. */
export function embeddingUpstreamCost(
  result: Pick<EmbeddingResult, "reportedCostUsd" | "fallbackCostUsd">,
): UsageUpstreamCost | undefined {
  const upstreamCostUsd =
    Number.isFinite(result.reportedCostUsd) && result.reportedCostUsd > 0
      ? result.reportedCostUsd
      : 0;
  const fallbackCostUsd =
    Number.isFinite(result.fallbackCostUsd) && result.fallbackCostUsd > 0
      ? result.fallbackCostUsd
      : 0;
  if (!(upstreamCostUsd > 0 || fallbackCostUsd > 0)) {
    return undefined;
  }
  return {
    upstreamCostUsd,
    fallbackCostUsd,
    upstreamProvider: null,
    billingBasis:
      upstreamCostUsd > 0
        ? fallbackCostUsd > 0
          ? "mixed"
          : "upstream_cost"
        : "token_price",
  };
}

/**
 * Credits billed for an embedding whose upstream cost was `costUsd`: real
 * cost with funding and platform markup, rounded UP to 0.01 credit.
 */
export function embeddingCreditsForCost(costUsd: number): number {
  if (!(costUsd > 0) || !Number.isFinite(costUsd)) {
    return 0;
  }
  return listedCostToCredits(costUsd, ApiProvider.OPENROUTER);
}

/**
 * Compute a SHA-256 hash of the text that would be embedded (path + content).
 * Includes the model name — changing EMBEDDING_MODEL invalidates all hashes
 * so backfill automatically re-embeds every node (no user credit deduction).
 */
export function computeEmbeddingHash(path: string, content: string): string {
  return createHash("sha256")
    .update(`${EMBEDDING_MODEL}:${path}\n\n${content}`)
    .digest("hex");
}

interface EmbeddingResponse {
  id?: string;
  data?: { embedding: number[]; index: number }[];
  error?: { message: string; code?: string };
  usage?: { prompt_tokens?: number; total_tokens?: number; cost?: number };
}

/**
 * Upstream USD cost of one embedding response: OpenRouter's reported
 * `usage.cost`, else the reported prompt tokens (or our estimate) at the
 * listed bge-m3 price. Never 0 for a successful call, so billed callers
 * always charge at least one 0.01-credit step.
 */
function responseCostUsd(
  data: EmbeddingResponse,
  text: string,
): { costUsd: number; reported: boolean } {
  const reported = data.usage?.cost;
  if (
    typeof reported === "number" &&
    Number.isFinite(reported) &&
    reported > 0
  ) {
    return { costUsd: reported, reported: true };
  }
  const tokens = data.usage?.prompt_tokens ?? estimateEmbeddingTokens(text);
  return {
    costUsd:
      (Math.max(1, tokens) * EMBEDDING_USD_PER_MILLION_TOKENS) / 1_000_000,
    reported: false,
  };
}

/**
 * Generate an embedding vector for the given text.
 * Long texts are chunked by estimated tokens (bge-m3 limit: 8192) and the
 * chunk embeddings averaged.
 * Returns null if the API key is not configured or the call fails.
 */
export async function generateEmbedding(
  text: string,
  /** Fixture chain of the calling stream — undefined callers hit live fetch. */
  toolExecutionContext: ToolExecutionContext,
): Promise<number[] | null> {
  const result = await generateEmbeddingWithCost(text, toolExecutionContext);
  return result?.embedding ?? null;
}

/**
 * Same as generateEmbedding, plus the provider's real cost. Billed callers
 * (user-triggered cortex writes, edits and searches) charge from it via
 * embeddingCreditsForCost.
 */
export async function generateEmbeddingWithCost(
  text: string,
  toolExecutionContext: ToolExecutionContext,
): Promise<EmbeddingResult | null> {
  const apiKey = agentEnv.OPENROUTER_API_KEY;
  if (!apiKey) {
    return null;
  }

  const trimmed = text.trim();
  if (trimmed.length === 0) {
    return null;
  }

  // One fixture-aware fetch per embedding call - carries the repeat counter
  // across chunked requests, so it must not be recreated per chunk. Every
  // chunk request is recorded as an OpenRouter attempt (id + reported cost).
  const fetchImpl = trackOpenRouterFetch(
    createFixtureFetch(toolExecutionContext),
    {
      logger: embeddingAttemptLogger,
      modelId: EMBEDDING_MODEL,
      threadId: toolExecutionContext.threadId,
      messageId: toolExecutionContext.aiMessageId,
    },
  );

  try {
    return await embedTextWithCost(apiKey, trimmed, fetchImpl);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(
      "[cortex-embedding] Failed to generate embedding",
      parseError(error),
    );
    // In a FIXTURE run (the stream's threadId maps to a fixtures row), a failed
    // embedding is NOT benign — it means the fixture is missing or the live
    // record leg broke. Throw so the test fails loudly instead of silently
    // degrading to no-memory. Prod (no fixtures row) stays resilient → null.
    if (await isFixtureContext(toolExecutionContext)) {
      // oxlint-disable-next-line restricted-syntax -- fail the fixture run loudly
      throw error instanceof Error
        ? error
        : // eslint-disable-next-line i18next/no-literal-string
          new Error(`embedding failed in fixture run: ${String(error)}`);
    }
    return null;
  }
}

/**
 * True when the stream is running under a fixtures context (its threadId maps to
 * a fixtures row) — i.e. a test record/replay run, where a failed embedding must
 * fail the run rather than silently degrade.
 */
async function isFixtureContext(
  toolExecutionContext: ToolExecutionContext,
): Promise<boolean> {
  if (!toolExecutionContext.threadId) {
    return false;
  }
  const { readFixturePrefix } =
    await import("../../ai-stream/testing/fetch-cache");
  return (await readFixturePrefix(toolExecutionContext.threadId)) !== null;
}

/**
 * Embed already-trimmed text with an explicit fetch implementation.
 * Chunks by estimated tokens (see ./chunking), splits and retries any chunk
 * the provider still rejects as too long, then averages + L2-normalizes.
 * Exported for tests (mocked fetch); production goes through generateEmbedding.
 */
export async function embedTextWithFetch(
  apiKey: string,
  text: string,
  fetchImpl: typeof globalThis.fetch,
): Promise<number[] | null> {
  const result = await embedTextWithCost(apiKey, text, fetchImpl);
  return result?.embedding ?? null;
}

/** embedTextWithFetch plus the summed upstream cost of every chunk call. */
export async function embedTextWithCost(
  apiKey: string,
  text: string,
  fetchImpl: typeof globalThis.fetch,
): Promise<EmbeddingResult | null> {
  const chunks = chunkTextForEmbedding(text);

  const perChunk = await Promise.all(
    chunks.map((chunk) => embedChunk(apiKey, chunk, fetchImpl, 0)),
  );
  const flat = perChunk.flat();
  const reportedCostUsd = flat.reduce(
    (sum, part) => sum + part.reportedCostUsd,
    0,
  );
  const fallbackCostUsd = flat.reduce(
    (sum, part) => sum + part.fallbackCostUsd,
    0,
  );
  const costUsd = reportedCostUsd + fallbackCostUsd;
  const providerJobIds = flat.flatMap((part) =>
    part.providerJobId ? [part.providerJobId] : [],
  );
  const valid = flat.flatMap((part) =>
    part.embedding === null ? [] : [part.embedding],
  );
  if (valid.length === 0) {
    return null;
  }

  // Single embedding: return as the provider produced it (unchanged behaviour
  // for short text).
  if (valid.length === 1) {
    return {
      embedding: valid[0],
      costUsd,
      reportedCostUsd,
      fallbackCostUsd,
      providerJobIds,
    };
  }

  // Average the embeddings
  const avg = Array.from<number>({ length: EMBEDDING_DIMENSIONS }).fill(0);
  for (const emb of valid) {
    for (let i = 0; i < EMBEDDING_DIMENSIONS; i++) {
      avg[i] += (emb[i] ?? 0) / valid.length;
    }
  }

  // L2-normalize so cosine similarity works correctly with HNSW index
  const norm = Math.sqrt(avg.reduce((sum, v) => sum + v * v, 0));
  if (norm > 0) {
    for (let i = 0; i < avg.length; i++) {
      avg[i] /= norm;
    }
  }

  return {
    embedding: avg,
    costUsd,
    reportedCostUsd,
    fallbackCostUsd,
    providerJobIds,
  };
}

/** One chunk request: its embedding (null = rejected) and what it cost. */
interface ChunkEmbedding {
  embedding: number[] | null;
  reportedCostUsd: number;
  fallbackCostUsd: number;
  providerJobId: string | null;
}

/** Max halving depth after too-long rejections (2^4 = 16 sub-chunks). */
const MAX_SPLIT_DEPTH = 4;

/**
 * Embed one chunk. If the provider rejects it as too long (the estimate ran
 * low for unusually dense text), split it in half and embed both halves.
 * Returns one entry per request made, each with its cost (a null embedding =
 * that request failed).
 */
async function embedChunk(
  apiKey: string,
  chunk: string,
  fetchImpl: typeof globalThis.fetch,
  depth: number,
): Promise<ChunkEmbedding[]> {
  const result = await callEmbeddingApi(apiKey, chunk, fetchImpl);
  if (result.kind === "ok") {
    return [
      {
        embedding: result.embedding,
        reportedCostUsd: result.reported ? result.costUsd : 0,
        fallbackCostUsd: result.reported ? 0 : result.costUsd,
        providerJobId: result.providerJobId,
      },
    ];
  }
  if (
    result.kind === "too-long" &&
    depth < MAX_SPLIT_DEPTH &&
    chunk.length >= EMBEDDING_MIN_SPLIT_CHARS
  ) {
    // eslint-disable-next-line no-console
    console.warn(
      `[cortex-embedding] Input too long (${chunk.length} chars, ~${estimateEmbeddingTokens(chunk)} est. tokens); splitting and retrying`,
    );
    const halves = splitChunkInHalf(chunk);
    // Sequential: keeps fixture record/replay ordinals deterministic.
    const first = await embedChunk(apiKey, halves[0], fetchImpl, depth + 1);
    const second = await embedChunk(apiKey, halves[1], fetchImpl, depth + 1);
    return [...first, ...second];
  }
  return [];
}

type EmbeddingCallResult =
  | {
      kind: "ok";
      embedding: number[];
      costUsd: number;
      reported: boolean;
      providerJobId: string | null;
    }
  | { kind: "too-long" }
  | { kind: "failed" };

/**
 * Call the OpenRouter embeddings API for a single text chunk.
 */
async function callEmbeddingApi(
  apiKey: string,
  text: string,
  fetchImpl: typeof globalThis.fetch,
): Promise<EmbeddingCallResult> {
  const response = await fetchImpl("https://openrouter.ai/api/v1/embeddings", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://unbottled.ai",
      "X-Title": "Unbottled AI",
    },
    body: JSON.stringify({
      model: EMBEDDING_MODEL,
      input: text,
      encoding_format: "float",
    }),
  });

  if (!response.ok) {
    // The status line alone ("400 Bad Request") never says WHY: log the
    // provider's error body and the input size so the cause is diagnosable
    // (e.g. a chunk over the model's token limit).
    const body = await response.text().catch(() => "");
    const tooLong = isInputTooLongError(response.status, body);
    // eslint-disable-next-line no-console
    console.error(
      `[cortex-embedding] API returned ${response.status}: ${response.statusText}`,
      {
        inputChars: text.length,
        estimatedTokens: estimateEmbeddingTokens(text),
        tooLong,
        body: body.slice(0, 500),
      },
    );
    return tooLong ? { kind: "too-long" } : { kind: "failed" };
  }

  const data = (await response.json()) as EmbeddingResponse;

  if (data.error) {
    const tooLong = isInputTooLongError(400, data.error.message);
    // eslint-disable-next-line no-console
    console.error(`[cortex-embedding] API error: ${data.error.message}`, {
      inputChars: text.length,
      estimatedTokens: estimateEmbeddingTokens(text),
      tooLong,
    });
    return tooLong ? { kind: "too-long" } : { kind: "failed" };
  }

  if (!data.data?.[0]?.embedding) {
    // eslint-disable-next-line no-console
    console.error("[cortex-embedding] No embedding in response");
    return { kind: "failed" };
  }

  const raw = data.data[0].embedding;

  const cost = responseCostUsd(data, text);
  // Truncate to EMBEDDING_DIMENSIONS via Matryoshka Representation Learning (MRL)
  return {
    kind: "ok",
    embedding:
      raw.length > EMBEDDING_DIMENSIONS
        ? raw.slice(0, EMBEDDING_DIMENSIONS)
        : raw,
    costUsd: cost.costUsd,
    reported: cost.reported,
    providerJobId:
      readGenerationId(response.headers.get("x-generation-id")) ??
      readGenerationId(data.id),
  };
}
