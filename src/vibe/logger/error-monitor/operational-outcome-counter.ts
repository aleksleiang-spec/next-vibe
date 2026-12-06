import "server-only";

import { sql } from "drizzle-orm";

import { defaultLocale } from "../../core/i18n/core/config";
import { parseError } from "../../core/utils/parse-error";
import { persistErrorLog } from "../db-persist";
import type { OperationalOutcomeName } from "../operational-outcomes";
import { operationalOutcomeHourly } from "./db";

export const OUTCOME_HOUR_MS = 60 * 60 * 1_000;

export async function recordOperationalOutcome(
  outcome: OperationalOutcomeName,
  occurrences: number,
  at = Date.now(),
): Promise<void> {
  try {
    const { db } = await import("../../database");
    const hour = new Date(Math.floor(at / OUTCOME_HOUR_MS) * OUTCOME_HOUR_MS);
    await db
      .insert(operationalOutcomeHourly)
      .values({ hour, outcome, occurrences })
      .onConflictDoUpdate({
        target: [
          operationalOutcomeHourly.hour,
          operationalOutcomeHourly.outcome,
        ],
        set: {
          occurrences: sql`${operationalOutcomeHourly.occurrences} + excluded.occurrences`,
        },
      });
  } catch (error) {
    persistErrorLog(
      "error",
      "Operational outcome counter write failed",
      parseError(error),
      [{ outcome }],
      defaultLocale,
    );
  }
}
