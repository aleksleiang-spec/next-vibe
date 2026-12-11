import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import { Methods } from "next-vibe/core/definition/enums";
import { lazyWidget } from "next-vibe/unified-ui/_shared/lazy-widget";
import { customWidgetObject } from "next-vibe/unified-ui/_shared/utils";

import {
  companyField,
  exampleCompany,
  exampleFiling,
  filingErrors,
  filingIdField,
  operatorRoles,
  originalFields,
} from "../fields";
import { scopedTranslation } from "../i18n";

const OriginalWidget = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.FilingOriginalWidget })),
);

const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["tax", "filings", "original"],
  aliases: ["tax-filing-receipt"],
  category: "tax",
  icon: "download",
  title: "original.title",
  titleShort: "original.title",
  description: "original.description",
  tags: ["list.title"],
  allowedRoles: operatorRoles,
  ui: { canvas: "workspace", scope: "company" },
  options: {
    autoFetchRequires: ["companyId", "filingId"],
    formOptions: { autoSubmit: true, persistForm: false },
  },
  fields: customWidgetObject({
    render: OriginalWidget,
    usage: { request: "data", response: true },
    children: {
      companyId: companyField,
      filingId: filingIdField,
      ...originalFields,
    },
  }),
  errorTypes: filingErrors,
  successTypes: {
    title: "original.title",
    description: "original.description",
  },
  examples: {
    requests: {
      default: { companyId: exampleCompany, filingId: exampleFiling },
    },
    responses: {
      default: {
        filename: "authority-receipt.pdf",
        mimeType: "application/pdf",
        sha256: "a".repeat(64),
        contents: "JVBERi0=",
      },
    },
  },
});

export type FilingOriginalInput = typeof GET.types.RequestOutput;
export type FilingOriginalOutput = typeof GET.types.ResponseOutput;
export default { GET };
