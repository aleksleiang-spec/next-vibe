/**
 * Admin revoke-credits: integration tests against the real DB.
 * Revoke by pack, by amount across packs (newest first), over-revoke clamps
 * at 0, non-admin is forbidden, and every drained pack leaves one REFUND
 * ledger row plus one credit_grant_audit row with the admin as actor.
 */

import "server-only";

import { and, eq, sql } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import { db } from "next-vibe/database";
import { createEndpointLogger } from "next-vibe/logger/server";
import { resolveTestAdminUser } from "next-vibe/tooling/testing/testing-suite/resolve-test-user";
import { sendTestRequest } from "next-vibe/tooling/testing/testing-suite/send-test-request";
import {
  createTestUser,
  deleteTestUser,
  type TestUser,
} from "next-vibe/tooling/testing/testing-suite/test-users";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import {
  creditGrantAudit,
  creditPacks,
  creditTransactions,
  creditWallets,
} from "../db";
import { CreditPackType, CreditTransactionType } from "../enum";
import { scopedTranslation as creditsScopedTranslation } from "../i18n";
import { CreditRepository } from "../repository";
import definitions from "./definition";
import { CreditRevokeReason } from "./enum";
import { ADMIN_REVOKE_LEDGER_REASON } from "./repository";

const logger = createEndpointLogger(false, defaultLocale);
const creditsT = creditsScopedTranslation.scopedT(defaultLocale).t;
const stamp = Date.now();

let customer: TestUser;
let outsider: TestUser;
let adminId: string;
const packs: { oldest: string; middle: string; newest: string } = {
  oldest: "",
  middle: "",
  newest: "",
};

async function grantPack(userId: string, amount: number): Promise<string> {
  const granted = await CreditRepository.addUserCredits(
    userId,
    amount,
    "permanent",
    logger,
    creditsT,
  );
  expect(granted.success, JSON.stringify(granted)).toBe(true);
  return granted.success ? (granted.data.packId ?? "") : "";
}

async function remaining(packId: string): Promise<number> {
  const [pack] = await db
    .select({ remaining: creditPacks.remaining })
    .from(creditPacks)
    .where(eq(creditPacks.id, packId));
  return pack?.remaining ?? -1;
}

async function walletBalance(userId: string): Promise<number> {
  const [wallet] = await db
    .select({ balance: creditWallets.balance })
    .from(creditWallets)
    .where(eq(creditWallets.userId, userId));
  return wallet?.balance ?? 0;
}

async function revokeRows(packId: string): Promise<
  Array<{
    id: string;
    amount: number;
    balanceAfter: number;
    reason: string | null;
    revokeReason: string | null;
    note: string | null;
  }>
> {
  return await db
    .select({
      id: creditTransactions.id,
      amount: creditTransactions.amount,
      balanceAfter: creditTransactions.balanceAfter,
      reason: sql<string | null>`${creditTransactions.metadata}->>'reason'`,
      revokeReason: sql<
        string | null
      >`${creditTransactions.metadata}->>'revokeReason'`,
      note: sql<string | null>`${creditTransactions.metadata}->>'note'`,
    })
    .from(creditTransactions)
    .where(
      and(
        eq(creditTransactions.packId, packId),
        eq(creditTransactions.type, CreditTransactionType.REFUND),
      ),
    );
}

