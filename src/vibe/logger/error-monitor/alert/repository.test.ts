import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, beforeEach, expect, it, mock } from "bun:test";
import { drizzle } from "drizzle-orm/pglite";

import { CampaignType } from "@/messenger/accounts/enum";

import { defaultLocale } from "../../../core/i18n/core/config";
import {
  type ErrorResponseType,
  ErrorResponseTypes,
} from "../../../core/route/response.schema";
import { createLogger } from "../../create-logger";
import {
  HOST_CPU_STEAL_DAILY_WARNING,
  OperationalOutcome,
} from "../../operational-outcomes";
import { createEndpointLogger } from "../../server";
import { errorLogs, operationalOutcomeHourly } from "../db";
import { recordOperationalOutcome } from "../operational-outcome-counter";
import { errorLogAlertState } from "./db";
import type { checkErrorLogAlert as CheckErrorLogAlert, checkOperationalOutcomeAlert as CheckOperationalOutcomeAlert } from "./repository";

const pg = new PGlite();
const db = drizzle(pg);
const sendEmail = mock<
  (params: {
    subject: string;
    text?: string;
    toEmail: string;
    toName: string;
    campaignType?: string;
    singleAttempt?: { fromEmail: string };
  }) => Promise<
    | { success: true }
    | {
        success: false;
        errorType: ErrorResponseType["errorType"];
        message: string;
      }
  >
>(async () => ({ success: true }));
mock.module("../../../database", () => ({ db }));
mock.module(
  "@/messenger/providers/email/smtp-client/email-sending/repository",
  () => ({
    EmailSendingRepository: { sendEmail },
  }),
);

let checkErrorLogAlert: typeof CheckErrorLogAlert;
let checkOperationalOutcomeAlert: typeof CheckOperationalOutcomeAlert;
const logger = createEndpointLogger(false, defaultLocale);
const startedAt = new Date("2026-11-29T09:00:00Z");
const oneDay = 24 * 60 * 60 * 1000;

beforeAll(async () => {
  ({ checkErrorLogAlert, checkOperationalOutcomeAlert } = await import("./repository"));
  await pg.exec(`
    CREATE TABLE error_logs (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      message text NOT NULL,
      fingerprint text NOT NULL UNIQUE,
      error_type text,
      stack_trace text,
      metadata jsonb,
      occurrences integer NOT NULL DEFAULT 1,
      resolved boolean NOT NULL DEFAULT false,
      level text NOT NULL DEFAULT 'error',
      first_seen timestamp NOT NULL DEFAULT now(),
      last_seen timestamp NOT NULL DEFAULT now(),
      created_at timestamp NOT NULL DEFAULT now()
    );
    CREATE TABLE operational_outcome_hourly (
      hour timestamptz NOT NULL,
      outcome text NOT NULL,
      occurrences integer NOT NULL,
      PRIMARY KEY (hour, outcome)
    );
    CREATE TABLE error_log_alert_state (
      id text PRIMARY KEY,
      last_attempt_at timestamp NOT NULL
    );
  `);
});

beforeEach(async () => {
  sendEmail.mockClear();
  await db.delete(errorLogAlertState);
  await db.delete(operationalOutcomeHourly);
  await db.delete(errorLogs);
});

afterAll(async () => {
  await pg.close();
});

async function addGroups(count: number, offset = 0): Promise<void> {
  await db.insert(errorLogs).values(
    Array.from(Array<void>(count).keys(), (index) => ({
      message: `Private sample ${index + offset} must stay in the error log`,
      fingerprint: `group-${index + offset}`,
      errorType: "Private client-provided type",
      occurrences: index + offset + 1,
    })),
  );
}

