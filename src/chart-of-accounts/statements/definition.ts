import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
  EndpointErrorTypes,
  FieldDataType,
  Methods,
  WidgetType,
} from "next-vibe/core/definition/enums";
import { UserRole } from "next-vibe/identity/roles/enum";
import { createEnumOptions } from "next-vibe/unified-ui/_shared/enum";
import { lazyWidget } from "next-vibe/unified-ui/_shared/lazy-widget";
import { customWidgetObject } from "next-vibe/unified-ui/_shared/utils";
import {
  requestField,
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import { accountingDateSchema } from "../shared/calendar-date";
import { scopedTranslation } from "./i18n";
import {
  accountRowSchema,
  amountRowSchema,
  artifactSchema,
  blockerSchema,
  checkSchema,
  formSchema,
  ledgerTotalSchema,
  periodSchema,
} from "./model";

const { enum: Size, options: sizeOptions } = createEnumOptions(
  scopedTranslation,
  {
    MICRO: "size.micro",
    SMALL: "size.small",
    LARGE: "size.large",
  },
);
export const sizeValues = [Size.MICRO, Size.SMALL, Size.LARGE] as const;
export type SizeChoice = (typeof sizeValues)[number];

const allowedRoles = [
  UserRole.ADMIN,
  UserRole.CUSTOMER,
  UserRole.PARTNER_ADMIN,
  UserRole.PARTNER_EMPLOYEE,
] as const;
const path = ["chart-of-accounts", "statements"] as const;
const worksheet = lazyWidget(() =>
  import("./widget").then((module) => ({ default: module.WorksheetWidget })),
);
const exporter = lazyWidget(() =>
  import("./widget").then((module) => ({ default: module.ExportWidget })),
);

const scope = {
  companyId: requestField(scopedTranslation, {
    type: WidgetType.FORM_FIELD,
    fieldType: FieldDataType.ENTITY_PICKER,
    listEndpoint: async () =>
      (await import("@/companies/list/definition")).default.GET,
    labelField: "name",
    label: "company",
    schema: z.uuid(),
    includeInCacheKey: true,
  }),
  year: requestField(scopedTranslation, {
    type: WidgetType.FORM_FIELD,
    fieldType: FieldDataType.INT,
    label: "year",
    schema: z.coerce.number<number>().int().min(1902).max(9998),
    includeInCacheKey: true,
  }),
  size: requestField(scopedTranslation, {
    type: WidgetType.FORM_FIELD,
    fieldType: FieldDataType.SELECT,
    label: "classification",
    schema: z.enum(sizeValues).optional(),
    options: sizeOptions,
    includeInCacheKey: true,
  }),
};
const errors = {
  [EndpointErrorTypes.UNAUTHORIZED]: {
    title: "errors.forbidden",
    description: "errors.forbidden",
  },
  [EndpointErrorTypes.FORBIDDEN]: {
    title: "errors.forbidden",
    description: "errors.forbidden",
  },
  [EndpointErrorTypes.VALIDATION_FAILED]: {
    title: "errors.invalid",
    description: "errors.invalid",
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
  [EndpointErrorTypes.UNKNOWN_ERROR]: {
    title: "errors.server",
    description: "errors.server",
  },
  [EndpointErrorTypes.NETWORK_ERROR]: {
    title: "errors.server",
    description: "errors.server",
  },
  [EndpointErrorTypes.UNSAVED_CHANGES]: {
    title: "errors.changed",
    description: "errors.changed",
  },
} as const;

type Key = (typeof scopedTranslation)["ScopedTranslationKey"];
function display<T extends z.ZodType>(
  label: Key,
  schema: T,
  hidden = false,
): {
  type: WidgetType.TEXT;
  label: Key;
  schema: T;
  hidden: boolean;
  usage: { request?: never; response: true };
  schemaType: "primitive";
} {
  return responseField(scopedTranslation, {
    type: WidgetType.TEXT,
    label,
    schema,
    hidden,
  });
}

const digest = z.string().regex(/^[0-9a-f]{64}$/u);
const reference = z.string().trim().min(1).max(160).optional();
const exampleCompany = "00000000-0000-4000-8000-000000000001";
const exampleYear = {
  companyId: exampleCompany,
  year: 2025,
  size: Size.MICRO,
};
const examplePeriod = { from: "2025-01-01", through: "2025-12-31" };
const previousExample = { from: "2024-01-01", through: "2024-12-31" };

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path,
  aliases: ["coa-statements-prepare"],
  category: "accounting",
  subCategory: "Ledger",
  icon: "file-text",
  title: "title",
  titleShort: "title",
  description: "description",
  tags: ["title"],
  allowedRoles,
  admin: { role: "destination" },
  ui: { kind: "report", scope: "company" },
  options: {
    autoFetchRequires: ["companyId", "year"],
    formOptions: { autoSubmit: false, persistForm: false },
  },
  fields: customWidgetObject({
    usage: { request: "data", response: true },
    render: worksheet,
    children: {
      ...scope,
      reportCompany: display("company", z.uuid()),
      companyName: display("company", z.string()),
      reportYear: display("year", z.number().int()),
      reportSize: display("classification", z.enum(sizeValues).nullable()),
      country: display("country", z.string().nullable()),
      currency: display("currency", z.string().nullable()),
      current: display("current", periodSchema.nullable()),
      previous: display("previous", periodSchema.nullable()),
      form: display("form", formSchema.nullable()),
      rows: display("lines", z.array(amountRowSchema)),
      accounts: display("accounts", z.array(accountRowSchema)),
      ledgerTotals: display("accounts", z.array(ledgerTotalSchema)),
      checks: display("checks", z.array(checkSchema)),
      blockers: display("blockers", z.array(blockerSchema)),
      worksheet: display("downloadWorksheet", artifactSchema, true),
      reviewToken: display("reviewToken", digest.nullable(), true),
      preparedAt: display("preparedAt", z.iso.datetime()),
    },
  }),
  errorTypes: errors,
  successTypes: { title: "ready", description: "description" },
  examples: {
    requests: { default: exampleYear },
    responses: {
      default: {
        reportCompany: exampleCompany,
        companyName: "Example s.r.o.",
        reportYear: 2025,
        reportSize: Size.MICRO,
        country: "SK",
        currency: "EUR",
        current: examplePeriod,
        previous: previousExample,
        form: null,
        rows: [],
        accounts: [],
        ledgerTotals: [],
        checks: [],
        blockers: [{ code: "periods", reference: "2025-12-31" }],
        worksheet: {
          name: "2025.worksheet.json",
          content: "{}",
          sha256: "a".repeat(64),
        },
        reviewToken: null,
        preparedAt: "2026-03-01T10:00:00.000Z",
      },
    },
  },
});

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path,
  aliases: ["coa-statements-export"],
  category: "accounting",
  subCategory: "Ledger",
  icon: "download",
  title: "export",
  titleShort: "export",
  description: "exportDescription",
  tags: ["title"],
  allowedRoles: [
    ...allowedRoles,
    UserRole.AI_TOOL_OFF,
    UserRole.MCP_OFF,
    UserRole.SKILL_OFF,
  ] as const,
  admin: { hidden: true },
  ui: { kind: "action", scope: "company" },
  options: { formOptions: { persistForm: false } },
  fields: customWidgetObject({
    usage: { request: "data", response: true },
    render: exporter,
    children: {
      ...scope,
      token: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "reviewToken",
        schema: digest,
        hidden: true,
      }),
      review: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "review",
        schema: reference,
      }),
      notes: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "notes",
        schema: reference,
      }),
      largeSchedules: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "largeSchedules",
        schema: reference,
      }),
      reviewed: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "reviewed",
        schema: z.boolean().default(false),
      }),
      nace: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "nace",
        schema: z
          .string()
          .trim()
          .regex(/^\d{2}\.\d{2}\.\d$/u)
          .optional(),
      }),
      street: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "street",
        schema: reference,
      }),
      buildingNumber: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "buildingNumber",
        schema: reference,
      }),
      registrationReference: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "registrationReference",
        schema: reference,
      }),
      preparedOn: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.DATE,
        label: "preparedOn",
        schema: accountingDateSchema.optional(),
      }),
      approvedOn: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.DATE,
        label: "approvedOn",
        schema: accountingDateSchema.optional(),
      }),
      reportCompany: display("company", z.uuid()),
      current: display("current", periodSchema.nullable()),
      form: display("form", formSchema.nullable()),
      blockers: display("blockers", z.array(blockerSchema)),
      xml: display("downloadXml", artifactSchema.nullable(), true),
      worksheet: display("downloadWorksheet", artifactSchema.nullable(), true),
    },
  }),
  errorTypes: errors,
  successTypes: { title: "ready", description: "exportDescription" },
  examples: {
    requests: {
      default: {
        ...exampleYear,
        token: "a".repeat(64),
        review: "FY25/REVIEW",
        notes: "FY25/NOTES",
      },
    },
    responses: {
      default: {
        reportCompany: exampleCompany,
        current: examplePeriod,
        form: null,
        blockers: [{ code: "changed", reference: "" }],
        xml: null,
        worksheet: null,
      },
    },
  },
});

export type ScopeInput = typeof GET.types.RequestOutput;
export type WorksheetOutput = typeof GET.types.ResponseOutput;
export type ExportInput = typeof POST.types.RequestOutput;
export type ExportOutput = typeof POST.types.ResponseOutput;
export default { GET, POST };
