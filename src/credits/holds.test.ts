/**
 * Per-request credit holds: CreditRepository.reserveModelRequest + the
 * model debit that settles them (deductCreditsForModelUsage holdIds).
 *
 * - Concurrent reservations against one small balance never grant more than
 *   the pool can pay; a refused request gets no hold (prod 2026-11-27: two
 *   turns of one pool settled 13 + 26 against 27.54).
 * - Settling debits charge exactly the actual cost (asserted on ledger rows),
 *   the wallet never goes negative, and no hold outlives its debit.
 * - Released, expired and zero-cost holds give their credits back.
 * Requires the dev DB, like the other credits repository tests.
 */

import "server-only";

import { and, eq, inArray, or } from "drizzle-orm";
import { ChatModelId } from "next-vibe/agent/ai-stream/models";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { userLeadLinks } from "next-vibe/identity/lead/db";
import { createEndpointLogger } from "next-vibe/logger/server";
import {
  createTestUser,
  deleteTestUser,
  type TestUser,
} from "next-vibe/tooling/testing/testing-suite/test-users";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import {
  creditHolds,
  creditPacks,
  creditTransactions,
  creditWallets,
} from "./db";
import { CreditTransactionType } from "./enum";
import { scopedTranslation as creditsScopedTranslation } from "./i18n";
import { type CreditHoldGrant, CreditRepository } from "./repository";

const logger = createEndpointLogger(false, defaultLocale);
const creditsT = creditsScopedTranslation.scopedT(defaultLocale).t;
const stamp = Date.now();
const model = ChatModelId.GPT_5_MINI;

/** Credits to 6 decimals, like the ledger. */
function round6(value: number): number {
  return Math.round(value * 1_000_000) / 1_000_000;
}

