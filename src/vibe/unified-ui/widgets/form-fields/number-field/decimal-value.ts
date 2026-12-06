import type { CountryLanguage } from "../../../../core/i18n/core/config";
import { exactNumberFormat } from "../../../_shared/format-number";

export type DecimalPresentation = "quantity" | "money" | "percent";

export function decimalInputText(
  value: number | string | null | undefined,
  locale: CountryLanguage,
  presentation: DecimalPresentation,
  editing: boolean,
  currency?: string | null,
): string {
  if (typeof value === "string") {
    return value;
  }
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return "";
  }
  if (presentation === "money" && !editing) {
    // Keep the existing two-place display for older callers without a currency.
    // The edit view always exposes the full stored number.
    const digits =
      currency && /^[a-z]{3}$/i.test(currency)
        ? new Intl.NumberFormat(locale, {
            style: "currency",
            currency,
          }).resolvedOptions().maximumFractionDigits
        : 2;
    return new Intl.NumberFormat(locale, {
      useGrouping: false,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(value);
  }
  const formatter = exactNumberFormat(locale, {
    useGrouping: false,
    style: presentation === "percent" ? "percent" : "decimal",
  });
  return formatter
    .formatToParts(value)
    .filter(({ type }) => type !== "percentSign" && type !== "literal")
    .map(({ value: part }) => part)
    .join("");
}

export function parseDecimalInput(
  text: string,
  locale: CountryLanguage,
  presentation: DecimalPresentation,
): number {
  const formatter = new Intl.NumberFormat(locale);
  const parts = formatter.formatToParts(-1_234_567.5);
  const separator = parts.find(({ type }) => type === "decimal")?.value ?? ".";
  const group = parts.find(({ type }) => type === "group")?.value;
  const minus = parts.find(({ type }) => type === "minusSign")?.value ?? "-";
  const digits = new Map(
    "0123456789"
      .split("")
      .map((digit) => [formatter.format(Number(digit)), digit]),
  );
  const normalizeDigits = (part: string): string =>
    part.replace(/\p{Decimal_Number}/gu, (digit) => digits.get(digit) ?? digit);
  const input = text.trim().replace(/[\u061c\u200e\u200f]/gu, "");
  const negative = input.startsWith(minus) || input.startsWith("-");
  const unsigned = negative
    ? input.slice(input.startsWith(minus) ? minus.length : 1)
    : input;
  const [whole = "", fraction, ...extra] = unsigned.split(separator);
  const integer = normalizeDigits(group ? whole.split(group).join("") : whole);
  const decimals = normalizeDigits(fraction ?? "");
  if (
    extra.length > 0 ||
    !/^\d*$/u.test(integer) ||
    !/^\d*$/u.test(decimals) ||
    !(integer || decimals)
  ) {
    return Number.NaN;
  }
  if (
    group &&
    whole.includes(group) &&
    (!integer ||
      normalizeDigits(formatter.format(BigInt(integer))) !==
        normalizeDigits(whole))
  ) {
    return Number.NaN;
  }
  const decimal = `${negative ? "-" : ""}${integer || "0"}.${decimals}`;
  const value = Number(presentation === "percent" ? `${decimal}e-2` : decimal);
  return Number.isFinite(value) ? value : Number.NaN;
}
