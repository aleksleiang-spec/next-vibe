/**
 * Storage Purge Cron Task
 * Deletes stored files of deleted accounts and expired guest leads queued in
 * storage_purge_jobs. Every 15 minutes, so files are gone well within an
 * hour of the deletion (a run finishes within its 10-minute timeout; a job
 * that misses one run is retried by the next). A run with an empty queue does
 * one indexed query and stops. Enabled everywhere: a job only exists after its owner was
 * deleted from this instance's DB, so its files are never needed again.
 */

import "server-only";

import {
  CRON_SCHEDULE_HELPERS,
  HISTORY_INTERVALS,
  TASK_TIMEOUTS,
} from "next-vibe/tasks/constants";
import { CronTaskPriority, TaskCategory } from "next-vibe/tasks/enum";
import {
  createCronTask,
  type Task,
} from "next-vibe/tasks/unified-runner/types";

import { STORAGE_PURGE_TASK_ID } from "./constants";
import definitions from "./definition";
import { tools } from "./route";

const storagePurgeTask = createCronTask(definitions.POST, tools.POST, {
  id: STORAGE_PURGE_TASK_ID,
  name: "task.name",
  description: "task.description",
  schedule: CRON_SCHEDULE_HELPERS.everyMinutesFrom(15, 12),
  category: TaskCategory.MAINTENANCE,
  enabled: true,
  hidden: true,
  priority: CronTaskPriority.LOW,
  timeout: TASK_TIMEOUTS.LONG,
  // Mostly empty-queue runs; failures are always recorded.
  historyInterval: HISTORY_INTERVALS.EVERY_HOUR,
  taskInput: {
    dryRun: false,
  },
});

export const tasks: Task[] = [storagePurgeTask];
export default tasks;
