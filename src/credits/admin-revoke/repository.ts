/**
 * Admin Revoke Credits Repository
 * Takes credits back from a user wallet (admin only): one pack's remainder,
 * or an amount drained from the wallet's packs newest first. One transaction
 * per call: pack remaining, wallet balance, one REFUND ledger row per drained
 * pack and one credit_grant_audit row per ledger row (negative amount).
 */

import "server-only";

import { and, desc, eq, gt, ne } from "drizzle-orm";
import type { ToolExecutionContext } from "next-vibe/core/execution-context";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { ResponseType } from "next-vibe/core/route/response.schema";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import { withTransaction } from "next-vibe/database/utils/repository-helpers";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { users } from "next-vibe/identity/user/db";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { Platform } from "next-vibe/platforms/platforms";
import type { NextRequest } from "next-vibe/ui/lib/request";

import type { CreditGrantActor } from "../admin-add/grant-actor";
import { isCompleteGrantActor } from "../admin-add/grant-actor";
import { buildCreditGrantActor } from "../admin-add/grant-audit";
import {
  creditGrantAudit,
  creditPacks,
  creditTransactions,
  creditWallets,
} from "../db";
import { CreditPackType, CreditTransactionType } from "../enum";
import { revokeFromPacksInTx, roundCredits } from "../pack-revocation";
import type {
  AdminRevokeCreditsPostRequestOutput,
  AdminRevokeCreditsPostResponseOutput,
} from "./definition";
import type { CreditRevokeT } from "./i18n";

/** Ledger metadata.reason of every admin revocation row. */
export const ADMIN_REVOKE_LEDGER_REASON = "admin_revoke";

type RevokeOutcome =
  | { kind: "packNotFound" }
  | {
      kind: "revoked";
      requested: number;
      recovered: number;
      unrecovered: number;
      balanceAfter: number;
      packs: AdminRevokeCreditsPostResponseOutput["packs"];
    };

export class AdminRevokeCreditsRepository {
  /**
   * Revoke-credits entry point: builds the actor from the call's own
   * identity and surface (never from request data), then revokes.
   */
  static async revokeFromCall(
    data: AdminRevokeCreditsPostRequestOutput,
    call: {
      user: JwtPayloadType;
      platform: Platform;
      request: NextRequest | undefined;
      toolExecutionContext: ToolExecutionContext;
    },
    logger: EndpointLogger,
    t: CreditRevokeT,
    locale: CountryLanguage,
  ): Promise<ResponseType<AdminRevokeCreditsPostResponseOutput>> {
    const actor = await buildCreditGrantActor({ ...call, logger });
    return AdminRevokeCreditsRepository.revokeCredits(
      data,
      actor,
      logger,
      t,
      locale,
    );
  }

