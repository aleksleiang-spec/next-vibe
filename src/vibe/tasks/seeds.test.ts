import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, expect, mock, test } from "bun:test";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/pglite";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import { chatSettings } from "../agent/chat/settings/db";
import {
  defaultAutopilotScheduleForUser,
  defaultDreamerScheduleForUser,
  LEGACY_AUTOPILOT_DEFAULT_SCHEDULE,
  LEGACY_DREAM_DEFAULT_SCHEDULE,
  LEGACY_MAMA_DEFAULT_SCHEDULE,
  MAMA_DEFAULT_SCHEDULE,
} from "../agent/chat/settings/pulse/constants";
import { cronTasks } from "./cron/db";
import { isCronTaskDue } from "./cron-formatter";
import { CronTaskPriority, TaskCategory } from "./enum";

const pg = new PGlite();
const db = drizzle(pg);
const logger = createEndpointLogger(false, defaultLocale);

mock.module("../database", () => ({ db }));

beforeAll(async () => {
  await pg.exec(`
    CREATE TABLE cron_tasks (
      id text PRIMARY KEY,
      short_id text,
      route_id text NOT NULL,
      display_name text NOT NULL,
      description text,
      version text DEFAULT '1.0.0' NOT NULL,
      category text NOT NULL,
      schedule text NOT NULL,
      timezone text DEFAULT 'UTC',
      enabled boolean DEFAULT true NOT NULL,
      hidden boolean DEFAULT false NOT NULL,
      priority text NOT NULL,
      timeout integer DEFAULT 300000,
      retries integer DEFAULT 3,
      retry_delay integer DEFAULT 30000,
      task_input jsonb DEFAULT '{}' NOT NULL,
      run_once boolean DEFAULT false NOT NULL,
      output_mode text DEFAULT 'store_only' NOT NULL,
      notification_targets jsonb DEFAULT '[]' NOT NULL,
      last_executed_at timestamp,
      last_execution_status text,
      last_execution_duration integer,
      run_started_at timestamp,
      next_execution_at timestamp,
      history_interval integer,
      last_history_logged_at timestamp,
      execution_count integer DEFAULT 0 NOT NULL,
      success_count integer DEFAULT 0 NOT NULL,
      error_count integer DEFAULT 0 NOT NULL,
      average_execution_time integer,
      consecutive_failures integer DEFAULT 0 NOT NULL,
      target_instance text,
      tags jsonb DEFAULT '[]' NOT NULL,
      user_id uuid,
      created_at timestamp DEFAULT now() NOT NULL,
      updated_at timestamp DEFAULT now() NOT NULL
    );
    CREATE TABLE chat_settings (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id uuid NOT NULL UNIQUE,
      selected_model text,
      selected_character text,
      active_favorite_id uuid,
      tts_autoplay boolean,
      tts_language text,
      stt_language text,
      view_mode text,
      details_display jsonb,
      turn_step_limit integer,
      turn_credit_limit integer,
      search_provider jsonb,
      coding_agent jsonb,
      dreamer_enabled jsonb,
      dreamer_favorite_id jsonb,
      dreamer_schedule jsonb,
      dreamer_prompt jsonb,
      autopilot_enabled jsonb,
      autopilot_favorite_id jsonb,
      autopilot_schedule jsonb,
      autopilot_prompt jsonb,
      mama_enabled jsonb,
      mama_schedule jsonb,
      mama_prompt jsonb,
      web_pinned_tools jsonb,
      tool_preferences jsonb,
      created_at timestamp DEFAULT now() NOT NULL,
      updated_at timestamp DEFAULT now() NOT NULL
    );
  `);
});

afterAll(async () => {
  await pg.close();
});

