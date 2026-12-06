/**
 * Server-side resolver for Experiment #9 (low-credit-pack-nudge-v1).
 *
 * Runs during billing surface SSR loaders (overview, buy, history):
 * - Verifies the viewer is an active non-admin subscriber.
 * - Reads their recent 7-day usage burn rate from credit_transactions.
 * - Evaluates the usage-based low-credit threshold.
 * - Assigns control/treatment deterministically from leadId (no cookies or
 *   browser storage) and logs first exposure server-side in lead_engagements.
 * - Returns nudge payload ONLY for enrolled treatment subscribers; control,
 *   ineligible, bot, and opted-out visitors receive null (unchanged UI).
 */

import "server-only";

import { and, eq, gte, lt, sql } from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { UserRole } from "next-vibe/identity/roles/enum";
import type { EndpointLogger } from "next-vibe/logger/types";

import { LOW_CREDIT_PACK_NUDGE_EXPERIMENT } from "@/leads/growth/experiment-config";
import { resolveServerExperiment } from "@/leads/growth/experiments";
import {
  getTierProductForPlan,
  ProductIds,
  productsRepository,
} from "@/products/repository-client";
import { isLivePlan } from "@/subscription/plan-offers";
import { SubscriptionRepository } from "@/subscription/repository";

import { creditTransactions, creditWallets } from "./db";
import { CreditTransactionType } from "./enum";
import {
  evaluateLowCreditPackNudgeEligibility,
  type LowCreditPackNudgeData,
} from "./low-credit-pack-nudge-threshold";

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export type BillingNudgeSurface =
  | "billing_overview"
  | "billing_buy"
  | "billing_history";

async function readUserUsage7d(userId: string, now: Date): Promise<number> {
  const since = new Date(now.getTime() - SEVEN_DAYS_MS);
  const [row] = await db
    .select({
      spent: sql<number>`coalesce(sum(abs(${creditTransactions.amount})), 0)::double precision`,
    })
    .from(creditTransactions)
    .innerJoin(creditWallets, eq(creditWallets.id, creditTransactions.walletId))
    .where(
      and(
        eq(creditWallets.userId, userId),
        eq(creditTransactions.type, CreditTransactionType.USAGE),
        lt(creditTransactions.amount, 0),
        gte(creditTransactions.createdAt, since),
      ),
    );
  return Number(row?.spent ?? 0);
}

export async function resolveBillingLowCreditPackNudge(params: {
  user: JwtPayloadType;
  locale: CountryLanguage;
  surface: BillingNudgeSurface;
  balanceTotal: number | null | undefined;
  logger: EndpointLogger;
  now?: Date;
}): Promise<LowCreditPackNudgeData | null> {
  const {
    user,
    locale,
    surface,
    balanceTotal,
    logger,
    now = new Date(),
  } = params;

  if (
    user.isPublic ||
    !user.id ||
    !user.leadId ||
    user.roles.includes(UserRole.ADMIN) ||
    balanceTotal === null ||
    balanceTotal === undefined
  ) {
    return null;
  }

  try {
    const subscriptionResponse = await SubscriptionRepository.getSubscription(
      user.id,
      logger,
      locale,
      { syncWithProvider: false },
    );
    if (
      !subscriptionResponse.success ||
      !isLivePlan(subscriptionResponse.data, now.getTime())
    ) {
      return null;
    }

    const tierProduct = subscriptionResponse.data.plan
      ? (getTierProductForPlan(subscriptionResponse.data.plan) ??
        ProductIds.SUBSCRIPTION)
      : ProductIds.SUBSCRIPTION;
    const planMonthlyCredits = productsRepository.getProduct(
      tierProduct,
      locale,
    ).credits;
    const recentUsage7d = await readUserUsage7d(user.id, now);

    const eligibility = evaluateLowCreditPackNudgeEligibility({
      balanceTotal,
      planMonthlyCredits,
      recentUsage7d,
    });
    if (!eligibility.eligible) {
      return null;
    }

    const assignment = await resolveServerExperiment(
      {
        experiment: LOW_CREDIT_PACK_NUDGE_EXPERIMENT,
        leadId: user.leadId,
        isAdmin: false,
        locale,
        surface,
        context: {
          balance: Math.round(Math.max(0, balanceTotal)),
          threshold: eligibility.thresholdCredits,
          usage7d: Math.round(recentUsage7d),
          plan: subscriptionResponse.data.plan ?? "",
        },
      },
      logger,
    );

    if (!assignment.enrolled || assignment.variant !== "treatment") {
      return null;
    }

    return {
      remainingCredits: Math.max(0, balanceTotal),
      thresholdCredits: eligibility.thresholdCredits,
      estimatedDaysLeft: eligibility.estimatedDaysLeft,
    };
  } catch (error) {
    logger.debug("Low-credit pack nudge resolution skipped", {
      surface,
      error: parseError(error).message,
    });
    return null;
  }
}
