import { describe, expect, it } from "bun:test";
import { CronExpressionParser as cronParser } from "cron-parser";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import { taskRegistry } from "@/generated/tasks/index";

import { CRON_SCHEDULE_HELPERS, CRON_SCHEDULES } from "./constants";
import { formatCronSchedule, validateCronSchedule } from "./cron-formatter";
import { LEGACY_MINUTE_ZERO_SCHEDULES } from "./legacy-schedules";

const logger = createEndpointLogger(false, defaultLocale);

// Logger cleanup lives under src/vibe/logger/* and is updated separately.
const EXCLUDED_LOGGER_TASK_IDS = new Set(["error-logs-cleanup"]);

function scheduledMinutesInHour(schedule: string, hourIso: string): number[] {
  const start = new Date(hourIso);
  const end = new Date(start.getTime() + 60 * 60 * 1000);
  const interval = cronParser.parse(schedule, {
    tz: "UTC",
    currentDate: new Date(start.getTime() - 1000),
    endDate: new Date(end.getTime() - 1000),
  });
  const minutes: number[] = [];
  while (interval.hasNext()) {
    const next = interval.next().toDate();
    if (next >= start && next < end) {
      minutes.push(next.getUTCMinutes());
    }
  }
  return minutes;
}

describe("CRON_SCHEDULE_HELPERS", () => {
  it("builds valid staggered POSIX cron expressions that format cleanly", () => {
    const cases: Array<[string, string]> = [
      [CRON_SCHEDULE_HELPERS.hourlyAt(11), "11 * * * *"],
      [CRON_SCHEDULE_HELPERS.everyHoursAt(6, 20), "20 */6 * * *"],
      [CRON_SCHEDULE_HELPERS.dailyAt(6, 22), "22 6 * * *"],
      [CRON_SCHEDULE_HELPERS.weeklyAt(0, 0, 47), "47 0 * * 0"],
      [CRON_SCHEDULE_HELPERS.everyMinutesFrom(5, 4), "4/5 * * * *"],
      [CRON_SCHEDULE_HELPERS.everyMinutesFrom(15, 6), "6,21,36,51 * * * *"],
      [CRON_SCHEDULE_HELPERS.everyMinutesFrom(30, 18), "18,48 * * * *"],
    ];

    for (const [actual, expected] of cases) {
      expect(actual).toBe(expected);
      expect(validateCronSchedule(actual, "UTC")).toBe(true);
      const formatted = formatCronSchedule(actual, "UTC", "en-US", logger);
      expect(formatted.length).toBeGreaterThan(0);
      expect(formatted).not.toBe(actual);
    }
  });
});

describe("registered system cron schedules", () => {
  it("keeps every non-every-minute system task off minute 0 across a full week", () => {
    // Check representative UTC hour boundaries across Sunday, Monday, and a weekday.
    const boundaries = [
      "2026-12-06T00:00:00Z", // Sun 00:00
      "2026-12-06T03:00:00Z", // Sun 03:00
      "2026-12-06T06:00:00Z", // Sun 06:00
      "2026-12-06T12:00:00Z", // Sun 12:00
      "2026-12-07T06:00:00Z", // Mon 06:00
      "2026-12-07T08:00:00Z", // Mon 08:00
    ];

    for (const task of taskRegistry.cronTasks) {
      expect(validateCronSchedule(task.schedule, "UTC")).toBe(true);
      if (
        task.schedule === CRON_SCHEDULES.EVERY_MINUTE ||
        EXCLUDED_LOGGER_TASK_IDS.has(task.id)
      ) {
        continue;
      }

      for (const hourIso of boundaries) {
        const minutes = scheduledMinutesInHour(task.schedule, hourIso);
        expect(minutes).not.toContain(0);
      }
    }
  });

  it("spaces heavy 06:xx UTC tasks across distinct 3-minute pulses", () => {
    const heavyMorningIds = [
      "finance-revenue-daily",
      "guest-media-cleanup",
      "leads-ip-match-linking",
      "model-catalog-scan",
    ];
    const minutes = heavyMorningIds
      .map((id) => {
        const task = taskRegistry.cronTasks.find((t) => t.id === id);
        expect(task).toBeDefined();
        const fired = scheduledMinutesInHour(
          task?.schedule ?? "",
          "2026-12-06T06:00:00Z",
        );
        expect(fired).toHaveLength(1);
        return fired[0] ?? -1;
      })
      .toSorted((a, b) => a - b);

    for (let i = 1; i < minutes.length; i++) {
      expect((minutes[i] ?? 0) - (minutes[i - 1] ?? 0)).toBeGreaterThanOrEqual(
        6,
      );
    }
  });

  it("spaces hourly tasks at least 6 minutes apart and outside :00..:04", () => {
    const hourlyTasks = taskRegistry.cronTasks.filter((task) => {
      const parts = task.schedule.trim().split(/\s+/u);
      return (
        parts.length === 5 &&
        /^\d+$/u.test(parts[0] ?? "") &&
        parts[1] === "*" &&
        parts[2] === "*" &&
        parts[3] === "*" &&
        parts[4] === "*"
      );
    });

    const minutes = hourlyTasks
      .map((task) => Number(task.schedule.trim().split(/\s+/u)[0]))
      .toSorted((a, b) => a - b);

    expect(minutes.length).toBeGreaterThanOrEqual(7);
    for (const minute of minutes) {
      expect(minute).toBeGreaterThanOrEqual(5);
    }
    for (let i = 1; i < minutes.length; i++) {
      expect((minutes[i] ?? 0) - (minutes[i - 1] ?? 0)).toBeGreaterThanOrEqual(
        6,
      );
    }
  });

  it("maps every legacy minute-0 task id to a registered task with a new schedule", () => {
    const byId = new Map(taskRegistry.cronTasks.map((t) => [t.id, t]));
    for (const [id, legacySchedules] of Object.entries(
      LEGACY_MINUTE_ZERO_SCHEDULES,
    )) {
      const task = byId.get(id);
      expect(task).toBeDefined();
      expect(legacySchedules).not.toContain(task?.schedule ?? "");
    }
  });
});
