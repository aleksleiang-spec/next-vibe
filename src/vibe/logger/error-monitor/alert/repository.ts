import "server-only";

import { and, desc, eq, gte, lt, lte, sql } from "drizzle-orm";

import { CampaignType } from "@/messenger/accounts/enum";

import { defaultLocale } from "../../../core/i18n/core/config";
import { ErrorResponseTypes } from "../../../core/route/response.schema";
import { parseError } from "../../../core/utils/parse-error";
import { db } from "../../../database";
import {
  HOST_CPU_STEAL_DAILY_WARNING,
  OperationalOutcome,
} from "../../operational-outcomes";
import type { EndpointLogger } from "../../types";
import { errorLogs, operationalOutcomeHourly } from "../db";
import { OUTCOME_HOUR_MS } from "../operational-outcome-counter";
import { errorLogAlertState } from "./db";

const ALERT_ID = "error-log-backlog";
const REMINDER_INTERVAL_MS = 24 * 60 * 60 * 1000;
const REARM_BELOW = 80;
const TOP_GROUPS_LIMIT = 10;
const ALERT_SENDER = "hi@unbottled.ai";
const ALERT_RECIPIENTS = [ALERT_SENDER, "thea@unbottled.ai"];

const GROUP_LABELS: [string, string][] = [
  ["[AI Stream] Upstream cost missing", "AI stream upstream billing"],
  [
    "[AI Stream] OpenUncensored host tariff unavailable",
    "AI stream upstream billing",
  ],
  [
    "[AI Stream] OpenUncensored token usage incomplete",
    "AI stream upstream billing",
  ],
  ["[AiStream] Setup failed", "AI stream setup"],
  ["[EventLoop] Elevated lag", "Server event loop lag"],
  ["[WS] Closed idle socket", "Idle WebSocket closed"],
  ["[client] [WS Client] Connection lost", "Client WebSocket connection lost"],
  ["[Proxy] Upstream returned an HTTP failure", "Upstream HTTP failure"],
  ["[Next] Server render error", "Server render error"],
  ["[client] Stream failed", "Client stream failed"],
  ["[client] Uncaught error", "Uncaught client error"],
  ["[client] Form validation blocked submit", "Form validation blocked submit"],
  ["[client] Error in submitForm", "Form submission error"],
  ["[client] Checkout returned canceled", "Checkout canceled"],
];

function errorGroupLabel(message: string): string {
  const match = GROUP_LABELS.find(([prefix]) => message.startsWith(prefix));
  return (
    match?.[1] ?? (message.startsWith("[client]") ? "Client log" : "Server log")
  );
}

