/**
 * Support thread cleanup cron: daily retention sweep of threads attached to
 * contact requests (past their 30-day window or on a resolved/closed case).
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

import { SUPPORT_THREAD_CLEANUP_TASK_ID } from "../constants";
import definitions from "./definition";
import { tools } from "./route";

const supportThreadCleanupTask = createCronTask(definitions.POST, tools.POST, {
  id: SUPPORT_THREAD_CLEANUP_TASK_ID,
  name: "threadAttachment.cleanup.taskName",
  description: "threadAttachment.cleanup.taskDescription",
  schedule: CRON_SCHEDULE_HELPERS.everyHoursAt(6, 20),
  category: TaskCategory.MAINTENANCE,
  enabled: true,
  hidden: true,
  priority: CronTaskPriority.LOW,
  timeout: TASK_TIMEOUTS.MEDIUM,
  historyInterval: HISTORY_INTERVALS.EVERY_HOUR,
  taskInput: {
    dryRun: false,
  },
});

export const tasks: Task[] = [supportThreadCleanupTask];
export default tasks;
