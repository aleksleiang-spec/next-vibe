import { z } from "zod";

import {
  senseMetricDescriptorSchema,
  senseQuerySchema,
} from "../../dataflow/views/contracts/schema";
import { senseTableQuerySchema } from "../../dataflow/views/table/schema";
import {
  filterUserPermissionRoles,
  UserPermissionRole,
  type UserRoleValue,
} from "../../identity/roles/enum";
import { uiEndpointRefSchema, uiIdSchema, uiReadRefSchema } from "./ui-binding";

const uiKindSchema = z.enum([
  "collection",
  "record",
  "action",
  "report",
  "dashboard",
]);
const uiJobIdSchema = z.enum([
  "get-paid",
  "pay-bills",
  "close-month",
  "help-customer",
  "grow",
  "operations",
  "ai-media",
  "my-account",
]);
const uiScopeSchema = z.enum(["platform", "company", "self"]);
export type UiKind = z.infer<typeof uiKindSchema>;
export type UiJobId = z.infer<typeof uiJobIdSchema>;
export type UiScope = z.infer<typeof uiScopeSchema>;

const keySchema = z
  .string()
  .regex(/^[A-Za-z0-9_][A-Za-z0-9_.-]*$/u)
  .max(240);
const metricSchema = z.strictObject(
  senseMetricDescriptorSchema.pick({ id: true, version: true }).shape,
);
const savedViewSchema = z.strictObject({
  id: uiIdSchema,
  title: keySchema,
  filters: senseQuerySchema.shape.filters,
  sort: senseTableQuerySchema.shape.sort,
});
const attentionSchema = z.strictObject({
  count: z.strictObject({ endpoint: uiReadRefSchema, metric: metricSchema }),
  title: keySchema,
  action: uiEndpointRefSchema,
  tone: z.enum(["neutral", "warning", "critical"]),
  roles: z.array(z.enum(UserPermissionRole)),
  due: uiIdSchema.optional(),
});
const answerSchema = z.strictObject({
  steady: keySchema,
  up: keySchema.optional(),
  down: keySchema.optional(),
  unavailable: keySchema.optional(),
});
const previewSchema = z.strictObject({ title: keySchema });
const emptyActionSchema = z.strictObject({
  endpoint: uiEndpointRefSchema,
  title: keySchema,
});

const webPageSchema = z.strictObject({
  path: z.string().regex(/^(?!tools(?:\/|$))[a-z0-9-]+(?:\/[a-z0-9-]+)*$/u),
  openToolView: z.literal(true).optional(),
});

export const endpointUiMetaSchema = z
  .strictObject({
    kind: uiKindSchema.optional(),
    job: uiJobIdSchema.optional(),
    space: uiIdSchema.optional(),
    recordOf: uiIdSchema.optional(),
    scope: uiScopeSchema.optional(),
    webPage: webPageSchema.optional(),
    savedViews: z.array(savedViewSchema).optional(),
    attention: attentionSchema.optional(),
    primaryMetric: metricSchema.optional(),
    answer: answerSchema.optional(),
    preview: previewSchema.optional(),
    eligibility: z.strictObject({ endpoint: uiReadRefSchema }).optional(),
    emptyAction: emptyActionSchema.optional(),
    canvas: z.literal("workspace").optional(),
    explain: z.record(uiIdSchema, keySchema).optional(),
  })
  .refine(({ preview, eligibility }) => !preview || Boolean(eligibility));

type WithTitle<T, TKey extends string> = Omit<T, "title"> & { title: TKey };

/** Pure metadata. Copy keys belong to the owning endpoint's translation scope. */
export type EndpointUiMeta<TKey extends string = string> = Omit<
  z.infer<typeof endpointUiMetaSchema>,
  "savedViews" | "attention" | "answer" | "preview" | "emptyAction" | "explain"
> & {
  savedViews?: WithTitle<z.infer<typeof savedViewSchema>, TKey>[];
  attention?: WithTitle<z.infer<typeof attentionSchema>, TKey>;
  answer?: { steady: TKey; up?: TKey; down?: TKey; unavailable?: TKey };
  /** Copy for the review. Effects and eligibility come from the same server response. */
  preview?: WithTitle<z.infer<typeof previewSchema>, TKey>;
  emptyAction?: WithTitle<z.infer<typeof emptyActionSchema>, TKey>;
  explain?: Record<string, TKey>;
};

/** Shape signals only. The catalog does not need the actual endpoint schemas. */
export type EndpointUiHints = { paged?: true; companyInput?: true };

/** Eligibility is evaluated by an endpoint that always uses its server route. */
export function isServerUiEligibilityEndpoint(endpoint: {
  method: string;
  allowedRoles: readonly UserRoleValue[];
  allowedClientRoles?: readonly UserRoleValue[];
  useClientRoute?: (props: never) => boolean | Promise<boolean>;
}): boolean {
  return (
    endpoint.method === "GET" &&
    filterUserPermissionRoles(endpoint.allowedRoles).length > 0 &&
    !endpoint.allowedClientRoles?.length &&
    !endpoint.useClientRoute
  );
}

function unwrapSchema(
  schema: z.core.$ZodType | undefined,
): z.core.$ZodType | undefined {
  let current = schema;
  while (
    current instanceof z.ZodOptional ||
    current instanceof z.ZodNullable ||
    current instanceof z.ZodDefault ||
    current instanceof z.ZodPrefault
  ) {
    current = current.unwrap();
  }
  return current;
}

function hasCompanyId(schema: z.ZodObject): boolean {
  return Object.hasOwn(schema.shape, "companyId");
}

export function getEndpointUiHints({
  requestSchema,
  responseSchema,
}: {
  requestSchema?: z.core.$ZodType;
  responseSchema?: z.core.$ZodType;
}): EndpointUiHints {
  const companyInput =
    requestSchema instanceof z.ZodObject &&
    (hasCompanyId(requestSchema) ||
      Object.values(requestSchema.shape).some((field) => {
        const group = unwrapSchema(field);
        return group instanceof z.ZodObject && hasCompanyId(group);
      }));

  const response = unwrapSchema(responseSchema);
  const paged =
    response instanceof z.ZodObject &&
    (Object.hasOwn(response.shape, "pagination") ||
      Object.hasOwn(response.shape, "total") ||
      Object.hasOwn(response.shape, "totalCount") ||
      Object.hasOwn(response.shape, "filteredTotal") ||
      Object.hasOwn(response.shape, "nextCursor")) &&
    Object.values(response.shape).some(
      (field) => unwrapSchema(field) instanceof z.ZodArray,
    );

  return {
    ...(companyInput && { companyInput: true }),
    ...(paged && { paged: true }),
  };
}