export async function checkErrorLogAlert(
  threshold: number,
  logger: EndpointLogger,
  now = new Date(),
): Promise<void> {
  try {
    const groups = await db.transaction(async (tx) => {
      // Keep recovery and alert claims serialized across production runners.
      await tx.execute(
        sql`SELECT pg_advisory_xact_lock(hashtextextended(${ALERT_ID}, 0))`,
      );
      // Match the monitor's grouped view. Fingerprints distinguish samples
      // with different metadata even when they share the same message.
      const grouped = tx
        .select({
          message: errorLogs.message,
          fingerprint: sql<string>`min(${errorLogs.fingerprint})`.as(
            "fingerprint",
          ),
          occurrences: sql<number>`sum(${errorLogs.occurrences})`.as(
            "occurrences",
          ),
          rows: sql<number>`count(*)`.as("rows"),
        })
        .from(errorLogs)
        .where(eq(errorLogs.resolved, false))
        .groupBy(errorLogs.message)
        .as("groups");
      const topGroups = await tx
        .select({
          message: grouped.message,
          fingerprint: grouped.fingerprint,
          occurrences: sql<number>`${grouped.occurrences}`.mapWith(Number),
          unresolved: sql<number>`sum(${grouped.rows}) over ()`.mapWith(Number),
          totalOccurrences:
            sql<number>`sum(${grouped.occurrences}) over ()`.mapWith(Number),
        })
        .from(grouped)
        .orderBy(desc(grouped.occurrences), grouped.fingerprint)
        .limit(TOP_GROUPS_LIMIT);
      const unresolved = topGroups[0]?.unresolved ?? 0;

      if (unresolved < Math.min(REARM_BELOW, threshold)) {
        await tx
          .delete(errorLogAlertState)
          .where(eq(errorLogAlertState.id, ALERT_ID));
      }
      if (unresolved <= threshold) {
        return [];
      }

      const [last] = await tx
        .select({ at: errorLogAlertState.lastAttemptAt })
        .from(errorLogAlertState)
        .where(eq(errorLogAlertState.id, ALERT_ID));
      if (last && now.getTime() - last.at.getTime() < REMINDER_INTERVAL_MS) {
        return [];
      }

      // Persist before SMTP. If delivery is ambiguous, wait for the next
      // reminder window instead of risking duplicate mail.
      await tx
        .insert(errorLogAlertState)
        .values({ id: ALERT_ID, lastAttemptAt: now })
        .onConflictDoUpdate({
          target: errorLogAlertState.id,
          set: { lastAttemptAt: now },
        });
      return topGroups;
    });

    const totals = groups[0];
    if (!totals) {
      return;
    }

    const subject = `Error log above ${threshold}: ${totals.unresolved} unresolved`;
    const body = [
      `${totals.unresolved} unresolved error logs account for ${totals.totalOccurrences} occurrences.`,
      "",
      "Top groups by occurrences",
      ...groups.map(
        (group) =>
          `${group.occurrences}  ${errorGroupLabel(group.message)}  [${group.fingerprint}]`,
      ),
      "",
      "Admin report: vibe --hermes --thea error-logs",
    ].join("\n");

    await sendOperationalAlert(ALERT_ID, now, subject, body, logger);
  } catch (error) {
    logger.error("Error log alert check failed", parseError(error));
  }
}

async function sendOperationalAlert(
  alertId: string,
  now: Date,
  subject: string,
  body: string,
  logger: EndpointLogger,
): Promise<void> {
  const { BurstAlertMail } =
    await import("@/credits/anti-farming/burst-alert-mail");
  const { EmailSendingRepository } =
    await import("@/messenger/providers/email/smtp-client/email-sending/repository");
  let missingAccounts = 0;
  for (const [recipientIndex, toEmail] of ALERT_RECIPIENTS.entries()) {
    const result = await EmailSendingRepository.sendEmail(
      {
        jsx: BurstAlertMail({ subject, body }),
        subject,
        text: body,
        toEmail,
        toName: "",
        locale: defaultLocale,
        campaignType: CampaignType.SYSTEM,
        skipRateLimitCheck: true,
        singleAttempt: { fromEmail: ALERT_SENDER },
      },
      logger,
      defaultLocale,
    );
    if (!result.success) {
      logger.error("Error log alert mail failed", {
        recipientIndex,
        errorType: result.errorType,
      });
      if (result.errorType === ErrorResponseTypes.NOT_FOUND) {
        missingAccounts++;
      }
    }
  }

  // Retry a missing SMTP setup only when neither send reached SMTP.
  // A partial or ambiguous delivery keeps the shared cooldown.
  if (missingAccounts === ALERT_RECIPIENTS.length) {
    await db
      .delete(errorLogAlertState)
      .where(
        and(
          eq(errorLogAlertState.id, alertId),
          eq(errorLogAlertState.lastAttemptAt, now),
        ),
      );
  }
}

const OUTCOME_ALERT_ID = "operational-outcome-spike";
const OUTCOME_HOURLY_FLOORS = new Map<string, number>([
  [OperationalOutcome.CHUNK_RELOAD, 20],
  [OperationalOutcome.FETCH_REQUEST, 20],
  [OperationalOutcome.FETCH_BROWSER, 20],
  [OperationalOutcome.WS_REPLAY_RESTORED, 50],
]);
const BASELINE_HOURS = 24;
const BASELINE_MULTIPLIER = 3;

