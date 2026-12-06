/**
 * Absorbed provider cost: recorded generation attempts the provider billed
 * that no ledger row charged to a user (provider_generation_attempts with
 * ledgered = false, set by the provider-cost-settle task). Stops before the
 * first chunk, guard resends, failed media jobs and uncharged embeddings
 * land here. Finance adds it to the ledger cost so a provider reconcile
 * explains its gap instead of showing unexplained drift.
 *
 * Attempts count on the UTC day they started. Attempts still waiting for
 * the task (ledger not checked yet) are reported apart as unsettled.
 */

import "server-only";

import { and, eq, gte, inArray, isNotNull, lt, sql } from "drizzle-orm";
import { db } from "next-vibe/database";

import { providerGenerationAttempts } from "./db";

export interface AbsorbedCostGroup {
  /** UTC day the attempts started, YYYY-MM-DD. */
  day: string;
  apiProvider: string;
  /** Our model id; null for attempts recorded without one. */
  modelId: string | null;
  /** Unledgered attempts with a known cost (0 = never billed). */
  attempts: number;
  /** Provider cost of those attempts, USD, no markup. */
  absorbedUsd: number;
  /** Provider cost of every settled attempt of the group, USD. */
  attemptCostUsd: number;
  /** Attempts with an id the task has not checked yet. */
  unsettledAttempts: number;
}

/** Per UTC day, provider and model, attempts started in [from, to). */
export async function absorbedCostGroups(params: {
  from: Date;
  to: Date;
  apiProviders?: readonly string[];
}): Promise<AbsorbedCostGroup[]> {
  const table = providerGenerationAttempts;
  const day = sql<string>`to_char(date_trunc('day', ${table.startedAt}), 'YYYY-MM-DD')`;
  const absorbed = sql`${table.ledgered} = false and ${table.providerCostUsd} is not null`;
  const rows = await db
    .select({
      day,
      apiProvider: table.apiProvider,
      modelId: table.modelId,
      attempts: sql<string>`count(*) filter (where ${absorbed})`,
      absorbedUsd: sql<string>`coalesce(sum(${table.providerCostUsd}) filter (where ${absorbed}), 0)`,
      attemptCostUsd: sql<string>`coalesce(sum(${table.providerCostUsd}) filter (where ${table.ledgered} is not null), 0)`,
      unsettledAttempts: sql<string>`count(*) filter (where ${table.ledgered} is null and ${table.generationId} is not null)`,
    })
    .from(table)
    .where(
      and(
        gte(table.startedAt, params.from),
        lt(table.startedAt, params.to),
        params.apiProviders
          ? inArray(table.apiProvider, [...params.apiProviders])
          : undefined,
      ),
    )
    .groupBy(day, table.apiProvider, table.modelId)
    .orderBy(day, table.apiProvider, table.modelId);
  return rows.map((row) => ({
    day: row.day,
    apiProvider: row.apiProvider,
    modelId: row.modelId,
    attempts: Number(row.attempts),
    absorbedUsd: Number(row.absorbedUsd),
    attemptCostUsd: Number(row.attemptCostUsd),
    unsettledAttempts: Number(row.unsettledAttempts),
  }));
}

/** Total absorbed USD of the given providers' attempts started in [from, to). */
export async function absorbedCostUsd(params: {
  from: Date;
  to: Date;
  apiProviders: readonly string[];
}): Promise<number> {
  if (params.apiProviders.length === 0) {
    return 0;
  }
  const table = providerGenerationAttempts;
  const [row] = await db
    .select({
      usd: sql<string>`coalesce(sum(${table.providerCostUsd}), 0)`,
    })
    .from(table)
    .where(
      and(
        inArray(table.apiProvider, [...params.apiProviders]),
        gte(table.startedAt, params.from),
        lt(table.startedAt, params.to),
        eq(table.ledgered, false),
        isNotNull(table.providerCostUsd),
      ),
    );
  return Number(row?.usd ?? 0);
}
