/**
 * One real native Claude turn through the whole loop, recorded once as a parts
 * fixture (`http-cache/native-claude-turn/`) and replayed from then on: no CLI
 * process, no network, no quota. Asserts the turn's answer, the native
 * built-in tool row (`native:claude:Write`) and a metered charge.
 *
 * Re-record (paid, needs `claude` logged in + NATIVE_AGENT_ENABLED=true): delete
 * ONLY the ordinal's `-res.json` pair and run without VIBE_FIXTURE_REPLAY_ONLY.
 */

import { afterEach, expect, it } from "bun:test";
import { eq } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { createEndpointLogger } from "next-vibe/logger/server";
import { resolveTestAdminUser } from "next-vibe/tooling/testing/testing-suite/resolve-test-user";

import { DefaultFolderId } from "../../../../../core/execution-context";
import { chatMessages, chatThreads } from "../../../../chat/db";
import { ChatMessageRole } from "../../../../chat/enum";
import { sumGroupCreditCost } from "../../../../chat/threads/[threadId]/messages/widget/message-grouping";
import { NO_SKILL_ID } from "../../../../skills/constants";
import { ChatModelId } from "../../../models";
import { AiStreamRepository } from "../../../repository";
import { scopedTranslation } from "../../../stream/i18n";
import { seedFixtureThread } from "../../../testing/fixture-seed";
import { fixtures } from "../../../testing/fixtures.db";

const PREFIX = "native-claude-turn";

const cleanups: Array<() => Promise<void>> = [];

afterEach(async () => {
  for (const cleanup of cleanups.splice(0).reverse()) {
    await cleanup();
  }
});

it("runs one native Claude turn with a built-in tool and replays it", async () => {
  const logger = createEndpointLogger(false, defaultLocale);
  const { t } = scopedTranslation.scopedT(defaultLocale);
  const admin = await resolveTestAdminUser();

  const threadId = crypto.randomUUID();
  cleanups.push(async () => {
    await db.delete(fixtures).where(eq(fixtures.threadId, threadId));
    // Keep the thread to look at it in the browser (local dev DB only).
    if (process.env["NATIVE_TURN_KEEP_THREAD"] !== "1") {
      await db.delete(chatThreads).where(eq(chatThreads.id, threadId));
    }
  });
  await seedFixtureThread(threadId, PREFIX, false);

  const result = await AiStreamRepository.createAiStream({
    awaitResult: true,
    locale: defaultLocale,
    logger,
    user: admin,
    request: undefined,
    t,
    subAgentDepth: 0,
    excludeMemories: true,
    skipUncensoredConsentGate: true,
    fixtureScopeId: threadId,
    data: {
      operation: "send",
      rootFolderId: DefaultFolderId.PRIVATE,
      threadId,
      userMessageId: crypto.randomUUID(),
      parentMessageId: null,
      content:
        "Use your Write tool to create the file native-ok.txt containing the single word ok. Then reply with exactly: NATIVE_OK",
      role: ChatMessageRole.USER,
      model: ChatModelId.NATIVE_CLAUDE_HAIKU,
      skill: NO_SKILL_ID,
      favoriteConfig: null,
      toolConfirmations: null,
      messageHistory: [],
      voiceMode: { enabled: false },
      audioInput: { file: null },
      resumeToken: null,
      timezone: "UTC",
      attachments: null,
      executionContext: { mode: "local" },
    },
  });
  expect(result.success).toBe(true);
  expect(result.success ? result.data.lastAiMessageContent : "").toContain(
    "NATIVE_OK",
  );

  const [messages, fixture] = await Promise.all([
    db.select().from(chatMessages).where(eq(chatMessages.threadId, threadId)),
    db.select().from(fixtures).where(eq(fixtures.threadId, threadId)),
  ]);
  // Exactly one external call: the native turn itself.
  expect(fixture[0]?.counter).toBe(1);

  const toolNames = messages
    .filter((message) => message.role === ChatMessageRole.TOOL)
    .map((message) => message.metadata?.toolCall?.toolName);
  expect(toolNames).toContain("native:claude:Write");

  const assistant = messages.filter(
    (message) => message.role === ChatMessageRole.ASSISTANT,
  );
  expect(assistant.length).toBeGreaterThan(0);
  // Billed by the native meter at the token price list (replay: the step's
  // finish usage; live: every hidden request), never from the CLI's cost.
  expect(sumGroupCreditCost(messages) ?? 0).toBeGreaterThan(0);
}, 300_000);
