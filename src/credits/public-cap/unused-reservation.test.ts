import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, expect, it, mock, spyOn } from "bun:test";
import { drizzle } from "drizzle-orm/pglite";
import { ChatModelId, getChatModelById } from "next-vibe/agent/ai-stream/models";
import { TurnTiming } from "next-vibe/agent/ai-stream/repository/core/turn-timing";
import * as intake from "next-vibe/agent/ai-stream/repository/intake/messages";
import * as creditPhase from "next-vibe/agent/ai-stream/repository/setup/model-credit-phase";
import streamDefinition from "next-vibe/agent/ai-stream/stream/definition";
import { scopedTranslation } from "next-vibe/agent/ai-stream/stream/i18n";
import { NO_SKILL_ID } from "next-vibe/agent/skills/constants";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes, fail, success } from "next-vibe/core/route/response.schema";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";
import * as inferenceState from "next-vibe/remote-connection/inference-state";

const pg = new PGlite();
void mock.module("next-vibe/database", () => ({ db: drizzle(pg) }));
const logger = createEndpointLogger(false, defaultLocale);

beforeAll(async () => {
  await pg.exec(`
    CREATE TABLE public_free_tier_daily_cap (
      id uuid primary key default gen_random_uuid(), spend_today numeric default 0,
      cap_amount numeric default 100, per_lead_cap numeric default 100,
      per_ip_cap numeric default 100, last_reset_at timestamp default now(),
      created_at timestamp default now(), updated_at timestamp default now());
    INSERT INTO public_free_tier_daily_cap DEFAULT VALUES;
    CREATE TABLE public_cap_spenders (day text, kind text, key text, spend numeric, updated_at timestamp);
    CREATE TABLE public_cap_reservations (
      id uuid primary key default gen_random_uuid(), pool_key text not null, lead_id text,
      ip_hash text, amount numeric not null, expires_at timestamp not null, created_at timestamp default now());
    CREATE TABLE public_cap_events (id uuid primary key default gen_random_uuid(), kind text,
      lead_id text, ip_hash text, model text, cost numeric, spend_today numeric, cap_amount numeric,
      hits int default 1, created_at timestamp default now());
    -- Stream setup reads the default skill's overrides before it reaches intake.
    CREATE TABLE custom_skills (
      slug text, compact_trigger integer, denied_tools jsonb, active_tools jsonb,
      visible_tools jsonb, memory_limit integer, voice_model_selection text,
      stt_model_selection text, image_vision_model_selection text,
      video_vision_model_selection text, audio_vision_model_selection text,
      image_gen_model_selection text, music_gen_model_selection text,
      video_gen_model_id text, variants jsonb
    );
  `);
});
afterAll(async () => {
  await pg.close();
});

it("releases only the grant issued for refused setup, even across retries and shared pools", async () => {
  const { PublicCapRepository } = await import("./repository");
  async function reserve(poolKey: string, cost: number): Promise<string> {
    const result = await PublicCapRepository.gate(
      {
        leadId: poolKey,
        ipAddress: undefined,
        model: "fixture",
        expectedCost: cost,
        reservation: { poolKey, spendable: 30 },
      },
      logger,
      defaultLocale,
    );
    if (!result.success || !result.data.reservationId) {
      return expect.unreachable("Expected a free-tier reservation");
    }
    return result.data.reservationId;
  }
  const concurrent = await reserve("shared", 4);
  const unused = await reserve("shared", 21.84);
  const other = await reserve("other", 8);
  const refused = await PublicCapRepository.gate(
    {
      leadId: "shared",
      ipAddress: undefined,
      model: "fixture",
      expectedCost: 40,
      reservation: { poolKey: "shared", spendable: 30 },
    },
    logger,
    defaultLocale,
  );
  expect(refused.success).toBe(false);
  // Run the actual setup boundary with a successful reservation and an intake
  // refusal before any inference. Only this turn's provisional row may go.
  const { setupAiStream } = await import("next-vibe/agent/ai-stream/repository/setup/setup");
  const leadId = crypto.randomUUID();
  const t = scopedTranslation.scopedT(defaultLocale).t;
  const data = streamDefinition.POST.requestSchema.parse({
    ...streamDefinition.POST.examples?.requests?.default,
    skill: NO_SKILL_ID,
  });
  const inference = spyOn(inferenceState, "getInstanceInferenceState").mockResolvedValue({
    hasSystem: false,
    forceSystem: false,
  });
  const phase = spyOn(creditPhase, "runModelCreditPhase").mockResolvedValue(
    success({
      modelConfig: getChatModelById(ChatModelId.GPT_6_LUNA),
      effectiveLeadId: leadId,
      modelCost: 21.84,
      balance: 30,
      freeTierReservationId: unused,
    }),
  );
  const rejected = fail({
    message: t("route.errors.creditValidationFailed"),
    errorType: ErrorResponseTypes.BAD_REQUEST,
  });
  const operation = spyOn(intake, "processOperation").mockResolvedValue(rejected);
  try {
    expect(
      await setupAiStream({
        data,
        locale: defaultLocale,
        logger,
        aiStreamT: t,
        leadId,
        user: { isPublic: true, leadId, roles: [UserPermissionRole.PUBLIC] },
        userId: undefined,
        ipAddress: undefined,
        request: undefined,
        onCreditRefusal: () => undefined,
        extraInstructions: undefined,
        excludeMemories: undefined,
        headless: undefined,
        allowGuestBackgroundCreation: false,
        subAgentDepth: 0,
        isRevival: undefined,
        favoriteIdOverride: undefined,
        timing: new TurnTiming(performance.now()),
      }),
    ).toEqual(rejected);
    expect(
      (await pg.query("SELECT id FROM public_cap_reservations WHERE id=$1", [unused])).rows,
    ).toHaveLength(0);
  } finally {
    phase.mockRestore();
    operation.mockRestore();
    inference.mockRestore();
  }
  await PublicCapRepository.releaseUnusedReservation(unused, logger);
  await PublicCapRepository.releaseUnusedReservation(crypto.randomUUID(), logger);
  const rows = await pg.query<{ id: string; amount: string }>(
    "SELECT id, amount FROM public_cap_reservations ORDER BY amount",
  );
  expect(rows.rows).toEqual([
    { id: concurrent, amount: "4" },
    { id: other, amount: "8" },
  ]);
  const spend = await pg.query<{ spend_today: string }>(
    "SELECT spend_today FROM public_free_tier_daily_cap",
  );
  expect(spend.rows[0]?.spend_today).toBe("0");
});
