import "server-only";

import { type SQL, sql } from "drizzle-orm";
import type { ResponseType } from "next-vibe/core/route/response.schema";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { AnalyticsWindow } from "next-vibe/unified-ui/analytics/window";
import { serializeWindow } from "next-vibe/unified-ui/analytics/window";
import {
  inPreviousWindowSql,
  inWindowSql,
} from "next-vibe/unified-ui/analytics/window-sql";
import type { QueryResultRow } from "pg";

import { PaymentStatus } from "@/payment/enum";

import { resolveLeadWindow } from "../acquisition/repository";
import type {
  LandingPagesReportRequestOutput,
  LandingPagesReportResponseOutput,
} from "./definition";
import { LandingPagesGroupBy, type LandingPagesGroupByValue } from "./enum";
import type { LandingPagesReportT } from "./i18n";

/**
 * Signups and first purchases per first landing page, signup page or first
 * model. A signup is an account created in the period; its page and model
 * come from the growth journey the account attached to. A first purchase is
 * an account's first successful payment, dated when it happened.
 */
export class LandingPagesReportRepository {
  private static readonly DEFAULT_LIMIT = 30;

  static async getReport(
    data: LandingPagesReportRequestOutput,
    t: LandingPagesReportT,
    logger: EndpointLogger,
  ): Promise<ResponseType<LandingPagesReportResponseOutput>> {
    try {
      const win = await resolveLeadWindow(data);
      const groupBy = data.groupBy ?? LandingPagesGroupBy.LANDING_PAGE;
      const limit = data.limit ?? LandingPagesReportRepository.DEFAULT_LIMIT;
      const people = LandingPagesReportRepository.peopleSql(win, groupBy);
      const signedUp = inWindowSql(sql`signed_up_at`, win);
      const signedUpBefore = inPreviousWindowSql(sql`signed_up_at`, win);
      const paid = inWindowSql(sql`first_paid_at`, win);
      const paidBefore = inPreviousWindowSql(sql`first_paid_at`, win);

      const [totals, rows] = await Promise.all([
        db.execute<
          QueryResultRow & {
            signups: number;
            prevSignups: number;
            paidSignups: number;
            prevPaidSignups: number;
            firstPurchases: number;
            prevFirstPurchases: number;
            known: number;
          }
        >(sql`
          WITH ${people}
          SELECT
            count(*) FILTER (WHERE ${signedUp})::int AS signups,
            count(*) FILTER (WHERE ${signedUpBefore})::int AS "prevSignups",
            count(*) FILTER (WHERE ${signedUp} AND first_paid_at IS NOT NULL)::int AS "paidSignups",
            count(*) FILTER (WHERE ${signedUpBefore} AND first_paid_at IS NOT NULL)::int AS "prevPaidSignups",
            count(*) FILTER (WHERE ${paid})::int AS "firstPurchases",
            count(*) FILTER (WHERE ${paidBefore})::int AS "prevFirstPurchases",
            count(*) FILTER (WHERE ${signedUp} AND key IS NOT NULL)::int AS known
          FROM people
        `),
        db.execute<
          QueryResultRow & {
            key: string | null;
            signups: number;
            paidSignups: number;
            firstPurchases: number;
          }
        >(sql`
          WITH ${people}
          SELECT key,
            count(*) FILTER (WHERE ${signedUp})::int AS signups,
            count(*) FILTER (WHERE ${signedUp} AND first_paid_at IS NOT NULL)::int AS "paidSignups",
            count(*) FILTER (WHERE ${paid})::int AS "firstPurchases"
          FROM people
          WHERE (${signedUp}) OR (${paid})
          GROUP BY key
          ORDER BY signups DESC, "firstPurchases" DESC, key ASC NULLS LAST
          LIMIT ${limit}
        `),
      ]);

      const total = totals.rows[0];
      const hasPrevious = win.previousFrom !== null;
      const kpi = (
        value: number,
        previous: number,
      ): { value: number; previous: number | null } => ({
        value,
        previous: hasPrevious ? previous : null,
      });
      const signups = total?.signups ?? 0;
      return success({
        window: serializeWindow(win),
        groupByUsed: groupBy,
        limitUsed: limit,
        kpis: {
          signups: kpi(signups, total?.prevSignups ?? 0),
          paidSignups: kpi(
            total?.paidSignups ?? 0,
            total?.prevPaidSignups ?? 0,
          ),
          firstPurchases: kpi(
            total?.firstPurchases ?? 0,
            total?.prevFirstPurchases ?? 0,
          ),
          coverage: signups > 0 ? (total?.known ?? 0) / signups : 0,
        },
        rows: rows.rows.map((row) => ({
          key: row.key,
          signups: row.signups,
          paidSignups: row.paidSignups,
          firstPurchases: row.firstPurchases,
          payRate: row.signups > 0 ? row.paidSignups / row.signups : 0,
        })),
      });
    } catch (error) {
      logger.error("Landing pages report failed", parseError(error));
      return fail({
        message: t("get.errors.server.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * One row per account that signed up or paid for the first time in the
   * period or the one before, with the key it is grouped by.
   */
  private static peopleSql(
    win: AnalyticsWindow,
    groupBy: typeof LandingPagesGroupByValue,
  ): SQL {
    const firstPaid = sql`LEAST(j.first_paid_at, pay.first_at)`;
    const relevant = (column: SQL): SQL =>
      sql`(${inWindowSql(column, win)}) OR (${inPreviousWindowSql(column, win)})`;
    return sql`people AS (
      SELECT u.id, u.created_at AS signed_up_at, ${firstPaid} AS first_paid_at,
        ${LandingPagesReportRepository.keySql(groupBy)} AS key
      FROM users u
      LEFT JOIN growth_journeys j ON j.user_id = u.id
      LEFT JOIN (
        SELECT user_id, min(created_at) AS first_at FROM payment_transactions
        WHERE status = ${PaymentStatus.SUCCEEDED} AND amount > 0
        GROUP BY user_id
      ) pay ON pay.user_id = u.id
      WHERE ${relevant(sql`u.created_at`)} OR ${relevant(firstPaid)}
    )`;
  }

  private static keySql(groupBy: typeof LandingPagesGroupByValue): SQL {
    switch (groupBy) {
      case LandingPagesGroupBy.SIGNUP_PAGE:
        return LandingPagesReportRepository.pagePathSql(sql`j.signup_path`);
      case LandingPagesGroupBy.FIRST_MODEL:
        return sql`j.first_model`;
      case LandingPagesGroupBy.LANDING_PAGE:
        return LandingPagesReportRepository.pagePathSql(
          sql`j.first_landing_path`,
        );
    }
  }

  /**
   * A stored page path as one page across languages: query and fragment
   * dropped, locale prefix removed ("/de-DE/story?x=1" -> "/story",
   * "/en-US" -> "/"), trailing slash trimmed.
   */
  private static pagePathSql(column: SQL): SQL {
    const bare = sql`split_part(split_part(${column}, '?', 1), '#', 1)`;
    const noLocale = sql`regexp_replace(${bare}, ${"^/[a-z]{2}-[A-Z]{2,6}(/|$)"}, '/')`;
    return sql`nullif(regexp_replace(${noLocale}, ${"(.)/+$"}, ${"\\1"}), '')`;
  }
}
