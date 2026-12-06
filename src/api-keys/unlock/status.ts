/**
 * Server side of the API unlock rules (./rules.ts): reads the facts from our
 * payment, credit, key and verification records, caches unlocked accounts
 * briefly, memoizes the decision per /v1 request (gate + output bound share
 * one lookup) and alerts when a locked account hits its daily cap.
 */

import "server-only";

import { randomInt } from "node:crypto";

import { and, desc, eq, gt, inArray, isNotNull, sql } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import type { EndpointLogger } from "next-vibe/logger/types";
import { createElement } from "react";

import { creditTransactions, creditWallets } from "@/credits/db";
import { CreditTransactionType } from "@/credits/enum";
import {
  paymentDisputes,
  paymentRefunds,
  paymentTransactions,
} from "@/payment/db";
import { PaymentProvider, PaymentStatus, RefundStatus } from "@/payment/enum";

import { userApiKeys } from "../db";
import { apiKeysEnv } from "../env";
import { spendDayOf } from "../spend";
import {
  API_UNLOCK_ALERT_RECIPIENTS,
  API_UNLOCK_APPEAL_COOLDOWN_DAYS,
  API_UNLOCK_CODE_PREFIX,
  API_UNLOCK_CODE_TTL_HOURS,
} from "./constants";
import { apiUnlockCodes, apiUnlockVerifications } from "./db";
import {
  ApiUnlockHold,
  ApiVerificationKind,
  ApiVerificationStatus,
} from "./enum";
import {
  type ApiUnlockConfig,
  type ApiUnlockDecision,
  type ApiUnlockFacts,
  type AppealDecision,
  createSelfieCode,
  decideApiUnlock,
  decideAppeal,
  isSelfieCodeLive,
  selfieCodeExpiresAt,
} from "./rules";
import type { ApiUnlockStatus } from "./schema";

/** Card-capable providers: their payments can be charged back. */
const CARD_PROVIDERS = [PaymentProvider.STRIPE, PaymentProvider.WHOP];

/** Unlocked is near-final (only a first card purchase re-locks): short cache. */
const UNLOCKED_CACHE_TTL_MS = 60 * 1000;
const unlockedCache = new Map<
  string,
  { at: number; decision: Extract<ApiUnlockDecision, { unlocked: true }> }
>();

/** Decision per /v1 request, so gate and output bound query once. */
const perRequest = new WeakMap<Request, Promise<ApiUnlockDecision>>();

/** Locked accounts already reported today ("<userId>:<day>"). */
const alertedToday = new Set<string>();

export function apiUnlockConfig(): ApiUnlockConfig {
  return {
    cardWaitDays: apiKeysEnv.API_UNLOCK_CARD_WAIT_DAYS,
    lockedDailyCredits: apiKeysEnv.API_LOCKED_DAILY_CREDITS,
    idCheckEnabled: apiKeysEnv.API_UNLOCK_ID_CHECK_ENABLED,
  };
}

export function resetApiUnlockCache(userId?: string): void {
  if (userId) {
    unlockedCache.delete(userId);
  } else {
    unlockedCache.clear();
    alertedToday.clear();
  }
}

export function isAdminUser(user: JwtPrivatePayloadType): boolean {
  return user.roles.includes(UserPermissionRole.ADMIN);
}

