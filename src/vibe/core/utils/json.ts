/**
 * Canonical value type for endpoint payloads (request + response shapes).
 *
 * WidgetData accepts any JS value that can flow through an endpoint:
 * primitives, Date, undefined, nested objects and arrays.
 * No functions - those are stripped at serialization boundaries.
 * Field schemas in the endpoint definition handle specific coercions (e.g. string → Date).
 *
 * Type is declared before the schema to satisfy TypeScript's forward-reference
 * requirement for recursive Zod schemas (z.infer cannot resolve its own cycle).
 */

import { z } from "zod";

export type WidgetData =
  | string
  | number
  | boolean
  | null
  | undefined
  | Date
  | WidgetData[]
  | { [key: string]: WidgetData };

// Input typed explicitly: z.ZodType defaults Input to `unknown`, which would
// bleed `unknown` into every endpoint's ResponseInput using this schema.
export const WidgetDataSchema: z.ZodType<WidgetData, WidgetData> = z.lazy(() =>
  z.union([
    z.string(),
    z.number(),
    z.boolean(),
    z.null(),
    z.undefined(),
    z.date(),
    z.array(WidgetDataSchema),
    z.record(z.string(), WidgetDataSchema),
  ]),
);

/**
 * Repair lone UTF-16 surrogates (e.g. from a mid-emoji UTF-16 slice or external
 * page text) with U+FFFD so PostgreSQL JSONB never rejects the serialized value
 * with "Unicode low surrogate must follow a high surrogate".
 * Returns the original reference untouched when already well-formed.
 */
export function sanitizeWidgetDataForJsonb(value: WidgetData): WidgetData {
  if (typeof value === "string") {
    return value.isWellFormed() ? value : value.toWellFormed();
  }
  if (
    value === null ||
    value === undefined ||
    typeof value !== "object" ||
    value instanceof Date
  ) {
    return value;
  }
  if (Array.isArray(value)) {
    let changed = false;
    const next: WidgetData[] = value.map((item) => {
      const sanitized = sanitizeWidgetDataForJsonb(item);
      if (sanitized !== item) {
        changed = true;
      }
      return sanitized;
    });
    return changed ? next : value;
  }
  let changed = false;
  const next: { [key: string]: WidgetData } = {};
  for (const [k, v] of Object.entries(value)) {
    const cleanKey = k.isWellFormed() ? k : k.toWellFormed();
    const cleanVal = sanitizeWidgetDataForJsonb(v);
    if (cleanKey !== k || cleanVal !== v) {
      changed = true;
    }
    next[cleanKey] = cleanVal;
  }
  return changed ? next : value;
}
