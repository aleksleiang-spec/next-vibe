import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, beforeEach, expect, it, mock } from "bun:test";
import { eq, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/pglite";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createLogger } from "next-vibe/logger/create-logger";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { createEndpointLogger } from "next-vibe/logger/server";
import type { ErrorLogLevel } from "next-vibe/logger/types";

import { BURST_ALERT_COOLDOWN_HOURS, BURST_ALERT_THRESHOLD } from "./config";
import { antiFarmingEvents } from "./db";

const pg = new PGlite();
const testDb = drizzle(pg);
const logger = createEndpointLogger(false, defaultLocale);
const sendEmail = mock(
  async (): Promise<{ success: boolean; message?: string }> => ({
    success: true,
  }),
);

void mock.module("next-vibe/database", () => ({ db: testDb }));
void mock.module(
  "@/messenger/providers/email/smtp-client/email-sending/repository",
  () => ({
    EmailSendingRepository: { sendEmail },
  }),
);

beforeAll(async () => {
  await pg.exec(`
    CREATE TABLE anti_farming_events (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      kind text NOT NULL,
      subnet text,
      email_domain text,
      created_at timestamp NOT NULL DEFAULT (statement_timestamp() AT TIME ZONE 'UTC')
    )
  `);
});
beforeEach(async () => {
  await testDb.delete(antiFarmingEvents);
  sendEmail.mockClear();
});
afterAll(async () => {
  await pg.close();
});

it("sends one burst across concurrent checks and opens a new claim after the rolling cooldown", async () => {
  const { BURST_ALERT_RECIPIENTS, maybeSendBurstAlert } =
    await import("./alerts");
  await testDb.insert(antiFarmingEvents).values(
    Array.from(
      { length: BURST_ALERT_THRESHOLD - 1 },
      (): typeof antiFarmingEvents.$inferInsert => ({
        kind: "subnet_signup_limit",
      }),
    ),
  );
  expect(await maybeSendBurstAlert(logger)).toBe(false);
  expect(sendEmail).toHaveBeenCalledTimes(0);

  await testDb.insert(antiFarmingEvents).values({ kind: "related_pool_link" });
  const warn = mock((): void => undefined);
  const burstLogger = { ...logger, warn };
  const results = await Promise.all([
    maybeSendBurstAlert(burstLogger),
    maybeSendBurstAlert(burstLogger),
  ]);
  expect(results.filter(Boolean)).toHaveLength(1);
  expect(warn).toHaveBeenCalledWith(
    "Anti-farming burst alert",
    expect.objectContaining({
      refusalDetail: {
        linkedPoolScore: 1,
        linkedPoolEvents: 1,
        enforcedLimitScore: BURST_ALERT_THRESHOLD - 1,
        sentCount: BURST_ALERT_RECIPIENTS.length,
      },
    }),
  );
  expect(sendEmail).toHaveBeenCalledTimes(BURST_ALERT_RECIPIENTS.length);
  const markers = testDb
    .select()
    .from(antiFarmingEvents)
    .where(eq(antiFarmingEvents.kind, "burst_alert"));
  expect(await markers).toHaveLength(1);

  await testDb
    .update(antiFarmingEvents)
    .set({
      createdAt: sql`(statement_timestamp() AT TIME ZONE 'UTC') - make_interval(hours => ${BURST_ALERT_COOLDOWN_HOURS})`,
    })
    .where(eq(antiFarmingEvents.kind, "burst_alert"));
  expect(await maybeSendBurstAlert(logger)).toBe(true);
  expect(await markers).toHaveLength(2);
  expect(sendEmail).toHaveBeenCalledTimes(2 * BURST_ALERT_RECIPIENTS.length);
});

it.each([true, false])(
  "counts a pool-only burst as handled only if every recipient accepts the mail (%s)",
  async (allAccepted) => {
    const { BURST_ALERT_RECIPIENTS, maybeSendBurstAlert } =
      await import("./alerts");
    await testDb.insert(antiFarmingEvents).values(
      Array.from(
        { length: BURST_ALERT_THRESHOLD },
        (_, index): typeof antiFarmingEvents.$inferInsert => ({
          kind: "related_pool_link",
          subnet: `test-network-${index}`,
        }),
      ),
    );
    if (!allAccepted) {
      sendEmail.mockResolvedValueOnce({
        success: false,
        message: "SMTP rejected test recipient",
      });
    }

    const persist = mock(
      (_level: ErrorLogLevel, _message: string): void => undefined,
    );
    const outcome = mock((): void => undefined);
    const burstLogger = createLogger(
      false,
      defaultLocale,
      persist,
      undefined,
      outcome,
    );
    expect(await maybeSendBurstAlert(burstLogger)).toBe(true);
    expect(sendEmail).toHaveBeenCalledTimes(BURST_ALERT_RECIPIENTS.length);
    if (allAccepted) {
      expect(outcome).toHaveBeenCalledTimes(1);
      expect(outcome).toHaveBeenCalledWith(
        OperationalOutcome.RELATED_POOL_BURST_NOTIFIED,
        1,
      );
      expect(persist).not.toHaveBeenCalled();
    } else {
      expect(outcome).not.toHaveBeenCalled();
      expect(persist.mock.calls.map((call) => call.slice(0, 2))).toEqual([
        ["error", "Anti-farming burst alert mail failed"],
        ["warn", "Anti-farming burst alert"],
      ]);
    }
  },
);

it("scores related pool links once per network and enforced limits per event", async () => {
  const { burstScore } = await import("./alerts");
  expect(
    burstScore([
      { kind: "related_pool_link", subnet: "47.128.54.0/24", events: 753 },
      { kind: "related_pool_link", subnet: "192.236.175.0/24", events: 283 },
      { kind: "subnet_signup_limit", subnet: "1.2.3.0/24", events: 3 },
    ]),
  ).toBe(5);
});

it("classifies the 2026-12-03 crawler cohorts as crawler user agents", async () => {
  const { crawlerUserAgent } = await import("./crawler");
  for (const ua of [
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.4; +https://openai.com/gptbot)",
    "Mozilla/5.0 (Linux; Android 5.0) AppleWebKit/537.36 (KHTML, like Gecko) Mobile Safari/537.36 (compatible; Bytespider; spider-feedback@bytedance.com)",
    "Mozilla/5.0 (compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)",
    "Mozilla/5.0 (compatible; ElevenlabsCrawler/1.0; +https://elevenlabs.io/docs/bots)",
  ]) {
    expect(crawlerUserAgent(ua)).toBe(true);
  }
  expect(
    crawlerUserAgent(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    ),
  ).toBe(false);
});
