import type { CountryLanguage } from "../../../core/i18n/core/config";
import type { SenseMetricContext } from "../../../dataflow/views/contracts/schema";
import { senseDelta } from "../../../dataflow/views/query/window";
import { formatAnalyticsValue } from "../../analytics/format";
import { scopedTranslation } from "../../analytics/i18n";

/** Use only periods covered by the same count source for a comparison. */
export function formatSenseCountAnswer({
  metric,
  label,
  current,
  previous,
  context,
  locale,
}: {
  metric: string;
  label: string;
  current: number;
  previous?: number | null;
  context: SenseMetricContext;
  locale: CountryLanguage;
}): string | undefined {
  const coverage = context.coverage[metric];
  if (
    coverage?.state !== "ready" ||
    !Number.isSafeInteger(current) ||
    current < 0
  ) {
    return undefined;
  }

  const comparable =
    previous !== undefined &&
    previous !== null &&
    Number.isSafeInteger(previous) &&
    previous >= 0 &&
    context.comparison.kind === "period" &&
    coverage.coveredFrom !== null &&
    Date.parse(coverage.coveredFrom) <=
      Date.parse(context.comparison.range.from);
  const { absolute } = senseDelta(current, comparable ? previous : null);
  const { t } = scopedTranslation.scopedT(locale);
  const values = { label, count: formatAnalyticsValue(current, { locale }) };
  if (absolute === null) {
    return t("analytics.answer.current", values);
  }
  if (absolute === 0) {
    return t("analytics.answer.steady", values);
  }
  return t(absolute > 0 ? "analytics.answer.up" : "analytics.answer.down", {
    ...values,
    change: formatAnalyticsValue(Math.abs(absolute), { locale }),
  });
}
