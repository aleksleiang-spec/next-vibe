/**
 * Provider Costs Repository: settles recorded OpenRouter generation attempts.
 *
 * Every OpenRouter chat-completion attempt is recorded at the fetch layer
 * (provider_generation_attempts, see providers/openrouter/generation-attempts).
 * Most carry the cost OpenRouter streamed (`usage.cost`). Attempts that ended
 * before their usage chunk (stop, client gone, stream error, guard resend,
 * process killed) do not: for those this task asks OpenRouter's generation
 * stats (GET /api/v1/generation?id=), staggered and with backoff, and fills
 * provider_cost_usd. A generation that answers 404 on every try was never
 * billed (cost 0).
 *
 * It also marks whether a ledger row (credit_transactions) carries the
 * generation id: unledgered attempts are cost we absorb. Users are never
 * charged from here (Max 2026-12-06: absorb the gap).
 */

import "server-only";

import { and, asc, eq, gte, inArray, lte, or, sql } from "drizzle-orm";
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

import { ApiProvider } from "../../models/models";
import {
  type CutOffCostResult,
  reconcileCutOffStepCost,
} from "../repository/errors/cut-off-cost";
import {
  PROVIDER_ATTEMPT_JITTER_MS,
  PROVIDER_ATTEMPT_LOOKUP_GAP_MS,
  PROVIDER_ATTEMPT_RETRY_DELAYS_MS,
} from "./constants";
import {
  type NewProviderGenerationAttempt,
  type ProviderGenerationAttemptRow,
  providerGenerationAttempts,
} from "./db";
import type {
  ProviderCostsPostRequestOutput,
  ProviderCostsPostResponseOutput,
} from "./definition";
import { scopedTranslation } from "./i18n";

/** A claimed row is left alone by other runs (other HA node) for this long. */
const CLAIM_LEASE_MS = 15 * 60_000;
/** A ledger row is written after its attempts; look this far before them. */
const LEDGER_LOOKBACK_MS = 60 * 60_000;

/** Injectable for tests (no live OpenRouter calls). */
export interface ProviderCostsDeps {
  lookup: (generationId: string) => Promise<CutOffCostResult>;
  sleep: (ms: number) => Promise<void>;
  now: () => number;
  random: () => number;
}

const defaultDeps: ProviderCostsDeps = {
  lookup: (generationId) =>
    reconcileCutOffStepCost({
      apiProvider: ApiProvider.OPENROUTER,
      generationId,
      // One call per run; the backoff lives in next_lookup_at.
      delaysMs: [0],
    }),
  sleep: (ms) =>
    new Promise((resolve) => {
      setTimeout(resolve, ms);
    }),
  now: () => Date.now(),
  random: Math.random,
};

type RowUpdate = Partial<
  Pick<
    NewProviderGenerationAttempt,
    | "providerCostUsd"
    | "costSource"
    | "upstreamProvider"
    | "lookupState"
    | "lookupAttempts"
    | "nextLookupAt"
    | "lastLookupFailure"
    | "ledgered"
    | "settledAt"
  >
>;

/** What one lookup result does to a row (pure, tested). */
export function applyLookupResult(
  row: Pick<
    ProviderGenerationAttemptRow,
    "lookupAttempts" | "upstreamProvider"
  >,
  result: CutOffCostResult,
  now: Date,
  random: () => number,
): RowUpdate {
  const lookupAttempts = row.lookupAttempts + 1;
  if (result.kind === "reconciled") {
    return {
      providerCostUsd: result.costUsd,
      costSource: "generation-lookup",
      upstreamProvider: row.upstreamProvider ?? result.upstreamProvider,
      lookupState: "settled",
      lookupAttempts,
      lastLookupFailure: null,
      settledAt: now,
    };
  }
  switch (result.reason) {
    case "lookup-disabled-outside-production":
      return { lookupState: "lookup-disabled", settledAt: now };
    case "no-generation-id":
      return { lookupState: "no-id", settledAt: now };
    case "provider-has-no-cost-lookup":
    case "no-api-key":
      return {
        lookupState: "failed",
        lastLookupFailure: result.reason,
        settledAt: now,
      };
    case "stats-not-ready":
    case "lookup-failed": {
      const delay = PROVIDER_ATTEMPT_RETRY_DELAYS_MS[lookupAttempts - 1];
      const failure =
        result.reason === "stats-not-ready"
          ? "HTTP 404"
          : (result.lastFailure ?? result.reason);
      if (delay === undefined) {
        // 404 on every try: OpenRouter has no billed generation by that id.
        return result.reason === "stats-not-ready"
          ? {
              lookupState: "not-found",
              providerCostUsd: 0,
              costSource: "generation-lookup",
              lookupAttempts,
              lastLookupFailure: failure,
              settledAt: now,
            }
          : {
              lookupState: "failed",
              lookupAttempts,
              lastLookupFailure: failure,
              settledAt: now,
            };
      }
      return {
        lookupAttempts,
        lastLookupFailure: failure,
        nextLookupAt: new Date(
          now.getTime() +
            delay +
            Math.floor(random() * PROVIDER_ATTEMPT_JITTER_MS),
        ),
      };
    }
  }
}

export class ProviderCostsRepository {
  static deps: ProviderCostsDeps = defaultDeps;