/** Facts the rules need. Spend and trusted credits only when they matter. */
export async function loadApiUnlockFacts(
  userId: string,
  isAdmin: boolean,
  now: Date = new Date(),
): Promise<ApiUnlockFacts> {
  const [cardRow] = await db
    .select({
      firstAt: sql<Date | null>`min(${paymentTransactions.createdAt})`,
      // A refunded transaction carries its refund time in updatedAt.
      refundedAt: sql<Date | null>`max(CASE WHEN ${paymentTransactions.status} = ${PaymentStatus.REFUNDED} THEN ${paymentTransactions.updatedAt} END)`,
    })
    .from(paymentTransactions)
    .where(
      and(
        eq(paymentTransactions.userId, userId),
        inArray(paymentTransactions.provider, CARD_PROVIDERS),
        inArray(paymentTransactions.status, [
          PaymentStatus.SUCCEEDED,
          PaymentStatus.REFUNDED,
        ]),
      ),
    );
  const [refund] = await db
    .select({ at: sql<Date | null>`max(${paymentRefunds.createdAt})` })
    .from(paymentRefunds)
    .where(
      and(
        eq(paymentRefunds.userId, userId),
        // A failed or canceled refund gave nothing back.
        inArray(paymentRefunds.status, [
          RefundStatus.PENDING,
          RefundStatus.SUCCEEDED,
        ]),
      ),
    );
  const [dispute] = await db
    .select({ at: sql<Date | null>`max(${paymentDisputes.createdAt})` })
    .from(paymentDisputes)
    .where(eq(paymentDisputes.userId, userId));
  const [verification] = await db
    .select({ status: apiUnlockVerifications.status })
    .from(apiUnlockVerifications)
    .where(eq(apiUnlockVerifications.userId, userId))
    .orderBy(desc(apiUnlockVerifications.createdAt))
    .limit(1);
  const [rejection] = await db
    .select({ id: apiUnlockVerifications.id })
    .from(apiUnlockVerifications)
    .where(
      and(
        eq(apiUnlockVerifications.userId, userId),
        eq(apiUnlockVerifications.status, ApiVerificationStatus.REJECTED),
      ),
    )
    .limit(1);
  const firstAt = cardRow?.firstAt ? new Date(cardRow.firstAt) : null;
  const refundTimes = [cardRow?.refundedAt, refund?.at, dispute?.at]
    .filter((value): value is Date => Boolean(value))
    .map((value) => new Date(value).getTime());
  const lastRefundOrDisputeAt =
    refundTimes.length > 0 ? new Date(Math.max(...refundTimes)) : null;
  let firstCardPaymentAfterRefundAt: Date | null = null;
  if (lastRefundOrDisputeAt) {
    // The next card purchase after a refund starts a fresh waiting period.
    const [after] = await db
      .select({
        at: sql<Date | null>`min(${paymentTransactions.createdAt})`,
      })
      .from(paymentTransactions)
      .where(
        and(
          eq(paymentTransactions.userId, userId),
          inArray(paymentTransactions.provider, CARD_PROVIDERS),
          eq(paymentTransactions.status, PaymentStatus.SUCCEEDED),
          gt(paymentTransactions.createdAt, lastRefundOrDisputeAt),
        ),
      );
    firstCardPaymentAfterRefundAt = after?.at ? new Date(after.at) : null;
  }

  const facts: ApiUnlockFacts = {
    isAdmin,
    firstCardPaymentAt: firstAt,
    lastRefundOrDisputeAt,
    firstCardPaymentAfterRefundAt,
    latestVerification: verification?.status ?? null,
    hasRejectedVerification: rejection !== undefined,
    trustedCredits: 0,
    apiSpentTotal: 0,
    apiSpentToday: 0,
  };
  // Spend and trusted credits only change the outcome of a locked account.
  const preview = decideApiUnlock(facts, apiUnlockConfig(), now);
  if (preview.unlocked) {
    return facts;
  }

  const cryptoSessions = db
    .select({
      ref: sql<string>`unnest(array[${paymentTransactions.providerSessionId}, ${paymentTransactions.providerPaymentIntentId}, ${paymentTransactions.id}::text])`,
    })
    .from(paymentTransactions)
    .where(
      and(
        eq(paymentTransactions.userId, userId),
        eq(paymentTransactions.provider, PaymentProvider.NOWPAYMENTS),
        eq(paymentTransactions.status, PaymentStatus.SUCCEEDED),
      ),
    );
  const [trusted] = await db
    .select({
      credits: sql<string | null>`sum(${creditTransactions.amount})`,
    })
    .from(creditTransactions)
    .innerJoin(creditWallets, eq(creditTransactions.walletId, creditWallets.id))
    .where(
      and(
        eq(creditWallets.userId, userId),
        inArray(creditTransactions.type, [
          CreditTransactionType.PURCHASE,
          CreditTransactionType.SUBSCRIPTION,
        ]),
        sql`(${creditTransactions.metadata} ? 'grantedBy' OR ${creditTransactions.metadata}->>'sessionId' IN (${cryptoSessions}))`,
      ),
    );
  const today = spendDayOf(now);
  const [spend] = await db
    .select({
      total: sql<string | null>`sum(${userApiKeys.spentTotal})`,
      today: sql<
        string | null
      >`sum(CASE WHEN ${userApiKeys.spendDay} = ${today} THEN ${userApiKeys.spendInDay} ELSE 0 END)`,
    })
    .from(userApiKeys)
    .where(eq(userApiKeys.userId, userId));
  return {
    ...facts,
    trustedCredits: Number(trusted?.credits ?? 0),
    apiSpentTotal: Number(spend?.total ?? 0),
    apiSpentToday: Number(spend?.today ?? 0),
  };
}

