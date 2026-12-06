/**
 * Finance Repository
 * Server-only. Read-only ingest of real revenue (Stripe, Whop, NOWPayments) and
 * real upstream balances / spend (inference providers), daily margin rollup,
 * anomaly alerts (mail + error log, deduplicated), status and thresholds.
 *
 * All external access goes through FinanceDeps so tests mock it: nothing here
 * calls a live API unless the default deps are used.
 */

/* eslint-disable i18next/no-literal-string */

import "server-only";

import { createHash } from "node:crypto";

import {
  and,
  asc,
  desc,
  eq,
  gte,
  inArray,
  isNotNull,
  isNull,
  lt,
  lte,
  or,
  sql,
} from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import { GraphResolution } from "next-vibe/dataflow/enum";
import type { EndpointLogger } from "next-vibe/logger/types";

import { creditTransactions, creditWallets } from "@/credits/db";
import { CreditTransactionType } from "@/credits/enum";
import { notSignupCarryover } from "@/credits/usage-filter";
import { sendViaPlatformMailer } from "@/messenger/system-mailbox/platform-send";
import { paymentAccountingEnv } from "@/payment/accounting/env";
import { PaymentProvider } from "@/payment/enum";
import { paymentEnv } from "@/payment/env";
import { absorbedCostUsd } from "@/vibe/agent/ai-stream/provider-costs/absorbed";
import { agentEnv, resolveUncensoredAiApiKey } from "@/vibe/agent/env";
import { ApiProvider } from "@/vibe/agent/models/models";

import { FINANCE_CONFIG } from "./config";
import { ConsumptionRepository } from "./consumption-repository";
import {
  legacyModelIdsForProviders,
  listedCreditsToProviderCostUsd,
} from "./cost-providers";
import {
  financeAlerts,
  financeDailyRollups,
  financeOpenUncensoredBalanceSnapshots,
  type FinanceProviderSnapshotRow,
  financeProviderSnapshots,
  financeRevenueEvents,
  financeRevenueSnapshots,
  financeSourceStatus,
  financeThresholds,
} from "./db";
import {
  AlertSeverity,
  CostCoverage,
  type CostCoverageValue,
  FinanceAlertType,
  FinanceSource,
  type FinanceSourceValue,
  IngestScope,
  type IngestScopeValue,
  ProviderSources,
  RevenueEventKind,
  RevenueSources,
  SourceRunStatus,
  ThresholdKey,
} from "./enum";
import { financeEnv, isFinanceProductionInstance } from "./env";
import type { FinanceT } from "./i18n";
import type { FinanceIngestResponseOutput } from "./ingest/definition";
import {
  type AlertCandidate,
  AUTO_TOP_UP_THRESHOLDS,
  classifyCostCoverage,
  computeMargin,
  CREDIT_BALANCE_THRESHOLDS,
  dayKey,
  DEFAULT_THRESHOLDS,
  detectAutoTopUpLowBalance,
  detectCreditLowBalance,
  detectDayAnomalies,
  detectProviderAnomalies,
  detectStaleReading,
  formatProviderSpendAlert,
  isDuplicateAlert,
  type LedgerUsageBreakdown,
  resolveThresholds,
  round2,
  spendAfterPossibleTopUp,
  type SpendBasis,
  spendBetween,
  startOfUtcDay,
  startOfUtcHour,
  THRESHOLD_FIELD,
  type Thresholds,
  type TrailingRate,
  trailingSpendRate,
  USD_BALANCE_FLOOR_SOURCES,
} from "./logic";
import {
  openUncensoredBalanceWindow,
  parseOpenUncensoredFundingEvidence,
  reconcileOpenUncensoredSpend,
  sumOpenUncensoredAttempts,
} from "./openuncensored-reconciliation";
import {
  type DashboardCredentials,
  UNCENSORED_CREDIT_UNIT,
  UNCENSORED_CREDIT_USD,
} from "./sources/dashboard";
import { type FinanceHttp, type JsonValue, liveHttp } from "./sources/http";
import {
  fetchOpenUncensoredRemainingUsd,
  PROVIDER_ADAPTERS,
  type ProviderAdapter,
  providerLabel,
  type UsageLedgerPort,
} from "./sources/providers";
import {
  createNowPaymentsPort,
  createStripePort,
  loadLocalLedger,
  type NowPaymentsPort,
  pullLocalPaymentLedger,
  pullNowPayments,
  pullStripe,
  pullWhop,
  reconcileWithLocalSales,
  type RevenuePull,
  type StripeLedgerPort,
} from "./sources/revenue";
import type { RevenueEventInput } from "./sources/types";
import type { FinanceStatusResponseOutput } from "./status/definition";
import type {
  FinanceThresholdSetRequestOutput,
  FinanceThresholdSetResponseOutput,
} from "./thresholds/definition";

// ─── Deps (replaceable in tests) ─────────────────────────────────────────────

export interface MailOutcome {
  ok: boolean;
  detail: string;
}

export interface FinanceDeps {
  isProduction: boolean;
  http: FinanceHttp;
  now(): Date;
  apiKey(source: typeof FinanceSourceValue): string | undefined;
  dashboardCredentials(
    source: typeof FinanceSourceValue,
  ): DashboardCredentials | null;
  stripePort(): StripeLedgerPort | null;
  nowPaymentsPort(http: FinanceHttp): NowPaymentsPort | null;
  /** Our own usage log, for estimating and reconciling provider spend. */
  usageLedger: UsageLedgerPort;
  openUncensoredFundingEvidence?(): string | undefined;
  /** Standard finance-alert recipients on production. */
  recipients(): string[];
  lowBalanceExtraRecipients(): string[];
  sendMail(
    input: { to: string; subject: string; text: string },
    userId: string | undefined,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<MailOutcome>;
}

const nonEmpty = (value: string | undefined): string | undefined =>
  value && value.trim() !== "" ? value.trim() : undefined;

export const defaultFinanceDeps: FinanceDeps = {
  isProduction: isFinanceProductionInstance,
  http: liveHttp,
  now: () => new Date(),
  openUncensoredFundingEvidence: () =>
    financeEnv.OPENUNCENSORED_FUNDING_EVIDENCE,
  dashboardCredentials(source) {
    if (
      source !== FinanceSource.UNCENSORED_AI &&
      source !== FinanceSource.FREEDOM_GPT
    ) {
      return null;
    }
    const email =
      source === FinanceSource.UNCENSORED_AI
        ? financeEnv.UNCENSORED_AI_EMAIL
        : financeEnv.FREEDOMGPT_EMAIL;
    const password =
      source === FinanceSource.UNCENSORED_AI
        ? financeEnv.UNCENSORED_AI_PASSWORD
        : financeEnv.FREEDOMGPT_PASSWORD;
    return email && password ? { email, password } : null;
  },
  apiKey(source) {
    switch (source) {
      case FinanceSource.OPENROUTER:
        return nonEmpty(agentEnv.OPENROUTER_API_KEY);
      case FinanceSource.NANO_GPT:
        return nonEmpty(agentEnv.NANO_GPT_API_KEY);
      case FinanceSource.VENICE:
        return nonEmpty(agentEnv.VENICE_AI_API_KEY);
      case FinanceSource.UNCENSORED_AI:
        return nonEmpty(resolveUncensoredAiApiKey());
      case FinanceSource.GAB:
        return nonEmpty(agentEnv.GAB_AI_API_KEY);
      case FinanceSource.FREEDOM_GPT:
        return nonEmpty(agentEnv.FREEDOMGPT_API_KEY);
      case FinanceSource.STRIPE:
        return nonEmpty(paymentEnv.STRIPE_SECRET_KEY);
      case FinanceSource.NOWPAYMENTS:
        return nonEmpty(paymentEnv.NOWPAYMENTS_API_KEY);
      case FinanceSource.WHOP:
        return undefined;
      case FinanceSource.MODELSLAB:
        return nonEmpty(agentEnv.MODELSLAB_API_KEY);
      case FinanceSource.EDEN_AI:
        return nonEmpty(agentEnv.EDEN_AI_API_KEY);
      case FinanceSource.MOJEEK:
        return nonEmpty(agentEnv.MOJEEK_API_KEY);
      case FinanceSource.YEP:
        return nonEmpty(agentEnv.YEP_API_KEY);
      case FinanceSource.BRAVE:
        return nonEmpty(agentEnv.BRAVE_SEARCH_API_KEY);
      case FinanceSource.KAGI:
        return nonEmpty(agentEnv.KAGI_API_KEY);
      case FinanceSource.OPEN_UNCENSORED:
        return nonEmpty(agentEnv.OPENUNCENSORED_API_KEY);
      default:
        return undefined;
    }
  },
  stripePort: () => createStripePort(),
  nowPaymentsPort: (http) => createNowPaymentsPort(http),
  usageLedger: {
    async billedCalls(modelIds, dateRange) {
      if (modelIds.length === 0) {
        return 0;
      }
      // One assistant turn can be split over several usage rows (free + pack
      // credits) sharing a messageId: count the call once.
      const [row] = await db
        .select({
          calls: sql<number>`count(distinct coalesce(${creditTransactions.messageId}::text, ${creditTransactions.metadata}->>'messageId', ${creditTransactions.id}::text))`,
        })
        .from(creditTransactions)
        .where(
          and(
            eq(creditTransactions.type, CreditTransactionType.USAGE),
            inArray(creditTransactions.modelId, [...modelIds]),
            dateRange
              ? gte(creditTransactions.createdAt, dateRange.from)
              : undefined,
            dateRange
              ? lt(creditTransactions.createdAt, dateRange.to)
              : undefined,
          ),
        );
      return Number(row?.calls ?? 0);
    },
    async usageBreakdown(apiProviders, from, to) {
      const stampedProvider = sql<string>`nullif(${creditTransactions.metadata}->>'apiProvider', '')`;
      const legacyIds = legacyModelIdsForProviders(apiProviders);
      const upstream = sql`(${creditTransactions.metadata}->>'upstreamCostUsd')::numeric`;
      const fallback = sql`(${creditTransactions.metadata}->>'fallbackCostUsd')::numeric`;
      const fromBilledCredits = sql`-${creditTransactions.amount} * ${listedCreditsToProviderCostUsd(1)}::numeric`;
      const where = and(
        eq(creditTransactions.type, CreditTransactionType.USAGE),
        lt(creditTransactions.amount, 0),
        notSignupCarryover,
        or(
          inArray(stampedProvider, apiProviders),
          and(
            isNull(stampedProvider),
            inArray(sql<string>`${creditTransactions.modelId}`, legacyIds),
          ),
        ),
        gte(creditTransactions.createdAt, from),
        lt(creditTransactions.createdAt, to),
      );
      const [totals] = await db
        .select({
          calls: sql<number>`count(distinct coalesce(${creditTransactions.messageId}::text, ${creditTransactions.metadata}->>'messageId', ${creditTransactions.id}::text))`,
          upstreamCostUsd: sql<number>`coalesce(sum(case
            when ${upstream} is not null or ${fallback} is not null
              then coalesce(${upstream}, 0) + coalesce(${fallback}, 0)
            else ${fromBilledCredits}
          end), 0)`,
          estimatedUpstreamCostUsd: sql<number>`coalesce(sum(case
            when ${upstream} is not null or ${fallback} is not null
              then coalesce(${fallback}, 0)
            else ${fromBilledCredits}
          end), 0)`,
        })
        .from(creditTransactions)
        .where(where);
      // Free-allowance rows carry metadata.freeCreditsUsed > 0; everything else
      // was paid from a pack (packId is not reliable: it is nulled once a pack
      // is used up and deleted).
      const wallets = await db
        .select({
          walletId: creditTransactions.walletId,
          userId: creditWallets.userId,
          leadId: creditWallets.leadId,
          credits: sql<number>`coalesce(-sum(${creditTransactions.amount}), 0)`,
          freeCredits: sql<number>`coalesce(-sum(case when coalesce((${creditTransactions.metadata}->>'freeCreditsUsed')::numeric, 0) > 0 then ${creditTransactions.amount} else 0 end), 0)`,
        })
        .from(creditTransactions)
        .innerJoin(
          creditWallets,
          eq(creditWallets.id, creditTransactions.walletId),
        )
        .where(where)
        .groupBy(
          creditTransactions.walletId,
          creditWallets.userId,
          creditWallets.leadId,
        )
        .orderBy(desc(sql`coalesce(-sum(${creditTransactions.amount}), 0)`));
      const billedCredits = wallets.reduce((t, w) => t + Number(w.credits), 0);
      const freeCredits = wallets.reduce(
        (t, w) => t + Number(w.freeCredits),
        0,
      );
      // Billed by the provider, charged to no user: explains wallet vs ledger.
      const absorbedUsd = await absorbedCostUsd({ from, to, apiProviders });
      return {
        calls: Number(totals?.calls ?? 0),
        upstreamCostUsd: Number(totals?.upstreamCostUsd ?? 0),
        estimatedUpstreamCostUsd: Number(totals?.estimatedUpstreamCostUsd ?? 0),
        absorbedCostUsd: absorbedUsd,
        billedCredits: round2(billedCredits),
        packCredits: round2(billedCredits - freeCredits),
        freeCredits: round2(freeCredits),
        walletCount: wallets.length,
        topWallets: wallets
          .slice(0, FINANCE_CONFIG.ledgerTopWallets)
          .map((w) => ({
            wallet: w.userId
              ? `user ${w.userId}`
              : w.leadId
                ? `lead ${w.leadId}`
                : `wallet ${w.walletId}`,
            credits: round2(Number(w.credits)),
          })),
      };
    },
  },
  recipients() {
    // Off production (Atlas dev, Hermes) the data is Stripe test mode: never
    // mail it to the ops inboxes as if it were prod.
    if (!isFinanceProductionInstance) {
      return [];
    }
    return [...new Set(FINANCE_CONFIG.alertRecipients.map((v) => v.trim()))];
  },
  lowBalanceExtraRecipients() {
    return financeEnv.LOW_BALANCE_ALERT_EXTRA_TO.split(",").filter(Boolean);
  },
  async sendMail(input, userId, logger, locale) {
    // Platform SYSTEM mailer (hi@). Never the THEA_MAIL_* ops mailbox.
    logger.debug("[Finance] alert mail via platform mailer", {
      to: input.to,
      userId,
    });
    const result = await sendViaPlatformMailer(input, logger, locale);
    return { ok: result.ok, detail: result.detail };
  },
};

// ─── Internal shapes ─────────────────────────────────────────────────────────

type SourceReport = FinanceIngestResponseOutput["sources"][number];
type DayReport = FinanceIngestResponseOutput["days"][number];
type AlertReport = FinanceIngestResponseOutput["alerts"][number];

interface LowBalanceObservation {
  provider: typeof FinanceSourceValue;
  candidate: AlertCandidate | null;
  floorUsd?: number;
  autoTopUp?: { balanceUsd: number; floorUsd: number; graceHours: number };
}

/** One recomputed day plus the pieces anomaly detection and the report need. */
interface DayComputation {
  report: DayReport;
  revenue: DayRevenue;
  upstreamCostUsd: number | null;
  /** Usage-priced part of upstream cost (no flat plan fees): what per-use alerts judge. */
  variableCostUsd: number | null;
  variableSpendByProvider: Record<string, number>;
  internalBilledUsd: number;
  coverage: typeof CostCoverageValue;
}

interface DayRevenue {
  grossUsd: number;
  refundsUsd: number;
  disputesUsd: number;
  refundCount: number;
  disputeCount: number;
  paymentCount: number;
  cancellationCount: number;
  payoutsUsd: number;
  /** Per-charge processor fees + account-level fee rows */
  feesUsd: number;
}

const emptyDay = (): DayRevenue => ({
  grossUsd: 0,
  refundsUsd: 0,
  disputesUsd: 0,
  refundCount: 0,
  disputeCount: 0,
  paymentCount: 0,
  cancellationCount: 0,
  payoutsUsd: 0,
  feesUsd: 0,
});

/** Aggregate raw revenue rows into per source per UTC day totals. */
export function aggregateEvents(
  events: readonly RevenueEventInput[],
): Map<string, Map<string, DayRevenue>> {
  const bySource = new Map<string, Map<string, DayRevenue>>();
  for (const ev of events) {
    const days = bySource.get(ev.source) ?? new Map<string, DayRevenue>();
    bySource.set(ev.source, days);
    const key = dayKey(ev.occurredAt);
    const day = days.get(key) ?? emptyDay();
    days.set(key, day);
    // Fees ride on any row (charge fee, dispute fee); a FEE row is all fee.
    day.feesUsd += ev.feeUsd;
    switch (ev.kind) {
      case RevenueEventKind.CHARGE:
        day.grossUsd += ev.amountUsd;
        day.paymentCount += 1;
        break;
      case RevenueEventKind.REFUND:
        day.refundsUsd += ev.amountUsd;
        day.refundCount += 1;
        break;
      case RevenueEventKind.DISPUTE:
        day.disputesUsd += ev.amountUsd;
        day.disputeCount += 1;
        break;
      case RevenueEventKind.CANCELLATION:
        day.cancellationCount += 1;
        break;
      case RevenueEventKind.PAYOUT:
        day.payoutsUsd += ev.amountUsd;
        break;
      case RevenueEventKind.FEE:
        day.feesUsd += ev.amountUsd;
        break;
      default:
        break;
    }
  }
  return bySource;
}

const DAY_MS = FINANCE_CONFIG.dayMs;

export class FinanceRepository {
  /** Replaceable in tests. */
  static deps: FinanceDeps = defaultFinanceDeps;

