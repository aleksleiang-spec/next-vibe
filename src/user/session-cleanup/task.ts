/**
 * Session Cleanup Task
 * Handles background session and token cleanup using the proper task system
 */
import "server-only";

import {
  CRON_SCHEDULE_HELPERS,
  TASK_TIMEOUTS,
} from "next-vibe/tasks/constants";
import { CronTaskPriority, TaskCategory } from "next-vibe/tasks/enum";
import {
  createCronTask,
  type Task,
} from "next-vibe/tasks/unified-runner/types";

import {
  AUTH_TOKEN_COOKIE_MAX_AGE_DAYS,
  RESET_TOKEN_EXPIRY,
} from "@/env/constants";

import definitions from "./definition";
import { tools } from "./route";

const sessionCleanupTask = createCronTask(definitions.POST, tools.POST, {
  id: "session-cleanup",
  name: "task.name",
  description: "task.description",
  schedule: CRON_SCHEDULE_HELPERS.dailyAt(6, 10),
  category: TaskCategory.MAINTENANCE,
  enabled: true,
  hidden: true,
  priority: CronTaskPriority.MEDIUM,
  timeout: TASK_TIMEOUTS.MEDIUM,
  taskInput: {
    dryRun: false,
    batchSize: 200,
    sessionRetentionDays: AUTH_TOKEN_COOKIE_MAX_AGE_DAYS,
    tokenRetentionDays: RESET_TOKEN_EXPIRY,
  },
});

export const tasks: Task[] = [sessionCleanupTask];
export default tasks;
