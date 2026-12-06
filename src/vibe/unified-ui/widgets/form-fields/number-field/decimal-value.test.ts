import { expect, test } from "bun:test";

import { decimalInputText, parseDecimalInput } from "./decimal-value";

test("edits localized percentages as percentage points and keeps the API fraction", () => {
  expect(decimalInputText(0.055, "sk-SK", "percent", false)).toBe("5,5");
  expect(parseDecimalInput("5,5", "sk-SK", "percent")).toBe(0.055);
  expect(parseDecimalInput("8.25", "en-US", "percent")).toBe(0.0825);
  expect(parseDecimalInput("0", "de-DE", "percent")).toBe(0);
  expect(parseDecimalInput("100", "sk-SK", "percent")).toBe(1);
});

test("shows cents at rest and retains precision on focus", () => {
  expect(decimalInputText(12.3456, "sk-SK", "money", false)).toBe("12,35");
  expect(decimalInputText(12.3456, "sk-SK", "money", true)).toBe("12,3456");
  expect(parseDecimalInput("12,3456", "sk-SK", "money")).toBe(12.3456);
  expect(parseDecimalInput("", "en-US", "quantity")).toBeNaN();
  expect(parseDecimalInput("1,2.3", "de-DE", "money")).toBeNaN();
});

test("accepts only the viewer's grouping and decimal syntax", () => {
  expect(parseDecimalInput("-12.345,67", "de-DE", "money")).toBe(-12345.67);
  expect(parseDecimalInput("12\u202f345,67", "fr-FR", "quantity")).toBe(
    12345.67,
  );
  expect(parseDecimalInput("12,34,567.89", "hi-IN", "quantity")).toBe(
    1234567.89,
  );
  expect(parseDecimalInput("1.234,56", "en-US", "quantity")).toBeNaN();
  expect(parseDecimalInput("12.34,56", "de-DE", "quantity")).toBeNaN();
  expect(parseDecimalInput("1,234,567.89", "hi-IN", "quantity")).toBeNaN();
});

test("round-trips the exact edit value and retains legacy decimal strings", () => {
  for (const value of [-12.3456789012345, 0.0000000123456789, 0]) {
    const text = decimalInputText(value, "de-DE", "money", true, "KWD");
    expect(parseDecimalInput(text, "de-DE", "money")).toBe(value);
  }
  expect(decimalInputText(12.3456, "de-DE", "money", false, "KWD")).toBe(
    "12,346",
  );
  expect(decimalInputText("12.3456", "de-DE", "money", false, "KWD")).toBe(
    "12.3456",
  );
});