it("sends one system message to each recipient when concurrent checks cross the threshold", async () => {
  await addGroups(100);
  await db.insert(errorLogs).values({
    message: "Resolved group",
    fingerprint: "resolved-group",
    occurrences: 100_000,
    resolved: true,
  });
  await checkErrorLogAlert(100, logger, startedAt);
  expect(sendEmail).not.toHaveBeenCalled();

  await addGroups(1, 100);
  await Promise.all([
    checkErrorLogAlert(100, logger, startedAt),
    checkErrorLogAlert(100, logger, startedAt),
  ]);

  expect(sendEmail).toHaveBeenCalledTimes(2);
  const mail = sendEmail.mock.calls[0]?.[0];
  expect(mail?.subject).toBe("Error log above 100: 101 unresolved");
  expect(mail?.campaignType).toBe(CampaignType.SYSTEM);
  expect(mail?.singleAttempt).toEqual({ fromEmail: "hi@unbottled.ai" });
  expect(sendEmail.mock.calls.map(([delivery]) => delivery.toEmail)).toEqual([
    "hi@unbottled.ai",
    "thea@unbottled.ai",
  ]);
  expect(sendEmail.mock.calls[1]?.[0].text).toBe(mail?.text);
  expect(mail?.toName).toBe("");
  expect(mail?.text).toContain("5151 occurrences");
  const groups = mail?.text
    ?.split("\n")
    .filter((line) => line.includes("group-"));
  expect(groups).toEqual(
    Array.from(
      Array<void>(10).keys(),
      (index) => `${101 - index}  Server log  [group-${100 - index}]`,
    ),
  );
  expect(mail?.text).not.toContain("Private sample");
  expect(mail?.text).not.toContain("Private client-provided type");
  expect(mail?.text).not.toContain("Resolved group");
});

it("ranks groups by summed occurrences and omits private message content", async () => {
  await addGroups(101);
  const sharedMessage =
    "[Proxy] Upstream returned an HTTP failure with private account detail";
  await db.insert(errorLogs).values([
    { message: sharedMessage, fingerprint: "proxy-1", occurrences: 60 },
    { message: sharedMessage, fingerprint: "proxy-2", occurrences: 60 },
    {
      message: sharedMessage,
      fingerprint: "proxy-resolved",
      occurrences: 500,
      resolved: true,
    },
  ]);
  await checkErrorLogAlert(100, logger, startedAt);
  const mail = sendEmail.mock.calls[0]?.[0];
  expect(mail?.subject).toBe("Error log above 100: 103 unresolved");
  expect(mail?.text).toContain("5271 occurrences");
  expect(mail?.text?.split("\n")[3]).toBe(
    "120  Upstream HTTP failure  [proxy-1]",
  );
  expect(mail?.text).not.toContain("private account detail");
  expect(mail?.text).not.toContain("proxy-2");
});

it("reminds once per day and only rearms immediately after falling below 80", async () => {
  await addGroups(101);
  await checkErrorLogAlert(100, logger, startedAt);
  await checkErrorLogAlert(
    100,
    logger,
    new Date(startedAt.getTime() + oneDay - 1),
  );
  expect(sendEmail).toHaveBeenCalledTimes(2);

  const reminderAt = new Date(startedAt.getTime() + oneDay);
  await checkErrorLogAlert(100, logger, reminderAt);
  await checkErrorLogAlert(100, logger, reminderAt);
  expect(sendEmail).toHaveBeenCalledTimes(4);

  await db.delete(errorLogs);
  await addGroups(80);
  await checkErrorLogAlert(100, logger, reminderAt);
  await addGroups(21, 80);
  await checkErrorLogAlert(100, logger, reminderAt);
  expect(sendEmail).toHaveBeenCalledTimes(4);

  await db.delete(errorLogs);
  await addGroups(79);
  await checkErrorLogAlert(100, logger, reminderAt);
  await addGroups(22, 79);
  await checkErrorLogAlert(100, logger, reminderAt);
  expect(sendEmail).toHaveBeenCalledTimes(6);
});

it("honors a configured threshold and a recovery level below it", async () => {
  await addGroups(4);
  await checkErrorLogAlert(3, logger, startedAt);
  expect(sendEmail.mock.calls[0]?.[0].subject).toBe(
    "Error log above 3: 4 unresolved",
  );

  await db.delete(errorLogs);
  await addGroups(2);
  await checkErrorLogAlert(3, logger, startedAt);
  await addGroups(2, 2);
  await checkErrorLogAlert(3, logger, startedAt);
  expect(sendEmail).toHaveBeenCalledTimes(4);
});

it("retries missing SMTP setup and retains cooldown for ambiguous failures", async () => {
  await addGroups(101);
  sendEmail.mockResolvedValueOnce({
    success: false,
    errorType: ErrorResponseTypes.NOT_FOUND,
    message: "No SMTP account",
  });
  sendEmail.mockResolvedValueOnce({
    success: false,
    errorType: ErrorResponseTypes.NOT_FOUND,
    message: "No SMTP account",
  });
  sendEmail.mockResolvedValueOnce({
    success: false,
    errorType: ErrorResponseTypes.EMAIL_ERROR,
    message: "Delivery status unknown",
  });
  await checkErrorLogAlert(100, logger, startedAt);
  await checkErrorLogAlert(
    100,
    logger,
    new Date(startedAt.getTime() + 900_000),
  );
  await checkErrorLogAlert(
    100,
    logger,
    new Date(startedAt.getTime() + 1_800_000),
  );
  expect(sendEmail).toHaveBeenCalledTimes(4);
});

