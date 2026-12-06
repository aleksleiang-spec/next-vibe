import { z } from "zod";

export const senseIntervalSchema = z
  .object({ from: z.iso.datetime(), to: z.iso.datetime() })
  .refine(({ from, to }) => Date.parse(from) < Date.parse(to));

export const senseTimezoneSchema = z
  .string()
  .max(80)
  .refine((timeZone) => {
    try {
      return Boolean(
        new Intl.DateTimeFormat("en", { timeZone }).resolvedOptions().timeZone,
      );
    } catch {
      return false;
    }
  });

export const senseGranularitySchema = z.enum(["hour", "day", "week", "month"]);
export const senseComparisonModeSchema = z.enum(["none", "previous"]);

const columnIdSchema = z.string().regex(/^[a-z][a-zA-Z0-9._-]{0,79}$/);
const metricIdSchema = z.string().regex(/^[a-z][a-z0-9.-]{0,119}$/);
export const senseCellSchema = z.union([
  z.string(),
  z.number(),
  z.boolean(),
  z.null(),
]);
export const senseFilterSchema = z.discriminatedUnion("operator", [
  z.object({ column: columnIdSchema, operator: z.literal("isNull") }),
  z.object({
    column: columnIdSchema,
    operator: z.literal("equals"),
    value: senseCellSchema,
  }),
  z.object({
    column: columnIdSchema,
    operator: z.literal("contains"),
    value: z.string().min(1).max(400),
  }),
  z.object({
    column: columnIdSchema,
    operator: z.enum(["gte", "lt"]),
    value: z.union([z.string().max(80), z.number()]),
  }),
]);

export const senseQuerySchema = z.object({
  range: senseIntervalSchema,
  timezone: senseTimezoneSchema,
  granularity: senseGranularitySchema,
  comparison: z.discriminatedUnion("kind", [
    z.object({ kind: z.literal("none") }),
    z.object({ kind: z.literal("period"), range: senseIntervalSchema }),
    z.object({
      kind: z.literal("segment"),
      filters: z.array(senseFilterSchema).max(20),
    }),
  ]),
  dimension: columnIdSchema.optional(),
  filters: z.array(senseFilterSchema).max(20),
});

export const senseUnitSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("count") }),
  z.object({ kind: z.literal("ratio") }),
  z.object({ kind: z.literal("duration"), scale: z.enum(["ms", "s"]) }),
  z.object({
    kind: z.literal("money"),
    currency: z.string().regex(/^[A-Z]{3}$/),
    precision: z.number().int().min(0).max(8),
    scale: z.enum(["minor", "decimal"]),
  }),
]);

export const senseColumnSchema = z.object({
  id: columnIdSchema,
  type: z.enum(["text", "number", "decimal", "boolean", "timestamp"]),
  nullable: z.boolean(),
  unit: senseUnitSchema.optional(),
  filterOperators: z
    .array(z.enum(["isNull", "equals", "contains", "gte", "lt"]))
    .optional(),
});

export const senseCoverageSchema = z.object({
  state: z.enum(["ready", "missing", "hidden", "stale", "immature", "partial"]),
  watermark: z.iso.datetime().nullable(),
  coveredFrom: z.iso.datetime().nullable(),
});

const measurementSchema = z.object({
  value: z
    .union([z.number(), z.string().regex(/^-?\d+(?:\.\d+)?$/)])
    .nullable(),
  state: senseCoverageSchema.shape.state,
  numerator: z.number().optional(),
  denominator: z.number().optional(),
});

const metricRowSchema = z.object({
  key: z.string().min(1),
  cells: z.record(columnIdSchema, senseCellSchema),
});

const recordPageSchema = z.object({
  rows: z.array(metricRowSchema).max(1000),
  columns: z.array(senseColumnSchema).max(50),
  filteredTotal: z.number().int().nonnegative(),
  nextCursor: z.string().max(4096).nullable(),
});

export const senseResultSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("scalar"),
    current: measurementSchema,
    baseline: measurementSchema.nullable(),
  }),
  z.object({
    kind: z.literal("series"),
    truncated: z.boolean().optional(),
    points: z
      .array(z.object({ at: z.iso.datetime(), ...measurementSchema.shape }))
      .max(1500),
  }),
  z.object({ kind: z.literal("groups"), ...recordPageSchema.shape }),
  z.object({ kind: z.literal("records"), ...recordPageSchema.shape }),
]);

export const senseMetricDescriptorSchema = z.object({
  id: metricIdSchema,
  version: z.number().int().positive(),
  owner: metricIdSchema,
  capability: z.literal("pure-read"),
  grain: columnIdSchema,
  population: columnIdSchema.optional(),
  timeBasis: columnIdSchema,
  aggregation: z.enum(["sum", "distinct", "ratio", "snapshot"]),
  unit: senseUnitSchema,
  dimensions: z.array(columnIdSchema),
  filters: z.array(senseColumnSchema).optional(),
  views: z.array(z.enum(["scalar", "series", "groups", "records"])).min(1),
  granularities: z.array(senseGranularitySchema).optional(),
  comparisons: z.array(z.enum(["none", "period", "segment"])).optional(),
  timezones: z.array(senseTimezoneSchema).optional(),
  maxDays: z.number().int().positive(),
  drill: z.object({ target: metricIdSchema, grain: columnIdSchema }).optional(),
});

export const senseMetricContextSchema = z.object({
  range: senseIntervalSchema,
  timezone: senseTimezoneSchema,
  granularity: senseGranularitySchema,
  comparison: senseQuerySchema.shape.comparison,
  dimension: senseQuerySchema.shape.dimension,
  filters: senseQuerySchema.shape.filters,
  sourceVersion: z.number().int().positive(),
  coverage: z.record(metricIdSchema, senseCoverageSchema),
});

export type SenseColumn = z.infer<typeof senseColumnSchema>;
export type SenseFilter = z.infer<typeof senseFilterSchema>;
export type SenseInterval = z.infer<typeof senseIntervalSchema>;
export type SenseQuery = z.infer<typeof senseQuerySchema>;
export type SenseResult = z.infer<typeof senseResultSchema>;
export type SenseMetricDescriptor = z.infer<typeof senseMetricDescriptorSchema>;
export type SenseMetricContext = z.infer<typeof senseMetricContextSchema>;
