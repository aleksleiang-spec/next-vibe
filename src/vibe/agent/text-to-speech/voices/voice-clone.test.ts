/**
 * My voices end to end through the real repositories: consent gate, clip
 * upload to storage, speech in the cloned voice (Fish Audio S2.1 Pro on
 * OpenRouter, reference clip sent with the request), billing at the clone
 * route's rate, admin block and delete. Replayed from
 * src/generated/ai-fixtures/http-cache/vibe-agent-text-to-speech-voice-clone/.
 *
 * The folder is a real paid recording (one short sentence, 2026-12-06). With
 * no recording present the test runs live once and records (needs
 * OPENROUTER_API_KEY); with one present it is replay only.
 */

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import { and, eq, gte, inArray, or } from "drizzle-orm";
import { makeHeadlessContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { userLeadLinks } from "next-vibe/identity/lead/db";
import { createEndpointLogger } from "next-vibe/logger/server";
import { NextRequest } from "next-vibe/ui/lib/request";

import { creditTransactions, creditWallets } from "@/credits/db";

import {
  createE2ECreditUser,
  type E2ECreditUser,
} from "../../ai-stream/testing/e2e-credit-user";
import { cacheDir } from "../../ai-stream/testing/fetch-cache";
import { seedFixtureThread } from "../../ai-stream/testing/fixture-seed";
import { fixtures } from "../../ai-stream/testing/fixtures.db";
import { getStorageAdapter } from "../../chat/storage/index";
import { parseStorageFileRef } from "../../chat/storage/storage-url";
import { agentEnv } from "../../env";
import { scopedTranslation as ttsScopedTranslation } from "../i18n";
import { TtsModelId } from "../models";
import { TextToSpeechRepository } from "../repository";
import {
  calculateVoiceCloneCredits,
  VoiceCloneModelId,
} from "./clone-models";
import { VOICE_CONSENT_VERSION } from "./constants";
import { customVoices, voiceCloneConsents } from "./db";
import { scopedTranslation } from "./i18n";
import { VoicesRepository } from "./repository";

const PREFIX = "vibe-agent-text-to-speech-voice-clone";
const CLIP = join(
  process.cwd(),
  "src/generated/ai-fixtures/media/test-voice-clone.mp3",
);
const SENTENCE = "This is my cloned voice reading a short test sentence.";
const logger = createEndpointLogger(false, defaultLocale);
const { t } = scopedTranslation.scopedT(defaultLocale);
const ttsT = ttsScopedTranslation.scopedT(defaultLocale).t;

function clipFile(): File {
  return new File([readFileSync(CLIP)], "my-voice.mp3", {
    type: "audio/mpeg",
  });
}

function uploadRequest(): NextRequest {
  return new NextRequest("http://localhost/api/en-GLOBAL/voices", {
    method: "POST",
    headers: {
      "x-forwarded-for": "203.0.113.7",
      "user-agent": "voice-clone-test",
    },
  });
}

/** Usage debits of the account's pool (user wallet and linked lead wallets). */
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

describe("My voices: voice cloning (recorded)", () => {
  let owner: E2ECreditUser | undefined;
  let voiceId: string | undefined;
  const storedAudio: string[] = [];
  const scope = crypto.randomUUID();
  const originalKey = agentEnv.OPENROUTER_API_KEY;
  const originalReplayOnly = process.env["VIBE_FIXTURE_REPLAY_ONLY"];
  const recorded =
    existsSync(cacheDir(PREFIX)) &&
    readdirSync(cacheDir(PREFIX)).some((f) => f.endsWith("-res.json"));

  beforeAll(async () => {
    if (recorded) {
      process.env["VIBE_FIXTURE_REPLAY_ONLY"] = "1";
      agentEnv.OPENROUTER_API_KEY = originalKey ?? "fixture-only";
    }
    await seedFixtureThread(scope, PREFIX, false);
    owner = await createE2ECreditUser("voice-clone", 300);
  }, 60_000);

  afterAll(async () => {
    try {
      for (const url of storedAudio) {
        const ref = parseStorageFileRef(url);
        if (ref) {
          await getStorageAdapter().deleteFile(
            ref.filename.replace(/\.[^.]+$/, ""),
            ref.threadId,
          );
        }
      }
      if (voiceId) {
        await VoicesRepository.delete({ id: voiceId }, owner!.user, logger, t);
      }
      await db.delete(fixtures).where(inArray(fixtures.threadId, [scope]));
      if (owner) {
        await db
          .delete(voiceCloneConsents)
          .where(eq(voiceCloneConsents.userId, owner.user.id));
        await owner.remove();
      }
    } finally {
      agentEnv.OPENROUTER_API_KEY = originalKey;
      if (originalReplayOnly === undefined) {
        delete process.env["VIBE_FIXTURE_REPLAY_ONLY"];
      } else {
        process.env["VIBE_FIXTURE_REPLAY_ONLY"] = originalReplayOnly;
      }
    }
  }, 60_000);

  it("refuses the first upload without the consent", async () => {
    if (!owner) {
      expect.unreachable("owner not created");
    }
    const refused = await VoicesRepository.upload(
      {
        name: "Test voice",
        fileUpload: { files: [clipFile()] },
        sampleSeconds: 5.9,
      },
      owner.user,
      defaultLocale,
      uploadRequest(),
      logger,
      t,
    );
    expect(refused.success).toBe(false);
    const listed = await VoicesRepository.list(owner.user, logger, t);
    expect(listed.success && listed.data.voices.length).toBe(0);
    expect(listed.success && listed.data.consent.accepted).toBe(false);
  });

  it("stores the consent with version, IP and lead, then the clip", async () => {
    if (!owner) {
      expect.unreachable("owner not created");
    }
    const saved = await VoicesRepository.upload(
      {
        name: "Test voice",
        fileUpload: { files: [clipFile()] },
        sampleSeconds: 5.9,
        consent: true,
      },
      owner.user,
      defaultLocale,
      uploadRequest(),
      logger,
      t,
    );
    expect(saved.success, JSON.stringify(saved)).toBe(true);
    if (!saved.success) {
      return;
    }
    voiceId = saved.data.id;

    const [consent] = await db
      .select()
      .from(voiceCloneConsents)
      .where(eq(voiceCloneConsents.userId, owner.user.id));
    expect(consent?.textVersion).toBe(VOICE_CONSENT_VERSION);
    expect(consent?.ipAddress).toBe("203.0.113.7");
    expect(consent?.leadId).toBe(owner.user.leadId);
    expect(consent?.userAgent).toBe("voice-clone-test");

    const listed = await VoicesRepository.list(owner.user, logger, t);
    expect(listed.success).toBe(true);
    if (!listed.success) {
      return;
    }
    expect(listed.data.consent.accepted).toBe(true);
    expect(listed.data.voices.map((voice) => voice.id)).toEqual([voiceId]);
    expect(listed.data.voices[0]?.sampleUrl).toContain(`/${voiceId}/`);
  });

  it("speaks in the cloned voice and bills the clone rate", async () => {
    if (!owner || !voiceId) {
      expect.unreachable("voice not saved");
    }
    const since = new Date();
    const result = await TextToSpeechRepository.convertTextToSpeech(
      {
        text: SENTENCE,
        voiceId: TtsModelId.OPENAI_NOVA,
        customVoiceId: voiceId,
      },
      owner.user,
      defaultLocale,
      logger,
      ttsT,
      {
        ...makeHeadlessContext(undefined, crypto.randomUUID(), "UTC"),
        fixtureScopeId: scope,
      },
    );
    expect(result.success, JSON.stringify(result)).toBe(true);
    if (!result.success) {
      return;
    }
    storedAudio.push(result.data.audioUrl);
    // Our storage, never a data: URI.
    expect(result.data.audioUrl).toContain("/files/");
    expect(result.data.audioUrl.startsWith("data:")).toBe(false);

    const expected = calculateVoiceCloneCredits(SENTENCE.length);
    expect(result.data.creditCost).toBe(expected);
    const debits = await usageSince(owner.user.id, since);
    expect(debits.reduce((sum, row) => sum - row.amount, 0)).toBe(expected);
    expect(debits.map((row) => row.modelId)).toContain(
      VoiceCloneModelId.FISH_AUDIO_S2_1_PRO_CLONE,
    );

    // The recorded request carried the reference clip.
    const requestFile = readdirSync(cacheDir(PREFIX)).find((f) =>
      f.endsWith("-req.json"),
    );
    expect(requestFile).toBeDefined();
    const body = readFileSync(join(cacheDir(PREFIX), requestFile ?? ""), "utf8");
    expect(body).toContain("input_references");
    expect(body).toContain("fish-audio/s2.1-pro");
  }, 300_000);

  it("refuses a blocked voice before any provider call", async () => {
    if (!owner || !voiceId) {
      expect.unreachable("voice not saved");
    }
    const blocked = await VoicesRepository.block(
      { blocked: true, reason: "Test block" },
      { id: voiceId },
      owner.user,
      logger,
      t,
    );
    expect(blocked.success).toBe(true);
    const refused = await VoicesRepository.resolveForSynthesis(
      owner.user,
      voiceId,
      defaultLocale,
      logger,
    );
    expect(refused.success).toBe(false);
  });

  it("deletes the voice and its clip", async () => {
    if (!owner || !voiceId) {
      expect.unreachable("voice not saved");
    }
    const removed = await VoicesRepository.delete(
      { id: voiceId },
      owner.user,
      logger,
      t,
    );
    expect(removed.success).toBe(true);
    const rows = await db
      .select({ id: customVoices.id })
      .from(customVoices)
      .where(eq(customVoices.id, voiceId));
    expect(rows).toHaveLength(0);
    voiceId = undefined;
  });
});
