/**
 * A cloned voice speaks only for its owner. Every path that resolves a
 * customVoiceId goes through VoicesRepository.resolveForSynthesis (WHERE id
 * AND user_id = caller AND not blocked):
 * - direct requests (Media Studio speech, CLI, MCP, remote calls) from another
 *   user, a guest or an admin without impersonation get NOT_FOUND, the same
 *   answer as for a voice that does not exist;
 * - tool calls inside a chat (shared or public threads, skills, a tool call
 *   copied from someone else's message) speak in the default voice instead;
 * - the owner hears it everywhere they pick a voice: chat replies (streamed
 *   and call mode via resolveChatVoice), read-aloud, their own skills and
 *   favorites, the AI speech tool; a skill shared with others speaks in its
 *   stock voice for them;
 * - a blocked voice is unusable for its owner too.
 * No provider is called: synthesis is stubbed, refusals happen before it.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { afterAll, afterEach, beforeAll, describe, expect, it, spyOn } from "bun:test";
import { eq } from "drizzle-orm";
import { makeHeadlessContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
} from "next-vibe/core/route/response.schema";
import { db } from "next-vibe/database";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";
import { Platform } from "next-vibe/platforms/platforms";

import {
  createE2ECreditUser,
  createE2EFreeGuest,
  type E2ECreditUser,
  type E2EFundedGuest,
} from "../../ai-stream/testing/e2e-credit-user";
import { getStorageAdapter } from "../../chat/storage/index";
import { parseStorageFileRef } from "../../chat/storage/storage-url";
import { resolveTestAdminUser } from "../../../tooling/testing/testing-suite/resolve-test-user";
import { ModelSelectionType } from "../../skills/enum";
import {
  TtsModelId,
  type VoiceModelSelection,
  voiceModelSelectionSchema,
} from "../models";
import { scopedTranslation as ttsScopedTranslation } from "../i18n";
import { TextToSpeechRepository } from "../repository";
import { TtsSynthesis } from "../synthesis";
import { customVoices, voiceCloneConsents } from "./db";
import { scopedTranslation } from "./i18n";
import { VoicesRepository } from "./repository";
import { keepClonedVoice } from "./selection";

const logger = createEndpointLogger(false, defaultLocale);
const { t } = scopedTranslation.scopedT(defaultLocale);
const ttsT = ttsScopedTranslation.scopedT(defaultLocale).t;
const NOT_FOUND = t("errors.notFound.title");
const CLIP = join(
  process.cwd(),
  "src/generated/ai-fixtures/media/test-voice-clone.mp3",
);

/** A real guest lead (the fallback path checks the lead's credits). */
const guest = {
  isPublic: true as const,
  leadId: "",
  roles: [UserPermissionRole.PUBLIC],
};

/** A direct request: no thread, no AI message (Studio, CLI, API). */
function direct(): ReturnType<typeof makeHeadlessContext> {
  return makeHeadlessContext(undefined, undefined, "UTC");
}

/** A tool call inside a chat thread (shared/public thread, skill run). */
function inThread(): ReturnType<typeof makeHeadlessContext> {
  return {
    ...makeHeadlessContext(undefined, crypto.randomUUID(), "UTC"),
    aiMessageId: crypto.randomUUID(),
  };
}

/** The owner's skill or favorite with their cloned voice picked. */
function ownerSkillVoice(voiceId: string): VoiceModelSelection {
  return {
    selectionType: ModelSelectionType.MANUAL,
    manualModelId: TtsModelId.OPENAI_NOVA,
    customVoiceId: voiceId,
  };
}

/** A tool call while that skill runs in a chat. */
function skillRun(voiceId: string): ReturnType<typeof makeHeadlessContext> {
  return {
    ...inThread(),
    resolvedMediaSelections: {
      imageGenModelSelection: { selectionType: ModelSelectionType.FILTERS },
      musicGenModelSelection: { selectionType: ModelSelectionType.FILTERS },
      videoGenModelSelection: { selectionType: ModelSelectionType.FILTERS },
      voiceModelSelection: ownerSkillVoice(voiceId),
    },
  };
}

