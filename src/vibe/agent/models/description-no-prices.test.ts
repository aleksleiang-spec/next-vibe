/**
 * Model descriptions never quote a price.
 *
 * Descriptions render on the model pages, in the model selector, in the AI
 * model list and on the CLI, next to the live computed price. A number baked
 * into the copy goes stale on the next markup or provider price change (the
 * 2026-12-04 markup change left "under 1 credit" on a 1.7 credit model).
 * Relative claims ("half the price of X", "among the cheapest") survive a
 * uniform markup change; absolute credit or dollar amounts do not.
 */

import { describe, expect, it } from "bun:test";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";

import { scopedTranslation } from "../i18n";
import { allModelDefinitions } from "./all-models";

const LOCALES: readonly CountryLanguage[] = [
  "en-GLOBAL",
  "de-DE",
  "pl-PL",
  "es-ES",
  "fr-FR",
  "it-IT",
  "sk-SK",
  "hi-IN",
  "pt-BR",
  "id-ID",
];

/** A number followed by the word credit in any supported language, or a dollar amount. */
const PRICE_PATTERN =
  /\d+(?:[.,]\d+)?\s*(?:credit|kredyt|crédit|kredit|credit[oi]|crédito|क्रेडिट)|\$\s?\d/iu;

describe("model descriptions", () => {
  for (const locale of LOCALES) {
    it(`${locale}: quote no credit or dollar amounts`, () => {
      const { t } = scopedTranslation.scopedT(locale);
      const offenders = [
        ...new Set(allModelDefinitions.map((def) => def.description)),
      ]
        .map((key) => ({ key, text: t(key) }))
        .filter(({ text }) => PRICE_PATTERN.test(text))
        .map(({ key, text }) => `${key}: ${text}`);
      expect(offenders).toEqual([]);
    });
  }
});
