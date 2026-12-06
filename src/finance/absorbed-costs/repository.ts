/**
 * Absorbed provider cost - Repository
 * Reads provider_generation_attempts (via provider-costs/absorbed) for the
 * last `days` UTC days, today included, and shapes per day + provider and
 * per model rows. Read-only.
 */

import "server-only";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import type { EndpointLogger } from "next-vibe/logger/types";

import {
  type AbsorbedCostGroup,
  absorbedCostGroups,
} from "@/vibe/agent/ai-stream/provider-costs/absorbed";

import { FINANCE_CONFIG } from "../config";
import { dayKey, startOfUtcDay } from "../logic";
import { PROVIDER_ADAPTERS } from "../sources/providers";
import type { AbsorbedCostsRequest, AbsorbedCostsResponse } from "./definition";
import { scopedTranslation } from "./i18n";

/** Models listed, biggest absorbed cost first. */
const MAX_MODELS = 20;

function providerLabel(apiProvider: string): string {
  return (
    PROVIDER_ADAPTERS.find((adapter) =>
      adapter.apiProviders.includes(apiProvider),
    )?.label ?? apiProvider
  );
}

const round4 = (value: number): number => Math.round(value * 1e4) / 1e4;

function share(absorbedUsd: number, attemptCostUsd: number): number | null {
  return attemptCostUsd > 0
    ? Math.round((absorbedUsd / attemptCostUsd) * 1000) / 10
    : null;
}

interface Totals {
  absorbedUsd: number;
  attempts: number;
  attemptCostUsd: number;
  unsettledAttempts: number;
}

function add(target: Totals, row: AbsorbedCostGroup): void {
  target.absorbedUsd += row.absorbedUsd;
  target.attempts += row.attempts;
  target.attemptCostUsd += row.attemptCostUsd;
  target.unsettledAttempts += row.unsettledAttempts;
}

const empty = (): Totals => ({
  absorbedUsd: 0,
  attempts: 0,
  attemptCostUsd: 0,
  unsettledAttempts: 0,
});

/** Pure shaping of the grouped rows (tested). */
export function shapeAbsorbedCosts(
  groups: readonly AbsorbedCostGroup[],
  range: { from: Date; to: Date },
): AbsorbedCostsResponse {
  const total = empty();
  const byDay = new Map<
    string,
    Totals & { day: string; apiProvider: string }
  >();
  const byModel = new Map<
    string,
    Totals & { apiProvider: string; modelId: string }
  >();
  for (const row of groups) {
    add(total, row);
    const dayKeyValue = `${row.day}\u0000${row.apiProvider}`;
    const day = byDay.get(dayKeyValue) ?? {
      ...empty(),
      day: row.day,
      apiProvider: row.apiProvider,
    };
    add(day, row);
    byDay.set(dayKeyValue, day);
    if (row.modelId !== null) {
      const modelKey = `${row.apiProvider}\u0000${row.modelId}`;
      const model = byModel.get(modelKey) ?? {
        ...empty(),
        apiProvider: row.apiProvider,
        modelId: row.modelId,
      };
      add(model, row);
      byModel.set(modelKey, model);
    }
  }
  return {
    windowFrom: dayKey(range.from),
    windowTo: dayKey(new Date(range.to.getTime() - 1)),
    totalAbsorbedUsd: round4(total.absorbedUsd),
    totalAttempts: total.attempts,
    sharePct: share(total.absorbedUsd, total.attemptCostUsd),
    unsettledAttempts: total.unsettledAttempts,
    daily: [...byDay.values()]
      // Days with only unchecked attempts are counted in unsettledAttempts.
      .filter((day) => day.attempts > 0)
      .toSorted(
        (a, b) => b.day.localeCompare(a.day) || b.absorbedUsd - a.absorbedUsd,
      )
      .map((day) => ({
        day: day.day,
        apiProvider: day.apiProvider,
        providerLabel: providerLabel(day.apiProvider),
        absorbedUsd: round4(day.absorbedUsd),
        attempts: day.attempts,
        sharePct: share(day.absorbedUsd, day.attemptCostUsd),
        unsettledAttempts: day.unsettledAttempts,
      })),
    models: [...byModel.values()]
      .filter((model) => model.attempts > 0)
      .toSorted((a, b) => b.absorbedUsd - a.absorbedUsd)
      .slice(0, MAX_MODELS)
      .map((model) => ({
        apiProvider: model.apiProvider,
        providerLabel: providerLabel(model.apiProvider),
        modelId: model.modelId,
        absorbedUsd: round4(model.absorbedUsd),
        attempts: model.attempts,
        sharePct: share(model.absorbedUsd, model.attemptCostUsd),
      })),
  };
}

export class AbsorbedCostsRepository {
  static async get(
    data: AbsorbedCostsRequest,
    locale: CountryLanguage,
    logger: EndpointLogger,
    now: Date = new Date(),
  ): Promise<ResponseType<AbsorbedCostsResponse>> {
    const to = new Date(startOfUtcDay(now).getTime() + FINANCE_CONFIG.dayMs);
    const from = new Date(to.getTime() - data.days * FINANCE_CONFIG.dayMs);
    try {
      const groups = await absorbedCostGroups({ from, to });
      return success(shapeAbsorbedCosts(groups, { from, to }));
    } catch (error) {
      logger.error("[Finance] Absorbed provider cost report failed", {
        days: data.days,
        error: parseError(error).message,
      });
      const { t } = scopedTranslation.scopedT(locale);
      return fail({
        message: t("errors.server.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
