// Testing infrastructure - messages are for test debugging, not end users

/**
 * Shared scenario for the chat resume E2E suites: an Android phone puts the
 * chat in the background right after sending, the answer finishes on the
 * server while the page is hidden, frozen and cut off, then the user returns.
 *
 * Emulated over CDP on a mobile profile: Page.setWebLifecycleState
 * frozen/active, document hidden/visible, and a WebSocket that goes silent in
 * both directions without a close (routeWebSocket black hole). Uses the
 * prompt and model of the recorded stream.e2e.test.ts turn.
 */

import { and, eq } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { createEndpointLogger } from "next-vibe/logger/server";
import type { E2EFixtures } from "next-vibe/tooling/testing/e2e/harness";
import type { CDPSession, Locator, Page } from "playwright";
import { expect } from "vitest";

import { STORAGE_KEYS } from "../../chat/constants";
import { chatMessages, chatThreads } from "../../chat/db";
import { ChatMessageRole, ThreadStreamingState } from "../../chat/enum";
import { scopedTranslation as settingsScopedTranslation } from "../../chat/settings/i18n";
import { ChatSettingsRepository } from "../../chat/settings/repository";
import { ChatModelId } from "../models";
import { scopedTranslation } from "../stream/i18n";
import { until } from "./e2e-chat";
import { createE2ECreditUser } from "./e2e-credit-user";

const NEW_THREAD_PAGE = "/threads/private/new";
/** Same model and prompt as the recorded stream.e2e.test.ts turn. */
const CHEAP_MODEL = ChatModelId.QWEN_3_8_FLASH;
const PROMPT =
  "Which table-tennis word answers 'ping'? Reply with that single word only, lowercase.";
const STREAM_API = /\/api\/[^/]+\/vibe\/agent\/ai-stream\/stream$/;
/** A returning phone shows the finished answer within this time, unaided. */
const RESUME_BUDGET_MS = 4_000;
/** How long the phone stays in the background. */
const AWAY_MS = 8_000;

const logger = createEndpointLogger(false, defaultLocale);
const { t } = scopedTranslation.scopedT(defaultLocale);

async function pickModel(
  user: Awaited<ReturnType<typeof createE2ECreditUser>>["user"],
): Promise<void> {
  const result = await ChatSettingsRepository.upsertSettings(
    { selectedModel: CHEAP_MODEL },
    user,
    logger,
    settingsScopedTranslation.scopedT(defaultLocale).t,
  );
  expect(result.success, JSON.stringify(result)).toBe(true);
}

/** Pixel-class phone: viewport, touch, mobile UA. */
async function emulatePhone(cdp: CDPSession): Promise<void> {
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 412,
    height: 915,
    deviceScaleFactor: 2.625,
    mobile: true,
  });
  await cdp.send("Emulation.setTouchEmulationEnabled", {
    enabled: true,
    maxTouchPoints: 5,
  });
  await cdp.send("Emulation.setUserAgentOverride", {
    userAgent:
      "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36 vibe-e2e",
  });
}

/** document.visibilityState as Android reports it around a background trip. */
async function setVisibility(page: Page, hidden: boolean): Promise<void> {
  await page.evaluate((isHidden: boolean) => {
    /* oxlint-disable restricted/no-browser-globals -- runs inside the Playwright page, not app code */
    Object.defineProperty(document, "visibilityState", {
      configurable: true,
      get: () => (isHidden ? "hidden" : "visible"),
    });
    Object.defineProperty(document, "hidden", {
      configurable: true,
      get: () => isHidden,
    });
    document.dispatchEvent(new Event("visibilitychange"));
    /* oxlint-enable restricted/no-browser-globals */
  }, hidden);
}

/**
 * Route /ws through a switchable black hole: once `kill()` ran, the socket
 * the page holds stays OPEN but nothing passes in either direction and no
 * close ever arrives (the OS dropped the TCP connection of a frozen app).
 * Sockets opened after that are healthy again.
 */
async function routeKillableSocket(
  page: Page,
): Promise<{ kill: () => void; opened: () => number }> {
  let opened = 0;
  let deadSocket: number | null = null;
  await page.routeWebSocket(/\/ws(\?|$)/, (ws) => {
    const id = ++opened;
    const server = ws.connectToServer();
    ws.onMessage((message) => {
      if (deadSocket !== id) {
        server.send(message);
      }
    });
    server.onMessage((message) => {
      if (deadSocket !== id) {
        ws.send(message);
      }
    });
  });
  return {
    kill: (): void => {
      deadSocket = opened;
    },
    opened: () => opened,
  };
}

