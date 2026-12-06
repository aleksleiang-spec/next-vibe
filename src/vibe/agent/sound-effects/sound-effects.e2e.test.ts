/**
 * E2E: /create/sound history updates live. A finished clip's card must swap
 * "Generating" for the player without a reload.
 * Requires a server (Atlas dev): `vibe dev`.
 */

import { eq } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { useE2E } from "next-vibe/tooling/testing/e2e/harness";
import { describe, expect } from "vitest";

import { until } from "../ai-stream/testing/e2e-chat";
import { createE2ECreditUser } from "../ai-stream/testing/e2e-credit-user";
import { studioGenerations } from "../media-studio/db";
import { scopedTranslation as historyScopedTranslation } from "../media-studio/history/i18n";
import { submitAndAwaitResponse } from "../ai-stream/testing/e2e-slow-submit";
import soundEffectEndpoints from "./definition";
import { scopedTranslation } from "./i18n";
import { DEFAULT_SOUND_EFFECT_MODEL } from "./models";

const endpoint = soundEffectEndpoints.POST;
const { t } = scopedTranslation.scopedT(defaultLocale);

const { t: historyT } = historyScopedTranslation.scopedT(defaultLocale);
const runningLabel = historyT("widget.status.running");
const PROMPT = "A single hand clap in a small room";
/** Longer than the history poll interval (4 s). */
const SLOW_HISTORY_MS = 6_000;

describe("E2E: sound effect history", () => {
  const e2e = useE2E("agent/sound-effects", { fixtures: true });

  e2e.it(
    "makes a clip in the Studio and its history card finishes live",
    async ({ open, page, loginAs, cleanup }) => {
      const buyer = await createE2ECreditUser("sound-studio", 100);
      cleanup(() => buyer.remove());
      await loginAs(buyer.user);
      cleanup(async () => {
        await db
          .delete(studioGenerations)
          .where(eq(studioGenerations.userId, buyer.user.id));
      });

      const form = await open(endpoint, { path: "/create/sound" });
      await form.fill({ prompt: PROMPT });
      await page
        .getByRole("button", {
          name: t("widget.seconds", { count: 2 }),
          exact: true,
        })
        .click();
      const result = await submitAndAwaitResponse(form, 90_000);
      expect(result.requestBody).toMatchObject({
        prompt: PROMPT,
        durationSeconds: 2,
      });
      expect(
        result.response.success,
        JSON.stringify(result.response).slice(0, 300),
      ).toBe(true);

      // No reload: the card leaves "Generating" and shows the player.
      const card = page
        .locator("article, li, div")
        .filter({ hasText: PROMPT })
        .filter({ has: page.locator("audio") });
      await card.first().waitFor({ state: "attached", timeout: 20_000 });
      await until(
        "the finished clip's history card to leave Generating",
        async () =>
          (await page
            .locator("article, li, div")
            .filter({ hasText: PROMPT })
            .getByText(runningLabel)
            .count()) === 0,
        20_000,
      );
    },
    180_000,
  );

  e2e.it(
    "swaps a running card for the player even when history reads are slow",
    async ({ page, loginAs, cleanup, gotoReady }) => {
      const buyer = await createE2ECreditUser("sound-history", 100);
      cleanup(() => buyer.remove());
      await loginAs(buyer.user);
      const title = `E2E clap ${crypto.randomUUID().slice(0, 8)}`;
      const [row] = await db
        .insert(studioGenerations)
        .values({
          kind: "sound",
          model: DEFAULT_SOUND_EFFECT_MODEL,
          title,
          status: "running",
          userId: buyer.user.id,
        })
        .returning({ id: studioGenerations.id });
      expect(row).toBeDefined();
      if (!row) {
        return;
      }
      cleanup(async () => {
        await db.delete(studioGenerations).where(eq(studioGenerations.id, row.id));
      });

      const card = page.locator("article, li, div").filter({ hasText: title });
      await gotoReady("/create/sound", () =>
        page.getByText(title).first().waitFor(),
      );
      await card.getByText(runningLabel).first().waitFor();

      // A loaded server answers the history read slower than the poll
      // interval; each poll must still land instead of cancelling the last.
      await page.route("**/api/*/vibe/agent/media-studio/history?**", async (route) => {
        await new Promise<void>((resolve) => {
          setTimeout(resolve, SLOW_HISTORY_MS);
        });
        await route.continue().catch(() => undefined);
      });
      await db
        .update(studioGenerations)
        .set({
          status: "completed",
          url: "https://unbottled.ai/favicon.ico",
          credits: 0.8,
        })
        .where(eq(studioGenerations.id, row.id));

      // The list polls while a card runs: the player shows without a reload.
      await card.locator("audio").first().waitFor({
        state: "attached",
        timeout: 30_000,
      });
      await until(
        "the completed card to leave Generating",
        async () => (await card.getByText(runningLabel).count()) === 0,
        20_000,
      );
    },
  );
});
