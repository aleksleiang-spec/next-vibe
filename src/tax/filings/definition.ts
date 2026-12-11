import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
  FieldDataType,
  Methods,
  WidgetType,
} from "next-vibe/core/definition/enums";
import type { EndpointLogger } from "next-vibe/logger/types";
import { lazyWidget } from "next-vibe/unified-ui/_shared/lazy-widget";
import type { StringWidgetSchema } from "next-vibe/unified-ui/_shared/schema-constraints";
import { customWidgetObject } from "next-vibe/unified-ui/_shared/utils";
import {
  objectField,
  objectOptionalField,
  requestField,
  responseArrayField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import { VAT_PERIOD_PATTERN } from "../vat-return/period";
import {
  FilingAction,
  FilingActionDB,
  FilingKind,
  FilingKindDB,
  FilingKindOptions,
  FilingMode,
  FilingModeDB,
  FilingModeOptions,
  FilingRelationDB,
  FilingRelationOptions,
  FilingSource,
  FilingSourceDB,
  FilingStatus,
  FilingStatusDB,
} from "./enum";
import {
  companyField,
  exampleCompany,
  exampleFiling,
  fileField,
  filingErrors,
  filingIdField,
  filingRoles,
  operatorRoles,
  originalFields,
  responseText,
} from "./fields";
import { type FilingKey,scopedTranslation } from "./i18n";
import { FILING_PAGE_SIZE } from "./limits";

const RegisterWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.FilingsWidget })),
);
const DraftWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.FilingDraftWidget })),
);
const ActionWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.FilingActionWidget })),
);

