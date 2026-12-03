import { expect, test } from "bun:test";

import { Methods } from "../../../core/definition/enums";
import type { UiActionEvaluation, UiActionRequest, UiActionResult } from "../../../core/definition/ui-action-result";
import { formatActionAmount, resolveActionEvaluation, resolveActionResult } from "./model";

const key = { recordOf: "apiKey", id: "key-a" };
const request = {
  action: { method: Methods.DELETE, path: ["api-keys", "[id]"] },
  selection: {
    scope: { kind: "self", instanceId: "atlas", userId: "customer-a" },
    records: [key],
    requestRevision: "revision-a",
  },
  quoteId: "quote-a",
} satisfies UiActionRequest & { quoteId: string };
const eligible = {
  version: 1,
  action: request.action,
  selection: request.selection,
  outcome: { status: "eligible", quoteId: request.quoteId, effects: [] },
} satisfies UiActionEvaluation;
const result = {
  version: 1,
  ...request,
  disposition: "committed",
  receipt: key,
  changedRecords: [{ ...key, change: "updated" }],
  references: [key],
  effects: [],
  remainingWork: [],
  nextDestination: {
    endpoint: { method: Methods.GET, path: ["api-keys"] },
    scope: request.selection.scope,
  },
} satisfies UiActionResult & { quoteId: string };

test("only the chosen key and current request revision reach confirmation", () => {
  const review = resolveActionEvaluation(request, eligible);
  expect(review.kind).toBe("review");
  if (review.kind !== "review") {
    return;
  }
  expect(resolveActionResult(review.review, result)).toEqual(result);
  expect(resolveActionResult(review.review, { ...result, quoteId: "other-quote" })).toBeUndefined();
  expect(resolveActionResult(review.review, {
    ...result,
    selection: { ...result.selection, records: [{ ...key, id: "key-b" }] },
  })).toBeUndefined();
  expect(resolveActionEvaluation(request, {
    ...eligible,
    selection: { ...eligible.selection, requestRevision: "old-revision" },
  })).toEqual({ kind: "invalid" });
  expect(resolveActionEvaluation(request, {
    ...eligible,
    outcome: { status: "ineligible", reason: "keyUnavailable" },
  })).toEqual({ kind: "ineligible", reason: "keyUnavailable" });
});

test("a consumed quote restores the same public receipt without offering confirmation", () => {
  const recovered = { ...result, disposition: "already-committed" } satisfies UiActionResult;
  const evaluation = {
    ...eligible,
    outcome: { status: "consumed", result: recovered },
  } satisfies UiActionEvaluation;
  expect(resolveActionEvaluation(request, evaluation)).toEqual({ kind: "result", result: recovered });
  expect(resolveActionEvaluation({ ...request, quoteId: undefined }, evaluation)).toEqual({ kind: "invalid" });
});

test("formats each reviewed currency and preserves decimal and minor-unit precision", () => {
  expect(formatActionAmount("900719925474099301", {
    kind: "money", currency: "USD", precision: 2, scale: "minor",
  }, "en-US")).toBe("USD 9,007,199,254,740,993.01");
  expect(formatActionAmount("-40.10", {
    kind: "money", currency: "EUR", precision: 2, scale: "decimal",
  }, "en-US")).toBe("EUR −40.10");
});
