export const translations = {
  back: "Back",
  list: {
    title: "Filing register",
    description:
      "Track statutory filings and their original receipts by company and period.",
    empty: "No filings for this selection.",
    chooseCompany: "Choose a company to review its filings.",
    loading: "Loading filing history…",
    clearPeriod: "All periods",
    previous: "Previous",
    page: "Page {{page}}",
    next: "Next",
    total: "Filings",
  },
  draft: {
    title: "New filing draft",
    description:
      "Choose the filing type, period and workflow. The register keeps a fixed copy of the file.",
    save: "Save draft",
    saved: "Draft recorded",
    statementDates: "Enter both dates as YYYY-MM-DD.",
    vatPeriod:
      "Use YYYY-MM, YYYY-Q1 through YYYY-Q4, or YYYY for an annual filing.",
    controlHelp:
      "Leave the file blank to prepare a regular KVDPH from the report. Attach the official XML for a correction or replacement of a confirmed filing.",
    attachmentHelp:
      "Attach the exact PDF or XML you intend to file. Enter the form code shown on that file. Maximum 2 MiB.",
  },
  actions: {
    title: "Filing action",
    description: "Choose an action for this filing and review its details.",
    export: "Prepare download",
    simulate: "Run simulation",
    confirm: "Record authority receipt",
    saved: "Filing updated",
    save: "Apply",
    exportHelp:
      "Use the saved file in the authorized portal. Save the authority’s positive receipt to record it here.",
    simulationHelp:
      "This simulation runs locally and produces a test reference only.",
    confirmedHelp:
      "An operator recorded a positive receipt from the stated authority.",
    receiptHelp:
      "Enter the dates as YYYY-MM-DD and attach the original positive receipt as PDF or XML, up to 2 MiB.",
    attest:
      "I checked the authority’s positive receipt against this company, period and exact filing file.",
    saveOriginal: "Save original file",
    portal: "Filing portal",
    guide: "eDane official guide",
    form: "Official form or filing guide",
    report: "Open source report",
    replace: "Create replacement",
    correct: "Create correction",
  },
  original: {
    title: "Original authority receipt",
    description:
      "Download the exact file the operator attached when recording the receipt.",
  },
  fields: {
    company: "Company",
    filing: "Filing ID",
    country: "Country",
    kind: "Filing type",
    mode: "Workflow",
    status: "Status",
    source: "File source",
    period: "VAT period",
    from: "Period start",
    to: "Period end",
    form: "Form code",
    formFrom: "Form valid from",
    formTo: "Form valid through",
    previous: "Previous filing ID",
    relation: "Relationship",
    artifact: "Filing file",
    mediaType: "File type",
    original: "Original file",
    sha256: "SHA-256",
    created: "Draft recorded",
    operator: "Responsible user",
    platform: "Access channel",
    downloaded: "Download issued",
    resolved: "Outcome recorded",
    successor: "Newer filing ID",
    simulation: "Simulation reference",
    reference: "Authority receipt reference",
    issuer: "Issuing authority",
    submitted: "Submitted on",
    acknowledged: "Acknowledged on",
    receipt: "Positive authority receipt",
    page: "Page",
  },
  kinds: {
    vat: "VAT return",
    control: "VAT control statement",
    statements: "Financial statements",
  },
  modes: {
    manual: "Manual filing",
    sandbox: "Local sandbox",
  },
  statuses: {
    draft: "Draft",
    downloaded: "Downloaded",
    simulated: "Simulated",
    confirmed: "Confirmed by operator",
  },
  relations: {
    correction: "Correction of",
    replacement: "Replacement for",
  },
  sources: {
    report: "Generated from the report",
    operator: "Original supplied by operator",
  },
  errors: {
    invalid: "Check the filing fields.",
    forbidden: "This operation requires an authorized company role.",
    missing: "No filing or original matches this company and ID.",
    conflict:
      "This action conflicts with the filing’s current record, linked filing or receipt.",
    server: "The filing operation failed. Try again.",
    unsaved: "Review your unsaved changes.",
    period: "Enter a valid period for this filing type.",
    previous:
      "Choose a valid prior filing for the same company, form, period and workflow.",
    artifact: "Attach the exact PDF or XML and check the form code.",
    control:
      "The control statement must match the applicable official form, company, period and filing variant, and pass XSD validation.",
    receipt:
      "Attach a positive authority receipt and check its reference, dates and filing fingerprint.",
  },
};
