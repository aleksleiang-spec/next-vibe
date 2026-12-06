/**
 * Provider margin guard cron: daily at 07:37 UTC, after the 06:16 revenue
 * ingest and the hourly :11 balance snapshot. Two aggregate reads, no
 * provider calls, costs no credits. Production instance only: Atlas dev and
 * Hermes have no real provider wallets.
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

import { isFinanceProductionInstance } from "../env";
import definitions from "./definition";
import { tools } from "./route";

const financeMarginGuardTask = createCronTask(definitions.POST, tools.POST, {
  id: "finance-margin-guard",
  name: "marginGuard.taskName",
  description: "marginGuard.taskDescription",
  schedule: CRON_SCHEDULE_HELPERS.dailyAt(7, 37),
  category: TaskCategory.MONITORING,
  enabled: isFinanceProductionInstance,
  hidden: true,
  priority: CronTaskPriority.LOW,
  timeout: TASK_TIMEOUTS.SHORT,
  taskInput: { dryRun: false },
});

export const tasks: Task[] = [financeMarginGuardTask];
export default tasks;
