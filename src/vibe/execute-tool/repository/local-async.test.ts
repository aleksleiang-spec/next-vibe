import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, expect, it, jest, mock, spyOn } from "bun:test";
import { eq, getTableColumns } from "drizzle-orm";
import { drizzle } from "drizzle-orm/pglite";

import { makeHeadlessContext } from "../../core/execution-context";
import { success } from "../../core/route/response.schema";
import type { JwtPayloadType } from "../../identity/auth/types";
import type { EndpointLogger } from "../../logger/types";
import { scopedTranslation } from "../../platforms/ai/i18n";
import { Platform } from "../../platforms/platforms";
import { cronTaskExecutions, cronTasks } from "../../tasks/cron/db";
import { CronTaskStatus } from "../../tasks/enum";
import reportEndpoints from "../complete/definition";
import { CallbackMode } from "../constants";

const pg = new PGlite();
const db = drizzle(pg);

beforeAll(async () => {
  const originalDatabase = { ...(await import("next-vibe/database")) };
  mock.module("next-vibe/database", () => ({ ...originalDatabase, db }));
  const taskColumns = Object.values(getTableColumns(cronTasks))
    .map((column) => `${column.name} ${column.getSQLType()}`)
    .join(", ");
  const executionColumns = Object.values(getTableColumns(cronTaskExecutions))
    .map((column) => `${column.name} ${column.getSQLType()}`)
    .join(", ");
  await pg.exec(`
    CREATE TABLE cron_tasks (${taskColumns}, PRIMARY KEY (id));
    CREATE TABLE cron_task_executions (${executionColumns});
  `);
});

afterAll(async () => {
  await pg.close();
});

it("settles a deadline once and keeps its result after a late report", async () => {
  const { TaskReportRepository } = await import("../complete/repository");
  const deadlineModule = await import("./async-task-deadline");
  const { TaskCompletion } = await import("./completion");
  const { LocalExecutionAsync } = await import("./local-async");
  const { t } = scopedTranslation.scopedT("en-US");
  const logger: EndpointLogger = {
    isDebugEnabled: false,
    error: mock<EndpointLogger["error"]>(),
    debug: () => undefined,
    info: () => undefined,
    warn: () => undefined,
    vibe: () => undefined,
  };
  const deadline = spyOn(
    deadlineModule,
    "runWithAsyncTaskDeadline",
  ).mockResolvedValue({ timedOut: true });
  const parked = spyOn(
    TaskCompletion,
    "enableAndFireParkedResumeTask",
  ).mockResolvedValue(false);
  const finished = Promise.withResolvers<void>();
  const taskId = "failed-tool-fixture";
  const context = makeHeadlessContext(undefined, undefined, "UTC");
  const user: JwtPayloadType = {
    isPublic: true,
    leadId: crypto.randomUUID(),
    roles: [],
  };
  context.remoteDispatchCallId = taskId;
  context.onAsyncTaskSettled = mock(async () => finished.resolve());
  try {
    const dispatched = await LocalExecutionAsync.executeAsync({
      ctx: {
        toolName: "fixture",
        logger,
        t,
        locale: "en-US",
        user,
        toolExecutionContext: context,
        platform: Platform.MCP,
      },
      input: {},
      mode: CallbackMode.DETACH,
    });
    expect(dispatched.success).toBe(true);
    await finished.promise;

    const lateReport = await TaskReportRepository.processReport(
      reportEndpoints.POST.requestSchema.parse({
        taskId,
        status: CronTaskStatus.COMPLETED,
        output: { result: "late response" },
      }),
      user,
      logger,
      "en-US",
      context.abortSignal,
    );
    expect(lateReport.success).toBe(true);

    const [task] = await db
      .select({ status: cronTasks.lastExecutionStatus })
      .from(cronTasks)
      .where(eq(cronTasks.id, taskId));
    const history = await db
      .select({ status: cronTaskExecutions.status })
      .from(cronTaskExecutions)
      .where(eq(cronTaskExecutions.taskId, taskId));
    expect(task?.status).toBe(CronTaskStatus.FAILED);
    expect(history).toEqual([{ status: CronTaskStatus.FAILED }]);
    expect(parked).toHaveBeenCalledTimes(1);
    expect(parked.mock.calls[0]?.[0].abortSignal.aborted).toBe(false);
    expect(context.onAsyncTaskSettled).toHaveBeenCalledTimes(1);
    expect(context.onAsyncTaskSettled).toHaveBeenCalledWith(
      expect.objectContaining({ taskId, status: "failed" }),
    );
    expect(logger.error).toHaveBeenCalledTimes(1);
    expect(logger.error).toHaveBeenCalledWith(
      "[RouteExecute] Async task exceeded max duration - marking FAILED",
      { taskId, toolName: "fixture", maxMs: 300_000 },
    );
  } finally {
    deadline.mockRestore();
    parked.mockRestore();
  }
});

