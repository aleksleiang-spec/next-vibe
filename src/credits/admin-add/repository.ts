/**
 * Admin Add Credits Repository
 * Handles adding credit packs to user accounts (admin only)
 */

import "server-only";

import { and, count, desc, eq, inArray, sql } from "drizzle-orm";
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
import { databaseFailureDiagnostics } from "next-vibe/database/error-diagnostics";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { leads, userLeadLinks } from "next-vibe/identity/lead/db";
import { users } from "next-vibe/identity/user/db";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { Platform } from "next-vibe/platforms/platforms";
import type { NextRequest } from "next-vibe/ui/lib/request";
import {
  actionEvaluation,
  matchesActionQuote,
} from "next-vibe/unified-ui/templates/action/quote";

import { paymentTransactions } from "@/payment/db";
import { CheckoutMode, PaymentStatus } from "@/payment/enum";
import { subscriptions } from "@/subscription/db";
import type { SubscriptionPlanValue } from "@/subscription/enum";

import { creditPacks, creditWallets } from "../db";
import { scopedTranslation } from "../i18n";
import { CreditRepository } from "../repository";
import { reviewedGrantAmount } from "./action";
import type {
  AdminAddCreditsPostRequestOutput,
  AdminAddCreditsPostResponseOutput,
  GrantRecipientGetRequestOutput,
  GrantRecipientGetResponseOutput,
} from "./definition";
import type { CreditGrantActor } from "./grant-actor";
import {
  buildCreditGrantActor,
  type CreditGrantAlertDeps,
  defaultCreditGrantAlertDeps,
  sendCreditGrantAlert,
} from "./grant-audit";
import { bindGrant, findGrantReceipt } from "./review.repository";

