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

import { type FilingKey,scopedTranslation } from "./i18n";
import { MAX_FILING_BASE64_LENGTH, MAX_FILING_FILE_BYTES } from "./limits";

export const filingRoles = [
  UserRole.ADMIN,
  UserRole.CUSTOMER,
  UserRole.PARTNER_ADMIN,
  UserRole.PARTNER_EMPLOYEE,
] as const;
export const operatorRoles = [
  ...filingRoles,
  UserRole.AI_TOOL_OFF,
  UserRole.MCP_OFF,
  UserRole.SKILL_OFF,
] as const;

export const filingErrors = {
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

export const filingIdField = requestField(scopedTranslation, {
  type: WidgetType.FORM_FIELD,
  fieldType: FieldDataType.TEXT,
  label: "fields.filing",
  schema: z.uuid(),
  includeInCacheKey: true,
});

const fileSchema = z.string().min(1).max(MAX_FILING_BASE64_LENGTH).nullish();

export function fileField<TKey extends FilingKey>(
  label: TKey,
): {
  type: WidgetType.FORM_FIELD;
  fieldType: FieldDataType.FILE;
  label: TKey;
  accept: string;
  maxSize: number;
  schema: typeof fileSchema;
  schemaType: "primitive";
  usage: { request: "data"; response?: never };
} {
  return requestField(scopedTranslation, {
    type: WidgetType.FORM_FIELD,
    fieldType: FieldDataType.FILE,
    label,
    accept: ".xml,.pdf,application/xml,text/xml,application/pdf",
    maxSize: MAX_FILING_FILE_BYTES,
    schema: fileSchema,
  });
}

export function responseText<TKey extends FilingKey, TSchema extends z.ZodType>(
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

export const originalFields = {
  filename: responseText("fields.original", z.string()),
  mimeType: responseText("fields.mediaType", z.string()),
  sha256: responseText("fields.sha256", z.string()),
  contents: responseField(scopedTranslation, {
    type: WidgetType.TEXT,
    label: "fields.original",
    schema: z.string(),
    hidden: true,
  }),
};

export const exampleCompany = "00000000-0000-4000-8000-000000000001";
export const exampleFiling = "00000000-0000-4000-8000-000000000002";
