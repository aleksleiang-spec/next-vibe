/**
 * Chat Settings Enums
 */

import { createEnumOptions } from "next-vibe/unified-ui/_shared/enum";

import { scopedTranslation } from "./i18n";

/**
 * How thinking blocks and tool calls show in the linear chat view.
 * AUTO = open while the AI works, folded once the answer follows (the
 * behaviour before this setting existed, the default). COMPACT (beta) =
 * every run of steps folds into one row above the answer, like ChatGPT and
 * Claude. EXPANDED / COLLAPSED force every section open or folded.
 * HIDDEN is a legacy value (12-04, rejected) that reads as AUTO; it stays in
 * the DB list so stored rows keep parsing.
 */
export const {
  enum: DetailsDisplay,
  options: DetailsDisplayOptions,
  Value: DetailsDisplayValue,
} = createEnumOptions(scopedTranslation, {
  AUTO: "enums.detailsDisplay.auto",
  COMPACT: "enums.detailsDisplay.compact",
  EXPANDED: "enums.detailsDisplay.expanded",
  COLLAPSED: "enums.detailsDisplay.collapsed",
  HIDDEN: "enums.detailsDisplay.hidden",
});

/** Options still in beta: the settings UI marks them with a badge. */
export const DETAILS_DISPLAY_BETA: ReadonlySet<typeof DetailsDisplayValue> =
  new Set([DetailsDisplay.COMPACT]);

/** The choices the settings UI offers (legacy HIDDEN is not one of them). */
export const DetailsDisplaySelectableOptions = DetailsDisplayOptions.filter(
  (option) => option.value !== DetailsDisplay.HIDDEN,
);

/** Map legacy values onto a current choice: HIDDEN reads as AUTO. */
export function normalizeDetailsDisplay(
  value: typeof DetailsDisplayValue | null | undefined,
): typeof DetailsDisplayValue {
  return !value || value === DetailsDisplay.HIDDEN
    ? DetailsDisplay.AUTO
    : value;
}

export const DetailsDisplayDB = [
  DetailsDisplay.AUTO,
  DetailsDisplay.COMPACT,
  DetailsDisplay.EXPANDED,
  DetailsDisplay.COLLAPSED,
  DetailsDisplay.HIDDEN,
] as const;

/** Values a settings update may store: everything but the legacy HIDDEN. */
export const DetailsDisplaySelectableDB = [
  DetailsDisplay.AUTO,
  DetailsDisplay.COMPACT,
  DetailsDisplay.EXPANDED,
  DetailsDisplay.COLLAPSED,
] as const;
