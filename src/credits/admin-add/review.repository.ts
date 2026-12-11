import "server-only";

import { and, eq, sql } from "drizzle-orm";
import { Methods } from "next-vibe/core/definition/enums";
import type {
  UiActionRequest,
  UiActionResult,
} from "next-vibe/core/definition/ui-action-result";
import { db } from "next-vibe/database";
import {
  actionReceipt,
  actionScope,
  signActionQuote,
} from "next-vibe/unified-ui/templates/action/quote";

import { creditGrantAudit, creditTransactions } from "../db";
import type { CreditGrantReasonValue } from "../enum";
import { grantAction, grantRecords } from "./action";

type ReviewedGrant = UiActionRequest & {
  quoteId: string;
  effects: UiActionResult["effects"];
};

export function bindGrant(
  actorId: string,
  targetUserId: string,
  amount: number,
  reason: CreditGrantReasonValue,
  requestRevision: string,
): ReviewedGrant {
  const scope = actionScope();
  const binding = {
    action: grantAction,
    selection: { scope, requestRevision, records: grantRecords(targetUserId) },
  };
  const quoteId = signActionQuote(actorId, binding, { amount, reason });
  const effects: UiActionResult["effects"] = [
    { account: "credits", unit: { kind: "count" }, delta: String(amount) },
  ];
  return { ...binding, quoteId, effects };
}

export async function findGrantReceipt(
  grant: ReviewedGrant,
  targetUserId: string,
  actorId: string,
  disposition: UiActionResult["disposition"],
): Promise<(UiActionResult & { quoteId: string }) | undefined> {
  const [row] = await db
    .select({
      receiptId: creditGrantAudit.id,
      packId: creditGrantAudit.packId,
      transactionId: creditTransactions.id,
      balanceAfter: creditTransactions.balanceAfter,
    })
    .from(creditTransactions)
    .innerJoin(
      creditGrantAudit,
      eq(creditGrantAudit.transactionId, creditTransactions.id),
    )
    .where(
      and(
        eq(creditGrantAudit.targetUserId, targetUserId),
        eq(creditGrantAudit.actorUserId, actorId),
        sql`${creditTransactions.metadata}->>'sessionId' = ${`reviewed-grant:${grant.quoteId}`}`,
      ),
    )
    .limit(1);
  if (!row) {
    return undefined;
  }
  const customer = { recordOf: "customer", id: targetUserId };
  const { action, selection, quoteId } = grant;
  return actionReceipt(
    { action, selection, quoteId },
    {
      receipt: { recordOf: "creditGrant", id: row.receiptId },
      disposition,
      changedRecords: [
        { ...customer, change: "updated" },
        ...(row.packId
          ? [
              {
                recordOf: "creditPack",
                id: row.packId,
                change: "created",
              } satisfies UiActionResult["changedRecords"][number],
            ]
          : []),
      ],
      references: [
        { recordOf: "creditTransaction", id: row.transactionId },
        ...(row.packId ? [{ recordOf: "creditPack", id: row.packId }] : []),
      ],
      effects: grant.effects.map((effect) => ({
        ...effect,
        balanceAfter: String(row.balanceAfter),
      })),
      remainingWork: [],
      nextDestination: {
        endpoint: { method: Methods.GET, path: ["credits", "history"] },
        scope: selection.scope,
        record: customer,
      },
    },
  );
}
