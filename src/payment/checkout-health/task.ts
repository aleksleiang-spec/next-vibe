/**
 * Checkout Health - Cron Task
 * Every 30 min on production: alert when checkouts stop getting paid.
 * Off on Atlas dev and Hermes (test-mode payments, no real buyers).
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

import { isFinanceProductionInstance } from "@/finance/env";

import definitions from "./definition";
import { tools } from "./route";

const checkoutHealthTask = createCronTask(definitions.POST, tools.POST, {
  id: "payment-checkout-health",
  name: "task.name",
  description: "task.description",
  schedule: CRON_SCHEDULE_HELPERS.everyMinutesFrom(30, 13),
  category: TaskCategory.MONITORING,
  enabled: isFinanceProductionInstance,
  hidden: true,
  priority: CronTaskPriority.MEDIUM,
  timeout: TASK_TIMEOUTS.SHORT,
  historyInterval: HISTORY_INTERVALS.EVERY_HOUR,
  taskInput: { dryRun: false },
});

export const tasks: Task[] = [checkoutHealthTask];
export default tasks;
