/**
 * Provider margin guard repository: reads the last 24 complete wallet hours
 * and the ledger rows of the same hours, evaluates them (logic.ts) and mails
 * hi@ with thea@ in copy when a provider or media model is below 30% net.
 * Read-only on finance and ledger data; two aggregate queries per run.
 */

import "server-only";

import { and, gt, gte, inArray, lt, lte, sql } from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { EndpointLogger } from "next-vibe/logger/types";

import { creditTransactions } from "@/credits/db";
import { CreditTransactionType } from "@/credits/enum";
import { notSignupCarryover } from "@/credits/usage-filter";
import {
  PLATFORM_SENDER,
  sendViaPlatformMailer,
} from "@/messenger/system-mailbox/platform-send";
import { imageGenModelDefinitions } from "@/vibe/agent/image-generation/models";
import {
  ApiProvider,
  getProviderFundingFactor,
} from "@/vibe/agent/models/models";
import { musicGenModelDefinitions } from "@/vibe/agent/music-generation/models";
import { videoGenModelDefinitions } from "@/vibe/agent/video-generation/models";

import { FINANCE_CONFIG } from "../config";
import { financeProviderSnapshots } from "../db";
import type { FinanceT } from "../i18n";
import { startOfUtcHour } from "../logic";
import { PROVIDER_ADAPTERS } from "../sources/providers";
import type {
  FinanceMarginGuardRequest,
  FinanceMarginGuardResponse,
} from "./definition";
import {
  evaluateMargins,
  formatFinding,
  type ModelWindowTotals,
  type ProviderWindowTotals,
} from "./logic";

const OPS_CC = "thea@unbottled.ai";
const OPS_LOCALE: CountryLanguage = "en-GLOBAL";
const WINDOW_HOURS = 24;

const MEDIA_MODEL_IDS: ReadonlySet<string> = new Set([
  ...Object.keys(imageGenModelDefinitions),
  ...Object.keys(videoGenModelDefinitions),
  ...Object.keys(musicGenModelDefinitions),
]);

/**
 * Cash per USD of wallet spend. OpenRouter's key counter is in OpenRouter
 * credits, bought with the card funding fee; the other wallets are cash USD.
 */
function walletCashFactor(apiProviders: readonly string[]): number {
  return apiProviders.includes(ApiProvider.OPENROUTER)
    ? getProviderFundingFactor(ApiProvider.OPENROUTER)
    : 1;
}

interface LedgerGroup {
  apiProvider: string;
  modelId: string | null;
  credits: number;
  costUsd: number;
  jobs: number;
}

export class FinanceMarginGuardRepository {
  /**
   * Window: the 24 wallet hours ending at the current hour bucket. Wallet
   * bucket H holds the debits of [H-1h, H), so the ledger window is
   * [from, to) for buckets (from, to].
   */
  static window(now: Date): { from: Date; to: Date } {
    const to = startOfUtcHour(now);
    return {
      from: new Date(to.getTime() - WINDOW_HOURS * FINANCE_CONFIG.hourMs),
      to,
    };
  }

  private static async ledgerGroups(
    from: Date,
    to: Date,
  ): Promise<LedgerGroup[]> {
    const apiProvider = sql<string>`${creditTransactions.metadata}->>'apiProvider'`;
    const upstream = sql`coalesce((${creditTransactions.metadata}->>'upstreamCostUsd')::numeric, 0)`;
    const fallback = sql`coalesce((${creditTransactions.metadata}->>'fallbackCostUsd')::numeric, 0)`;
    const rows = await db
      .select({
        apiProvider,
        modelId: creditTransactions.modelId,
        credits: sql<string>`sum(-${creditTransactions.amount})`,
        costUsd: sql<string>`sum(${upstream} + ${fallback})`,
        jobs: sql<string>`count(distinct coalesce(${creditTransactions.providerJobId}, ${creditTransactions.messageId}::text, ${creditTransactions.id}::text))`,
      })
      .from(creditTransactions)
      .where(
        and(
          sql`${creditTransactions.type} = ${CreditTransactionType.USAGE}`,
          gte(creditTransactions.createdAt, from),
          lt(creditTransactions.createdAt, to),
          lt(creditTransactions.amount, 0),
          notSignupCarryover,
          sql`${apiProvider} is not null`,
        ),
      )
      .groupBy(apiProvider, creditTransactions.modelId);
    return rows.map((row) => ({
      apiProvider: row.apiProvider,
      modelId: row.modelId,
      credits: Number(row.credits),
      costUsd: Number(row.costUsd),
      jobs: Number(row.jobs),
    }));
  }

