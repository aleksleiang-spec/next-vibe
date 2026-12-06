/**
 * Seedream 5.5 Uncensored on AI/ML API, end to end through the real image
 * repository: consent gate, provider call with an explicit size under the
 * $0.024 step, storage upload and the billing ledger, replayed from
 * src/generated/ai-fixtures/http-cache/vibe-agent-image-generation-aimlapi/.
 *
 * The folder is a real paid recording (one image, 2026-12-06). With no
 * recording present the test runs live once and records (needs
 * AIMLAPI_API_KEY); with one present it is replay only.
 */

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { afterAll, beforeAll, describe, expect, it, spyOn } from "bun:test";
import { and, eq, gte, inArray, or } from "drizzle-orm";
import { makeHeadlessContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { userLeadLinks } from "next-vibe/identity/lead/db";
import { createEndpointLogger } from "next-vibe/logger/server";
import { Platform } from "next-vibe/platforms/platforms";
import { z } from "zod";

import { creditTransactions, creditWallets } from "@/credits/db";

import {
  createE2ECreditUser,
  type E2ECreditUser,
} from "../ai-stream/testing/e2e-credit-user";
import { cacheDir } from "../ai-stream/testing/fetch-cache";
import { seedFixtureThread } from "../ai-stream/testing/fixture-seed";
import { fixtures } from "../ai-stream/testing/fixtures.db";
import { agentEnv } from "../env";
import * as envAvailability from "../env-availability";
import { ApiProvider, resolveMediaCharge } from "../models/models";
import { scopedTranslation as consentScopedTranslation } from "../models/uncensored-consent/i18n";
import { UncensoredConsentRepository } from "../models/uncensored-consent/repository";
import definition from "./definition";
import { scopedTranslation } from "./i18n";
import { ImageGenModelId } from "./models";
import { ImageGenerationRepository } from "./repository";

const PREFIX = "vibe-agent-image-generation-aimlapi";
const logger = createEndpointLogger(false, defaultLocale);
const { t } = scopedTranslation.scopedT(defaultLocale);

/** usd_spent of the recorded generation (the provider's real charge). */
function recordedUsdSpent(): number | undefined {
  const dir = cacheDir(PREFIX);
  let spent: number | undefined;
  for (const name of readdirSync(dir).filter((f) => f.endsWith("-res.json"))) {
    const parsed = z
      .object({
        body: z.object({
          meta: z.object({ usage: z.object({ usd_spent: z.number() }) }),
        }),
      })
      .safeParse(JSON.parse(readFileSync(join(dir, name), "utf8")));
    if (parsed.success) {
      spent = parsed.data.body.meta.usage.usd_spent;
    }
  }
  return spent;
}

/** Usage debits of the account's pool (user wallet and linked lead wallets). */
async function usageSince(
  userId: string,
  since: Date,
): Promise<
  Array<{
    amount: number;
    modelId: string | null;
    metadata: typeof creditTransactions.$inferSelect.metadata;
  }>
> {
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
      metadata: creditTransactions.metadata,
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

describe("AI/ML API Seedream 5.5 Uncensored (recorded)", () => {
  let buyer: E2ECreditUser | undefined;
  const scope = crypto.randomUUID();
  const originalKey = agentEnv.AIMLAPI_API_KEY;
  const originalReplayOnly = process.env["VIBE_FIXTURE_REPLAY_ONLY"];
  const recorded =
    existsSync(cacheDir(PREFIX)) &&
    readdirSync(cacheDir(PREFIX)).some((f) => f.endsWith("-res.json"));

  beforeAll(async () => {
    if (recorded) {
      process.env["VIBE_FIXTURE_REPLAY_ONLY"] = "1";
      agentEnv.AIMLAPI_API_KEY = originalKey ?? "fixture-only";
    }
    spyOn(envAvailability, "getEnvAvailability").mockResolvedValue({
      ...(await envAvailability.getEnvAvailability()),
      aimlApi: true,
    });
    await seedFixtureThread(scope, PREFIX, false);
    buyer = await createE2ECreditUser("aimlapi-image", 300);
  }, 60_000);

  afterAll(async () => {
    try {
      await db.delete(fixtures).where(inArray(fixtures.threadId, [scope]));
      await buyer?.remove();
    } finally {
      agentEnv.AIMLAPI_API_KEY = originalKey;
      if (originalReplayOnly === undefined) {
        delete process.env["VIBE_FIXTURE_REPLAY_ONLY"];
      } else {
        process.env["VIBE_FIXTURE_REPLAY_ONLY"] = originalReplayOnly;
      }
    }
  }, 60_000);

  it("needs the 18+ consent before any provider call", async () => {
    if (!buyer) {
      expect.unreachable("buyer not created");
    }
    const refused = await ImageGenerationRepository.generateImage(
      definition.POST.requestSchema.parse({
        model: ImageGenModelId.SEEDREAM_5_5_UNCENSORED,
        prompt: "A red apple on a wooden table",
      }),
      buyer.user,
      defaultLocale,
      logger,
      t,
      makeHeadlessContext(undefined, undefined, "UTC"),
      Platform.CLI,
    );
    expect(refused.success).toBe(false);
  });

  it("generates a 16:9 image and bills the provider's real charge", async () => {
    if (!buyer) {
      expect.unreachable("buyer not created");
    }
    const agreed = await UncensoredConsentRepository.agree(
      buyer.user,
      logger,
      consentScopedTranslation.scopedT(defaultLocale).t,
    );
    expect(agreed.success).toBe(true);

    const since = new Date();
    const result = await ImageGenerationRepository.generateImage(
      definition.POST.requestSchema.parse({
        model: ImageGenModelId.SEEDREAM_5_5_UNCENSORED,
        prompt: "A red apple on a wooden table, soft daylight, photo",
        aspectRatio: "16:9",
      }),
      buyer.user,
      defaultLocale,
      logger,
      t,
      {
        ...makeHeadlessContext(undefined, undefined, "UTC"),
        fixtureScopeId: scope,
      },
      Platform.CLI,
    );
    expect(result.success, JSON.stringify(result)).toBe(true);
    if (!result.success) {
      return;
    }
    // Stored in our own storage, never the provider URL or a data: URI.
    expect(result.data.imageUrl).toContain("/files/");
    expect(result.data.imageUrl.startsWith("data:")).toBe(false);
    // The explicit size under the $0.024 price step reached the provider.
    expect({ width: result.data.width, height: result.data.height }).toEqual({
      width: 1920,
      height: 1088,
    });

    const spent = recordedUsdSpent();
    expect(spent).toBeGreaterThan(0);
    const expected = resolveMediaCharge(spent, 0, ApiProvider.AIMLAPI).credits;
    expect(result.data.creditCost).toBe(expected);

    // Ledger: the usage debit at that charge, carrying the provider's cost.
    const debits = await usageSince(buyer.user.id, since);
    expect(debits.reduce((sum, row) => sum - row.amount, 0)).toBe(expected);
    expect(debits.map((row) => row.modelId)).toContain(
      ImageGenModelId.SEEDREAM_5_5_UNCENSORED,
    );
    // A debit split across funding buckets splits the upstream cost with it.
    const recordedCost = debits.reduce(
      (sum, row) =>
        sum +
        (z
          .object({ apiProvider: z.string(), upstreamCostUsd: z.number() })
          .safeParse(row.metadata).data?.upstreamCostUsd ?? 0),
      0,
    );
    expect(recordedCost).toBeCloseTo(spent ?? 0, 6);
    expect(JSON.stringify(debits.map((row) => row.metadata))).toContain(
      `"apiProvider":"${ApiProvider.AIMLAPI}"`,
    );
  }, 300_000);
});
