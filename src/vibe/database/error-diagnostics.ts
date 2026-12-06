import { DrizzleQueryError } from "drizzle-orm";
import { DatabaseError } from "pg";

import { pgliteQueryFailureContext } from "./pglite-pool-client";
import { isTransientConnectError } from "./pool";

export function leadEmailUniqueViolation(
  error: Error,
): { databaseCode: "23505"; constraint: "leads_email_unique" } | undefined {
  let cause: Error | undefined = error;
  for (let depth = 0; cause && depth < 8; depth++) {
    if (
      "code" in cause &&
      cause.code === "23505" &&
      "constraint" in cause &&
      cause.constraint === "leads_email_unique"
    ) {
      return { databaseCode: "23505", constraint: "leads_email_unique" };
    }
    cause = cause.cause instanceof Error ? cause.cause : undefined;
  }
  return undefined;
}

/** Drizzle errors include bound values in their messages. Report only the
 * operation and driver diagnostics on paths that handle identity data. */
export function databaseFailureDiagnostics(error: Error): {
  errorType: string;
  databaseCode?: string;
  constraint?: string;
  missingColumn?: string;
  driverFailure?: string;
  waitingForAdvisoryLock?: boolean;
  pglite?: ReturnType<typeof pgliteQueryFailureContext>;
} {
  const driver = error.cause instanceof Error ? error.cause : error;
  const databaseCode =
    "code" in driver &&
    typeof driver.code === "string" &&
    /^(?:[0-9A-Z]{5}|E[A-Z_]{4,18})$/.test(driver.code)
      ? driver.code
      : undefined;
  const driverFailure = [
    "Guest lead database deadline exceeded",
    "canceling statement due to statement timeout",
    "canceling statement due to lock timeout",
    "Query read timeout",
    "timeout exceeded when trying to connect",
    "Connection terminated",
    "Connection terminated unexpectedly",
    "Connection terminated due to connection timeout",
  ].find((message) => message === driver.message);
  const transient = isTransientConnectError(driver);
  const pglite = transient ? pgliteQueryFailureContext(driver) : undefined;
  const missingColumn =
    databaseCode === "42703"
      ? /^column "([a-z_][a-z_0-9]{0,62})"(?: of relation "[a-z_][a-z_0-9]{0,62}")? does not exist$/.exec(
          driver.message,
        )?.[1]
      : undefined;
  return {
    errorType: driver.name,
    databaseCode,
    constraint: driver instanceof DatabaseError ? driver.constraint : undefined,
    missingColumn,
    driverFailure:
      driverFailure ??
      (databaseCode &&
      (transient || /^(?:08[A-Z0-9]{3}|53300|55P03)$/.test(databaseCode))
        ? databaseCode
        : undefined),
    waitingForAdvisoryLock:
      error instanceof DrizzleQueryError
        ? /^\s*select\s+pg_advisory_xact_lock\s*\(/i.test(error.query)
        : undefined,
    ...(pglite && { pglite }),
  };
}
