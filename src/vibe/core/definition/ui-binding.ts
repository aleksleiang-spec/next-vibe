import { z } from "zod";

import {
  senseFilterSchema,
  senseIntervalSchema,
  senseMetricDescriptorSchema,
  senseQuerySchema,
} from "../../dataflow/views/contracts/schema";
import { senseTableQuerySchema } from "../../dataflow/views/table/schema";
import type { Methods } from "./enums";

export const uiIdSchema = z
  .string()
  .regex(/^[A-Za-z0-9][A-Za-z0-9._:-]{0,159}$/u);
export const uiCurrencySchema = z.string().regex(/^[A-Z]{3}$/u);

const endpointPathSchema = z
  .array(z.string().regex(/^(?:[\w][\w.-]*|\[(?:\.\.\.)?[a-zA-Z]\w*\])$/u))
  .min(1)
  .max(32);

/** Match the declared method and path in the trusted endpoint registry. */
export const uiEndpointRefSchema = z.strictObject({
  method: z.enum([
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
  ] satisfies `${Methods}`[]),
  path: endpointPathSchema,
});
export const uiReadRefSchema = uiEndpointRefSchema.extend({
  method: z.literal("GET"),
});

export const uiRecordRefSchema = z.strictObject({
  recordOf: uiIdSchema,
  id: uiIdSchema,
});

export const uiBindingScopeSchema = z.discriminatedUnion("kind", [
  z.strictObject({ kind: z.literal("platform"), instanceId: uiIdSchema }),
  z.strictObject({
    kind: z.literal("company"),
    instanceId: uiIdSchema,
    companyId: uiIdSchema,
  }),
  z.strictObject({
    kind: z.literal("self"),
    instanceId: uiIdSchema,
    userId: uiIdSchema,
  }),
]);

const populationSchema = z.strictObject({
  ...senseMetricDescriptorSchema.pick({
    version: true,
    grain: true,
    timeBasis: true,
  }).shape,
  id: uiIdSchema,
});

const [isNullFilter, equalsFilter, containsFilter, orderFilter] =
  senseFilterSchema.options;
const drillFilterSchema = z.discriminatedUnion("operator", [
  isNullFilter.strict(),
  equalsFilter.strict(),
  containsFilter.strict(),
  orderFilter.strict(),
]);

/**
 * Resolved evidence query. The target checks the population and scope against
 * its own registry and the current viewer on every read. A binding is user input.
 * The interval is half-open. Null currency is for non-money or per-currency
 * evidence. Null interval is for unbounded reads. Paging is a separate input.
 * Interval bounds are UTC instants. The timezone names the reporting zone.
 */
export const drillBindingSchema = z.strictObject({
  version: z.literal(1),
  target: uiReadRefSchema,
  scope: uiBindingScopeSchema,
  record: uiRecordRefSchema.optional(),
  population: populationSchema,
  interval: senseIntervalSchema.strict().nullable(),
  timezone: senseQuerySchema.shape.timezone,
  currency: uiCurrencySchema.nullable(),
  dimension: senseQuerySchema.shape.dimension,
  filters: z.array(drillFilterSchema).max(20),
  sort: senseTableQuerySchema.shape.sort
    .unwrap()
    .strict()
    .extend({
      column: senseQuerySchema.shape.dimension.unwrap(),
    })
    .optional(),
});

export type UiEndpointRef = z.infer<typeof uiEndpointRefSchema>;
export type UiReadRef = z.infer<typeof uiReadRefSchema>;
export type DrillBinding = z.infer<typeof drillBindingSchema>;

const MAX_BINDING_LENGTH = 16_384;

/** JSON for a single query value. Pass it to URLSearchParams to escape it. */
export function encodeDrillBinding(binding: DrillBinding): string | null {
  const parsed = drillBindingSchema.safeParse(binding);
  if (!parsed.success) {
    return null;
  }
  const value = JSON.stringify(parsed.data);
  return value.length <= MAX_BINDING_LENGTH ? value : null;
}

/** Pass the decoded value returned by URLSearchParams.get. */
export function decodeDrillBinding(value: string | null): DrillBinding | null {
  if (!value || value.length > MAX_BINDING_LENGTH) {
    return null;
  }
  try {
    const parsed = drillBindingSchema.safeParse(JSON.parse(value));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
