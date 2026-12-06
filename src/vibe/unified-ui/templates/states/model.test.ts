import { expect, test } from "bun:test";

import users from "@/users/user/[id]/definition";

import {
  ErrorResponseTypes,
  fail,
  success,
} from "../../../core/route/response.schema";
import { scopedTranslation } from "./i18n";
import { needsEndpointArgument, readLegacyQueueFacts } from "./legacy-facts";
import {
  readCollectionFacts,
  readSenseFreshness,
  resolveToolPageState,
} from "./model";

const { t } = scopedTranslation.scopedT("en-US");

test("moves a cold read through loading, failure, retry and success", () => {
  const response = fail({
    message: t("failed"),
    errorType: ErrorResponseTypes.INTERNAL_ERROR,
  });
  expect(resolveToolPageState({ pending: true })).toEqual({ kind: "loading" });
  expect(resolveToolPageState({ response }).kind).toBe("failed");
  expect(resolveToolPageState({ response, pending: true }).kind).toBe(
    "loading",
  );
  expect(resolveToolPageState({ response: success({}) }).kind).toBe("ready");
});

test("denied and missing responses suppress cached records, errors and freshness details", () => {
  for (const errorType of [
    ErrorResponseTypes.UNAUTHORIZED,
    ErrorResponseTypes.FORBIDDEN,
    ErrorResponseTypes.NOT_FOUND,
  ]) {
    expect(
      resolveToolPageState({
        response: fail({ message: t("failed"), errorType }),
        pending: true,
        hasCachedData: true,
        cachedAt: 123,
        sources: [{ id: "private-source", state: "stale" }],
      }),
    ).toEqual({ kind: "unavailable" });
  }
});

test("recognizes missing route input and uses the existing record picker state", () => {
  const id = "01701aee-42f3-4ea6-9965-182412ffc3ff";
  expect(needsEndpointArgument(users.GET, {}, {})).toBe(true);
  expect(needsEndpointArgument(users.GET, { id }, {})).toBe(false);
  expect(needsEndpointArgument(users.GET, {}, { id })).toBe(false);
  expect(
    resolveToolPageState({
      missingArgument: true,
      pending: true,
    }),
  ).toEqual({ kind: "missing-argument" });
});

test("keeps freshness alongside the current collection or queue state", () => {
  const response = success({});
  const sources = readSenseFreshness({
    sense: {
      context: {
        coverage: {
          payments: { state: "stale", watermark: null, coveredFrom: null },
        },
      },
    },
  });
  expect(sources).toHaveLength(1);
  expect(
    resolveToolPageState({
      response,
      sources,
      empty: { kind: "collection", total: 0, filtered: true },
    }),
  ).toEqual({ kind: "stale", sources, empty: { kind: "filtered-empty" } });
  expect(resolveToolPageState({ response, sources, empty: { kind: "queue", count: 0 } })).toEqual({
    kind: "stale",
    sources,
    empty: { kind: "queue-zero" },
  });
});

test("distinguishes confirmed empty collections, filtered results and scoped queues", () => {
  const noRows = { rows: [] };
  const collectionResponse = success(noRows);
  expect(readCollectionFacts(noRows)).toBeUndefined();
  expect(resolveToolPageState({ response: collectionResponse }).kind).toBe(
    "ready",
  );
  expect(
    resolveToolPageState({
      response: collectionResponse,
      empty: readCollectionFacts({ totalCount: 0, hasFilters: false }),
    }).kind,
  ).toBe("first-run");
  expect(
    resolveToolPageState({
      response: collectionResponse,
      empty: readCollectionFacts({ totalCount: 0, hasFilters: true }),
    }).kind,
  ).toBe("filtered-empty");
  expect(
    resolveToolPageState({
      response: collectionResponse,
      empty: readCollectionFacts({ totalCount: 3, hasFilters: true }),
    }).kind,
  ).toBe("ready");

  const path = ["messenger", "system-mailbox", "bills"];
  const noReviews = { reviews: [] };
  const response = success(noReviews);
  expect(readLegacyQueueFacts(path, {}, noReviews)).toBeUndefined();
  expect(
    resolveToolPageState({
      response,
      empty: readLegacyQueueFacts(
        path,
        { companyId: "01701aee-42f3-4ea6-9965-182412ffc3ff" },
        noReviews,
      ),
    }).kind,
  ).toBe("queue-zero");
});

test("keeps supplied cache timestamps and never substitutes a time for a missing watermark", () => {
  const response = success({});
  expect(
    resolveToolPageState({
      response,
      readFailed: true,
      hasCachedData: true,
      cachedAt: 123,
    }),
  ).toEqual({ kind: "failed", hasCachedData: true, cachedAt: 123 });
  const watermark = "2026-12-03T08:30:00Z";
  const sources = readSenseFreshness({
    sense: {
      context: {
        coverage: {
          "source-a": { state: "stale", watermark, coveredFrom: null },
          "source-b": {
            state: "partial",
            watermark: null,
            coveredFrom: watermark,
          },
          "source-c": { state: "ready", watermark: null, coveredFrom: null },
        },
      },
    },
  });
  expect(sources).toEqual([
    { id: "source-a", state: "stale", asOf: watermark },
    { id: "source-b", state: "partial", asOf: undefined },
  ]);
  expect(resolveToolPageState({ response, sources })).toEqual({
    kind: "stale",
    sources,
  });
  expect(readSenseFreshness({ updatedAt: watermark })).toEqual([]);
});
