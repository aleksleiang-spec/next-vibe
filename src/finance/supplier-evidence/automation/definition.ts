import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
  FieldDataType,
  Methods,
  WidgetType,
} from "next-vibe/core/definition/enums";
import { UserRole } from "next-vibe/identity/roles/enum";
import { lazyWidget } from "next-vibe/unified-ui/_shared/lazy-widget";
import { customWidgetObject } from "next-vibe/unified-ui/_shared/utils";
import {
  requestField,
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import { billMailboxErrors } from "@/messenger/system-mailbox/bills/error-types";

import { scopedTranslation } from "./i18n";

const render = lazyWidget(() => import("./widget"));

const reviewedBill = z.strictObject({
  billId: z.uuid(),
  evidenceId: z.uuid(),
  reverseCharge: z
    .strictObject({
      base: z.number().positive(),
      ratePercent: z.number().positive().max(100),
      eurBase: z.number().positive().optional(),
      taxDate: z.iso.date().optional(),
    })
    .nullable(),
});

export const reviewedBillsSchema = z.array(reviewedBill).max(25);
export type ReviewedBill = z.output<typeof reviewedBill>;

const count = z.number().int().nonnegative();
const summary = z.object({
  dryRun: z.boolean(),
  providerBindings: count,
  monitoringReadings: count,
  providerDocuments: count,
  prepaidFunding: count,
  processorFeeSources: count,
  processorFeesWithoutBill: count,
  processorFeesWithAmbiguousOwner: count,
  mailbox: z.object({
    status: z.enum(["scanned", "blocked", "disabled"]),
    preview: z.boolean(),
    scanned: count,
    newDrafts: count,
    existing: count,
    review: count,
    skipped: count,
    limitReached: z.boolean(),
  }),
  approvals: z.object({
    eligible: count,
    posted: count,
    replayed: count,
    blocked: count,
  }),
});

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["finance", "supplier-evidence", "automation"],
  aliases: ["supplier-costs-run"],
  title: "title",
  titleShort: "title",
  description: "description",
  category: "finance",
  subCategory: "Finance: Suppliers",
  icon: "building",
  tags: ["title"],
  allowedRoles: [
    UserRole.ADMIN,
    UserRole.CRON_ALLOWED,
    UserRole.AI_TOOL_OFF,
    UserRole.MCP_OFF,
    UserRole.SKILL_OFF,
  ],
  fields: customWidgetObject({
    usage: { request: "data", response: true },
    render,
    children: {
      companyId: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.ENTITY_PICKER,
        label: "company",
        schema: z.uuid().optional(),
        listEndpoint: async () =>
          (await import("@/companies/list/definition")).default.GET,
        labelField: "name",
      }),
      dryRun: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "preview",
        schema: z.boolean().default(true),
      }),
      from: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "from",
        schema: z.iso.date().optional(),
      }),
      through: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "through",
        schema: z.iso.date().optional(),
      }),
      scanMailbox: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "scanMailbox",
        schema: z.boolean().default(true),
      }),
      limit: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.NUMBER,
        label: "mailLimit",
        schema: z.coerce.number().int().min(1).max(120).default(25),
      }),
      reviewedBills: requestField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.JSON,
        label: "reviewedBills",
        schema: z.string().max(12000).optional(),
      }),
      summary: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "result",
        schema: summary,
      }),
    },
  }),
  errorTypes: billMailboxErrors,
  successTypes: { title: "title", description: "result" },
  examples: {
    requests: {
      default: {
        companyId: "00000000-0000-4000-8000-000000000001",
        dryRun: true,
        scanMailbox: true,
        limit: 25,
      },
    },
    responses: {
      default: {
        summary: {
          dryRun: true,
          providerBindings: 0,
          monitoringReadings: 0,
          providerDocuments: 0,
          prepaidFunding: 0,
          processorFeeSources: 0,
          processorFeesWithoutBill: 0,
          processorFeesWithAmbiguousOwner: 0,
          mailbox: {
            status: "disabled",
            preview: true,
            scanned: 0,
            newDrafts: 0,
            existing: 0,
            review: 0,
            skipped: 0,
            limitReached: false,
          },
          approvals: { eligible: 0, posted: 0, replayed: 0, blocked: 0 },
        },
      },
    },
  },
});

export type AutomationInput = typeof POST.types.RequestOutput;
export type AutomationOutput = typeof POST.types.ResponseOutput;
export default { POST };
