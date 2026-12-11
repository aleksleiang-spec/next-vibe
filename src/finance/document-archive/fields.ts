import {
  EndpointErrorTypes,
  FieldDataType,
  WidgetType,
} from "next-vibe/core/definition/enums";
import { UserRole } from "next-vibe/identity/roles/enum";
import {
  requestField,
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import { RetentionReview, RetentionReviewDB } from "./enum";
import { type ArchiveKey, scopedTranslation } from "./i18n";

export const archiveRoles = [
  UserRole.ADMIN,
  UserRole.CUSTOMER,
  UserRole.PARTNER_ADMIN,
  UserRole.PARTNER_EMPLOYEE,
  UserRole.AI_TOOL_OFF,
  UserRole.MCP_OFF,
  UserRole.SKILL_OFF,
] as const;

export const common = {
  scopedTranslation,
  category: "finance",
  tags: ["list.title"],
  allowedRoles: archiveRoles,
  errorTypes: {
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "errors.invalid",
      description: "errors.invalid",
    },
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "errors.forbidden",
      description: "errors.forbidden",
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "errors.forbidden",
      description: "errors.forbidden",
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "errors.missing",
      description: "errors.missing",
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "errors.conflict",
      description: "errors.conflict",
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "errors.server",
      description: "errors.server",
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "errors.server",
      description: "errors.server",
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "errors.server",
      description: "errors.server",
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "errors.unsaved",
      description: "errors.unsaved",
    },
  },
  successTypes: { title: "actions.saved", description: "actions.saved" },
} as const;

export const companyField = requestField(scopedTranslation, {
  type: WidgetType.FORM_FIELD,
  fieldType: FieldDataType.ENTITY_PICKER,
  listEndpoint: async () =>
    (await import("@/companies/list/definition")).default.GET,
  labelField: "name",
  label: "fields.company",
  schema: z.uuid(),
  includeInCacheKey: true,
});

export const billField = requestField(scopedTranslation, {
  type: WidgetType.FORM_FIELD,
  fieldType: FieldDataType.ENTITY_PICKER,
  listEndpoint: async () =>
    (await import("@/payment/bill/list/definition")).default.GET,
  labelField: "billNumber",
  label: "fields.bill",
  schema: z.uuid(),
  includeInCacheKey: true,
});

export const idField = requestField(scopedTranslation, {
  type: WidgetType.FORM_FIELD,
  fieldType: FieldDataType.TEXT,
  label: "fields.id",
  schema: z.uuid(),
});

export const yearSchema = z.coerce
  .number<number | string>()
  .int()
  .min(1900)
  .max(9999);
export const sequenceSchema = z.coerce
  .number<number | string>()
  .int()
  .min(0)
  .max(2147483647);
export const responseSequence = z.number().int().nonnegative();

export function textInput<TKey extends ArchiveKey, TSchema extends z.ZodType>(
  label: TKey,
  schema: TSchema,
): {
  type: WidgetType.FORM_FIELD;
  fieldType: FieldDataType.TEXT;
  label: TKey;
  schema: TSchema;
  schemaType: "primitive";
  usage: { request: "data"; response?: never };
} {
  return requestField(scopedTranslation, {
    type: WidgetType.FORM_FIELD,
    fieldType: FieldDataType.TEXT,
    label,
    schema,
  });
}

export function textOutput<TKey extends ArchiveKey, TSchema extends z.ZodType>(
  label: TKey,
  schema: TSchema,
): {
  type: WidgetType.TEXT;
  label: TKey;
  schema: TSchema;
  schemaType: "primitive";
  usage: { response: true };
} {
  return responseField(scopedTranslation, {
    type: WidgetType.TEXT,
    label,
    schema,
  });
}

export const fileContents = responseField(scopedTranslation, {
  type: WidgetType.TEXT,
  label: "fields.file",
  schema: z.string(),
  hidden: true,
});

export const auditFields = {
  recordedAt: textOutput("fields.recordedAt", z.iso.datetime()),
  recordedBy: textOutput("fields.actor", z.uuid()),
  platform: textOutput("fields.platform", z.string()),
};

export const metadataFields = {
  id: textOutput("fields.id", z.uuid()),
  sequence: textOutput("fields.sequence", responseSequence),
  companyId: textOutput("fields.company", z.uuid()),
  recordId: textOutput("fields.bill", z.uuid()),
  documentDate: textOutput("fields.date", z.iso.date()),
  documentYear: textOutput("fields.year", z.number().int()),
  billNumber: textOutput("fields.bill", z.string()),
  supplier: textOutput("fields.supplier", z.string()),
  amount: textOutput("fields.amount", z.string()),
  currency: textOutput("fields.currency", z.string()),
  filename: textOutput("fields.filename", z.string()),
  mimeType: textOutput("fields.format", z.string()),
  length: textOutput("fields.bytes", z.number().int()),
  sha256: textOutput("fields.digest", z.string().regex(/^[0-9a-f]{64}$/u)),
  country: textOutput("fields.country", z.string().nullable()),
  profile: textOutput("fields.profile", z.string().nullable()),
  act: textOutput("fields.act", z.string().nullable()),
  sourceUrl: textOutput("fields.act", z.url().nullable()),
  minimumThrough: textOutput("fields.minimumThrough", z.iso.date().nullable()),
  reviewReason: textOutput("fields.review", z.enum(RetentionReviewDB)),
  held: textOutput("fields.held", z.boolean()),
  ...auditFields,
};

export const exampleCompany = "00000000-0000-4000-8000-000000000001";
export const exampleBill = "00000000-0000-4000-8000-000000000002";
export const exampleEvidence = "00000000-0000-4000-8000-000000000003";
export const exampleContents = "JVBERi0xLjQK";
export const exampleMetadata = {
  id: exampleEvidence,
  sequence: 1,
  companyId: exampleCompany,
  recordId: exampleBill,
  documentDate: "2026-06-05",
  documentYear: 2026,
  billNumber: "B-12",
  supplier: "Example Supplies",
  amount: "12.00",
  currency: "EUR",
  filename: "bill.pdf",
  mimeType: "application/pdf",
  length: 9,
  sha256: "e5c62df5dab5c87b6a015ef3d43597074d1eec433b15f51aec63b8582d0e4ab4",
  country: "SK",
  profile: null,
  act: null,
  sourceUrl: null,
  minimumThrough: null,
  reviewReason: RetentionReview.CATEGORY,
  held: false,
  platform: "next-api",
  recordedAt: "2026-06-10T12:00:00.000Z",
  recordedBy: exampleCompany,
} as const;
