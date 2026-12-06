/**
 * Yearly Credits Cron Tasks (same idempotent handler)
 * - Daily: yearly plans get this month's credits (idempotent per month)
 * - Every 15 minutes: switched plans get their credits when the
 *   carried-over period starts (idempotent per period)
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

import yearlyCreditsDefinition from "./definition";
import { tools } from "./route";

const yearlyCreditsTask = createCronTask(
  yearlyCreditsDefinition.POST,
  tools.POST,
  {
    id: "subscription-yearly-monthly-credits",
    name: "post.title",
    description: "task.description",
    schedule: CRON_SCHEDULE_HELPERS.dailyAt(6, 7),
    category: TaskCategory.MAINTENANCE,
    enabled: true,
    hidden: true,
    priority: CronTaskPriority.HIGH,
    timeout: TASK_TIMEOUTS.SHORT,
    taskInput: undefined,
  },
);

const switchPeriodStartTask = createCronTask(
  yearlyCreditsDefinition.POST,
  tools.POST,
  {
    id: "subscription-switch-period-start-credits",
    name: "post.title",
    description: "task.periodStartDescription",
    schedule: CRON_SCHEDULE_HELPERS.everyMinutesFrom(15, 6),
    category: TaskCategory.MAINTENANCE,
    enabled: true,
    hidden: true,
    priority: CronTaskPriority.HIGH,
    timeout: TASK_TIMEOUTS.SHORT,
    taskInput: undefined,
  },
);

export const tasks: Task[] = [yearlyCreditsTask, switchPeriodStartTask];
export default tasks;
