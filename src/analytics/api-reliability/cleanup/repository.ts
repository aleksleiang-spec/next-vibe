/**
 * Deletes /v1 outcome rows older than V1_OUTCOME_RETENTION_DAYS in batches,
 * so one run never holds a long lock or streams one huge transaction to the
 * replica.
 */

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

import { V1_OUTCOME_RETENTION_DAYS } from "@/v1/request-outcomes/constants";
import { v1RequestOutcomes } from "@/v1/request-outcomes/db";

import { scopedTranslation } from "../i18n";
import type { ApiReliabilityCleanupResponse } from "./definition";

const DAY_MS = 24 * 60 * 60 * 1000;
const BATCH_SIZE = 20_000;
/** Upper bound per run; the next run continues. */
const MAX_BATCHES = 50;

export class ApiReliabilityCleanupRepository {
  static async cleanup(
    locale: CountryLanguage,
    logger: EndpointLogger,
    now: Date = new Date(),
  ): Promise<ResponseType<ApiReliabilityCleanupResponse>> {
    const cutoff = new Date(now.getTime() - V1_OUTCOME_RETENTION_DAYS * DAY_MS);
    try {
      let deleted = 0;
      for (let batch = 0; batch < MAX_BATCHES; batch++) {
        const rows = await db
          .delete(v1RequestOutcomes)
          .where(
            sql`${v1RequestOutcomes.id} in (${db
              .select({ id: v1RequestOutcomes.id })
              .from(v1RequestOutcomes)
              .where(lt(v1RequestOutcomes.createdAt, cutoff))
              .limit(BATCH_SIZE)})`,
          )
          .returning({ id: v1RequestOutcomes.id });
        deleted += rows.length;
        if (rows.length < BATCH_SIZE) {
          break;
        }
      }
      if (deleted > 0) {
        logger.info("[v1] Deleted old request outcome rows", {
          deleted,
          cutoff: cutoff.toISOString(),
        });
      }
      return success({ deleted, retentionDays: V1_OUTCOME_RETENTION_DAYS });
    } catch (error) {
      logger.error("[v1] Request outcome cleanup failed", parseError(error));
      const { t } = scopedTranslation.scopedT(locale);
      return fail({
        message: t("errors.server.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
