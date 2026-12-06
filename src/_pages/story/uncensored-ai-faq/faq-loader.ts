/**
 * Server loader for the uncensored AI FAQ (page and /llms.txt). Every number
 * is read at render time (model registry + env availability, products,
 * free-credit constants, API rule) through the loaders the comparison pages
 * use, so the answers never drift from the product.
 */

import { getEnvAvailability } from "next-vibe/agent/env-availability";
import { isUncensoredContent } from "next-vibe/agent/models/uncensored-consent/constants";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";

import { listModelFacts } from "@/_pages/models/_shared/model-facts";
import { uncensoredKind } from "@/_pages/models/_shared/model-format";
import { getApiAccessPrices } from "@/api-keys/access";
import { buildPublicApiBaseUrl } from "@/api-keys/coding-tools";
import { configScopedTranslation } from "@/env/i18n";
import { scopedTranslation as productsScopedTranslation } from "@/products/i18n";
import { getSubscriptionTiers } from "@/products/platform-products";

import { loadUsFacts, usParams } from "../compare/_shared/us-facts";
import type { UncensoredFaqData } from "./faq-data";

export async function loadUncensoredFaqData(
  locale: CountryLanguage,
): Promise<UncensoredFaqData> {
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const { t: productT } = productsScopedTranslation.scopedT(locale);
  const [facts, availability] = await Promise.all([
    loadUsFacts(locale),
    getEnvAvailability(),
  ]);
  const models = listModelFacts(availability)
    .filter((model) => !model.isLegacy && isUncensoredContent(model.content))
    .toSorted(
      (a, b) =>
        a.creditsPerMessage - b.creditsPerMessage ||
        a.name.localeCompare(b.name),
    )
    .map((model) => ({
      id: model.id,
      slug: model.slug,
      name: model.name.trim(),
      kind: uncensoredKind(model) ?? "unlisted",
      contextWindow: model.contextWindow,
      creditsPerMessage: model.creditsPerMessage,
    }));
  const plans = getSubscriptionTiers(locale).map((tier) => ({
    name: productT(tier.name),
    price: tier.priceLabel,
    credits: tier.creditsLabel,
  }));
  const apiBaseUrl = buildPublicApiBaseUrl(
    configT("websiteUrl").replace(/\/+$/, ""),
    locale,
  );
  // Whole prices read cleaner in an answer ("$5", not "$5.00"), the same
  // format as the key facts.
  const params = {
    ...usParams(facts),
    packPrice: getApiAccessPrices(locale).packPrice,
  };
  return { locale, params, models, plans, apiBaseUrl };
}
