/**
 * E2E: thread context menu "Export" + "Send to support", and the error
 * report's "Share this thread with support" checkbox.
 * Requires a server (Atlas dev by default): `vibe dev`.
 *
 * THREAD_EXPORT_SHOTS=<dir> also writes screenshots (desktop + mobile,
 * light + dark) for review.
 */

import { desc, eq } from "drizzle-orm";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { useE2E } from "next-vibe/tooling/testing/e2e/harness";
import type { Page } from "playwright";
import { describe, expect } from "vitest";

import { contacts } from "@/contact/db";
import { scopedTranslation as contactT } from "@/contact/i18n";
import { contactThreadAttachments } from "@/contact/thread-attachment/db";

import { chatMessages } from "../../../db";
import { ChatMessageRole } from "../../../enum";
import {
  createE2EUser,
  deleteE2EUser,
  type E2EAccount,
  seedMessage,
  seedThread,
  signInAs,
  suppressOnboarding,
} from "../../../testing/e2e-seed";
import { scopedTranslation as threadsT } from "../../i18n";
import { scopedTranslation as messagesT } from "../messages/i18n";
import { threadExportDocumentSchema } from "./format";
import { scopedTranslation as exportT } from "./i18n";

const { t } = exportT.scopedT(defaultLocale);
const { t: tThreads } = threadsT.scopedT(defaultLocale);
const { t: tContact } = contactT.scopedT(defaultLocale);
const { t: tMessages } = messagesT.scopedT(defaultLocale);

const SHOTS = process.env["THREAD_EXPORT_SHOTS"];

async function shot(page: Page, name: string): Promise<void> {
  if (SHOTS) {
    await Bun.sleep(300);
    await page.screenshot({ path: `${SHOTS}/${name}.png` });
  }
}

async function openThreadMenu(page: Page, title: string): Promise<void> {
  const row = page.getByText(title, { exact: true }).first();
  await row.waitFor();
  const trigger = page
    .getByRole("button", { name: tThreads("widget.actions.menu"), exact: true })
    .first();
  // Row actions show on hover: re-hover until the trigger is there (a just
  // closed menu can swallow the first hover).
  await waitUntil(async () => {
    await page.mouse.move(800, 10);
    await row.hover();
    await Bun.sleep(200);
    return trigger.isVisible();
  }, 45_000);
  await trigger.click();
  await page.getByRole("menuitem").first().waitFor();
}

async function cleanupContacts(account: E2EAccount): Promise<void> {
  // Attachments cascade with their contact row.
  await db.delete(contacts).where(eq(contacts.userId, account.user.id));
}

async function setTheme(page: Page, theme: "light" | "dark"): Promise<void> {
  // next-themes follows cross-tab storage events: switch like a second tab would.
  await page.evaluate((value) => {
    // eslint-disable-next-line restricted/no-browser-globals -- runs inside the page
    localStorage.setItem("theme_v2", value);
    window.dispatchEvent(
      new StorageEvent("storage", { key: "theme_v2", newValue: value }),
    );
  }, theme);
  // Let the theme and menu animations settle before a screenshot.
  await Bun.sleep(400);
}

