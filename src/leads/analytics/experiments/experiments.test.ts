import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it, mock } from "bun:test";
import { drizzle } from "drizzle-orm/pglite";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { EngagementTypes } from "next-vibe/identity/lead/enum";
import { createEndpointLogger } from "next-vibe/logger/server";

import { CreditTransactionType } from "@/credits/enum";
import { CheckoutMode, PaymentStatus, RefundStatus } from "@/payment/enum";

import {
  GUEST_CREDIT_WALL_EXPERIMENT,
  LOW_CREDIT_PACK_NUDGE_EXPERIMENT,
} from "./constants";
import { ExperimentFilter, ExperimentGateStatus } from "./enum";
import { scopedTranslation } from "./i18n";
import { ExperimentsReportRepository } from "./repository";
import {
  chiSquareSrmPValue,
  emptyArmMetrics,
  evaluateExperimentComparison,
  newcombeDiffCi95,
  welchDiffCi95,
} from "./stats";

const pg = new PGlite();
mock.module("next-vibe/database", () => ({ db: drizzle(pg) }));

const uuid = (n: number): string =>
  `00000000-0000-4000-8000-${n.toString().padStart(12, "0")}`;

describe("growth experiment statistics", () => {
  it("computes SRM chi-square p-values for balanced and skewed splits", () => {
    expect(chiSquareSrmPValue(0, 0)).toBe(1);
    expect(chiSquareSrmPValue(50, 50)).toBeCloseTo(1, 5);
    expect(chiSquareSrmPValue(79, 78)).toBeGreaterThan(0.9);
    expect(chiSquareSrmPValue(100, 50)).toBeLessThan(0.001);
  });

  it("computes Newcombe-Wilson 95% confidence intervals and lift", () => {
    const empty = newcombeDiffCi95(0, 0, 0, 0);
    expect(empty.absoluteLift).toBeNull();
    expect(empty.ci95Low).toBeNull();

    const sigNeg = newcombeDiffCi95(23, 79, 9, 78);
    expect(sigNeg.controlRate).toBeCloseTo(23 / 79, 5);
    expect(sigNeg.treatmentRate).toBeCloseTo(9 / 78, 5);
    expect(sigNeg.absoluteLift).toBeCloseTo(9 / 78 - 23 / 79, 5);
    expect(sigNeg.ci95High).toBeLessThan(0);
  });

  it("computes Welch 95% confidence intervals for per-subscriber net pack revenue", () => {
    const empty = welchDiffCi95(0, 0, 0, 0, 0, 0);
    expect(empty.absoluteLift).toBeNull();
    expect(empty.ci95Low).toBeNull();

    // Control: 100 subs, 10 bought one $5 pack (sum=50, sumSq=250) -> $0.50/sub
    // Treatment: 100 subs, 30 bought one $5 pack (sum=150, sumSq=750) -> $1.50/sub
    const pos = welchDiffCi95(100, 50, 250, 100, 150, 750);
    expect(pos.controlRate).toBeCloseTo(0.5, 5);
    expect(pos.treatmentRate).toBeCloseTo(1.5, 5);
    expect(pos.absoluteLift).toBeCloseTo(1.0, 5);
    expect(pos.relativeLift).toBeCloseTo(2.0, 5);
    expect(pos.ci95Low).toBeGreaterThan(0);
  });

  it("evaluates experiment gate statuses per EXPERIMENTS.md criteria", () => {
    const base = emptyArmMetrics();

    const underpowered = evaluateExperimentComparison(
      "model-starter-v1",
      {
        ...base,
        rawExposed: 39,
        humanExposed: 37,
        humanMature24h: 23,
        usedModel24h: 5,
      },
      {
        ...base,
        rawExposed: 50,
        humanExposed: 44,
        humanMature24h: 31,
        usedModel24h: 5,
      },
    );
    expect(underpowered.gateStatus).toBe(ExperimentGateStatus.UNDERPOWERED);
    expect(underpowered.srmAlert).toBe(false);
    expect(underpowered.crossoverAlert).toBe(false);

    const srmFail = evaluateExperimentComparison(
      "pricing-guest-signup-v1",
      {
        ...base,
        rawExposed: 150,
        humanExposed: 140,
        humanMature7d: 120,
        signedUp7d: 20,
      },
      {
        ...base,
        rawExposed: 50,
        humanExposed: 45,
        humanMature7d: 40,
        signedUp7d: 10,
      },
    );
    expect(srmFail.srmAlert).toBe(true);
    expect(srmFail.gateStatus).toBe(ExperimentGateStatus.INSTRUMENTATION_ALERT);

    const crossoverFail = evaluateExperimentComparison(
      "model-starter-v1",
      {
        ...base,
        rawExposed: 100,
        humanExposed: 100,
        humanCrossovers: 4,
        humanMature24h: 100,
        usedModel24h: 20,
      },
      {
        ...base,
        rawExposed: 100,
        humanExposed: 100,
        humanCrossovers: 1,
        humanMature24h: 100,
        usedModel24h: 30,
      },
    );
    expect(crossoverFail.crossoverAlert).toBe(true);
    expect(crossoverFail.gateStatus).toBe(
      ExperimentGateStatus.INSTRUMENTATION_ALERT,
    );

    const winner = evaluateExperimentComparison(
      "model-starter-v1",
      {
        ...base,
        rawExposed: 320,
        humanExposed: 310,
        humanMature24h: 305,
        usedModel24h: 60,
      },
      {
        ...base,
        rawExposed: 325,
        humanExposed: 315,
        humanMature24h: 310,
        usedModel24h: 95,
      },
    );
    expect(winner.gateStatus).toBe(ExperimentGateStatus.WINNER);

    const retire = evaluateExperimentComparison(
      "pricing-guest-signup-v1",
      {
        ...base,
        rawExposed: 120,
        humanExposed: 115,
        humanMature7d: 110,
        signedUp7d: 30,
      },
      {
        ...base,
        rawExposed: 118,
        humanExposed: 114,
        humanMature7d: 110,
        signedUp7d: 14,
      },
    );
    expect(retire.gateStatus).toBe(ExperimentGateStatus.RETIRE);
  });

  it("evaluates #4 guest-credit-wall-v1 primary lift and resumed-chat guardrail", () => {
    const base = emptyArmMetrics();

    const wallWinner = evaluateExperimentComparison(
      GUEST_CREDIT_WALL_EXPERIMENT,
      {
        ...base,
        rawExposed: 220,
        humanExposed: 210,
        humanMature24h: 210,
        usedAnyModel24h: 84,
        humanMature7d: 205,
        signedUp7d: 40,
      },
      {
        ...base,
        rawExposed: 225,
        humanExposed: 212,
        humanMature24h: 212,
        usedAnyModel24h: 95,
        humanMature7d: 208,
        signedUp7d: 68,
      },
    );
    expect(wallWinner.guardrailAlert).toBe(false);
    expect(wallWinner.gateStatus).toBe(ExperimentGateStatus.WINNER);

    // Resumed chat drops > 5 pp (40% -> 30%) -> must RETIRE even if signups rise
    const wallGuardrailFail = evaluateExperimentComparison(
      GUEST_CREDIT_WALL_EXPERIMENT,
      {
        ...base,
        rawExposed: 220,
        humanExposed: 210,
        humanMature24h: 210,
        usedAnyModel24h: 84,
        humanMature7d: 205,
        signedUp7d: 40,
      },
      {
        ...base,
        rawExposed: 225,
        humanExposed: 212,
        humanMature24h: 212,
        usedAnyModel24h: 64,
        humanMature7d: 208,
        signedUp7d: 68,
      },
    );
    expect(wallGuardrailFail.guardrailAlert).toBe(true);
    expect(wallGuardrailFail.gateStatus).toBe(ExperimentGateStatus.RETIRE);
  });

  it("evaluates #9 low-credit-pack-nudge-v1 revenue CI and refund guardrail", () => {
    const base = emptyArmMetrics();

    const packWinner = evaluateExperimentComparison(
      LOW_CREDIT_PACK_NUDGE_EXPERIMENT,
      {
        ...base,
        rawExposed: 110,
        humanExposed: 105,
        humanMature7d: 100,
        packBuyers7d: 10,
        packBuyersObs: 10,
        packRefundedObs: 0,
        packNetRevenue7dUsd: 50,
      },
      {
        ...base,
        rawExposed: 112,
        humanExposed: 106,
        humanMature7d: 100,
        packBuyers7d: 30,
        packBuyersObs: 30,
        packRefundedObs: 1,
        packNetRevenue7dUsd: 150,
      },
      {
        control: { net7dSumSq: 250 },
        treatment: { net7dSumSq: 750 },
      },
    );
    expect(packWinner.primaryMetric).toBe("netPackRevenue7dUsd");
    expect(packWinner.guardrailAlert).toBe(false);
    expect(packWinner.gateStatus).toBe(ExperimentGateStatus.WINNER);

    // Refund rate rises > 2 pp (0/105 vs 4/106 = +3.8 pp) -> RETIRE
    const packRefundAlert = evaluateExperimentComparison(
      LOW_CREDIT_PACK_NUDGE_EXPERIMENT,
      {
        ...base,
        rawExposed: 110,
        humanExposed: 105,
        humanMature7d: 100,
        packBuyers7d: 10,
        packRefundedObs: 0,
        packNetRevenue7dUsd: 50,
      },
      {
        ...base,
        rawExposed: 112,
        humanExposed: 106,
        humanMature7d: 100,
        packBuyers7d: 30,
        packRefundedObs: 4,
        packNetRevenue7dUsd: 150,
      },
      {
        control: { net7dSumSq: 250 },
        treatment: { net7dSumSq: 750 },
      },
    );
    expect(packRefundAlert.guardrailAlert).toBe(true);
    expect(packRefundAlert.gateStatus).toBe(ExperimentGateStatus.RETIRE);

    // Flat revenue at 100/arm -> RETIRE
    const packFlat = evaluateExperimentComparison(
      LOW_CREDIT_PACK_NUDGE_EXPERIMENT,
      {
        ...base,
        rawExposed: 110,
        humanExposed: 105,
        humanMature7d: 100,
        packBuyers7d: 12,
        packNetRevenue7dUsd: 60,
      },
      {
        ...base,
        rawExposed: 110,
        humanExposed: 105,
        humanMature7d: 100,
        packBuyers7d: 12,
        packNetRevenue7dUsd: 60,
      },
      {
        control: { net7dSumSq: 300 },
        treatment: { net7dSumSq: 300 },
      },
    );
    expect(packFlat.gateStatus).toBe(ExperimentGateStatus.RETIRE);
  });
});

