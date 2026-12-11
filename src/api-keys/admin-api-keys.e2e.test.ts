import { eq } from "drizzle-orm";
import { uiActionResultSchema } from "next-vibe/core/definition/ui-action-result";
import { parseSearchParams } from "next-vibe/core/route/next-request-parser";
import { makeHeadlessContext } from "next-vibe/core/execution-context";
import { db } from "next-vibe/database";
import { runEndpointByName } from "next-vibe/execute-tool/repository/run-endpoint-by-name";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { userRoles } from "next-vibe/identity/user/db";
import { createEndpointLogger } from "next-vibe/logger/server";
import { Platform } from "next-vibe/platforms/platforms";
import { atlasRequest } from "next-vibe/tooling/testing/e2e/atlas-request";
import { useE2E } from "next-vibe/tooling/testing/e2e/harness";
import { sendTestRequest } from "next-vibe/tooling/testing/testing-suite/send-test-request";
import {
  createTestUser,
  deleteTestUser,
} from "next-vibe/tooling/testing/testing-suite/test-users";
import { scopedTranslation as actionCopy } from "next-vibe/unified-ui/templates/action/i18n";
import { scopedTranslation as stateCopy } from "next-vibe/unified-ui/templates/states/i18n";
import { describe, expect } from "vitest";
import { z } from "zod";

import {
  authAtlas,
  saveAdminViewMatrix,
} from "@/chart-of-accounts/tests/atlas-workflow-fixture";
import { paymentTransactions } from "@/payment/db";
import { PaymentStatus } from "@/payment/enum";

import revocation from "./[id]/definition";
import { userApiKeys } from "./db";
import definition from "./definition";
import { scopedTranslation } from "./i18n";
import reviewDefinition from "./review/definition";

const locale = "en-US";
const apiPath = "/api/en-US/api-keys";
const browserExample = "local-test-placeholder";