  static async settle(
    data: ProviderCostsPostRequestOutput,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<ProviderCostsPostResponseOutput>> {
    const deps = ProviderCostsRepository.deps;
    const startTime = deps.now();
    try {
      const rows = await ProviderCostsRepository.claimDue(
        data.batchSize,
        data.dryRun,
        new Date(startTime),
      );
      const ledgeredIds = await ProviderCostsRepository.findLedgeredIds(rows);

      let settled = 0;
      let lookedUp = 0;
      let retrying = 0;
      let notFound = 0;
      let failed = 0;
      let ledgered = 0;
      let absorbedCostUsd = 0;
      const failures = new Set<string>();

      for (const row of rows) {
        const isLedgered =
          row.generationId !== null && ledgeredIds.has(row.generationId);
        let update: RowUpdate;
        if (row.providerCostUsd !== null || row.generationId === null) {
          update = {
            lookupState: row.generationId === null ? "no-id" : "settled",
            settledAt: new Date(deps.now()),
          };
        } else if (data.dryRun) {
          continue;
        } else {
          if (lookedUp > 0) {
            await deps.sleep(PROVIDER_ATTEMPT_LOOKUP_GAP_MS);
          }
          lookedUp += 1;
          const result = await deps.lookup(row.generationId);
          update = applyLookupResult(
            row,
            result,
            new Date(deps.now()),
            deps.random,
          );
        }
        update.ledgered = row.generationId === null ? null : isLedgered;

        const finalState = update.lookupState ?? row.lookupState;
        const cost = update.providerCostUsd ?? row.providerCostUsd;
        if (finalState === "settled") {
          settled += 1;
        } else if (finalState === "not-found") {
          notFound += 1;
        } else if (finalState === "failed") {
          failed += 1;
          failures.add(update.lastLookupFailure ?? "unknown");
        } else if (finalState === "pending") {
          retrying += 1;
        }
        if (isLedgered) {
          ledgered += 1;
        } else if (finalState === "settled" && cost !== null) {
          absorbedCostUsd += cost;
        }
        if (data.dryRun) {
          continue;
        }
        await db
          .update(providerGenerationAttempts)
          .set(update)
          .where(eq(providerGenerationAttempts.id, row.id));
      }

      if (absorbedCostUsd > 0) {
        logger.info(
          "[ProviderCosts] OpenRouter generations billed outside the ledger",
          {
            absorbedCostUsd: Math.round(absorbedCostUsd * 1e6) / 1e6,
            rows: rows.length,
            ledgered,
            notFound,
          },
        );
      }
      if (failed > 0) {
        logger.error("[ProviderCosts] Generation cost lookups gave up", {
          failed,
          failures: [...failures].join(","),
        });
      }

      return success({
        claimed: rows.length,
        settled,
        lookedUp,
        retrying,
        notFound,
        failed,
        ledgered,
        absorbedCostUsd: Math.round(absorbedCostUsd * 1e6) / 1e6,
        executionTimeMs: deps.now() - startTime,
      });
    } catch (error) {
      logger.error("[ProviderCosts] Settling generation attempts failed", {
        error: parseError(error).message,
      });
      const { t } = scopedTranslation.scopedT(locale);
      return fail({
        message: t("errors.failed", { error: parseError(error).message }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Due pending rows, oldest first. Claimed by pushing next_lookup_at out by
   * a lease, so the other HA node's run skips them (SKIP LOCKED + lease).
   */
  private static async claimDue(
    batchSize: number,
    dryRun: boolean,
    now: Date,
  ): Promise<ProviderGenerationAttemptRow[]> {
    const due = and(
      eq(providerGenerationAttempts.lookupState, "pending"),
      lte(providerGenerationAttempts.nextLookupAt, now),
    );
    if (dryRun) {
      return db
        .select()
        .from(providerGenerationAttempts)
        .where(due)
        .orderBy(asc(providerGenerationAttempts.nextLookupAt))
        .limit(batchSize);
    }
    return db.transaction(async (tx) => {
      const rows = await tx
        .select()
        .from(providerGenerationAttempts)
        .where(due)
        .orderBy(asc(providerGenerationAttempts.nextLookupAt))
        .limit(batchSize)
        .for("update", { skipLocked: true });
      if (rows.length > 0) {
        await tx
          .update(providerGenerationAttempts)
          .set({ nextLookupAt: new Date(now.getTime() + CLAIM_LEASE_MS) })
          .where(
            inArray(
              providerGenerationAttempts.id,
              rows.map((row) => row.id),
            ),
          );
      }
      return rows;
    });
  }

  /** Generation ids of `rows` that a usage ledger row carries. */
  private static async findLedgeredIds(
    rows: readonly ProviderGenerationAttemptRow[],
  ): Promise<Set<string>> {
    const ids = [
      ...new Set(
        rows
          .map((row) => row.generationId)
          .filter((id): id is string => id !== null),
      ),
    ];
    if (ids.length === 0) {
      return new Set();
    }
    const earliest = Math.min(...rows.map((row) => row.startedAt.getTime()));
    const idArray = sql`array[${sql.join(
      ids.map((id) => sql`${id}`),
      sql`, `,
    )}]::text[]`;
    const matches = await db
      .select({
        providerJobId: creditTransactions.providerJobId,
        providerJobIds: sql<
          string[] | null
        >`${creditTransactions.metadata}->'providerJobIds'`,
      })
      .from(creditTransactions)
      .where(
        and(
          eq(creditTransactions.type, CreditTransactionType.USAGE),
          gte(
            creditTransactions.createdAt,
            new Date(earliest - LEDGER_LOOKBACK_MS),
          ),
          or(
            inArray(creditTransactions.providerJobId, ids),
            sql`(${creditTransactions.metadata}->'providerJobIds') ?| ${idArray}`,
          ),
        ),
      );
    const wanted = new Set(ids);
    const found = new Set<string>();
    for (const match of matches) {
      for (const id of [match.providerJobId, ...(match.providerJobIds ?? [])]) {
        if (id && wanted.has(id)) {
          found.add(id);
        }
      }
    }
    return found;
  }
}