describe("cloned voices are owner-only", () => {
  let owner: E2ECreditUser | undefined;
  let other: E2ECreditUser | undefined;
  let guestLead: E2EFundedGuest | undefined;
  let voiceId = "";
  let sampleUrl = "";

  beforeAll(async () => {
    owner = await createE2ECreditUser("voice-owner", 50);
    other = await createE2ECreditUser("voice-other", 50);
    guestLead = await createE2EFreeGuest("voice-guest");
    guest.leadId = guestLead.leadId;
    const saved = await VoicesRepository.upload(
      {
        name: "Owner voice",
        fileUpload: {
          files: [
            new File([readFileSync(CLIP)], "owner.mp3", { type: "audio/mpeg" }),
          ],
        },
        sampleSeconds: 5.9,
        consent: true,
      },
      owner.user,
      defaultLocale,
      undefined,
      logger,
      t,
    );
    if (!saved.success) {
      throw new Error(saved.message);
    }
    voiceId = saved.data.id;
    const [row] = await db
      .select({ url: customVoices.sampleUrl })
      .from(customVoices)
      .where(eq(customVoices.id, voiceId));
    sampleUrl = row?.url ?? "";
  }, 60_000);

  afterEach(() => {
    // Restores the synthesis spies of each test.
    spyOn(TtsSynthesis, "run").mockRestore();
    spyOn(TtsSynthesis, "runClone").mockRestore();
  });

  afterAll(async () => {
    const ref = parseStorageFileRef(sampleUrl);
    if (ref) {
      await getStorageAdapter().deleteFile(
        ref.filename.replace(/\.[^.]+$/, ""),
        ref.threadId,
      );
    }
    await db.delete(customVoices).where(eq(customVoices.id, voiceId));
    if (owner) {
      await db
        .delete(voiceCloneConsents)
        .where(eq(voiceCloneConsents.userId, owner.user.id));
    }
    await owner?.remove();
    await other?.remove();
    await guestLead?.remove();
  }, 60_000);

  function speak(
    user: JwtPayloadType,
    ctx: ReturnType<typeof makeHeadlessContext>,
  ): ReturnType<typeof TextToSpeechRepository.convertTextToSpeech> {
    return TextToSpeechRepository.convertTextToSpeech(
      { text: "Say this.", voiceId: TtsModelId.OPENAI_NOVA, customVoiceId: voiceId },
      user,
      defaultLocale,
      logger,
      ttsT,
      ctx,
    );
  }

  /** Stubs both synthesis paths; the stock path answers a known failure. */
  function stubSynthesis(): {
    cloneCalls: () => number;
    stockCalls: () => number;
    stockMessage: string;
  } {
    const failure = fail({
      message: ttsT("post.errors.audioFetchFailed"),
      errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
    });
    const clone = spyOn(TtsSynthesis, "runClone").mockResolvedValue(failure);
    const stock = spyOn(TtsSynthesis, "run").mockResolvedValue(failure);
    return {
      cloneCalls: () => clone.mock.calls.length,
      stockCalls: () => stock.mock.calls.length,
      stockMessage: failure.message,
    };
  }

  const callers: Array<{ name: string; who: () => JwtPayloadType }> = [
    { name: "another user", who: () => other!.user },
    { name: "a guest", who: () => guest },
  ];

  for (const { name, who } of callers) {
    it(`refuses a direct request from ${name} with NOT_FOUND`, async () => {
      const stub = stubSynthesis();
      const result = await speak(who(), direct());
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.errorType.errorKey).toBe(
          ErrorResponseTypes.NOT_FOUND.errorKey,
        );
        expect(result.message).toBe(NOT_FOUND);
      }
      expect(stub.cloneCalls()).toBe(0);
      expect(stub.stockCalls()).toBe(0);
    });

    it(`speaks in the default voice for ${name} in a shared thread, never the clone`, async () => {
      const stub = stubSynthesis();
      const result = await speak(who(), inThread());
      expect(stub.cloneCalls()).toBe(0);
      expect(stub.stockCalls()).toBe(1);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(String(result.message)).toBe(stub.stockMessage);
      }
    });
  }

  it("refuses an admin without impersonation with NOT_FOUND", async () => {
    const stub = stubSynthesis();
    const result = await speak(await resolveTestAdminUser(), direct());
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.message).toBe(NOT_FOUND);
    }
    expect(stub.cloneCalls()).toBe(0);
  });

  it("gives an unknown voice id the same answer (no existence leak)", async () => {
    const result = await VoicesRepository.resolveForSynthesis(
      other!.user,
      crypto.randomUUID(),
      defaultLocale,
      logger,
    );
    const foreign = await VoicesRepository.resolveForSynthesis(
      other!.user,
      voiceId,
      defaultLocale,
      logger,
    );
    expect(result).toEqual(foreign);
  });

  it("lets only the owner resolve the voice", async () => {
    const resolved = await VoicesRepository.resolveForSynthesis(
      owner!.user,
      voiceId,
      defaultLocale,
      logger,
    );
    expect(resolved.success).toBe(true);
  });

  it("keeps other users out of rename, read-aloud and delete", async () => {
    const renamed = await VoicesRepository.update(
      { readAloud: true },
      { id: voiceId },
      other!.user,
      logger,
      t,
    );
    expect(renamed.success).toBe(false);
    const removed = await VoicesRepository.delete(
      { id: voiceId },
      other!.user,
      logger,
      t,
    );
    expect(removed.success).toBe(false);
    const listed = await VoicesRepository.list(other!.user, logger, t);
    expect(listed.success && listed.data.voices).toEqual([]);
  });

  it("speaks the owner's chat replies and read-aloud in the clone", async () => {
    const fromSkill = await VoicesRepository.resolveChatVoice(
      owner!.user,
      ownerSkillVoice(voiceId),
      defaultLocale,
      logger,
    );
    expect(fromSkill?.id).toBe(voiceId);
    expect(fromSkill?.referenceAudio.startsWith("data:audio/")).toBe(true);
    const noClone = await VoicesRepository.resolveChatVoice(
      owner!.user,
      { selectionType: ModelSelectionType.MANUAL, manualModelId: TtsModelId.OPENAI_NOVA },
      defaultLocale,
      logger,
    );
    expect(noClone).toBeNull();
    // "Read chat replies in this voice" covers skills without a clone.
    const readAloud = await VoicesRepository.update(
      { readAloud: true },
      { id: voiceId },
      owner!.user,
      logger,
      t,
    );
    expect(readAloud.success).toBe(true);
    const fromReadAloud = await VoicesRepository.resolveChatVoice(
      owner!.user,
      { selectionType: ModelSelectionType.MANUAL, manualModelId: TtsModelId.OPENAI_NOVA },
      defaultLocale,
      logger,
    );
    expect(fromReadAloud?.id).toBe(voiceId);
    // Reading a reply aloud in the owner's thread synthesizes with the clone.
    const stub = stubSynthesis();
    await speak(owner!.user, inThread());
    expect(stub.cloneCalls()).toBe(1);
    expect(stub.stockCalls()).toBe(0);
  });

  it("uses the clone of the owner's own skill in the AI speech tool", async () => {
    const ctx = skillRun(voiceId);
    const defaults = await TextToSpeechRepository.getRequestDefaults(
      {
        user: owner!.user,
        locale: defaultLocale,
        platform: Platform.AI,
        toolExecutionContext: ctx,
      },
      undefined,
    );
    expect(defaults.customVoiceId).toBe(voiceId);
    const stub = stubSynthesis();
    await TextToSpeechRepository.convertTextToSpeech(
      {
        text: "Say this.",
        voiceId: defaults.voiceId ?? TtsModelId.OPENAI_NOVA,
        customVoiceId: defaults.customVoiceId,
      },
      owner!.user,
      defaultLocale,
      logger,
      ttsT,
      ctx,
    );
    expect(stub.cloneCalls()).toBe(1);
    expect(stub.stockCalls()).toBe(0);
  });

  it("gives another user running the owner's shared skill the default voice", async () => {
    const chat = await VoicesRepository.resolveChatVoice(
      other!.user,
      ownerSkillVoice(voiceId),
      defaultLocale,
      logger,
    );
    expect(chat).toBeNull();
    const ctx = skillRun(voiceId);
    const defaults = await TextToSpeechRepository.getRequestDefaults(
      {
        user: other!.user,
        locale: defaultLocale,
        platform: Platform.AI,
        toolExecutionContext: ctx,
      },
      undefined,
    );
    const stub = stubSynthesis();
    await TextToSpeechRepository.convertTextToSpeech(
      {
        text: "Say this.",
        voiceId: defaults.voiceId ?? TtsModelId.OPENAI_NOVA,
        customVoiceId: defaults.customVoiceId,
      },
      other!.user,
      defaultLocale,
      logger,
      ttsT,
      ctx,
    );
    expect(stub.cloneCalls()).toBe(0);
    expect(stub.stockCalls()).toBe(1);
  });

  it("keeps the picked clone in a skill selection", () => {
    const stored = voiceModelSelectionSchema.parse(ownerSkillVoice(voiceId));
    expect(
      stored.selectionType === ModelSelectionType.MANUAL &&
        stored.customVoiceId,
    ).toBe(voiceId);
    // Switching the stock voice keeps the clone next to it.
    expect(
      keepClonedVoice(
        {
          selectionType: ModelSelectionType.MANUAL,
          manualModelId: TtsModelId.OPENAI_ONYX,
        },
        stored,
      ),
    ).toEqual({
      selectionType: ModelSelectionType.MANUAL,
      manualModelId: TtsModelId.OPENAI_ONYX,
      customVoiceId: voiceId,
    });
  });

  it("blocks the owner too once the voice is blocked", async () => {
    const blocked = await VoicesRepository.block(
      { blocked: true, reason: "Misuse" },
      { id: voiceId },
      await resolveTestAdminUser(),
      logger,
      t,
    );
    expect(blocked.success).toBe(true);
    const stub = stubSynthesis();
    const refused = await speak(owner!.user, direct());
    expect(refused.success).toBe(false);
    if (!refused.success) {
      expect(refused.message).toBe(NOT_FOUND);
    }
    const inChat = await speak(owner!.user, inThread());
    expect(stub.cloneCalls()).toBe(0);
    expect(stub.stockCalls()).toBe(1);
    expect(inChat.success).toBe(false);
  });
});
