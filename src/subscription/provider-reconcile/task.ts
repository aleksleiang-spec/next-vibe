/**
 * Subscription Reconcile - Cron Task
 * Daily: Stripe and Whop subscriptions still active after their cancel date or
 * period end are re-read from the provider and applied through the webhook path.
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

import definitions, { SUBSCRIPTION_RECONCILE_GRACE_HOURS } from "./definition";
import { tools } from "./route";

const subscriptionReconcileTask = createCronTask(definitions.POST, tools.POST, {
  id: "subscription-provider-reconcile",
  name: "task.name",
  description: "task.description",
  schedule: CRON_SCHEDULE_HELPERS.dailyAt(6, 45),
  category: TaskCategory.MAINTENANCE,
  enabled: true,
  hidden: true,
  priority: CronTaskPriority.LOW,
  timeout: TASK_TIMEOUTS.SHORT,
  taskInput: {
    graceHours: SUBSCRIPTION_RECONCILE_GRACE_HOURS,
    limit: 100,
    dryRun: false,
  },
});

export const tasks: Task[] = [subscriptionReconcileTask];
export default tasks;
