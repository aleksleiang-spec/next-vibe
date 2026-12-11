/**
 * OpenAI-compatible API: key lifecycle, key auth, models, billing, 402,
 * streaming, ownership isolation. Inference goes through an injected fake
 * runner (no provider call, no real spend); everything else - keys, auth,
 * model resolution, credit pre-flight and deduction - is the real code on the
 * real DB.
 */

import { APICallError } from "ai";
import { eq } from "drizzle-orm";
import {
  createE2ECreditUser,
  drainCredits,
  type E2ECreditUser,
} from "next-vibe/agent/ai-stream/testing/e2e-credit-user";
import { getEnvAvailability } from "next-vibe/agent/env-availability";
import { isUncensoredContent } from "next-vibe/agent/models/uncensored-consent/constants";
import uncensoredConsentEndpoints from "next-vibe/agent/models/uncensored-consent/definition";
import { rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import type {
  JwtPrivatePayloadType,
  JWTPublicPayloadType,
} from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { users } from "next-vibe/identity/user/db";
import { createEndpointLogger } from "next-vibe/logger/server";
import { sendTestRequest } from "next-vibe/tooling/testing/testing-suite/send-test-request";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import revokeEndpoints from "@/api-keys/[id]/definition";
import { API_UNLOCK_PATH, getApiAccessPrices } from "@/api-keys/access";
import { ApiKeyAuth } from "@/api-keys/auth";
import { userApiKeys } from "@/api-keys/db";
import apiKeysEndpoints from "@/api-keys/definition";
import { apiKeysEnv } from "@/api-keys/env";
import {
  findActiveKey,
  generateApiKey,
  getActiveStreamCount,
  hashApiKey,
  resetRateLimit,
} from "@/api-keys/keys";
import { resetPaidCache } from "@/api-keys/paid";
import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";
import { CreditRepository } from "@/credits/repository";

import type { V1ChatCompletionsPostRequestOutput } from "./chat/completions/definition";
import { V1ChatCompletionsRepository } from "./chat/completions/repository";
import { scopedTranslation } from "./i18n";
import { V1ModelsRepository } from "./models/repository";
import type { InferenceRequest, InferenceRunner } from "./shared/inference";
import { listUserChatModels } from "./shared/models";
import { mockV1Providers } from "./test-providers";

const logger = createEndpointLogger(false, defaultLocale);
const { t } = scopedTranslation.scopedT(defaultLocale);
const { t: creditsT } = creditsScopedTranslation.scopedT(defaultLocale);

const fakeRunner: InferenceRunner = {
  generate: () =>
    Promise.resolve({
      text: "Hello from the fake model",
      toolCalls: [],
      parts: [{ type: "text", text: "Hello from the fake model" }],
      finishReason: "stop",
      usage: { inputTokens: 20_000, outputTokens: 2_000, cachedInputTokens: 0, reasoningTokens: 0 },
    }),
  async *stream() {
    yield { type: "text", text: "Hello " };
    yield { type: "text", text: "stream" };
    yield {
      type: "finish",
      finishReason: "stop",
      usage: { inputTokens: 20_000, outputTokens: 2_000, cachedInputTokens: 0, reasoningTokens: 0 },
    };
  },
};

function v1Request(
  path: string,
  bearer: string | undefined,
  body?: string,
): Request {
  return new Request(`http://localhost/api/en-US/v1${path}`, {
    method: body ? "POST" : "GET",
    headers: {
      ...(bearer ? { Authorization: `Bearer ${bearer}` } : {}),
      "Content-Type": "application/json",
    },
    body,
  });
}

async function createKey(user: JwtPrivatePayloadType, name: string): Promise<{ id: string; key: string }> {
  const res = await sendTestRequest({
    endpoint: apiKeysEndpoints.POST,
    data: { name, acceptProviderPolicies: true },
    user,
    toolExecutionContext: undefined,
  });
  expect(res.success, JSON.stringify(res)).toBe(true);
  if (!res.success) {
    return { id: "", key: "" };
  }
  return { id: res.data.id, key: res.data.key };
}

/** Resolve the key's user the way the auth layer does on a /v1 request. */
async function authed(request: Request): Promise<JwtPrivatePayloadType | undefined> {
  const auth = await ApiKeyAuth.authenticateRequest(request, defaultLocale, logger);
  if (!auth?.success || auth.data.isPublic) {
    return undefined;
  }
  return auth.data;
}

async function balanceOf(user: JwtPrivatePayloadType): Promise<number> {
  const res = await CreditRepository.getCreditBalanceForUser(user, defaultLocale, logger, creditsT);
  return res.success ? res.data.total : -1;
}

async function completionsCall(
  bearer: string,
  body: Partial<V1ChatCompletionsPostRequestOutput> & { model: string },
  runner: InferenceRunner = fakeRunner,
): Promise<Response> {
  const request = v1Request("/chat/completions", bearer, JSON.stringify(body));
  const user = (await authed(request)) ?? ApiKeyAuthAnonymous();
  const out = await V1ChatCompletionsRepository.complete({
    data: {
      ...body,
      messages: body.messages ?? [{ role: "user", content: "hi" }],
    },
    user,
    locale: defaultLocale,
    logger,
    request,
    t,
    toolExecutionContext: rootlessToolExecutionContext(),
    runner,
  });
  return out.response;
}

/** The 402 paid_plan_required message names the fix: any plan, its entry price, absolute buy URL. */
function expectPaidGuidance(message: string): void {
  const { subPrice } = getApiAccessPrices(defaultLocale);
  expect(message).toContain(`any purchase, from ${subPrice} a month`);
  expect(message).toContain(`http://localhost/${defaultLocale}/${API_UNLOCK_PATH}`);
}

function ApiKeyAuthAnonymous(): JWTPublicPayloadType {
  return { isPublic: true, leadId: "", roles: [UserPermissionRole.PUBLIC] };
}

describe("OpenAI-compatible API", () => {
  let alice: E2ECreditUser;
  let bob: E2ECreditUser;
  let modelId = "";
  let toolModelId = "";
  let uncensoredModelId = "";
  let free: E2ECreditUser;
  let restoreProviders: (() => void) | undefined;

  beforeAll(async () => {
    restoreProviders = mockV1Providers({ uncensoredAI: true });
    alice = await createE2ECreditUser("v1-api-alice", 500);
    bob = await createE2ECreditUser("v1-api-bob", 500);
    const models = listUserChatModels(alice.user, await getEnvAvailability());
    // Uncensored models need the account's 18+ consent (own describe below).
    const ungated = models.filter((m) => !isUncensoredContent(m.content));
    modelId = ungated[0]?.id ?? "";
    toolModelId = ungated.find((m) => m.supportsTools)?.id ?? "";
    uncensoredModelId =
      models.find((m) => isUncensoredContent(m.content))?.id ?? "";
    free = await createE2ECreditUser("v1-api-free", 0);
  }, 60_000);

  afterAll(async () => {
    restoreProviders?.();
    await alice?.remove();
    await bob?.remove();
    await free?.remove();
  }, 60_000);

  it("a model is servable in this environment", () => {
    expect(modelId).not.toBe("");
    expect(toolModelId).not.toBe("");
    expect(uncensoredModelId).not.toBe("");
  });

  describe("key lifecycle", () => {
    it("creates a key, shows plaintext once, stores only the hash", async () => {
      const { id, key } = await createKey(alice.user, "lifecycle");
      expect(key.startsWith("sk-unb-")).toBe(true);
      const [row] = await db.select().from(userApiKeys).where(eq(userApiKeys.id, id));
      expect(row?.hashedKey).toBe(hashApiKey(key));
      expect(JSON.stringify(row)).not.toContain(key);
      expect(row?.keyPrefix).toBe(key.slice(0, row?.keyPrefix.length ?? 0));

      const list = await sendTestRequest({
        endpoint: apiKeysEndpoints.GET,
        user: alice.user,
        toolExecutionContext: undefined,
      });
      expect(list.success).toBe(true);
      if (!list.success) {
        return;
      }
      const listed = list.data.keys.find((k) => k.id === id);
      expect(listed?.keyPrefix).toBe(row?.keyPrefix);
      expect(JSON.stringify(list.data)).not.toContain(key);
      expect(JSON.stringify(list.data)).not.toContain(row?.hashedKey ?? "x");
      expect(list.data.baseUrl.endsWith("/v1")).toBe(true);
    });

    it("revoke disables the key", async () => {
      const { id, key } = await createKey(alice.user, "to-revoke");
      expect(await findActiveKey(key)).toBeDefined();
      const res = await sendTestRequest({
        endpoint: revokeEndpoints.DELETE,
        data: {},
        urlPathParams: { id },
        user: alice.user,
        toolExecutionContext: undefined,
      });
      expect(res.success).toBe(true);
      expect(await findActiveKey(key)).toBeUndefined();
      expect(await authed(v1Request("/models", key))).toBeUndefined();
    });

    it("ownership: another user cannot revoke or see the key", async () => {
      const { id } = await createKey(alice.user, "alice-private");
      const revoke = await sendTestRequest({
        endpoint: revokeEndpoints.DELETE,
        data: {},
        urlPathParams: { id },
        user: bob.user,
        toolExecutionContext: undefined,
      });
      expect(revoke.success).toBe(false);
      const list = await sendTestRequest({
        endpoint: apiKeysEndpoints.GET,
        user: bob.user,
        toolExecutionContext: undefined,
      });
      expect(list.success && list.data.keys.some((k) => k.id === id)).toBe(false);
    });
  });

  describe("key auth", () => {
    it("accepts a valid key and resolves the owner", async () => {
      const { key } = await createKey(alice.user, "auth-ok");
      const user = await authed(v1Request("/models", key));
      expect(user?.id).toBe(alice.user.id);
    });

    it("rejects invalid / missing keys and ignores non-/v1 paths", async () => {
      expect(await authed(v1Request("/models", "sk-unb-not-a-real-key"))).toBeUndefined();
      expect(await authed(v1Request("/models", undefined))).toBeUndefined();
      const { key } = await createKey(alice.user, "scope");
      const other = new Request("http://localhost/api/en-US/user/private/me", {
        headers: { Authorization: `Bearer ${key}` },
      });
      // A key is NOT a session: it never authenticates outside /v1.
      expect(
        await ApiKeyAuth.authenticateRequest(other, defaultLocale, logger),
      ).toBeUndefined();
    });
  });

  describe("suspended accounts", () => {
    it("a banned account's key stops resolving, unbanning brings it back", async () => {
      const { key } = await createKey(bob.user, "suspend");
      expect(await findActiveKey(key)).toBeDefined();
      await db.update(users).set({ isBanned: true }).where(eq(users.id, bob.user.id));
      try {
        expect(await findActiveKey(key)).toBeUndefined();
        expect(await authed(v1Request("/models", key))).toBeUndefined();
      } finally {
        await db.update(users).set({ isBanned: false }).where(eq(users.id, bob.user.id));
      }
      expect(await findActiveKey(key)).toBeDefined();
    });
  });

  describe("GET /v1/models", () => {
    it("lists the user's models in OpenAI shape", async () => {
      const { key } = await createKey(alice.user, "models");
      const request = v1Request("/models", key);
      const user = await authed(request);
      const out = await V1ModelsRepository.list(user ?? ApiKeyAuthAnonymous(), request, defaultLocale, t, logger);
      expect(out.response.status).toBe(200);
      const body = (await out.response.json()) as {
        object: string;
        data: Array<{ id: string; object: string }>;
      };
      expect(body.object).toBe("list");
      expect(body.data.length).toBeGreaterThan(0);
      expect(body.data.every((m) => m.object === "model")).toBe(true);
      expect(body.data.some((m) => m.id === modelId)).toBe(true);
      // One entry per id, even when a model has several provider routes.
      const ids = body.data.map((m) => m.id);
      expect(new Set(ids).size).toBe(ids.length);
    });

    it("401 with OpenAI error body for a bad key", async () => {
      const request = v1Request("/models", "sk-unb-bad");
      const out = await V1ModelsRepository.list(ApiKeyAuthAnonymous(), request, defaultLocale, t, logger);
      expect(out.response.status).toBe(401);
      const body = (await out.response.json()) as { error: { code: string; type: string } };
      expect(body.error.code).toBe("invalid_api_key");
      expect(body.error.type).toBe("authentication_error");
    });

    it("503 + Retry-After (never 401) when the key lookup fails", async () => {
      const { key } = await createKey(alice.user, "lookup-timeout");
      const request = v1Request("/models", key);
      const auth = await ApiKeyAuth.authenticateRequest(
        request,
        defaultLocale,
        logger,
        () => Promise.reject(new Error("timeout exceeded when trying to connect")),
      );
      expect(auth?.success && auth.data.isPublic).toBe(true);
      const out = await V1ModelsRepository.list(ApiKeyAuthAnonymous(), request, defaultLocale, t, logger);
      expect(out.response.status).toBe(503);
      expect(out.response.headers.get("Retry-After")).toBe("5");
      const body = (await out.response.json()) as { error: { code: string; type: string } };
      expect(body.error.code).toBe("auth_unavailable");
      expect(body.error.type).toBe("server_error");

      // Same key, DB healthy again: authenticates normally.
      const retry = v1Request("/models", key);
      expect((await authed(retry))?.id).toBe(alice.user.id);
    });

    it("503 when the gate's own lookup fails (auth layer skipped)", async () => {
      const request = v1Request("/models", "sk-unb-anything");
      const resolution = await ApiKeyAuth.keyForRequest(request, logger, () =>
        Promise.reject(new Error("canceling statement due to statement timeout")),
      );
      expect(resolution.status).toBe("unavailable");
      const out = await V1ModelsRepository.list(ApiKeyAuthAnonymous(), request, defaultLocale, t, logger);
      expect(out.response.status).toBe(503);
    });
  });

  describe("POST /v1/chat/completions", () => {
    it("runs, bills and returns the OpenAI shape", async () => {
      const { key } = await createKey(alice.user, "chat");
      const before = await balanceOf(alice.user);
      const res = await completionsCall(key, { model: modelId });
      expect(res.status).toBe(200);
      const body = (await res.json()) as {
        object: string;
        model: string;
        choices: Array<{ message: { role: string; content: string }; finish_reason: string }>;
        usage: { prompt_tokens: number; completion_tokens: number; total_tokens: number; credits_charged: number };
      };
      expect(body.object).toBe("chat.completion");
      expect(body.model).toBe(modelId);
      expect(body.choices[0]?.message).toEqual({ role: "assistant", content: "Hello from the fake model" });
      expect(body.choices[0]?.finish_reason).toBe("stop");
      expect(body.usage.total_tokens).toBe(22_000);
      expect(body.usage.credits_charged).toBeGreaterThan(0);
      const after = await balanceOf(alice.user);
      expect(before - after).toBeGreaterThan(0);
      expect(before - after).toBeCloseTo(body.usage.credits_charged, 1);
    });

    it("streams OpenAI SSE chunks, ends with [DONE] and bills", async () => {
      const { key } = await createKey(alice.user, "stream");
      const before = await balanceOf(alice.user);
      const res = await completionsCall(key, { model: modelId, stream: true });
      expect(res.headers.get("content-type")).toContain("text/event-stream");
      const text = await res.text();
      const events = text.split("\n\n").filter((e) => e.startsWith("data: "));
      expect(events.at(-1)).toBe("data: [DONE]");
      const chunks = events
        .slice(0, -1)
        .map((e) => JSON.parse(e.slice(6)) as { object: string; choices: Array<{ delta: { content?: string }; finish_reason: string | null }> });
      expect(chunks.every((c) => c.object === "chat.completion.chunk")).toBe(true);
      expect(chunks.map((c) => c.choices[0]?.delta.content ?? "").join("")).toBe("Hello stream");
      expect(chunks.at(-1)?.choices[0]?.finish_reason).toBe("stop");
      expect(before - (await balanceOf(alice.user))).toBeGreaterThan(0);
    });

    it("404 model_not_found for an unknown model (no charge)", async () => {
      const { key } = await createKey(alice.user, "nomodel");
      const before = await balanceOf(alice.user);
      const res = await completionsCall(key, { model: "definitely-not-a-model" });
      expect(res.status).toBe(404);
      const body = (await res.json()) as { error: { code: string } };
      expect(body.error.code).toBe("model_not_found");
      expect(await balanceOf(alice.user)).toBe(before);
    });

    it("401 without a valid key", async () => {
      const res = await completionsCall("sk-unb-nope", { model: modelId });
      expect(res.status).toBe(401);
    });

    it("does not throttle paying keys at legacy 60/min; enforces high burst ceiling via env", async () => {
      const { id, key } = await createKey(alice.user, "ratelimit");
      // Simulate a legacy DB key row that still has rate_limit_per_minute = 60.
      await db
        .update(userApiKeys)
        .set({ rateLimitPerMinute: 60 })
        .where(eq(userApiKeys.id, id));
      resetRateLimit(id);
      const prevBurst = apiKeysEnv.API_KEY_BURST_LIMIT_PER_MINUTE;
      try {
        // With the default burst ceiling (1,200/min), a legacy 60 row still passes freely.
        expect((await completionsCall(key, { model: modelId })).status).toBe(200);
        // Lowering the env abuse burst ceiling triggers 429 + Retry-After.
        apiKeysEnv.API_KEY_BURST_LIMIT_PER_MINUTE = 1;
        await db
          .update(userApiKeys)
          .set({ rateLimitPerMinute: 1 })
          .where(eq(userApiKeys.id, id));
        resetRateLimit(id);
        expect((await completionsCall(key, { model: modelId })).status).toBe(200);
        const limited = await completionsCall(key, { model: modelId });
        expect(limited.status).toBe(429);
        expect(limited.headers.get("retry-after")).not.toBeNull();
      } finally {
        apiKeysEnv.API_KEY_BURST_LIMIT_PER_MINUTE = prevBurst;
        resetRateLimit(id);
      }
    });

    it("429 + Retry-After when concurrent stream abuse cap is reached, then frees on close", async () => {
      const { id, key } = await createKey(alice.user, "stream-cap");
      resetRateLimit(id);
      const prevCap = apiKeysEnv.API_KEY_MAX_CONCURRENT_STREAMS;
      let releaseFirst: (() => void) | undefined;
      const holdOpen = new Promise<void>((resolve) => {
        releaseFirst = resolve;
      });
      const heldRunner: InferenceRunner = {
        generate: fakeRunner.generate,
        async *stream() {
          yield { type: "text", text: "first " };
          await holdOpen;
          yield { type: "text", text: "done" };
          yield {
            type: "finish",
            finishReason: "stop",
            usage: {
              inputTokens: 1_000,
              outputTokens: 100,
              cachedInputTokens: 0,
              reasoningTokens: 0,
            },
          };
        },
      };
      try {
        apiKeysEnv.API_KEY_MAX_CONCURRENT_STREAMS = 1;
        const firstRes = await completionsCall(
          key,
          { model: modelId, stream: true },
          heldRunner,
        );
        expect(firstRes.status).toBe(200);
        expect(getActiveStreamCount(id)).toBe(1);

        // Second concurrent stream hits the per-key concurrency cap.
        const secondRes = await completionsCall(
          key,
          { model: modelId, stream: true },
          heldRunner,
        );
        expect(secondRes.status).toBe(429);
        expect(secondRes.headers.get("retry-after")).not.toBeNull();

        // Finish the first stream; the slot is released.
        releaseFirst?.();
        await firstRes.text();
        expect(getActiveStreamCount(id)).toBe(0);

        const afterRes = await completionsCall(key, {
          model: modelId,
          stream: true,
        });
        expect(afterRes.status).toBe(200);
        await afterRes.text();
        expect(getActiveStreamCount(id)).toBe(0);
      } finally {
        releaseFirst?.();
        apiKeysEnv.API_KEY_MAX_CONCURRENT_STREAMS = prevCap;
        resetRateLimit(id);
      }
    });

    it("passes through upstream provider 429 with Retry-After (non-stream and stream)", async () => {
      const { id, key } = await createKey(alice.user, "upstream-429");
      const before = await balanceOf(alice.user);
      const provider429 = new APICallError({
        message: "Provider rate limit exceeded",
        url: "https://provider.example/v1/chat/completions",
        requestBodyValues: {},
        statusCode: 429,
        responseHeaders: { "retry-after": "23" },
      });
      const rateLimitedRunner: InferenceRunner = {
        generate: () => Promise.reject(provider429),
        // eslint-disable-next-line require-yield -- Immediately throws upstream 429 before emitting chunks
        async *stream() {
          throw provider429;
        },
      };

      const nonStream = await completionsCall(
        key,
        { model: modelId },
        rateLimitedRunner,
      );
      expect(nonStream.status).toBe(429);
      expect(nonStream.headers.get("retry-after")).toBe("23");
      const nonStreamBody = (await nonStream.json()) as {
        error: { type: string; code: string };
      };
      expect(nonStreamBody.error.type).toBe("rate_limit_error");
      expect(nonStreamBody.error.code).toBe("rate_limit_exceeded");

      const streamRes = await completionsCall(
        key,
        { model: modelId, stream: true },
        rateLimitedRunner,
      );
      expect(streamRes.status).toBe(429);
      expect(streamRes.headers.get("retry-after")).toBe("23");
      expect(getActiveStreamCount(id)).toBe(0);
      // Nothing charged on upstream 429.
      expect(await balanceOf(alice.user)).toBe(before);
    });

    it("402 insufficient_credits when the account is empty", async () => {
      const { key } = await createKey(bob.user, "broke");
      await drainCredits(bob.user);
      const res = await completionsCall(key, { model: modelId });
      expect(res.status).toBe(402);
      const body = (await res.json()) as { error: { code: string; type: string } };
      expect(body.error.code).toBe("insufficient_credits");
      expect(body.error.type).toBe("insufficient_quota");
    });
  });

  describe("paid-plan gate", () => {
    it("a free-tier account cannot create a key: 402 says what to buy and where", async () => {
      resetPaidCache(free.user.id);
      const list = await sendTestRequest({
        endpoint: apiKeysEndpoints.GET,
        user: free.user,
        toolExecutionContext: undefined,
      });
      expect(list.success && list.data.isPaid).toBe(false);
      const res = await sendTestRequest({
        endpoint: apiKeysEndpoints.POST,
        data: { name: "ready", acceptProviderPolicies: true },
        user: free.user,
        toolExecutionContext: undefined,
      });
      expect(res.success).toBe(false);
      if (!res.success) {
        const { subPrice } = getApiAccessPrices(defaultLocale);
        expect(res.message).toContain(`any purchase, from ${subPrice} a month`);
        expect(res.message).toContain(`/${defaultLocale}/${API_UNLOCK_PATH}`);
      }
    });

    it("a free-tier key gets 402 paid_plan_required with what to buy and where", async () => {
      const generated = generateApiKey();
      await db.insert(userApiKeys).values({
        userId: free.user.id,
        name: "legacy",
        keyPrefix: generated.keyPrefix,
        hashedKey: generated.hashedKey,
      });
      resetPaidCache(free.user.id);
      const res = await completionsCall(generated.plaintext, { model: modelId });
      expect(res.status).toBe(402);
      const body = (await res.json()) as { error: { code: string; type: string; message: string } };
      expect(body.error.code).toBe("paid_plan_required");
      expect(body.error.type).toBe("insufficient_quota");
      expectPaidGuidance(body.error.message);
      const request = v1Request("/models", generated.plaintext);
      const models = await V1ModelsRepository.list((await authed(request)) ?? ApiKeyAuthAnonymous(), request, defaultLocale, t, logger);
      expect(models.response.status).toBe(402);
      const modelsBody = (await models.response.json()) as { error: { code: string; message: string } };
      expect(modelsBody.error.code).toBe("paid_plan_required");
      expectPaidGuidance(modelsBody.error.message);
    });

    it("a user with purchased credits is paid", async () => {
      resetPaidCache(alice.user.id);
      const list = await sendTestRequest({
        endpoint: apiKeysEndpoints.GET,
        user: alice.user,
        toolExecutionContext: undefined,
      });
      expect(list.success && list.data.isPaid).toBe(true);
    });
  });

  describe("tools / function calling", () => {
    const weatherTool = {
      type: "function" as const,
      function: {
        name: "get_weather",
        description: "Weather for a city",
        parameters: {
          type: "object",
          properties: { city: { type: "string" } },
          required: ["city"],
        },
      },
    };
    let captured: InferenceRequest | undefined;
    // Read through a getter: TS narrows a closure-assigned `let` to never.
    const capturedRequest = (): InferenceRequest | undefined => captured;
    const toolRunner: InferenceRunner = {
      generate: (request) => {
        captured = request;
        return Promise.resolve({
          text: "",
          toolCalls: [{ id: "call_1", name: "get_weather", arguments: '{"city":"Berlin"}' }],
          parts: [{ type: "tool-call", id: "call_1", name: "get_weather", arguments: '{"city":"Berlin"}' }],
          finishReason: "tool_calls",
          usage: { inputTokens: 100, outputTokens: 20, cachedInputTokens: 0, reasoningTokens: 0 },
        });
      },
      async *stream(request) {
        captured = request;
        yield { type: "tool-call-start", id: "call_1", name: "get_weather" };
        yield { type: "tool-call-delta", id: "call_1", argumentsDelta: '{"city":' };
        yield { type: "tool-call-delta", id: "call_1", argumentsDelta: '"Berlin"}' };
        yield {
          type: "finish",
          finishReason: "tool_calls",
          usage: { inputTokens: 100, outputTokens: 20, cachedInputTokens: 0, reasoningTokens: 0 },
        };
      },
    };

    it("non-stream: passes tools through and returns OpenAI tool_calls", async () => {
      const { key } = await createKey(alice.user, "tools");
      captured = undefined;
      const res = await completionsCall(
        key,
        { model: toolModelId, tools: [weatherTool], tool_choice: "required" },
        toolRunner,
      );
      expect(res.status).toBe(200);
      const body = (await res.json()) as {
        choices: Array<{
          message: { content: string | null; tool_calls: Array<{ id: string; type: string; function: { name: string; arguments: string } }> };
          finish_reason: string;
        }>;
      };
      expect(body.choices[0]?.finish_reason).toBe("tool_calls");
      expect(body.choices[0]?.message.content).toBeNull();
      expect(body.choices[0]?.message.tool_calls).toEqual([
        { id: "call_1", type: "function", function: { name: "get_weather", arguments: '{"city":"Berlin"}' } },
      ]);
      expect(capturedRequest()?.tools?.[0]?.name).toBe("get_weather");
      expect(capturedRequest()?.toolChoice).toBe("required");
    });

    it("stream: emits tool_calls deltas by index and finishes with tool_calls", async () => {
      const { key } = await createKey(alice.user, "tools-stream");
      const res = await completionsCall(
        key,
        { model: toolModelId, tools: [weatherTool], stream: true },
        toolRunner,
      );
      const text = await res.text();
      const chunks = text
        .split("\n\n")
        .filter((e) => e.startsWith("data: ") && !e.includes("[DONE]"))
        .map(
          (e) =>
            JSON.parse(e.slice(6)) as {
              choices: Array<{
                delta: { tool_calls?: Array<{ index: number; id?: string; function: { name?: string; arguments: string } }> };
                finish_reason: string | null;
              }>;
            },
        );
      const calls = chunks.flatMap((c) => c.choices[0]?.delta.tool_calls ?? []);
      expect(calls[0]).toMatchObject({ index: 0, id: "call_1", function: { name: "get_weather" } });
      expect(calls.map((c) => c.function.arguments).join("")).toBe('{"city":"Berlin"}');
      expect(calls.every((c) => c.index === 0)).toBe(true);
      expect(chunks.at(-1)?.choices[0]?.finish_reason).toBe("tool_calls");
    });

    it("maps assistant tool_calls + tool results back into the model messages", async () => {
      const { key } = await createKey(alice.user, "tools-roundtrip");
      captured = undefined;
      const res = await completionsCall(
        key,
        {
          model: toolModelId,
          tools: [weatherTool],
          messages: [
            { role: "user", content: "Weather in Berlin?" },
            {
              role: "assistant",
              content: null,
              tool_calls: [{ id: "call_1", type: "function", function: { name: "get_weather", arguments: '{"city":"Berlin"}' } }],
            },
            { role: "tool", tool_call_id: "call_1", content: "18C, cloudy" },
          ],
        },
        fakeRunner,
      );
      expect(res.status).toBe(200);
      // fakeRunner does not capture; run again through toolRunner to inspect messages
      await completionsCall(
        key,
        {
          model: toolModelId,
          tools: [weatherTool],
          messages: [
            { role: "user", content: "Weather in Berlin?" },
            {
              role: "assistant",
              content: null,
              tool_calls: [{ id: "call_1", type: "function", function: { name: "get_weather", arguments: '{"city":"Berlin"}' } }],
            },
            { role: "tool", tool_call_id: "call_1", content: "18C, cloudy" },
          ],
        },
        toolRunner,
      );
      const messages = capturedRequest()?.messages ?? [];
      expect(messages[1]).toMatchObject({
        role: "assistant",
        content: [{ type: "tool-call", toolCallId: "call_1", toolName: "get_weather", input: { city: "Berlin" } }],
      });
      expect(messages[2]).toMatchObject({
        role: "tool",
        content: [{ type: "tool-result", toolCallId: "call_1", toolName: "get_weather", output: { type: "text", value: "18C, cloudy" } }],
      });
    });

    it("400 for a tool_choice that names an undeclared function", async () => {
      const { key } = await createKey(alice.user, "tools-badchoice");
      const res = await completionsCall(
        key,
        { model: toolModelId, tools: [weatherTool], tool_choice: { type: "function", function: { name: "nope" } } },
        toolRunner,
      );
      expect(res.status).toBe(400);
      const body = (await res.json()) as { error: { param: string } };
      expect(body.error.param).toBe("tool_choice");
    });

    it("400 for a tool message without tool_call_id", async () => {
      const { key } = await createKey(alice.user, "tools-noid");
      const res = await completionsCall(key, {
        model: toolModelId,
        messages: [{ role: "tool", content: "x" }],
      });
      expect(res.status).toBe(400);
    });
  });
  describe("uncensored-model consent", () => {
    it("403 uncensored_consent_required until the account consents, then 200", async () => {
      const { key } = await createKey(alice.user, "uncensored-consent");
      const refused = await completionsCall(key, { model: uncensoredModelId });
      expect(refused.status).toBe(403);
      const body = (await refused.json()) as {
        error: { type: string; code: string; param: string; message: string };
      };
      expect(body.error.type).toBe("permission_error");
      expect(body.error.code).toBe("uncensored_consent_required");
      expect(body.error.param).toBe("model");
      expect(body.error.message.length).toBeGreaterThan(20);
      // Refused before inference: nothing charged.
      const before = await balanceOf(alice.user);

      const agreed = await sendTestRequest({
        endpoint: uncensoredConsentEndpoints.POST,
        data: { confirm: true },
        user: alice.user,
        toolExecutionContext: undefined,
      });
      expect(agreed.success, JSON.stringify(agreed)).toBe(true);
      expect(await balanceOf(alice.user)).toBe(before);

      const ok = await completionsCall(key, { model: uncensoredModelId });
      expect(ok.status).toBe(200);

      // Withdrawn consent locks it again.
      const withdrawn = await sendTestRequest({
        endpoint: uncensoredConsentEndpoints.DELETE,
        user: alice.user,
        toolExecutionContext: undefined,
      });
      expect(withdrawn.success).toBe(true);
      expect((await completionsCall(key, { model: uncensoredModelId })).status).toBe(403);
    });

    it("mainstream models never need consent", async () => {
      const { key } = await createKey(alice.user, "no-consent-needed");
      expect((await completionsCall(key, { model: modelId })).status).toBe(200);
    });
  });
});
