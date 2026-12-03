import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { Locator, Page } from "playwright";

import { scopedTranslation } from "./i18n";

export async function waitForToolsShell(page: Page): Promise<void> {
  await page.locator('#admin-tools-toolbar[data-admin-ready="true"]').waitFor();
}

export function toolsShellNavigation(
  page: Page,
  locale: CountryLanguage,
): Locator {
  const { t } = scopedTranslation.scopedT(locale);
  return page.getByRole("navigation", { name: t("navigation"), exact: true });
}

export async function selectToolsCompany(
  page: Page,
  locale: CountryLanguage,
  company: string,
): Promise<void> {
  const { t } = scopedTranslation.scopedT(locale);
  await waitForToolsShell(page);
  await page.getByRole("button", { name: t("you"), exact: true }).click();
  await page
    .getByRole("menu")
    .getByRole("menuitemradio", { name: company, exact: true })
    .click();
}