async function openComposer({
  page,
  goto,
  context,
}: Pick<E2EFixtures, "page" | "goto" | "context">): Promise<Locator> {
  await context.addInitScript((key: string) => {
    // oxlint-disable-next-line restricted/no-browser-globals -- init script runs inside the browser page, not app code
    localStorage.setItem(key, "true");
  }, STORAGE_KEYS.SELECTOR_ONBOARDING_SHOWN);
  const composer = page.locator('[data-hydrated] textarea[name="prompt"]');
  for (let attempt = 0; ; attempt++) {
    await goto(NEW_THREAD_PAGE);
    const hydrated = await composer
      .waitFor({ state: "visible", timeout: 30_000 })
      .then(() => true)
      .catch(() => false);
    if (hydrated) {
      break;
    }
    expect(attempt, "[e2e] thread page never hydrated").toBeLessThan(3);
  }
  await until("composer enabled", () => composer.isEnabled());
  return composer;
}

/** Visible elements whose whole text is the answer ("pongpong" = applied twice). */
async function answerBubbles(page: Page): Promise<number> {
  return page
    .getByText("pong", { exact: true })
    .filter({ visible: true })
    .count();
}

async function answerFinishedOnServer(threadId: string): Promise<boolean> {
  const [thread] = await db
    .select({ streamingState: chatThreads.streamingState })
    .from(chatThreads)
    .where(eq(chatThreads.id, threadId));
  if (thread?.streamingState !== ThreadStreamingState.IDLE) {
    return false;
  }
  const rows = await db
    .select({ content: chatMessages.content })
    .from(chatMessages)
    .where(
      and(
        eq(chatMessages.threadId, threadId),
        eq(chatMessages.role, ChatMessageRole.ASSISTANT),
      ),
    );
  return rows.some((row) => /\bpong\b/i.test(row.content ?? ""));
}

/**
 * How the phone loses its connection while away:
 * - "silent-socket": the OS kills the TCP connection of the frozen app; the
 *   page still holds an OPEN socket that delivers nothing, no close arrives.
 * - "offline": the network drops while away and comes back on return.
 */
export type ConnectionLoss = "silent-socket" | "offline";

export async function backgroundMidAnswerAndReturn(
  { page, goto, context, loginAs, cleanup }: E2EFixtures,
  loss: ConnectionLoss,
): Promise<void> {
  const buyer = await createE2ECreditUser(`chat-resume-${loss}`, 100);
  cleanup(buyer.remove);
  await pickModel(buyer.user);
  await loginAs(buyer.user);

  const cdp = await context.newCDPSession(page);
  await emulatePhone(cdp);
  const socket = await routeKillableSocket(page);
  const composer = await openComposer({ page, goto, context });
  await until("socket open", async () => socket.opened() > 0);

  await composer.fill(PROMPT);
  const streamResponse = page.waitForResponse((response) =>
    STREAM_API.test(new URL(response.url()).pathname),
  );
  await page.getByTitle(t("actions.sendMessage"), { exact: true }).click();
  // The user switches apps right after sending: the answer streams on the
  // server while the page is hidden, frozen and cut off. Either way the
  // socket the page holds delivers nothing more and never reports a close.
  socket.kill();
  const response = await streamResponse;
  // The thread view is on screen (its lazy chunks loaded) before leaving.
  await page.getByText(PROMPT).first().waitFor({ state: "visible" });
  if (loss === "offline") {
    await context.setOffline(true);
  }
  await setVisibility(page, true);
  const hiddenAt = Date.now();
  await cdp.send("Page.setWebLifecycleState", { state: "frozen" });
  const body = response.request().postDataJSON() as { threadId?: string };
  const threadId = String(body.threadId);

  await until(
    "answer finished on the server while the phone was away",
    () => answerFinishedOnServer(threadId),
    60_000,
  );
  // A real app switch: away longer than a quick glance.
  await page.waitForTimeout(Math.max(0, hiddenAt + AWAY_MS - Date.now()));
  await cdp.send("Page.setWebLifecycleState", { state: "active" });
  // Nothing reached the page while it was away.
  expect(await answerBubbles(page)).toBe(0);

  // Back in front: the finished answer shows and the stop button is gone,
  // without a reload and without waiting for the socket to prove itself.
  const returnedAt = Date.now();
  if (loss === "offline") {
    await context.setOffline(false);
  }
  await setVisibility(page, false);
  await page
    .getByText(/\bpong\b/i)
    .first()
    .waitFor({ state: "visible", timeout: RESUME_BUDGET_MS });
  await page
    .getByTitle(t("actions.stopGeneration"), { exact: true })
    .waitFor({ state: "detached", timeout: RESUME_BUDGET_MS });
  const shownAfterMs = Date.now() - returnedAt;

  // The socket recovers afterwards (the silent one is replaced) and catches
  // up from a fresh cursor: the answer is not applied a second time.
  await until("dead socket replaced", async () => socket.opened() > 1, 30_000);
  await page.waitForTimeout(2_000);
  expect(await answerBubbles(page)).toBe(1);
  expect(
    await page.getByTitle(t("actions.stopGeneration"), { exact: true }).count(),
  ).toBe(0);
  logger.info("[e2e] answer shown after return", {
    loss,
    shownAfterMs,
    socketsOpened: socket.opened(),
  });
}
