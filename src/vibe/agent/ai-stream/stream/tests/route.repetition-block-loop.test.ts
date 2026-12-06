/**
 * Line-block loop stop, end to end (prod 2026-12-06, thread 1ef47656: GLM 5.3
 * Flash Uncensored repeated a rule plus a 184-char image link line 70 times;
 * the phrase guard only knew units up to 40 chars and let it run until the
 * user stopped it). A replayed provider stream answers, then loops the block:
 * the turn must abort the provider request, keep the answer with ONE copy of
 * the block, store the "repeated itself" finish reason and notice.
 *
 * The SSE fixture is synthetic and built by this test (no recorded paid
 * call): its own file in its own folder, removed again afterwards.
 */

import { existsSync, mkdirSync, rmdirSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { afterAll, afterEach, beforeAll, expect, it } from "bun:test";
import { and, eq } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { createEndpointLogger } from "next-vibe/logger/server";

import { creditTransactions, creditWallets } from "@/credits/db";
import { scopedTranslation as creditsTranslation } from "@/credits/i18n";
import { CreditRepository } from "@/credits/repository";

import { DefaultFolderId } from "../../../../core/execution-context";
import { chatMessages } from "../../../chat/db";
import { ChatMessageRole } from "../../../chat/enum";
import { NO_SKILL_ID } from "../../../skills/constants";
import { ChatModelId, getChatModelById } from "../../models";
import { AiStreamRepository } from "../../repository";
import {
  REPETITION_LOOP_FINISH_REASON,
  StreamErrorType,
} from "../../repository/core/constants";
import { estimateCutOffStepCost } from "../../repository/loop/token-accumulator";
import { createE2ECreditUser, drainCredits } from "../../testing/e2e-credit-user";
import {
  cacheDir,
  fileStem,
  isFixtureReplayOnly,
  resolveInstanceName,
  slugify,
} from "../../testing/fetch-cache";
import { seedFixtureThread } from "../../testing/fixture-seed";
import { fixtures } from "../../testing/fixtures.db";
import { scopedTranslation } from "../i18n";

const PREFIX = "repetition-block-loop-abort";
/** The model of the prod incident. OpenRouter models are caught earlier by
 *  that provider's own garbled-output retry (repetition-loop rule). */
const MODEL = ChatModelId.GLM_5_3_FLASH_UNCENSORED;
const RESPONSE_ID = "chatcmpl-repetition-block-loop-fixture";
const ANSWER = "Here is the new portrait. It keeps the face and the light.";
const LOOP_UNIT =
  "\n\n---\n\n**[Portrait v2: soft light, window seat](https://unbottled.ai/api/en-GLOBAL/agent/chat/files/1ef47656-419b-4440-883d-985208b0a15a/b8a10b59-7d19-4005-a7a1-2b7a1c4a0952.png)**";
/** Repeats the model would have produced: far past the guard's cut. */
const LOOP_CHUNKS = 70;
/** Completion tokens the provider would report for the full loop. */
const FULL_LOOP_COMPLETION_TOKENS = 4_000;

const cleanups: Array<() => Promise<void>> = [];
let fixtureFile = "";

function chunk(delta: { content?: string }, finishReason: string | null, usage?: object): string {
  return `data: ${JSON.stringify({
    id: RESPONSE_ID,
    object: "chat.completion.chunk",
    created: 1796600000,
    model: getChatModelById(MODEL).providerModel,
    choices: [{ index: 0, delta, finish_reason: finishReason }],
    ...(usage ? { usage } : {}),
  })}`;
}

beforeAll(async () => {
  const dir = cacheDir(PREFIX);
  mkdirSync(dir, { recursive: true });
  const stem = fileStem(
    await resolveInstanceName(),
    slugify(getChatModelById(MODEL).providerModel),
    1,
  );
  fixtureFile = join(dir, `${stem}-res.json`);
  const events = [
    chunk({ content: ANSWER }, null),
    ...Array.from({ length: LOOP_CHUNKS }, () => chunk({ content: LOOP_UNIT }, null)),
    chunk({}, "stop", {
      prompt_tokens: 900,
      completion_tokens: FULL_LOOP_COMPLETION_TOKENS,
      total_tokens: 900 + FULL_LOOP_COMPLETION_TOKENS,
    }),
    "data: [DONE]",
  ];
  writeFileSync(
    fixtureFile,
    `${JSON.stringify(
      {
        type: "sse",
        url: "https://provider.invalid/v1/chat/completions",
        status: 200,
        headers: { "content-type": "text/event-stream" },
        events,
      },
      null,
      2,
    )}\n`,
  );
});

afterEach(async () => {
  for (const cleanup of cleanups.splice(0).reverse()) {
    await cleanup();
  }
});

afterAll(() => {
  // Only the file this test wrote, then its folder once empty.
  if (fixtureFile && existsSync(fixtureFile)) {
    unlinkSync(fixtureFile);
  }
  try {
    rmdirSync(cacheDir(PREFIX));
  } catch {
    // Not empty (another run's file): leave it.
  }
});

it("aborts a line-block loop and keeps one copy of the block", async () => {
  expect(isFixtureReplayOnly(undefined)).toBe(true);
  const logger = createEndpointLogger(false, defaultLocale);
  const { t } = scopedTranslation.scopedT(defaultLocale);
  const { t: creditsT } = creditsTranslation.scopedT(defaultLocale);
  const buyer = await createE2ECreditUser("repetition-block-loop-abort", 0);
  cleanups.push(buyer.remove);
  await drainCredits(buyer.user);
  const funded = await CreditRepository.addUserCredits(
    buyer.user.id,
    500,
    "permanent",
    logger,
    creditsT,
  );
  expect(funded.success).toBe(true);

  const threadId = crypto.randomUUID();
  cleanups.push(async () => {
    await db.delete(fixtures).where(eq(fixtures.threadId, threadId));
  });
  await seedFixtureThread(threadId, PREFIX, false);

  const result = await AiStreamRepository.createAiStream({
    awaitResult: true,
    locale: defaultLocale,
    logger,
    user: buyer.user,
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
      content: "Make the portrait softer and send me the link.",
      role: ChatMessageRole.USER,
      model: MODEL,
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

  const [ledger, fixture, messages] = await Promise.all([
    db
      .select({
        amount: creditTransactions.amount,
        metadata: creditTransactions.metadata,
      })
      .from(creditTransactions)
      .innerJoin(creditWallets, eq(creditTransactions.walletId, creditWallets.id))
      .where(
        and(
          eq(creditWallets.userId, buyer.user.id),
          eq(creditTransactions.modelId, MODEL),
        ),
      ),
    db.select().from(fixtures).where(eq(fixtures.threadId, threadId)),
    db.select().from(chatMessages).where(eq(chatMessages.threadId, threadId)),
  ]);

  // One provider request, cut by the loop guard.
  expect(fixture[0]?.counter).toBe(1);

  // The answer is kept with the phrase once, marked as stopped by the guard.
  const answers = messages.filter(({ role }) => role === ChatMessageRole.ASSISTANT);
  expect(answers.map(({ content }) => content?.trim())).toEqual([`${ANSWER}${LOOP_UNIT}`.trim()]);
  const answerMeta = answers[0]?.metadata;
  expect(answerMeta?.finishReason).toBe(REPETITION_LOOP_FINISH_REASON);
  // Billed tokens cover what streamed up to the abort, never the full loop.
  expect(answerMeta?.completionTokens ?? 0).toBeGreaterThan(0);
  expect(answerMeta?.completionTokens ?? Infinity).toBeLessThan(FULL_LOOP_COMPLETION_TOKENS / 10);

  // The neutral notice the chat shows: "the model repeated itself".
  const notices = messages.filter(({ role }) => role === ChatMessageRole.ERROR);
  expect(notices.map(({ errorType }) => errorType)).toEqual([StreamErrorType.REPETITION_LOOP]);
  expect(notices[0]?.content).toBe(t("info.repetitionLoop"));

  // Ledger: one model debit for the cut request, priced from the streamed
  // tokens (not the 4,000-token loop the provider would have reported).
  expect(ledger).toHaveLength(1);
  const [debit] = ledger;
  expect(debit?.amount ?? 0).toBeLessThan(0);
  const metadata = debit?.metadata;
  expect(metadata && "billingBasis" in metadata ? metadata.billingBasis : undefined).toBe(
    "token_price",
  );
  expect(
    metadata && "fallbackCostUsd" in metadata ? (metadata.fallbackCostUsd ?? 0) : 0,
  ).toBeGreaterThan(0);
  const fullLoopCredits = estimateCutOffStepCost(
    getChatModelById(MODEL),
    900,
    FULL_LOOP_COMPLETION_TOKENS,
    0,
  ).credits;
  expect(Math.abs(debit?.amount ?? 0)).toBeLessThan(fullLoopCredits);
  expect(answerMeta?.creditCost).toBe(Math.abs(debit?.amount ?? 0));
}, 60_000);
