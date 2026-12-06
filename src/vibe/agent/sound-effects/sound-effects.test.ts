/**
 * Sound effects end to end through the real repository: Venice audio queue
 * and retrieve, storage upload and the billing ledger, replayed from
 * src/generated/ai-fixtures/http-cache/vibe-agent-sound-effects/.
 *
 * The folder is a real paid recording (one 2 s ElevenLabs clip, 2026-12-06,
 * $0.0046). With no recording present the test runs live once and records
 * (needs VENICE_AI_API_KEY); with one present it is replay only.
 */

import { existsSync, readdirSync } from "node:fs";

import { afterAll, beforeAll, describe, expect, it, spyOn } from "bun:test";
import { and, eq, gte, inArray, or } from "drizzle-orm";
import { makeHeadlessContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { userLeadLinks } from "next-vibe/identity/lead/db";
import { createEndpointLogger } from "next-vibe/logger/server";

import { creditTransactions, creditWallets } from "@/credits/db";
import {
  CREDIT_VALUE_USD,
  STANDARD_MARKUP_PERCENTAGE,
} from "@/products/constants";

import {
  createE2ECreditUser,
  type E2ECreditUser,
} from "../ai-stream/testing/e2e-credit-user";
import { cacheDir } from "../ai-stream/testing/fetch-cache";
import { seedFixtureThread } from "../ai-stream/testing/fixture-seed";
import { fixtures } from "../ai-stream/testing/fixtures.db";
import { agentEnv } from "../env";
import * as envAvailability from "../env-availability";
import { ApiProvider } from "../models/models";
import { TARGET_NET_MARGIN } from "../models/provider-margin";
import definition from "./definition";
import { scopedTranslation } from "./i18n";
import {
  getSoundEffectModel,
  resolveSoundEffectSeconds,
  SOUND_EFFECT_MAX_SECONDS,
  SoundEffectModelId,
  soundEffectCredits,
  soundEffectModels,
} from "./models";
import { SoundEffectRepository } from "./repository";

const PREFIX = "vibe-agent-sound-effects";
const logger = createEndpointLogger(false, defaultLocale);
const { t } = scopedTranslation.scopedT(defaultLocale);

async function usageSince(
  userId: string,
  since: Date,
): Promise<Array<{ amount: number; modelId: string | null }>> {
  const leadIds = (
    await db
      .select({ leadId: userLeadLinks.leadId })
      .from(userLeadLinks)
      .where(eq(userLeadLinks.userId, userId))
  ).map((row) => row.leadId);
  const rows = await db
    .select({
      amount: creditTransactions.amount,
      modelId: creditTransactions.modelId,
    })
    .from(creditTransactions)
    .innerJoin(creditWallets, eq(creditTransactions.walletId, creditWallets.id))
    .where(
      and(
        leadIds.length > 0
          ? or(
              eq(creditWallets.userId, userId),
              inArray(creditWallets.leadId, leadIds),
            )
          : eq(creditWallets.userId, userId),
        gte(creditTransactions.createdAt, since),
      ),
    );
  return rows.filter((row) => row.amount < 0);
}

describe("sound effect pricing", () => {
  it("clamps the length to each model's range", () => {
    const eleven = getSoundEffectModel(SoundEffectModelId.ELEVENLABS_SFX_V2);
    expect(resolveSoundEffectSeconds(eleven, SOUND_EFFECT_MAX_SECONDS)).toBe(
      eleven.maxSeconds,
    );
    expect(resolveSoundEffectSeconds(eleven, 0)).toBe(eleven.minSeconds);
    expect(resolveSoundEffectSeconds(eleven, undefined)).toBe(
      eleven.defaultSeconds,
    );
  });

  it("bills every route at the standard markup over its list price", () => {
    for (const model of Object.values(soundEffectModels)) {
      const seconds = 10;
      const providerUsd = model.creditCostPerSecond * seconds * CREDIT_VALUE_USD;
      const chargedUsd = soundEffectCredits(model, seconds) * CREDIT_VALUE_USD;
      // At least the markup that keeps the 30% net margin rule.
      expect(chargedUsd).toBeGreaterThanOrEqual(
        providerUsd * (1 + STANDARD_MARKUP_PERCENTAGE),
      );
      expect(1 - providerUsd / chargedUsd).toBeGreaterThan(TARGET_NET_MARGIN);
    }
  });
});

describe("Venice sound effect (recorded)", () => {
  let buyer: E2ECreditUser | undefined;
  const scope = crypto.randomUUID();
  const originalKey = agentEnv.VENICE_AI_API_KEY;
  const originalReplayOnly = process.env["VIBE_FIXTURE_REPLAY_ONLY"];
  const recorded =
    existsSync(cacheDir(PREFIX)) &&
    readdirSync(cacheDir(PREFIX)).some((f) => f.endsWith("-res.json"));

  beforeAll(async () => {
    if (recorded) {
      process.env["VIBE_FIXTURE_REPLAY_ONLY"] = "1";
      agentEnv.VENICE_AI_API_KEY = originalKey ?? "fixture-only";
    }
    spyOn(envAvailability, "getEnvAvailability").mockResolvedValue({
      ...(await envAvailability.getEnvAvailability()),
      veniceAI: true,
    });
    await seedFixtureThread(scope, PREFIX, false);
    buyer = await createE2ECreditUser("sound-effects", 100);
  }, 60_000);

  afterAll(async () => {
    try {
      await db.delete(fixtures).where(inArray(fixtures.threadId, [scope]));
      await buyer?.remove();
    } finally {
      agentEnv.VENICE_AI_API_KEY = originalKey;
      if (originalReplayOnly === undefined) {
        delete process.env["VIBE_FIXTURE_REPLAY_ONLY"];
      } else {
        process.env["VIBE_FIXTURE_REPLAY_ONLY"] = originalReplayOnly;
      }
    }
  }, 60_000);

  it("generates a 2 s clip, stores it and bills the listed price", async () => {
    if (!buyer) {
      expect.unreachable("buyer not created");
    }
    const since = new Date();
    const data = definition.POST.requestSchema.parse({
      prompt: "A single wooden door knock",
      durationSeconds: 2,
    });
    const result = await SoundEffectRepository.generate(
      data,
      buyer.user,
      defaultLocale,
      logger,
      t,
      {
        ...makeHeadlessContext(undefined, undefined, "UTC"),
        fixtureScopeId: scope,
      },
    );
    expect(result.success, JSON.stringify(result)).toBe(true);
    if (!result.success) {
      return;
    }
    // Our own storage, never the provider bytes as a data: URI.
    expect(result.data.audioUrl).toContain("/files/");
    expect(result.data.audioUrl.startsWith("data:")).toBe(false);
    expect(result.data.generatedSeconds).toBe(2);

    const model = getSoundEffectModel(SoundEffectModelId.ELEVENLABS_SFX_V2);
    const expected = soundEffectCredits(model, 2);
    expect(result.data.creditCost).toBe(expected);

    const debits = await usageSince(buyer.user.id, since);
    expect(debits.reduce((sum, row) => sum - row.amount, 0)).toBe(expected);
    expect(debits.map((row) => row.modelId)).toContain(model.id);
    expect(model.apiProvider).toBe(ApiProvider.VENICE_AI);
  }, 300_000);

  it("refuses a prompt longer than the model accepts before any provider call", async () => {
    if (!buyer) {
      expect.unreachable("buyer not created");
    }
    const model = getSoundEffectModel(SoundEffectModelId.ELEVENLABS_SFX_V2);
    const result = await SoundEffectRepository.generate(
      definition.POST.requestSchema.parse({
        prompt: "a".repeat(model.promptLimit + 1),
        model: model.id,
      }),
      buyer.user,
      defaultLocale,
      logger,
      t,
      makeHeadlessContext(undefined, undefined, "UTC"),
    );
    expect(result.success).toBe(false);
  });
});
