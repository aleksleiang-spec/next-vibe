/**
 * URL Cache Cleanup Cron Task
 * Prunes stale URL fetch cache files older than 7 days. Runs weekly.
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

import definitions from "./definition";
import { tools } from "./route";

const urlCacheCleanupTask = createCronTask(definitions.POST, tools.POST, {
  id: "url-cache-cleanup",
  name: "cleanup.name",
  description: "cleanup.description",
  schedule: CRON_SCHEDULE_HELPERS.weeklyAt(0, 0, 47),
  category: TaskCategory.MAINTENANCE,
  enabled: true,
  hidden: true,
  priority: CronTaskPriority.LOW,
  timeout: TASK_TIMEOUTS.SHORT,
  taskInput: undefined,
});

export const tasks: Task[] = [urlCacheCleanupTask];
export default tasks;