export async function checkOperationalOutcomeAlert(
  logger: EndpointLogger,
  now = new Date(),
): Promise<void> {
  try {
    const currentHour =
      Math.floor(now.getTime() / OUTCOME_HOUR_MS) * OUTCOME_HOUR_MS;
    const closedHour = new Date(currentHour - OUTCOME_HOUR_MS);
    const baselineStart = new Date(
      closedHour.getTime() - BASELINE_HOURS * OUTCOME_HOUR_MS,
    );
    const { hour, outcome, occurrences } = operationalOutcomeHourly;
    const groups = await db
      .select({
        outcome,
        latest:
          sql<number>`coalesce(sum(${occurrences}) filter (where ${hour} = ${closedHour.toISOString()}::timestamptz), 0)`.mapWith(
            Number,
          ),
        baseline:
          sql<number>`coalesce(sum(${occurrences}) filter (where ${hour} < ${closedHour.toISOString()}::timestamptz), 0)`.mapWith(
            Number,
          ),
      })
      .from(operationalOutcomeHourly)
      .where(and(gte(hour, baselineStart), lte(hour, closedHour)))
      .groupBy(outcome);
    const spikes = groups.filter(({ outcome: name, latest, baseline }) => {
      const floor = OUTCOME_HOURLY_FLOORS.get(name);
      return (
        floor !== undefined &&
        latest >= floor &&
        latest * BASELINE_HOURS >= BASELINE_MULTIPLIER * baseline
      );
    });
    if (spikes.length === 0) {
      return;
    }
    const [claimed] = await db
      .insert(errorLogAlertState)
      .values({ id: OUTCOME_ALERT_ID, lastAttemptAt: now })
      .onConflictDoUpdate({
        target: errorLogAlertState.id,
        set: { lastAttemptAt: now },
        setWhere: lte(
          errorLogAlertState.lastAttemptAt,
          new Date(now.getTime() - REMINDER_INTERVAL_MS),
        ),
      })
      .returning({ id: errorLogAlertState.id });
    if (!claimed) {
      return;
    }
    await sendOperationalAlert(
      OUTCOME_ALERT_ID,
      now,
      "Recovery volume above baseline",
      [
        `UTC hour beginning ${closedHour.toISOString()}`,
        "",
        ...spikes.map(
          ({ outcome: name, latest, baseline }) =>
            `${name}  ${latest} (previous 24-hour mean ${(baseline / BASELINE_HOURS).toFixed(1)})`,
        ),
      ].join("\n"),
      logger,
    );
  } catch (error) {
    logger.error("Operational outcome alert check failed", parseError(error));
  }
}


const HOST_CPU_STEAL_SUMMARY_ID = "host-cpu-steal-daily-summary";
const DAY_MS = 24 * OUTCOME_HOUR_MS;

export async function reportDailyHostCpuSteal(
  logger: EndpointLogger,
  now = new Date(),
): Promise<void> {
  try {
    // Use the last full UTC day and allow one closed hour for straddling
    // windows to finish writing to the previous day's hourly counters.
    const end = new Date(
      Math.floor((now.getTime() - OUTCOME_HOUR_MS) / DAY_MS) * DAY_MS,
    );
    const start = new Date(end.getTime() - DAY_MS);
    const { hour, outcome, occurrences } = operationalOutcomeHourly;
    const [summary] = await db
      .select({
        lagWindows: sql<number>`coalesce(sum(${occurrences}), 0)`.mapWith(
          Number,
        ),
        affectedHours: sql<number>`count(*)`.mapWith(Number),
      })
      .from(operationalOutcomeHourly)
      .where(
        and(
          eq(outcome, OperationalOutcome.HOST_CPU_STEAL),
          gte(hour, start),
          lt(hour, end),
        ),
      );
    if (!summary?.lagWindows) {
      return;
    }
    const [claim] = await db
      .insert(errorLogAlertState)
      .values({ id: HOST_CPU_STEAL_SUMMARY_ID, lastAttemptAt: start })
      .onConflictDoUpdate({
        target: errorLogAlertState.id,
        set: { lastAttemptAt: start },
        setWhere: lt(errorLogAlertState.lastAttemptAt, start),
      })
      .returning({ id: errorLogAlertState.id });
    if (claim) {
      logger.warn(HOST_CPU_STEAL_DAILY_WARNING, {
        dayUtc: start.toISOString().slice(0, 10),
        ...summary,
      });
    }
  } catch (error) {
    logger.error("Host CPU steal daily summary failed", parseError(error));
  }
}
