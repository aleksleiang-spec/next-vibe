/**
 * Thread Orphan Sweep Cron Task
 * Daily: deletes files that landed in a deleted thread's namespace after its
 * delete (tombstoned namespaces). Untracked namespaces (threads deleted before
 * tombstones existed) are only counted here; deleting them is a manual run
 * with includeUntracked after reviewing the dry-run numbers.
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

import {
  THREAD_ORPHAN_MAX_NAMESPACES,
  THREAD_ORPHAN_MIN_AGE_DAYS,
  THREAD_ORPHAN_SWEEP_TASK_ID,
} from "./constants";
import definitions from "./definition";
import { tools } from "./route";

const threadOrphanSweepTask = createCronTask(definitions.POST, tools.POST, {
  id: THREAD_ORPHAN_SWEEP_TASK_ID,
  name: "task.name",
  description: "task.description",
  schedule: CRON_SCHEDULE_HELPERS.dailyAt(12, 26),
  category: TaskCategory.MAINTENANCE,
  enabled: true,
  hidden: true,
  priority: CronTaskPriority.LOW,
  timeout: TASK_TIMEOUTS.MEDIUM,
  taskInput: {
    dryRun: false,
    includeUntracked: false,
    minAgeDays: THREAD_ORPHAN_MIN_AGE_DAYS,
    maxNamespaces: THREAD_ORPHAN_MAX_NAMESPACES,
  },
});

export const tasks: Task[] = [threadOrphanSweepTask];
export default tasks;
