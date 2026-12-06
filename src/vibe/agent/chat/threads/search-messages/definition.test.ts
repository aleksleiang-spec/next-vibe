import { expect, test } from "bun:test";
import { parseSearchParams } from "next-vibe/core/route/next-request-parser";

import definition from "./definition";

const { requestSchema } = definition.GET;

test("accepts a message search without filters and coerces dotted pagination", () => {
  const query = parseSearchParams(
    new URLSearchParams("query=fixture&pagination.page=2&pagination.limit=25"),
    requestSchema,
  );
  expect(requestSchema.parse(query)).toEqual({
    query: "fixture",
    pagination: { page: 2, limit: 25 },
  });
  expect(requestSchema.parse({ query: "fixture" })).toEqual({
    query: "fixture",
  });
});

test("rejects malformed filters and fractional database offsets or limits", () => {
  expect(
    requestSchema.safeParse({ query: "fixture", filters: "invalid" }).success,
  ).toBe(false);
  expect(
    requestSchema.safeParse({ query: "fixture", pagination: { page: "1.5" } })
      .success,
  ).toBe(false);
  expect(
    requestSchema.safeParse({ query: "fixture", pagination: { limit: "2.5" } })
      .success,
  ).toBe(false);
});
