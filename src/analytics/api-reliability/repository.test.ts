import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeEach, expect, it, mock } from "bun:test";
import { drizzle } from "drizzle-orm/pglite";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

const pg = new PGlite();
const realDatabase = await import("next-vibe/database");
void mock.module("next-vibe/database", () => ({
  ...realDatabase,
  db: drizzle(pg),
}));

const { ApiReliabilityRepository } = await import("./repository");
const { ApiReliabilityCleanupRepository } = await import("./cleanup/repository");

const logger = createEndpointLogger(false, defaultLocale);
const now = new Date("2026-12-04T12:00:00.000Z");
const KEY = "00000000-0000-4000-8000-0000000000aa";
const USER = "00000000-0000-4000-8000-0000000000bb";

await pg.exec(`
  CREATE TABLE user_api_keys (id uuid PRIMARY KEY, name text NOT NULL, key_prefix text NOT NULL);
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
  INSERT INTO user_api_keys VALUES ('${KEY}', 'agent', 'sk-ub-ab12');
`);

beforeEach(async () => {
  await pg.exec("TRUNCATE v1_request_outcomes");
});

afterAll(async () => {
  await pg.close();
});

async function outcome(
  status: string,
  totalMs: number,
  extra: {
    at?: string;
    firstTokenMs?: number;
    errorClass?: string;
    errorCode?: string;
    model?: string;
    credits?: number;
  } = {},
): Promise<void> {
  await pg.query(
    `INSERT INTO v1_request_outcomes
      (api_key_id, user_id, endpoint, model, api_provider, stream, status,
       error_class, error_code, http_status, first_token_ms, total_ms,
       credits_billed, created_at)
     VALUES ($1, $2, 'chat.completions', $3, 'openuncensored', true, $4,
       $5, $6, 200, $7, $8, $9, $10)`,
    [
      KEY,
      USER,
      extra.model ?? "glm-5.3-uncensored",
      status,
      extra.errorClass ?? null,
      extra.errorCode ?? null,
      extra.firstTokenMs ?? null,
      totalMs,
      extra.credits ?? 0,
      extra.at ?? "2026-12-04 11:00",
    ],
  );
}

it("reports success rate without client errors, ok-only latency and failure classes", async () => {
  for (const ms of [1000, 2000, 3000, 4000]) {
    await outcome("ok", ms, { firstTokenMs: ms / 4, credits: 2 });
  }
  await outcome("cut", 9000, {
    firstTokenMs: 500,
    errorClass: "upstream_TypeError",
    errorCode: "upstream_error",
  });
  await outcome("client_error", 5, {
    errorClass: "payment",
    errorCode: "insufficient_credits",
  });
  // Outside the 24 h window
  await outcome("upstream_error", 100, { at: "2026-12-02 11:00" });

  const result = await ApiReliabilityRepository.report(
    { hours: 24 },
    defaultLocale,
    logger,
    now,
  );
  if (!result.success) {
    expect.unreachable(result.message);
  }
  const data = result.data;
  expect(data).toMatchObject({
    since: "2026-12-03T12:00:00.000Z",
    requests: 6,
    ok: 4,
    successRate: 0.8,
    p50Ms: 2500,
    credits: 8,
  });
  expect(data.ttftP50Ms).toBe(500);
  expect(data.models).toEqual([
    expect.objectContaining({
      model: "glm-5.3-uncensored",
      provider: "openuncensored",
      requests: 6,
      successRate: 0.8,
      topErrorClass: "payment",
    }),
  ]);
  expect(data.keys[0]).toMatchObject({
    apiKeyId: KEY,
    keyLabel: "agent (sk-ub-ab12)",
    userId: USER,
    requests: 6,
  });
  expect(data.errors).toHaveLength(2);
  expect(data.errors).toContainEqual({
    status: "cut",
    errorClass: "upstream_TypeError",
    errorCode: "upstream_error",
    count: 1,
  });
});

it("returns an empty report for an empty window", async () => {
  const result = await ApiReliabilityRepository.report(
    { hours: 1 },
    defaultLocale,
    logger,
    now,
  );
  expect(result).toMatchObject({
    success: true,
    data: { requests: 0, successRate: null, p50Ms: null, models: [], errors: [] },
  });
});

it("cleanup deletes only rows past the retention period", async () => {
  await outcome("ok", 10, { at: "2026-08-01 00:00" });
  await outcome("ok", 10, { at: "2026-11-01 00:00" });
  const result = await ApiReliabilityCleanupRepository.cleanup(
    defaultLocale,
    logger,
    now,
  );
  expect(result).toMatchObject({
    success: true,
    data: { deleted: 1, retentionDays: 90 },
  });
  const left = await pg.query("SELECT count(*)::int AS n FROM v1_request_outcomes");
  expect(left.rows).toEqual([{ n: 1 }]);
});
