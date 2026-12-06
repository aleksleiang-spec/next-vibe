/**
 * Provider Cost Settle Cron Task
 * Every 10 minutes: looks up the real cost of OpenRouter generation attempts
 * that ended without a streamed cost (stopped, failed, resent) and marks
 * which attempts reached the ledger. Rows wait 2 h first (a turn bills its
 * steps at its end), lookups are spaced and back off on 404.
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

import { PROVIDER_ATTEMPT_BATCH_SIZE } from "./constants";
import definitions from "./definition";
import { tools } from "./route";

const providerCostSettleTask = createCronTask(definitions.POST, tools.POST, {
  id: "provider-cost-settle",
  name: "task.name",
  description: "task.description",
  schedule: CRON_SCHEDULE_HELPERS.everyMinutesFrom(10, 7),
  category: TaskCategory.MAINTENANCE,
  enabled: true,
  hidden: true,
  priority: CronTaskPriority.LOW,
  timeout: TASK_TIMEOUTS.MEDIUM,
  historyInterval: 60 * 60 * 1000,
  taskInput: {
    batchSize: PROVIDER_ATTEMPT_BATCH_SIZE,
    dryRun: false,
  },
});

export const tasks: Task[] = [providerCostSettleTask];
export default tasks;