  static async revokeCredits(
    data: AdminRevokeCreditsPostRequestOutput,
    actor: CreditGrantActor,
    logger: EndpointLogger,
    t: CreditRevokeT,
    locale: CountryLanguage,
  ): Promise<ResponseType<AdminRevokeCreditsPostResponseOutput>> {
    const { userId, packId, amount, reason } = data;
    const note = data.note ? data.note : undefined;
    if ((packId === undefined) === (amount === undefined)) {
      return fail({
        message: t("errors.chooseOne"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }
    if (!isCompleteGrantActor(actor) || actor.actorUserId === null) {
      logger.error("Admin credit revoke refused: no revoking actor", {
        userId,
        surface: actor.surface,
        platform: actor.platform,
      });
      return fail({
        message: t("errors.noActor"),
        errorType: ErrorResponseTypes.FORBIDDEN,
      });
    }
    const actorUserId = actor.actorUserId;

    try {
      const [account] = await db
        .select({ id: users.id })
        .from(users)
        .where(eq(users.id, userId))
        .limit(1);
      if (!account) {
        return fail({
          message: t("errors.userNotFound", { userId }),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }
      const [wallet] = await db
        .select({ id: creditWallets.id })
        .from(creditWallets)
        .where(eq(creditWallets.userId, userId))
        .limit(1);
      if (!wallet && packId !== undefined) {
        return fail({
          message: t("errors.packNotFound", { packId }),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }

      const outcome: RevokeOutcome = wallet
        ? await withTransaction(logger, async (tx): Promise<RevokeOutcome> => {
            // Lock the wallet first: every revoke, clawback and debit of
            // this wallet serializes on it.
            const [locked] = await tx
              .select({
                id: creditWallets.id,
                freePeriodId: creditWallets.freePeriodId,
              })
              .from(creditWallets)
              .where(eq(creditWallets.id, wallet.id))
              .for("update")
              .limit(1);
            if (!locked) {
              return { kind: "packNotFound" };
            }

            let packIds: string[];
            let requested: number;
            if (packId !== undefined) {
              const [pack] = await tx
                .select({
                  id: creditPacks.id,
                  remaining: creditPacks.remaining,
                })
                .from(creditPacks)
                .where(
                  and(
                    eq(creditPacks.id, packId),
                    eq(creditPacks.walletId, locked.id),
                  ),
                )
                .limit(1);
              if (!pack) {
                return { kind: "packNotFound" };
              }
              packIds = [pack.id];
              requested = roundCredits(Math.max(0, pack.remaining));
            } else {
              // Referral earnings have their own reversal path: an amount
              // never drains them, only an explicit pack id does.
              const packs = await tx
                .select({ id: creditPacks.id })
                .from(creditPacks)
                .where(
                  and(
                    eq(creditPacks.walletId, locked.id),
                    gt(creditPacks.remaining, 0),
                    ne(creditPacks.type, CreditPackType.EARNED),
                  ),
                )
                .orderBy(desc(creditPacks.createdAt), desc(creditPacks.id));
              packIds = packs.map((pack) => pack.id);
              requested = roundCredits(amount ?? 0);
            }

            const revocation = await revokeFromPacksInTx(
              tx,
              locked.id,
              packIds,
              requested,
            );

            const packs: AdminRevokeCreditsPostResponseOutput["packs"] = [];
            let balance = revocation.balanceBefore;
            for (const [index, take] of revocation.takes.entries()) {
              balance =
                index === revocation.takes.length - 1
                  ? revocation.balanceAfter
                  : roundCredits(Math.max(0, balance - take.taken));
              const [ledgerRow] = await tx
                .insert(creditTransactions)
                .values({
                  walletId: locked.id,
                  amount: -take.taken,
                  balanceAfter: balance,
                  type: CreditTransactionType.REFUND,
                  packId: take.packId,
                  freePeriodId: locked.freePeriodId,
                  metadata: {
                    reason: ADMIN_REVOKE_LEDGER_REASON,
                    revokeReason: reason,
                    adminId: actorUserId,
                    revokedCredits: take.taken,
                    unrecoveredCredits:
                      index === revocation.takes.length - 1
                        ? revocation.unrecovered
                        : 0,
                    ...(note && { note }),
                  },
                })
                .returning({ id: creditTransactions.id });
              await tx.insert(creditGrantAudit).values({
                transactionId: ledgerRow.id,
                packId: take.packId,
                targetUserId: userId,
                amount: -take.taken,
                grantReason: reason,
                actorUserId: actor.actorUserId,
                actorLeadId: actor.actorLeadId,
                actorRoles: actor.actorRoles,
                surface: actor.surface,
                platform: actor.platform,
                remoteInstanceId: actor.remoteInstanceId,
                remoteUserId: actor.remoteUserId,
                threadId: actor.threadId,
                toolCallId: actor.toolCallId,
                aiMessageId: actor.aiMessageId,
                cronTaskId: actor.cronTaskId,
                requestId: actor.requestId,
                ip: actor.ip,
              });
              packs.push({
                packId: take.packId,
                revoked: take.taken,
                remaining: take.remainingAfter,
                transactionId: ledgerRow.id,
              });
            }

            return {
              kind: "revoked",
              requested,
              recovered: revocation.recovered,
              unrecovered: revocation.unrecovered,
              balanceAfter: revocation.balanceAfter,
              packs,
            };
          })
        : {
            kind: "revoked",
            requested: roundCredits(amount ?? 0),
            recovered: 0,
            unrecovered: roundCredits(amount ?? 0),
            balanceAfter: 0,
            packs: [],
          };

      if (outcome.kind === "packNotFound") {
        return fail({
          message: t("errors.packNotFound", { packId: packId ?? "" }),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }

      logger.info("[Audit] Admin credit revoke", {
        targetUserId: userId,
        packId: packId ?? null,
        requestedCredits: outcome.requested,
        revokedCredits: outcome.recovered,
        unrecoveredCredits: outcome.unrecovered,
        reason,
        actorUserId,
        surface: actor.surface,
        platform: actor.platform,
        remoteInstanceId: actor.remoteInstanceId,
        requestId: actor.requestId,
        ip: actor.ip,
      });

      const format = new Intl.NumberFormat(locale);
      const parts = [
        outcome.recovered > 0
          ? t("post.widget.done", {
              revoked: format.format(outcome.recovered),
              requested: format.format(outcome.requested),
              balance: format.format(outcome.balanceAfter),
            })
          : t("post.widget.nothing"),
      ];
      if (outcome.recovered > 0 && outcome.unrecovered > 0) {
        parts.push(
          t("post.widget.partial", {
            unrecovered: format.format(outcome.unrecovered),
          }),
        );
      }

      return success({
        recipientId: userId,
        requestedCredits: outcome.requested,
        revokedCredits: outcome.recovered,
        unrecoveredCredits: outcome.unrecovered,
        balanceAfter: outcome.balanceAfter,
        packs: outcome.packs,
        message: parts.join(" "),
      });
    } catch (error) {
      logger.error("Admin credit revoke failed", parseError(error), {
        targetUserId: userId,
        packId: packId ?? null,
        amount: amount ?? null,
      });
      return fail({
        message: t("errors.server.description"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
