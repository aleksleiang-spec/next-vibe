/**
 * Guest Media Cleanup Cron Task
 * Deletes expired media from incognito chats and guest tool runs. Runs daily.
 */

import "server-only";

import { coreEnv } from "next-vibe/core/env";
import { Environment } from "next-vibe/env/env-util";
import {
  CRON_SCHEDULE_HELPERS,
  TASK_TIMEOUTS,
} from "next-vibe/tasks/constants";
import { CronTaskPriority, TaskCategory } from "next-vibe/tasks/enum";
import {
  createCronTask,
  type Task,
} from "next-vibe/tasks/unified-runner/types";

import {
  GUEST_MEDIA_BATCH_SIZE,
  GUEST_MEDIA_CLEANUP_TASK_ID,
} from "./constants";
import definitions from "./definition";
import { tools } from "./route";

const guestMediaCleanupTask = createCronTask(definitions.POST, tools.POST, {
  id: GUEST_MEDIA_CLEANUP_TASK_ID,
  name: "task.name",
  description: "task.description",
  schedule: CRON_SCHEDULE_HELPERS.dailyAt(6, 22),
  category: TaskCategory.MAINTENANCE,
  enabled:
    coreEnv.NODE_ENV === Environment.PRODUCTION && !coreEnv.IS_PREVIEW_MODE,
  hidden: true,
  priority: CronTaskPriority.LOW,
  timeout: TASK_TIMEOUTS.MEDIUM,
  taskInput: {
    batchSize: GUEST_MEDIA_BATCH_SIZE,
    dryRun: false,
  },
});

export const tasks: Task[] = [guestMediaCleanupTask];
export default tasks;
