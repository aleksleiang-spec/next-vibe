import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeEach, expect, it, mock } from "bun:test";
import { drizzle } from "drizzle-orm/pglite";
import {
  ChatModelId,
  chatModelOptionsPool,
} from "next-vibe/agent/ai-stream/models";
import { rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { UserRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";
import type { EndpointLogger } from "next-vibe/logger/types";

import { scopedTranslation } from "../i18n";
import type { InferenceRunner, InferenceStreamEvent } from "../shared/inference";

const pg = new PGlite();
const realDatabase = await import("next-vibe/database");
void mock.module("next-vibe/database", () => ({
  ...realDatabase,
  db: drizzle(pg),
}));
const notifyExhausted = mock(
  async (_provider: string, _logger: EndpointLogger) => undefined,
);
void mock.module(
  "@/analytics/api-reliability/provider-cap-alert/repository",
  () => ({ ProviderCapAlertRepository: { notifyExhausted } }),
);

const { V1Outcome, v1OutcomeFor, withV1Outcome, classifyHttpStatus } =
  await import("./recorder");
const { runV1Stream } = await import("../shared/execution");
const { openAiError, openAiErrorResponse, openAiJson } = await import(
  "../shared/openai"
);

const { t } = scopedTranslation.scopedT(defaultLocale);
const logger = createEndpointLogger(false, defaultLocale);
const user = {
  id: "00000000-0000-4000-8000-000000000001",
  leadId: "00000000-0000-4000-8000-000000000002",
  isPublic: false as const,
  roles: [UserRole.CUSTOMER],
};
const model = chatModelOptionsPool.find(
  (route) => route.id === ChatModelId.GLM_5_3_FLASH_UNCENSORED,
);

await pg.exec(`
  CREATE TABLE v1_request_outcomes (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    api_key_id uuid, user_id uuid, endpoint text NOT NULL, model text,
    api_provider text, stream boolean NOT NULL, status text NOT NULL,
    error_class text, error_code text, http_status integer NOT NULL,
    first_token_ms integer, total_ms integer NOT NULL,
    retries integer NOT NULL DEFAULT 0,
    credits_billed double precision NOT NULL DEFAULT 0,
    created_at timestamp NOT NULL DEFAULT now()
  );
`);

beforeEach(async () => {
  notifyExhausted.mockClear();
  await pg.exec("TRUNCATE v1_request_outcomes");
});

afterAll(async () => {
  await pg.close();
});

interface OutcomeRow {
  user_id: string | null;
  endpoint: string;
  model: string | null;
  api_provider: string | null;
  stream: boolean;
  status: string;
  error_class: string | null;
  error_code: string | null;
  http_status: number;
  first_token_ms: number | null;
  total_ms: number;
  retries: number;
  credits_billed: number;
}

/** The insert is fire-and-forget: wait until it landed. */
async function rows(expected = 1): Promise<OutcomeRow[]> {
  for (let attempt = 0; attempt < 100; attempt++) {
    const result = await pg.query<OutcomeRow>(
      "SELECT * FROM v1_request_outcomes ORDER BY created_at",
    );
    if (result.rows.length >= expected) {
      return result.rows;
    }
    await Bun.sleep(10);
  }
  return [];
}

function start(request: Request, stream = false) {
  return {
    endpoint: "chat.completions" as const,
    stream,
    requestedModel: "glm-5.3-flash-uncensored",
    request,
    user,
    logger,
  };
}

it("classifies plain HTTP statuses", () => {
  expect(classifyHttpStatus(200)).toEqual({ status: "ok", errorClass: null });
  expect(classifyHttpStatus(402)).toEqual({
    status: "client_error",
    errorClass: "payment",
  });
  expect(classifyHttpStatus(429)).toEqual({
    status: "rate_limited",
    errorClass: "key_rate_limit",
  });
  expect(classifyHttpStatus(503)).toEqual({
    status: "server_error",
    errorClass: "server",
  });
});

it("records an early client error with the wire code and no message text", async () => {
  const request = new Request("http://localhost/v1/chat/completions");
  const response = await withV1Outcome(start(request), async () =>
    openAiError(
      400,
      "secret prompt detail",
      "invalid_request_error",
      "unsupported_parameter",
      "n",
    ),
  );
  expect(response.response.status).toBe(400);
  // The client still gets the full body.
  expect(await response.response.json()).toMatchObject({
    error: { code: "unsupported_parameter" },
  });
  const [row] = await rows();
  expect(row).toMatchObject({
    user_id: user.id,
    endpoint: "chat.completions",
    model: "glm-5.3-flash-uncensored",
    stream: false,
    status: "client_error",
    error_class: "invalid_request",
    error_code: "unsupported_parameter",
    http_status: 400,
    first_token_ms: null,
  });
  expect(JSON.stringify(row)).not.toContain("secret");
});

it("records a non-streaming success with model, provider and billing from the pipeline", async () => {
  const request = new Request("http://localhost/v1/chat/completions");
  await withV1Outcome(start(request), async () => {
    const outcome = v1OutcomeFor(request);
    outcome?.setModel("glm-5.3-flash-uncensored", "openuncensored");
    outcome?.addBilling(12.5, 1);
    return openAiJson({ ok: true });
  });
  const [row] = await rows();
  expect(row).toMatchObject({
    status: "ok",
    api_provider: "openuncensored",
    http_status: 200,
    retries: 1,
    credits_billed: 12.5,
    error_class: null,
    error_code: null,
  });
});

it("never fails the request when the insert fails", async () => {
  const errors = mock<EndpointLogger["error"]>();
  const request = new Request("http://localhost/v1/chat/completions");
  await pg.exec("ALTER TABLE v1_request_outcomes RENAME TO v1_outcomes_gone");
  try {
    const response = await withV1Outcome(
      { ...start(request), logger: { ...logger, error: errors } },
      async () => openAiJson({ ok: true }),
    );
    expect(response.response.status).toBe(200);
    for (let attempt = 0; attempt < 100 && errors.mock.calls.length === 0; attempt++) {
      await Bun.sleep(10);
    }
    expect(errors.mock.calls[0]?.[0]).toBe(
      "[v1] Failed to record request outcome",
    );
  } finally {
    await pg.exec("ALTER TABLE v1_outcomes_gone RENAME TO v1_request_outcomes");
  }
});

function streamCall(request: Request, events: InferenceStreamEvent[]) {
  if (!model) {
    expect.unreachable("missing GLM 5.3 Flash route");
  }
  const outcome = new V1Outcome(start(request, true));
  // prepareV1Call does this in production
  outcome.setModel(model.id, model.apiProvider);
  const runner: InferenceRunner = {
    generate: async () => {
      expect.unreachable("non-streaming call in a stream test");
    },
    stream: async function* () {
      for (const event of events) {
        yield event;
      }
    },
  };
  const bill = mock(async () => ({
    inputTokens: 10,
    outputTokens: 5,
    cachedInputTokens: 0,
    reasoningTokens: 0,
    credits: 0.5,
  }));
  return {
    outcome,
    runner,
    call: {
      model,
      inference: {
        model,
        messages: [],
        logger,
        toolExecutionContext: rootlessToolExecutionContext(),
        temperature: undefined,
        topP: undefined,
        maxOutputTokens: undefined,
        stopSequences: undefined,
        abortSignal: undefined,
        tools: undefined,
        toolChoice: undefined,
      },
      estimatedInputTokens: 10,
      logger: { ...logger, error: mock<EndpointLogger["error"]>() },
      logTag: "v1/fixture",
      outcome,
      bill,
    },
  };
}

const encoder = {
  start: () => "start\n",
  event: () => "event\n",
  finish: () => "finish\n",
  fail: () => "fail\n",
  heartbeat: () => "",
};

it("defers a stream and records ok with first-token latency at the end", async () => {
  const request = new Request("http://localhost/v1/chat/completions");
  const { call, runner, outcome } = streamCall(request, [
    { type: "text", text: "hello" },
    {
      type: "finish",
      finishReason: "stop",
      usage: {
        inputTokens: 10,
        outputTokens: 5,
        cachedInputTokens: 0,
        reasoningTokens: 0,
      },
    },
  ]);
  const response = await runV1Stream(call, runner, encoder, {
    renderError: openAiErrorResponse,
    t,
  });
  expect(outcome.isDeferred).toBe(true);
  await response.response.text();
  const [row] = await rows();
  expect(row).toMatchObject({ status: "ok", stream: true, http_status: 200 });
  expect(row?.first_token_ms).not.toBeNull();
  expect(row?.total_ms).toBeGreaterThanOrEqual(row?.first_token_ms ?? 0);
});

it("records a stream that failed after output as cut, with the failure class", async () => {
  const request = new Request("http://localhost/v1/chat/completions");
  const { call, runner } = streamCall(request, [
    { type: "text", text: "partial" },
    {
      type: "error",
      message: "socket hang up with private detail",
      errorClass: "upstream_TypeError",
    },
  ]);
  const response = await runV1Stream(call, runner, encoder, {
    renderError: openAiErrorResponse,
    t,
  });
  await response.response.text();
  const [row] = await rows();
  expect(row).toMatchObject({
    status: "cut",
    error_class: "upstream_TypeError",
    error_code: "upstream_error",
  });
  expect(JSON.stringify(row)).not.toContain("private detail");
});

it("records a provider cap 429 as provider_budget and triggers the cap alert", async () => {
  const request = new Request("http://localhost/v1/chat/completions");
  const { call, runner, outcome } = streamCall(request, [
    {
      type: "error",
      message: "budget exhausted",
      upstreamRateLimit: {
        retryAfter: "60",
        message: "api_key_usd_limit",
        providerBudgetExhausted: true,
      },
    },
  ]);
  const response = await runV1Stream(call, runner, encoder, {
    renderError: openAiErrorResponse,
    t,
  });
  expect(response.response.status).toBe(503);
  expect(outcome.isDeferred).toBe(false);
  outcome.finishResponse(response.response);
  const [row] = await rows();
  expect(row).toMatchObject({
    status: "provider_budget",
    error_class: "provider_budget",
    error_code: "model_overloaded",
    http_status: 503,
  });
  for (let attempt = 0; attempt < 100 && notifyExhausted.mock.calls.length === 0; attempt++) {
    await Bun.sleep(10);
  }
  expect(notifyExhausted.mock.calls[0]?.[0]).toBe(model?.apiProvider ?? "");
});
