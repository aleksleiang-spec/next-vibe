/**
 * Lead Retention Cleanup Cron Task
 * Deletes visitor leads never linked to an account and inactive for 12
 * months, with their sessions and dependent rows. Runs daily at midnight UTC
 * (guest-media-cleanup runs at 6am).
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
  LEAD_RETENTION_BATCH_SIZE,
  LEAD_RETENTION_CLEANUP_TASK_ID,
} from "./constants";
import definitions from "./definition";
import { tools } from "./route";

const leadRetentionCleanupTask = createCronTask(definitions.POST, tools.POST, {
  id: LEAD_RETENTION_CLEANUP_TASK_ID,
  name: "task.name",
  description: "task.description",
  schedule: CRON_SCHEDULE_HELPERS.dailyAt(0, 38),
  category: TaskCategory.MAINTENANCE,
  // Off by default everywhere: an admin enables it once on prod (cron-update
  // keeps `enabled` across reseeds). Deletes still need the prod cron guard.
  enabled: false,
  hidden: true,
  priority: CronTaskPriority.LOW,
  timeout: TASK_TIMEOUTS.LONG,
  taskInput: {
    batchSize: LEAD_RETENTION_BATCH_SIZE,
    dryRun: false,
  },
});

export const tasks: Task[] = [leadRetentionCleanupTask];
export default tasks;
