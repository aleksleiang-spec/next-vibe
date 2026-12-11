export const translations = {
  title: "Financial statements",
  description:
    "Prepare a balance sheet and income statement from posted journals. Review both fiscal years before export.",
  company: "Company",
  year: "Fiscal year start (year)",
  classification: "Reporting size under local rules",
  country: "Country",
  currency: "Functional currency",
  current: "Current year",
  previous: "Prior year",
  form: "Authority form",
  lines: "Statement rows",
  accounts: "Ledger accounts",
  checks: "Reconciliation differences (current / prior)",
  blockers: "Items to resolve",
  downloadWorksheet: "Download evidence worksheet",
  downloadXml: "Download validated XML",
  reviewToken: "Worksheet fingerprint",
  preparedAt: "Worksheet prepared",
  ready: "Statements worksheet ready",
  export: "Review for XML export",
  exportDescription:
    "Enter the accountant’s evidence and validate the statement figures against the authority’s XML schema.",
  review: "Accountant’s review reference",
  notes: "Signed-off notes reference",
  largeSchedules: "Cash flow and changes-in-equity schedules reference",
  reviewed:
    "I confirm that both years and the filing details have been reviewed.",
  nace: "SK NACE (e.g. 62.01.0)",
  street: "Registered street",
  buildingNumber: "Building number",
  registrationReference: "Commercial register and entry number",
  preparedOn: "Statement preparation date",
  approvedOn: "Approval date (if approved)",
  prepare: "Prepare worksheet",
  validate: "Validate and prepare XML",
  validated: "XML validated against the official schema",
  attachNotes:
    "Attach the approved notes separately when filing. Save the evidence worksheet with the XML.",
  filing: "Open filing register draft",
  checklist:
    "Confirm the entity’s size, filing basis, applicable audit and disclosures, opening and prior-year figures, account analysis, balances without offsetting, closing FX and all tax and valuation adjustments. For the ordinary form, confirm that only the mapped sales make up statutory net turnover. Reference the signed-off workpapers and completed notes.",
  sources: "Authority sources",
  effectiveFrom: "Form effective from",
  mappedDates: "Mapping verification dates",
  rules: "Accounting rules",
  measure: "Finance Ministry measure",
  act: "Accounting Act",
  instructions: "Authority instructions",
  schema: "Official XSD and SHA-256",
  copied: "Copied",
  copyFailed: "Copy failed",
  copyWorksheet: "Copy worksheet",
  copyXml: "Copy XML",
  unavailable: "Unavailable",
  balance: "Balance sheet",
  income: "Income statement",
  trace: "Source accounts",
  turnover: "Net turnover",
  size: {
    micro: "Micro entity",
    small: "Small entity (ordinary form)",
    large: "Large entity (ordinary form)",
  },
  check: {
    trial: "Trial balance debit less credit",
    balance: "Assets less liabilities, equity and period result",
    result: "Balance-sheet result less income-statement result",
  },
  errors: {
    forbidden:
      "Access requires an active company accountant, administrator or owner.",
    invalid: "Check the company, fiscal year and filing inputs.",
    missing: "The company or reporting scope is unavailable.",
    conflict: "The statements could not be prepared for these inputs.",
    server: "The statements could not be prepared. Try again.",
    changed: "Prepare the worksheet again and review the new figures.",
  },
  blocker: {
    entity:
      "This corporate statement form requires an eligible company. Use the ledger worksheet for an individual business.",
    country:
      "There is no verified statutory layout for this country. Use the ledger worksheet for review.",
    fiscal: "Confirm the fiscal-year start and select an ended fiscal year.",
    classification:
      "Confirm the reporting size under the applicable accounting rules.",
    effective: "The form or mapping has not been verified for these dates.",
    comparative:
      "The immediately preceding fiscal year has missing or overlapping accounting periods.",
    periods:
      "The current fiscal year has missing or overlapping accounting periods.",
    open: "Close this accounting period before exporting XML.",
    draft: "Post or resolve this draft journal before export.",
    empty:
      "There are no posted journals in this fiscal year to substantiate its figures.",
    limit:
      "The evidence limit was reached. Full-book reconciliation is unavailable.",
    currency:
      "Confirm the functional currency. The Slovak export requires EUR.",
    valuation:
      "This journal line has no usable amount in the functional currency. Review the booked FX rate and valuation.",
    journal:
      "Review journal integrity, the company and period links, and debit-credit equality.",
    mapping: "This account needs a reviewed statutory mapping.",
    maturity:
      "Provide the maturity, counterparty and debit or credit breakdown for this account.",
    correction:
      "Provide the gross amount, depreciation, impairment or valuation schedule for this account.",
    allocation:
      "Reconcile the opening, closing or prior-result allocation for this account.",
    sign: "This account has an opposite balance. Review reclassification and offsets.",
    trial: "Posted debits and credits differ.",
    balance: "Assets and financing plus the operating result differ.",
    result:
      "The balance-sheet result and the income statement disagree with the posted books.",
    rounding:
      "Whole-euro totals do not reconcile. Review statutory rounding without changing the books.",
    review: "Record the accountant’s review reference and confirm the review.",
    notes: "Provide the reference to the separately prepared statutory notes.",
    largeSchedules:
      "Provide the reference for the large-entity cash flow and changes-in-equity schedules in the notes.",
    identity:
      "Check the legal name, DIČ, IČO, address, SK NACE, register and statement dates.",
    validator:
      "Official XSD validation could not be completed. No XML was created.",
    changed:
      "The company, scope or books changed after review. Prepare the worksheet again.",
  },
};
