/**
 * Embedding models served on POST /v1/embeddings. All run on OpenRouter's
 * embeddings API; the id is the OpenRouter slug, and the bare model name
 * (text-embedding-3-small, bge-m3) resolves too, so stock OpenAI SDK calls
 * work unchanged.
 *
 * Prices are OpenRouter's listed USD per million input tokens (read from
 * https://openrouter.ai/api/v1/embeddings/models on 2026-11-30). They are only
 * the estimate for the credit pre-check and the fallback when a response
 * reports no `usage.cost`; billing uses the real cost x markup.
 * Free (":free") routes are left out on purpose: they may log inputs.
 */

import {
  ApiProvider,
  type EmbeddingModelId,
  providerUsdToCredits,
} from "next-vibe/agent/models/models";

export interface V1EmbeddingModel {
  /** OpenRouter slug, also our public id */
  id: EmbeddingModelId;
  name: string;
  /** model maker */
  ownedBy: string;
  /** max input tokens per item */
  contextLength: number;
  /** native vector size (some accept a smaller `dimensions`) */
  dimensions: number;
  /** listed upstream USD per million input tokens */
  usdPerMillionTokens: number;
}

/** Default when a client sends no recognizable model: multilingual, cheap. */
export const V1_DEFAULT_EMBEDDING_MODEL_ID = "baai/bge-m3";

// eslint-disable-next-line i18next/no-literal-string -- model ids and maker names
export const V1_EMBEDDING_MODELS: readonly V1EmbeddingModel[] = [
  {
    id: "openai/text-embedding-3-small",
    name: "OpenAI text-embedding-3-small",
    ownedBy: "OpenAI",
    contextLength: 8192,
    dimensions: 1536,
    usdPerMillionTokens: 0.02,
  },
  {
    id: "openai/text-embedding-3-large",
    name: "OpenAI text-embedding-3-large",
    ownedBy: "OpenAI",
    contextLength: 8192,
    dimensions: 3072,
    usdPerMillionTokens: 0.13,
  },
  {
    id: "openai/text-embedding-ada-002",
    name: "OpenAI text-embedding-ada-002",
    ownedBy: "OpenAI",
    contextLength: 8192,
    dimensions: 1536,
    usdPerMillionTokens: 0.1,
  },
  {
    id: "baai/bge-m3",
    name: "BGE-M3",
    ownedBy: "BAAI",
    contextLength: 8192,
    dimensions: 1024,
    usdPerMillionTokens: 0.01,
  },
  {
    id: "qwen/qwen3-embedding-8b",
    name: "Qwen3 Embedding 8B",
    ownedBy: "Qwen",
    contextLength: 32_768,
    dimensions: 4096,
    usdPerMillionTokens: 0.01,
  },
  {
    id: "qwen/qwen3-embedding-4b",
    name: "Qwen3 Embedding 4B",
    ownedBy: "Qwen",
    contextLength: 32_768,
    dimensions: 2560,
    usdPerMillionTokens: 0.02,
  },
  {
    id: "google/gemini-embedding-001",
    name: "Gemini Embedding 001",
    ownedBy: "Google",
    contextLength: 20_000,
    dimensions: 3072,
    usdPerMillionTokens: 0.15,
  },
  {
    id: "mistralai/mistral-embed-2312",
    name: "Mistral Embed",
    ownedBy: "Mistral AI",
    contextLength: 8192,
    dimensions: 1024,
    usdPerMillionTokens: 0.1,
  },
  {
    id: "mistralai/codestral-embed-2505",
    name: "Codestral Embed",
    ownedBy: "Mistral AI",
    contextLength: 8192,
    dimensions: 1536,
    usdPerMillionTokens: 0.15,
  },
  {
    id: "mongodb/voyage-4",
    name: "Voyage 4",
    ownedBy: "MongoDB",
    contextLength: 32_000,
    dimensions: 1024,
    usdPerMillionTokens: 0.06,
  },
  {
    id: "mongodb/voyage-code-4",
    name: "Voyage Code 4",
    ownedBy: "MongoDB",
    contextLength: 32_000,
    dimensions: 1024,
    usdPerMillionTokens: 0.12,
  },
  {
    id: "intfloat/multilingual-e5-large",
    name: "Multilingual E5 Large",
    ownedBy: "intfloat",
    contextLength: 512,
    dimensions: 1024,
    usdPerMillionTokens: 0.01,
  },
];

/** Vendor spellings of the same model other clients send. */
const ALIASES: Readonly<Record<string, string>> = {
  "mistral-embed": "mistralai/mistral-embed-2312",
  "codestral-embed": "mistralai/codestral-embed-2505",
  "gemini-embedding": "google/gemini-embedding-001",
};

/**
 * The embedding model a request's `model` names: the OpenRouter slug, the
 * bare model name ("text-embedding-3-small"), or a known alias. Undefined
 * when we do not serve it.
 */
export function resolveV1EmbeddingModel(
  requested: string,
): V1EmbeddingModel | undefined {
  const lower = requested.trim().toLowerCase();
  const bare = lower.replace(/^[a-z0-9-]+\//, "");
  const aliased = ALIASES[bare];
  return V1_EMBEDDING_MODELS.find(
    (model) =>
      model.id === lower ||
      model.id === aliased ||
      model.id.replace(/^[a-z0-9-]+\//, "") === bare,
  );
}

/** Listed customer price in credits per million input tokens (incl. markup). */
export function embeddingCreditsPerMillionTokens(
  model: V1EmbeddingModel,
): number {
  return providerUsdToCredits(
    model.usdPerMillionTokens,
    ApiProvider.OPENROUTER,
  );
}
