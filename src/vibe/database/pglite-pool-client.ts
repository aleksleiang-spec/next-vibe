import "server-only";

import { Client, type ClientConfig, type Pool } from "pg";
import type { ParameterStatusMessage } from "pg-protocol/dist/messages";

export const PGLITE_OWNER_PID_PARAMETER = "vibe_pglite_owner_pid";

type LoopbackFailureContext = {
  port: number;
  processId: number;
  listenerProcessId: number | undefined;
};

declare global {
  var __vibePgliteQueryFailures:
    | WeakMap<Error, LoopbackFailureContext>
    | undefined;
}

export function observePgliteQueryFailures(pool: Pool, port: number): void {
  globalThis.__vibePgliteQueryFailures ??= new WeakMap();
  const failures = globalThis.__vibePgliteQueryFailures;
  pool.on("release", (error, client) => {
    // pg-pool releases the client before rejecting the query. Capture its
    // owner here so a new connection cannot overwrite the failed query's PID.
    if (error instanceof Error && client instanceof PglitePoolClient) {
      failures.set(error, {
        port,
        processId: process.pid,
        listenerProcessId: client.loopbackOwnerPid,
      });
    }
  });
}

export function pgliteQueryFailureContext(
  error: Error,
): LoopbackFailureContext | undefined {
  return globalThis.__vibePgliteQueryFailures?.get(error);
}

/** Read the host process ID during startup without issuing a database query. */
export class PglitePoolClient extends Client {
  loopbackOwnerPid: number | undefined;
  reportedApplicationName: string | undefined;

  constructor(config?: string | ClientConfig) {
    super(config);
    this.connection.on(
      "parameterStatus",
      ({ parameterName, parameterValue }: ParameterStatusMessage) => {
        if (parameterName === PGLITE_OWNER_PID_PARAMETER) {
          const pid = Number(parameterValue);
          if (Number.isSafeInteger(pid) && pid > 0) {
            this.loopbackOwnerPid = pid;
          }
        } else if (parameterName === "application_name") {
          this.reportedApplicationName = parameterValue;
        }
      },
    );
  }
}
