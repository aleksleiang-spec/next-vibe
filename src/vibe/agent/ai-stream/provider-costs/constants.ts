/**
 * Provider generation attempt constants (client-safe, no server imports).
 */

/** How an attempt's HTTP exchange ended. */
export const PROVIDER_ATTEMPT_END_REASONS = [
  /** The body was read to its end. */
  "body",
  /** The consumer cancelled the body (stop, client gone, guard abort). */
  "cancelled",
  /** Reading the body failed (socket reset, upstream cut). */
  "body-error",
  /** Non-2xx response. */
  "http-error",
] as const;
export type ProviderAttemptEndReason =
  (typeof PROVIDER_ATTEMPT_END_REASONS)[number];

export const PROVIDER_ATTEMPT_COST_SOURCES = [
  /** `usage.cost` streamed by the provider. */
  "stream-usage",
  /** Deferred GET /api/v1/generation?id= lookup. */
  "generation-lookup",
] as const;
export type ProviderAttemptCostSource =
  (typeof PROVIDER_ATTEMPT_COST_SOURCES)[number];

export const PROVIDER_ATTEMPT_LOOKUP_STATES = [
  /** Waiting for the task (ledger check and, without a cost, a lookup). */
  "pending",
  /** Cost known (streamed or looked up), ledger checked. */
  "settled",
  /** Every lookup answered 404: OpenRouter never billed the generation. */
  "not-found",
  /** The provider sent no generation id: nothing to look up. */
  "no-id",
  /** Lookups kept failing (auth, network, unexpected body). */
  "failed",
  /** Outside production: no live lookups (fixture runs stay offline). */
  "lookup-disabled",
] as const;
export type ProviderAttemptLookupState =
  (typeof PROVIDER_ATTEMPT_LOOKUP_STATES)[number];

/**
 * A turn bills its steps once at its end, so a generation id can reach the
 * ledger long after its attempt ended. The task looks at a row only after
 * this delay; OpenRouter keeps generation stats far longer.
 */
export const PROVIDER_ATTEMPT_SETTLE_DELAY_MS = 2 * 60 * 60_000;

/** Random spread added to every scheduled lookup so rows do not bunch up. */
export const PROVIDER_ATTEMPT_JITTER_MS = 10 * 60_000;

/** Wait before the next lookup after a 404 / failure, by lookup attempt. */
export const PROVIDER_ATTEMPT_RETRY_DELAYS_MS: readonly number[] = [
  30 * 60_000,
  2 * 60 * 60_000,
  6 * 60 * 60_000,
  24 * 60 * 60_000,
];

/** Rows handled per task run. */
export const PROVIDER_ATTEMPT_BATCH_SIZE = 50;

/** Pause between two generation lookups of one run (staggered calls). */
export const PROVIDER_ATTEMPT_LOOKUP_GAP_MS = 250;
