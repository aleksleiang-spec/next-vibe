/**
 * Blank optional field repair for AI/CLI callers.
 *
 * Models fill optional fields they do not need with an empty string. Prod
 * 2026-12-07/08 (UZfXCgJZTHLTcRQ-): UncensoredLM's prompt-markup tool call
 * sent `generate_image` with `inputMediaUrl: ""` for a plain text-to-image
 * request, and the media URL check refused the whole call. A blank value for a
 * field that may be omitted carries no intent, so it is removed - but only
 * when the field accepts being absent and rejects the blank value. A required
 * field stays blank and keeps its validation error.
 */

import type { z } from "zod";

import type { WidgetData } from "../utils/json";

interface WidgetRecord {
  [key: string]: WidgetData;
}

function isRecord(value: WidgetData): value is WidgetRecord {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    !(value instanceof Date)
  );
}

/**
 * Remove top-level blank-string values the schema rejects but would accept as
 * absent. Returns the repaired data plus the removed field names (empty when
 * nothing changed).
 */
export function repairBlankOptionalFields(
  data: WidgetData,
  schema: z.ZodType,
): { data: WidgetData; removed: string[] } {
  if (!isRecord(data)) {
    return { data, removed: [] };
  }
  const parsed = schema.safeParse(data);
  if (parsed.success) {
    return { data, removed: [] };
  }
  const blankRejected = new Set<string>();
  for (const issue of parsed.error.issues) {
    const [field] = issue.path;
    if (
      issue.path.length === 1 &&
      typeof field === "string" &&
      Object.hasOwn(data, field)
    ) {
      const value = data[field];
      if (typeof value === "string" && value.trim().length === 0) {
        blankRejected.add(field);
      }
    }
  }
  if (blankRejected.size === 0) {
    return { data, removed: [] };
  }
  const candidate: WidgetRecord = {};
  for (const [key, value] of Object.entries(data)) {
    if (!blankRejected.has(key)) {
      candidate[key] = value;
    }
  }
  if (Object.getPrototypeOf(data) === null) {
    Object.setPrototypeOf(candidate, null);
  }
  const retried = schema.safeParse(candidate);
  // Keep the removal only for fields that are fine once absent: a required
  // field now reports "missing" at its own path and keeps the blank value.
  const stillRejected = new Set(
    retried.success
      ? []
      : retried.error.issues.flatMap((issue) =>
          issue.path.length >= 1 && typeof issue.path[0] === "string"
            ? [issue.path[0]]
            : [],
        ),
  );
  const removed = [...blankRejected].filter(
    (field) => !stillRejected.has(field),
  );
  if (removed.length === 0) {
    return { data, removed: [] };
  }
  const repaired: WidgetRecord = {};
  for (const [key, value] of Object.entries(data)) {
    if (!removed.includes(key)) {
      repaired[key] = value;
    }
  }
  if (Object.getPrototypeOf(data) === null) {
    Object.setPrototypeOf(repaired, null);
  }
  return { data: repaired, removed: removed.toSorted() };
}
