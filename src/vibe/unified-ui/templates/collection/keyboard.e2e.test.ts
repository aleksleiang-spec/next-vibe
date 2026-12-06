import { randomUUID } from "node:crypto";

import { createE2ECreditUser } from "next-vibe/agent/ai-stream/testing/e2e-credit-user";
import { db } from "next-vibe/database";
import { waitForToolsShell } from "next-vibe/help-tool/shell/test-helpers";
import { E2E_LOCALE } from "next-vibe/tooling/testing/e2e/config";
import { useE2E } from "next-vibe/tooling/testing/e2e/harness";
import { resolveTestAdminUser } from "next-vibe/tooling/testing/testing-suite/resolve-test-user";
import { describe, expect } from "vitest";

import { authAtlas } from "@/chart-of-accounts/tests/atlas-workflow-fixture";
import { paymentTransactions } from "@/payment/db";
import { PaymentProvider, PaymentStatus } from "@/payment/enum";

import { scopedTranslation } from "./i18n";

describe("Payment collection keyboard controls", () => {
  const e2e = useE2E("payment-collection-keyboard");
  e2e.it(
    "moves, previews and opens the same payment on a phone",
    async (fixtures) => {
      const { cleanup, gotoReady, page } = fixtures;
      const customer = await createE2ECreditUser("collection-keyboard", 0);
      cleanup(customer.remove);
      const earlier = randomUUID();
      await db.insert(paymentTransactions).values([
        {
          id: earlier,
          userId: customer.user.id,
          amount: "12.34",
          currency: "USD",
          status: PaymentStatus.SUCCEEDED,
          provider: PaymentProvider.STRIPE,
          createdAt: new Date("1998-09-09T08:00:00Z"),
        },
        {
          userId: customer.user.id,
          amount: "23.45",
          currency: "USD",
          status: PaymentStatus.SUCCEEDED,
          provider: PaymentProvider.STRIPE,
          createdAt: new Date("1998-09-09T13:00:00Z"),
        },
      ]);
      await authAtlas(fixtures, await resolveTestAdminUser());
      await page.setViewportSize({ width: 390, height: 844 });
      const { t } = scopedTranslation.scopedT(E2E_LOCALE);
      const rows = page.getByRole("button", {
        name: t("openNamed", { name: customer.email }),
        exact: true,
      });
      const previews = page.getByRole("button", {
        name: t("peekNamed", { name: customer.email }),
        exact: true,
      });
      const earlierRow = rows.nth(1);
      await gotoReady(
        "/tools/payment-processor?arg.from=1998-09-09&arg.to=1998-09-09",
        async () => {
          await waitForToolsShell(page);
          await earlierRow.waitFor();
        },
      );
      expect(await rows.count()).toBe(2);

      const first = await rows.first().boundingBox();
      expect(first).not.toBeNull();
      expect((first?.y ?? 844) + (first?.height ?? 0)).toBeLessThanOrEqual(844);

      const checkbox = page
        .getByRole("checkbox", {
          name: t("selectRow", { name: customer.email }),
          exact: true,
        })
        .nth(1);
      await checkbox.focus();
      await page.keyboard.press("Space");
      expect(await checkbox.isChecked()).toBe(true);
      expect(await page.getByRole("dialog").count()).toBe(0);

      const selectPage = page.getByRole("checkbox", {
        name: t("selectPage"),
        exact: true,
      });
      await selectPage.focus();
      await page.keyboard.press("Space");
      expect(await selectPage.isChecked()).toBe(true);
      await page.keyboard.press("Space");
      expect(await checkbox.isChecked()).toBe(false);

      await rows.first().focus();
      await page.keyboard.press("j");
      expect(
        await earlierRow.evaluate(
          (element) => element === element.ownerDocument.activeElement,
        ),
      ).toBe(true);
      const earlierPreview = previews.nth(1);
      await earlierPreview.focus();
      await page.keyboard.press("Space");
      const peek = page.getByRole("dialog");
      await peek.getByText(earlier, { exact: true }).waitFor();
      await page.keyboard.press("Escape");
      await peek.waitFor({ state: "hidden" });
      await page.waitForFunction(
        (id) => document.activeElement?.id === id,
        await earlierPreview.getAttribute("id"),
      );

      await earlierRow.focus();
      await page.keyboard.press("Enter");
      await page.waitForURL(
        (url) => url.searchParams.get("arg.transactionId") === earlier,
      );
    },
  );
});
