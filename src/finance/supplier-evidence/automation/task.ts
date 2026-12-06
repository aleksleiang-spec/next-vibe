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

import endpoint from "./definition";
import { tools } from "./route";

export const tasks: Task[] = [
  createCronTask(endpoint.POST, tools.POST, {
    id: "finance-supplier-costs",
    name: "title",
    description: "description",
    schedule: CRON_SCHEDULE_HELPERS.dailyAt(6, 56),
    category: TaskCategory.SYSTEM,
    enabled: false,
    hidden: true,
    priority: CronTaskPriority.LOW,
    timeout: TASK_TIMEOUTS.LONG,
    taskInput: { dryRun: true, scanMailbox: true, limit: 25 },
  }),
];
export default tasks;
