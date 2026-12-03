import {
  matchesUiActionEvaluation,
  matchesUiActionResult,
  type UiActionEvaluation,
  type UiActionRequest,
  type UiActionResult,
} from "../../../core/definition/ui-action-result";
import { toIntlLocale } from "../../../core/i18n/core/language-utils";
import type { CountryLanguage } from "../../../core/i18n/core/config";

export type ActionReview = UiActionRequest & {
  quoteId: string;
  effects: UiActionResult["effects"];
};

export type EvaluationState =
  | { kind: "review"; review: ActionReview }
  | { kind: "ineligible"; reason: string }
  | { kind: "result"; result: UiActionResult }
  | { kind: "invalid" };

export function resolveActionEvaluation(
  request: UiActionRequest,
  evaluation: UiActionEvaluation,
): EvaluationState {
  if (!matchesUiActionEvaluation(request, evaluation)) {
    return { kind: "invalid" };
  }
  const { outcome } = evaluation;
  switch (outcome.status) {
    case "ineligible":
      return { kind: "ineligible", reason: outcome.reason };
    case "consumed":
      return { kind: "result", result: outcome.result };
    case "eligible":
      return {
        kind: "review",
        review: { ...request, quoteId: outcome.quoteId, effects: outcome.effects },
      };
  }
}

export function resolveActionResult(
  review: ActionReview,
  result: UiActionResult,
): UiActionResult | undefined {
  if (!matchesUiActionResult(review, result)) {
    return undefined;
  }
  return result;
}

/** Format the validated decimal string without a floating-point conversion. */
export function formatActionAmount(
  value: string,
  unit: UiActionResult["effects"][number]["unit"],
  locale: CountryLanguage,
): string {
  const formatter = new Intl.NumberFormat(toIntlLocale(locale), {
    maximumFractionDigits: 0,
  });
  const negative = value.startsWith("-");
  const unsigned = negative ? value.slice(1) : value;
  const precision = unit.kind === "money" ? unit.precision : 0;
  const padded = unsigned.padStart(precision + 1, "0");
  const decimal =
    unit.kind === "money" && unit.scale === "minor" && precision > 0
      ? `${padded.slice(0, -precision)}.${padded.slice(-precision)}`
      : unsigned;
  const [whole = "0", fraction = ""] = decimal.split(".");
  const integer = formatter.format(BigInt(whole));
  const digits = fraction.padEnd(precision, "0");
  const fractionSeparator = new Intl.NumberFormat(toIntlLocale(locale))
    .formatToParts(1.1)
    .find(({ type }) => type === "decimal")?.value;
  const amount = `${negative ? "−" : ""}${integer}${digits ? `${fractionSeparator ?? "."}${[...digits].map((digit) => formatter.format(Number(digit))).join("")}` : ""}`;
  return unit.kind === "money" ? `${unit.currency} ${amount}` : amount;
}
