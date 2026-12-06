/**
 * Pack revocation: remove credits from specific packs of one wallet.
 *
 * Shared by the payment clawback (refund / chargeback of a payment's own
 * packs) and the admin revoke-credits tool. Runs inside the caller's
 * transaction; the caller holds the wallet row lock (SELECT ... FOR UPDATE)
 * and writes its own ledger rows from the returned takes.
 *
 * Rules:
 * - Packs are drained in the given order, each never below zero.
 * - The wallet balance drops by exactly what was removed, never below zero.
 * - What could not be removed (already spent) is returned as `unrecovered`.
 */

import "server-only";

import { eq, sql } from "drizzle-orm";
import type { db } from "next-vibe/database";

import { creditPacks, creditWallets } from "./db";

type CreditTx = Parameters<Parameters<typeof db.transaction>[0]>[0];

export const roundCredits = (value: number): number =>
  Math.round(value * 100) / 100;

export interface PackRevocationTake {
  packId: string;
  /** Credits removed from this pack */
  taken: number;
  /** Credits left in the pack afterwards */
  remainingAfter: number;
}

export interface PackRevocation {
  takes: PackRevocationTake[];
  /** Credits actually removed (sum of takes) */
  recovered: number;
  /** Part of the requested amount the packs no longer held */
  unrecovered: number;
  /** Wallet balance before the revocation (locked row) */
  balanceBefore: number;
  /** Wallet balance after the revocation */
  balanceAfter: number;
}

export async function revokeFromPacksInTx(
  tx: CreditTx,
  walletId: string,
  packIds: readonly string[],
  amount: number,
): Promise<PackRevocation> {
  const [wallet] = await tx
    .select({ balance: creditWallets.balance })
    .from(creditWallets)
    .where(eq(creditWallets.id, walletId))
    .for("update")
    .limit(1);
  const balanceBefore = wallet?.balance ?? 0;

  let toRecover = roundCredits(amount);
  const takes: PackRevocationTake[] = [];
  for (const packId of packIds) {
    if (toRecover <= 0) {
      break;
    }
    const [pack] = await tx
      .select({ id: creditPacks.id, remaining: creditPacks.remaining })
      .from(creditPacks)
      .where(eq(creditPacks.id, packId))
      .for("update")
      .limit(1);
    if (!pack || pack.remaining <= 0) {
      continue;
    }
    const taken = Math.min(pack.remaining, toRecover);
    const remainingAfter = pack.remaining - taken;
    await tx
      .update(creditPacks)
      .set({ remaining: remainingAfter, updatedAt: new Date() })
      .where(eq(creditPacks.id, pack.id));
    takes.push({ packId: pack.id, taken, remainingAfter });
    toRecover = roundCredits(toRecover - taken);
  }
  const recovered = roundCredits(amount - toRecover);

  const [updated] = await tx
    .update(creditWallets)
    .set({
      balance: sql`GREATEST(0, ${creditWallets.balance} - ${recovered})`,
      updatedAt: new Date(),
    })
    .where(eq(creditWallets.id, walletId))
    .returning({ balance: creditWallets.balance });

  return {
    takes,
    recovered,
    unrecovered: toRecover,
    balanceBefore,
    balanceAfter: updated?.balance ?? 0,
  };
}
