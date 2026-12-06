import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it, mock } from "bun:test";
import { drizzle } from "drizzle-orm/pglite";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { success } from "next-vibe/core/route/response.schema";
import { UserRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";

import { LOW_CREDIT_PACK_NUDGE_EXPERIMENT } from "@/leads/growth/experiment-config";
import { assignExperimentVariant } from "@/leads/growth/experiments";
import {
  BillingInterval,
  SubscriptionPlan,
  SubscriptionStatus,
} from "@/subscription/enum";

import { CreditTransactionType } from "./enum";
import { resolveBillingLowCreditPackNudge } from "./low-credit-pack-nudge";
import {
  computeLowCreditPackNudgeThreshold,
  evaluateLowCreditPackNudgeEligibility,
} from "./low-credit-pack-nudge-threshold";

const pg = new PGlite();
mock.module("next-vibe/database", () => ({ db: drizzle(pg) }));

const activeSubUsers = new Set<string>();
mock.module("@/subscription/repository", () => ({
  SubscriptionRepository: {
    getSubscription: async (userId: string) =>
      activeSubUsers.has(userId)
        ? success({
            hasSubscription: true,
            plan: SubscriptionPlan.SUBSCRIPTION,
            billingInterval: BillingInterval.MONTHLY,
            status: SubscriptionStatus.ACTIVE,
            currentPeriodEnd: new Date("2027-01-01T00:00:00Z"),
          })
        : success({
            hasSubscription: false,
          }),
  },
}));

const makeUuid = (n: number): string =>
  `00000000-0000-4000-9000-${n.toString(16).padStart(12, "0")}`;

describe("low-credit pack nudge threshold math", () => {
  it("uses 20% of monthly plan credits as floor and scales up to 3-day burn capped at 50%", () => {
    // Starter = 800 credits/mo: 20% = 160, 50% = 400
    expect(
      computeLowCreditPackNudgeThreshold({
        planMonthlyCredits: 800,
        recentUsage7d: 70, // 10/day -> 3d = 30 -> floor 160
      }),
    ).toBe(160);

    expect(
      computeLowCreditPackNudgeThreshold({
        planMonthlyCredits: 800,
        recentUsage7d: 700, // 100/day -> 3d = 300
      }),
    ).toBe(300);

    expect(
      computeLowCreditPackNudgeThreshold({
        planMonthlyCredits: 800,
        recentUsage7d: 2_800, // 400/day -> 3d = 1200 -> capped at 400
      }),
    ).toBe(400);
  });

  it("evaluates eligibility and estimated runway days accurately", () => {
    const eligible = evaluateLowCreditPackNudgeEligibility({
      balanceTotal: 120,
      planMonthlyCredits: 800,
      recentUsage7d: 420, // 60/day -> 3d = 180 threshold, 2 days left
    });
    expect(eligible).toEqual({
      eligible: true,
      thresholdCredits: 180,
      estimatedDaysLeft: 2,
    });

    const healthy = evaluateLowCreditPackNudgeEligibility({
      balanceTotal: 500,
      planMonthlyCredits: 800,
      recentUsage7d: 420,
    });
    expect(healthy.eligible).toBe(false);
  });
});

describe("resolveBillingLowCreditPackNudge", () => {
  const logger = createEndpointLogger(false, defaultLocale);
  const now = new Date("2026-12-04T12:00:00Z");

  let treatLeadId = "";
  let ctrlLeadId = "";
  const optedOutLeadId = makeUuid(8001);
  const treatUserId = makeUuid(101);
  const ctrlUserId = makeUuid(102);
  const freeUserId = makeUuid(103);
  const optedOutUserId = makeUuid(104);

  beforeAll(async () => {
    for (let i = 1; i <= 200; i++) {
      const candidate = makeUuid(i);
      const arm = assignExperimentVariant(
        LOW_CREDIT_PACK_NUDGE_EXPERIMENT,
        candidate,
      );
      if (arm === "treatment" && !treatLeadId) {
        treatLeadId = candidate;
      } else if (arm === "control" && !ctrlLeadId) {
        ctrlLeadId = candidate;
      }
      if (treatLeadId && ctrlLeadId) {
        break;
      }
    }

    activeSubUsers.add(treatUserId);
    activeSubUsers.add(ctrlUserId);
    activeSubUsers.add(optedOutUserId);

    await pg.exec(`
      CREATE TABLE leads (
        id uuid PRIMARY KEY,
        is_bot boolean NOT NULL DEFAULT false,
        metadata jsonb NOT NULL DEFAULT '{}'::jsonb
      );
      CREATE TABLE lead_engagements (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        lead_id uuid NOT NULL,
        campaign_id uuid,
        engagement_type text NOT NULL,
        ip_address text,
        user_agent text,
        metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
        timestamp timestamp NOT NULL DEFAULT now(),
        created_at timestamp NOT NULL DEFAULT now()
      );
      CREATE TABLE credit_wallets (
        id uuid PRIMARY KEY,
        user_id uuid,
        lead_id uuid
      );
      CREATE TABLE credit_transactions (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        wallet_id uuid NOT NULL,
        type text NOT NULL,
        amount numeric NOT NULL,
        created_at timestamp NOT NULL
      );
    `);

    await pg.exec(`
      INSERT INTO leads (id, is_bot, metadata) VALUES
        ('${treatLeadId}', false, '{}'::jsonb),
        ('${ctrlLeadId}', false, '{}'::jsonb),
        ('${optedOutLeadId}', false, '{"visitMeasurementOptOut":true}'::jsonb);

      INSERT INTO credit_wallets (id, user_id, lead_id) VALUES
        ('${makeUuid(501)}', '${treatUserId}', NULL),
        ('${makeUuid(502)}', '${ctrlUserId}', NULL),
        ('${makeUuid(504)}', '${optedOutUserId}', NULL);

      INSERT INTO credit_transactions (wallet_id, type, amount, created_at) VALUES
        ('${makeUuid(501)}', '${CreditTransactionType.USAGE}', -490, '2026-12-03 10:00:00'),
        ('${makeUuid(502)}', '${CreditTransactionType.USAGE}', -490, '2026-12-03 10:00:00'),
        ('${makeUuid(504)}', '${CreditTransactionType.USAGE}', -490, '2026-12-03 10:00:00');
    `);
  });

  afterAll(async () => {
    await pg.close();
  });

  it("returns nudge data for eligible treatment subscribers, logs both arms once, and skips non-subscribers and opt-outs", async () => {
    // Non-subscriber -> null, no log
    const freeRes = await resolveBillingLowCreditPackNudge({
      user: {
        isPublic: false,
        id: freeUserId,
        leadId: treatLeadId,
        roles: [UserRole.CUSTOMER],
      },
      locale: defaultLocale,
      surface: "billing_overview",
      balanceTotal: 50,
      logger,
      now,
    });
    expect(freeRes).toBeNull();

    // Subscriber above usage threshold (usage=490/7d -> 70/d -> 3d=210 threshold) -> null, no log
    const highBalanceRes = await resolveBillingLowCreditPackNudge({
      user: {
        isPublic: false,
        id: treatUserId,
        leadId: treatLeadId,
        roles: [UserRole.CUSTOMER],
      },
      locale: defaultLocale,
      surface: "billing_overview",
      balanceTotal: 500,
      logger,
      now,
    });
    expect(highBalanceRes).toBeNull();

    // Eligible treatment subscriber -> returns nudge payload and logs exposure once
    const treatRes = await resolveBillingLowCreditPackNudge({
      user: {
        isPublic: false,
        id: treatUserId,
        leadId: treatLeadId,
        roles: [UserRole.CUSTOMER],
      },
      locale: defaultLocale,
      surface: "billing_overview",
      balanceTotal: 140,
      logger,
      now,
    });
    expect(treatRes).toEqual({
      remainingCredits: 140,
      thresholdCredits: 210,
      estimatedDaysLeft: 2,
    });

    // Repeat visit returns same nudge payload without duplicating DB rows
    const treatRepeat = await resolveBillingLowCreditPackNudge({
      user: {
        isPublic: false,
        id: treatUserId,
        leadId: treatLeadId,
        roles: [UserRole.CUSTOMER],
      },
      locale: defaultLocale,
      surface: "billing_buy",
      balanceTotal: 140,
      logger,
      now,
    });
    expect(treatRepeat).toEqual(treatRes);

    // Eligible control subscriber -> returns null (unchanged UI), still logs control exposure once
    const ctrlRes = await resolveBillingLowCreditPackNudge({
      user: {
        isPublic: false,
        id: ctrlUserId,
        leadId: ctrlLeadId,
        roles: [UserRole.CUSTOMER],
      },
      locale: defaultLocale,
      surface: "billing_overview",
      balanceTotal: 140,
      logger,
      now,
    });
    expect(ctrlRes).toBeNull();

    // Opted-out subscriber -> returns null and logs nothing
    const optOutRes = await resolveBillingLowCreditPackNudge({
      user: {
        isPublic: false,
        id: optedOutUserId,
        leadId: optedOutLeadId,
        roles: [UserRole.CUSTOMER],
      },
      locale: defaultLocale,
      surface: "billing_overview",
      balanceTotal: 140,
      logger,
      now,
    });
    expect(optOutRes).toBeNull();

    const exposures = await pg.query<{
      lead_id: string;
      variant: string;
    }>(
      `SELECT lead_id::text, metadata->>'abTestVariant' AS variant FROM lead_engagements ORDER BY lead_id`,
    );
    expect(exposures.rows).toHaveLength(2);
    expect(
      exposures.rows.find((r) => r.lead_id === treatLeadId)?.variant,
    ).toBe("treatment");
    expect(
      exposures.rows.find((r) => r.lead_id === ctrlLeadId)?.variant,
    ).toBe("control");
  });
});
