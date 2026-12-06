/**
 * Provider cost settle against the database: recorded OpenRouter attempts are
 * matched to the usage ledger (provider_job_id and metadata.providerJobIds),
 * attempts without a streamed cost get the generation-stats lookup (injected,
 * no live calls), and only unledgered attempts count as absorbed cost.
 * The user's ledger rows are never touched.
 */

import { afterAll, describe, expect, it } from "bun:test";
import { eq, inArray } from "drizzle-orm";
import { ChatModelId } from "next-vibe/agent/ai-stream/models";
import { ApiProvider } from "next-vibe/agent/models/models";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { createEndpointLogger } from "next-vibe/logger/server";
import {
  createTestUser,
  deleteTestUser,
} from "next-vibe/tooling/testing/testing-suite/test-users";

import { creditTransactions } from "@/credits/db";
import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";
import { CreditRepository } from "@/credits/repository";

import type { CutOffCostResult } from "../repository/errors/cut-off-cost";
import { providerGenerationAttempts } from "./db";
import { attemptRow } from "./recorder";
import { ProviderCostsRepository } from "./repository";

const logger = createEndpointLogger(false, defaultLocale);
const creditsT = creditsScopedTranslation.scopedT(defaultLocale).t;
const stamp = Date.now();
const ids = {
  ledgeredHead: `gen-${stamp}-SettleLedgerHead`,
  ledgeredStep: `gen-${stamp}-SettleLedgerStep`,
  absorbedStreamed: `gen-${stamp}-SettleAbsorbedStream`,
  absorbedLookup: `gen-${stamp}-SettleAbsorbedLookup`,
  pending404: `gen-${stamp}-SettlePending404`,
};
const rowIds: string[] = [];
const originalDeps = ProviderCostsRepository.deps;

afterAll(async () => {
  ProviderCostsRepository.deps = originalDeps;
  if (rowIds.length > 0) {
    await db
      .delete(providerGenerationAttempts)
      .where(inArray(providerGenerationAttempts.id, rowIds));
  }
});

/** An attempt that became due long ago (sorted ahead of any other row). */
async function insertAttempt(
  generationId: string,
  reportedCostUsd: number | null,
  offsetMs: number,
): Promise<string> {
  const id = crypto.randomUUID();
  rowIds.push(id);
  const startedAt = new Date(Date.now() - 3 * 60 * 60_000);
  await db.insert(providerGenerationAttempts).values({
    ...attemptRow({
      id,
      generationId,
      modelId: ChatModelId.CLAUDE_SONNET_5_5,
      providerModel: "anthropic/claude-sonnet-5.5",
      upstreamProvider: null,
      threadId: null,
      messageId: null,
      attempt: 1,
      httpStatus: 200,
      endedBy: reportedCostUsd === null ? "cancelled" : "body",
      finishReason: reportedCostUsd === null ? null : "content_filter",
      reportedCostUsd,
      startedAt,
      endedAt: startedAt,
    }),
    nextLookupAt: new Date(Date.UTC(2000, 0, 1) + offsetMs),
  });
  return id;
}

