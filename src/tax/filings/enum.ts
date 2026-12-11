import { createEnumOptions } from "next-vibe/unified-ui/_shared/enum";

import { scopedTranslation } from "./i18n";

export const { enum: FilingKind, options: FilingKindOptions } =
  createEnumOptions(scopedTranslation, {
    VAT: "kinds.vat",
    CONTROL: "kinds.control",
    STATEMENTS: "kinds.statements",
  });
export const FilingKindDB = [
  FilingKind.VAT,
  FilingKind.CONTROL,
  FilingKind.STATEMENTS,
] as const;

export const { enum: FilingMode, options: FilingModeOptions } =
  createEnumOptions(scopedTranslation, {
    MANUAL: "modes.manual",
    SANDBOX: "modes.sandbox",
  });
export const FilingModeDB = [FilingMode.MANUAL, FilingMode.SANDBOX] as const;

export const { enum: FilingStatus } = createEnumOptions(scopedTranslation, {
  DRAFT: "statuses.draft",
  DOWNLOADED: "statuses.downloaded",
  SIMULATED: "statuses.simulated",
  CONFIRMED: "statuses.confirmed",
});
export const FilingStatusDB = [
  FilingStatus.DRAFT,
  FilingStatus.DOWNLOADED,
  FilingStatus.SIMULATED,
  FilingStatus.CONFIRMED,
] as const;

export const { enum: FilingRelation, options: FilingRelationOptions } =
  createEnumOptions(scopedTranslation, {
    CORRECTION: "relations.correction",
    REPLACEMENT: "relations.replacement",
  });
export const FilingRelationDB = [
  FilingRelation.CORRECTION,
  FilingRelation.REPLACEMENT,
] as const;

export const { enum: FilingSource } = createEnumOptions(scopedTranslation, {
  REPORT: "sources.report",
  OPERATOR: "sources.operator",
});
export const FilingSourceDB = [
  FilingSource.REPORT,
  FilingSource.OPERATOR,
] as const;

export const { enum: FilingAction } = createEnumOptions(scopedTranslation, {
  EXPORT: "actions.export",
  SIMULATE: "actions.simulate",
  CONFIRM: "actions.confirm",
});
export const FilingActionDB = [
  FilingAction.EXPORT,
  FilingAction.SIMULATE,
  FilingAction.CONFIRM,
] as const;