describe("per-request credit holds", () => {
  let spender: TestUser;
  /** Every hold a test created, removed in afterAll whatever happened. */
  const createdHolds: string[] = [];

  async function reserve(
    desired: number,
    minimum: number,
  ): Promise<CreditHoldGrant> {
    const result = await CreditRepository.reserveModelRequest(
      { user: spender.user, model, desired, minimum },
      logger,
      creditsT,
      defaultLocale,
    );
    expect(result.success).toBe(true);
    if (!result.success) {
      return expect.unreachable("reservation must not fail");
    }
    if (result.data.holdId) {
      createdHolds.push(result.data.holdId);
    }
    return result.data;
  }

  /** Spendable credits nobody holds: a probe hold for everything, released. */
  async function unheld(): Promise<number> {
    const probe = await reserve(1_000_000, 0);
    await CreditRepository.releaseCreditHolds(
      probe.holdId ? [probe.holdId] : [],
      logger,
    );
    return probe.available;
  }

  async function walletIds(): Promise<string[]> {
    const leadIds = (
      await db
        .select({ leadId: userLeadLinks.leadId })
        .from(userLeadLinks)
        .where(eq(userLeadLinks.userId, spender.user.id))
    ).map((row) => row.leadId);
    const rows = await db
      .select({ id: creditWallets.id })
      .from(creditWallets)
      .where(
        leadIds.length > 0
          ? or(
              eq(creditWallets.userId, spender.user.id),
              inArray(creditWallets.leadId, leadIds),
            )
          : eq(creditWallets.userId, spender.user.id),
      );
    return rows.map((row) => row.id);
  }

  /** Credits the ledger debited for one model charge. */
  async function debitedFor(messageId: string): Promise<number> {
    const rows = await db
      .select({ amount: creditTransactions.amount })
      .from(creditTransactions)
      .where(
        and(
          eq(creditTransactions.messageId, messageId),
          eq(creditTransactions.type, CreditTransactionType.USAGE),
        ),
      );
    return round6(rows.reduce((sum, row) => sum - row.amount, 0));
  }

  async function settle(
    actual: number,
    holdIds: string[],
  ): Promise<{ messageId: string; deducted: number; partial: boolean }> {
    const result = await CreditRepository.deductCreditsForModelUsage(
      spender.user,
      actual,
      model,
      logger,
      creditsT,
      defaultLocale,
      undefined,
      undefined,
      undefined,
      undefined,
      holdIds,
    );
    expect(result.success).toBe(true);
    if (!result.success || result.data.messageId === undefined) {
      return expect.unreachable("Expected a recorded model debit");
    }
    return {
      messageId: result.data.messageId,
      deducted: result.data.deducted ?? 0,
      partial: result.data.partialDeduction ?? false,
    };
  }

  async function liveHolds(ids: string[]): Promise<number> {
    if (ids.length === 0) {
      return 0;
    }
    const rows = await db
      .select({ id: creditHolds.id })
      .from(creditHolds)
      .where(inArray(creditHolds.id, ids));
    return rows.length;
  }

  beforeAll(async () => {
    const created = await createTestUser(`credit-holds-${stamp}@example.com`);
    expect(created.success).toBe(true);
    if (!created.success) {
      return;
    }
    spender = created.data;
    // A small paid balance on top of the free allowance.
    const pack = await CreditRepository.addUserCredits(
      spender.user.id,
      10,
      "permanent",
      logger,
      creditsT,
      undefined,
      `credit-holds-${stamp}`,
    );
    expect(pack.success).toBe(true);
  });

  afterAll(async () => {
    if (createdHolds.length > 0) {
      await db.delete(creditHolds).where(inArray(creditHolds.id, createdHolds));
    }
    await deleteTestUser(spender.user.id);
  });

  it("reports every hold of a multi-step reply with the refusal", async () => {
    const total = await unheld();
    const amount = Math.floor((total / 6) * 1_000_000) / 1_000_000;
    const grants = await Promise.all(
      Array.from({ length: 6 }, () => reserve(amount, amount)),
    );
    const ids = grants.flatMap(({ holdId }) => (holdId ? [holdId] : []));
    try {
      expect(ids).toHaveLength(6);
      const refusal = await reserve(total, total);
      expect(refusal.holdId).toBeNull();
      expect(refusal.reserved).toBeCloseTo(amount * 6, 6);
      expect(refusal.activeHolderCount).toBe(6);
      // One running reply keeps one hold per model step: all six are listed,
      // so the chat loop can prove each is fresh.
      expect(refusal.holders).toHaveLength(6);
    } finally {
      await CreditRepository.releaseCreditHolds(ids, logger);
    }
  });

  it("concurrent requests against a small balance never go negative and settle exactly", async () => {
    const total = await unheld();
    expect(total).toBeGreaterThanOrEqual(10);

    // Six parallel requests each want a third of the balance and can run
    // with a quarter: exactly three fit, the other three get no hold.
    const desired = Math.floor((total / 3) * 1_000_000) / 1_000_000;
    const minimum = round6(total / 4);
    const grants = await Promise.all(
      Array.from({ length: 6 }, () => reserve(desired, minimum)),
    );
    const granted = grants.filter((grant) => grant.holdId !== null);
    expect(granted).toHaveLength(3);
    for (const grant of granted) {
      expect(grant.granted).toBe(desired);
    }
    for (const refused of grants.filter((grant) => grant.holdId === null)) {
      expect(refused.granted).toBe(0);
      expect(refused.available).toBeLessThan(minimum);
    }
    expect(
      round6(granted.reduce((sum, g) => sum + g.granted, 0)),
    ).toBeLessThanOrEqual(total);
    expect(await unheld()).toBeLessThan(minimum);

    // Each request finished below its worst case: settle all three at once.
    const actuals = [desired - 0.5, desired - 1.25, desired - 2];
    const settled = await Promise.all(
      granted.map((grant, index) =>
        settle(round6(actuals[index] ?? 0), grant.holdId ? [grant.holdId] : []),
      ),
    );
    for (const [index, charge] of settled.entries()) {
      const actual = round6(actuals[index] ?? 0);
      expect(charge.partial).toBe(false);
      expect(charge.deducted).toBe(actual);
      expect(await debitedFor(charge.messageId)).toBe(actual);
    }
    // The debits deleted their holds in the same transaction.
    expect(
      await liveHolds(
        granted.flatMap((grant) => (grant.holdId ? [grant.holdId] : [])),
      ),
    ).toBe(0);

    const charged = round6(actuals.reduce((sum, actual) => sum + actual, 0));
    expect(await unheld()).toBeCloseTo(total - charged, 6);
    const ids = await walletIds();
    const wallets = await db
      .select({
        balance: creditWallets.balance,
        free: creditWallets.freeCreditsRemaining,
      })
      .from(creditWallets)
      .where(inArray(creditWallets.id, ids));
    for (const wallet of wallets) {
      expect(wallet.balance).toBeGreaterThanOrEqual(0);
      expect(wallet.free).toBeGreaterThanOrEqual(0);
    }
    const packs = await db
      .select({ remaining: creditPacks.remaining })
      .from(creditPacks)
      .where(inArray(creditPacks.walletId, ids));
    for (const pack of packs) {
      expect(pack.remaining).toBeGreaterThanOrEqual(0);
    }
  });

  it("a second stream only gets what the first did not reserve, so neither settlement is capped", async () => {
    const total = await unheld();
    expect(total).toBeGreaterThan(2);
    // Stream A reserves most of the balance; stream B, started in the same
    // second, wants half and is bounded to the rest instead of overlapping.
    const first = await reserve(round6(total * 0.9), round6(total * 0.1));
    const second = await reserve(round6(total * 0.5), round6(total * 0.05));
    expect(first.granted).toBe(round6(total * 0.9));
    expect(second.holdId).not.toBeNull();
    expect(second.granted).toBeCloseTo(total - first.granted, 6);

    const [chargeA, chargeB] = await Promise.all([
      settle(round6(first.granted * 0.95), first.holdId ? [first.holdId] : []),
      settle(second.granted, second.holdId ? [second.holdId] : []),
    ]);
    expect(chargeA.partial).toBe(false);
    expect(chargeB.partial).toBe(false);
    expect(await debitedFor(chargeA.messageId)).toBe(
      round6(first.granted * 0.95),
    );
    expect(await debitedFor(chargeB.messageId)).toBe(second.granted);
    expect(await unheld()).toBeGreaterThanOrEqual(0);
  });

  it("released, expired and zero-cost holds give their credits back", async () => {
    // The tests above spent the balance down: top it up for this one.
    const topUp = await CreditRepository.addUserCredits(
      spender.user.id,
      5,
      "permanent",
      logger,
      creditsT,
      undefined,
      `credit-holds-topup-${stamp}`,
    );
    expect(topUp.success).toBe(true);
    const total = await unheld();
    expect(total).toBeGreaterThanOrEqual(5);
    const minimum = round6(total / 3);

    // Released (a request that failed before any provider cost).
    const all = await reserve(total, minimum);
    expect(all.granted).toBe(total);
    expect((await reserve(minimum, minimum)).holdId).toBeNull();
    await CreditRepository.releaseCreditHolds(
      all.holdId ? [all.holdId] : [],
      logger,
    );
    expect(await unheld()).toBe(total);

    // Expired (the process that held it died).
    const orphan = await reserve(total, minimum);
    expect(orphan.holdId).not.toBeNull();
    await db
      .update(creditHolds)
      .set({ expiresAt: new Date(Date.now() - 1_000) })
      .where(eq(creditHolds.id, orphan.holdId ?? ""));
    const afterExpiry = await reserve(total, minimum);
    expect(afterExpiry.granted).toBe(total);
    expect(await liveHolds(orphan.holdId ? [orphan.holdId] : [])).toBe(0);

    // A zero-cost charge (free step) settles its hold without a debit.
    const free = await CreditRepository.deductCreditsForModelUsage(
      spender.user,
      0,
      model,
      logger,
      creditsT,
      defaultLocale,
      undefined,
      undefined,
      undefined,
      undefined,
      afterExpiry.holdId ? [afterExpiry.holdId] : [],
    );
    expect(free.success).toBe(true);
    expect(
      await liveHolds(afterExpiry.holdId ? [afterExpiry.holdId] : []),
    ).toBe(0);
    expect(await unheld()).toBe(total);
  });
});