export async function getApiUnlockDecision(
  userId: string,
  isAdmin: boolean,
  now: Date = new Date(),
): Promise<{ decision: ApiUnlockDecision; facts: ApiUnlockFacts | null }> {
  const cached = unlockedCache.get(userId);
  if (cached && now.getTime() - cached.at < UNLOCKED_CACHE_TTL_MS) {
    return { decision: cached.decision, facts: null };
  }
  const facts = await loadApiUnlockFacts(userId, isAdmin, now);
  const decision = decideApiUnlock(facts, apiUnlockConfig(), now);
  if (decision.unlocked) {
    unlockedCache.set(userId, { at: now.getTime(), decision });
  }
  return { decision, facts };
}

/** An ID check or appeal of the account waits for a decision. */
export async function hasPendingVerification(userId: string): Promise<boolean> {
  const [pending] = await db
    .select({ id: apiUnlockVerifications.id })
    .from(apiUnlockVerifications)
    .where(
      and(
        eq(apiUnlockVerifications.userId, userId),
        eq(apiUnlockVerifications.status, ApiVerificationStatus.PENDING),
      ),
    )
    .limit(1);
  return pending !== undefined;
}

/**
 * Appeal eligibility of an account whose unlock decision is known: reads the
 * open review and the newest decided appeal.
 */
export async function getAppealDecision(
  userId: string,
  decision: ApiUnlockDecision,
  hasRejectedVerification: boolean,
  now: Date = new Date(),
): Promise<AppealDecision> {
  if (decision.unlocked || !hasRejectedVerification) {
    return decideAppeal(
      {
        unlocked: decision.unlocked,
        hasRejectedVerification,
        hasPending: false,
        lastAppealDecidedAt: null,
      },
      API_UNLOCK_APPEAL_COOLDOWN_DAYS,
      now,
    );
  }
  const hasPending = await hasPendingVerification(userId);
  const [lastAppeal] = await db
    .select({ decidedAt: apiUnlockVerifications.decidedAt })
    .from(apiUnlockVerifications)
    .where(
      and(
        eq(apiUnlockVerifications.userId, userId),
        eq(apiUnlockVerifications.kind, ApiVerificationKind.APPEAL),
        isNotNull(apiUnlockVerifications.decidedAt),
      ),
    )
    .orderBy(desc(apiUnlockVerifications.decidedAt))
    .limit(1);
  return decideAppeal(
    {
      unlocked: false,
      hasRejectedVerification,
      hasPending,
      lastAppealDecidedAt: lastAppeal?.decidedAt ?? null,
    },
    API_UNLOCK_APPEAL_COOLDOWN_DAYS,
    now,
  );
}

/** The account's selfie code if it is still valid; null = none or expired. */
export async function getLiveSelfieCode(
  userId: string,
  now: Date = new Date(),
): Promise<{ code: string; expiresAt: Date } | null> {
  const [row] = await db
    .select({ code: apiUnlockCodes.code, expiresAt: apiUnlockCodes.expiresAt })
    .from(apiUnlockCodes)
    .where(eq(apiUnlockCodes.userId, userId))
    .limit(1);
  return row && isSelfieCodeLive(row.expiresAt, now) ? row : null;
}

