import "server-only";

import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "../../core/route/response.schema";
import { parseError } from "../../core/utils/parse-error";
import { db } from "../../database";
import type { EndpointLogger } from "../../logger/types";
import type { TasksT } from "../i18n";
import {
  type CronTaskExecution,
  cronTaskExecutions,
  type NewCronTaskExecution,
} from "./db";

/** Write task history without loading the task management repository. */
export async function createCronExecution(
  execution: NewCronTaskExecution,
  t: TasksT,
  logger: EndpointLogger,
): Promise<ResponseType<CronTaskExecution>> {
  try {
    logger.debug(`Creating execution for task "${execution.taskId}"`);
    const [newExecution] = await db
      .insert(cronTaskExecutions)
      .values(execution)
      .returning();
    return success(newExecution);
  } catch (error) {
    const parsedError = parseError(error);
    logger.error("Failed to create cron execution", {
      taskId: execution.taskId,
      error: parsedError.message,
    });
    return fail({
      message: t("common.cronRepositoryExecutionCreateFailed", {
        taskId: execution.taskId,
        error: parsedError.message,
      }),
      errorType: ErrorResponseTypes.DATABASE_ERROR,
    });
  }
}
