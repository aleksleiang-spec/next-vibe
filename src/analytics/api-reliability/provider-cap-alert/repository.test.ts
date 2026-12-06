import { PGlite } from "@electric-sql/pglite";
import {
  afterAll,
  beforeAll,
  beforeEach,
  expect,
  it,
  mock,
  spyOn,
} from "bun:test";
import { drizzle } from "drizzle-orm/pglite";
import { ApiProvider } from "next-vibe/agent/models/models";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import * as realDatabase from "next-vibe/database";
import { createEndpointLogger } from "next-vibe/logger/server";
import { CRON_SCHEDULE_HELPERS } from "next-vibe/tasks/constants";
import type { Task } from "next-vibe/tasks/unified-runner/types";

import * as environment from "@/credits/public-cap/alert/environment";
import { CreditTransactionType } from "@/credits/enum";
import type { PlatformMailInput } from "@/messenger/system-mailbox/platform-send";

import { PROVIDER_DAILY_CAPS } from "./config";
import type { ProviderCapAlertRepository as Repository } from "./repository";

const pg = new PGlite();
const logger = createEndpointLogger(false, defaultLocale);
const send = mock(async (_mail: PlatformMailInput) => ({
  ok: true,
  detail: "sent",
}));
void mock.module("next-vibe/database", () => ({
  ...realDatabase,
  db: drizzle(pg),
}));
void mock.module("@/messenger/system-mailbox/platform-send", () => ({
  PLATFORM_SENDER: "hi@unbottled.ai",
  sendViaPlatformMailer: send,
}));

let ProviderCapAlertRepository: typeof Repository;
let tasks: Task[] = [];
const enabled = spyOn(environment, "isTheaQuotaAlertEnabled");
const now = new Date("2026-12-03T17:00:00.000Z");
const nextDay = new Date("2026-12-04T00:10:00.000Z");
const caps = [{ apiProvider: ApiProvider.NANO_GPT, capUsd: 30 }];

beforeAll(async () => {
  // Imported after the mocks so the repository binds the PGlite db.
  ({ ProviderCapAlertRepository } = await import("./repository"));
  ({ tasks } = await import("./task"));
  await pg.exec(`
    CREATE TABLE credit_transactions (
      amount numeric, created_at timestamp, metadata jsonb,
      type text DEFAULT '${CreditTransactionType.USAGE}'
    );
    CREATE TABLE provider_cap_alert_state (
      api_provider text NOT NULL, threshold integer NOT NULL, utc_day date NOT NULL,
      PRIMARY KEY (api_provider, threshold)
    );
  `);
});

beforeEach(async () => {
  enabled.mockReturnValue(true);
  send.mockClear();
  await pg.exec("TRUNCATE credit_transactions, provider_cap_alert_state");
});

afterAll(async () => {
  enabled.mockRestore();
  await pg.close();
});

async function spendUsd(
  usd: number,
  at = "2026-12-03 12:00",
  apiProvider: string = ApiProvider.NANO_GPT,
): Promise<void> {
  await pg.query(
    "INSERT INTO credit_transactions (amount, created_at, metadata) VALUES ($1, $2, $3)",
    [-1, at, JSON.stringify({ apiProvider, upstreamCostUsd: usd })],
  );
}

it("runs every 15 minutes, disabled outside production", async () => {
  expect(tasks[0]).toMatchObject({
    type: "cron",
    id: "provider-cap-alert",
    schedule: CRON_SCHEDULE_HELPERS.everyMinutesFrom(15, 9),
    enabled: false,
  });
  enabled.mockReturnValue(false);
  await spendUsd(29);
  expect(
    await ProviderCapAlertRepository.check(logger, defaultLocale, now, caps),
  ).toMatchObject({ success: true, data: { alertsSent: 0 } });
  await ProviderCapAlertRepository.notifyExhausted(
    ApiProvider.NANO_GPT,
    logger,
    now,
  );
  expect(send).toHaveBeenCalledTimes(0);
});

it("has no self-imposed NanoGPT cap: the default config checks nothing", async () => {
  expect(
    PROVIDER_DAILY_CAPS.some((cap) => cap.apiProvider === ApiProvider.NANO_GPT),
  ).toBe(false);
  await spendUsd(500);
  expect(
    await ProviderCapAlertRepository.check(logger, defaultLocale, now),
  ).toMatchObject({ success: true, data: { alertsSent: 0 } });
  expect(send).toHaveBeenCalledTimes(0);
});

it("counts only today's spend of that provider and alerts once at 80%", async () => {
  await spendUsd(20, "2026-12-02 23:59");
  await spendUsd(20, "2026-12-03 10:00", ApiProvider.OPENUNCENSORED);
  await spendUsd(23.9);
  await ProviderCapAlertRepository.check(logger, defaultLocale, now, caps);
  expect(send).toHaveBeenCalledTimes(0);

  await spendUsd(0.1);
  await Promise.all([
    ProviderCapAlertRepository.check(logger, defaultLocale, now, caps),
    ProviderCapAlertRepository.check(logger, defaultLocale, now, caps),
  ]);
  expect(send).toHaveBeenCalledTimes(1);
  expect(send.mock.calls[0]?.[0]).toMatchObject({
    to: "hi@unbottled.ai",
    ccEmail: "thea@unbottled.ai",
    subject: "[unbottled] NanoGPT key at 80% of its $30.00 daily cap",
  });

  await spendUsd(6);
  await ProviderCapAlertRepository.check(logger, defaultLocale, now, caps);
  await ProviderCapAlertRepository.check(logger, defaultLocale, now, caps);
  expect(send).toHaveBeenCalledTimes(2);
  expect(send.mock.calls[1]?.[0].subject).toContain("100%");
});

it("mails a cap 429 once per provider and UTC day and shares the 100% claim", async () => {
  await spendUsd(12);
  await ProviderCapAlertRepository.notifyExhausted(
    ApiProvider.NANO_GPT,
    logger,
    now,
  );
  await ProviderCapAlertRepository.notifyExhausted(
    ApiProvider.NANO_GPT,
    logger,
    now,
  );
  expect(send).toHaveBeenCalledTimes(1);
  expect(send.mock.calls[0]?.[0].subject).toBe(
    "[unbottled] NanoGPT key hit its daily cap",
  );
  expect(send.mock.calls[0]?.[0].text).toContain("$12.00");

  // Ledger reaching 100% later the same day sends nothing new.
  await spendUsd(20);
  await ProviderCapAlertRepository.check(logger, defaultLocale, now, caps);
  expect(send).toHaveBeenCalledTimes(1);

  await ProviderCapAlertRepository.notifyExhausted(
    ApiProvider.NANO_GPT,
    logger,
    nextDay,
  );
  expect(send).toHaveBeenCalledTimes(2);
});

it("never throws from the fire-and-forget path", async () => {
  const errors = spyOn(logger, "error").mockImplementation(() => undefined);
  await pg.exec("ALTER TABLE provider_cap_alert_state RENAME TO gone_state");
  try {
    await ProviderCapAlertRepository.notifyExhausted(
      ApiProvider.NANO_GPT,
      logger,
      now,
    );
    expect(errors.mock.calls[0]?.[0]).toBe(
      "Provider cap exhausted alert failed",
    );
    expect(send).toHaveBeenCalledTimes(0);
  } finally {
    await pg.exec("ALTER TABLE gone_state RENAME TO provider_cap_alert_state");
    errors.mockRestore();
  }
});
