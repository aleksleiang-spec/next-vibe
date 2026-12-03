import { E2E_LOCALE } from "next-vibe/tooling/testing/e2e/config";
import { useE2E } from "next-vibe/tooling/testing/e2e/harness";
import { resolveTestAdminUser } from "next-vibe/tooling/testing/testing-suite/resolve-test-user";
import type { Locator, Page } from "playwright";
import { describe, expect } from "vitest";

import profitLoss from "@/chart-of-accounts/reports/profit-loss/definition";
import {
  authAtlas,
  prepareAtlasCompany,
} from "@/chart-of-accounts/tests/atlas-workflow-fixture";
import { workspaceCompanyCookieName } from "@/companies/_shared/workspace-company";

import { createE2ECreditUser } from "../agent/ai-stream/testing/e2e-credit-user";
import { UserPermissionRole } from "../identity/roles/enum";
import { scopedTranslation as widgetsTranslation } from "../unified-ui/hooks/i18n";
import helpEndpoints from "./definition";
import { scopedTranslation } from "./i18n";
import { scopedTranslation as libraryTranslation } from "./library/i18n";
import { scopedTranslation as shellTranslation } from "./shell/i18n";
import { waitForToolsShell } from "./shell/test-helpers";

const endpoint = helpEndpoints.GET;
const TOOLS_PAGE = "/tools";
const { t } = scopedTranslation.scopedT(E2E_LOCALE);
const { t: shellT } = shellTranslation.scopedT(E2E_LOCALE);
const { t: libraryT } = libraryTranslation.scopedT(E2E_LOCALE);
const { t: widgetsT } = widgetsTranslation.scopedT(E2E_LOCALE);

/** The search box, once React owns it (SSR markup is wiped by hydration). */
function searchBox(page: Page): Locator {
  return page
    .locator(
      `[data-hydrated] input[placeholder="${t("taskHome.searchPlaceholder")}"]`,
    )
    .first();
}

/** Ready once the search box is interactive. */
function searchReady(page: Page): () => Promise<void> {
  return async (): Promise<void> => {
    await waitForToolsShell(page);
    await searchBox(page).waitFor({ state: "visible" });
  };
}