export class AdminAddCreditsRepository {
  static async getRecipient(
    targetUserId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<GrantRecipientGetResponseOutput>> {
    const { t } = scopedTranslation.scopedT(locale);
    const lookupBy = targetUserId.includes("@") ? "email" : "id";
    let stage = "recipient-account";
    try {
      const [recipient] = await db
        .select({
          id: users.id,
          email: users.email,
          name: users.privateName,
          joinedAt: users.createdAt,
        })
        .from(users)
        .where(
          lookupBy === "email"
            ? eq(sql`lower(${users.email})`, targetUserId.toLowerCase())
            : eq(users.id, targetUserId),
        )
        .limit(1);

      if (!recipient) {
        // 2026-11-25: an id lookup missed with nothing to trace it. An id is
        // not personal data; an email is never logged. A lead id pasted in
        // place of the account id is the likely mix-up, so check whether it
        // names a lead with or without a linked account.
        const [asLead] =
          lookupBy === "id"
            ? await db
                .select({ userId: userLeadLinks.userId })
                .from(leads)
                .leftJoin(userLeadLinks, eq(userLeadLinks.leadId, leads.id))
                .where(eq(leads.id, targetUserId))
                .limit(1)
            : [undefined];
        logger.warn("Credit grant recipient account not found", {
          lookupBy,
          targetUserId: lookupBy === "id" ? targetUserId : null,
          idIsLinkedLead: Boolean(asLead?.userId),
          linkedUserIdForLead: asLead?.userId ?? null,
          refusalDetail: {
            lookupOutcome:
              lookupBy === "email"
                ? "email-no-match"
                : asLead?.userId
                  ? "linked-lead-id"
                  : asLead
                    ? "unlinked-lead-id"
                    : "account-and-lead-no-match",
          },
        });
        return fail({
          message: t("adminAdd.post.errors.notFound.description"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }
      stage = "subscription-devices-grants";
      const [[subscription], [devices], recentGrants] = await Promise.all([
        db
          .select({
            planId: sql<typeof SubscriptionPlanValue>`
              regexp_replace(${subscriptions.planId}, '^app[.]api[.]subscription[.]', '')
            `,
            status: subscriptions.status,
            currentPeriodEnd: subscriptions.currentPeriodEnd,
            cancelAtPeriodEnd: subscriptions.cancelAtPeriodEnd,
            provider: subscriptions.provider,
            providerSubscriptionId: subscriptions.providerSubscriptionId,
          })
          .from(subscriptions)
          .where(eq(subscriptions.userId, recipient.id))
          .orderBy(desc(subscriptions.createdAt))
          .limit(1),
        db
          .select({ value: count() })
          .from(userLeadLinks)
          .where(eq(userLeadLinks.userId, recipient.id)),
        db
          .select({
            amount: creditPacks.originalAmount,
            createdAt: creditPacks.createdAt,
            reason: creditPacks.grantReason,
          })
          .from(creditPacks)
          .innerJoin(creditWallets, eq(creditPacks.walletId, creditWallets.id))
          .where(
            and(
              eq(creditWallets.userId, recipient.id),
              inArray(creditPacks.source, ["bonus", "admin_grant"]),
            ),
          )
          .orderBy(desc(creditPacks.createdAt), desc(creditPacks.id))
          .limit(5),
      ]);

      stage = "last-subscription-charge";
      const [lastCharge] = subscription?.providerSubscriptionId
        ? await db
            .select({
              amount: paymentTransactions.amount,
              currency: paymentTransactions.currency,
            })
            .from(paymentTransactions)
            .where(
              and(
                eq(paymentTransactions.userId, recipient.id),
                eq(paymentTransactions.status, PaymentStatus.SUCCEEDED),
                eq(paymentTransactions.mode, CheckoutMode.SUBSCRIPTION),
                eq(paymentTransactions.provider, subscription.provider),
                sql`${paymentTransactions.metadata}->>'subscriptionId' = ${subscription.providerSubscriptionId}`,
              ),
            )
            .orderBy(desc(paymentTransactions.createdAt))
            .limit(1)
        : [];

      stage = "pool-balance";
      const pool = await CreditRepository.adminPoolBalance(
        recipient.id,
        undefined,
      );

      return success({
        freeBalance: pool.free,
        subscription: subscription
          ? {
              planId: subscription.planId,
              status: subscription.status,
              cancelAtPeriodEnd: subscription.cancelAtPeriodEnd,
              currentPeriodEnd: subscription.currentPeriodEnd ?? null,
              lastChargeAmount: lastCharge ? Number(lastCharge.amount) : null,
              lastChargeCurrency: lastCharge?.currency ?? null,
            }
          : null,
        linkedDevices: Number(devices?.value ?? 0),
        recentGrants: recentGrants.map((grant) => ({
          amount: Number(grant.amount),
          createdAt: grant.createdAt,
          reason: grant.reason,
        })),
        id: recipient.id,
        email: recipient.email,
        name: recipient.name || null,
        balance: pool.paid,
        joinedAt: recipient.joinedAt,
      });
    } catch (error) {
      logger.error("Failed to verify credit grant recipient", {
        lookupBy,
        stage,
        ...databaseFailureDiagnostics(
          error instanceof Error ? error : parseError(error),
        ),
      });
      return fail({
        message: t("adminAdd.recipient.loadFailed"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Grant-credits entry point: builds the granting actor from the call's own
   * identity and surface (never from request data), then grants.
   */
  static async grantFromCall(
    data: AdminAddCreditsPostRequestOutput,
    call: {
      user: JwtPayloadType;
      platform: Platform;
      request: NextRequest | undefined;
      toolExecutionContext: ToolExecutionContext;
    },
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<AdminAddCreditsPostResponseOutput>> {
    const actor = await buildCreditGrantActor({ ...call, logger });
    return data.review
      ? AdminAddCreditsRepository.executeReviewedGrant(
          data,
          actor,
          logger,
          locale,
        )
      : AdminAddCreditsRepository.addCredits(data, actor, logger, locale);
  }

  static async addCredits(
    data: AdminAddCreditsPostRequestOutput,
    actor: CreditGrantActor,
    logger: EndpointLogger,
    locale: CountryLanguage,
    alertDeps: CreditGrantAlertDeps = defaultCreditGrantAlertDeps,
    sessionId?: string,
  ): Promise<
    ResponseType<AdminAddCreditsPostResponseOutput & { granted: boolean }>
  > {
    const { t } = scopedTranslation.scopedT(locale);
    const recipient = await AdminAddCreditsRepository.getRecipient(
      data.targetUserId,
      logger,
      locale,
    );
    if (!recipient.success) {
      return recipient;
    }

    const result = await CreditRepository.addUserCredits(
      recipient.data.id,
      data.amount,
      "bonus",
      logger,
      t,
      undefined,
      sessionId,
      undefined,
      { reason: data.reason, actor },
    );
    if (!result.success) {
      return result;
    }
    if (result.data.granted) {
      logger.info("[Audit] Admin credit grant", {
        targetUserId: recipient.data.id,
        amount: data.amount,
        reason: data.reason,
        packId: result.data.packId,
        actorUserId: actor.actorUserId,
        surface: actor.surface,
        platform: actor.platform,
        remoteInstanceId: actor.remoteInstanceId,
        requestId: actor.requestId,
        ip: actor.ip,
      });
      // After the commit; a failed alert is logged and never undoes the grant.
      await sendCreditGrantAlert(
        {
          targetUserId: recipient.data.id,
          targetEmail: recipient.data.email,
          amount: data.amount,
          reason: data.reason,
          packId: result.data.packId ?? null,
          actor,
          grantedAt: new Date(),
        },
        logger,
        alertDeps,
      );
    }
    return success({
      recipientId: recipient.data.id,
      granted: result.data.granted,
      packId: result.data.packId ?? undefined,
      message: t("repository.bonusCreditsAdded", {
        amount: new Intl.NumberFormat(locale).format(data.amount),
      }),
    });
  }

  static async evaluate(
    data: GrantRecipientGetRequestOutput,
    actorId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<GrantRecipientGetResponseOutput>> {
    const recipient = await AdminAddCreditsRepository.getRecipient(
      data.targetUserId,
      logger,
      locale,
    );
    if (!recipient.success || !data.review) {
      return recipient;
    }
    const { amount, reason, requestRevision } = data.review;
    const { quoteId, effects, ...binding } = bindGrant(
      actorId,
      recipient.data.id,
      amount,
      reason,
      requestRevision,
    );
    const { t } = scopedTranslation.scopedT(locale);
    try {
      if (
        data.targetUserId !== recipient.data.id ||
        (data.review.quoteId && !matchesActionQuote(data.review, quoteId))
      ) {
        return success({
          ...recipient.data,
          evaluation: actionEvaluation(binding, {
            status: "ineligible",
            reason: "invalidSelection",
          }),
        });
      }
      const result = await findGrantReceipt(
        { ...binding, quoteId, effects },
        recipient.data.id,
        actorId,
        "already-committed",
      );
      if (result && !data.review.quoteId) {
        return success({
          ...recipient.data,
          evaluation: actionEvaluation(binding, {
            status: "ineligible",
            reason: "invalidSelection",
          }),
        });
      }
      return success({
        ...recipient.data,
        evaluation: actionEvaluation(
          binding,
          result
            ? { status: "consumed", result }
            : { status: "eligible", quoteId, effects },
        ),
      });
    } catch (error) {
      logger.error("Failed to evaluate credit grant", parseError(error));
      return fail({
        message: t("adminAdd.recipient.loadFailed"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  private static async executeReviewedGrant(
    data: AdminAddCreditsPostRequestOutput,
    actor: CreditGrantActor,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<AdminAddCreditsPostResponseOutput>> {
    const { review, targetUserId, amount, reason } = data;
    if (!review) {
      return AdminAddCreditsRepository.addCredits(data, actor, logger, locale);
    }
    const { t } = scopedTranslation.scopedT(locale);
    if (!actor.actorUserId || !reviewedGrantAmount.safeParse(amount).success) {
      return fail({
        message: t("adminAdd.post.errors.validation.title"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }
    const actorId = actor.actorUserId;
    const grant = bindGrant(
      actorId,
      targetUserId,
      amount,
      reason,
      review.requestRevision,
    );
    if (!matchesActionQuote(review, grant.quoteId)) {
      return fail({
        message: t("adminAdd.post.errors.conflict.title"),
        errorType: ErrorResponseTypes.CONFLICT,
      });
    }

    try {
      const prior = await findGrantReceipt(
        grant,
        targetUserId,
        actorId,
        "already-committed",
      );
      if (prior) {
        return success({
          recipientId: targetUserId,
          packId: prior.references.find(
            (record) => record.recordOf === "creditPack",
          )?.id,
          message: t("repository.bonusCreditsAdded", {
            amount: new Intl.NumberFormat(locale).format(amount),
          }),
          actionResult: prior,
        });
      }
      const granted = await AdminAddCreditsRepository.addCredits(
        data,
        actor,
        logger,
        locale,
        undefined,
        `reviewed-grant:${grant.quoteId}`,
      );
      if (!granted.success) {
        return granted;
      }
      const actionResult = await findGrantReceipt(
        grant,
        targetUserId,
        actorId,
        granted.data.granted ? "committed" : "already-committed",
      );
      return actionResult
        ? success({
            recipientId: granted.data.recipientId,
            packId: granted.data.packId,
            message: granted.data.message,
            actionResult,
          })
        : fail({
            message: t("adminAdd.post.errors.server.title"),
            errorType: ErrorResponseTypes.INTERNAL_ERROR,
          });
    } catch (error) {
      logger.error("Failed to resolve credit grant", parseError(error));
      return fail({
        message: t("adminAdd.post.errors.server.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