describe("E2E: thread export and send to support", () => {
  const e2e = useE2E("agent/chat/thread-export");

  e2e.it(
    "exports a private thread and sends it to support",
    async ({ page, context, baseUrl, loginAs, gotoReady, uniqueEmail, cleanup }) => {
      const customer = await createE2EUser(uniqueEmail("thread-export"));
      cleanup(() => deleteE2EUser(customer));
      cleanup(() => cleanupContacts(customer));
      const title = `E2E export ${Date.now()}`;
      const threadId = await seedThread(customer, {
        rootFolderId: DefaultFolderId.PRIVATE,
        title,
      });
      const first = await seedMessage(customer, threadId, "Plan a weekend in Rome");
      await seedMessage(customer, threadId, "Day 1: Colosseum. Day 2: Trastevere.", {
        parentId: first,
        role: ChatMessageRole.ASSISTANT,
      });

      await suppressOnboarding(context);
      await signInAs({ context, baseUrl, loginAs }, customer);
      await page.setViewportSize({ width: 1440, height: 900 });
      await gotoReady(`/threads/${DefaultFolderId.PRIVATE}`, async () => {
        await page.getByText(title, { exact: true }).first().waitFor();
      });

      for (const theme of ["dark", "light"] as const) {
        await setTheme(page, theme);
        await openThreadMenu(page, title);
        expect(
          await page.getByRole("menuitem", { name: t("menu.export") }).count(),
        ).toBe(1);
        await page.getByRole("menuitem", { name: t("menu.export") }).hover();
        await page
          .getByRole("menuitem", { name: t("menu.exportJson") })
          .waitFor();
        await shot(page, `menu-desktop-${theme}`);
        await page.keyboard.press("Escape");
        await page.keyboard.press("Escape");
      }

      // JSON download
      await openThreadMenu(page, title);
      await page.getByRole("menuitem", { name: t("menu.export") }).hover();
      const [jsonDownload] = await Promise.all([
        page.waitForEvent("download"),
        page.getByRole("menuitem", { name: t("menu.exportJson") }).click(),
      ]);
      expect(jsonDownload.suggestedFilename()).toMatch(/^thread-e2e-export-.*\.json$/u);
      const jsonText = await streamText(await jsonDownload.createReadStream());
      const doc = threadExportDocumentSchema.parse(JSON.parse(jsonText));
      expect(doc.thread.id).toBe(threadId);
      expect(doc.messageCount).toBe(2);
      if (SHOTS) {
        await Bun.write(`${SHOTS}/${jsonDownload.suggestedFilename()}`, jsonText);
      }

      // Markdown download
      await openThreadMenu(page, title);
      await page.getByRole("menuitem", { name: t("menu.export") }).hover();
      const [mdDownload] = await Promise.all([
        page.waitForEvent("download"),
        page.getByRole("menuitem", { name: t("menu.exportMarkdown") }).click(),
      ]);
      expect(mdDownload.suggestedFilename()).toMatch(/\.md$/u);
      const markdown = await streamText(await mdDownload.createReadStream());
      expect(markdown).toContain(`# ${title}`);
      expect(markdown).toContain("Day 1: Colosseum");
      if (SHOTS) {
        await Bun.write(`${SHOTS}/${mdDownload.suggestedFilename()}`, markdown);
      }

      // Send to support: dialog with the share checkbox on and the privacy line
      await openThreadMenu(page, title);
      await page.getByRole("menuitem", { name: t("menu.sendToSupport") }).click();
      const dialog = page.getByRole("dialog");
      await dialog.getByText(t("support.dialogTitle")).waitFor();
      await dialog.getByText(tContact("threadAttachment.privacy")).waitFor();
      const checkbox = dialog.getByRole("checkbox", {
        name: tContact("form.fields.shareThread.label"),
      });
      await waitUntil(async () => (await checkbox.isChecked()) === true);
      await shot(page, "support-dialog-desktop-light");
      await setTheme(page, "dark");
      await shot(page, "support-dialog-desktop-dark");

      await dialog
        .getByRole("textbox", { name: tContact("form.fields.message.label") })
        .fill("Export check: the second answer looks cut off.");
      await dialog
        .getByRole("button", { name: tContact("form.submitButton.label") })
        .click();
      // requiresConfirmation: confirm when the endpoint asks
      const confirm = page.getByRole("button", { name: /confirm|send/iu }).last();
      await Promise.race([
        dialog.getByText(tContact("success.title")).waitFor(),
        confirm.waitFor({ timeout: 5000 }).then(() => confirm.click()),
      ]).catch(() => undefined);
      await dialog.getByText(tContact("success.title")).waitFor();
      await shot(page, "support-sent-desktop-dark");

      const [contact] = await db
        .select()
        .from(contacts)
        .where(eq(contacts.userId, customer.user.id))
        .orderBy(desc(contacts.createdAt))
        .limit(1);
      expect(contact).toBeDefined();
      const [attachment] = await db
        .select()
        .from(contactThreadAttachments)
        .where(eq(contactThreadAttachments.contactId, contact?.id ?? ""));
      expect(attachment?.threadId).toBe(threadId);
      expect(attachment?.messageCount).toBe(2);
      expect(attachment?.rootFolderId).toBe(DefaultFolderId.PRIVATE);
    },
    180_000,
  );

  e2e.it(
    "error report offers the thread share checkbox, checked by default",
    async ({ page, context, baseUrl, loginAs, gotoReady, uniqueEmail, cleanup }) => {
      const customer = await createE2EUser(uniqueEmail("thread-export-err"));
      cleanup(() => deleteE2EUser(customer));
      cleanup(() => cleanupContacts(customer));
      const title = `E2E error report ${Date.now()}`;
      const threadId = await seedThread(customer, {
        rootFolderId: DefaultFolderId.PRIVATE,
        title,
      });
      const userMessage = await seedMessage(customer, threadId, "Draw a cat");
      // An old error row: rendered, but not auto-reported again.
      await db.insert(chatMessages).values({
        threadId,
        parentId: userMessage,
        role: ChatMessageRole.ERROR,
        content: "The model stopped responding.",
        isAI: true,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      });

      await suppressOnboarding(context);
      await signInAs({ context, baseUrl, loginAs }, customer);
      for (const viewport of [
        { name: "desktop", width: 1440, height: 900 },
        { name: "mobile", width: 390, height: 844 },
      ]) {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await gotoReady(`/threads/${DefaultFolderId.PRIVATE}/${threadId}`, async () => {
          await page.getByText(tMessages("errorFeedback.helpFix")).first().waitFor();
        });
        const checkbox = page.getByRole("checkbox", {
          name: tContact("form.fields.shareThread.label"),
        });
        // The link is server-rendered: retry until hydration wires its click.
        await waitUntil(async () => {
          if ((await checkbox.count()) > 0) {
            return true;
          }
          await page
            .getByText(tMessages("errorFeedback.helpFix"))
            .first()
            .click({ timeout: 2000 })
            .catch(() => undefined);
          await Bun.sleep(1500);
          return (await checkbox.count()) > 0;
        }, 60_000);
        await checkbox.waitFor();
        await waitUntil(async () => (await checkbox.isChecked()) === true);
        await page.getByText(tContact("threadAttachment.privacy")).first().waitFor();
        await page
          .getByText(tContact("threadAttachment.privacy"))
          .first()
          .scrollIntoViewIfNeeded();
        for (const theme of ["light", "dark"] as const) {
          await setTheme(page, theme);
          await shot(page, `error-report-${viewport.name}-${theme}`);
        }
        // The user can opt out
        await checkbox.click();
        await waitUntil(async () => (await checkbox.isChecked()) === false);
      }
    },
    180_000,
  );

  e2e.it(
    "exports an incognito thread from the browser and uploads it to support",
    async ({ page, context, baseUrl, loginAs, gotoReady, uniqueEmail, cleanup }) => {
      const customer = await createE2EUser(uniqueEmail("thread-export-inc"));
      cleanup(() => deleteE2EUser(customer));
      cleanup(() => cleanupContacts(customer));
      const threadId = crypto.randomUUID();
      const title = `E2E incognito ${Date.now()}`;
      const now = new Date().toISOString();
      // Incognito threads live only in the browser: seed its legacy store,
      // which largeStorage migrates into IndexedDB on first read.
      await context.addInitScript(
        ({ id, name, at }) => {
          // eslint-disable-next-line restricted/no-browser-globals -- runs inside the page
          if (localStorage.getItem("__e2e_incognito_seeded")) {
            return;
          }
          const thread = {
            id,
            userId: "incognito",
            leadId: null,
            title: name,
            rootFolderId: "incognito",
            folderId: null,
            status: "active",
            defaultModel: null,
            defaultSkill: null,
            systemPrompt: null,
            pinned: false,
            archived: false,
            tags: [],
            description: null,
            published: false,
            streamingState: "idle",
            canEdit: true,
            canDelete: true,
            canPost: true,
            createdAt: at,
            updatedAt: at,
          };
          const base = {
            threadId: id,
            sequenceId: null,
            authorId: "incognito",
            authorName: null,
            skill: null,
            errorType: null,
            errorMessage: null,
            errorCode: null,
            upvotes: 0,
            downvotes: 0,
            createdAt: at,
            updatedAt: at,
          };
          const messages = {
            [`${id.slice(0, 8)}-u`]: {
              ...base,
              id: `${id.slice(0, 8)}-u`,
              role: "user",
              content: "Secret plan, incognito",
              parentId: null,
              isAI: false,
              model: null,
              metadata: { apiKey: "sk-should-not-leave" },
            },
          };
          // eslint-disable-next-line restricted/no-browser-globals -- runs inside the page
          localStorage.setItem("incognito_threads", JSON.stringify({ [id]: thread }));
          // eslint-disable-next-line restricted/no-browser-globals -- runs inside the page
          localStorage.setItem("incognito_messages", JSON.stringify(messages));
          // eslint-disable-next-line restricted/no-browser-globals -- runs inside the page
          localStorage.setItem("__e2e_incognito_seeded", "1");
        },
        { id: threadId, name: title, at: now },
      );
      await suppressOnboarding(context);
      await signInAs({ context, baseUrl, loginAs }, customer);
      await page.setViewportSize({ width: 390, height: 844 });
      await context.addInitScript(() => {
        Object.defineProperty(navigator, "maxTouchPoints", { get: () => 5 });
      });
      await gotoReady(`/threads/${DefaultFolderId.INCOGNITO}`, async () => {
        await page.locator("[data-hydrated]").first().waitFor({ state: "attached" });
      });
      if ((await page.locator('[data-tour="root-folders"]').count()) === 0) {
        await page
          .getByRole("button", { name: /sidebar/iu })
          .first()
          .click();
      }
      await page.getByText(title, { exact: true }).first().waitFor();
      await page
        .getByRole("button", { name: tThreads("widget.actions.menu"), exact: true })
        .first()
        .click();
      await page.getByRole("menuitem", { name: t("menu.export") }).click();
      await page.getByRole("menuitem", { name: t("menu.exportJson") }).waitFor();
      for (const theme of ["light", "dark"] as const) {
        await setTheme(page, theme);
        await shot(page, `menu-mobile-${theme}`);
      }
      const [download] = await Promise.all([
        page.waitForEvent("download"),
        page.getByRole("menuitem", { name: t("menu.exportJson") }).click(),
      ]);
      const text = await streamText(await download.createReadStream());
      expect(text).not.toContain("sk-should-not-leave");
      const doc = threadExportDocumentSchema.parse(JSON.parse(text));
      expect(doc.thread.rootFolderId).toBe(DefaultFolderId.INCOGNITO);
      expect(doc.messageCount).toBe(1);

      await page.keyboard.press("Escape");
      await page
        .getByRole("button", { name: tThreads("widget.actions.menu"), exact: true })
        .first()
        .click();
      await page.getByRole("menuitem", { name: t("menu.sendToSupport") }).click();
      const dialog = page.getByRole("dialog");
      await dialog.getByText(tContact("threadAttachment.privacy")).waitFor();
      await shot(page, "support-dialog-mobile-dark");
      await dialog
        .getByRole("button", { name: tContact("form.submitButton.label") })
        .click();
      const confirm = page.getByRole("button", { name: /confirm|send/iu }).last();
      await Promise.race([
        dialog.getByText(tContact("success.title")).waitFor(),
        confirm.waitFor({ timeout: 5000 }).then(() => confirm.click()),
      ]).catch(() => undefined);
      await dialog.getByText(tContact("success.title")).waitFor();

      const [contact] = await db
        .select()
        .from(contacts)
        .where(eq(contacts.userId, customer.user.id))
        .limit(1);
      const [attachment] = await db
        .select()
        .from(contactThreadAttachments)
        .where(eq(contactThreadAttachments.contactId, contact?.id ?? ""));
      expect(attachment?.threadId).toBe(threadId);
      expect(attachment?.rootFolderId).toBe(DefaultFolderId.INCOGNITO);
      expect(attachment?.exportJson).not.toContain("sk-should-not-leave");
    },
    180_000,
  );
});

/** Poll a condition (form prefill and React state settle asynchronously). */
async function waitUntil(
  check: () => Promise<boolean>,
  timeoutMs = 10_000,
): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await check()) {
      return;
    }
    await Bun.sleep(100);
  }
  expect(await check()).toBe(true);
}

async function streamText(stream: NodeJS.ReadableStream): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of stream) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}