describe("E2E: /tools tool browser", () => {
  const e2e = useE2E("help-tool");

  e2e.it(
    "searching filters the list server-side to matching tools",
    async (fixtures) => {
      const { gotoReady, page, capture } = fixtures;
      await authAtlas(fixtures, await resolveTestAdminUser());
      await gotoReady(`${TOOLS_PAGE}?catalog=all&sf=web`, searchReady(page));

      const call = await capture(endpoint, async () => {
        await searchBox(page).fill("search");
      });
      expect(call.response.success, JSON.stringify(call.response)).toBe(true);
      if (!call.response.success) {
        return;
      }
      expect(call.requestBody).toMatchObject({ query: "search" });

      const tools = call.response.data.tools;
      expect(tools.length).toBeGreaterThan(0);
      expect(tools.some((tool) => tool.name.includes("search"))).toBe(true);
    },
  );

  e2e.it(
    "a paginated search URL fetches and renders exactly that page",
    async (fixtures) => {
      const { gotoReady, page, capture } = fixtures;
      await authAtlas(fixtures, await resolveTestAdminUser());
      const pageSize = 3;
      await gotoReady(
        `${TOOLS_PAGE}?catalog=all&q=s&ps=${pageSize}&p=2`,
        searchReady(page),
      );
      // The matching page may be seeded by SSR. A manual refresh must keep the same filters.
      const call = await capture(endpoint, async () => {
        await page
          .getByRole("button", { name: t("catalog.searchAction"), exact: true })
          .first()
          .click();
      });
      expect(call.response.success, JSON.stringify(call.response)).toBe(true);
      if (!call.response.success) {
        return;
      }
      expect(call.requestBody).toMatchObject({
        statsFilter: "web",
        query: "s",
        page: "2",
        pageSize: String(pageSize),
      });
      const tools = call.response.data.tools;
      expect(tools).toHaveLength(pageSize);
      expect(call.response.data.matchedCount).toBeGreaterThan(pageSize * 2);

      await page
        .getByText(
          t("admin.resultsFor", {
            query: "s",
            count: call.response.data.matchedCount,
          }),
          {
            exact: true,
          },
        )
        .waitFor({ state: "visible" });
      expect(await searchBox(page).inputValue()).toBe("s");
    },
  );

  e2e.it(
    "the legacy pinned view paginates for an authenticated operator",
    async (fixtures) => {
      const { gotoReady, page, capture } = fixtures;
      await authAtlas(fixtures, await resolveTestAdminUser());
      const pageSize = 2;
      await gotoReady(
        `${TOOLS_PAGE}?sf=webPinned&q=s&ps=${pageSize}`,
        searchReady(page),
      );
      const call = await capture(endpoint, async () => {
        await page
          .getByRole("button", { name: t("catalog.searchAction"), exact: true })
          .first()
          .click();
      });
      expect(call.response.success, JSON.stringify(call.response)).toBe(true);
      if (!call.response.success) {
        return;
      }
      expect(call.requestBody).toMatchObject({
        query: "s",
        pageSize: String(pageSize),
      });
      const { tools, matchedCount } = call.response.data;
      expect(matchedCount).toBeGreaterThan(0);
      expect(tools).toHaveLength(Math.min(pageSize, matchedCount));

      await page
        .getByText(
          matchedCount === 1
            ? t("admin.resultsForOne", { query: "s" })
            : t("admin.resultsFor", { query: "s", count: matchedCount }),
          {
            exact: true,
          },
        )
        .waitFor({ state: "visible" });
      expect(
        await page.getByText(t("aiTools.modal.searchNoResults")).count(),
      ).toBe(0);
    },
  );

  e2e.it(
    "opens the legacy profit and loss URL with its authorized company and dates",
    async (fixtures) => {
      const { page, context, baseUrl, gotoReady } = fixtures;
      const company = await prepareAtlasCompany(fixtures, "Shell report books");
      await context.addCookies([
        {
          name: workspaceCompanyCookieName(company.userId),
          value: company.companyId,
          url: baseUrl,
        },
      ]);

      const [report] = await Promise.all([
        page.waitForResponse((response) => {
          const url = new URL(response.url());
          return (
            url.pathname.endsWith("/chart-of-accounts/reports/profit-loss") &&
            url.searchParams.get("companyId") === company.companyId &&
            url.searchParams.get("from") === "2026-01-01" &&
            url.searchParams.get("to") === "2026-11-30"
          );
        }),
        gotoReady(
          "/tools/coa-profit-loss?from=2026-01-01&arg.to=2026-11-30&shell=library",
          () => page.locator("#admin-tool-coa-profit-loss").waitFor(),
        ),
      ]);
      expect(report.status()).toBe(200);
      expect(new URL(page.url()).pathname).toBe(
        `/${E2E_LOCALE}/tools/coa-profit-loss`,
      );
      expect(await page.locator("#platform-admin-navigation").count()).toBe(0);

      const trialBalance = page.locator("#admin-tool-coa-trial-balance");
      await gotoReady(
        "/tools/coa-trial-balance?arg.from=2026-02-01&arg.to=2026-10-31",
        () => trialBalance.waitFor(),
      );
      await waitForToolsShell(page);
      await page.keyboard.press("Control+k");
      const palette = page.getByRole("dialog");
      const search = palette.getByRole("textbox");
      const query = "coa-profit-loss";
      await search.fill(query);
      const { GET } = profitLoss;
      const title = GET.scopedTranslation
        .scopedT(E2E_LOCALE)
        .t(GET.titleShort ?? GET.title);
      await palette
        .getByRole("button")
        .filter({ hasText: title })
        .first()
        .click();
      await page.waitForURL(
        (url) =>
          url.pathname.endsWith("/tools/coa-profit-loss") &&
          url.searchParams.get("arg.companyId") === company.companyId &&
          !url.searchParams.has("palette"),
      );
      await palette.waitFor({ state: "hidden" });
      await page.goBack();
      await search.waitFor();
      await trialBalance.waitFor();
      expect(await page.locator("#admin-tool-coa-profit-loss").count()).toBe(0);
      expect(new URL(page.url()).searchParams.get("arg.from")).toBe(
        "2026-02-01",
      );
      expect(await search.inputValue()).toBe(query);
      expect(
        await search.evaluate(
          (input) => input === input.ownerDocument.activeElement,
        ),
      ).toBe(true);
      await page.goForward();
      const reportPage = page.locator("#admin-tool-coa-profit-loss");
      await reportPage.waitFor();
      await palette.waitFor({ state: "hidden" });
      await reportPage
        .getByRole("button", {
          name: GET.scopedTranslation
            .scopedT(E2E_LOCALE)
            .t("journalList.widget.back"),
          exact: true,
        })
        .click();
      await search.waitFor();
      expect(await search.inputValue()).toBe(query);
    },
  );

  e2e.it(
    "uses the phone workspace chrome for a real customer and hides company tools",
    async (fixtures) => {
      const { page, cleanup, gotoReady } = fixtures;
      const customer = await createE2ECreditUser("r-shell-customer", 0);
      cleanup(customer.remove);
      expect(customer.user.roles).toContain(UserPermissionRole.CUSTOMER);
      expect(customer.user.roles).not.toContain(UserPermissionRole.ADMIN);
      await authAtlas(fixtures, customer.user);
      await page.setViewportSize({ width: 390, height: 844 });
      await gotoReady(TOOLS_PAGE, () => waitForToolsShell(page));

      const nav = page.getByRole("navigation", {
        name: shellT("navigation"),
        exact: true,
      });
      expect(await nav.getByRole("button").allTextContents()).toEqual([
        shellT("today"),
        shellT("search"),
        shellT("library"),
        shellT("you"),
      ]);
      await nav
        .getByRole("button", { name: shellT("you"), exact: true })
        .click();
      await page
        .getByRole("menuitem", { name: shellT("account"), exact: true })
        .waitFor();
      expect(
        await page.getByText(shellT("company"), { exact: true }).count(),
      ).toBe(0);
      expect(
        await page
          .getByRole("menuitem", { name: shellT("roleLens"), exact: true })
          .count(),
      ).toBe(0);
      await page.keyboard.press("Escape");

      await nav
        .getByRole("button", { name: shellT("library"), exact: true })
        .click();
      await page
        .getByRole("heading", { name: libraryT("yourLibrary"), exact: true })
        .waitFor();
      await page.waitForURL(
        (url) => url.searchParams.get("shell") === "library",
      );
      await gotoReady("/tools/coa-profit-loss", () =>
        page
          .getByText(widgetsT("widgets.toolUnavailable.unknownTitle"), {
            exact: true,
          })
          .waitFor(),
      );
      expect(await page.locator('[id^="admin-tool-"]').count()).toBe(0);
    },
  );

  e2e.it(
    "gives a signed-out user the same generic state at real and missing tool URLs",
    async ({ context, page, gotoReady }) => {
      await context.clearCookies();
      const title = page.getByText(
        widgetsT("widgets.toolUnavailable.unknownTitle"),
        {
          exact: true,
        },
      );
      const message = page.getByText(
        widgetsT("widgets.toolUnavailable.unknownMessage"),
        {
          exact: true,
        },
      );

      for (const route of [
        "/tools/coa-profit-loss",
        "/tools/nonexistent-shell-fixture",
      ]) {
        await gotoReady(route, () => title.waitFor());
        await message.waitFor();
        expect(await page.locator("#admin-tools-toolbar").count()).toBe(0);
        expect(await page.locator('[id^="admin-tool-"]').count()).toBe(0);
      }
    },
  );
});