function inputText<TKey extends FilingKey, TSchema extends StringWidgetSchema>(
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

const periodSchema = z
  .string()
  .regex(VAT_PERIOD_PATTERN)
  .regex(/^[1-9]\d{3}/u);
const periodField = inputText("fields.period", periodSchema.optional());
const sha256Schema = z.string().regex(/^[0-9a-f]{64}$/u);
const dateText = z.iso.date().optional();
const referenceText = z.string().trim().min(1).max(160);

const historyFields = {
  id: responseText("fields.filing", z.uuid()),
  companyId: responseText("fields.company", z.uuid()),
  country: responseText("fields.country", z.string()),
  kind: responseText("fields.kind", z.enum(FilingKindDB)),
  mode: responseText("fields.mode", z.enum(FilingModeDB)),
  status: responseText("fields.status", z.enum(FilingStatusDB)),
  source: responseText("fields.source", z.enum(FilingSourceDB)),
  period: responseText("fields.period", periodSchema.nullable()),
  periodFrom: responseText("fields.from", z.iso.date()),
  periodTo: responseText("fields.to", z.iso.date()),
  formCode: responseText("fields.form", z.string()),
  formVariant: responseText("fields.form", z.string().nullable()),
  formValidFrom: responseText("fields.formFrom", z.iso.date().nullable()),
  formValidTo: responseText("fields.formTo", z.iso.date().nullable()),
  formUrl: responseText("actions.form", z.url().nullable()),
  portalName: responseText("actions.portal", z.string().nullable()),
  portalUrl: responseText("actions.portal", z.url().nullable()),
  portalGuide: responseText("actions.guide", z.url().nullable()),
  previousId: responseText("fields.previous", z.uuid().nullable()),
  relation: responseText(
    "fields.relation",
    z.enum(FilingRelationDB).nullable(),
  ),
  artifactName: responseText("fields.artifact", z.string()),
  artifactSha256: responseText("fields.sha256", sha256Schema),
  createdAt: responseText("fields.created", z.iso.datetime()),
  createdBy: responseText("fields.operator", z.uuid()),
  createdPlatform: responseText("fields.platform", z.string()),
  downloadedAt: responseText("fields.downloaded", z.iso.datetime().nullable()),
  downloadedBy: responseText("fields.operator", z.uuid().nullable()),
  downloadedPlatform: responseText("fields.platform", z.string().nullable()),
  resolvedAt: responseText("fields.resolved", z.iso.datetime().nullable()),
  resolvedBy: responseText("fields.operator", z.uuid().nullable()),
  resolvedPlatform: responseText("fields.platform", z.string().nullable()),
  sandboxReference: responseText("fields.simulation", z.string().nullable()),
  receiptReference: responseText("fields.reference", z.string().nullable()),
  receiptIssuer: responseText("fields.issuer", z.string().nullable()),
  submittedOn: responseText("fields.submitted", z.iso.date().nullable()),
  acknowledgedOn: responseText("fields.acknowledged", z.iso.date().nullable()),
  receiptName: responseText("fields.receipt", z.string().nullable()),
  receiptSha256: responseText("fields.sha256", sha256Schema.nullable()),
  successorId: responseText("fields.successor", z.uuid().nullable()),
};

const exampleHistory = {
  id: exampleFiling,
  companyId: exampleCompany,
  country: "SK",
  kind: FilingKind.CONTROL,
  mode: FilingMode.MANUAL,
  status: FilingStatus.DRAFT,
  source: FilingSource.REPORT,
  period: "2026-03",
  periodFrom: "2026-03-01",
  periodTo: "2026-03-31",
  formCode: "KVDPHv25",
  formVariant: "R",
  formValidFrom: "2025-01-01",
  formValidTo: null,
  formUrl:
    "https://pfseform.financnasprava.sk/Formulare/eFormVzor/DP/form.607.html",
  portalName: "Finančná správa",
  portalUrl: null,
  portalGuide: null,
  previousId: null,
  relation: null,
  artifactName: "KVDPH_2026-03.xml",
  artifactSha256: "a".repeat(64),
  createdAt: "2026-04-04T10:00:00.000Z",
  createdBy: exampleCompany,
  createdPlatform: "next-api",
  downloadedAt: null,
  downloadedBy: null,
  downloadedPlatform: null,
  resolvedAt: null,
  resolvedBy: null,
  resolvedPlatform: null,
  sandboxReference: null,
  receiptReference: null,
  receiptIssuer: null,
  submittedOn: null,
  acknowledgedOn: null,
  receiptName: null,
  receiptSha256: null,
  successorId: null,
};

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["tax", "filings"],
  aliases: ["tax-filings"],
  category: "tax",
  icon: "file-text",
  title: "list.title",
  titleShort: "list.title",
  description: "list.description",
  tags: ["list.title"],
  allowedRoles: filingRoles,
  admin: { role: "destination" },
  ui: { kind: "collection", recordOf: "statutory-filing", scope: "company" },
  options: {
    autoFetchRequires: ["companyId"],
    formOptions: { autoSubmit: true, debounceMs: 300, persistForm: false },
  },
  fields: customWidgetObject({
    render: RegisterWidget,
    usage: { request: "data", response: true },
    children: {
      companyId: companyField,
      period: { ...periodField, includeInCacheKey: true },
      page: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "fields.page",
        schema: z.coerce
          .number<number | string>()
          .int()
          .min(1)
          .max(100_000)
          .default(1),
        includeInCacheKey: true,
      }),
      selectedCompanyId: responseText("fields.company", z.uuid()),
      selectedPeriod: responseText("fields.period", periodSchema.nullable()),
      supportsControl: responseText("kinds.control", z.boolean()),
      canOperate: responseText("fields.operator", z.boolean()),
      pageApplied: responseText("fields.page", z.number().int()),
      pageSize: responseText("fields.page", z.number().int()),
      total: responseText("list.total", z.number().int()),
      filings: responseArrayField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        child: objectField(scopedTranslation, {
          type: WidgetType.CONTAINER,
          usage: { response: true },
          children: historyFields,
        }),
      }),
    },
  }),
  errorTypes: filingErrors,
  successTypes: { title: "list.title", description: "list.description" },
  examples: {
    requests: { default: { companyId: exampleCompany, period: "2026-03" } },
    responses: {
      default: {
        selectedCompanyId: exampleCompany,
        selectedPeriod: "2026-03",
        supportsControl: true,
        canOperate: true,
        pageApplied: 1,
        pageSize: FILING_PAGE_SIZE,
        total: 1,
        filings: [exampleHistory],
      },
    },
  },
});

