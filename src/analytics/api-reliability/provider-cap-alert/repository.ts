/**
 * Provider daily-cap alert. Two triggers, one mail per provider, threshold
 * and UTC day (to hi@ with thea@ in copy, production only):
 *  - check(): cron, today's ledger spend for a capped provider reached 80% or
 *    100% of PROVIDER_DAILY_CAPS.
 *  - notifyExhausted(): a /v1 request just hit the provider's own cap 429
 *    (api_key_usd_limit), whatever the ledger says.
 */

import "server-only";

import { and, eq, gte, lt, sql } from "drizzle-orm";
import {
  ApiProvider,
  apiProviderDisplayNames,
} from "next-vibe/agent/models/models";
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
import { isTheaQuotaAlertEnabled } from "@/credits/public-cap/alert/environment";
import { notSignupCarryover } from "@/credits/usage-filter";
import { listedCreditsToProviderCostUsd } from "@/finance/cost-providers";
import {
  PLATFORM_SENDER,
  sendViaPlatformMailer,
} from "@/messenger/system-mailbox/platform-send";

import { scopedTranslation } from "../i18n";
import {
  PROVIDER_CAP_EXHAUSTED_THRESHOLD,
  PROVIDER_CAP_THRESHOLDS,
  PROVIDER_DAILY_CAPS,
  type ProviderDailyCap,
} from "./config";
import { providerCapAlertState } from "./db";
import type { ProviderCapAlertResponse } from "./definition";

const OPS_LOCALE: CountryLanguage = "en-GLOBAL";
const OPS_CC = "thea@unbottled.ai";
const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function providerLabel(apiProvider: string): string {
  const known = Object.values(ApiProvider).find(
    (provider) => provider === apiProvider,
  );
  return known ? apiProviderDisplayNames[known] : apiProvider;
}

export class ProviderCapAlertRepository {
  /** Today's ledger spend (USD, before markup) billed through one provider. */
  static async spentTodayUsd(apiProvider: string, now: Date): Promise<number> {
    const dayStart = new Date(
      `${now.toISOString().slice(0, 10)}T00:00:00.000Z`,
    );
    const upstream = sql`(${creditTransactions.metadata}->>'upstreamCostUsd')::numeric`;
    const fallback = sql`(${creditTransactions.metadata}->>'fallbackCostUsd')::numeric`;
    const fromCredits = sql`-${creditTransactions.amount} * ${listedCreditsToProviderCostUsd(1)}::numeric`;
    const [row] = await db
      .select({
        usd: sql<number>`coalesce(sum(case
          when ${upstream} is not null or ${fallback} is not null
            then coalesce(${upstream}, 0) + coalesce(${fallback}, 0)
          else ${fromCredits}
        end), 0)`,
      })
      .from(creditTransactions)
      .where(
        and(
          eq(creditTransactions.type, CreditTransactionType.USAGE),
          gte(creditTransactions.createdAt, dayStart),
          lt(creditTransactions.amount, 0),
          notSignupCarryover,
          sql`${creditTransactions.metadata}->>'apiProvider' = ${apiProvider}`,
        ),
      );
    return Number(row?.usd ?? 0);
  }

  /** Claims (provider, threshold) for today; false when already claimed. */
  private static async claim(
    apiProvider: string,
    threshold: number,
    utcDay: string,
  ): Promise<boolean> {
    const [claimed] = await db
      .insert(providerCapAlertState)
      .values({ apiProvider, threshold, utcDay })
      .onConflictDoUpdate({
        target: [
          providerCapAlertState.apiProvider,
          providerCapAlertState.threshold,
        ],
        set: { utcDay },
        setWhere: lt(providerCapAlertState.utcDay, utcDay),
      })
      .returning({ threshold: providerCapAlertState.threshold });
    return claimed !== undefined;
  }

  private static async send(
    subject: string,
    lines: string[],
    logger: EndpointLogger,
  ): Promise<boolean> {
    const sent = await sendViaPlatformMailer(
      {
        to: PLATFORM_SENDER,
        ccEmail: OPS_CC,
        subject,
        text: lines.join("\n"),
      },
      logger,
      OPS_LOCALE,
    );
    if (!sent.ok) {
      logger.error("Provider cap alert mail failed", { subject });
    }
    return sent.ok;
  }

