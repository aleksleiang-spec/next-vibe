import { expect, it } from "bun:test";

import { selectFetchUrlContent, truncateFetchUrlContent } from "./content-preview";

it("keeps a content preview valid JSONB when a cut bisects an emoji", () => {
  const middle = truncateFetchUrlContent("😀" + "x".repeat(12_000));
  const matched = selectFetchUrlContent("x".repeat(11_999) + "😀", "x");

  expect(middle.truncated).toBe(true);
  expect(matched.truncated).toBe(true);
  expect(middle.content.isWellFormed()).toBe(true);
  expect(matched.content.isWellFormed()).toBe(true);
});