/** The valid selfie code of the account, issuing a fresh one if needed. */
export async function issueSelfieCode(
  userId: string,
  now: Date = new Date(),
): Promise<{ code: string; expiresAt: Date }> {
  const live = await getLiveSelfieCode(userId, now);
  if (live) {
    return live;
  }
  const fresh = {
    code: createSelfieCode(API_UNLOCK_CODE_PREFIX, randomInt),
    expiresAt: selfieCodeExpiresAt(now, API_UNLOCK_CODE_TTL_HOURS),
  };
  await db
    .insert(apiUnlockCodes)
    .values({ userId, ...fresh, createdAt: now })
    .onConflictDoUpdate({
      target: apiUnlockCodes.userId,
      set: { ...fresh, createdAt: now },
    });
  return fresh;
}

/** Used up: the next attempt gets a new code. */
export async function deleteSelfieCode(userId: string): Promise<void> {
  await db.delete(apiUnlockCodes).where(eq(apiUnlockCodes.userId, userId));
}

/** Status for the API keys page, the unlock page, CLI and MCP. */
export async function getApiUnlockStatus(
  user: JwtPrivatePayloadType,
  now: Date = new Date(),
): Promise<ApiUnlockStatus> {
  const facts = await loadApiUnlockFacts(user.id, isAdminUser(user), now);
  const config = apiUnlockConfig();
  const decision = decideApiUnlock(facts, config, now);
  const appeal = await getAppealDecision(
    user.id,
    decision,
    facts.hasRejectedVerification,
    now,
  );
  // A code is shown only while a document upload is actually possible.
  const canUpload =
    config.idCheckEnabled &&
    !decision.unlocked &&
    (facts.hasRejectedVerification
      ? appeal.allowed
      : !(await hasPendingVerification(user.id)));
  const selfieCode = canUpload ? await issueSelfieCode(user.id, now) : null;
  const [verification] = await db
    .select({
      id: apiUnlockVerifications.id,
      kind: apiUnlockVerifications.kind,
      status: apiUnlockVerifications.status,
      documentType: apiUnlockVerifications.documentType,
      submittedAt: apiUnlockVerifications.createdAt,
      decidedAt: apiUnlockVerifications.decidedAt,
      rejectReason: apiUnlockVerifications.rejectReason,
    })
    .from(apiUnlockVerifications)
    .where(eq(apiUnlockVerifications.userId, user.id))
    .orderBy(desc(apiUnlockVerifications.createdAt))
    .limit(1);
  return {
    unlocked: decision.unlocked,
    source: decision.source,
    unlocksAt: decision.unlocked ? null : decision.unlocksAt,
    unlocksInHours:
      decision.unlocked || !decision.unlocksAt
        ? null
        : Math.max(
            1,
            Math.ceil(
              (decision.unlocksAt.getTime() - now.getTime()) / 3_600_000,
            ),
          ),
    hold: decision.unlocked ? null : decision.hold,
    waitDays: config.cardWaitDays,
    dailyCap: config.lockedDailyCredits,
    spentToday: facts.apiSpentToday,
    trustedCreditsLeft: decision.unlocked ? 0 : decision.trustedCreditsLeft,
    idCheckEnabled: config.idCheckEnabled,
    appealAllowed: appeal.allowed,
    appealAvailableAt: appeal.allowed ? null : appeal.availableAt,
    selfieCode: selfieCode?.code ?? null,
    selfieCodeExpiresAt: selfieCode?.expiresAt ?? null,
    verification: verification ?? null,
  };
}

