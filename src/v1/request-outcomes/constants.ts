/**
 * Wire values of the /v1 request outcome log. Plain machine values (like
 * v1_media_jobs.status): they are stored, grouped and shown as codes in the
 * admin report, never as user-facing text.
 */

export const V1_OUTCOME_STATUSES = [
  "ok",
  /** 4xx the caller caused: bad request, auth, payment, unknown model */
  "client_error",
  /** our own 5xx before inference: key lookup or balance read failed */
  "server_error",
  /** provider failed before any output reached the client */
  "upstream_error",
  /** stream ended with an error after output was sent */
  "cut",
  /** client disconnected */
  "aborted",
  /** per-key abuse guard or upstream per-caller 429 */
  "rate_limited",
  /** our own provider key hit its spend cap */
  "provider_budget",
] as const;
export type V1OutcomeStatus = (typeof V1_OUTCOME_STATUSES)[number];

export const V1_OUTCOME_ENDPOINTS = [
  "chat.completions",
  "responses",
  "messages",
] as const;
export type V1OutcomeEndpoint = (typeof V1_OUTCOME_ENDPOINTS)[number];

/** Outcome rows older than this are deleted by the cleanup cron. */
export const V1_OUTCOME_RETENTION_DAYS = 90;

/** Report window bounds (hours). */
export const V1_OUTCOME_REPORT_DEFAULT_HOURS = 24;
export const V1_OUTCOME_REPORT_MAX_HOURS = V1_OUTCOME_RETENTION_DAYS * 24;

export const V1_REQUEST_OUTCOMES_ALIAS = "api-reliability" as const;
