/**
 * Provider daily-cap alert cron. Production only (same gate as the free-tier
 * quota alert): other instances have no real provider spend.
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

import { isTheaQuotaAlertEnabled } from "@/credits/public-cap/alert/environment";

import definitions from "./definition";
import { tools } from "./route";

const providerCapAlertTask = createCronTask(definitions.POST, tools.POST, {
  id: "provider-cap-alert",
  name: "capAlert.taskName",
  description: "capAlert.taskDescription",
  schedule: CRON_SCHEDULE_HELPERS.everyMinutesFrom(15, 9),
  category: TaskCategory.MONITORING,
  enabled: isTheaQuotaAlertEnabled(),
  hidden: true,
  priority: CronTaskPriority.LOW,
  timeout: TASK_TIMEOUTS.SHORT,
  historyInterval: HISTORY_INTERVALS.EVERY_HOUR,
  taskInput: undefined,
});

export const tasks: Task[] = [providerCapAlertTask];
export default tasks;
