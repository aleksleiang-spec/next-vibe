/**
 * Public free-tier cap: atomic increments, hard gate, single-request clamp,
 * per-lead / per-IP sub-caps. Requires the dev DB (same as other repository tests).
 */

import assert from "node:assert/strict";

import { eq, inArray } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { createEndpointLogger } from "next-vibe/logger/server";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import { creditTransactions, creditWallets } from "../db";
import { CreditTransactionType } from "../enum";
import {
  publicCapEvents,
  publicCapReservations,
  publicCapSpenders,
  publicFreeTierDailyCap,
} from "./db";
import { NEWCOMER_FREE_CREDITS } from "./newcomer";
import { PublicCapRepository } from "./repository";

const logger = createEndpointLogger(false, defaultLocale);

let saved: typeof publicFreeTierDailyCap.$inferSelect | undefined;
const testLeads: string[] = [];
const testIpHashes: string[] = [];
const testPools: string[] = [];
const testWallets: string[] = [];

/** A pool that has not used any free credits yet (served past 80%). */
const newcomer = { leadWalletIds: [] };

/** A wallet whose history holds `used` free credits, split over two months. */
async function walletWithFreeUse(used: number): Promise<string> {
  const [wallet] = await db
    .insert(creditWallets)
    .values({ freeCreditsRemaining: 0 })
    .returning({ id: creditWallets.id });
  assert(wallet, "test wallet missing");
  testWallets.push(wallet.id);
  await db.insert(creditTransactions).values(
    [
      { period: "2026-01", part: used / 2 },
      { period: "2026-02", part: used / 2 },
    ].map(({ period, part }) => ({
      walletId: wallet.id,
      amount: -part,
      balanceAfter: 0,
      type: CreditTransactionType.USAGE,
      freePeriodId: period,
      metadata: { cost: part, freeCreditsUsed: part, packCreditsUsed: 0 },
    })),
  );
  return wallet.id;
}

function pool(tag: string): string {
  const key = `lead:cap-test-pool-${tag}-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
  testPools.push(key);
  return key;
}

function lead(tag: string): string {
  const id = `cap-test-${tag}-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
  testLeads.push(id);
  return id;
}

async function setRow(
  patch: Partial<typeof publicFreeTierDailyCap.$inferInsert>,
): Promise<void> {
  assert(saved, "cap row missing");
  await db
    .update(publicFreeTierDailyCap)
    .set({ lastResetAt: new Date(), ...patch })
    .where(eq(publicFreeTierDailyCap.id, saved.id));
}

async function spend(): Promise<number> {
  const [row] = await db.select().from(publicFreeTierDailyCap).limit(1);
  return row?.spendToday ?? -1;
}

beforeAll(async () => {
  let [row] = await db.select().from(publicFreeTierDailyCap).limit(1);
  if (!row) {
    [row] = await db
      .insert(publicFreeTierDailyCap)
      .values({ capAmount: 500, spendToday: 0 })
      .returning();
  }
  saved = row;
});

afterAll(async () => {
  if (saved) {
    await db
      .update(publicFreeTierDailyCap)
      .set({
        spendToday: saved.spendToday,
        capAmount: saved.capAmount,
        perLeadCap: saved.perLeadCap,
        perIpCap: saved.perIpCap,
        lastResetAt: saved.lastResetAt,
      })
      .where(eq(publicFreeTierDailyCap.id, saved.id));
  }
  await db
    .delete(publicCapSpenders)
    .where(inArray(publicCapSpenders.key, [...testLeads, ...testIpHashes]));
  if (testPools.length > 0) {
    await db
      .delete(publicCapReservations)
      .where(inArray(publicCapReservations.poolKey, testPools));
  }
  if (testLeads.length > 0) {
    await db
      .delete(publicCapEvents)
      .where(inArray(publicCapEvents.leadId, testLeads));
  }
  if (testWallets.length > 0) {
    // Cascades to the test transactions.
    await db.delete(creditWallets).where(inArray(creditWallets.id, testWallets));
  }
});