describe("revoke-credits", () => {
  beforeAll(async () => {
    const c = await createTestUser(`revoke-customer-${stamp}@example.com`);
    const o = await createTestUser(`revoke-outsider-${stamp}@example.com`);
    expect(c.success && o.success).toBe(true);
    if (!c.success || !o.success) {
      return;
    }
    customer = c.data;
    outsider = o.data;
    adminId = (await resolveTestAdminUser()).id;
    // Sequential grants: distinct createdAt, so newest-first is deterministic
    packs.oldest = await grantPack(customer.user.id, 1000);
    packs.middle = await grantPack(customer.user.id, 400);
    packs.newest = await grantPack(customer.user.id, 300);
  }, 60_000);

  afterAll(async () => {
    await deleteTestUser(customer.user.id);
    await deleteTestUser(outsider.user.id);
  }, 60_000);

  it("non-admin is forbidden and nothing moves", async () => {
    const before = await walletBalance(customer.user.id);
    const res = await sendTestRequest({
      endpoint: definitions.POST,
      user: outsider.user,
      data: {
        userId: customer.user.id,
        packId: packs.middle,
        reason: CreditRevokeReason.CORRECTION,
      },
      toolExecutionContext: undefined,
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      expect([
        ErrorResponseTypes.FORBIDDEN.errorCode,
        ErrorResponseTypes.UNAUTHORIZED.errorCode,
      ]).toContain(res.errorType.errorCode);
    }
    expect(await walletBalance(customer.user.id)).toBe(before);
    expect(await remaining(packs.middle)).toBe(400);
  });

  it("refuses a pack id together with an amount", async () => {
    const res = await sendTestRequest({
      endpoint: definitions.POST,
      data: {
        userId: customer.user.id,
        packId: packs.middle,
        amount: 10,
        reason: CreditRevokeReason.CORRECTION,
      },
      toolExecutionContext: undefined,
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.errorType.errorCode).toBe(
        ErrorResponseTypes.VALIDATION_ERROR.errorCode,
      );
    }
  });

  it("a pack of another account is NOT_FOUND", async () => {
    const res = await sendTestRequest({
      endpoint: definitions.POST,
      data: {
        userId: outsider.user.id,
        packId: packs.middle,
        reason: CreditRevokeReason.CORRECTION,
      },
      toolExecutionContext: undefined,
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.errorType.errorCode).toBe(
        ErrorResponseTypes.NOT_FOUND.errorCode,
      );
    }
    expect(await remaining(packs.middle)).toBe(400);
  });

  it("revokes everything left in one pack, with ledger and audit rows", async () => {
    const before = await walletBalance(customer.user.id);
    const res = await sendTestRequest({
      endpoint: definitions.POST,
      data: {
        userId: customer.user.id,
        packId: packs.middle,
        reason: CreditRevokeReason.FRAUD_REFUND,
        note: "Whop refund test",
      },
      toolExecutionContext: undefined,
    });
    expect(res.success, JSON.stringify(res)).toBe(true);
    if (!res.success) {
      return;
    }
    expect(res.data.requestedCredits).toBe(400);
    expect(res.data.revokedCredits).toBe(400);
    expect(res.data.unrecoveredCredits).toBe(0);
    expect(res.data.balanceAfter).toBe(before - 400);
    expect(res.data.packs).toHaveLength(1);
    expect(await remaining(packs.middle)).toBe(0);
    expect(await walletBalance(customer.user.id)).toBe(before - 400);
    // The other packs are untouched
    expect(await remaining(packs.oldest)).toBe(1000);
    expect(await remaining(packs.newest)).toBe(300);

    const rows = await revokeRows(packs.middle);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      id: res.data.packs[0]?.transactionId,
      amount: -400,
      balanceAfter: before - 400,
      reason: ADMIN_REVOKE_LEDGER_REASON,
      revokeReason: CreditRevokeReason.FRAUD_REFUND,
      note: "Whop refund test",
    });
    const audit = await db
      .select()
      .from(creditGrantAudit)
      .where(eq(creditGrantAudit.transactionId, rows[0]?.id ?? ""));
    expect(audit).toHaveLength(1);
    expect(audit[0]).toMatchObject({
      packId: packs.middle,
      targetUserId: customer.user.id,
      amount: -400,
      grantReason: CreditRevokeReason.FRAUD_REFUND,
      actorUserId: adminId,
    });
  });

  it("revokes an amount across packs, newest first", async () => {
    const before = await walletBalance(customer.user.id);
    const res = await sendTestRequest({
      endpoint: definitions.POST,
      data: {
        userId: customer.user.id,
        amount: 450,
        reason: CreditRevokeReason.DUPLICATE_GRANT,
      },
      toolExecutionContext: undefined,
    });
    expect(res.success, JSON.stringify(res)).toBe(true);
    if (!res.success) {
      return;
    }
    // newest (300) drains fully, middle is already empty, oldest gives 150
    expect(res.data.revokedCredits).toBe(450);
    expect(res.data.unrecoveredCredits).toBe(0);
    expect(res.data.packs.map((p) => [p.packId, p.revoked, p.remaining])).toEqual([
      [packs.newest, 300, 0],
      [packs.oldest, 150, 850],
    ]);
    expect(await remaining(packs.newest)).toBe(0);
    expect(await remaining(packs.oldest)).toBe(850);
    expect(await walletBalance(customer.user.id)).toBe(before - 450);

    const newestRows = await revokeRows(packs.newest);
    const oldestRows = await revokeRows(packs.oldest);
    expect(newestRows).toHaveLength(1);
    expect(oldestRows).toHaveLength(1);
    expect(newestRows[0]).toMatchObject({
      amount: -300,
      balanceAfter: before - 300,
      revokeReason: CreditRevokeReason.DUPLICATE_GRANT,
    });
    expect(oldestRows[0]).toMatchObject({
      amount: -150,
      balanceAfter: before - 450,
    });
    const audit = await db
      .select({ amount: creditGrantAudit.amount })
      .from(creditGrantAudit)
      .where(
        and(
          eq(creditGrantAudit.targetUserId, customer.user.id),
          eq(creditGrantAudit.grantReason, CreditRevokeReason.DUPLICATE_GRANT),
        ),
      );
    expect(audit.map((row) => row.amount).toSorted((a, b) => a - b)).toEqual([
      -300, -150,
    ]);
  });

  it("an over-revoke clamps at 0 and reports the shortfall", async () => {
    const before = await walletBalance(customer.user.id);
    const packTotal = (
      await db
        .select({ remaining: creditPacks.remaining })
        .from(creditPacks)
        .innerJoin(creditWallets, eq(creditWallets.id, creditPacks.walletId))
        .where(
          and(
            eq(creditWallets.userId, customer.user.id),
            sql`${creditPacks.type} <> ${CreditPackType.EARNED}`,
          ),
        )
    ).reduce((sum, pack) => sum + pack.remaining, 0);
    expect(packTotal).toBeGreaterThanOrEqual(850);

    const res = await sendTestRequest({
      endpoint: definitions.POST,
      data: {
        userId: customer.user.id,
        amount: packTotal + 5000,
        reason: CreditRevokeReason.CHARGEBACK,
      },
      toolExecutionContext: undefined,
    });
    expect(res.success, JSON.stringify(res)).toBe(true);
    if (!res.success) {
      return;
    }
    expect(res.data.revokedCredits).toBe(packTotal);
    expect(res.data.unrecoveredCredits).toBe(5000);
    expect(res.data.balanceAfter).toBe(Math.max(0, before - packTotal));
    expect(await remaining(packs.oldest)).toBe(0);
    expect(await walletBalance(customer.user.id)).toBeGreaterThanOrEqual(0);

    // A second revoke finds nothing left and writes nothing
    const again = await sendTestRequest({
      endpoint: definitions.POST,
      data: {
        userId: customer.user.id,
        packId: packs.oldest,
        reason: CreditRevokeReason.CHARGEBACK,
      },
      toolExecutionContext: undefined,
    });
    expect(again.success).toBe(true);
    if (again.success) {
      expect(again.data.revokedCredits).toBe(0);
      expect(again.data.packs).toHaveLength(0);
    }
    expect(await revokeRows(packs.oldest)).toHaveLength(2);
  });
});