async function invalidateRegister(logger: EndpointLogger): Promise<void> {
  const { apiClient } = await import("next-vibe/unified-ui/hooks/store");
  await apiClient.refetchEndpointVariants(GET, logger);
}

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["tax", "filings"],
  aliases: ["tax-filing-draft"],
  category: "tax",
  icon: "plus",
  title: "draft.title",
  titleShort: "draft.title",
  description: "draft.description",
  tags: ["list.title"],
  allowedRoles: operatorRoles,
  admin: { role: "create" },
  ui: { canvas: "workspace", scope: "company" },
  options: {
    formOptions: { persistForm: false },
    mutationOptions: { onSuccess: ({ logger }) => invalidateRegister(logger) },
  },
  fields: customWidgetObject({
    render: DraftWidget,
    usage: { request: "data", response: true },
    children: {
      companyId: companyField,
      kind: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "fields.kind",
        schema: z.enum(FilingKindDB),
        options: FilingKindOptions,
      }),
      mode: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "fields.mode",
        schema: z.enum(FilingModeDB).default(FilingMode.MANUAL),
        options: FilingModeOptions,
      }),
      period: periodField,
      periodFrom: inputText("fields.from", dateText),
      periodTo: inputText("fields.to", dateText),
      formCode: inputText(
        "fields.form",
        z.string().trim().min(1).max(72).optional(),
      ),
      artifact: fileField("fields.artifact"),
      previousId: inputText("fields.previous", z.uuid().optional()),
      relation: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "fields.relation",
        schema: z.enum(FilingRelationDB).optional(),
        options: FilingRelationOptions,
      }),
      filingId: responseText("fields.filing", z.uuid()),
      state: responseText("fields.status", z.enum(FilingStatusDB)),
    },
  }),
  errorTypes: filingErrors,
  successTypes: { title: "draft.saved", description: "draft.saved" },
  examples: {
    requests: {
      default: {
        companyId: exampleCompany,
        kind: FilingKind.CONTROL,
        mode: FilingMode.MANUAL,
        period: "2026-03",
      },
    },
    responses: {
      default: { filingId: exampleFiling, state: FilingStatus.DRAFT },
    },
  },
});

const { PATCH } = createEndpoint({
  scopedTranslation,
  method: Methods.PATCH,
  path: ["tax", "filings"],
  aliases: ["tax-filing-action"],
  category: "tax",
  icon: "file-text",
  title: "actions.title",
  titleShort: "actions.title",
  description: "actions.description",
  tags: ["list.title"],
  allowedRoles: operatorRoles,
  ui: { canvas: "workspace", scope: "company" },
  options: {
    formOptions: { persistForm: false },
    mutationOptions: { onSuccess: ({ logger }) => invalidateRegister(logger) },
  },
  fields: customWidgetObject({
    render: ActionWidget,
    usage: { request: "data", response: true },
    children: {
      companyId: companyField,
      filingId: filingIdField,
      action: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.SELECT,
        label: "actions.title",
        schema: z.enum(FilingActionDB),
        options: FilingActionDB.map((value) => ({ value, label: value })),
      }),
      artifactSha256: inputText("fields.sha256", sha256Schema.optional()),
      receiptIssuer: inputText("fields.issuer", referenceText.optional()),
      receiptReference: inputText("fields.reference", referenceText.optional()),
      submittedOn: inputText("fields.submitted", dateText),
      acknowledgedOn: inputText("fields.acknowledged", dateText),
      receipt: fileField("fields.receipt"),
      positiveReceipt: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "actions.attest",
        schema: z.boolean().optional(),
      }),
      state: responseText("fields.status", z.enum(FilingStatusDB)),
      sandboxReference: responseText(
        "fields.simulation",
        z.string().nullable(),
      ),
      original: objectOptionalField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        usage: { response: true },
        children: originalFields,
      }),
    },
  }),
  errorTypes: filingErrors,
  successTypes: { title: "actions.saved", description: "actions.saved" },
  examples: {
    requests: {
      default: {
        companyId: exampleCompany,
        filingId: exampleFiling,
        action: FilingAction.SIMULATE,
      },
    },
    responses: {
      default: {
        state: FilingStatus.SIMULATED,
        sandboxReference: `sandbox-${"a".repeat(64)}`,
      },
    },
  },
});

export type FilingsReadInput = typeof GET.types.RequestOutput;
export type FilingsReadOutput = typeof GET.types.ResponseOutput;
export type FilingEntry = FilingsReadOutput["filings"][number];
export type FilingDraftInput = typeof POST.types.RequestOutput;
export type FilingDraftOutput = typeof POST.types.ResponseOutput;
export type FilingActionInput = typeof PATCH.types.RequestOutput;
export type FilingActionOutput = typeof PATCH.types.ResponseOutput;
export default { GET, POST, PATCH };