/** The decision for one /v1 request; looked up once, reused by the gate. */
export function apiUnlockForRequest(
  request: Request | undefined,
  user: JwtPrivatePayloadType,
): Promise<ApiUnlockDecision> {
  const load = (): Promise<ApiUnlockDecision> =>
    getApiUnlockDecision(user.id, isAdminUser(user)).then((r) => r.decision);
  if (!request) {
    return load();
  }
  const existing = perRequest.get(request);
  if (existing) {
    return existing;
  }
  const pending = load();
  perRequest.set(request, pending);
  return pending;
}

/**
 * Once per account and UTC day: log and mail ops that a locked account used
 * up its /v1 allowance. A string of these right after a first card purchase
 * is the fraud pattern this lock exists for.
 */
export async function reportLockedCapReached(
  user: JwtPrivatePayloadType,
  decision: Extract<ApiUnlockDecision, { unlocked: false }>,
  logger: EndpointLogger,
  now: Date = new Date(),
): Promise<void> {
  const marker = `${user.id}:${spendDayOf(now)}`;
  if (alertedToday.has(marker)) {
    return;
  }
  alertedToday.add(marker);
  const config = apiUnlockConfig();
  const details = {
    userId: user.id,
    dailyCap: config.lockedDailyCredits,
    unlocksAt: decision.unlocksAt?.toISOString() ?? null,
    hold: decision.hold,
    trustedCreditsLeft: decision.trustedCreditsLeft,
    dailyCapLeft: decision.dailyCapLeft,
    remainingToday: decision.remainingToday,
  };
  const allowanceExhausted = decision.remainingToday <= 0;
  const lines = [
    allowanceExhausted
      ? "A card-funded account that is still locked used up its /v1 allowance for today."
      : "This /v1 request needed more credits than the locked account could use today.",
    `Allowance remaining: ${Math.round(decision.remainingToday * 100) / 100} credits`,
    `User: ${user.id}`,
    `Daily cap: ${config.lockedDailyCredits} credits`,
    `Unlocks on its own: ${details.unlocksAt ?? (decision.hold === ApiUnlockHold.REJECTED_CHECK ? "no (rejected ID check; only an approved appeal unlocks it)" : "not yet (refund or dispute; the next card payment starts a new waiting period)")}`,
    "Check the account's payments and usage. Pending ID checks and appeals: vibe --hermes --thea api-unlock-review",
  ];
  try {
    const { EmailSendingRepository } =
      await import("@/messenger/providers/email/smtp-client/email-sending/repository");
    const { CampaignType } = await import("@/messenger/accounts/enum");
    let acceptedRecipients = 0;
    for (const to of API_UNLOCK_ALERT_RECIPIENTS) {
      const sent = await EmailSendingRepository.sendEmail(
        {
          jsx: createElement(
            "div",
            { style: { fontFamily: "sans-serif", lineHeight: "1.6" } },
            ...lines.map((line, index) =>
              createElement("p", { key: String(index) }, line),
            ),
          ),
          text: lines.join("\n\n"),
          subject: allowanceExhausted
            ? `API cap reached by a locked account (${user.id.slice(0, 8)})`
            : `API request exceeded a locked account's remaining allowance (${user.id.slice(0, 8)})`,
          toEmail: to,
          toName: to,
          locale: defaultLocale,
          campaignType: CampaignType.SYSTEM,
          skipRateLimitCheck: true,
        },
        logger,
        defaultLocale,
      );
      if (sent.success && sent.data.result.accepted.includes(to)) {
        acceptedRecipients++;
      } else {
        logger.error("Locked API cap alert mail failed", {
          ...details,
          to,
          error: sent.success
            ? "SMTP did not accept the recipient"
            : sent.message,
        });
      }
    }
    if (acceptedRecipients === API_UNLOCK_ALERT_RECIPIENTS.length) {
      if (allowanceExhausted) {
        logger.info("Locked API account reached its daily /v1 cap", details);
      } else {
        logger.info(
          OperationalOutcome.API_LOCKED_ALLOWANCE_INSUFFICIENT,
          details,
        );
      }
    }
  } catch (error) {
    logger.error("Locked API cap alert failed", {
      ...details,
      ...parseError(error),
    });
  }
}