describe("Account access keys in Atlas admin", () => {
  const e2e = useE2E("api-keys/admin");

  e2e.it(
    "uses scoped access keys with empty, populated, retry and revoke flows",
    async (fixture) => {
      const { baseUrl, cleanup, page } = fixture;
      const { t } = scopedTranslation.scopedT(locale);
      const { t: actionT } = actionCopy.scopedT(locale);
      const account = await createTestUser(fixture.uniqueEmail("keys-admin"));
      expect(account.success).toBe(true);
      if (!account.success) {
        return;
      }
      const user = {
        ...account.data.user,
        roles: [UserPermissionRole.ADMIN, ...account.data.user.roles],
      };
      cleanup(async () => {
        await db.delete(userApiKeys).where(eq(userApiKeys.userId, user.id));
        await deleteTestUser(user.id);
      });
      await db
        .insert(userRoles)
        .values({ userId: user.id, role: UserPermissionRole.ADMIN });
      await db.insert(paymentTransactions).values({
        userId: user.id,
        status: PaymentStatus.SUCCEEDED,
        amount: "1.00",
        currency: "EUR",
      });
      const header = await authAtlas(fixture, user);
      const http = atlasRequest(
        header.authorization.slice("Bearer ".length),
        header.cookie,
      );
      const origin = new URL(baseUrl).origin;
      const isKeyList = (target: URL): boolean =>
        target.origin === origin && target.pathname === apiPath;
      const isKeyReadOrRevoke = (target: URL): boolean =>
        isKeyList(target) ||
        (target.origin === origin && target.pathname.startsWith(`${apiPath}/`));
      await page.route(isKeyReadOrRevoke, async (route) => {
        if (route.request().method() === "POST") {
          await route.fallback();
          return;
        }
        const headers = {
          ...route.request().headers(),
          authorization: header.authorization,
        };
        const target = new URL(route.request().url());
        if (target.pathname !== `${apiPath}/review`) {
          await route.continue({ headers });
          return;
        }

        const live = await http.get(`${target.pathname}${target.search}`);
        if (live.status !== 405) {
          await route.fulfill({
            status: live.status,
            contentType: "application/json",
            body: await live.text(),
          });
          return;
        }

        // An Atlas server started before this route was added still dispatches
        // the URL to the sibling ID route. Exercise the generated GET in-process.
        const endpoint = reviewDefinition.GET;
        const parsed = endpoint.requestSchema.safeParse(
          parseSearchParams(target.searchParams, endpoint.requestSchema),
        );
        if (!parsed.success) {
          await route.fulfill({ status: 422, json: { success: false } });
          return;
        }
        const result = await sendTestRequest({
          endpoint,
          data: parsed.data,
          user,
          toolExecutionContext: undefined,
        });
        await route.fulfill({
          status: result.success ? 200 : result.errorType.errorCode,
          json: result,
        });
      });
      const url = `${baseUrl}/${locale}/tools/api-keys`;
      const name = "Fixture browser integration";
      const nameField = page.getByRole("textbox", {
        name: t("widget.nameLabel"),
        exact: true,
      });
      const empty = page.getByText(t("widget.empty"), { exact: true });
      const listSchema = z.object({
        success: z.literal(true),
        data: definition.GET.responseSchema,
      });
      const onlyIdentity = z.object({
        success: z.literal(true),
        data: z.object({
          id: z.uuid(),
          keyPrefix: z.string(),
          actionResult: uiActionResultSchema,
        }),
      });

      const emptyHttp = await http.get(apiPath);
      expect(emptyHttp.ok).toBe(true);
      expect(listSchema.parse(await emptyHttp.json()).data.keys).toEqual([]);
      await page.goto(url, { waitUntil: "domcontentloaded" });
      await empty.waitFor({ timeout: 60_000 });
      if (process.env["ADMIN_API_KEY_SHOTS"] === "1") {
        await saveAdminViewMatrix(
          page,
          "accountSettings",
          "access-keys-empty-en",
        );
      }

      let grants = 0;
      let replayedWithoutSecret = false;
      let createdId: string | undefined;
      await page.route(isKeyList, async (route) => {
        if (route.request().method() !== "POST") {
          await route.fallback();
          return;
        }
        grants += 1;
        if (grants !== 1) {
          await route.fulfill({
            status: 409,
            json: { success: false, message: "Fixture already created" },
          });
          return;
        }

        const submitted = definition.POST.requestSchema.safeParse(
          route.request().postDataJSON(),
        );
        if (!submitted.success || !submitted.data.review) {
          await route.fulfill({
            status: 422,
            json: { success: false, message: "Invalid fixture confirmation" },
          });
          return;
        }
        const {
          review: submittedReview,
          name: reviewedName,
          monthlySpendLimit,
        } = submitted.data;
        const data = {
          name: reviewedName,
          monthlySpendLimit: monthlySpendLimit ?? null,
          review: submittedReview,
        };
        // The browser and its trace receive only the fixed placeholder.
        const granted = await http.post(apiPath, { data }).catch(() => null);
        const created = granted?.ok
          ? onlyIdentity.safeParse(await granted.json())
          : null;
        if (!created?.success) {
          await route.fulfill({
            status: 503,
            json: { success: false, message: "Fixture creation unavailable" },
          });
          return;
        }
        createdId = created.data.data.id;
        const repeat = await http.post(apiPath, { data });
        const replay = z
          .object({
            success: z.literal(true),
            data: z.object({
              id: z.uuid(),
              key: z.literal(""),
              actionResult: uiActionResultSchema,
            }),
          })
          .safeParse(await repeat.json());
        replayedWithoutSecret =
          repeat.ok &&
          replay.success &&
          replay.data.data.id === createdId &&
          replay.data.data.actionResult.receipt.id ===
            created.data.data.actionResult.receipt.id &&
          replay.data.data.actionResult.disposition === "already-committed";
        await route.fulfill({
          status: 200,
          json: {
            success: true,
            data: { ...created.data.data, key: browserExample },
          },
        });
      });

      const capField = page.getByRole("textbox", {
        name: t("widget.createLimitLabel"),
        exact: true,
      });
      const review = page.getByRole("button", {
        name: actionT("keyCreateReview"),
        exact: true,
      });
      await nameField.fill(name);
      await capField.fill("2.5");
      expect(await review.isDisabled()).toBe(true);
      await capField.fill("00137");
      await nameField.press("Enter");
      const create = page.getByRole("button", {
        name: actionT("keyCreateCapped", { name, amount: "137" }),
        exact: true,
      });
      await create.waitFor();
      await page
        .getByRole("button", { name: actionT("edit"), exact: true })
        .click();
      expect(await capField.inputValue()).toBe("00137");
      await review.click();
      await create.click();
      await page.getByText(browserExample, { exact: true }).waitFor();
      expect(new URL(page.url()).href.includes(browserExample)).toBe(false);
      await page
        .getByRole("button", { name: t("widget.dismiss"), exact: true })
        .click();
      expect(
        await page.getByText(browserExample, { exact: true }).count(),
      ).toBe(0);
      await page.reload({ waitUntil: "domcontentloaded" });
      await page
        .getByText(actionT("keyCreated", { name }), { exact: true })
        .waitFor();
      expect(
        await page.getByText(browserExample, { exact: true }).count(),
      ).toBe(0);
      expect(grants).toBe(1);
      expect(replayedWithoutSecret).toBe(true);
      const list = listSchema.parse(await (await http.get(apiPath)).json());
      expect(list.data.keys).toHaveLength(1);
      const [key] = list.data.keys;
      expect(key).toMatchObject({
        id: createdId,
        name,
        monthlySpendLimit: 137,
      });
      if (!key) {
        return;
      }
      if (process.env["ADMIN_API_KEY_SHOTS"] === "1") {
        await saveAdminViewMatrix(
          page,
          "accountSettings",
          "access-keys-populated-en",
        );
      }

      const revoke = page.getByRole("button", {
        name: t("widget.revokeNamed", { name }),
        exact: true,
      });
      await revoke.focus();
      await revoke.press("Enter");
      const keyLabel = actionT("keyTarget", { name, prefix: key.keyPrefix });
      const confirmRevoke = page.getByRole("button", {
        name: actionT("keyRevokeConfirm", { name: keyLabel }),
        exact: true,
      });
      await confirmRevoke.waitFor();
      await page
        .getByRole("button", { name: t("widget.cancel"), exact: true })
        .click();
      await confirmRevoke.waitFor({ state: "hidden" });
      expect(
        (
          await db
            .select({ revokedAt: userApiKeys.revokedAt })
            .from(userApiKeys)
            .where(eq(userApiKeys.id, key.id))
        )[0]?.revokedAt,
      ).toBeNull();
      await revoke.click();
      const deletion = page.waitForResponse(
        (reply) =>
          reply.request().method() === "DELETE" &&
          new URL(reply.url()).pathname === `${apiPath}/${key.id}`,
      );
      await confirmRevoke.click();
      const revoked = await deletion;
      expect(revoked.ok()).toBe(true);
      const revokedResult = z
        .object({
          success: z.literal(true),
          data: revocation.DELETE.responseSchema,
        })
        .parse(await revoked.json()).data.actionResult;
      expect(revokedResult?.selection.records).toEqual([
        { recordOf: "apiKey", id: key.id },
      ]);
      expect(revokedResult?.receipt.id).toBe(key.id);
      await page
        .getByText(actionT("keyRevoked", { name: keyLabel }), { exact: true })
        .waitFor();
      await empty.waitFor();
      expect(
        (
          await db
            .select({ revokedAt: userApiKeys.revokedAt })
            .from(userApiKeys)
            .where(eq(userApiKeys.id, key.id))
        )[0]?.revokedAt,
      ).toBeInstanceOf(Date);

      let failRead = true;
      await page.route(isKeyList, async (route) => {
        if (failRead && route.request().method() === "GET") {
          await route.fulfill({
            status: 503,
            json: { success: false, message: "Fixture unavailable" },
          });
        } else {
          await route.fallback();
        }
      });
      await page.goto(url, { waitUntil: "domcontentloaded" });
      await page
        .getByText(stateCopy.scopedT(locale).t("failed"), { exact: true })
        .waitFor();
      if (process.env["ADMIN_API_KEY_SHOTS"] === "1") {
        await saveAdminViewMatrix(
          page,
          "accountSettings",
          "access-keys-error-en",
        );
      }
      failRead = false;
      await page
        .getByRole("button", {
          name: stateCopy.scopedT(locale).t("retry"),
          exact: true,
        })
        .click();
      await empty.waitFor();

      const cli = {
        user,
        locale,
        logger: createEndpointLogger(false, locale),
        platform: Platform.CLI,
        toolExecutionContext: makeHeadlessContext(undefined, undefined, "UTC"),
      } satisfies Pick<
        Parameters<typeof runEndpointByName>[0],
        "user" | "locale" | "logger" | "platform" | "toolExecutionContext"
      >;
      const command = await runEndpointByName({
        ...cli,
        toolName: "api-keys_POST",
        input: { name: "Fixture CLI integration", acceptProviderPolicies: true },
      });
      const identity = z
        .object({ id: z.uuid() })
        .safeParse(command.success ? command.data : null);
      expect(identity.success).toBe(true);
      if (!identity.success) {
        return;
      }
      const disabled = await runEndpointByName({
        ...cli,
        toolName: "api-keys_id_DELETE",
        urlPathParams: { id: identity.data.id },
      });
      expect(disabled.success).toBe(true);
    },
  );
});