  private static async walletTotals(
    from: Date,
    to: Date,
  ): Promise<Map<string, { usd: number; hours: number }>> {
    const rows = await db
      .select({
        provider: financeProviderSnapshots.provider,
        usd: sql<number>`coalesce(sum(${financeProviderSnapshots.spendUsd}), 0)`,
        hours: sql<string>`count(${financeProviderSnapshots.spendUsd})`,
      })
      .from(financeProviderSnapshots)
      .where(
        and(
          gt(financeProviderSnapshots.bucketAt, from),
          lte(financeProviderSnapshots.bucketAt, to),
          inArray(financeProviderSnapshots.spendEvidence, [
            "counter",
            "balance-delta",
          ]),
        ),
      )
      .groupBy(financeProviderSnapshots.provider);
    return new Map(
      rows.map((row) => [
        row.provider,
        { usd: Number(row.usd), hours: Number(row.hours) },
      ]),
    );
  }

  static async check(
    data: FinanceMarginGuardRequest,
    logger: EndpointLogger,
    t: FinanceT,
    now: Date = new Date(),
  ): Promise<ResponseType<FinanceMarginGuardResponse>> {
    try {
      const { from, to } = this.window(now);
      const [ledger, wallets] = await Promise.all([
        this.ledgerGroups(from, to),
        this.walletTotals(from, to),
      ]);

      const providers: ProviderWindowTotals[] = [];
      for (const adapter of PROVIDER_ADAPTERS) {
        const wallet = wallets.get(adapter.source);
        if (adapter.spendBasis !== "provider-api" || !wallet) {
          continue;
        }
        const rows = ledger.filter((row) =>
          adapter.apiProviders.includes(row.apiProvider),
        );
        providers.push({
          label: adapter.label,
          walletUsd: wallet.usd,
          walletHours: wallet.hours,
          walletCashFactor: walletCashFactor(adapter.apiProviders),
          ledgerCostUsd: rows.reduce((sum, row) => sum + row.costUsd, 0),
          credits: rows.reduce((sum, row) => sum + row.credits, 0),
        });
      }

      const models: ModelWindowTotals[] = ledger
        .filter(
          (row) => row.modelId !== null && MEDIA_MODEL_IDS.has(row.modelId),
        )
        .map((row) => ({
          modelId: row.modelId ?? "",
          apiProvider: row.apiProvider,
          jobs: row.jobs,
          ledgerCostUsd: row.costUsd,
          credits: row.credits,
          costCashFactor: getProviderFundingFactor(row.apiProvider),
        }));

      const { checked, below } = evaluateMargins({ providers, models });
      const lines = below.map(formatFinding);
      let alertsSent = 0;
      if (lines.length > 0 && !data.dryRun) {
        const sent = await sendViaPlatformMailer(
          {
            to: PLATFORM_SENDER,
            ccEmail: OPS_CC,
            subject: `[unbottled] ${below.length} below 30% net margin (24 h to ${to.toISOString().slice(0, 13)}:00 UTC)`,
            text: [
              `Window ${from.toISOString()} .. ${to.toISOString()} (UTC). Target: 30% net on paid usage.`,
              "",
              ...lines,
              "",
              "Provider lines set the wallet debits of the whole window against the net cash of the credits charged in it; model lines set each job's recorded provider cost against its credits.",
              "Before repricing, rule out a provider refund or top-up inside the window and failed jobs the provider billed (error log). Price fixes go into the provider's factor in src/vibe/agent/models/models.ts, evidence into provider-margin.ts.",
            ].join("\n"),
          },
          logger,
          OPS_LOCALE,
        );
        if (!sent.ok) {
          logger.error("Margin guard alert mail failed", {
            below: below.length,
          });
          return fail({
            message: t("errors.server.title"),
            errorType: ErrorResponseTypes.EMAIL_ERROR,
          });
        }
        alertsSent = 1;
      }
      if (below.length > 0) {
        logger.info("Margin guard: below 30% net", { findings: lines });
      }
      return success({
        windowFrom: from.toISOString(),
        windowTo: to.toISOString(),
        providersChecked: checked.filter((f) => f.scope === "provider").length,
        modelsChecked: checked.filter((f) => f.scope === "model").length,
        alertsSent,
        belowTarget: lines.join("\n"),
      });
    } catch (error) {
      logger.error("Margin guard check failed", parseError(error));
      return fail({
        message: t("errors.server.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
