/** Synthetic upstream wire fixtures replay through the HTTP handler and the real credit ledger. */
import { and, eq, inArray } from "drizzle-orm";
import { ChatModelId } from "next-vibe/agent/ai-stream/models";
import {
  createE2ECreditUser,
  type E2ECreditUser,
} from "next-vibe/agent/ai-stream/testing/e2e-credit-user";
import { seedFixtureThread } from "next-vibe/agent/ai-stream/testing/fixture-seed";
import { fixtures } from "next-vibe/agent/ai-stream/testing/fixtures.db";
import { FIXTURE_SCOPE_HEADER } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { createEndpointLogger } from "next-vibe/logger/server";
import { sendTestRequest } from "next-vibe/tooling/testing/testing-suite/send-test-request";
import { NextRequest } from "next-vibe/ui/lib/request";
import { afterAll, beforeAll, expect, it } from "vitest";

import apiKeysEndpoints from "@/api-keys/definition";
import { creditTransactions } from "@/credits/db";
import { CreditTransactionType } from "@/credits/enum";
import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";
import { CreditRepository } from "@/credits/repository";

import { scopedTranslation } from "../../i18n";
import { v1RequestOutcomes } from "../../request-outcomes/db";
import { mockV1Providers } from "../../test-providers";
import { POST } from "./route";

const { t } = scopedTranslation.scopedT(defaultLocale);
const { t: creditsT } = creditsScopedTranslation.scopedT(defaultLocale);
const answer = "A rainy evening set the scene for the detective.";
const previousReplayOnly = process.env["VIBE_FIXTURE_REPLAY_ONLY"];

let payer: E2ECreditUser;
let key: string;
let walletIds: string[];
let restoreProviders: (() => void) | undefined;

beforeAll(async () => {
  process.env["VIBE_FIXTURE_REPLAY_ONLY"] = "1";
  restoreProviders = mockV1Providers();
  payer = await createE2ECreditUser("v1-content-filter", 500);
  const created = await sendTestRequest({
    endpoint: apiKeysEndpoints.POST,
    data: { name: "content-filter", acceptProviderPolicies: true },
    user: payer.user,
    toolExecutionContext: undefined,
  });
  expect(created.success).toBe(true);
  key = created.success ? created.data.key : "";
  const pool = await CreditRepository.getUserPool(
    payer.user.id,
    createEndpointLogger(false, defaultLocale),
    creditsT,
    defaultLocale,
  );
  walletIds = pool.success
    ? [pool.data.userWallet, ...pool.data.leadWallets].flatMap((wallet) =>
        wallet ? [wallet.id] : [],
      )
    : [];
  expect(walletIds.length).toBeGreaterThan(0);
});

afterAll(async () => {
  restoreProviders?.();
  if (previousReplayOnly === undefined) {
    delete process.env["VIBE_FIXTURE_REPLAY_ONLY"];
  } else {
    process.env["VIBE_FIXTURE_REPLAY_ONLY"] = previousReplayOnly;
  }
  if (payer) {
    try {
      await db
        .delete(v1RequestOutcomes)
        .where(eq(v1RequestOutcomes.userId, payer.user.id));
    } finally {
      await payer.remove();
    }
  }
});

it.each([
  { fixture: "empty", stream: false },
  { fixture: "empty", stream: true },
  { fixture: "reasoning", stream: false },
  { fixture: "reasoning", stream: true },
  { fixture: "delivered", stream: false },
  { fixture: "delivered", stream: true },
])("settles $fixture provider content_filter output (stream: $stream)", async ({
  fixture,
  stream,
}) => {
  const delivered = fixture === "delivered";
  const model = delivered ? ChatModelId.GPT_6_1_TERRA : ChatModelId.CLAUDE_SONNET_5_5;
  const scope = `e2e:v1-filter:${crypto.randomUUID()}`;
  const ledger = async (): Promise<{ id: string; amount: number }[]> =>
    await db.select({ id: creditTransactions.id, amount: creditTransactions.amount })
      .from(creditTransactions)
      .where(and(
        inArray(creditTransactions.walletId, walletIds),
        eq(creditTransactions.type, CreditTransactionType.USAGE),
      ));

  const before = await ledger();
  try {
    await seedFixtureThread(scope, `v1-filter-${fixture}-${stream ? "stream" : "json"}`, false);
    const response = await POST(
      new NextRequest(`http://localhost/api/${defaultLocale}/v1/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${key}`,
          [FIXTURE_SCOPE_HEADER]: scope,
        },
        body: JSON.stringify({
          model,
          stream,
          stream_options: stream ? { include_usage: true } : undefined,
          messages: [{
            role: "user",
            content: delivered ? "Write the opening line of a detective novel." : "I forgot the password for my own old ZIP archive. What are my options?",
          }],
        }),
      }),
      { params: Promise.resolve({ locale: defaultLocale }) },
    );
    const wire = await response.text();
    const newUsageRows = (await ledger()).filter(
      (row) => !before.some((previous) => previous.id === row.id),
    );
    const creditsBilled = newUsageRows.reduce((credits, row) => credits - row.amount, 0);

    if (delivered) {
      expect(response.status).toBe(200);
      expect(wire).toContain(answer);
      expect(wire).toContain('"finish_reason":"stop"');
      expect(wire).not.toContain("content_filter");
      expect(creditsBilled).toBeGreaterThan(0);
      expect(wire).toContain(`"credits_charged":${creditsBilled}`);
    } else {
      expect(response.status).toBe(stream ? 200 : 400);
      expect(wire).toContain('"code":"content_filter"');
      expect(wire).toContain(t("openai.upstreamContentFiltered"));
      expect(wire).not.toContain('"finish_reason":"content_filter"');
      expect(newUsageRows).toHaveLength(0);
    }
    const outcomes = await db.select({
      errorCode: v1RequestOutcomes.errorCode,
      creditsBilled: v1RequestOutcomes.creditsBilled,
    }).from(v1RequestOutcomes).where(and(
      eq(v1RequestOutcomes.userId, payer.user.id),
      eq(v1RequestOutcomes.model, model),
      eq(v1RequestOutcomes.stream, stream),
    ));
    const expected = delivered
      ? { errorCode: null, creditsBilled }
      : { errorCode: "content_filter", creditsBilled: 0 };
    expect(outcomes).toContainEqual(expected);
  } finally {
    await db.delete(fixtures).where(eq(fixtures.threadId, scope));
  }
});
