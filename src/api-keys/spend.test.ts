/**
 * Per-key monthly spend caps: period math, the 402 gate, spend recording on
 * billed calls and the cap endpoints. Inference goes through a fake runner
 * (no provider call, no real spend); keys, auth, credit pre-flight, deduction
 * and the spend counter are the real code on the real DB.
 */

import { eq } from "drizzle-orm";
import {
  createE2ECreditUser,
  type E2ECreditUser,
} from "next-vibe/agent/ai-stream/testing/e2e-credit-user";
import { getEnvAvailability } from "next-vibe/agent/env-availability";
import { isUncensoredContent } from "next-vibe/agent/models/uncensored-consent/constants";
import { rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import type {
  JwtPrivatePayloadType,
  JWTPublicPayloadType,
} from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";
import { sendTestRequest } from "next-vibe/tooling/testing/testing-suite/send-test-request";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { z } from "zod";

import { V1ChatCompletionsRepository } from "../v1/chat/completions/repository";
import { scopedTranslation as v1ScopedTranslation } from "../v1/i18n";
import { V1ModelsRepository } from "../v1/models/repository";
import type { InferenceRunner } from "../v1/shared/inference";
import { listUserChatModels } from "../v1/shared/models";
import { mockV1Providers } from "../v1/test-providers";
import keyByIdEndpoints from "./[id]/definition";
import { ApiKeyAuth } from "./auth";
import { userApiKeys } from "./db";
import apiKeysEndpoints from "./definition";
import { resetRateLimit } from "./keys";
import {
  isKeyBudgetExhausted,
  recordKeySpend,
  remainingKeyBudget,
  spendPeriodOf,
  spendPeriodResetsAt,
  spentThisPeriod,
} from "./spend";

const logger = createEndpointLogger(false, defaultLocale);
const { t } = v1ScopedTranslation.scopedT(defaultLocale);

const errorBody = z.object({
  error: z.object({ code: z.string().nullable(), message: z.string() }),
});
const completionBody = z.object({
  usage: z.object({ credits_charged: z.number() }),
});

const fakeRunner: InferenceRunner = {
  generate: () =>
    Promise.resolve({
      text: "Hello from the fake model",
      toolCalls: [],
      parts: [{ type: "text", text: "Hello from the fake model" }],
      finishReason: "stop",
      usage: {
        inputTokens: 20_000,
        outputTokens: 2_000,
        cachedInputTokens: 0,
        reasoningTokens: 0,
      },
    }),
  async *stream() {
    yield { type: "text", text: "Hello" };
    yield {
      type: "finish",
      finishReason: "stop",
      usage: {
        inputTokens: 20_000,
        outputTokens: 2_000,
        cachedInputTokens: 0,
        reasoningTokens: 0,
      },
    };
  },
};

function anonymous(): JWTPublicPayloadType {
  return { isPublic: true, leadId: "", roles: [UserPermissionRole.PUBLIC] };
}

function v1Request(path: string, bearer: string, body?: string): Request {
  return new Request(`http://localhost/api/en-US/v1${path}`, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${bearer}`,
      "Content-Type": "application/json",
    },
    body,
  });
}

async function authed(request: Request): Promise<JwtPrivatePayloadType> {
  const auth = await ApiKeyAuth.authenticateRequest(
    request,
    defaultLocale,
    logger,
  );
  if (!auth?.success || auth.data.isPublic) {
    throw new Error("key did not authenticate");
  }
  return auth.data;
}

async function complete(bearer: string, model: string): Promise<Response> {
  const request = v1Request(
    "/chat/completions",
    bearer,
    JSON.stringify({ model, messages: [{ role: "user", content: "hi" }] }),
  );
  const user = await authed(request);
  const out = await V1ChatCompletionsRepository.complete({
    data: { model, messages: [{ role: "user", content: "hi" }] },
    user,
    locale: defaultLocale,
    logger,
    request,
    t,
    toolExecutionContext: rootlessToolExecutionContext(),
    runner: fakeRunner,
  });
  return out.response;
}

async function keyRow(id: string): Promise<{
  spendPeriod: string;
  spendInPeriod: number;
  spentTotal: number;
  monthlySpendLimit: number | null;
}> {
  const [row] = await db
    .select({
      spendPeriod: userApiKeys.spendPeriod,
      spendInPeriod: userApiKeys.spendInPeriod,
      spentTotal: userApiKeys.spentTotal,
      monthlySpendLimit: userApiKeys.monthlySpendLimit,
    })
    .from(userApiKeys)
    .where(eq(userApiKeys.id, id));
  if (!row) {
    throw new Error("key row missing");
  }
  return row;
}

describe("spend period math", () => {
  const now = new Date("2026-12-31T23:59:59Z");

  it("periods are UTC calendar months and reset on the 1st", () => {
    expect(spendPeriodOf(now)).toBe("2026-12");
    expect(spendPeriodOf(new Date("2027-01-01T00:00:00Z"))).toBe("2027-01");
    expect(spendPeriodResetsAt(now).toISOString()).toBe(
      "2027-01-01T00:00:00.000Z",
    );
  });

  it("spend from an older month counts as zero", () => {
    expect(
      spentThisPeriod({ spendPeriod: "2026-11", spendInPeriod: 90 }, now),
    ).toBe(0);
    expect(
      spentThisPeriod({ spendPeriod: "2026-12", spendInPeriod: 90 }, now),
    ).toBe(90);
  });

  it("remaining budget is null without a cap and never negative", () => {
    expect(
      remainingKeyBudget(
        { monthlySpendLimit: null, spendPeriod: "2026-12", spendInPeriod: 5 },
        now,
      ),
    ).toBeNull();
    expect(
      remainingKeyBudget(
        { monthlySpendLimit: 10, spendPeriod: "2026-12", spendInPeriod: 4 },
        now,
      ),
    ).toBe(6);
    const over = {
      monthlySpendLimit: 10,
      spendPeriod: "2026-12",
      spendInPeriod: 12,
    };
    expect(remainingKeyBudget(over, now)).toBe(0);
    expect(isKeyBudgetExhausted(over, now)).toBe(true);
    expect(
      isKeyBudgetExhausted({ ...over, spendPeriod: "2026-11" }, now),
    ).toBe(false);
  });
});

describe("per-key monthly spend caps", () => {
  let carol: E2ECreditUser;
  let dave: E2ECreditUser;
  let modelId = "";
  let restoreProviders: (() => void) | undefined;

  beforeAll(async () => {
    restoreProviders = mockV1Providers({ uncensoredAI: true });
    carol = await createE2ECreditUser("api-key-spend-carol", 500);
    dave = await createE2ECreditUser("api-key-spend-dave", 500);
    const models = listUserChatModels(carol.user, await getEnvAvailability());
    modelId = models.find((m) => !isUncensoredContent(m.content))?.id ?? "";
  }, 60_000);

  afterAll(async () => {
    restoreProviders?.();
    resetRateLimit();
    await carol?.remove();
    await dave?.remove();
  }, 60_000);

  async function createKey(
    user: JwtPrivatePayloadType,
    name: string,
    monthlySpendLimit?: number,
  ): Promise<{ id: string; key: string }> {
    const res = await sendTestRequest({
      endpoint: apiKeysEndpoints.POST,
      data:
        monthlySpendLimit === undefined
          ? { name, acceptProviderPolicies: true }
          : { name, monthlySpendLimit, acceptProviderPolicies: true },
      user,
      toolExecutionContext: undefined,
    });
    expect(res.success, JSON.stringify(res)).toBe(true);
    return res.success
      ? { id: res.data.id, key: res.data.key }
      : { id: "", key: "" };
  }

  it("a model is servable in this environment", () => {
    expect(modelId).not.toBe("");
  });

  it("creates a key with a cap and lists its spend", async () => {
    const { id } = await createKey(carol.user, "capped", 250);
    expect((await keyRow(id)).monthlySpendLimit).toBe(250);
    const list = await sendTestRequest({
      endpoint: apiKeysEndpoints.GET,
      user: carol.user,
      toolExecutionContext: undefined,
    });
    expect(list.success).toBe(true);
    if (!list.success) {
      return;
    }
    const listed = list.data.keys.find((k) => k.id === id);
    expect(listed?.monthlySpendLimit).toBe(250);
    expect(listed?.spentThisMonth).toBe(0);
    expect(listed?.spentTotal).toBe(0);
    expect(new Date(list.data.spendResetsAt).getUTCDate()).toBe(1);
  });

  it("a billed call adds its charge to the key that made it", async () => {
    const { id, key } = await createKey(carol.user, "metered");
    const response = await complete(key, modelId);
    expect(response.status).toBe(200);
    const charged = completionBody.parse(await response.json()).usage
      .credits_charged;
    expect(charged).toBeGreaterThan(0);
    const row = await keyRow(id);
    expect(row.spendPeriod).toBe(spendPeriodOf());
    expect(row.spendInPeriod).toBeCloseTo(charged, 6);
    expect(row.spentTotal).toBeCloseTo(charged, 6);
  });

  it("recordKeySpend restarts the counter in a new month and keeps the total", async () => {
    const { id } = await createKey(carol.user, "rollover");
    await recordKeySpend(id, 3, logger, new Date("2026-10-15T00:00:00Z"));
    await recordKeySpend(id, 2, logger, new Date("2026-10-20T00:00:00Z"));
    expect(await keyRow(id)).toMatchObject({
      spendPeriod: "2026-10",
      spendInPeriod: 5,
      spentTotal: 5,
    });
    await recordKeySpend(id, 4, logger, new Date("2026-11-01T00:00:00Z"));
    expect(await keyRow(id)).toMatchObject({
      spendPeriod: "2026-11",
      spendInPeriod: 4,
      spentTotal: 9,
    });
  });

  it("a key at its cap answers 402 key_spend_limit_reached; the model list still works", async () => {
    const { id, key } = await createKey(carol.user, "exhausted", 5);
    await recordKeySpend(id, 5, logger);
    const before = await keyRow(id);
    const response = await complete(key, modelId);
    expect(response.status).toBe(402);
    const body = errorBody.parse(await response.json());
    expect(body.error.code).toBe("key_spend_limit_reached");
    expect(body.error.message).toContain(
      `http://localhost/${defaultLocale}/user/api-keys`,
    );
    // Nothing ran, nothing was added.
    expect((await keyRow(id)).spentTotal).toBe(before.spentTotal);

    const modelsRequest = v1Request("/models", key);
    const models = await V1ModelsRepository.list(
      await authed(modelsRequest),
      modelsRequest,
      defaultLocale,
      t,
      logger,
    );
    expect(models.response.status).toBe(200);
  });

  it("other keys of the same account keep working", async () => {
    const { id } = await createKey(carol.user, "blocked", 1);
    await recordKeySpend(id, 1, logger);
    const { key: other } = await createKey(carol.user, "unblocked");
    expect((await complete(other, modelId)).status).toBe(200);
  });

  it("raising or removing the cap reopens the key", async () => {
    const { id, key } = await createKey(carol.user, "reopen", 2);
    await recordKeySpend(id, 2, logger);
    expect((await complete(key, modelId)).status).toBe(402);

    const cleared = await sendTestRequest({
      endpoint: keyByIdEndpoints.PATCH,
      urlPathParams: { id },
      data: { monthlySpendLimit: null },
      user: carol.user,
      toolExecutionContext: undefined,
    });
    expect(cleared.success, JSON.stringify(cleared)).toBe(true);
    expect((await keyRow(id)).monthlySpendLimit).toBeNull();
    expect((await complete(key, modelId)).status).toBe(200);

    const set = await sendTestRequest({
      endpoint: keyByIdEndpoints.PATCH,
      urlPathParams: { id },
      data: { monthlySpendLimit: 1_000 },
      user: carol.user,
      toolExecutionContext: undefined,
    });
    expect(set.success).toBe(true);
    expect((await keyRow(id)).monthlySpendLimit).toBe(1_000);
  });

  it("a remaining budget below the call's worst case refuses the call up front", async () => {
    const { id, key } = await createKey(carol.user, "tiny-left", 1_000);
    await recordKeySpend(id, 999.999_999, logger);
    const response = await complete(key, modelId);
    expect(response.status).toBe(402);
    expect(errorBody.parse(await response.json()).error.code).toBe(
      "key_spend_limit_reached",
    );
  });

  it("another user cannot change the cap", async () => {
    const { id } = await createKey(carol.user, "carol-only", 50);
    const res = await sendTestRequest({
      endpoint: keyByIdEndpoints.PATCH,
      urlPathParams: { id },
      data: { monthlySpendLimit: null },
      user: dave.user,
      toolExecutionContext: undefined,
    });
    expect(res.success).toBe(false);
    expect((await keyRow(id)).monthlySpendLimit).toBe(50);
  });

  it("rejects caps outside the allowed range", async () => {
    const { id } = await createKey(carol.user, "range", 50);
    const res = await sendTestRequest({
      endpoint: keyByIdEndpoints.PATCH,
      urlPathParams: { id },
      data: { monthlySpendLimit: 0 },
      user: carol.user,
      toolExecutionContext: undefined,
    });
    expect(res.success).toBe(false);
    expect((await keyRow(id)).monthlySpendLimit).toBe(50);
  });

  it("the anonymous model list stays a 401 (gate order unchanged)", async () => {
    const request = new Request("http://localhost/api/en-US/v1/models");
    const out = await V1ModelsRepository.list(
      anonymous(),
      request,
      defaultLocale,
      t,
      logger,
    );
    expect(out.response.status).toBe(401);
  });
});
