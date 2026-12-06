/**
 * Expire Pending Payments - Cron Task
 * Hourly: checkouts still pending after 24 h become EXPIRED.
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

import definitions, { PENDING_PAYMENT_EXPIRY_HOURS } from "./definition";
import { tools } from "./route";

const expirePendingPaymentsTask = createCronTask(definitions.POST, tools.POST, {
  id: "payment-expire-pending",
  name: "task.name",
  description: "task.description",
  schedule: CRON_SCHEDULE_HELPERS.hourlyAt(35),
  category: TaskCategory.MAINTENANCE,
  enabled: true,
  hidden: true,
  priority: CronTaskPriority.LOW,
  timeout: TASK_TIMEOUTS.SHORT,
  taskInput: {
    olderThanHours: PENDING_PAYMENT_EXPIRY_HOURS,
    dryRun: false,
  },
});

export const tasks: Task[] = [expirePendingPaymentsTask];
export default tasks;
