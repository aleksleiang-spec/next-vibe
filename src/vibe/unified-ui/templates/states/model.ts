import { z } from "zod";

import type { ResponseType } from "../../../core/route/response.schema";
import { ErrorResponseTypes } from "../../../core/route/response.schema";
import type { WidgetData } from "../../../core/utils/json";
import { senseMetricContextSchema } from "../../../dataflow/views/contracts/schema";
import { canRetryRecordRead } from "../../_shared/admin-record-context";

export type SourceFreshness = {
  id: string;
  label?: string;
  state: "stale" | "partial";
  asOf?: string;
};

/** Counts come from the same authorized read as the presented rows. */
export type EmptyFacts =
  | { kind: "collection"; total: number; filtered: boolean }
  | { kind: "queue"; count: number };

export type ToolPageEmptyState = {
  kind: "first-run" | "filtered-empty" | "queue-zero";
};

export type ToolPageState =
  | { kind: "ready" }
  | { kind: "loading" }
  | { kind: "unavailable" }
  | { kind: "missing-argument" }
  | ToolPageEmptyState
  | { kind: "failed"; hasCachedData: boolean; cachedAt?: number }
  | {
      kind: "stale";
      sources: readonly SourceFreshness[];
      empty?: ToolPageEmptyState;
    };

export function resolveToolPageState({
  response,
  missingArgument,
  pending,
  allowReadRetry = true,
  readFailed,
  hasCachedData,
  cachedAt,
  empty,
  sources = [],
}: {
  response?: ResponseType<WidgetData>;
  missingArgument?: boolean;
  pending?: boolean;
  allowReadRetry?: boolean;
  readFailed?: boolean;
  hasCachedData?: boolean;
  cachedAt?: number;
  empty?: EmptyFacts;
  sources?: readonly SourceFreshness[];
}): ToolPageState {
  const errorType =
    response?.success === false ? response.errorType : undefined;
  const code = errorType?.errorCode;
  if (
    (code === 401 || code === 403 || code === 404) &&
    errorType?.errorKey !== ErrorResponseTypes.CONSENT_REQUIRED.errorKey
  ) {
    return { kind: "unavailable" };
  }
  if (missingArgument) {
    return { kind: "missing-argument" };
  }
  if (pending) {
    return { kind: "loading" };
  }
  if (
    allowReadRetry &&
    (readFailed || (code !== undefined && canRetryRecordRead(code)))
  ) {
    const showCache = hasCachedData === true && response?.success === true;
    return {
      kind: "failed",
      hasCachedData: showCache,
      cachedAt: showCache ? cachedAt : undefined,
    };
  }
  if (response?.success !== true) {
    return { kind: "ready" };
  }
  const emptyState: ToolPageEmptyState | undefined =
    empty?.kind === "queue" && empty.count === 0
      ? { kind: "queue-zero" }
      : empty?.kind === "collection" && empty.total === 0
        ? { kind: empty.filtered ? "filtered-empty" : "first-run" }
        : undefined;
  if (sources.length > 0) {
    return {
      kind: "stale",
      sources,
      ...(emptyState && { empty: emptyState }),
    };
  }
  return emptyState ?? { kind: "ready" };
}

const emptyCollectionSchema = z.object({
  totalCount: z.int().nonnegative(),
  hasFilters: z.boolean(),
});

export function readCollectionFacts(data: WidgetData): EmptyFacts | undefined {
  const facts = emptyCollectionSchema.safeParse(data);
  return facts.success
    ? {
        kind: "collection",
        total: facts.data.totalCount,
        filtered: facts.data.hasFilters,
      }
    : undefined;
}

const senseFreshnessSchema = z.object({
  sense: z.object({
    context: senseMetricContextSchema.pick({ coverage: true }),
  }),
});

export function readSenseFreshness(data: WidgetData): SourceFreshness[] {
  const parsed = senseFreshnessSchema.safeParse(data);
  if (!parsed.success) {
    return [];
  }
  return Object.entries(parsed.data.sense.context.coverage).flatMap(
    ([id, { state, watermark }]): SourceFreshness[] =>
      state === "stale" || state === "partial"
        ? [{ id, state, asOf: watermark ?? undefined }]
        : [],
  );
}
