import { useE2E } from "next-vibe/tooling/testing/e2e/harness";
import { resolveTestAdminUser } from "next-vibe/tooling/testing/testing-suite/resolve-test-user";
import type { Route } from "playwright";
import { describe, expect } from "vitest";

import {
  authAtlas,
  saveAdminViewMatrix,
} from "@/chart-of-accounts/tests/atlas-workflow-fixture";

import { scopedTranslation as chartTranslation } from "../dataflow/i18n";
import { scopedTranslation } from "./i18n";
import { scopedTranslation as libraryTranslation } from "./library/i18n";
import { scopedTranslation as shellTranslation } from "./shell/i18n";
import { toolsShellNavigation } from "./shell/test-helpers";

describe("Cold tools navigation", () => {
  const e2e = useE2E("help-tool/cold-tool-recovery");
  e2e.it(
    "lets the admin retry a stalled definition without changing the requested tool",
    async (fixture) => {
      const { page } = fixture;
      await authAtlas(fixture, await resolveTestAdminUser());
      const locale = "sk-SK";
      const { t } = scopedTranslation.scopedT(locale);
      const url = "/tools/credits-purchased";
      const definitionUrl =
        "**/src/credits/data-sources/credits-purchased/definition.ts*";
      const held = Promise.withResolvers<Route>();
      await page.route(definitionUrl, (route) => held.resolve(route), {
        times: 1,
      });
      const navigated = page.goto(`${fixture.baseUrl  }/${  locale  }${url}`, {
        waitUntil: "commit",
      });
      expect((await navigated)?.ok()).toBe(true);
      const request = await held.promise;
      expect(request.request().resourceType()).toBe("script");
      await page
        .getByText(t("catalog.openError"), { exact: true })
        .waitFor({ timeout: 30_000 });
      await saveAdminViewMatrix(page, "analytics", "cold-tool-retry-sk");
      const retry = page
        .getByRole("button", { name: t("catalog.retry"), exact: true })
        .first();
      const [navigationResponse] = await Promise.all([
        page.waitForResponse(
          (reply) =>
            reply.request().isNavigationRequest() &&
            new URL(reply.url()).pathname.endsWith(url),
        ),
        retry.click(),
      ]);
      await request.abort().catch(() => undefined);
      expect(navigationResponse.ok()).toBe(true);
      await page
        .getByRole("combobox", {
          name: chartTranslation.scopedT(locale).t("dataSourceWidget.period"),
        })
        .waitFor();
      expect(new URL(page.url()).pathname).toBe(`/${  locale  }${url}`);
    },
    100000,
  );
  e2e.it(
    "keeps Library usable during the returning Today read",
    async (fixture) => {
      const { page } = fixture;
      await authAtlas(fixture, await resolveTestAdminUser());
      const locale = "en-US";
      const { t: shellT } = shellTranslation.scopedT(locale);
      const { t: libraryT } = libraryTranslation.scopedT(locale);
      await fixture.goto("/tools?cat=ai", locale);
      await page
        .locator('#admin-tools-toolbar[data-admin-ready="true"]')
        .waitFor();
      const nav = toolsShellNavigation(page, locale);
      const held = Promise.withResolvers<Route>();
      await page.route(
        (url) => url.pathname.endsWith("/vibe/help-tool"),
        (route) => held.resolve(route),
        { times: 1 },
      );
      await nav
        .getByRole("button", { name: shellT("today"), exact: true })
        .click();
      const request = await held.promise;
      expect(request.request().method()).toBe("GET");
      await nav
        .getByRole("button", { name: shellT("library"), exact: true })
        .click();
      await page.waitForURL(
        (url) => url.searchParams.get("shell") === "library",
      );
      await page
        .getByRole("heading", { name: libraryT("library"), exact: true })
        .waitFor();
      await request.continue().catch(() => undefined);
    },
    90000,
  );
});