describe("ProviderCostsRepository.settle", () => {
  it("prices unledgered attempts and leaves the user's ledger alone", async () => {
    const created = await createTestUser(`provider-costs-${stamp}@example.com`);
    expect(created.success).toBe(true);
    if (!created.success) {
      return;
    }
    const { user } = created.data;
    try {
      await CreditRepository.addUserCredits(
        user.id,
        10,
        "permanent",
        logger,
        creditsT,
      );
      const charge = await CreditRepository.deductCreditsForModelUsage(
        user,
        1,
        ChatModelId.CLAUDE_SONNET_5_5,
        logger,
        creditsT,
        defaultLocale,
        undefined,
        ApiProvider.OPENROUTER,
        undefined,
        {
          providerJobId: ids.ledgeredHead,
          providerJobIds: [ids.ledgeredHead, ids.ledgeredStep],
        },
      );
      expect(charge.success).toBe(true);
      const [ledgerBefore] = await db
        .select()
        .from(creditTransactions)
        .where(eq(creditTransactions.providerJobId, ids.ledgeredHead));

      const headRow = await insertAttempt(ids.ledgeredHead, 0.02, 0);
      // Cut off before its usage chunk, but billed by the turn (estimate).
      const stepRow = await insertAttempt(ids.ledgeredStep, null, 1);
      // content_filter finish: streamed cost, no ledger row.
      const streamedRow = await insertAttempt(ids.absorbedStreamed, 0.086, 2);
      // Cancelled before any chunk: no cost, no ledger row.
      const lookupRow = await insertAttempt(ids.absorbedLookup, null, 3);
      const pendingRow = await insertAttempt(ids.pending404, null, 4);

      const lookups: string[] = [];
      const sleeps: number[] = [];
      ProviderCostsRepository.deps = {
        ...originalDeps,
        sleep: (ms) => {
          sleeps.push(ms);
          return Promise.resolve();
        },
        lookup: (generationId): Promise<CutOffCostResult> => {
          lookups.push(generationId);
          if (generationId === ids.pending404) {
            return Promise.resolve({
              kind: "unavailable",
              reason: "stats-not-ready",
              generationId,
              attempts: 1,
              elapsedMs: 3,
              lastFailure: "HTTP 404",
              responseStatuses: [404],
            });
          }
          return Promise.resolve({
            kind: "reconciled",
            costUsd: generationId === ids.ledgeredStep ? 0.195 : 0.029,
            generationId,
            upstreamProvider: "Anthropic",
            nativePromptTokens: 40_000,
            nativeCompletionTokens: 12,
            providerCancelled: true,
            attempts: 1,
            elapsedMs: 3,
          });
        },
      };

      const result = await ProviderCostsRepository.settle(
        { batchSize: 5, dryRun: false },
        logger,
        defaultLocale,
      );
      expect(result.success).toBe(true);
      if (!result.success) {
        return;
      }
      expect(result.data).toMatchObject({
        claimed: 5,
        settled: 4,
        lookedUp: 3,
        retrying: 1,
        notFound: 0,
        failed: 0,
        ledgered: 2,
      });
      // content_filter 0.086 + cancelled 0.029: OpenRouter billed, we absorb.
      expect(result.data.absorbedCostUsd).toBeCloseTo(0.115, 6);
      expect(lookups).toEqual([
        ids.ledgeredStep,
        ids.absorbedLookup,
        ids.pending404,
      ]);
      expect(sleeps).toHaveLength(2);

      const rows = new Map(
        (
          await db
            .select()
            .from(providerGenerationAttempts)
            .where(inArray(providerGenerationAttempts.id, rowIds))
        ).map((row) => [row.id, row]),
      );
      expect(rows.get(headRow)).toMatchObject({
        lookupState: "settled",
        ledgered: true,
        providerCostUsd: 0.02,
        costSource: "stream-usage",
      });
      expect(rows.get(stepRow)).toMatchObject({
        lookupState: "settled",
        ledgered: true,
        providerCostUsd: 0.195,
        costSource: "generation-lookup",
      });
      expect(rows.get(streamedRow)).toMatchObject({
        lookupState: "settled",
        ledgered: false,
        providerCostUsd: 0.086,
      });
      expect(rows.get(lookupRow)).toMatchObject({
        lookupState: "settled",
        ledgered: false,
        providerCostUsd: 0.029,
        upstreamProvider: "Anthropic",
      });
      const pending = rows.get(pendingRow);
      expect(pending?.lookupState).toBe("pending");
      expect(pending?.lookupAttempts).toBe(1);
      expect(pending?.providerCostUsd).toBeNull();
      expect(pending?.nextLookupAt.getTime()).toBeGreaterThan(Date.now());

      // The user's charge is exactly what it was.
      const [ledgerAfter] = await db
        .select()
        .from(creditTransactions)
        .where(eq(creditTransactions.providerJobId, ids.ledgeredHead));
      expect(ledgerAfter).toEqual(ledgerBefore);
    } finally {
      await deleteTestUser(user.id);
    }
  });
});
