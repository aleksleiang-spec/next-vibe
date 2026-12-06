/**
 * Leads Website Visits - Repository
 * Server-only. DB access.
 * Unique human visitors per resolution bucket, read from growth_visits: the
 * server-side arrival record written by the page middleware. It is the same
 * table and the same count (distinct non-bot leads) as the acquisition
 * report's visitors by country and language, so both show one number.
 *
 * lead_engagements websiteVisit rows are not a visit source: the browser
 * beacon that wrote them was removed with the privacy disclosure work on
 * 2026-12-03 and the endpoint now refuses them from non-admin callers.
 */

import "server-only";

import { and, countDistinct, eq, gte, lte, sql } from "drizzle-orm";
import {
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { db } from "next-vibe/database";
import type {
  DataPoint,
  Resolution,
  TimeRange,
} from "next-vibe/dataflow/shared/fields";
import { resolutionBucketExpr } from "next-vibe/dataflow/shared/query-utils";
import { fillGaps } from "next-vibe/dataflow/shared/range";
import { leads } from "next-vibe/identity/lead/db";

import { growthVisits } from "@/leads/growth/db";

export class QueryLeadsWebsiteVisitsRepository {
  static async queryLeadsWebsiteVisits(data: {
    resolution: Resolution;
    range: TimeRange;
    lookback?: number;
  }): Promise<
    ResponseType<{
      result: DataPoint[];
      meta: { actualResolution: Resolution; lookbackUsed: number };
    }>
  > {
    const { resolution, range, lookback } = data;
    const rows = await db
      .select({
        bucket: resolutionBucketExpr(resolution, growthVisits.visitedAt).as(
          "bucket",
        ),
        cnt: countDistinct(growthVisits.leadId),
      })
      .from(growthVisits)
      .innerJoin(leads, eq(leads.id, growthVisits.leadId))
      .where(
        and(
          eq(leads.isBot, false),
          gte(growthVisits.visitedAt, range.from),
          lte(growthVisits.visitedAt, range.to),
        ),
      )
      .groupBy(sql`1`)
      .orderBy(sql`1`);

    const raw = rows.map((r): DataPoint => ({
      timestamp: new Date(r.bucket),
      value: Number(r.cnt),
    }));
    const result = fillGaps(raw, range, resolution);
    return success({
      result,
      meta: {
        actualResolution: resolution ?? "enums.resolution.1d",
        lookbackUsed: lookback ?? 0,
      },
    });
  }
}