describe("PublicCapRepository", () => {
  it("parallel increments are atomic (no lost updates)", async () => {
    await setRow({ spendToday: 0, capAmount: 1000 });
    await Promise.all(
      Array.from({ length: 40 }, () =>
        PublicCapRepository.incrementSpend(1.5, logger),
      ),
    );
    expect(await spend()).toBeCloseTo(60, 5);
  });

  it("rejects all requests once the cap is reached", async () => {
    await setRow({ spendToday: 100, capAmount: 100 });
    const res = await PublicCapRepository.gate(
      {
        leadId: lead("a"),
        ipAddress: undefined,
        expectedCost: 0.1,
        model: "m",
      },
      logger,
      defaultLocale,
    );
    expect(res.success).toBe(false);
  });

  it("tapers expensive requests once 80% of the pool is spent", async () => {
    await setRow({ spendToday: 4800, capAmount: 5000, perLeadCap: 5000 });
    // 200 left: the ceiling is 2 credits per request.
    const refused = await PublicCapRepository.gate(
      { leadId: lead("taper-a"), ipAddress: undefined, expectedCost: 8, model: "m", freeHistory: newcomer },
      logger,
      defaultLocale,
    );
    assert(!refused.success);
    expect(refused.allowance).toEqual({
      scope: "pool",
      remaining: 2,
      requestedCredits: 8,
      resetsAt: expect.any(String),
    });
    const cheap = await PublicCapRepository.gate(
      { leadId: lead("taper-b"), ipAddress: undefined, expectedCost: 1.3, model: "m", freeHistory: newcomer },
      logger,
      defaultLocale,
    );
    expect(cheap.success).toBe(true);
  });

  it("rejects a single request larger than the remaining pool", async () => {
    await setRow({ spendToday: 99, capAmount: 100 });
    const res = await PublicCapRepository.gate(
      {
        leadId: lead("b"),
        ipAddress: undefined,
        expectedCost: 5,
        model: "m",
        freeHistory: newcomer,
      },
      logger,
      defaultLocale,
    );
    assert(!res.success);
    expect(res.allowance).toEqual({
      scope: "pool",
      remaining: 0.5,
      requestedCredits: 5,
      resetsAt: expect.any(String),
    });
    const ok = await PublicCapRepository.gate(
      {
        leadId: lead("c"),
        ipAddress: undefined,
        expectedCost: 0.5,
        model: "m",
        freeHistory: newcomer,
      },
      logger,
      defaultLocale,
    );
    expect(ok.success).toBe(true);
  });

  it("per-lead sub-cap blocks the outlier while others proceed", async () => {
    await setRow({ spendToday: 0, capAmount: 1000, perLeadCap: 10 });
    const abuser = lead("abuser");
    const other = lead("other");
    await PublicCapRepository.incrementSpend(10, logger, { leadId: abuser });
    const blocked = await PublicCapRepository.gate(
      { leadId: abuser, ipAddress: undefined, expectedCost: 1, model: "m" },
      logger,
      defaultLocale,
    );
    const fine = await PublicCapRepository.gate(
      { leadId: other, ipAddress: undefined, expectedCost: 1, model: "m" },
      logger,
      defaultLocale,
    );
    expect(blocked.success).toBe(false);
    expect(fine.success).toBe(true);
  });

  it("tells the client why, what is left today and when it resets", async () => {
    await setRow({ spendToday: 0, capAmount: 1000, perLeadCap: 10 });
    const id = lead("allowance");
    await PublicCapRepository.incrementSpend(8, logger, { leadId: id });
    const caller = await PublicCapRepository.gate(
      { leadId: id, ipAddress: undefined, expectedCost: 3, model: "m" },
      logger,
      defaultLocale,
    );
    assert(!caller.success);
    expect(caller.allowance?.scope).toBe("caller");
    expect(caller.allowance?.remaining).toBeCloseTo(2, 5);
    expect(caller.allowance?.requestedCredits).toBe(3);
    expect(new Date(caller.allowance?.resetsAt ?? 0).getTime()).toBeGreaterThan(
      Date.now(),
    );

    await setRow({ spendToday: 1000, capAmount: 1000 });
    const pooled = await PublicCapRepository.gate(
      {
        leadId: lead("pool"),
        ipAddress: undefined,
        expectedCost: 1,
        model: "m",
      },
      logger,
      defaultLocale,
    );
    assert(!pooled.success);
    expect(pooled.allowance).toEqual({
      scope: "pool",
      remaining: 0,
      resetsAt: expect.any(String),
    });
  });

  it.each([
    { settled: 69.2, remaining: 0.8 },
    { settled: 69.204, remaining: 0.796 },
  ])(
    "returns an affordable limit after $settled credits of personal spend",
    async ({ settled, remaining }) => {
      await setRow({ spendToday: 0, capAmount: 1000, perLeadCap: 70 });
      const id = lead("exact-remaining");
      await PublicCapRepository.incrementSpend(settled, logger, { leadId: id });
      const request = { leadId: id, ipAddress: undefined, model: "fixture" };

      const refused = await PublicCapRepository.gate(
        { ...request, expectedCost: 1.3 },
        logger,
        defaultLocale,
      );
      assert(!refused.success);
      expect(refused.allowance?.remaining).toBe(remaining);

      const cheaper = await PublicCapRepository.gate(
        { ...request, expectedCost: 0.8 },
        logger,
        defaultLocale,
      );
      expect(cheaper.success).toBe(remaining === 0.8);
    },
  );

  it("does not round a shared taper up to an unaffordable price", async () => {
    await setRow({ spendToday: 920.000001, capAmount: 1000, perLeadCap: 1000 });
    const request = {
      leadId: lead("exact-taper"),
      ipAddress: undefined,
      model: "fixture",
      freeHistory: newcomer,
    };

    const refused = await PublicCapRepository.gate(
      { ...request, expectedCost: 0.8 },
      logger,
      defaultLocale,
    );
    assert(!refused.success);
    expect(refused.allowance?.remaining).toBe(0.79999999);

    const cheaper = await PublicCapRepository.gate(
      { ...request, expectedCost: 0.79 },
      logger,
      defaultLocale,
    );
    expect(cheaper.success).toBe(true);
  });

  it("offers a retry within the wallet when the personal cap refuses first", async () => {
    await setRow({ spendToday: 1475.52, capAmount: 5000, perLeadCap: 70 });
    const id = lead("retry-after-personal-cap");
    const poolKey = pool("retry-after-personal-cap");
    await PublicCapRepository.incrementSpend(69.6, logger, { leadId: id });
    const request = {
      leadId: id,
      ipAddress: undefined,
      model: "fixture",
    };

    const refused = await PublicCapRepository.gate(
      {
        ...request,
        expectedCost: 1.3,
        reservation: { poolKey, spendable: 20.4 },
      },
      logger,
      defaultLocale,
    );
    assert(!refused.success);
    expect(refused.allowance?.remaining).toBe(0.4);

    const retry = await PublicCapRepository.gate(
      {
        ...request,
        expectedCost: 0.25,
        reservation: { poolKey, spendable: 20.4 },
      },
      logger,
      defaultLocale,
    );
    expect(retry.success).toBe(true);

    const nextRefusal = await PublicCapRepository.gate(
      {
        ...request,
        expectedCost: 1.3,
        reservation: { poolKey, spendable: 0.3 },
      },
      logger,
      defaultLocale,
    );
    assert(!nextRefusal.success);
    expect(nextRefusal.allowance?.remaining).toBe(0.05);
  });

  it("bounds a taper refusal by the spendable wallet", async () => {
    await setRow({ spendToday: 998, capAmount: 1000, perLeadCap: 100 });
    const request = {
      leadId: lead("retry-after-shared-cap"),
      ipAddress: undefined,
      model: "fixture",
      freeHistory: newcomer,
    };

    const reservation = { poolKey: pool("retry-after-taper"), spendable: 0.25 };
    const tapered = await PublicCapRepository.gate(
      { ...request, expectedCost: 0.6, reservation },
      logger,
      defaultLocale,
    );
    assert(!tapered.success);
    expect(tapered.allowance?.remaining).toBe(0.25);

    const retry = await PublicCapRepository.gate(
      { ...request, expectedCost: 0.25, reservation },
      logger,
      defaultLocale,
    );
    expect(retry.success).toBe(true);
  });

  it("counts a signed-in lead-cap refusal at info with pool math while keeping guest lead-cap at warn", async () => {
    await setRow({ spendToday: 0, capAmount: 1000, perLeadCap: 10 });
    const id = lead("signed-in");
    await PublicCapRepository.incrementSpend(9.5, logger, { leadId: id });
    const info = vi.spyOn(logger, "info");
    const warn = vi.spyOn(logger, "warn");
    try {
      const blocked = await PublicCapRepository.gate(
        {
          leadId: id,
          ipAddress: undefined,
          expectedCost: 1,
          model: "fixture",
          actor: { userId: "fixture-user", isSignedIn: true },
        },
        logger,
        defaultLocale,
      );
      expect(blocked.success).toBe(false);
      expect(info).toHaveBeenCalledWith(
        OperationalOutcome.PUBLIC_CAP_SIGNED_IN_LEAD_REFUSED,
        expect.objectContaining({
          kind: "lead-cap",
          actor: "signed-in",
          refusalDetail: expect.objectContaining({
            userId: "fixture-user",
            isSignedIn: true,
            subCap: 10,
            subCapSpend: 9.5,
            limitLeft: 0.5,
            overLimitBy: 0.5,
            leadSettledToday: 9.5,
            leadReservedLive: 0,
            effectiveDailyRemaining: 0.5,
            settledOnlyDailyRemaining: 0.5,
          }),
        }),
      );
      expect(warn).not.toHaveBeenCalled();

      const guestBlocked = await PublicCapRepository.gate(
        {
          leadId: id,
          ipAddress: undefined,
          expectedCost: 1,
          model: "fixture",
          actor: { userId: undefined, isSignedIn: false },
        },
        logger,
        defaultLocale,
      );
      expect(guestBlocked.success).toBe(false);
      expect(warn).toHaveBeenCalledWith(
        "[PublicCap] lead-cap: guest request refused",
        expect.objectContaining({
          kind: "lead-cap",
          actor: "guest",
        }),
      );
    } finally {
      info.mockRestore();
      warn.mockRestore();
    }
  });

  it("counts a signed-in ip-cap refusal at info with pool math while keeping guest ip-cap at warn", async () => {
    await setRow({
      spendToday: 0,
      capAmount: 1000,
      perLeadCap: 100,
      perIpCap: 20,
    });
    const ipAddress = `198.51.100.${String(Math.floor(Math.random() * 200) + 10)}`;
    const id = lead("signed-in-ip");
    await PublicCapRepository.incrementSpend(19.5, logger, {
      leadId: lead("other-lead-on-ip"),
      ipAddress,
    });
    const info = vi.spyOn(logger, "info");
    const warn = vi.spyOn(logger, "warn");
    try {
      const blocked = await PublicCapRepository.gate(
        {
          leadId: id,
          ipAddress,
          expectedCost: 1,
          model: "fixture",
          actor: { userId: "fixture-ip-user", isSignedIn: true },
        },
        logger,
        defaultLocale,
      );
      expect(blocked.success).toBe(false);
      expect(info).toHaveBeenCalledWith(
        OperationalOutcome.PUBLIC_CAP_SIGNED_IN_IP_REFUSED,
        expect.objectContaining({
          kind: "ip-cap",
          actor: "signed-in",
          refusalDetail: expect.objectContaining({
            userId: "fixture-ip-user",
            isSignedIn: true,
            subCap: 20,
            subCapSpend: 19.5,
            limitLeft: 0.5,
            overLimitBy: 0.5,
            ipSettledToday: 19.5,
            ipReservedLive: 0,
            effectiveDailyRemaining: 0.5,
            settledOnlyDailyRemaining: 0.5,
          }),
        }),
      );
      expect(warn).not.toHaveBeenCalled();

      const guestBlocked = await PublicCapRepository.gate(
        {
          leadId: id,
          ipAddress,
          expectedCost: 1,
          model: "fixture",
          actor: { userId: undefined, isSignedIn: false },
        },
        logger,
        defaultLocale,
      );
      expect(guestBlocked.success).toBe(false);
      expect(warn).toHaveBeenCalledWith(
        "[PublicCap] ip-cap: guest request refused",
        expect.objectContaining({
          kind: "ip-cap",
          actor: "guest",
        }),
      );
    } finally {
      info.mockRestore();
      warn.mockRestore();
    }
  });

  it("limits a free model turn to the remaining personal allowance", async () => {
    await setRow({ spendToday: 0, capAmount: 1000, perLeadCap: 70 });
    const id = lead("remaining");
    await PublicCapRepository.incrementSpend(68.1, logger, { leadId: id });
    const gate = await PublicCapRepository.gate(
      { leadId: id, ipAddress: undefined, expectedCost: 1, model: "fixture" },
      logger,
      defaultLocale,
    );
    expect(gate.success).toBe(true);
    if (gate.success) {
      expect(gate.data.remaining).toBeCloseTo(1.9, 6);
    }
  });

  it("per-IP sub-cap blocks across different leads on one IP", async () => {
    await setRow({
      spendToday: 0,
      capAmount: 1000,
      perLeadCap: 100,
      perIpCap: 5,
    });
    const ip = `203.0.113.${Math.floor(Math.random() * 250)}`;
    testIpHashes.push(PublicCapRepository.hashIp(ip));
    await PublicCapRepository.incrementSpend(5, logger, {
      leadId: lead("ip1"),
      ipAddress: ip,
    });
    const res = await PublicCapRepository.gate(
      { leadId: lead("ip2"), ipAddress: ip, expectedCost: 1, model: "m" },
      logger,
      defaultLocale,
    );
    expect(res.success).toBe(false);
  });

  it("fails closed when the cap table is unreadable", async () => {
    await setRow({
      spendToday: 0,
      capAmount: 1000,
      perLeadCap: 20,
      perIpCap: 40,
    });
    // Force a read error: an unparseable spender key query is not possible, so
    // simulate by stubbing the DB read.
    const original = db.select.bind(db);
    db.select = (): never => assert.fail("db down");
    try {
      const res = await PublicCapRepository.gate(
        {
          leadId: lead("x"),
          ipAddress: undefined,
          expectedCost: 1,
          model: "m",
        },
        logger,
        defaultLocale,
      );
      expect(res.success).toBe(false);
    } finally {
      db.select = original;
    }
  });

  it("parallel turns of one pool cannot reserve more than its free credits", async () => {
    await setRow({ spendToday: 0, capAmount: 1000, perLeadCap: 1000, perIpCap: 1000 });
    const poolKey = pool("wallet");
    const id = lead("wallet");
    const results = await Promise.all(
      Array.from({ length: 12 }, () =>
        PublicCapRepository.gate(
          {
            leadId: id,
            ipAddress: undefined,
            expectedCost: 1,
            model: "m",
            reservation: { poolKey, spendable: 5 },
          },
          logger,
          defaultLocale,
        ),
      ),
    );
    expect(results.filter((r) => r.success)).toHaveLength(5);
    const refused = results.find((r) => !r.success);
    expect(refused?.message).toBe(
      "Your free credits are still covering a reply in progress. Let it finish, then send again.",
    );
    // Each passing turn's budget excludes what the others already hold.
    const budgets = results.flatMap((r) => (r.success ? [r.data.remaining] : []));
    expect(budgets.toSorted()).toEqual([1, 2, 3, 4, 5]);
  });

  it("parallel requests from one IP stop at the IP sub-cap", async () => {
    await setRow({ spendToday: 0, capAmount: 1000, perLeadCap: 1000, perIpCap: 4 });
    const ip = `198.51.100.${Math.floor(Math.random() * 250)}`;
    testIpHashes.push(PublicCapRepository.hashIp(ip));
    const results = await Promise.all(
      Array.from(Array.from({ length: 10 }).keys(), (i) =>
        PublicCapRepository.gate(
          {
            leadId: lead(`ip-par-${i}`),
            ipAddress: ip,
            expectedCost: 1,
            model: "m",
            reservation: { poolKey: pool(`ip-par-${i}`), spendable: 20 },
          },
          logger,
          defaultLocale,
        ),
      ),
    );
    expect(results.filter((r) => r.success)).toHaveLength(4);
  });

  it("settling a billed turn releases its reservation; expired ones never count", async () => {
    await setRow({ spendToday: 0, capAmount: 1000, perLeadCap: 1000, perIpCap: 1000 });
    const poolKey = pool("settle");
    const id = lead("settle");
    const request = {
      leadId: id,
      ipAddress: undefined,
      expectedCost: 2,
      model: "m",
      reservation: { poolKey, spendable: 4 },
    };
    expect((await PublicCapRepository.gate(request, logger, defaultLocale)).success).toBe(true);
    expect((await PublicCapRepository.gate(request, logger, defaultLocale)).success).toBe(true);
    expect((await PublicCapRepository.gate(request, logger, defaultLocale)).success).toBe(false);

    // The first turn bills: its spend is recorded and one reservation released.
    const before = await spend();
    await PublicCapRepository.settleSpend(2, logger, { leadId: id, poolKey });
    expect(await spend()).toBeCloseTo(before + 2, 5);
    const held = await db
      .select()
      .from(publicCapReservations)
      .where(eq(publicCapReservations.poolKey, poolKey));
    expect(held).toHaveLength(1);
    // The caller's next balance check sees 2 spendable: the live reservation blocks.
    expect(
      (
        await PublicCapRepository.gate(
          { ...request, reservation: { poolKey, spendable: 2 } },
          logger,
          defaultLocale,
        )
      ).success,
    ).toBe(false);

    // A turn that died before billing: its reservation expires.
    await db
      .update(publicCapReservations)
      .set({ expiresAt: new Date(Date.now() - 1000) })
      .where(eq(publicCapReservations.poolKey, poolKey));
    expect(
      (
        await PublicCapRepository.gate(
          { ...request, reservation: { poolKey, spendable: 2 } },
          logger,
          defaultLocale,
        )
      ).success,
    ).toBe(true);
  });

  it("serves everyone below 80% of the pool, newcomer or not", async () => {
    await setRow({ spendToday: 3999, capAmount: 5000, perLeadCap: 5000 });
    const veteran = await walletWithFreeUse(60);
    const res = await PublicCapRepository.gate(
      {
        leadId: lead("below-newcomer-share"),
        ipAddress: undefined,
        expectedCost: 5,
        model: "fixture",
        freeHistory: { leadWalletIds: [veteran] },
      },
      logger,
      defaultLocale,
    );
    expect(res.success).toBe(true);
  });

  it("keeps the last 20% of the pool for people within their first free credits", async () => {
    await setRow({ spendToday: 4000, capAmount: 5000, perLeadCap: 5000 });
    const request = { ipAddress: undefined, model: "fixture" };

    // Used 20 free credits over two months: no longer new, waits for the reset.
    const veteran = await walletWithFreeUse(NEWCOMER_FREE_CREDITS);
    const refused = await PublicCapRepository.gate(
      {
        ...request,
        leadId: lead("veteran"),
        expectedCost: 0.2,
        freeHistory: { leadWalletIds: [veteran] },
      },
      logger,
      defaultLocale,
    );
    assert(!refused.success);
    expect(refused.message).toBe(
      "Today's free credits are almost gone, so the rest is kept for first-time visitors. Your free credits work again after the daily reset. Paid credits work right away.",
    );
    expect(refused.allowance).toEqual({
      scope: "newcomers",
      remaining: 0,
      resetsAt: expect.any(String),
    });

    // No free history at all: served.
    const fresh = await PublicCapRepository.gate(
      { ...request, leadId: lead("fresh"), expectedCost: 5, freeHistory: newcomer },
      logger,
      defaultLocale,
    );
    expect(fresh.success).toBe(true);

    // 16 of the first 20 used: a 5-credit turn no longer fits, 4 credits do.
    const almost = await walletWithFreeUse(16);
    const history = { leadWalletIds: [almost] };
    const tooBig = await PublicCapRepository.gate(
      { ...request, leadId: lead("almost"), expectedCost: 5, freeHistory: history },
      logger,
      defaultLocale,
    );
    assert(!tooBig.success);
    expect(tooBig.allowance).toEqual({
      scope: "newcomers",
      remaining: 4,
      requestedCredits: 5,
      resetsAt: expect.any(String),
    });
    const fits = await PublicCapRepository.gate(
      { ...request, leadId: lead("almost-fits"), expectedCost: 4, freeHistory: history },
      logger,
      defaultLocale,
    );
    expect(fits.success).toBe(true);

    // A caller without a known history is not treated as new.
    const unknown = await PublicCapRepository.gate(
      { ...request, leadId: lead("unknown-history"), expectedCost: 0.2 },
      logger,
      defaultLocale,
    );
    assert(!unknown.success);
    expect(unknown.allowance?.scope).toBe("newcomers");
  });

  it("counts a pool's live reservations against its newcomer credits", async () => {
    await setRow({ spendToday: 4000, capAmount: 5000, perLeadCap: 5000 });
    const reservation = { poolKey: pool("newcomer-parallel"), spendable: 20 };
    const request = {
      ipAddress: undefined,
      model: "fixture",
      expectedCost: 8,
      freeHistory: newcomer,
      reservation,
    };
    const results = await Promise.all(
      [1, 2, 3].map((n) =>
        PublicCapRepository.gate(
          { ...request, leadId: lead(`newcomer-parallel-${n}`) },
          logger,
          defaultLocale,
        ),
      ),
    );
    // 8 + 8 fit into the first 20, a third 8 does not.
    expect(results.filter((r) => r.success)).toHaveLength(2);
  });
});
