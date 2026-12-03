import { expect, test } from "bun:test";

import { Methods } from "./enums";
import {
  matchesUiAction,
  matchesUiActionEvaluation,
  matchesUiActionResult,
  type UiActionEvaluation,
  uiActionEvaluationSchema,
  type UiActionResult,
  uiActionResultSchema,
} from "./ui-action-result";

const scope = {
  kind: "self",
  instanceId: "atlas",
  userId: "viewer-a",
} satisfies UiActionResult["selection"]["scope"];
const result = {
  version: 1,
  action: { method: Methods.DELETE, path: ["api-keys", "[id]"] },
  selection: {
    scope,
    requestRevision: "review-a",
    records: [{ recordOf: "apiKey", id: "key-a" }],
  },
  quoteId: "quote-a",
  receipt: { recordOf: "apiKeyRevocation", id: "revocation-a" },
  disposition: "committed",
  changedRecords: [{ recordOf: "apiKey", id: "key-a", change: "updated" }],
  references: [{ recordOf: "apiKeyRevocation", id: "revocation-a" }],
  effects: [],
  remainingWork: [
    {
      id: "active-keys",
      count: 3,
      destination: {
        endpoint: { method: Methods.GET, path: ["api-keys"] },
        scope,
        viewId: "active",
      },
    },
  ],
  nextDestination: {
    endpoint: { method: Methods.GET, path: ["api-keys"] },
    scope,
  },
} satisfies UiActionResult;

test("round-trips a committed receipt and reopens it after its quote is consumed", () => {
  const evaluation = {
    version: 1,
    action: result.action,
    selection: result.selection,
    outcome: { status: "consumed", result },
  } satisfies UiActionEvaluation;
  expect(
    uiActionResultSchema.safeParse(JSON.parse(JSON.stringify(result))).data,
  ).toEqual(result);
  expect(
    uiActionEvaluationSchema.safeParse(JSON.parse(JSON.stringify(evaluation)))
      .data,
  ).toEqual(evaluation);
  const anotherKey = {
    ...evaluation,
    selection: {
      ...result.selection,
      records: [{ recordOf: "apiKey", id: "key-b" }],
    },
  };
  expect(matchesUiAction(evaluation, anotherKey)).toBe(false);
  expect(uiActionEvaluationSchema.safeParse(anotherKey).success).toBe(false);
  expect(matchesUiActionEvaluation(result, evaluation)).toBe(true);
  const differentQuote = { ...result, quoteId: "quote-b" };
  expect(matchesUiActionEvaluation(differentQuote, evaluation)).toBe(false);
  expect(matchesUiActionResult(differentQuote, result)).toBe(false);
  expect(
    matchesUiActionEvaluation({ ...result, quoteId: undefined }, evaluation),
  ).toBe(false);
  expect(
    uiActionEvaluationSchema.safeParse({
      ...evaluation,
      outcome: {
        status: "consumed",
        result: { ...result, quoteId: undefined },
      },
    }).success,
  ).toBe(false);
});

test("rejects a receipt destination whose record was deleted even if it is in the selection", () => {
  const record = { recordOf: "apiKey", id: "key-a" };
  const destination = { ...result.nextDestination, record };
  const deletion = {
    ...result,
    changedRecords: [{ ...record, change: "deleted" }],
  };
  expect(uiActionResultSchema.safeParse(deletion).success).toBe(true);
  expect(
    uiActionResultSchema.safeParse({
      ...deletion,
      nextDestination: destination,
    }).success,
  ).toBe(false);
  expect(
    uiActionResultSchema.safeParse({
      ...deletion,
      remainingWork: [{ id: "work", count: 1, destination }],
    }).success,
  ).toBe(false);
});

test("rejects raw input, secrets, wrong viewer destinations and numeric money", () => {
  expect(
    uiActionResultSchema.safeParse({
      ...result,
      rawRequest: { apiKey: "test-only" },
    }).success,
  ).toBe(false);
  expect(
    uiActionResultSchema.safeParse({
      ...result,
      receipt: { ...result.receipt, secret: "test-only" },
    }).success,
  ).toBe(false);
  expect(
    uiActionResultSchema.safeParse({
      ...result,
      nextDestination: {
        ...result.nextDestination,
        scope: { ...scope, userId: "viewer-b" },
      },
    }).success,
  ).toBe(false);
  expect(
    uiActionResultSchema.safeParse({
      ...result,
      nextDestination: {
        ...result.nextDestination,
        record: { recordOf: "apiKey", id: "key-b" },
      },
    }).success,
  ).toBe(false);
  expect(
    uiActionResultSchema.safeParse({
      ...result,
      effects: [
        {
          account: "cash",
          unit: {
            kind: "money",
            currency: "USD",
            precision: 2,
            scale: "decimal",
          },
          delta: 40.1,
        },
      ],
    }).success,
  ).toBe(false);
});

test("eligible review requires a server quote reference and preserves exact separate currency effects", () => {
  const evaluation = {
    version: 1,
    action: { method: Methods.POST, path: ["checkout", "confirm"] },
    selection: result.selection,
    outcome: {
      status: "eligible",
      quoteId: "quote-a",
      effects: [
        {
          account: "cash",
          unit: {
            kind: "money",
            currency: "USD",
            precision: 2,
            scale: "decimal",
          },
          delta: "40.10",
        },
        {
          account: "cash",
          unit: {
            kind: "money",
            currency: "EUR",
            precision: 2,
            scale: "minor",
          },
          delta: "-1200",
        },
        {
          account: "credits",
          unit: { kind: "count" },
          delta: "500",
          balanceAfter: "5465.25",
        },
      ],
    },
  } satisfies UiActionEvaluation;
  expect(uiActionEvaluationSchema.safeParse(evaluation).data).toEqual(
    evaluation,
  );
  expect(
    uiActionEvaluationSchema.safeParse({
      ...evaluation,
      outcome: { ...evaluation.outcome, quoteId: undefined },
    }).success,
  ).toBe(false);
  const currentRequest = {
    action: evaluation.action,
    selection: { ...evaluation.selection, requestRevision: "review-b" },
  };
  expect(matchesUiActionEvaluation(currentRequest, evaluation)).toBe(false);
  expect(
    matchesUiActionEvaluation(
      { ...evaluation, quoteId: "quote-b" },
      evaluation,
    ),
  ).toBe(false);
  expect(
    uiActionEvaluationSchema.safeParse({
      ...evaluation,
      selection: { ...evaluation.selection, requestRevision: undefined },
    }).success,
  ).toBe(false);
  expect(
    matchesUiActionEvaluation(
      { ...currentRequest, selection: evaluation.selection },
      evaluation,
    ),
  ).toBe(true);
});