it.each([CallbackMode.DETACH, CallbackMode.WAKE_UP])(
  "keeps a deadline-free video job running after five minutes in %s mode",
  async (mode) => {
    const deadlineModule = await import("./async-task-deadline");
    const { RouteExecutionExecutor } = await import("./core");
    const { TaskCompletion } = await import("./completion");
    const { LocalExecutionAsync } = await import("./local-async");
    const { t } = scopedTranslation.scopedT("en-US");
    const logger: EndpointLogger = {
      isDebugEnabled: false,
      error: mock<EndpointLogger["error"]>(),
      debug: () => undefined,
      info: () => undefined,
      warn: () => undefined,
      vibe: () => undefined,
    };
    const entered = Promise.withResolvers<AbortSignal>();
    const release = Promise.withResolvers<void>();
    const finished = Promise.withResolvers<void>();
    const runWithDeadline = deadlineModule.runWithAsyncTaskDeadline;
    const deadline = spyOn(
      deadlineModule,
      "runWithAsyncTaskDeadline",
    ).mockImplementation((...args) => {
      jest.useFakeTimers();
      return runWithDeadline(...args);
    });
    const handler = spyOn(
      RouteExecutionExecutor,
      "executeGenericHandler",
    ).mockImplementation(async ({ toolExecutionContext }) => {
      entered.resolve(toolExecutionContext.abortSignal);
      await release.promise;
      return success();
    });
    const parked = spyOn(
      TaskCompletion,
      "enableAndFireParkedResumeTask",
    ).mockResolvedValue(false);
    const context = makeHeadlessContext(undefined, undefined, "UTC");
    const user: JwtPayloadType = {
      isPublic: true,
      leadId: crypto.randomUUID(),
      roles: [],
    };
    const taskId = crypto.randomUUID();
    context.remoteDispatchCallId = taskId;
    context.onAsyncTaskSettled = mock(async () => finished.resolve());
    try {
      const dispatched = await LocalExecutionAsync.executeAsync({
        ctx: {
          toolName:
            mode === CallbackMode.DETACH
              ? "generate_video"
              : "vibe_agent_video-generation_POST",
          logger,
          t,
          locale: "en-US",
          user,
          toolExecutionContext: context,
          platform: Platform.MCP,
        },
        input: {},
        mode,
      });
      expect(dispatched.success).toBe(true);
      const signal = await entered.promise;
      try {
        jest.advanceTimersByTime(300_001);
        await Promise.resolve();
        expect(signal.aborted).toBe(false);
        expect(context.onAsyncTaskSettled).not.toHaveBeenCalled();
      } finally {
        jest.useRealTimers();
        release.resolve();
      }
      await finished.promise;
      expect(deadline.mock.calls[0]?.[2]).toBe(0);
      const history = await db
        .select({ status: cronTaskExecutions.status })
        .from(cronTaskExecutions)
        .where(eq(cronTaskExecutions.taskId, taskId));
      expect(history).toEqual([{ status: CronTaskStatus.COMPLETED }]);
      expect(context.onAsyncTaskSettled).toHaveBeenCalledTimes(1);
      expect(context.onAsyncTaskSettled).toHaveBeenCalledWith(
        expect.objectContaining({ taskId, status: "completed" }),
      );
      expect(logger.error).not.toHaveBeenCalled();
    } finally {
      deadline.mockRestore();
      handler.mockRestore();
      parked.mockRestore();
    }
  },
);
