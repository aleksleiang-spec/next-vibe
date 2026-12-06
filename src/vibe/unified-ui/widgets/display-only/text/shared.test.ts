import { expect, test } from "bun:test";

import { FieldDataType } from "../../../../core/definition/enums";
import { extractTextData, formatIfDate } from "./shared";

test("localizes numbers without rounding and keeps false distinct from absence", () => {
  const identity = (value: string): string => value;
  expect(extractTextData(1234.123456, identity, "de-DE")?.text).toBe(
    "1.234,123456",
  );
  expect(extractTextData(0, identity, "de-DE")?.text).toBe("0");
  expect(extractTextData(false, identity, "de-DE")?.text).toBe("false");
  expect(extractTextData("", identity, "de-DE")?.text).toBe("");
  expect(extractTextData(undefined, identity, "de-DE")).toBeNull();
  expect(
    extractTextData({ text: "Note", total: 0 }, identity, "de-DE")?.text,
  ).toBe(JSON.stringify({ text: "Note", total: 0 }, null, 2));
});

test("keeps ISO calendar days stable and leaves ambiguous legacy values untouched", () => {
  expect(formatIfDate("2026-12-03", FieldDataType.DATE, "en-US")).toBe(
    "Dec 03, 2026",
  );
  expect(formatIfDate("2026-02-31", FieldDataType.DATE, "en-US")).toBeNull();
  expect(formatIfDate(20261203, FieldDataType.DATE, "en-US")).toBeNull();
  expect(formatIfDate("03/12/2026", FieldDataType.DATE, "en-US")).toBeNull();
  expect(
    formatIfDate("2026-12-03T00:30:00Z", FieldDataType.DATETIME, "en-US"),
  ).toBe(
    new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date("2026-12-03T00:30:00Z")),
  );
});