it("keeps the cooldown when one recipient succeeds after an account lookup failure", async () => {
  await addGroups(101);
  sendEmail.mockResolvedValueOnce({
    success: false,
    errorType: ErrorResponseTypes.NOT_FOUND,
    message: "No SMTP account",
  });
  await checkErrorLogAlert(100, logger, startedAt);
  await checkErrorLogAlert(
    100,
    logger,
    new Date(startedAt.getTime() + 900_000),
  );
  expect(sendEmail).toHaveBeenCalledTimes(2);
});

it("counts completed recoveries across concurrent writes and alerts for one closed-hour spike", async () => {
  const hour = 60 * 60 * 1_000;
  const outcome = OperationalOutcome.CHUNK_RELOAD;
  const thisHour = startedAt.getTime();
  await Promise.all([
    recordOperationalOutcome(outcome, 9, thisHour - 1),
    recordOperationalOutcome(outcome, 12, thisHour - hour + 500),
    recordOperationalOutcome(outcome, 24, thisHour - 3 * hour),
    recordOperationalOutcome(outcome, 98, thisHour + 1),
  ]);
  const rows = await db.select().from(operationalOutcomeHourly);
  expect(rows).toContainEqual({ hour: new Date(thisHour - hour), outcome, occurrences: 21 });
  expect(await db.select().from(errorLogs)).toEqual([]);

  await Promise.all([
    checkOperationalOutcomeAlert(logger, startedAt),
    checkOperationalOutcomeAlert(logger, startedAt),
  ]);
  expect(sendEmail).toHaveBeenCalledTimes(2);
  expect(sendEmail.mock.calls[0]?.[0].subject).toBe("Recovery volume above baseline");
  expect(sendEmail.mock.calls[0]?.[0].text).toContain(`${outcome}  21 (previous 24-hour mean 1.0)`);
  await checkErrorLogAlert(1, logger, startedAt);
  expect(sendEmail).toHaveBeenCalledTimes(2);
});

it("does not alert for a typical completed hour or a spike in the in-progress hour", async () => {
  const hour = 60 * 60 * 1_000;
  const outcome = OperationalOutcome.FETCH_REQUEST;
  await recordOperationalOutcome(outcome, 24 * 10, startedAt.getTime() - 3 * hour);
  await recordOperationalOutcome(outcome, 25, startedAt.getTime() - hour);
  await recordOperationalOutcome(outcome, 50, startedAt.getTime() + 1);
  await checkOperationalOutcomeAlert(logger, startedAt);
  expect(sendEmail).not.toHaveBeenCalled();
});


it("records host contention by UTC hour and emits one daily warning outside the error inventory", async () => {
  const { reportDailyHostCpuSteal } = await import("./repository");
  const hour = 60 * 60 * 1_000;
  const dayEnd = Date.parse("2026-11-29T00:00:00Z");
  const outcome = OperationalOutcome.HOST_CPU_STEAL;
  await Promise.all([
    recordOperationalOutcome(outcome, 9, dayEnd - 1),
    recordOperationalOutcome(outcome, 12, dayEnd - hour + 500),
    recordOperationalOutcome(outcome, 24, dayEnd - 3 * hour),
    recordOperationalOutcome(outcome, 98, dayEnd + 1),
  ]);
  const persist = mock((): void => undefined);
  const writeLog = mock((): void => undefined);
  const summaryLogger = createLogger(false, defaultLocale, persist, writeLog);

  await reportDailyHostCpuSteal(summaryLogger, new Date(dayEnd + hour - 1));
  expect(writeLog).not.toHaveBeenCalled();
  await Promise.all([
    reportDailyHostCpuSteal(summaryLogger, new Date(dayEnd + hour)),
    reportDailyHostCpuSteal(summaryLogger, new Date(dayEnd + hour)),
  ]);
  expect(writeLog).toHaveBeenCalledTimes(1);
  expect(writeLog).toHaveBeenCalledWith(
    expect.stringContaining(HOST_CPU_STEAL_DAILY_WARNING),
    { metadata: [{ dayUtc: "2026-11-28", lagWindows: 45, affectedHours: 2 }] },
  );
  expect(persist).not.toHaveBeenCalled();

  summaryLogger.error(
    "[EventLoop] High lag - requests may be timing out while the host stole CPU",
    { maxMs: 603 },
  );
  expect(persist).toHaveBeenCalledTimes(1);
});
