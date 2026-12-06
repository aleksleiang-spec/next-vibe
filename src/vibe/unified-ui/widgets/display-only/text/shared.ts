/**
 * Text Widget Shared Logic
 * Data extraction and processing for TEXT widget
 * Used by both React and CLI implementations
 */

import { FieldDataType } from "../../../../core/definition/enums";
import type { CountryLanguage } from "../../../../core/i18n/core/config";
import type { TParams } from "../../../../core/i18n/core/static-types";
import type { WidgetData } from "../../../../core/utils/json";
import { formatDocDate } from "../../../_shared/format-money";
import { exactNumberFormat } from "../../../_shared/format-number";
import { parseFormDate } from "../../form-fields/_shared/date-value";
import type { TextFormat } from "./types";

export interface ProcessedText {
  text: string;
  truncate?: number;
  format: TextFormat;
}

export function formatValueSource(value: WidgetData): string {
  return typeof value === "string"
    ? value
    : (JSON.stringify(value, null, 2) ?? "");
}

export function extractTextData(
  value: WidgetData,
  t: (key: string, params?: TParams) => string,
  locale: CountryLanguage,
): ProcessedText | null {
  if (value === null || value === undefined) {
    return null;
  }
  if (typeof value === "string") {
    return { text: t(value), format: "plain" };
  }
  if (typeof value === "number") {
    return { text: exactNumberFormat(locale).format(value), format: "plain" };
  }
  if (typeof value === "boolean" || value instanceof Date) {
    return { text: String(value), format: "plain" };
  }
  if (Array.isArray(value)) {
    if (value.length > 0 && value.every((item) => typeof item === "string")) {
      return { text: value.join("\n"), format: "pre" };
    }
    return { text: formatValueSource(value), format: "pre" };
  }

  const { text, truncate, format } = value;
  if (
    typeof text === "string" &&
    Object.keys(value).every(
      (key) => key === "text" || key === "truncate" || key === "format",
    )
  ) {
    return {
      text: t(text),
      truncate: typeof truncate === "number" ? truncate : undefined,
      format:
        format === "code" || format === "pre" || format === "link"
          ? format
          : "plain",
    };
  }
  return { text: formatValueSource(value), format: "pre" };
}

const CALENDAR_DAY = /^\d{4}-\d{2}-\d{2}$/u;
const ISO_INSTANT =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})$/u;

export function formatIfDate(
  value: WidgetData,
  fieldType: FieldDataType | undefined,
  locale: CountryLanguage,
): string | null {
  if (
    fieldType &&
    fieldType !== FieldDataType.DATE &&
    fieldType !== FieldDataType.DATETIME
  ) {
    return null;
  }

  if (typeof value === "string" && CALENDAR_DAY.test(value)) {
    return parseFormDate(value) ? formatDocDate(value, locale) : null;
  }

  // Untyped legacy responses recognize only an ISO instant with an explicit zone.
  // A declared date-time can also carry a local ISO date-time from the editor.
  if (
    !(value instanceof Date) &&
    (typeof value !== "string" ||
      (!fieldType && !ISO_INSTANT.test(value)) ||
      !parseFormDate(value.slice(0, 10)))
  ) {
    return null;
  }
  const date = parseFormDate(value);
  if (!date) {
    return null;
  }
  const includeTime = fieldType !== FieldDataType.DATE;
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    ...(includeTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  }).format(date);
}

/**
 * Truncate text to specified length
 */
function truncateText(text: string, maxLength?: number): string {
  if (!maxLength || text.length <= maxLength) {
    return text;
  }
  // oxlint-disable-next-line prefer-template
  return text.slice(0, maxLength - 3) + "...";
}

/**
 * Format text value for display with truncation
 */
export function formatText(text: string, truncate?: number): string {
  return truncateText(text, truncate);
}