test("migrateLegacyMinuteZeroSchedules migrates untouched defaults, preserves custom schedules, and avoids deploy re-fire", async () => {
  const { migrateLegacyMinuteZeroSchedules } = await import("./seeds");
  const deployTime = new Date("2026-12-06T07:15:00Z");
  const ranAt0602 = new Date("2026-12-06T06:02:30Z");
  const userA = "11111111-1111-4111-8111-111111111111";
  const userB = "22222222-2222-4222-8222-222222222222";

  await db.insert(chatSettings).values([
    {
      userId: userA,
      dreamerSchedule: LEGACY_DREAM_DEFAULT_SCHEDULE,
      autopilotSchedule: LEGACY_AUTOPILOT_DEFAULT_SCHEDULE,
    },
    {
      userId: userB,
      dreamerSchedule: "0 */2 * * *",
      autopilotSchedule: "15 9 * * 1-5",
    },
  ]);

  await db.insert(cronTasks).values([
    {
      id: "guest-media-cleanup",
      shortId: "guest-media-cleanup",
      routeId: "guest-media-cleanup",
      displayName: "guest-media-cleanup",
      category: TaskCategory.MAINTENANCE,
      schedule: "0 6 * * *",
      priority: CronTaskPriority.LOW,
      lastExecutedAt: ranAt0602,
      userId: null,
    },
    {
      id: "indexnow-submit",
      shortId: "indexnow-submit",
      routeId: "indexnow-submit",
      displayName: "indexnow-submit",
      category: TaskCategory.MAINTENANCE,
      // Prod DB still carried the old hourly :00 schedule
      schedule: "0 * * * *",
      priority: CronTaskPriority.LOW,
      lastExecutedAt: null,
      userId: null,
    },
    {
      id: "finance-balances-hourly",
      shortId: "finance-balances-hourly",
      routeId: "finance-ingest",
      displayName: "finance-balances-hourly",
      category: TaskCategory.MONITORING,
      // Operator customized this schedule — must NOT be overwritten
      schedule: "27 * * * *",
      priority: CronTaskPriority.MEDIUM,
      lastExecutedAt: ranAt0602,
      userId: null,
    },
    {
      id: "thea-mama",
      shortId: "thea-mama",
      routeId: "ai-run",
      displayName: "Mama Heartbeat",
      category: TaskCategory.SYSTEM,
      schedule: LEGACY_MAMA_DEFAULT_SCHEDULE,
      priority: CronTaskPriority.LOW,
      lastExecutedAt: ranAt0602,
      userId: null,
    },
    {
      id: `dream-${userA.slice(0, 8)}`,
      shortId: `dream-${userA.slice(0, 8)}`,
      routeId: "ai-run",
      displayName: "Dreaming",
      category: TaskCategory.SYSTEM,
      schedule: LEGACY_DREAM_DEFAULT_SCHEDULE,
      priority: CronTaskPriority.LOW,
      lastExecutedAt: new Date("2026-12-06T02:01:00Z"),
      userId: userA,
    },
    {
      id: `autopilot-${userA.slice(0, 8)}`,
      shortId: `autopilot-${userA.slice(0, 8)}`,
      routeId: "ai-run",
      displayName: "Autopilot",
      category: TaskCategory.SYSTEM,
      schedule: LEGACY_AUTOPILOT_DEFAULT_SCHEDULE,
      priority: CronTaskPriority.LOW,
      lastExecutedAt: new Date("2026-12-04T08:02:00Z"),
      userId: userA,
    },
    {
      id: `dream-${userB.slice(0, 8)}`,
      shortId: `dream-${userB.slice(0, 8)}`,
      routeId: "ai-run",
      displayName: "Dreaming",
      category: TaskCategory.SYSTEM,
      schedule: "0 */2 * * *",
      priority: CronTaskPriority.LOW,
      lastExecutedAt: ranAt0602,
      userId: userB,
    },
  ]);

  const first = await migrateLegacyMinuteZeroSchedules(
    [
      { id: "guest-media-cleanup", schedule: "22 6 * * *" },
      { id: "indexnow-submit", schedule: "14,29,44,59 * * * *" },
      { id: "finance-balances-hourly", schedule: "11 * * * *" },
    ],
    logger,
    deployTime,
  );
  expect(first).toEqual({ systemMigrated: 3, userPulseMigrated: 2 });

  const [guest] = await db
    .select()
    .from(cronTasks)
    .where(eq(cronTasks.id, "guest-media-cleanup"));
  expect(guest?.schedule).toBe("22 6 * * *");
  // Watermark advanced to deployTime -> NOT due immediately after deploy!
  expect(guest?.lastExecutedAt?.getTime()).toBe(deployTime.getTime());
  expect(
    isCronTaskDue(logger, guest?.schedule ?? "", deployTime, guest?.lastExecutedAt),
  ).toBe(false);

  const [indexnow] = await db
    .select()
    .from(cronTasks)
    .where(eq(cronTasks.id, "indexnow-submit"));
  expect(indexnow?.schedule).toBe("14,29,44,59 * * * *");
  // Never-run task keeps null lastExecutedAt
  expect(indexnow?.lastExecutedAt).toBeNull();

  const [finance] = await db
    .select()
    .from(cronTasks)
    .where(eq(cronTasks.id, "finance-balances-hourly"));
  // Operator custom schedule untouched
  expect(finance?.schedule).toBe("27 * * * *");
  expect(finance?.lastExecutedAt?.getTime()).toBe(ranAt0602.getTime());

  const [mama] = await db
    .select()
    .from(cronTasks)
    .where(eq(cronTasks.id, "thea-mama"));
  expect(mama?.schedule).toBe(MAMA_DEFAULT_SCHEDULE);

  const [dreamA] = await db
    .select()
    .from(cronTasks)
    .where(eq(cronTasks.id, `dream-${userA.slice(0, 8)}`));
  expect(dreamA?.schedule).toBe(defaultDreamerScheduleForUser(userA));
  expect(
    isCronTaskDue(logger, dreamA?.schedule ?? "", deployTime, dreamA?.lastExecutedAt),
  ).toBe(false);

  const [autopilotA] = await db
    .select()
    .from(cronTasks)
    .where(eq(cronTasks.id, `autopilot-${userA.slice(0, 8)}`));
  expect(autopilotA?.schedule).toBe(defaultAutopilotScheduleForUser(userA));

  const [settingsA] = await db
    .select()
    .from(chatSettings)
    .where(eq(chatSettings.userId, userA));
  expect(settingsA?.dreamerSchedule).toBe(defaultDreamerScheduleForUser(userA));
  expect(settingsA?.autopilotSchedule).toBe(
    defaultAutopilotScheduleForUser(userA),
  );

  // User B custom schedules untouched
  const [dreamB] = await db
    .select()
    .from(cronTasks)
    .where(eq(cronTasks.id, `dream-${userB.slice(0, 8)}`));
  expect(dreamB?.schedule).toBe("0 */2 * * *");

  // Re-running is a no-op (idempotent)
  const second = await migrateLegacyMinuteZeroSchedules(
    [
      { id: "guest-media-cleanup", schedule: "22 6 * * *" },
      { id: "indexnow-submit", schedule: "14,29,44,59 * * * *" },
      { id: "finance-balances-hourly", schedule: "11 * * * *" },
    ],
    logger,
    deployTime,
  );
  expect(second).toEqual({ systemMigrated: 0, userPulseMigrated: 0 });
});