describe("ExperimentsReportRepository", () => {
  beforeAll(async () => {
    await pg.exec(`
      CREATE TABLE leads (
        id uuid PRIMARY KEY,
        created_at timestamp NOT NULL,
        email text,
        converted_user_id uuid,
        signed_up_at timestamp,
        user_agent text,
        is_bot boolean NOT NULL DEFAULT false,
        metadata jsonb NOT NULL DEFAULT '{}'::jsonb
      );
      CREATE TABLE lead_engagements (
        id uuid PRIMARY KEY,
        lead_id uuid NOT NULL,
        engagement_type text NOT NULL,
        timestamp timestamp NOT NULL,
        user_agent text,
        metadata jsonb NOT NULL DEFAULT '{}'::jsonb
      );
      CREATE TABLE growth_journeys (
        lead_id uuid PRIMARY KEY,
        user_id uuid,
        first_referrer_host text,
        signed_up_at timestamp,
        first_chat_at timestamp
      );
      CREATE TABLE chat_threads (
        id serial PRIMARY KEY,
        lead_id uuid
      );
      CREATE TABLE users (
        id uuid PRIMARY KEY,
        created_at timestamp NOT NULL,
        email text NOT NULL,
        is_banned boolean NOT NULL DEFAULT false
      );
      CREATE TABLE user_roles (
        user_id uuid NOT NULL,
        role text NOT NULL
      );
      CREATE TABLE user_lead_links (
        user_id uuid NOT NULL,
        lead_id uuid NOT NULL,
        link_reason text NOT NULL
      );
      CREATE TABLE credit_wallets (
        id uuid PRIMARY KEY,
        lead_id uuid,
        user_id uuid
      );
      CREATE TABLE credit_transactions (
        id serial PRIMARY KEY,
        wallet_id uuid NOT NULL,
        type text NOT NULL,
        amount numeric NOT NULL,
        model_id text,
        metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
        created_at timestamp NOT NULL
      );
      CREATE TABLE payment_transactions (
        id uuid PRIMARY KEY,
        user_id uuid NOT NULL,
        status text NOT NULL,
        amount numeric NOT NULL,
        currency text NOT NULL DEFAULT 'USD',
        mode text NOT NULL DEFAULT '${CheckoutMode.PAYMENT}',
        metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
        provider_session_id text,
        provider_payment_intent_id text,
        updated_at timestamp NOT NULL
      );
      CREATE TABLE payment_refunds (
        id uuid PRIMARY KEY,
        transaction_id uuid NOT NULL,
        amount numeric NOT NULL,
        currency text NOT NULL DEFAULT 'USD',
        status text NOT NULL
      );
    `);

    const humanUa =
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";

    // Lead 1: model-starter-v1 control (legacy exposure without custom_event), clicked CTA, used same model via actorLeadId
    // Lead 2: model-starter-v1 treatment (explicit exposure + crossover event), stamped chat
    // Lead 3: model-starter-v1 bot (Googlebot) -> counted in raw, excluded from human
    // Lead 4: pricing-guest-signup-v1 control -> clicked guest_card CTA, signed up, paid subscription
    // Lead 5: pricing-guest-signup-v1 treatment -> exposed only (not 7d mature yet at now=2026-12-01)
    // Lead 6: low-credit-pack-nudge-v1 treatment -> login-linked subscriber buys $10 USD pack
    // Lead 7: low-credit-pack-nudge-v1 control -> login-linked subscriber buys $5 USD pack then refunds $5
    // Lead 8: guest-credit-wall-v1 treatment -> hits wall, resumes chat within 24h and signs up within 7d
    await pg.exec(`
      INSERT INTO leads (id, created_at, user_agent, is_bot) VALUES
        ('${uuid(1)}', '2026-11-28 08:00:00', '${humanUa}', false),
        ('${uuid(2)}', '2026-11-29 08:00:00', '${humanUa}', false),
        ('${uuid(3)}', '2026-11-28 09:00:00', 'Googlebot/2.1', false),
        ('${uuid(4)}', '2026-11-28 10:00:00', '${humanUa}', false),
        ('${uuid(5)}', '2026-11-30 12:00:00', '${humanUa}', false),
        ('${uuid(6)}', '2026-11-20 08:00:00', '${humanUa}', false),
        ('${uuid(7)}', '2026-11-20 09:00:00', '${humanUa}', false),
        ('${uuid(8)}', '2026-11-28 11:00:00', '${humanUa}', false);

      INSERT INTO users (id, created_at, email, is_banned) VALUES
        ('${uuid(104)}', '2026-11-28 10:15:00', 'buyer@real.example', false),
        ('${uuid(106)}', '2026-11-20 08:05:00', 'sub-treat@real.example', false),
        ('${uuid(107)}', '2026-11-20 09:05:00', 'sub-ctrl@real.example', false),
        ('${uuid(108)}', '2026-11-28 12:00:00', 'wall-signup@real.example', false);

      INSERT INTO user_lead_links (user_id, lead_id, link_reason) VALUES
        ('${uuid(104)}', '${uuid(4)}', 'signup'),
        ('${uuid(106)}', '${uuid(6)}', 'login'),
        ('${uuid(107)}', '${uuid(7)}', 'login'),
        ('${uuid(108)}', '${uuid(8)}', 'signup');

      INSERT INTO growth_journeys (lead_id, user_id, first_chat_at, signed_up_at) VALUES
        ('${uuid(1)}', NULL, '2026-11-28 08:10:00', NULL),
        ('${uuid(2)}', NULL, '2026-11-29 08:20:00', NULL),
        ('${uuid(4)}', '${uuid(104)}', '2026-11-28 10:05:00', '2026-11-28 10:15:00'),
        ('${uuid(8)}', '${uuid(108)}', '2026-11-28 11:01:00', '2026-11-28 12:00:00');

      INSERT INTO credit_wallets (id, lead_id, user_id) VALUES
        ('${uuid(201)}', '${uuid(1)}', NULL),
        ('${uuid(208)}', '${uuid(8)}', NULL);

      INSERT INTO credit_transactions (wallet_id, type, amount, model_id, metadata, created_at) VALUES
        ('${uuid(201)}', '${CreditTransactionType.USAGE}', -1.5, 'glm-5.3-flash-uncensored',
          '{"actorLeadId":"${uuid(1)}"}'::jsonb, '2026-11-28 08:12:00'),
        ('${uuid(208)}', '${CreditTransactionType.USAGE}', -0.5, 'glm-5.3-flash-uncensored',
          '{"actorLeadId":"${uuid(8)}"}'::jsonb, '2026-11-28 11:30:00');

      INSERT INTO payment_transactions (id, user_id, status, amount, currency, mode, metadata, provider_session_id, updated_at) VALUES
        ('${uuid(401)}', '${uuid(104)}', '${PaymentStatus.SUCCEEDED}', 8, 'USD', '${CheckoutMode.SUBSCRIPTION}',
          '{"type":"subscription"}'::jsonb, 'pay_whop_live_1', '2026-11-28 11:00:00'),
        ('${uuid(406)}', '${uuid(106)}', '${PaymentStatus.SUCCEEDED}', 10, 'USD', '${CheckoutMode.PAYMENT}',
          '{"type":"credit_pack"}'::jsonb, 'pay_whop_pack_1', '2026-11-29 14:00:00'),
        ('${uuid(407)}', '${uuid(107)}', '${PaymentStatus.REFUNDED}', 5, 'USD', '${CheckoutMode.PAYMENT}',
          '{"type":"credit_pack"}'::jsonb, 'pay_whop_pack_2', '2026-11-29 15:00:00');

      INSERT INTO payment_refunds (id, transaction_id, amount, currency, status) VALUES
        ('${uuid(507)}', '${uuid(407)}', 5, 'USD', '${RefundStatus.SUCCEEDED}');

      INSERT INTO lead_engagements (id, lead_id, engagement_type, timestamp, metadata) VALUES
        -- Legacy exposure row without custom_event
        ('${uuid(301)}', '${uuid(1)}', '${EngagementTypes.LEAD_ATTRIBUTION}', '2026-11-28 08:05:00',
          '{"abTestVariant":"control","custom_experiment":"model-starter-v1","custom_model":"glm-5.3-flash-uncensored","custom_locale":"en-US"}'::jsonb),
        -- CTA click row
        ('${uuid(302)}', '${uuid(1)}', '${EngagementTypes.LEAD_ATTRIBUTION}', '2026-11-28 08:06:00',
          '{"abTestVariant":"control","custom_experiment":"model-starter-v1","custom_event":"cta_click","custom_slot":"hero","custom_model":"glm-5.3-flash-uncensored","custom_locale":"en-US"}'::jsonb),
        -- Treatment exposure + crossover exposure
        ('${uuid(303)}', '${uuid(2)}', '${EngagementTypes.LEAD_ATTRIBUTION}', '2026-11-29 08:05:00',
          '{"abTestVariant":"treatment","custom_experiment":"model-starter-v1","custom_event":"exposure","custom_model":"kimi-k3.1-pro-uncensored","custom_locale":"en-US"}'::jsonb),
        ('${uuid(304)}', '${uuid(2)}', '${EngagementTypes.LEAD_ATTRIBUTION}', '2026-11-29 09:00:00',
          '{"abTestVariant":"control","custom_experiment":"model-starter-v1","custom_event":"exposure","custom_model":"kimi-k3.1-pro-uncensored","custom_locale":"en-US"}'::jsonb),
        -- Bot exposure
        ('${uuid(305)}', '${uuid(3)}', '${EngagementTypes.LEAD_ATTRIBUTION}', '2026-11-28 09:05:00',
          '{"abTestVariant":"treatment","custom_experiment":"model-starter-v1","custom_event":"exposure","custom_model":"glm-5.3-flash-uncensored","custom_locale":"en-US"}'::jsonb),
        -- Pricing exposures + CTA click
        ('${uuid(306)}', '${uuid(4)}', '${EngagementTypes.LEAD_ATTRIBUTION}', '2026-11-28 10:02:00',
          '{"abTestVariant":"control","custom_experiment":"pricing-guest-signup-v1","custom_event":"exposure","custom_locale":"en-US"}'::jsonb),
        ('${uuid(307)}', '${uuid(4)}', '${EngagementTypes.LEAD_ATTRIBUTION}', '2026-11-28 10:03:00',
          '{"abTestVariant":"control","custom_experiment":"pricing-guest-signup-v1","custom_event":"cta_click","custom_slot":"guest_card","custom_locale":"en-US"}'::jsonb),
        ('${uuid(308)}', '${uuid(5)}', '${EngagementTypes.LEAD_ATTRIBUTION}', '2026-11-30 12:05:00',
          '{"abTestVariant":"treatment","custom_experiment":"pricing-guest-signup-v1","custom_event":"exposure","custom_locale":"de-DE"}'::jsonb),
        -- Server-side #9 low-credit pack nudge exposures
        ('${uuid(309)}', '${uuid(6)}', '${EngagementTypes.LEAD_ATTRIBUTION}', '2026-11-29 10:00:00',
          '{"abTestVariant":"treatment","custom_experiment":"${LOW_CREDIT_PACK_NUDGE_EXPERIMENT}","custom_event":"exposure","custom_assignment":"server_lead_hash","custom_surface":"billing_overview"}'::jsonb),
        ('${uuid(310)}', '${uuid(7)}', '${EngagementTypes.LEAD_ATTRIBUTION}', '2026-11-29 11:00:00',
          '{"abTestVariant":"control","custom_experiment":"${LOW_CREDIT_PACK_NUDGE_EXPERIMENT}","custom_event":"exposure","custom_assignment":"server_lead_hash","custom_surface":"billing_overview"}'::jsonb),
        -- Server-side #4 guest credit wall exposure
        ('${uuid(311)}', '${uuid(8)}', '${EngagementTypes.LEAD_ATTRIBUTION}', '2026-11-28 11:05:00',
          '{"abTestVariant":"treatment","custom_experiment":"${GUEST_CREDIT_WALL_EXPERIMENT}","custom_event":"exposure","custom_assignment":"server_lead_hash","custom_surface":"chat_wall"}'::jsonb);
    `);
  });

  afterAll(async () => {
    await pg.close();
  });

  it("aggregates exposures, CTA clicks, crossovers, pack net revenue/refunds, wall outcomes, and daily UTC rows", async () => {
    const { t } = scopedTranslation.scopedT(defaultLocale);
    const logger = createEndpointLogger(false, defaultLocale);
    const result = await ExperimentsReportRepository.getReport(
      {
        experiment: ExperimentFilter.ALL,
        startedAt: "2026-11-28T01:19:00Z",
      },
      t,
      logger,
      new Date("2026-12-08T15:00:00Z"),
    );

    expect(result.success).toBe(true);
    if (!result.success) {
      return;
    }

    const modelExp = result.data.experiments.find(
      (e) => e.experiment === "model-starter-v1",
    );
    expect(modelExp).toBeDefined();
    expect(modelExp?.control.rawExposed).toBe(1);
    expect(modelExp?.control.humanExposed).toBe(1);
    expect(modelExp?.control.clickedCta24h).toBe(1);
    expect(modelExp?.control.usedModel24h).toBe(1);
    expect(modelExp?.control.stampedChat24h).toBe(1);

    expect(modelExp?.treatment.rawExposed).toBe(2);
    expect(modelExp?.treatment.humanExposed).toBe(1);
    expect(modelExp?.treatment.humanCrossovers).toBe(1);
    expect(modelExp?.treatment.stampedChat24h).toBe(1);
    expect(modelExp?.comparison.crossoverAlert).toBe(true);
    expect(modelExp?.comparison.gateStatus).toBe(
      ExperimentGateStatus.INSTRUMENTATION_ALERT,
    );

    const pricingExp = result.data.experiments.find(
      (e) => e.experiment === "pricing-guest-signup-v1",
    );
    expect(pricingExp).toBeDefined();
    expect(pricingExp?.control.humanExposed).toBe(1);
    expect(pricingExp?.control.clickedCtaObs).toBe(1);
    expect(pricingExp?.control.signedUpObs).toBe(1);
    expect(pricingExp?.control.paidObs).toBe(1);
    expect(pricingExp?.control.humanMature7d).toBe(1);
    expect(pricingExp?.treatment.humanExposed).toBe(1);
    expect(pricingExp?.treatment.signedUpObs).toBe(0);
    expect(pricingExp?.comparison.gateStatus).toBe(
      ExperimentGateStatus.UNDERPOWERED,
    );

    // #9 low-credit-pack-nudge-v1: login-linked existing subscribers
    const packExp = result.data.experiments.find(
      (e) => e.experiment === LOW_CREDIT_PACK_NUDGE_EXPERIMENT,
    );
    expect(packExp).toBeDefined();
    expect(packExp?.treatment.humanExposed).toBe(1);
    expect(packExp?.treatment.preExistingAccounts).toBe(1);
    expect(packExp?.treatment.humanMature7d).toBe(1);
    expect(packExp?.treatment.packBuyers7d).toBe(1);
    expect(packExp?.treatment.packBuyersObs).toBe(1);
    expect(packExp?.treatment.packRefundedObs).toBe(0);
    expect(packExp?.treatment.packGrossRevenueUsd).toBe(10);
    expect(packExp?.treatment.packRefundedUsd).toBe(0);
    expect(packExp?.treatment.packNetRevenueUsd).toBe(10);
    expect(packExp?.treatment.packNetRevenue7dUsd).toBe(10);

    expect(packExp?.control.humanExposed).toBe(1);
    expect(packExp?.control.preExistingAccounts).toBe(1);
    expect(packExp?.control.packBuyers7d).toBe(1);
    expect(packExp?.control.packRefundedObs).toBe(1);
    expect(packExp?.control.packGrossRevenueUsd).toBe(5);
    expect(packExp?.control.packRefundedUsd).toBe(5);
    expect(packExp?.control.packNetRevenueUsd).toBe(0);
    expect(packExp?.control.packNetRevenue7dUsd).toBe(0);
    expect(packExp?.comparison.primaryMetric).toBe("netPackRevenue7dUsd");
    expect(packExp?.comparison.absoluteLift).toBeCloseTo(10, 5);
    expect(packExp?.comparison.gateStatus).toBe(
      ExperimentGateStatus.UNDERPOWERED,
    );

    // #4 guest-credit-wall-v1: resumed chat + 7d signup
    const wallExp = result.data.experiments.find(
      (e) => e.experiment === GUEST_CREDIT_WALL_EXPERIMENT,
    );
    expect(wallExp).toBeDefined();
    expect(wallExp?.treatment.humanExposed).toBe(1);
    expect(wallExp?.treatment.humanMature24h).toBe(1);
    expect(wallExp?.treatment.usedAnyModel24h).toBe(1);
    expect(wallExp?.treatment.humanMature7d).toBe(1);
    expect(wallExp?.treatment.signedUp7d).toBe(1);
    expect(wallExp?.comparison.primaryMetric).toBe("signedUp7d");

    // Verify filter works for single new experiment
    const filtered = await ExperimentsReportRepository.getReport(
      {
        experiment: ExperimentFilter.LOW_CREDIT_PACK_NUDGE_V1,
        startedAt: "2026-11-28T01:19:00Z",
      },
      t,
      logger,
      new Date("2026-12-08T15:00:00Z"),
    );
    expect(filtered.success).toBe(true);
    if (filtered.success) {
      expect(filtered.data.experiments).toHaveLength(1);
      expect(filtered.data.experiments[0]?.experiment).toBe(
        LOW_CREDIT_PACK_NUDGE_EXPERIMENT,
      );
      expect(filtered.data.daily).toEqual([
        {
          day: "2026-11-29",
          experiment: LOW_CREDIT_PACK_NUDGE_EXPERIMENT,
          variant: "control",
          rawExposed: 1,
          humanExposed: 1,
          ctaClicks: 0,
          usedModel24h: 0,
          stampedChat24h: 0,
          signedUp: 0,
          packBuyers: 1,
          packNetRevenueUsd: 0,
        },
        {
          day: "2026-11-29",
          experiment: LOW_CREDIT_PACK_NUDGE_EXPERIMENT,
          variant: "treatment",
          rawExposed: 1,
          humanExposed: 1,
          ctaClicks: 0,
          usedModel24h: 0,
          stampedChat24h: 0,
          signedUp: 0,
          packBuyers: 1,
          packNetRevenueUsd: 10,
        },
      ]);
    }
  });
});
