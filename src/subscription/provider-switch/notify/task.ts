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

import definitions, { DEFAULT_HOURLY_CAP } from "./definition";
import { tools } from "./route";

const reminder = createCronTask(definitions.POST, tools.POST, {
  id: "subscription-switch-renewal-reminder",
  name: "post.fields.reminder.label",
  description: "post.fields.reminder.description",
  schedule: CRON_SCHEDULE_HELPERS.hourlyAt(47),
  category: TaskCategory.MAINTENANCE,
  enabled: false,
  hidden: true,
  priority: CronTaskPriority.LOW,
  timeout: TASK_TIMEOUTS.MEDIUM,
  taskInput: {
    reminder: true,
    dryRun: false,
    batchSize: 100,
    hourlyCap: DEFAULT_HOURLY_CAP,
  },
});

export const tasks: Task[] = [reminder];
export default tasks;
