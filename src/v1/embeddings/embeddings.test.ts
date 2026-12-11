/**
 * POST /v1/embeddings: model resolution, input limits, base64 encoding, cost
 * fallback (pure), and the endpoint on the real gate + credit ledger with the
 * OpenRouter call stubbed (no provider call, no fixture folder).
 */

import { and, eq, gte, inArray, or } from "drizzle-orm";
import {
  createE2ECreditUser,
  type E2ECreditUser,
} from "next-vibe/agent/ai-stream/testing/e2e-credit-user";
import { agentEnv } from "next-vibe/agent/env";
import { ApiProvider, listedCostToCredits } from "next-vibe/agent/models/models";
import { rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import type {
  JwtPrivatePayloadType,
  JWTPublicPayloadType,
} from "next-vibe/identity/auth/types";
import { userLeadLinks } from "next-vibe/identity/lead/db";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";
import { sendTestRequest } from "next-vibe/tooling/testing/testing-suite/send-test-request";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { z } from "zod";

import { ApiKeyAuth } from "@/api-keys/auth";
import { userApiKeys } from "@/api-keys/db";
import apiKeysEndpoints from "@/api-keys/definition";
import { generateApiKey } from "@/api-keys/keys";
import { creditTransactions, creditWallets } from "@/credits/db";

import { scopedTranslation } from "../i18n";
import { V1ModelsRepository } from "../models/repository";
import { V1_EMBEDDINGS_ALIAS } from "../shared/constants";
import { mockV1Providers } from "../test-providers";
import { resolveV1EmbeddingModel, V1_EMBEDDING_MODELS } from "./models";
import {
  checkEmbeddingInputs,
  embeddingToBase64,
  embeddingUpstreamCostUsd,
  V1EmbeddingsRepository,
} from "./repository";

const logger = createEndpointLogger(false, defaultLocale);
const { t } = scopedTranslation.scopedT(defaultLocale);

const errorSchema = z.object({
  error: z.object({ message: z.string(), code: z.string().nullable() }),
});
const listSchema = z.object({
  object: z.literal("list"),
  data: z.array(
    z.object({
      object: z.literal("embedding"),
      index: z.number(),
      embedding: z.union([z.array(z.number()), z.string()]),
    }),
  ),
  model: z.string(),
  usage: z.object({ prompt_tokens: z.number(), total_tokens: z.number() }),
  credits_charged: z.number(),
});

function model(id: string): NonNullable<ReturnType<typeof resolveV1EmbeddingModel>> {
  const found = resolveV1EmbeddingModel(id);
  if (!found) {
    // oxlint-disable-next-line restricted-syntax -- test precondition
    throw new Error(`missing model ${id}`);
  }
  return found;
}

describe("embedding helpers", () => {
  it("resolves slugs, bare OpenAI names and aliases; rejects unknown ids", () => {
    expect(resolveV1EmbeddingModel("openai/text-embedding-3-small")?.id).toBe(
      "openai/text-embedding-3-small",
    );
    expect(resolveV1EmbeddingModel("text-embedding-3-small")?.id).toBe(
      "openai/text-embedding-3-small",
    );
    expect(resolveV1EmbeddingModel("BGE-M3")?.id).toBe("baai/bge-m3");
    expect(resolveV1EmbeddingModel("mistral-embed")?.id).toBe(
      "mistralai/mistral-embed-2312",
    );
    expect(resolveV1EmbeddingModel("gpt-55")).toBeUndefined();
    expect(new Set(V1_EMBEDDING_MODELS.map((m) => m.id)).size).toBe(
      V1_EMBEDDING_MODELS.length,
    );
  });

  it("encodes base64 as little-endian float32, like OpenAI", () => {
    const encoded = embeddingToBase64([0.5, -1, 0.25]);
    const bytes = Buffer.from(encoded, "base64");
    const floats = new Float32Array(
      bytes.buffer,
      bytes.byteOffset,
      bytes.byteLength / 4,
    );
    expect([...floats]).toEqual([0.5, -1, 0.25]);
  });

  it("bills the reported cost, else tokens at the listed price", () => {
    const small = model("text-embedding-3-small");
    expect(
      embeddingUpstreamCostUsd({ usage: { cost: 0.0004 } }, small, 10),
    ).toEqual({ costUsd: 0.0004, reported: true });
    expect(
      embeddingUpstreamCostUsd({ usage: { prompt_tokens: 1_000_000 } }, small, 10),
    ).toEqual({ costUsd: 0.02, reported: false });
    expect(embeddingUpstreamCostUsd({}, small, 500_000).costUsd).toBeCloseTo(
      0.01,
      10,
    );
  });

  it("refuses an input over the model limit and a call over the total cap", () => {
    const e5 = model("intfloat/multilingual-e5-large");
    const long = checkEmbeddingInputs(["ok", "word ".repeat(2000)], e5, t);
    expect("error" in long && long.error.code).toBe("context_length_exceeded");
    const many = checkEmbeddingInputs(
      Array.from({ length: 100 }, () => "x".repeat(20_000)),
      model("qwen/qwen3-embedding-8b"),
      t,
    );
    expect("error" in many && many.error.code).toBe("max_tokens_per_request");
    const fine = checkEmbeddingInputs(["hello", "world"], e5, t);
    expect("estimatedTokens" in fine && fine.estimatedTokens > 0).toBe(true);
  });
});

describe("POST /v1/embeddings", () => {
  let alice: E2ECreditUser;
  let free: E2ECreditUser;
  let aliceKey = "";
  let freeKey = "";
  let restoreProviders: (() => void) | undefined;
  const originalOpenRouterKey = agentEnv.OPENROUTER_API_KEY;
  const originalReplayOnly = process.env["VIBE_FIXTURE_REPLAY_ONLY"];

  function anonymous(): JWTPublicPayloadType {
    return { isPublic: true, leadId: "", roles: [UserPermissionRole.PUBLIC] };
  }

  async function call(
    key: string | undefined,
    data: Parameters<typeof V1EmbeddingsRepository.embed>[0]["data"],
  ): Promise<Response> {
    const request = new Request("http://localhost/api/en-US/v1/embeddings", {
      method: "POST",
      headers: key ? { Authorization: `Bearer ${key}` } : {},
    });
    const auth = await ApiKeyAuth.authenticateRequest(
      request,
      defaultLocale,
      logger,
    );
    const out = await V1EmbeddingsRepository.embed({
      data,
      user: auth?.success ? auth.data : anonymous(),
      locale: defaultLocale,
      logger,
      request,
      t,
      toolExecutionContext: rootlessToolExecutionContext(),
    });
    return out.response;
  }

  async function chargedSince(
    user: JwtPrivatePayloadType,
    since: Date,
  ): Promise<
    Pick<
      typeof creditTransactions.$inferSelect,
      "amount" | "feature" | "modelId" | "metadata"
    >[]
  > {
    const leadIds = (
      await db
        .select({ leadId: userLeadLinks.leadId })
        .from(userLeadLinks)
        .where(eq(userLeadLinks.userId, user.id))
    ).map((r) => r.leadId);
    return db
      .select({
        amount: creditTransactions.amount,
        feature: creditTransactions.feature,
        modelId: creditTransactions.modelId,
        metadata: creditTransactions.metadata,
      })
      .from(creditTransactions)
      .innerJoin(
        creditWallets,
        eq(creditTransactions.walletId, creditWallets.id),
      )
      .where(
        and(
          leadIds.length > 0
            ? or(
                eq(creditWallets.userId, user.id),
                inArray(creditWallets.leadId, leadIds),
              )
            : eq(creditWallets.userId, user.id),
          gte(creditTransactions.createdAt, since),
        ),
      );
  }

  /** Stub OpenRouter's embeddings API for the next call(s). */
  function stubUpstream(
    respond: (body: { model: string; input: string | string[] }) => Response,
  ): { calls: () => number; restore: () => void } {
    let count = 0;
    const real = globalThis.fetch;
    const spy = vi
      .spyOn(globalThis, "fetch")
      .mockImplementation(async (input, init) => {
        const url =
          typeof input === "string"
            ? input
            : input instanceof URL
              ? input.href
              : input.url;
        if (!url.startsWith("https://openrouter.ai/api/v1/embeddings")) {
          return real(input, init);
        }
        count++;
        const parsed = z
          .object({
            model: z.string(),
            input: z.union([z.string(), z.array(z.string())]),
          })
          .parse(JSON.parse(String(init?.body)));
        return respond(parsed);
      });
    return { calls: () => count, restore: () => spy.mockRestore() };
  }

  function vectorsFor(inputs: string | string[], cost?: number): Response {
    const list = typeof inputs === "string" ? [inputs] : inputs;
    return Response.json({
      id: "gen-emb-test",
      object: "list",
      data: list.map((_, index) => ({
        object: "embedding",
        index,
        embedding: [0.125 * (index + 1), -0.5, 0.25],
      })),
      usage: {
        prompt_tokens: 7 * list.length,
        total_tokens: 7 * list.length,
        ...(cost !== undefined ? { cost } : {}),
      },
    });
  }

  beforeAll(async () => {
    delete process.env["VIBE_FIXTURE_REPLAY_ONLY"];
    agentEnv.OPENROUTER_API_KEY = "stub-only";
    restoreProviders = mockV1Providers();
    alice = await createE2ECreditUser("v1-embed-alice", 300);
    free = await createE2ECreditUser("v1-embed-free", 0);
    const created = await sendTestRequest({
      endpoint: apiKeysEndpoints.POST,
      data: { name: "embeddings", acceptProviderPolicies: true },
      user: alice.user,
      toolExecutionContext: undefined,
    });
    expect(created.success, JSON.stringify(created)).toBe(true);
    aliceKey = created.success ? created.data.key : "";
    const generated = generateApiKey();
    await db.insert(userApiKeys).values({
      userId: free.user.id,
      name: "legacy",
      keyPrefix: generated.keyPrefix,
      hashedKey: generated.hashedKey,
    });
    freeKey = generated.plaintext;
  }, 60_000);

  afterAll(async () => {
    try {
      await alice?.remove();
      await free?.remove();
    } finally {
      restoreProviders?.();
      agentEnv.OPENROUTER_API_KEY = originalOpenRouterKey;
      if (originalReplayOnly !== undefined) {
        process.env["VIBE_FIXTURE_REPLAY_ONLY"] = originalReplayOnly;
      }
    }
  }, 60_000);

  it("401 without a key, 402 for an account that never paid", async () => {
    const anon = await call(undefined, { model: "bge-m3", input: "x" });
    expect(anon.status).toBe(401);
    expect(errorSchema.parse(await anon.json()).error.code).toBe(
      "missing_api_key",
    );
    const unpaid = await call(freeKey, { model: "bge-m3", input: "x" });
    expect(unpaid.status).toBe(402);
    expect(errorSchema.parse(await unpaid.json()).error.code).toBe(
      "paid_plan_required",
    );
  });

  it("404 for an unknown model, 400 for too many dimensions, nothing charged", async () => {
    const since = new Date();
    const upstream = stubUpstream((body) => vectorsFor(body.input));
    try {
      const unknown = await call(aliceKey, { model: "nope-embed", input: "x" });
      expect(unknown.status).toBe(404);
      expect(errorSchema.parse(await unknown.json()).error.code).toBe(
        "model_not_found",
      );
      const dims = await call(aliceKey, {
        model: "bge-m3",
        input: "x",
        dimensions: 4096,
      });
      expect(dims.status).toBe(400);
      expect(upstream.calls()).toBe(0);
    } finally {
      upstream.restore();
    }
    expect(await chargedSince(alice.user, since)).toEqual([]);
  });

  it("embeds a batch in input order and bills the provider's real cost", async () => {
    const since = new Date();
    const upstream = stubUpstream((body) => {
      expect(body.model).toBe("openai/text-embedding-3-small");
      return vectorsFor(body.input, 0.0004);
    });
    let response: Response;
    try {
      response = await call(aliceKey, {
        model: "text-embedding-3-small",
        input: ["first", "second"],
      });
    } finally {
      upstream.restore();
    }
    expect(response.status).toBe(200);
    const body = listSchema.parse(await response.json());
    expect(body.model).toBe("openai/text-embedding-3-small");
    expect(body.data.map((d) => d.index)).toEqual([0, 1]);
    expect(body.data[0]?.embedding).toEqual([0.125, -0.5, 0.25]);
    expect(body.usage.prompt_tokens).toBe(14);
    const expected = listedCostToCredits(0.0004, ApiProvider.OPENROUTER);
    expect(body.credits_charged).toBe(expected);
    expect(response.headers.get("X-Credits-Charged")).toBe(String(expected));
    const rows = await chargedSince(alice.user, since);
    const debited = rows
      .filter((row) => row.amount < 0)
      .reduce((sum, row) => sum - row.amount, 0);
    expect(Math.round(debited * 100) / 100).toBe(expected);
    expect(rows.every((row) => row.feature === V1_EMBEDDINGS_ALIAS)).toBe(true);
    expect(
      rows.every((row) => row.modelId === "openai/text-embedding-3-small"),
    ).toBe(true);
    expect(
      rows.every(
        (row) =>
          row.metadata !== null &&
          "apiProvider" in row.metadata &&
          row.metadata.apiProvider === ApiProvider.OPENROUTER,
      ),
    ).toBe(true);
    const recordedUsd = rows.reduce(
      (sum, row) =>
        sum +
        (row.metadata !== null &&
        "upstreamCostUsd" in row.metadata &&
        typeof row.metadata.upstreamCostUsd === "number"
          ? row.metadata.upstreamCostUsd
          : 0),
      0,
    );
    expect(recordedUsd).toBeCloseTo(0.0004, 12);
  });

  it("answers base64 when asked", async () => {
    const upstream = stubUpstream((body) => vectorsFor(body.input));
    let response: Response;
    try {
      response = await call(aliceKey, {
        model: "bge-m3",
        input: "single",
        encoding_format: "base64",
      });
    } finally {
      upstream.restore();
    }
    const body = listSchema.parse(await response.json());
    expect(body.data[0]?.embedding).toBe(embeddingToBase64([0.125, -0.5, 0.25]));
  });

  it("passes a provider rejection through as 400 and bills nothing", async () => {
    const since = new Date();
    const upstream = stubUpstream(() =>
      Response.json(
        { error: { message: "input is not valid", code: 400 } },
        { status: 400 },
      ),
    );
    let response: Response;
    try {
      response = await call(aliceKey, { model: "bge-m3", input: "x" });
    } finally {
      upstream.restore();
    }
    expect(response.status).toBe(400);
    expect(errorSchema.parse(await response.json()).error.message).toContain(
      "input is not valid",
    );
    expect(await chargedSince(alice.user, since)).toEqual([]);
  });

  it("GET /v1/models lists embedding models for OpenAI clients only", async () => {
    const modelsSchema = z.object({
      data: z.array(z.object({ id: z.string(), modality: z.string() })),
    });
    const request = (headers: Record<string, string>): Request =>
      new Request("http://localhost/api/en-US/v1/models", {
        headers: { Authorization: `Bearer ${aliceKey}`, ...headers },
      });
    const user = async (req: Request): Promise<JwtPrivatePayloadType | JWTPublicPayloadType> => {
      const auth = await ApiKeyAuth.authenticateRequest(req, defaultLocale, logger);
      return auth?.success ? auth.data : anonymous();
    };
    const openAiReq = request({});
    const openAi = modelsSchema.parse(
      await (
        await V1ModelsRepository.list(await user(openAiReq), openAiReq, defaultLocale, t, logger)
      ).response.json(),
    );
    const embedding = openAi.data.filter((m) => m.modality === "embedding");
    expect(embedding.map((m) => m.id)).toContain("openai/text-embedding-3-small");
    const anthropicReq = request({ "anthropic-version": "2023-06-01" });
    const anthropic = modelsSchema.parse(
      await (
        await V1ModelsRepository.list(await user(anthropicReq), anthropicReq, defaultLocale, t, logger)
      ).response.json(),
    );
    expect(anthropic.data.some((m) => m.modality === "embedding")).toBe(false);
  });
});
