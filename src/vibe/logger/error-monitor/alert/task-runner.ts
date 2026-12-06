import "server-only";

import { setTimeout } from "node:timers/promises";

import { coreEnv } from "../../../core/env";
import { isDevCommand } from "../../../env/detect";
import { CronTaskPriority, TaskCategory } from "../../../tasks/enum";
import type { TaskRunner } from "../../../tasks/unified-runner/types";
import { errorLogAlertEnv } from "./env";

const INTERVAL_MS = 15 * 60 * 1000;

export function isErrorLogAlertEnabled(
  environment: string,
  isPreview: boolean,
  isDev: boolean,
  appUrl: string,
): boolean {
  const hostname = new URL(appUrl).hostname;
  return (
    environment === "production" &&
    !isPreview &&
    !isDev &&
    (hostname === "unbottled.ai" || hostname === "www.unbottled.ai")
  );
}

const errorLogAlertRunner: TaskRunner<string> = {
  type: "task-runner",
  name: "error-log-alert",
  description: "Production unresolved error and recovery volume alerts",
  category: TaskCategory.MAINTENANCE,
  enabled: isErrorLogAlertEnabled(
    coreEnv.NODE_ENV,
    coreEnv.IS_PREVIEW_MODE,
    isDevCommand,
    coreEnv.NEXT_PUBLIC_APP_URL,
  ),
  priority: CronTaskPriority.LOW,
  async run({ logger, signal }) {
    const {
      checkErrorLogAlert,
      checkOperationalOutcomeAlert,
      reportDailyHostCpuSteal,
    } =
      await import("./repository");
    while (!signal.aborted) {
      const startedAt = Date.now();
      await checkErrorLogAlert(
        errorLogAlertEnv.ERROR_LOG_ALERT_THRESHOLD,
        logger,
      );
      await checkOperationalOutcomeAlert(logger);
      await reportDailyHostCpuSteal(logger);
      try {
        await setTimeout(
          Math.max(0, INTERVAL_MS - (Date.now() - startedAt)),
          undefined,
          {
            signal,
          },
        );
      } catch (error) {
        if (!signal.aborted) {
          logger.error("Error log alert timer failed", {
            error: String(error),
          });
        }
        return;
      }
    }
  },
};

export const taskRunners: TaskRunner<string>[] = [errorLogAlertRunner];
export default taskRunners;
