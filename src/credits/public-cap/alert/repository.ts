import "server-only";

import { lt, sql } from "drizzle-orm";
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
import { z } from "zod";

import {
  PLATFORM_SENDER,
  sendViaPlatformMailer,
} from "@/messenger/system-mailbox/platform-send";
import {
  CREDIT_VALUE_USD,
  STANDARD_MARKUP_PERCENTAGE,
} from "@/products/constants";

import { creditTransactions } from "../../db";
import { CreditTransactionType } from "../../enum";
import { notSignupCarryover } from "../../usage-filter";
import { publicCapSpenders, publicFreeTierDailyCap } from "../db";
import { publicCapAlertState } from "./db";
import type { PublicCapAlertResponse } from "./definition";
import { isTheaQuotaAlertEnabled } from "./environment";
import type { PublicCapAlertT } from "./i18n";

export class PublicCapAlertRepository {
  private static readonly thresholds = [80, 100];
  private static readonly opsLocale: CountryLanguage = "en-GLOBAL";
  private static readonly creditFormat = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 6,
  });
  private static readonly usdFormat = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });

  private static readonly detailSchema = z.array(
    z.object({
      kind: z.enum(["total", "pool", "user", "lead"]),
      id: z.string().nullable(),
      credits: z.coerce.number(),
      provider_usd: z.coerce.number(),
      priced_credits: z.coerce.number(),
      consumers: z.coerce.number(),
    }),
  );

  private static async loadDetails(
    utcDay: string,
    start: Date,
    now: Date,
  ): Promise<z.infer<typeof PublicCapAlertRepository.detailSchema>> {
    // Pool and account ids come from the original debit. A wallet can fund a
    // different lead and a guest can sign up later in the day.
    const { rows } = await db.execute(sql`
      WITH debits AS (
        SELECT
          metadata ->> 'publicCapPoolKey' AS pool_id,
          metadata ->> 'publicCapUserId' AS user_id,
          -amount AS credits,
          CASE
            WHEN coalesce(metadata ->> 'upstreamCostUsd', metadata ->> 'fallbackCostUsd') IS NOT NULL
            THEN coalesce((metadata ->> 'upstreamCostUsd')::numeric, 0)
               + coalesce((metadata ->> 'fallbackCostUsd')::numeric, 0)
          END AS provider_usd
        FROM ${creditTransactions}
        WHERE ${creditTransactions.type} = ${CreditTransactionType.USAGE}
          AND ${creditTransactions.createdAt} >= ${start.toISOString()}
          AND ${creditTransactions.createdAt} <= ${now.toISOString()}
          AND amount < 0
          AND (metadata ->> 'freeCreditsUsed')::numeric > 0
          AND ${notSignupCarryover}
      ), grouped AS (
        SELECT
          CASE
            WHEN GROUPING(pool_id) = 0 THEN 'pool'
            WHEN GROUPING(user_id) = 0 THEN 'user'
            ELSE 'total'
          END AS kind,
          coalesce(pool_id, user_id) AS id,
          coalesce(sum(credits), 0) AS credits,
          coalesce(sum(provider_usd), 0) AS provider_usd,
          coalesce(sum(credits) FILTER (WHERE provider_usd IS NOT NULL), 0) AS priced_credits
        FROM debits
        GROUP BY GROUPING SETS ((), (pool_id), (user_id))
        HAVING (GROUPING(pool_id) = 1 OR pool_id IS NOT NULL)
           AND (GROUPING(user_id) = 1 OR user_id IS NOT NULL)
        UNION ALL
        SELECT 'lead', key, spend, 0, 0
        FROM ${publicCapSpenders}
        WHERE day = ${utcDay} AND kind = 'lead'
      ), ranked AS (
        SELECT *,
          count(*) OVER (PARTITION BY kind) AS consumers,
          row_number() OVER (PARTITION BY kind ORDER BY credits DESC, id) AS rank
        FROM grouped
      )
      SELECT kind, id, credits, provider_usd, priced_credits, consumers
      FROM ranked
      WHERE rank <= 5
      ORDER BY kind, rank
    `);
    return this.detailSchema.parse(rows);
  }

  private static buildBody(
    spend: number,
    cap: number,
    now: Date,
    details: z.infer<typeof PublicCapAlertRepository.detailSchema>,
  ): string {
    const total = details.find((row) => row.kind === "total");
    // The cap counter follows the ledger commit. Keep recorded provider costs
    // intact and estimate the part that has no recorded price.
    const creditsToPrice = Math.max(spend, total?.credits ?? 0);
    const priced = total?.priced_credits ?? 0;
    const usdPerCredit = CREDIT_VALUE_USD / (1 + STANDARD_MARKUP_PERCENTAGE);
    const usedUsd =
      (total?.provider_usd ?? 0) + (creditsToPrice - priced) * usdPerCredit;
    const format = (credits: number): string =>
      this.creditFormat.format(credits);
    const usd = (amount: number): string => this.usdFormat.format(amount);
    const lines = [
      `Checked at ${now.toISOString()} (UTC).`,
      `${format(spend)} of ${format(cap)} shared daily credits used.`,
      `Estimated provider cost ${usd(usedUsd)} used / ${usd(cap * usdPerCredit)} at the cap.`,
      `The ledger has provider prices for ${format(priced)} of the ${format(creditsToPrice)} credits in the cost estimate. Other credits and the cap use the standard rate before markup.`,
      "",
      "Top consumers by credits, up to five per group.",
    ];
    for (const [kind, label] of [
      ["pool", "Pools"],
      ["user", "Signed-in accounts"],
      ["lead", "Leads"],
    ]) {
      const top = details.filter((row) => row.kind === kind);
      lines.push(`${label} with recorded spend (${top[0]?.consumers ?? 0})`);
      lines.push(
        ...top.map((row) => `  ${row.id}: ${format(row.credits)} credits`),
      );
    }
    lines.push(
      "",
      "At 100%, guests and accounts without paid credits see “Free limit for today reached” in chat. They keep their free balance and can use it again after 00:00 UTC. Paid credits still work.",
      "The app can refuse a request earlier if its estimated cost exceeds the remaining allowance.",
    );
    return lines.join("\n");
  }

  static async check(
    logger: EndpointLogger,
    t: PublicCapAlertT,
    now = new Date(),
  ): Promise<ResponseType<PublicCapAlertResponse>> {
    if (!isTheaQuotaAlertEnabled()) {
      return success({ alertsSent: 0 });
    }
    try {
      const utcDay = now.toISOString().slice(0, 10);
      const [cap] = await db
        .select({
          amount: publicFreeTierDailyCap.capAmount,
          spend: publicFreeTierDailyCap.spendToday,
          resetAt: publicFreeTierDailyCap.lastResetAt,
        })
        .from(publicFreeTierDailyCap)
        .limit(1);
      const start = new Date(`${utcDay}T00:00:00.000Z`);
      if (
        !cap ||
        cap.resetAt.toISOString().slice(0, 10) !== utcDay ||
        cap.amount <= 0
      ) {
        return success({ alertsSent: 0 });
      }

      // The counters have six decimal places. Compare in whole microcredits
      // so an exact crossing of a fractional cap cannot round off the threshold.
      const spend = Math.round(cap.spend * 1_000_000);
      const limit = Math.round(cap.amount * 1_000_000);
      const reached = this.thresholds.filter(
        (threshold) => spend * 100 >= limit * threshold,
      );
      if (reached.length === 0) {
        return success({ alertsSent: 0 });
      }

      const matchingClaims = await db.select().from(publicCapAlertState);
      const unclaimed = reached.filter(
        (threshold) =>
          !matchingClaims.some(
            (claim) => claim.threshold === threshold && claim.utcDay >= utcDay,
          ),
      );
      if (unclaimed.length === 0) {
        return success({ alertsSent: 0 });
      }

      const details = await this.loadDetails(utcDay, start, now);
      const body = this.buildBody(cap.spend, cap.amount, now, details);
      let alertsSent = 0;
      let failed = false;
      for (const threshold of unclaimed) {
        // Commit the claim before SMTP. Ambiguous sends must not be repeated
        // after a restart or by the other production node.
        const [claim] = await db
          .insert(publicCapAlertState)
          .values({ threshold, utcDay })
          .onConflictDoUpdate({
            target: publicCapAlertState.threshold,
            set: { utcDay },
            setWhere: lt(publicCapAlertState.utcDay, utcDay),
          })
          .returning({ threshold: publicCapAlertState.threshold });
        if (!claim) {
          continue;
        }

        const sent = await sendViaPlatformMailer(
          {
            to: PLATFORM_SENDER,
            ccEmail: "thea@unbottled.ai",
            subject: `[unbottled] Daily free-tier cap reached ${threshold}%`,
            text: body,
          },
          logger,
          this.opsLocale,
        );
        if (sent.ok) {
          alertsSent++;
        } else {
          failed = true;
          logger.error("Free-tier quota alert mail failed", {
            threshold,
            utcDay,
          });
        }
      }

      return failed
        ? fail({
            message: t("errors.failed.title"),
            errorType: ErrorResponseTypes.EMAIL_ERROR,
          })
        : success({ alertsSent });
    } catch (error) {
      logger.error("Free-tier quota alert check failed", parseError(error));
      return fail({
        message: t("errors.failed.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
