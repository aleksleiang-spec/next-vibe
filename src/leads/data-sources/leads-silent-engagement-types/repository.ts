/**
 * Leads Silent Engagement Types - Repository
 * Server-only. DB access.
 * Number of tracked engagement types that went to zero per bucket after a
 * busy baseline (see ./silent-types.ts). Raw events, bots included: the job
 * is to catch a writer that stopped, not to count people.
 */

import "server-only";

import { and, count, gte, lte, ne, sql } from "drizzle-orm";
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
import { RESOLUTION_MS } from "next-vibe/dataflow/shared/fields";
import { resolutionBucketExpr } from "next-vibe/dataflow/shared/query-utils";
import { fillGaps } from "next-vibe/dataflow/shared/range";
import { leadEngagements } from "next-vibe/identity/lead/db";
import { EngagementTypes } from "next-vibe/identity/lead/enum";

import {
  detectSilentEngagementTypes,
  SILENT_BASELINE_BUCKETS,
} from "./silent-types";

export class QueryLeadsSilentEngagementTypesRepository {
  static async queryLeadsSilentEngagementTypes(data: {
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
    const extendedRange: TimeRange = {
      from: new Date(
        range.from.getTime() -
          SILENT_BASELINE_BUCKETS * RESOLUTION_MS[resolution],
      ),
      to: range.to,
    };
    const grid = fillGaps([], extendedRange, resolution).map((point) =>
      point.timestamp.getTime(),
    );
    const firstBucket = grid[0];
    const rows =
      firstBucket === undefined
        ? []
        : await db
            .select({
              bucket: resolutionBucketExpr(
                resolution,
                leadEngagements.timestamp,
              ).as("bucket"),
              type: leadEngagements.engagementType,
              cnt: count(),
            })
            .from(leadEngagements)
            .where(
              and(
                // Retired on purpose: the browser visit beacon was removed on
                // 2026-12-03 (privacy). Visits are watched on growth_visits
                // by the Website Visits node and its own evaluator.
                ne(
                  leadEngagements.engagementType,
                  EngagementTypes.WEBSITE_VISIT,
                ),
                gte(leadEngagements.timestamp, new Date(firstBucket)),
                lte(leadEngagements.timestamp, range.to),
              ),
            )
            .groupBy(sql`1`, sql`2`);

    const counts = new Map<string, Map<number, number>>();
    for (const row of rows) {
      const perBucket = counts.get(row.type) ?? new Map<number, number>();
      perBucket.set(new Date(row.bucket).getTime(), Number(row.cnt));
      counts.set(row.type, perBucket);
    }

    // The detector drops the warm-up buckets, so the scored points line up
    // with the requested range's buckets.
    const result = detectSilentEngagementTypes(grid, counts);
    return success({
      result,
      meta: {
        actualResolution: resolution ?? "enums.resolution.1d",
        lookbackUsed: lookback ?? 0,
      },
    });
  }
}
