/**
 * NOWPayments Reconcile - Cron Task
 * Hourly: unsettled crypto checkouts with a stored payment id are re-read
 * from NOWPayments and completed through the IPN code path.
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

import definitions, { NOWPAYMENTS_RECONCILE_LOOKBACK_DAYS } from "./definition";
import { tools } from "./route";

const nowPaymentsReconcileTask = createCronTask(definitions.POST, tools.POST, {
  id: "payment-nowpayments-reconcile",
  name: "task.name",
  description: "task.description",
  schedule: CRON_SCHEDULE_HELPERS.hourlyAt(23),
  category: TaskCategory.MAINTENANCE,
  enabled: true,
  hidden: true,
  priority: CronTaskPriority.LOW,
  timeout: TASK_TIMEOUTS.SHORT,
  taskInput: {
    lookbackDays: NOWPAYMENTS_RECONCILE_LOOKBACK_DAYS,
    limit: 50,
    dryRun: false,
  },
});

export const tasks: Task[] = [nowPaymentsReconcileTask];
export default tasks;