  private static consequenceLines(cap: number | undefined): string[] {
    return [
      "",
      "At the cap the provider answers 429 until 00:00 UTC: /v1 callers get 503 model_overloaded and chat turns on models routed through this provider fail.",
      cap === undefined
        ? "No daily cap is expected on this key (PROVIDER_DAILY_CAPS lists none): remove it on the provider dashboard."
        : `Raise the cap on the provider dashboard, then update PROVIDER_DAILY_CAPS (now ${usd.format(cap)}/day) in src/analytics/api-reliability/provider-cap-alert/config.ts.`,
    ];
  }

  /**
   * A request just hit the provider key's own cap. Never throws: called
   * fire-and-forget from the /v1 outcome recorder.
   */
  static async notifyExhausted(
    apiProvider: string,
    logger: EndpointLogger,
    now: Date = new Date(),
  ): Promise<void> {
    if (!isTheaQuotaAlertEnabled()) {
      return;
    }
    try {
      const utcDay = now.toISOString().slice(0, 10);
      if (
        !(await this.claim(
          apiProvider,
          PROVIDER_CAP_EXHAUSTED_THRESHOLD,
          utcDay,
        ))
      ) {
        return;
      }
      const cap = PROVIDER_DAILY_CAPS.find(
        (entry) => entry.apiProvider === apiProvider,
      )?.capUsd;
      const label = providerLabel(apiProvider);
      await this.send(
        `[unbottled] ${label} key hit its daily cap`,
        [
          `Seen at ${now.toISOString()} (UTC): a /v1 request got the provider's own spend-cap 429 (api_key_usd_limit).`,
          `Ledger spend through ${label} today: ${usd.format(await this.spentTodayUsd(apiProvider, now))}.`,
          ...this.consequenceLines(cap),
        ],
        logger,
      );
    } catch (error) {
      logger.error("Provider cap exhausted alert failed", parseError(error), {
        apiProvider,
      });
    }
  }

  /** Cron: ledger spend vs. cap for every capped provider. */
  static async check(
    logger: EndpointLogger,
    locale: CountryLanguage,
    now: Date = new Date(),
    caps: readonly ProviderDailyCap[] = PROVIDER_DAILY_CAPS,
  ): Promise<ResponseType<ProviderCapAlertResponse>> {
    if (!isTheaQuotaAlertEnabled()) {
      return success({ alertsSent: 0, providersChecked: 0 });
    }
    try {
      const utcDay = now.toISOString().slice(0, 10);
      let alertsSent = 0;
      let failed = false;
      for (const cap of caps) {
        const spent = await this.spentTodayUsd(cap.apiProvider, now);
        const percent = cap.capUsd > 0 ? (spent / cap.capUsd) * 100 : 0;
        // Highest reached threshold only: one mail per run and provider.
        const reached = PROVIDER_CAP_THRESHOLDS.filter((t) => percent >= t).at(
          -1,
        );
        if (reached === undefined) {
          continue;
        }
        if (!(await this.claim(cap.apiProvider, reached, utcDay))) {
          continue;
        }
        const label = apiProviderDisplayNames[cap.apiProvider];
        const ok = await this.send(
          `[unbottled] ${label} key at ${Math.floor(percent)}% of its ${usd.format(cap.capUsd)} daily cap`,
          [
            `Checked at ${now.toISOString()} (UTC).`,
            `Ledger spend through ${label} today: ${usd.format(spent)} of ${usd.format(cap.capUsd)} (${percent.toFixed(1)}%).`,
            "Ledger spend uses the recorded provider cost, else our listed price before markup. The provider's own counter can run slightly ahead.",
            ...this.consequenceLines(cap.capUsd),
          ],
          logger,
        );
        if (ok) {
          alertsSent++;
        } else {
          failed = true;
        }
      }
      if (failed) {
        const { t } = scopedTranslation.scopedT(locale);
        return fail({
          message: t("errors.server.title"),
          errorType: ErrorResponseTypes.EMAIL_ERROR,
        });
      }
      return success({ alertsSent, providersChecked: caps.length });
    } catch (error) {
      logger.error("Provider cap alert check failed", parseError(error));
      const { t } = scopedTranslation.scopedT(locale);
      return fail({
        message: t("errors.server.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
