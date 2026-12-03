import { and, eq } from "drizzle-orm";
import { endpointToUrlSegment } from "next-vibe/core/core-utils/path";
import { db } from "next-vibe/database";
import { atlasRequest } from "next-vibe/tooling/testing/e2e/atlas-request";
import { useE2E } from "next-vibe/tooling/testing/e2e/harness";
import { createTestUser, deleteTestUser } from "next-vibe/tooling/testing/testing-suite/test-users";
import { scopedTranslation as actionCopy } from "next-vibe/unified-ui/templates/action/i18n";
import type { Locator } from "playwright";
import { describe, expect } from "vitest";
import { z } from "zod";

import { authAtlas, saveAdminViewMatrix } from "@/chart-of-accounts/tests/atlas-workflow-fixture";
import { resolveTestAdminUser } from "next-vibe/tooling/testing/testing-suite/resolve-test-user";

import { creditPacks, creditWallets } from "../db";
import { CreditGrantReason } from "../enum";
import { scopedTranslation as creditsCopy } from "../i18n";
import definitions from "./definition";

const SHOTS = "../coverage/catalog/e2e";

describe("Admin credit grant", () => {
  const e2e = useE2E("credits/admin-grant");
  for (const locale of ["en-US", "de-DE", "sk-SK"] as const) {
    e2e.it(`${locale}: verifies a disposable account and grants it credits`, async (fixtures) => {
      const { page, capture } = fixtures;
      let userId: string | undefined;
      fixtures.cleanup(async () => {
        if (userId) {
          await deleteTestUser(userId);
        }
      });
      const email = fixtures.uniqueEmail(`grant-${locale}`);
      const account = await createTestUser(email, "Grant fixture");
      if (!account.success) {
        expect.fail(account.message);
      }
      userId = account.data.user.id;
      const header = await authAtlas(fixtures, await resolveTestAdminUser());
      const http = atlasRequest(header.authorization.slice("Bearer ".length), header.cookie);
      const { t } = creditsCopy.scopedT(locale);
      const { t: actionT } = actionCopy.scopedT(locale);
      // Scoped to the tool body: the admin sidebar also has a "Grant credits" entry.
      const tool = page.locator('[id^="admin-tool-"]');
      const button = (name: string): Locator => tool.getByRole("button", { name, exact: true }).filter({ visible: true });

      // Step 1: verify the recipient by email.
      await fixtures.goto(`/tools/${endpointToUrlSegment(definitions.GET)}`, locale);
      const lookup = page.getByRole("textbox", { name: t("adminAdd.recipient.lookup"), exact: true }).filter({ visible: true });
      await lookup.fill(email);
      const verified = await capture(definitions.GET, () => button(t("adminAdd.recipient.verify")).click());
      expect(verified.response.success).toBe(true);
      const grant = button(t("adminAdd.recipient.grant"));
      await grant.waitFor();
      await saveAdminViewMatrix(page, SHOTS, `grant-verified-${locale}`, async () => {
        await grant.waitFor();
      });

      // Step 2: amount, preview, submit.
      await grant.click();
      const amount = page.getByRole("spinbutton", { name: t("adminAdd.post.amount.label"), exact: true })
        .or(page.getByRole("textbox", { name: t("adminAdd.post.amount.label"), exact: true }))
        .filter({ visible: true }).first();
      await page.getByRole("combobox", { name: t("adminAdd.post.reason.label"), exact: true }).filter({ visible: true }).click();
      await page.getByRole("option", { name: t(CreditGrantReason.FEEDBACK), exact: true }).click();
      const review = button(actionT("grantReview"));
      await review.waitFor();
      for (const invalid of ["1e3", "0x10", "1.5", "10001"]) {
        await amount.fill(invalid);
        expect(await review.isDisabled()).toBe(true);
      }
      await amount.fill("001234");
      const firstReview = await capture(definitions.GET, () => review.click());
      expect(firstReview.response.success).toBe(true);
      const confirmLabel = actionT("grantConfirm", {
        amount: new Intl.NumberFormat(locale).format(1234),
        target: email,
      });
      const confirm = button(confirmLabel);
      await confirm.waitFor();
      await button(actionT("edit")).click();
      expect(await amount.inputValue()).toBe("001234");
      await capture(definitions.GET, () => review.click());
      await confirm.waitFor();
      await saveAdminViewMatrix(page, SHOTS, `grant-amount-${locale}`, async () => {
        await confirm.waitFor();
      });
      const granted = await capture(definitions.POST, () => confirm.click());
      expect(granted.response.success).toBe(true);
      const request = definitions.POST.requestSchema.parse(granted.requestBody);
      expect(request).toMatchObject({ targetUserId: userId, amount: 1234, reason: CreditGrantReason.FEEDBACK });
      expect(Boolean(request.review)).toBe(true);
      const responseSchema = z.object({ success: z.literal(true), data: definitions.POST.responseSchema });
      const firstResult = granted.response.success ? granted.response.data.actionResult : undefined;
      expect(firstResult?.selection.records).toEqual([{ recordOf: "customer", id: userId }]);
      const retried = await http.post(`/api/${locale}/credits/admin-add`, { data: request });
      expect(retried.ok).toBe(true);
      const replay = responseSchema.parse(await retried.json()).data.actionResult;
      expect(replay?.disposition).toBe("already-committed");
      expect(replay?.receipt.id).toBe(firstResult?.receipt.id);

      const packs = await db
        .select({
          originalAmount: creditPacks.originalAmount,
          remaining: creditPacks.remaining,
          source: creditPacks.source,
          grantReason: creditPacks.grantReason,
        })
        .from(creditPacks)
        .innerJoin(creditWallets, eq(creditWallets.id, creditPacks.walletId))
        .where(and(eq(creditWallets.userId, userId), eq(creditPacks.originalAmount, 1234)));
      expect(packs).toHaveLength(1);
      expect(packs[0]?.remaining).toBe(1234);
      expect(packs[0]?.grantReason).toBe(CreditGrantReason.FEEDBACK);

      const ledger = button(t("adminAdd.recipient.openLedger"));
      await ledger.waitFor();
      await saveAdminViewMatrix(page, SHOTS, `grant-done-${locale}`, async () => {
        await ledger.waitFor();
      });
    }, 420_000);
  }
});