  // ─── Thresholds ────────────────────────────────────────────────────────────

  static async loadThresholds(): Promise<Thresholds> {
    const rows = await db.select().from(financeThresholds);
    return resolveThresholds(rows);
  }

  static async setThreshold(
    data: FinanceThresholdSetRequestOutput,
    t: FinanceT,
    logger: EndpointLogger,
  ): Promise<ResponseType<FinanceThresholdSetResponseOutput>> {
    try {
      if (!Number.isFinite(data.value) || data.value < 0) {
        return fail({
          message: t("errors.invalidThreshold"),
          errorType: ErrorResponseTypes.VALIDATION_ERROR,
        });
      }
      const note = data.note?.trim() ? data.note.trim() : null;
      await db
        .insert(financeThresholds)
        .values({
          key: data.key,
          value: data.value,
          enabled: data.enabled,
          note,
        })
        .onConflictDoUpdate({
          target: financeThresholds.key,
          set: {
            value: data.value,
            enabled: data.enabled,
            note,
            updatedAt: new Date(),
          },
        });
      return success({ savedKey: data.key });
    } catch (error) {
      logger.error("[Finance] Threshold save failed", parseError(error));
      return fail({
        message: t("errors.server.description"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  // ─── Ingest ────────────────────────────────────────────────────────────────

  static async ingest(
    data: {
      scope: typeof IngestScopeValue;
      dryRun: boolean;
      windowDays?: number;
      backfillFrom?: string;
      backfillTo?: string;
    },
    userId: string | undefined,
    logger: EndpointLogger,
    t: FinanceT,
    locale: CountryLanguage,
  ): Promise<ResponseType<FinanceIngestResponseOutput>> {
    const deps = FinanceRepository.deps;
    try {
      const now = deps.now();

      // Backfill mode: recompute the daily rollups over a historical range from
      // the complete source ledgers (payments + credits + whatever cost
      // snapshots exist). Reuses the same rollup logic as the live path; raises
      // no alerts (historical). Dry runs preview the reconstructed figures.
      if (data.backfillFrom !== undefined && data.backfillFrom.trim() !== "") {
        return FinanceRepository.runBackfill(data, now, t, logger);
      }

      const thresholds = await FinanceRepository.loadThresholds();
      const candidates: AlertCandidate[] = [];
      const balances: LowBalanceObservation[] = [];
      const sources: SourceReport[] = [];
      /** USD spend measured by THIS run, keyed by provider (dry runs persist nothing). */
      const runSpend = new Map<string, number>();
      /** Revenue pulled by THIS run (used for dry-run rollups). */
      const pulled: RevenueEventInput[] = [];

      if (data.scope !== IngestScope.REVENUE) {
        if (!data.dryRun && startOfUtcHour(now).getUTCHours() === 0) {
          const apiKey = deps.apiKey(FinanceSource.OPEN_UNCENSORED);
          if (apiKey) {
            await FinanceRepository.captureOpenUncensoredBalance(
              now,
              apiKey,
              logger,
            );
          }
        }
        for (const provider of ProviderSources) {
          const report = await FinanceRepository.ingestProvider(
            provider,
            now,
            data.dryRun,
            thresholds,
            candidates,
            balances,
            runSpend,
            logger,
            t,
          );
          sources.push(report);
        }
      }

      // The daily finance cron uses ALL. Hourly ingestion supplies the
      // balance observations and keeps its existing usage and balance alerts.
      // Wait for the 06:00 UTC run so late usage debits can enter the ledger.
      if (
        data.scope === IngestScope.ALL &&
        now.getUTCHours() >= 6 &&
        deps.apiKey(FinanceSource.OPEN_UNCENSORED)
      ) {
        const openUncensoredSource = sources.find(
          ({ source }) => source === FinanceSource.OPEN_UNCENSORED,
        );
        const reason =
          await FinanceRepository.dailyOpenUncensoredReconciliation(
            now,
            data.dryRun,
            candidates,
            logger,
            t,
          );
        if (openUncensoredSource) {
          openUncensoredSource.reason = [openUncensoredSource.reason, reason]
            .filter(Boolean)
            .join(". ");
        }
      }

      if (data.scope !== IngestScope.BALANCES) {
        const windowDays = data.windowDays ?? FINANCE_CONFIG.revenueWindowDays;
        const since = new Date(
          startOfUtcDay(now).getTime() - windowDays * DAY_MS,
        );
        for (const source of RevenueSources) {
          const report = await FinanceRepository.ingestRevenue(
            source,
            since,
            data.dryRun,
            pulled,
            logger,
          );
          sources.push(report);
        }
        if (
          !data.dryRun &&
          paymentAccountingEnv.PAYMENT_ACCOUNTING_WEBHOOK_CAPTURE === "true"
        ) {
          try {
            const { sweepConfiguredRecognition } =
              await import("@/payment/accounting/recognition/sweep");
            await sweepConfiguredRecognition(now, logger, locale);
          } catch {
            logger.error(
              "Configured payment revenue recognition could not finish",
            );
          }
        }
      }

      const days = await FinanceRepository.rollup(
        now,
        data,
        pulled,
        sources,
        runSpend,
        thresholds,
        candidates,
        logger,
      );

      if (!data.dryRun) {
        for (const report of sources) {
          await FinanceRepository.recordSourceStatus(report, now);
        }
      }

      if (data.scope !== IngestScope.REVENUE) {
        candidates.push(
          ...(await FinanceRepository.staleReadingCandidates(sources, now)),
        );
      }

      const raised = await FinanceRepository.raiseAlerts(
        candidates,
        thresholds,
        data.dryRun,
        now,
        userId,
        logger,
        locale,
      );
      for (const observation of balances) {
        const alert = await FinanceRepository.raiseLowBalanceAlert(
          observation,
          data.dryRun,
          now,
          userId,
          logger,
          locale,
        );
        if (alert) {
          raised.push(alert);
        }
      }

      return success({
        ranAt: now.toISOString(),
        dryRunResult: data.dryRun,
        sources,
        days,
        alertsRaised: raised.filter((a) => a.delivery !== "suppressed").length,
        alertsSuppressed: raised.filter((a) => a.delivery === "suppressed")
          .length,
        alerts: raised,
      });
    } catch (error) {
      logger.error("[Finance] Ingest failed", parseError(error));
      return fail({
        message: t("errors.ingestFailed", { error: parseError(error).message }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  // ─── Provider balances ─────────────────────────────────────────────────────

  private static async ingestProvider(
    provider: (typeof ProviderSources)[number],
    now: Date,
    dryRun: boolean,
    thresholds: Thresholds,
    candidates: AlertCandidate[],
    balances: LowBalanceObservation[],
    runSpend: Map<string, number>,
    logger: EndpointLogger,
    t: FinanceT,
  ): Promise<SourceReport> {
    const deps = FinanceRepository.deps;
    const base: SourceReport = {
      source: provider,
      kind: "provider",
      status: SourceRunStatus.SKIPPED,
      reason: null,
      fallback: false,
      balanceUsd: null,
      spendUsd: null,
      events: 0,
    };
    const adapter = PROVIDER_ADAPTERS.find((a) => a.source === provider);
    if (!adapter || adapter.endpoint === null) {
      return {
        ...base,
        reason: adapter?.noEndpointReason ?? "no adapter for this provider",
      };
    }
    const apiKey = deps.apiKey(provider);
    const credentials = adapter.dashboard
      ? deps.dashboardCredentials(provider)
      : null;
    if (!apiKey && !credentials) {
      return { ...base, reason: "no API key configured" };
    }
    try {
      const dashboard =
        adapter.dashboard && credentials
          ? await adapter.dashboard.fetchBalance(deps.http, credentials, now)
          : null;
      const account = dashboard?.status === "ok" ? dashboard : null;
      const measuredUsd =
        account !== null && account.cumulativeUsageUsd !== null;
      const result = measuredUsd
        ? account
        : await adapter.fetchBalance(deps.http, apiKey ?? "", deps.usageLedger);
      if (result.status !== "ok") {
        return {
          ...base,
          status:
            result.status === "failed"
              ? SourceRunStatus.FAILED
              : SourceRunStatus.SKIPPED,
          reason: result.reason,
        };
      }

      const bucketAt = startOfUtcHour(now);
      const [previous] = await db
        .select()
        .from(financeProviderSnapshots)
        .where(
          and(
            eq(financeProviderSnapshots.provider, provider),
            lt(financeProviderSnapshots.bucketAt, bucketAt),
          ),
        )
        .orderBy(desc(financeProviderSnapshots.bucketAt))
        .limit(1);

      const balanceUsd = account?.balanceUsd ?? result.balanceUsd;
      const balanceNative = account?.balanceNative ?? result.balanceNative;
      const unit = account?.unit ?? result.unit;
      const cumulativeUsageUsd = result.cumulativeUsageUsd;
      let spendBasis: SpendBasis = measuredUsd
        ? "provider-api"
        : adapter.spendBasis;
      let note =
        [
          account?.note,
          dashboard && dashboard.status !== "ok" ? dashboard.reason : null,
          adapter.dashboard && !credentials
            ? "dashboard login is missing"
            : null,
          result === account ? null : result.note,
        ]
          .filter(Boolean)
          .join(". ") || null;
      const previousMeasuredUsd = previous?.unit === UNCENSORED_CREDIT_UNIT;
      const counterReset =
        measuredUsd &&
        previous &&
        previousMeasuredUsd &&
        previous.cumulativeUsageUsd !== null &&
        cumulativeUsageUsd !== null &&
        cumulativeUsageUsd < previous.cumulativeUsageUsd;
      const changedBasis =
        adapter.dashboard && previousMeasuredUsd !== measuredUsd;
      let delta =
        previous && !changedBasis && !counterReset
          ? spendBetween(
              {
                balanceUsd: previous.balanceUsd,
                cumulativeUsageUsd: previous.cumulativeUsageUsd,
                at: previous.capturedAt,
              },
              {
                balanceUsd,
                cumulativeUsageUsd,
                at: now,
              },
            )
          : null;
      if (previous && adapter.estimateSpend && (changedBasis || counterReset)) {
        const elapsedHours =
          (now.getTime() - previous.capturedAt.getTime()) /
          FINANCE_CONFIG.hourMs;
        if (elapsedHours > 0) {
          const spendUsd = await adapter.estimateSpend(
            deps.usageLedger,
            previous.capturedAt,
            now,
          );
          if (spendUsd !== null) {
            delta = { spendUsd, elapsedHours };
            spendBasis = "usage-ledger";
            const reason = counterReset
              ? "dashboard usage counter decreased"
              : "spend source changed";
            note = [
              note,
              `${reason}. USD spend for this interval is ${FINANCE_CONFIG.usageLedgerNote}`,
            ]
              .filter(Boolean)
              .join(". ");
          }
        }
      }

      let ledgerUsage: LedgerUsageBreakdown | null = null;
      const previousBalanceUsd = previous?.balanceUsd ?? null;
      const reconcileWallet =
        adapter.reconcileWalletTopUps === true &&
        previous !== undefined &&
        previousBalanceUsd !== null &&
        balanceUsd !== null &&
        (previous.cumulativeUsageUsd === null || cumulativeUsageUsd === null);
      if (
        !adapter.dailyWalletDebits &&
        previous &&
        delta &&
        (reconcileWallet || delta.spendUsd >= thresholds.minSpikeUsd)
      ) {
        try {
          ledgerUsage = await deps.usageLedger.usageBreakdown(
            adapter.apiProviders,
            previous.capturedAt,
            now,
          );
        } catch (error) {
          logger.warn("[Finance] Provider ledger reconciliation failed", {
            provider,
            error: parseError(error).message,
          });
        }
        if (reconcileWallet && ledgerUsage) {
          const estimate = spendAfterPossibleTopUp(
            previousBalanceUsd,
            balanceUsd,
            ledgerUsage.upstreamCostUsd,
          );
          if (estimate !== null) {
            delta = { ...delta, spendUsd: estimate };
            spendBasis = "usage-ledger";
            const fundingNote =
              "Wallet funding may have offset usage. USD spend for this interval is estimated from the credit ledger";
            note = note ? `${note}. ${fundingNote}` : fundingNote;
          }
        }
      }

      let spendNative = account?.previousDaySpendNative ?? null;
      if (adapter.fetchSpendNative && apiKey) {
        // Anchor the window to closed UTC hours so a retry recomputes it.
        const [lastUsage] = await db
          .select({ bucketAt: financeProviderSnapshots.bucketAt })
          .from(financeProviderSnapshots)
          .where(
            and(
              eq(financeProviderSnapshots.provider, provider),
              lt(financeProviderSnapshots.bucketAt, bucketAt),
              isNotNull(financeProviderSnapshots.spendNative),
            ),
          )
          .orderBy(desc(financeProviderSnapshots.bucketAt))
          .limit(1);
        const from =
          lastUsage?.bucketAt ??
          previous?.bucketAt ??
          new Date(bucketAt.getTime() - FINANCE_CONFIG.hourMs);
        const usage = await adapter.fetchSpendNative(
          deps.http,
          apiKey,
          from,
          bucketAt,
        );
        spendNative = usage.spend;
        const usageNote =
          usage.spend === null
            ? usage.reason
            : `${usage.spend} Gab credits charged by the API since ${from.toISOString()}`;
        note = note ? `${note}; ${usageNote}` : usageNote;
      }

      const autoTopUp = AUTO_TOP_UP_THRESHOLDS[provider];

      if (delta) {
        runSpend.set(provider, delta.spendUsd);
        if (adapter.dailyWalletDebits) {
          const daily = await FinanceRepository.dailyWalletAnomalies(
            adapter,
            now,
            balanceUsd,
            thresholds,
            logger,
            t,
          );
          candidates.push(...daily);
        } else {
          candidates.push(
            ...detectProviderAnomalies({
              provider,
              providerLabel: providerLabel(provider),
              spendUsd: delta.spendUsd,
              elapsedHours: delta.elapsedHours,
              trailing: await FinanceRepository.trailingProviderSpend(
                provider,
                bucketAt,
              ),
              balanceUsd,
              thresholds,
              spendBasis,
              ledgerUsage,
              t,
            }),
          );
        }
      }

      if (!dryRun) {
        const spendEvidence: FinanceProviderSnapshotRow["spendEvidence"] =
          !delta
            ? null
            : spendBasis === "usage-ledger"
              ? "usage-estimate"
              : previous &&
                  previous.cumulativeUsageUsd !== null &&
                  cumulativeUsageUsd !== null &&
                  cumulativeUsageUsd >= previous.cumulativeUsageUsd
                ? "counter"
                : "balance-delta";
        const values = {
          provider,
          bucketAt,
          capturedAt: now,
          balanceUsd,
          balanceNative,
          unit,
          cumulativeUsageUsd,
          spendUsd: delta?.spendUsd ?? null,
          spendEvidence,
          spendNative,
          elapsedHours: delta?.elapsedHours ?? null,
        };
        await db
          .insert(financeProviderSnapshots)
          .values(values)
          .onConflictDoUpdate({
            target: [
              financeProviderSnapshots.provider,
              financeProviderSnapshots.bucketAt,
            ],
            set: {
              ...values,
              spendNative: sql`case when excluded.unit = ${financeProviderSnapshots.unit}
                then coalesce(excluded.spend_native, ${financeProviderSnapshots.spendNative})
                else excluded.spend_native end`,
            },
          });
      }

      if (autoTopUp && balanceUsd !== null && Number.isFinite(balanceUsd)) {
        balances.push({
          provider,
          candidate: null,
          autoTopUp: {
            balanceUsd,
            floorUsd: thresholds[autoTopUp.floorUsd],
            graceHours: thresholds[autoTopUp.graceHours],
          },
        });
      } else if (provider === FinanceSource.UNCENSORED_AI) {
        const activeKeyCredits = account?.spendableNative;
        if (activeKeyCredits !== undefined) {
          const floorUsd = thresholds.uncensoredAiLowBalanceUsd;
          balances.push({
            provider,
            floorUsd,
            candidate: detectCreditLowBalance({
              provider,
              providerLabel: adapter.label,
              balance: activeKeyCredits * UNCENSORED_CREDIT_USD,
              warningFloor: floorUsd,
              unit: "usd",
              activeKeyCredits,
              criticalFraction:
                FINANCE_CONFIG.uncensoredAiLowBalanceCriticalFraction,
            }),
          });
        }
      } else {
        const creditFloor = CREDIT_BALANCE_THRESHOLDS[provider];
        const judgedNative = account?.spendableNative ?? balanceNative;
        if (creditFloor && judgedNative !== null) {
          balances.push({
            provider,
            candidate: detectCreditLowBalance({
              provider,
              providerLabel: adapter.label,
              balance: judgedNative,
              warningFloor: thresholds[creditFloor],
              unit: USD_BALANCE_FLOOR_SOURCES.has(provider) ? "usd" : "credits",
            }),
          });
        }
      }

      return {
        ...base,
        status: SourceRunStatus.OK,
        reason: note,
        fallback: spendBasis === "usage-ledger",
        balanceUsd,
        spendUsd: delta?.spendUsd ?? null,
      };
    } catch (error) {
      logger.warn("[Finance] Provider balance failed", {
        provider,
        error: parseError(error).message,
      });
      return {
        ...base,
        status: SourceRunStatus.FAILED,
        reason: parseError(error).message,
      };
    }
  }

  /**
   * True dollars-per-hour over the trailing baseline, excluding the current
   * bucket and gap-robust. Total cost over the window (gap cost included) is
   * divided by the hours we actually have gap-free coverage for - never by
   * wall-clock hours that count every un-snapshotted hour as $0. A reading whose
   * interval is longer than the gap tolerance is a gap: its cost still counts,
   * its uncertain hours do not. trailingSpendRate turns too-little coverage into
   * an insufficient-data (null) rate rather than a falsely-tiny baseline.
   */
  private static async trailingProviderSpend(
    provider: (typeof ProviderSources)[number],
    bucketAt: Date,
  ): Promise<TrailingRate> {
    const from = new Date(
      bucketAt.getTime() - FINANCE_CONFIG.baselineDays * DAY_MS,
    );
    const gapCutHours = 1 + FINANCE_CONFIG.costGapToleranceHours;
    const [row] = await db
      .select({
        spend: sql<number>`coalesce(sum(${financeProviderSnapshots.spendUsd}), 0)`,
        coveredHours: sql<number>`coalesce(sum(case when ${financeProviderSnapshots.elapsedHours} <= ${gapCutHours} then ${financeProviderSnapshots.elapsedHours} else 0 end), 0)`,
      })
      .from(financeProviderSnapshots)
      .where(
        and(
          eq(financeProviderSnapshots.provider, provider),
          gte(financeProviderSnapshots.bucketAt, from),
          lt(financeProviderSnapshots.bucketAt, bucketAt),
        ),
      );
    return trailingSpendRate({
      windowSpendUsd: Number(row?.spend ?? 0),
      coveredHours: Number(row?.coveredHours ?? 0),
    });
  }

  /** Compare closed UTC days of posted wallet debits with the same ledger day. */
  private static async dailyWalletAnomalies(
    adapter: ProviderAdapter,
    now: Date,
    balanceUsd: number | null,
    thresholds: Thresholds,
    logger: EndpointLogger,
    t: FinanceT,
  ): Promise<AlertCandidate[]> {
    const today = startOfUtcDay(now);
    const yesterday = new Date(today.getTime() - DAY_MS);
    const baselineStart =
      yesterday.getTime() - FINANCE_CONFIG.baselineDays * DAY_MS;
    const maxGapMs =
      (1 + FINANCE_CONFIG.costGapToleranceHours) * FINANCE_CONFIG.hourMs;
    const hoursPerDay = DAY_MS / FINANCE_CONFIG.hourMs;
    const rows = await db
      .select({
        bucketAt: financeProviderSnapshots.bucketAt,
        balanceUsd: financeProviderSnapshots.balanceUsd,
      })
      .from(financeProviderSnapshots)
      .where(
        and(
          eq(financeProviderSnapshots.provider, adapter.source),
          gte(
            financeProviderSnapshots.bucketAt,
            new Date(baselineStart - maxGapMs),
          ),
          lt(financeProviderSnapshots.bucketAt, today),
          isNotNull(financeProviderSnapshots.balanceUsd),
        ),
      )
      .orderBy(asc(financeProviderSnapshots.bucketAt));
    const days = new Map<number, { spendUsd: number; intervals: number }>();
    let previous: (typeof rows)[number] | undefined;
    for (const row of rows) {
      const prior = previous;
      previous = row;
      const day = startOfUtcDay(row.bucketAt).getTime();
      if (
        day < baselineStart ||
        !prior ||
        prior.balanceUsd === null ||
        row.balanceUsd === null ||
        row.bucketAt.getTime() - prior.bucketAt.getTime() > maxGapMs
      ) {
        continue;
      }
      const total = days.get(day) ?? { spendUsd: 0, intervals: 0 };
      // Reconstruct wallet debits from balances. Historical hourly ledger
      // estimates can count usage once before its batch and again when it posts.
      total.spendUsd += Math.max(prior.balanceUsd - row.balanceUsd, 0);
      total.intervals += 1;
      days.set(day, total);
    }

    const completeDays = [...days].filter(
      ([, day]) =>
        day.intervals >= hoursPerDay - FINANCE_CONFIG.costGapToleranceHours,
    );
    const closedDay = completeDays.find(
      ([day]) => day === yesterday.getTime(),
    )?.[1];
    if (!closedDay || closedDay.spendUsd < thresholds.minSpikeUsd) {
      return [];
    }
    const baseline = completeDays.filter(([day]) => day < yesterday.getTime());
    const ledgerUsage = await FinanceRepository.deps.usageLedger
      .usageBreakdown(adapter.apiProviders, yesterday, today)
      .catch((error: Error) => {
        logger.warn("[Finance] Provider ledger reconciliation failed", {
          provider: adapter.source,
          error: parseError(error).message,
        });
        return null;
      });
    return detectProviderAnomalies({
      provider: adapter.source,
      providerLabel: adapter.label,
      spendDay: dayKey(yesterday),
      spendUsd: closedDay.spendUsd,
      elapsedHours: hoursPerDay,
      trailing: trailingSpendRate({
        windowSpendUsd: baseline.reduce(
          (sum, [, day]) => sum + day.spendUsd,
          0,
        ),
        coveredHours: baseline.length * hoursPerDay,
      }),
      balanceUsd,
      thresholds,
      spendBasis: "provider-api",
      ledgerUsage,
      t,
    });
  }

  private static async captureOpenUncensoredBalance(
    now: Date,
    apiKey: string,
    logger: EndpointLogger,
  ): Promise<void> {
    const deps = FinanceRepository.deps;
    const day = startOfUtcDay(now);
    const snapshots = financeOpenUncensoredBalanceSnapshots;
    const credentialFingerprint = createHash("sha256")
      .update(apiKey)
      .digest("hex");
    try {
      const [existing] = await db
        .select({ day: snapshots.day })
        .from(snapshots)
        .where(and(eq(snapshots.day, day), isNotNull(snapshots.remainingUsd)));
      if (existing) {
        return;
      }
      const result = await fetchOpenUncensoredRemainingUsd(deps.http, apiKey);
      const capturedAt = deps.now();
      if (startOfUtcHour(capturedAt).getTime() !== day.getTime()) {
        logger.warn(
          "[Finance] OpenUncensored /v1/credits missed the midnight bucket",
          {
            day: dayKey(day),
          },
        );
        return;
      }
      if (result.status === "failed") {
        logger.warn("[Finance] OpenUncensored /v1/credits reading failed", {
          day: dayKey(day),
          reason: result.reason,
        });
      }
      const values = {
        day,
        capturedAt,
        credentialFingerprint,
        remainingUsd: result.status === "ok" ? result.remainingUsd : null,
      };
      await db
        .insert(snapshots)
        .values(values)
        .onConflictDoUpdate({
          target: snapshots.day,
          set: values,
          setWhere: isNull(snapshots.remainingUsd),
        });
    } catch (error) {
      logger.warn("[Finance] OpenUncensored /v1/credits capture failed", {
        day: dayKey(day),
        error: parseError(error).message,
      });
    }
  }

  private static async dailyOpenUncensoredReconciliation(
    now: Date,
    dryRun: boolean,
    candidates: AlertCandidate[],
    logger: EndpointLogger,
    t: FinanceT,
  ): Promise<string> {
    const provider = FinanceSource.OPEN_UNCENSORED;
    const today = startOfUtcDay(now);
    const yesterday = new Date(today.getTime() - DAY_MS);
    const day = dayKey(yesterday);
    const logMessage = dryRun
      ? "[Finance] OpenUncensored daily reconciliation (dry run)"
      : "[Finance] OpenUncensored daily reconciliation";
    const describe = (outcome: string): string =>
      t("openUncensoredReconciliation.window", { day, outcome });
    try {
      const snapshots = financeOpenUncensoredBalanceSnapshots;
      const samples = await db
        .select()
        .from(snapshots)
        .where(inArray(snapshots.day, [yesterday, today]))
        .orderBy(asc(snapshots.day));
      const balanceWindow = openUncensoredBalanceWindow(samples, yesterday);
      if (balanceWindow.status !== "ready") {
        logger.info(logMessage, {
          dryRun,
          spendDay: day,
          status: balanceWindow.status,
        });
        return describe(
          t(`openUncensoredReconciliation.${balanceWindow.status}`),
        );
      }

      const fundingInput =
        FinanceRepository.deps.openUncensoredFundingEvidence?.();
      const funding = parseOpenUncensoredFundingEvidence(fundingInput);
      const rows = await db
        .select({
          createdAt: creditTransactions.createdAt,
          receipts: sql<JsonValue>`${creditTransactions.metadata}->'providerRequests'`,
        })
        .from(creditTransactions)
        .where(
          and(
            eq(creditTransactions.type, CreditTransactionType.USAGE),
            notSignupCarryover,
            sql`${creditTransactions.metadata}->>'apiProvider' = ${ApiProvider.OPENUNCENSORED}`,
            gte(creditTransactions.createdAt, balanceWindow.from),
            lte(creditTransactions.createdAt, now),
          ),
        );
      // Capture late wallet writes up through the daily ingest. The attempt's
      // provider completion time, not the debit timestamp, selects the window.
      const ledger = sumOpenUncensoredAttempts(
        rows,
        balanceWindow.from,
        balanceWindow.to,
      );
      const result = reconcileOpenUncensoredSpend(
        balanceWindow,
        ledger,
        funding,
      );
      const observed = {
        dryRun,
        spendDay: day,
        from: balanceWindow.from.toISOString(),
        to: balanceWindow.to.toISOString(),
        openingRemainingUsd: balanceWindow.openingUsd,
        closingRemainingUsd: balanceWindow.closingUsd,
        estimateUsd: ledger.estimateUsd,
        tariffUsd: ledger.tariffUsd,
        reportedUsd: ledger.reportedUsd,
        attemptCount: ledger.attempts,
      };
      if (result.status === "fundingUnresolved") {
        logger.info(logMessage, {
          ...observed,
          status: result.status,
          fundingEvidenceReason:
            result.reason === "missingOrInvalid"
              ? fundingInput?.trim()
                ? "invalid"
                : "absent"
              : result.reason,
          missingAttemptEvidence:
            ledger.missingEvidence || ledger.attempts === 0,
        });
        return describe(t(`openUncensoredReconciliation.${result.status}`));
      }
      const actual = `$${result.actualUsd.toFixed(4)}`;
      if (result.status === "missingAttempts") {
        logger.info(logMessage, {
          ...observed,
          status: result.status,
          missingAttemptEvidence: true,
          actualUsd: result.actualUsd,
          netFundingUsd: result.fundingUsd,
          recordedAttemptUsd: result.recordedUsd,
          recordedDriftPercent: result.recordedDriftPercent,
        });
        return describe(
          result.recordedUsd !== null && result.recordedDriftPercent !== null
            ? t("openUncensoredReconciliation.partialComparison", {
                actual,
                recorded: `$${result.recordedUsd.toFixed(4)}`,
                drift: `${result.recordedDriftPercent.toFixed(2)}%`,
              })
            : t("openUncensoredReconciliation.missingAttempts"),
        );
      }
      const recorded = `$${result.ledgerUsd.toFixed(4)}`;
      const message = describe(
        result.driftPercent === null
          ? t("openUncensoredReconciliation.zeroSpend", { recorded })
          : t(`openUncensoredReconciliation.${result.status}`, {
              actual,
              recorded,
              drift: `${result.driftPercent.toFixed(2)}%`,
            }),
      );
      const metadata = {
        ...observed,
        actualUsd: result.actualUsd,
        netFundingUsd: result.fundingUsd,
        attemptUsd: result.ledgerUsd,
        driftPercent: result.driftPercent,
      };
      if (result.status === "drift") {
        candidates.push({
          type: FinanceAlertType.BILLING_GAP,
          severity: AlertSeverity.WARNING,
          subject: provider,
          dedupKey: `${FinanceAlertType.BILLING_GAP}:${provider}:${day}`,
          message,
          metadata,
        });
      }
      logger.info(logMessage, { ...metadata, status: result.status });
      return message;
    } catch (error) {
      logger.warn(logMessage, {
        dryRun,
        day,
        status: "readFailed",
        error: parseError(error).message,
      });
      return describe(t("openUncensoredReconciliation.readFailed"));
    }
  }

  // ─── Revenue ───────────────────────────────────────────────────────────────

  /**
   * One processor's revenue since `since`, from its API when configured, else
   * (flagged as FALLBACK) from our own payment records. Shared by the live
   * ingest and the backfill so both read the same source of truth: our
   * payment_transactions lack fees and pre-2026-11 renewals, so the API wins.
   */
  private static async pullSource(
    source: (typeof RevenueSources)[number],
    since: Date,
  ): Promise<RevenuePull> {
    const deps = FinanceRepository.deps;
    if (source === FinanceSource.STRIPE) {
      const port = deps.stripePort();
      // Count real sales even when the Stripe API is missing or its account
      // diverges from our records, so revenue is never silently $0.
      return port
        ? reconcileWithLocalSales(
            await pullStripe(port, since),
            PaymentProvider.STRIPE,
            FinanceSource.STRIPE,
            since,
          )
        : pullLocalPaymentLedger(
            PaymentProvider.STRIPE,
            FinanceSource.STRIPE,
            since,
          );
    }
    if (source === FinanceSource.WHOP) {
      return pullWhop(since);
    }
    const port = deps.nowPaymentsPort(deps.http);
    if (!port) {
      return pullNowPayments(
        await loadLocalLedger(since, "NOWPAYMENTS_API_KEY not set"),
      );
    }
    try {
      return pullNowPayments(await port.load(since));
    } catch {
      // The local IPN ledger remains usable if the optional provider API fails.
      return pullNowPayments(
        await loadLocalLedger(since, "NOWPayments API request failed"),
      );
    }
  }

  private static async ingestRevenue(
    source: (typeof RevenueSources)[number],
    since: Date,
    dryRun: boolean,
    pulled: RevenueEventInput[],
    logger: EndpointLogger,
    until?: Date,
  ): Promise<SourceReport> {
    const base: SourceReport = {
      source,
      kind: "revenue",
      status: SourceRunStatus.SKIPPED,
      reason: null,
      fallback: false,
      balanceUsd: null,
      spendUsd: null,
      events: 0,
    };
    try {
      const pull = await FinanceRepository.pullSource(source, since);
      const events = pull.events.filter(
        (event) =>
          event.occurredAt >= since && (!until || event.occurredAt < until),
      );
      pulled.push(...events);
      if (!dryRun) {
        await FinanceRepository.persistEvents(source, events, since, until);
      }
      return FinanceRepository.revenueReport(base, { ...pull, events });
    } catch (error) {
      logger.warn("[Finance] Revenue pull failed", {
        source,
        error: parseError(error).message,
      });
      return {
        ...base,
        status: SourceRunStatus.FAILED,
        reason: parseError(error).message,
      };
    }
  }

  private static revenueReport(
    base: SourceReport,
    pull: RevenuePull,
  ): SourceReport {
    const notes = [
      pull.note,
      pull.unconvertible > 0
        ? `${pull.unconvertible} rows skipped: currency without FX rate`
        : null,
    ].filter((n): n is string => n !== null && n.trim() !== "");
    return {
      ...base,
      status: SourceRunStatus.OK,
      reason: notes.length > 0 ? notes.join("; ") : null,
      fallback: pull.fallback,
      events: pull.events.length,
    };
  }

  /**
   * Replace the source's rows in the window with this pull, then rebuild the
   * window's daily snapshots. The pull is complete for its window, so it is
   * authoritative: rows from an earlier pull of a DIFFERENT origin (local-ledger
   * ids vs Stripe balance-transaction ids for the same sale) are dropped
   * instead of double counting, and a day whose rows vanished is cleared.
   */
  private static async persistEvents(
    source: (typeof RevenueSources)[number],
    events: RevenueEventInput[],
    since: Date,
    until: Date | undefined,
  ): Promise<void> {
    const windowStart = startOfUtcDay(since);
    const eventWindow = and(
      eq(financeRevenueEvents.source, source),
      gte(financeRevenueEvents.occurredAt, windowStart),
      until ? lt(financeRevenueEvents.occurredAt, until) : undefined,
    );
    await db.transaction(async (tx) => {
      await tx.delete(financeRevenueEvents).where(eventWindow);
      for (let i = 0; i < events.length; i += 500) {
        const chunk = events.slice(i, i + 500);
        await tx
          .insert(financeRevenueEvents)
          .values(
            chunk.map((e) => ({
              source: e.source,
              kind: e.kind,
              externalId: e.externalId,
              amountUsd: e.amountUsd,
              feeUsd: e.feeUsd,
              currency: e.currency,
              occurredAt: e.occurredAt,
            })),
          )
          .onConflictDoUpdate({
            target: [
              financeRevenueEvents.source,
              financeRevenueEvents.kind,
              financeRevenueEvents.externalId,
            ],
            set: {
              amountUsd: sql`excluded.amount_usd`,
              feeUsd: sql`excluded.fee_usd`,
              occurredAt: sql`excluded.occurred_at`,
            },
          });
      }
      await tx
        .delete(financeRevenueSnapshots)
        .where(
          and(
            eq(financeRevenueSnapshots.source, source),
            gte(financeRevenueSnapshots.day, windowStart),
            until ? lt(financeRevenueSnapshots.day, until) : undefined,
          ),
        );
      const stored = await tx
        .select()
        .from(financeRevenueEvents)
        .where(eventWindow)
        .orderBy(asc(financeRevenueEvents.occurredAt));
      const days = aggregateEvents(
        stored.map((s) => ({
          source,
          kind: s.kind,
          externalId: s.externalId,
          amountUsd: s.amountUsd,
          feeUsd: s.feeUsd,
          currency: s.currency,
          occurredAt: s.occurredAt,
        })),
      ).get(source);
      for (const [key, day] of days ?? []) {
        await tx.insert(financeRevenueSnapshots).values({
          source,
          day: new Date(`${key}T00:00:00.000Z`),
          grossUsd: round2(day.grossUsd),
          refundsUsd: round2(day.refundsUsd),
          disputesUsd: round2(day.disputesUsd),
          netUsd: round2(day.grossUsd - day.refundsUsd - day.disputesUsd),
          payoutsUsd: round2(day.payoutsUsd),
          feesUsd: round2(day.feesUsd),
          paymentCount: day.paymentCount,
          refundCount: day.refundCount,
          disputeCount: day.disputeCount,
          cancellationCount: day.cancellationCount,
          updatedAt: new Date(),
        });
      }
    });
  }

  // ─── Rollup ────────────────────────────────────────────────────────────────

  /** Margin for today and yesterday; queues day-level anomalies. */
  private static async rollup(
    now: Date,
    data: { dryRun: boolean },
    pulled: RevenueEventInput[],
    sources: SourceReport[],
    runSpend: Map<string, number>,
    thresholds: Thresholds,
    candidates: AlertCandidate[],
    logger: EndpointLogger,
  ): Promise<DayReport[]> {
    const today = startOfUtcDay(now);
    const yesterday = new Date(today.getTime() - DAY_MS);
    const firstSnapshotHour =
      await FinanceRepository.firstProviderSnapshotHour();
    const refreshedRevenueSources = new Set(
      sources
        .filter((s) => s.kind === "revenue" && s.status === SourceRunStatus.OK)
        .map((s) => s.source),
    );
    const storedRevenueStatus = await db
      .select({
        source: financeSourceStatus.source,
        lastOkAt: financeSourceStatus.lastOkAt,
      })
      .from(financeSourceStatus)
      .where(inArray(financeSourceStatus.source, RevenueSources));
    const out: DayReport[] = [];
    for (const dayStart of [yesterday, today]) {
      const key = dayKey(dayStart);
      const isToday = key === dayKey(today);
      const comp = data.dryRun
        ? await FinanceRepository.computeDayDryRun(
            dayStart,
            now,
            firstSnapshotHour,
            pulled,
            refreshedRevenueSources,
            runSpend,
            isToday,
          )
        : await FinanceRepository.rollupDay(dayStart, now, firstSnapshotHour, {
            persist: true,
          });
      out.push(comp.report);

      const trailingCancel =
        await FinanceRepository.trailingCancellations(dayStart);
      const anomalies = detectDayAnomalies(
        {
          day: key,
          grossRevenueUsd: comp.revenue.grossUsd,
          refundsUsd: comp.revenue.refundsUsd,
          disputesUsd: comp.revenue.disputesUsd,
          refundCount: comp.revenue.refundCount,
          disputeCount: comp.revenue.disputeCount,
          cancellationCount: comp.revenue.cancellationCount,
          trailingAvgCancellations: trailingCancel,
          processorFeesUsd: comp.revenue.feesUsd,
          upstreamCostUsd: comp.variableCostUsd ?? 0,
          variableSpendByProvider: comp.variableSpendByProvider,
          internalBilledUsd: comp.internalBilledUsd,
        },
        thresholds,
      );
      // The midnight balance run can close the cost window hours before the
      // daily revenue pull. A zero is meaningful only after every source has
      // been pulled since the day closed, including sources with no sales.
      const dayEnd = dayStart.getTime() + DAY_MS;
      const revenueTrusted = RevenueSources.every((source) => {
        const lastOkAt = storedRevenueStatus
          .find((row) => row.source === source)
          ?.lastOkAt?.getTime();
        return (
          refreshedRevenueSources.has(source) ||
          (lastOkAt ?? Number.NEGATIVE_INFINITY) >= dayEnd
        );
      });
      const costTrusted = !isToday && comp.coverage === CostCoverage.COMPLETE;
      candidates.push(
        ...anomalies.filter((a) => {
          if (
            a.type === FinanceAlertType.NEGATIVE_MARGIN ||
            a.type === FinanceAlertType.THIN_MARGIN
          ) {
            return costTrusted && revenueTrusted;
          }
          return a.type !== FinanceAlertType.BILLING_GAP || costTrusted;
        }),
      );
    }
    logger.debug("[Finance] Rollup computed", { days: out.length });
    return out;
  }

  /** Hour-floored earliest provider snapshot ever, or null when none exist. */
  private static async firstProviderSnapshotHour(): Promise<Date | null> {
    const [row] = await db
      .select({ bucketAt: financeProviderSnapshots.bucketAt })
      .from(financeProviderSnapshots)
      .orderBy(asc(financeProviderSnapshots.bucketAt))
      .limit(1);
    return row ? startOfUtcHour(row.bucketAt) : null;
  }

  /** Measured per-provider spend and distinct snapshot-hour count for a UTC day. */
  private static async readDayCost(
    dayStart: Date,
    next: Date,
  ): Promise<{ perProvider: Record<string, number>; snapshotHours: number }> {
    const spendRows = await db
      .select({
        provider: financeProviderSnapshots.provider,
        spend: sql<number>`coalesce(sum(${financeProviderSnapshots.spendUsd}), 0)`,
      })
      .from(financeProviderSnapshots)
      .where(
        and(
          gte(financeProviderSnapshots.bucketAt, dayStart),
          lt(financeProviderSnapshots.bucketAt, next),
        ),
      )
      .groupBy(financeProviderSnapshots.provider);
    const perProvider: Record<string, number> = {};
    for (const row of spendRows) {
      perProvider[row.provider] = round2(Number(row.spend));
    }
    const [hours] = await db
      .select({
        hours: sql<number>`count(distinct date_trunc('hour', ${financeProviderSnapshots.bucketAt}))`,
      })
      .from(financeProviderSnapshots)
      .where(
        and(
          gte(financeProviderSnapshots.bucketAt, dayStart),
          lt(financeProviderSnapshots.bucketAt, next),
        ),
      );
    return { perProvider, snapshotHours: Number(hours?.hours ?? 0) };
  }

  /** Read stored revenue snapshots for one UTC day into a DayRevenue total. */
  private static async readDayRevenue(
    dayStart: Date,
    refreshedSources?: ReadonlySet<typeof FinanceSourceValue>,
  ): Promise<DayRevenue> {
    const revenue = emptyDay();
    const snaps = await db
      .select()
      .from(financeRevenueSnapshots)
      .where(eq(financeRevenueSnapshots.day, dayStart));
    for (const s of snaps) {
      if (refreshedSources?.has(s.source)) {
        continue;
      }
      addDay(revenue, {
        grossUsd: s.grossUsd,
        refundsUsd: s.refundsUsd,
        disputesUsd: s.disputesUsd,
        refundCount: s.refundCount,
        disputeCount: s.disputeCount,
        paymentCount: s.paymentCount,
        cancellationCount: s.cancellationCount,
        payoutsUsd: s.payoutsUsd,
        feesUsd: s.feesUsd,
      });
    }
    return revenue;
  }

  /**
   * Finalize one day: classify cost coverage, compute margin ONLY when coverage
   * is COMPLETE (otherwise cost / margin are left unknown rather than faked),
   * optionally persist, and return the report plus the pieces anomaly detection
   * needs. The single place both the live rollup and the backfill agree on.
   */
  private static async finalizeDay(input: {
    dayStart: Date;
    now: Date;
    revenue: DayRevenue;
    perProvider: Record<string, number>;
    snapshotHours: number;
    firstSnapshotHour: Date | null;
    persist: boolean;
  }): Promise<DayComputation> {
    const { dayStart, revenue } = input;
    const next = new Date(dayStart.getTime() + DAY_MS);
    const internalBilledUsd = await FinanceRepository.internalBilled(
      dayStart,
      next,
    );
    const coverage = classifyCostCoverage({
      snapshotHours: input.snapshotHours,
      dayStart,
      dayEnd: next,
      firstSnapshotHour: input.firstSnapshotHour,
      now: input.now,
      gapToleranceHours: FINANCE_CONFIG.costGapToleranceHours,
    });
    // Usage-priced spend measured from snapshots (per-call / per-token).
    const variableCost = round2(
      Object.values(input.perProvider).reduce((a, b) => a + b, 0),
    );
    // Flat-rate plans (Gab Plus) cost the same whether used or not: their
    // monthly fee is spread over the days of the month and folded in.
    const perProvider: Record<string, number> = { ...input.perProvider };
    for (const fixed of FinanceRepository.fixedCosts()) {
      perProvider[fixed.source] = round2(
        (perProvider[fixed.source] ?? 0) +
          fixed.monthlyUsd / daysInUtcMonth(dayStart),
      );
    }
    const measuredCost = round2(
      Object.values(perProvider).reduce((a, b) => a + b, 0),
    );
    const processorFeesUsd = round2(revenue.feesUsd);
    // NONE: cost unknown, store NULL (never 0). PARTIAL/COMPLETE: store what we measured.
    const upstreamCostUsd =
      coverage === CostCoverage.NONE ? null : measuredCost;
    const netRevenueUsd = round2(
      revenue.grossUsd - revenue.refundsUsd - revenue.disputesUsd,
    );
    // Margin only when the whole day's cost is trustworthy.
    const margin =
      coverage === CostCoverage.COMPLETE
        ? computeMargin({
            grossRevenueUsd: revenue.grossUsd,
            refundsUsd: revenue.refundsUsd,
            disputesUsd: revenue.disputesUsd,
            processorFeesUsd,
            upstreamCostUsd: measuredCost,
            internalBilledUsd,
          })
        : null;
    const grossMarginUsd = margin ? margin.grossMarginUsd : null;
    const grossMarginPct = margin ? margin.grossMarginPct : null;
    // Billing gap judges per-use pricing: usage-priced cost vs credits billed,
    // without the flat plan fee (that is not billed per call by design).
    const billingGapPct =
      margin && internalBilledUsd > 0
        ? round2(((variableCost - internalBilledUsd) / internalBilledUsd) * 100)
        : null;

    if (input.persist) {
      const values = {
        day: dayStart,
        grossRevenueUsd: round2(revenue.grossUsd),
        refundsUsd: round2(revenue.refundsUsd),
        disputesUsd: round2(revenue.disputesUsd),
        netRevenueUsd,
        processorFeesUsd,
        upstreamCostUsd,
        grossMarginUsd,
        grossMarginPct,
        internalBilledUsd: round2(internalBilledUsd),
        billingGapPct,
        cancellationCount: revenue.cancellationCount,
        perProviderSpend: perProvider,
        costCoverage: coverage,
        computedAt: new Date(),
      };
      await db.insert(financeDailyRollups).values(values).onConflictDoUpdate({
        target: financeDailyRollups.day,
        set: values,
      });
    }

    return {
      report: {
        day: dayKey(dayStart),
        grossRevenueUsd: round2(revenue.grossUsd),
        refundsUsd: round2(revenue.refundsUsd),
        disputesUsd: round2(revenue.disputesUsd),
        netRevenueUsd,
        processorFeesUsd,
        upstreamCostUsd,
        grossMarginUsd,
        grossMarginPct,
        internalBilledUsd: round2(internalBilledUsd),
        costCoverage: coverage,
      },
      revenue,
      upstreamCostUsd,
      variableCostUsd: coverage === CostCoverage.NONE ? null : variableCost,
      variableSpendByProvider: input.perProvider,
      internalBilledUsd,
      coverage,
    };
  }

  /** Recompute one day from stored source ledgers (revenue snapshots + cost + credits). */
  private static async rollupDay(
    dayStart: Date,
    now: Date,
    firstSnapshotHour: Date | null,
    opts: { persist: boolean },
  ): Promise<DayComputation> {
    const next = new Date(dayStart.getTime() + DAY_MS);
    const revenue = await FinanceRepository.readDayRevenue(dayStart);
    const { perProvider, snapshotHours } = await FinanceRepository.readDayCost(
      dayStart,
      next,
    );
    return FinanceRepository.finalizeDay({
      dayStart,
      now,
      revenue,
      perProvider,
      snapshotHours,
      firstSnapshotHour,
      persist: opts.persist,
    });
  }

  /** Dry-run day: revenue from what this run pulled, cost overlaid with runSpend; nothing persisted. */
  private static async computeDayDryRun(
    dayStart: Date,
    now: Date,
    firstSnapshotHour: Date | null,
    pulled: RevenueEventInput[],
    refreshedRevenueSources: ReadonlySet<typeof FinanceSourceValue>,
    runSpend: Map<string, number>,
    isToday: boolean,
  ): Promise<DayComputation> {
    const next = new Date(dayStart.getTime() + DAY_MS);
    const key = dayKey(dayStart);
    const revenue = await FinanceRepository.readDayRevenue(
      dayStart,
      refreshedRevenueSources,
    );
    const revenueBySource = aggregateEvents(pulled);
    for (const source of refreshedRevenueSources) {
      addDay(revenue, revenueBySource.get(source)?.get(key));
    }
    const { perProvider, snapshotHours } = await FinanceRepository.readDayCost(
      dayStart,
      next,
    );
    if (isToday) {
      for (const [provider, spend] of runSpend) {
        perProvider[provider] = round2((perProvider[provider] ?? 0) + spend);
      }
    }
    return FinanceRepository.finalizeDay({
      dayStart,
      now,
      revenue,
      perProvider,
      snapshotHours,
      firstSnapshotHour,
      persist: false,
    });
  }

  // ─── Backfill ──────────────────────────────────────────────────────────────

  /**
   * Validate the range, then recompute the daily rollups across it. Reuses the
   * same per-day rollup as the live path and raises no alerts. Revenue + billed
   * come from complete source history, so every day is accurate; upstream cost
   * is only trustworthy where snapshots exist and is flagged per day otherwise.
   */
  private static async runBackfill(
    data: { backfillFrom?: string; backfillTo?: string; dryRun: boolean },
    now: Date,
    t: FinanceT,
    logger: EndpointLogger,
  ): Promise<ResponseType<FinanceIngestResponseOutput>> {
    const from = new Date(data.backfillFrom ?? "");
    const to =
      data.backfillTo !== undefined && data.backfillTo.trim() !== ""
        ? new Date(data.backfillTo)
        : now;
    if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) {
      return fail({
        message: t("errors.backfill.invalidRange"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }
    const fromDay = startOfUtcDay(from);
    const toDay = startOfUtcDay(to);
    if (fromDay.getTime() > toDay.getTime()) {
      return fail({
        message: t("errors.backfill.invalidRange"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }
    const spanDays =
      Math.round((toDay.getTime() - fromDay.getTime()) / DAY_MS) + 1;
    if (spanDays > FINANCE_CONFIG.backfillMaxDays) {
      return fail({
        message: t("errors.backfill.tooWide", {
          max: FINANCE_CONFIG.backfillMaxDays,
        }),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }

    // 1. Rebuild revenue snapshots across the range from the processor API
    //    (local ledger only as a flagged fallback). Idempotent: the range is
    //    replaced, never appended to.
    const sources: SourceReport[] = [];
    const pulled: RevenueEventInput[] = [];
    const refreshedRevenueSources = new Set<typeof FinanceSourceValue>();
    const until = new Date(toDay.getTime() + DAY_MS);
    for (const source of RevenueSources) {
      const report = await FinanceRepository.ingestRevenue(
        source,
        fromDay,
        data.dryRun,
        pulled,
        logger,
        until,
      );
      sources.push(report);
      if (report.status === SourceRunStatus.OK) {
        refreshedRevenueSources.add(source);
      }
    }
    if (!data.dryRun) {
      for (const report of sources) {
        await FinanceRepository.recordSourceStatus(report, now);
      }
    }

    // 2. Recompute every day in the range from the now-rebuilt ledgers.
    const firstSnapshotHour =
      await FinanceRepository.firstProviderSnapshotHour();
    const days: DayReport[] = [];
    for (let ms = fromDay.getTime(); ms <= toDay.getTime(); ms += DAY_MS) {
      const day = new Date(ms);
      const comp = data.dryRun
        ? await FinanceRepository.computeDayDryRun(
            day,
            now,
            firstSnapshotHour,
            pulled,
            refreshedRevenueSources,
            new Map(),
            false,
          )
        : await FinanceRepository.rollupDay(day, now, firstSnapshotHour, {
            persist: true,
          });
      days.push(comp.report);
    }
    logger.info("[Finance] Backfill complete", {
      from: dayKey(fromDay),
      to: dayKey(toDay),
      days: days.length,
      dryRun: data.dryRun,
    });

    return success({
      ranAt: now.toISOString(),
      dryRunResult: data.dryRun,
      sources,
      days,
      alertsRaised: 0,
      alertsSuppressed: 0,
      alerts: [],
    });
  }

  /** Flat-rate provider plans in use (a plan counts only while its key is set). */
  static fixedCosts(): {
    source: typeof FinanceSourceValue;
    monthlyUsd: number;
  }[] {
    const deps = FinanceRepository.deps;
    const out: { source: typeof FinanceSourceValue; monthlyUsd: number }[] = [];
    if (
      deps.apiKey(FinanceSource.GAB) &&
      FINANCE_CONFIG.fixedMonthlyCostUsd.gab > 0
    ) {
      out.push({
        source: FinanceSource.GAB,
        monthlyUsd: FINANCE_CONFIG.fixedMonthlyCostUsd.gab,
      });
    }
    return out;
  }

  /** Credits users burned in [from, to) valued at the credit price. */
  static async internalBilled(from: Date, to: Date): Promise<number> {
    const [row] = await db
      .select({
        total: sql<number>`coalesce(sum(${creditTransactions.amount}), 0)`,
      })
      .from(creditTransactions)
      .where(
        and(
          eq(creditTransactions.type, CreditTransactionType.USAGE),
          notSignupCarryover,
          gte(creditTransactions.createdAt, from),
          lt(creditTransactions.createdAt, to),
        ),
      );
    return Math.abs(Number(row?.total ?? 0)) * FINANCE_CONFIG.creditValueUsd;
  }

  /** Average daily cancellations over the baseline window before `day`. */
  private static async trailingCancellations(day: Date): Promise<number> {
    const from = new Date(day.getTime() - FINANCE_CONFIG.baselineDays * DAY_MS);
    const [row] = await db
      .select({
        total: sql<number>`coalesce(sum(${financeRevenueSnapshots.cancellationCount}), 0)`,
      })
      .from(financeRevenueSnapshots)
      .where(
        and(
          gte(financeRevenueSnapshots.day, from),
          lt(financeRevenueSnapshots.day, day),
        ),
      );
    return Number(row?.total ?? 0) / FINANCE_CONFIG.baselineDays;
  }

  private static async recordSourceStatus(
    report: SourceReport,
    now: Date,
  ): Promise<void> {
    const ok = report.status === SourceRunStatus.OK;
    await db
      .insert(financeSourceStatus)
      .values({
        source: report.source,
        lastRunAt: now,
        lastStatus: report.status,
        lastReason: report.reason,
        lastFallback: report.fallback,
        lastOkAt: ok ? now : null,
      })
      .onConflictDoUpdate({
        target: financeSourceStatus.source,
        set: {
          lastRunAt: now,
          lastStatus: report.status,
          lastReason: report.reason,
          // Failed provider runs still display the previous snapshot and its spend basis.
          ...(ok || report.kind !== "provider"
            ? { lastFallback: report.fallback }
            : {}),
          ...(ok ? { lastOkAt: now } : {}),
        },
      });
  }

  /** Providers whose reading has been failing for longer than the stale window. */
  private static async staleReadingCandidates(
    sources: SourceReport[],
    now: Date,
  ): Promise<AlertCandidate[]> {
    const failing = sources.filter(
      (s) => s.kind === "provider" && s.status === SourceRunStatus.FAILED,
    );
    if (failing.length === 0) {
      return [];
    }
    const rows = await db
      .select({
        source: financeSourceStatus.source,
        lastOkAt: financeSourceStatus.lastOkAt,
      })
      .from(financeSourceStatus)
      .where(
        inArray(
          financeSourceStatus.source,
          failing.map((s) => s.source),
        ),
      );
    const out: AlertCandidate[] = [];
    for (const report of failing) {
      const candidate = detectStaleReading({
        provider: report.source,
        providerLabel: providerLabel(report.source),
        reason: report.reason,
        lastOkAt:
          rows.find((r) => r.source === report.source)?.lastOkAt ?? null,
        now,
      });
      if (candidate) {
        out.push(candidate);
      }
    }
    return out;
  }

  // ─── Alerts ────────────────────────────────────────────────────────────────

  /** Claim a crossing and advance the provider's level together, before sending. */
  private static async raiseLowBalanceAlert(
    observation: LowBalanceObservation,
    dryRun: boolean,
    now: Date,
    userId: string | undefined,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<AlertReport | null> {
    const { provider, autoTopUp } = observation;
    const floorUsd = autoTopUp?.floorUsd ?? observation.floorUsd ?? null;
    const claim = await db.transaction(async (tx) => {
      const query = tx
        .select({
          severity: financeSourceStatus.lowBalanceSeverity,
          observedAt: financeSourceStatus.lowBalanceObservedAt,
          since: financeSourceStatus.lowBalanceSince,
          floorUsd: financeSourceStatus.lowBalanceFloorUsd,
        })
        .from(financeSourceStatus)
        .where(eq(financeSourceStatus.source, provider));
      const [state] = await (dryRun ? query : query.for("update"));
      if (state?.observedAt && state.observedAt > now) {
        return observation.candidate
          ? {
              candidate: observation.candidate,
              delivery: "suppressed",
              id: null,
            }
          : null;
      }

      let candidate = observation.candidate;
      let since: Date | null = null;
      const sameFloor = state?.floorUsd === floorUsd;
      const previous = sameFloor ? state.severity : null;
      if (autoTopUp) {
        if (
          autoTopUp.floorUsd > 0 &&
          autoTopUp.balanceUsd < autoTopUp.floorUsd
        ) {
          const adjacent =
            state?.observedAt &&
            startOfUtcHour(now).getTime() -
              startOfUtcHour(state.observedAt).getTime() <=
              FINANCE_CONFIG.hourMs;
          since = (sameFloor && adjacent ? state?.since : null) ?? now;
          candidate = detectAutoTopUpLowBalance({
            ...autoTopUp,
            provider,
            providerLabel: providerLabel(provider),
            since,
            now,
          });
        }
      }

      if (!dryRun) {
        // Ingest records the source status before processing its alerts.
        await tx
          .update(financeSourceStatus)
          .set({
            lowBalanceSeverity:
              candidate?.severity ?? (since ? previous : null) ?? null,
            lowBalanceObservedAt: now,
            lowBalanceSince: since,
            lowBalanceFloorUsd: floorUsd,
          })
          .where(eq(financeSourceStatus.source, provider));
      }
      if (!candidate) {
        return null;
      }
      const crossed =
        !previous ||
        (previous === AlertSeverity.WARNING &&
          candidate.severity === AlertSeverity.CRITICAL);
      if (!crossed) {
        return { candidate, delivery: "suppressed", id: null };
      }
      if (dryRun) {
        return { candidate, delivery: "dry-run", id: null };
      }

      const delivery = "pending";
      const [row] = await tx
        .insert(financeAlerts)
        .values({ ...candidate, delivery, createdAt: now })
        .returning({ id: financeAlerts.id });
      return { candidate, delivery, id: row?.id ?? null };
    });

    if (!claim) {
      return null;
    }
    const { candidate } = claim;
    if (!claim.id) {
      return FinanceRepository.alertReport(candidate, claim.delivery);
    }
    const delivery = await FinanceRepository.deliverAlert(
      candidate,
      userId,
      logger,
      locale,
      "low-balance",
    );
    await db
      .update(financeAlerts)
      .set({ delivery })
      .where(eq(financeAlerts.id, claim.id));
    return FinanceRepository.alertReport(candidate, delivery);
  }

  private static alertReport(c: AlertCandidate, delivery: string): AlertReport {
    return {
      type: c.type,
      severity: c.severity,
      subject: c.subject,
      message: c.message,
      delivery,
    };
  }

  private static async deliverAlert(
    c: AlertCandidate,
    userId: string | undefined,
    logger: EndpointLogger,
    locale: CountryLanguage,
    scope?: "low-balance",
  ): Promise<string> {
    const deps = FinanceRepository.deps;
    let delivery: string;
    const recipients = deps.isProduction ? [...deps.recipients()] : [];
    const standardRecipientCount = recipients.length;
    if (deps.isProduction && scope === "low-balance") {
      const seen = new Set(recipients.map((address) => address.toLowerCase()));
      for (const address of deps.lowBalanceExtraRecipients()) {
        const key = address.toLowerCase();
        if (!seen.has(key)) {
          recipients.push(address);
          seen.add(key);
        }
      }
    }
    if (recipients.length === 0) {
      delivery = deps.isProduction
        ? "skipped: no recipient (alertRecipients is empty)"
        : "skipped: no recipient (non-production instance)";
    } else {
      const subject = `[finance] ${c.severity === AlertSeverity.CRITICAL ? "CRITICAL" : "WARNING"}: ${c.message.slice(0, 120)}`;
      const text = `${c.message}\n\n${JSON.stringify(c.metadata, null, 2)}\n\nOpen Finance in the admin to review balances and thresholds.`;
      const failures: string[] = [];
      for (const [index, to] of recipients.entries()) {
        const label =
          index < standardRecipientCount ? to : "[extra low-balance recipient]";
        try {
          const mail = await deps.sendMail(
            { to, subject, text },
            userId,
            logger,
            locale,
          );
          if (!mail.ok) {
            failures.push(`${label}: ${mail.detail.replaceAll(to, label)}`);
          }
        } catch (error) {
          failures.push(
            `${label}: ${parseError(error).message.replaceAll(to, label)}`,
          );
        }
      }
      delivery =
        failures.length === 0 ? "sent" : `failed: ${failures.join("; ")}`;
    }
    const {
      spendBasis,
      ledgerExplained,
      ledgerUnderRecorded,
      ledgerCalls,
      billedUsd,
      spendUsd,
    } = c.metadata;
    const coveredLedgerEstimate =
      spendBasis === "usage-ledger" &&
      typeof ledgerCalls === "number" &&
      ledgerCalls > 0 &&
      typeof spendUsd === "number" &&
      typeof billedUsd === "number" &&
      billedUsd >= spendUsd;
    // The finance alert record retains the delivered observation. Provider
    // discrepancies, missing ledger evidence and failed deliveries still
    // require the error monitor.
    const drainObservationDelivered =
      c.type === FinanceAlertType.BALANCE_DRAIN &&
      c.severity === AlertSeverity.WARNING &&
      (coveredLedgerEstimate ||
        (spendBasis === "provider-api" &&
          ledgerExplained === true &&
          ledgerUnderRecorded === false)) &&
      delivery === "sent";
    const log = drainObservationDelivered
      ? logger.info.bind(logger)
      : logger.error.bind(logger);
    // Amounts, ratios and spend days belong in per-occurrence details.
    const ledgerState =
      c.type === FinanceAlertType.BALANCE_DRAIN && spendBasis === "usage-ledger"
        ? " (ledger estimate)"
        : ledgerExplained === true
          ? " (explained by ledger)"
          : ledgerUnderRecorded === true
            ? " (ledger under-recorded)"
            : c.type === FinanceAlertType.BALANCE_DRAIN ||
                c.type === FinanceAlertType.SPEND_SPIKE
              ? " (unexplained)"
              : "";
    const isDateSubject = /^\d{4}-\d{2}-\d{2}$/.test(c.subject);
    const stableSubject = isDateSubject ? "daily" : c.subject;
    log(
      `[Finance] ALERT ${c.type} ${c.severity}: ${stableSubject}${ledgerState}`,
      {
        subject: stableSubject,
        delivery: delivery.startsWith("failed:") ? "failed" : delivery,
        severity: c.severity,
        refusalDetail: {
          alertMessage: c.message,
          ...(isDateSubject ? { alertDay: c.subject } : {}),
          ...(c.type === FinanceAlertType.BALANCE_DRAIN && {
            spendEvidence: {
              basis: c.metadata["spendBasis"] ?? null,
              ledgerExplained: c.metadata["ledgerExplained"] ?? null,
              ledgerUnderRecorded: c.metadata["ledgerUnderRecorded"] ?? null,
              spendDay: c.metadata["spendDay"] ?? null,
              providerSpendUsd: c.metadata["spendUsd"] ?? null,
              ledgerCostUsd: c.metadata["ledgerUpstreamCostUsd"] ?? null,
              ledgerEstimatedCostUsd:
                c.metadata["ledgerEstimatedUpstreamCostUsd"] ?? null,
              ledgerAbsorbedCostUsd:
                c.metadata["ledgerAbsorbedCostUsd"] ?? null,
              ledgerShortfallUsd: c.metadata["ledgerShortfallUsd"] ?? null,
              spendElapsedHours: c.metadata["elapsedHours"] ?? null,
              spendHourlyUsd: c.metadata["perHourUsd"] ?? null,
              baselineHourlyUsd: c.metadata["trailingAvgHourlyUsd"] ?? null,
              baselineCoverage: c.metadata["trailingCoverage"] ?? null,
              ledgerCalls: c.metadata["ledgerCalls"] ?? null,
              billedUsd: c.metadata["billedUsd"] ?? null,
              ledgerMarginPct: c.metadata["ledgerMarginPct"] ?? null,
              coveredHours: c.metadata["trailingCoveredHours"] ?? null,
              drainRatio: c.metadata["drainRatio"] ?? null,
              drainMultiplier: c.metadata["drainMultiplier"] ?? null,
            },
          }),
          ...(c.type === FinanceAlertType.THIN_MARGIN
            ? { marginFacts: c.metadata }
            : {}),
          ...(c.type === FinanceAlertType.BILLING_GAP &&
          c.subject === FinanceSource.OPEN_UNCENSORED
            ? { reconciliation: c.metadata }
            : {}),
        },
      },
    );
    return delivery;
  }

  /**
   * Dedup each candidate against recent alerts with the same key, then mail
   * the admin and record the delivery. A dry run reports what would fire.
   */
  static async raiseAlerts(
    candidates: AlertCandidate[],
    thresholds: Thresholds,
    dryRun: boolean,
    now: Date,
    userId: string | undefined,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<AlertReport[]> {
    const out: AlertReport[] = [];
    for (const c of candidates) {
      if (
        c.type === FinanceAlertType.BILLING_GAP &&
        c.subject === FinanceSource.OPEN_UNCENSORED
      ) {
        out.push(
          await FinanceRepository.raiseOpenUncensoredDriftAlert(
            c,
            dryRun,
            now,
            userId,
            logger,
            locale,
          ),
        );
        continue;
      }
      const [last] = await db
        .select({
          createdAt: financeAlerts.createdAt,
          severity: financeAlerts.severity,
        })
        .from(financeAlerts)
        .where(eq(financeAlerts.dedupKey, c.dedupKey))
        .orderBy(desc(financeAlerts.createdAt))
        .limit(1);
      const escalatesProviderSpend =
        c.metadata.spendBasis === "provider-api" &&
        last?.severity === AlertSeverity.WARNING &&
        c.severity === AlertSeverity.CRITICAL;
      if (
        !escalatesProviderSpend &&
        ((c.metadata["spendDay"] !== undefined && last !== undefined) ||
          isDuplicateAlert(
            last?.createdAt ?? null,
            now,
            thresholds.alertDedupHours,
          ))
      ) {
        out.push(FinanceRepository.alertReport(c, "suppressed"));
        continue;
      }
      if (dryRun) {
        out.push(FinanceRepository.alertReport(c, "dry-run"));
        continue;
      }

      const delivery = await FinanceRepository.deliverAlert(
        c,
        userId,
        logger,
        locale,
      );

      await db.insert(financeAlerts).values({
        ...c,
        delivery,
        createdAt: now,
      });
      out.push(FinanceRepository.alertReport(c, delivery));
    }
    return out;
  }

  private static async raiseOpenUncensoredDriftAlert(
    candidate: AlertCandidate,
    dryRun: boolean,
    now: Date,
    userId: string | undefined,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<AlertReport> {
    const claim = await db.transaction(async (tx) => {
      if (!dryRun) {
        await tx.execute(
          sql`select pg_advisory_xact_lock(hashtextextended(${candidate.dedupKey}, 0))`,
        );
      }
      const [existing] = await tx
        .select({ id: financeAlerts.id })
        .from(financeAlerts)
        .where(eq(financeAlerts.dedupKey, candidate.dedupKey))
        .limit(1);
      if (existing || dryRun) {
        return { id: null, delivery: existing ? "suppressed" : "dry-run" };
      }
      const [inserted] = await tx
        .insert(financeAlerts)
        .values({ ...candidate, delivery: "pending", createdAt: now })
        .returning({ id: financeAlerts.id });
      return { id: inserted.id, delivery: "pending" };
    });
    if (!claim.id) {
      return FinanceRepository.alertReport(candidate, claim.delivery);
    }
    const delivery = await FinanceRepository.deliverAlert(
      candidate,
      userId,
      logger,
      locale,
    );
    await db
      .update(financeAlerts)
      .set({ delivery })
      .where(eq(financeAlerts.id, claim.id));
    return FinanceRepository.alertReport(candidate, delivery);
  }

  // ─── Status ────────────────────────────────────────────────────────────────

  static async status(
    t: FinanceT,
    logger: EndpointLogger,
  ): Promise<ResponseType<FinanceStatusResponseOutput>> {
    try {
      const now = FinanceRepository.deps.now();
      const providerRows = await db
        .selectDistinctOn([financeProviderSnapshots.provider])
        .from(financeProviderSnapshots)
        .where(inArray(financeProviderSnapshots.provider, [...ProviderSources]))
        .orderBy(
          financeProviderSnapshots.provider,
          desc(financeProviderSnapshots.capturedAt),
        );
      const statusRows = await db.select().from(financeSourceStatus);

      const sources = [...ProviderSources, ...RevenueSources].map((source) => {
        const status = statusRows.find((s) => s.source === source);
        const snap = providerRows.find((p) => p.provider === source);
        const adapter = PROVIDER_ADAPTERS.find((a) => a.source === source);
        return {
          source,
          status: status?.lastStatus ?? null,
          reason: status?.lastReason ?? null,
          fallback:
            (status?.lastFallback ?? false) ||
            (snap !== undefined &&
              snap.unit !== UNCENSORED_CREDIT_UNIT &&
              adapter?.spendBasis === "usage-ledger"),
          lastRunAt: status?.lastRunAt.toISOString() ?? null,
          lastOkAt: status?.lastOkAt?.toISOString() ?? null,
          snapshotAt: snap?.capturedAt.toISOString() ?? null,
          balanceUsd: snap?.balanceUsd ?? null,
          balanceNative:
            snap?.unit === "calls" ? null : (snap?.balanceNative ?? null),
          unit: snap?.unit === "calls" ? null : (snap?.unit ?? null),
          lastSpendUsd: snap?.spendUsd ?? null,
          lastSpendNative: snap?.spendNative ?? null,
        };
      });

      const expectedDays = 7;
      const today = startOfUtcDay(now);
      const since = new Date(today.getTime() - (expectedDays - 1) * DAY_MS);
      const tomorrow = new Date(today.getTime() + DAY_MS);
      const rollups = await db
        .select()
        .from(financeDailyRollups)
        .where(
          and(
            gte(financeDailyRollups.day, since),
            lt(financeDailyRollups.day, tomorrow),
          ),
        )
        .orderBy(desc(financeDailyRollups.day));
      // AI economics come from consumption (credits consumed at their paid
      // price vs provider cost of that usage), never from cash: payments
      // arrive in monthly / yearly lumps, provider cost arrives per call.
      const consumption = await ConsumptionRepository.valued(
        GraphResolution.ONE_DAY,
        { from: since, to: now },
        now,
      );
      const cashByDay = new Map(
        rollups.map((r) => [dayKey(r.day), r.netRevenueUsd]),
      );
      const days = consumption
        .map((c) => ({
          day: c.bucket.slice(0, 10),
          cashNetUsd: round2(cashByDay.get(c.bucket.slice(0, 10)) ?? 0),
          earnedUsd: round2(c.earnedUsd),
          providerCostUsd: round2(c.costTotalUsd),
          aiMarginUsd: round2(c.aiMarginUsd),
          aiMarginPct: c.aiMarginPct === null ? null : round2(c.aiMarginPct),
        }))
        .toReversed();
      const sum = (pick: (c: (typeof consumption)[number]) => number): number =>
        consumption.reduce((a, c) => a + pick(c), 0);
      const earned = sum((c) => c.earnedUsd);
      const providerCost = sum((c) => c.costTotalUsd);
      const costPaid = sum((c) => c.costPaidUsd);
      const aiMargin = earned - providerCost;
      const paidMargin = earned - costPaid;

      const alertRows = await db
        .select()
        .from(financeAlerts)
        .orderBy(desc(financeAlerts.createdAt))
        .limit(15);
      const thresholdRows = await db.select().from(financeThresholds);

      const lastIngestAt = statusRows.reduce<Date | null>(
        (acc, s) => (acc === null || s.lastRunAt > acc ? s.lastRunAt : acc),
        null,
      );

      const lastSuccessfulIngestAt = statusRows.reduce<Date | null>(
        (latest, row) =>
          row.lastOkAt && (latest === null || row.lastOkAt > latest)
            ? row.lastOkAt
            : latest,
        null,
      );

      return success({
        asOf: now.toISOString(),
        lastSuccessfulIngestAt: lastSuccessfulIngestAt?.toISOString() ?? null,
        lastIngestAt: lastIngestAt?.toISOString() ?? null,
        sources,
        week: {
          earnedUsd: round2(earned),
          providerCostUsd: round2(providerCost),
          aiMarginUsd: round2(aiMargin),
          aiMarginPct: earned > 0 ? round2((aiMargin / earned) * 100) : null,
          paidMarginPct:
            earned > 0 ? round2((paidMargin / earned) * 100) : null,
          freeListUsd: round2(sum((c) => c.freeListUsd)),
          cashNetUsd: round2(rollups.reduce((a, r) => a + r.netRevenueUsd, 0)),
          processorFeesUsd: round2(
            rollups.reduce((a, r) => a + r.processorFeesUsd, 0),
          ),
          days: consumption.length,
        },
        days,
        alerts: alertRows.map((a) => ({
          id: a.id,
          type: a.type,
          severity: a.severity,
          subject: a.subject,
          message: formatProviderSpendAlert(a.type, a.metadata, t) ?? a.message,
          delivery: a.delivery,
          createdAt: a.createdAt.toISOString(),
        })),
        thresholds: Object.values(ThresholdKey).map((key) => {
          const row = thresholdRows.find((r) => r.key === key);
          const field = THRESHOLD_FIELD[key];
          return {
            key,
            value: row?.value ?? DEFAULT_THRESHOLDS[field],
            defaultValue: DEFAULT_THRESHOLDS[field],
            enabled: row?.enabled ?? false,
            note: row?.note ?? null,
          };
        }),
      });
    } catch (error) {
      logger.error("[Finance] Status failed", parseError(error));
      return fail({
        message: t("errors.server.description"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}

function daysInUtcMonth(day: Date): number {
  return new Date(
    Date.UTC(day.getUTCFullYear(), day.getUTCMonth() + 1, 0),
  ).getUTCDate();
}

function addDay(target: DayRevenue, add: DayRevenue | undefined): void {
  if (!add) {
    return;
  }
  target.grossUsd += add.grossUsd;
  target.refundsUsd += add.refundsUsd;
  target.disputesUsd += add.disputesUsd;
  target.refundCount += add.refundCount;
  target.disputeCount += add.disputeCount;
  target.paymentCount += add.paymentCount;
  target.cancellationCount += add.cancellationCount;
  target.payoutsUsd += add.payoutsUsd;
  target.feesUsd += add.feesUsd;
}
