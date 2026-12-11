import { V1_API_PATH_REGEX } from "next-vibe/platforms/web/middleware/utils";

/** Public docs path (relative to /<locale>). */
export const API_DOCS_PATH = "docs/api" as const;

/** Account page where users manage their keys (relative to /<locale>). */
export const API_KEYS_PAGE_PATH = "user/api-keys" as const;

export const API_KEYS_ALIAS = "api-keys" as const;

/** Every key starts with this - lets auth reject non-key bearers cheaply. */
export const API_KEY_PREFIX = "sk-unb-" as const;

/** Characters of the key kept in plaintext for display (prefix + a few chars). */
export const API_KEY_DISPLAY_LENGTH = 14;

/**
 * Default per-key burst ceiling (requests per minute). Paying accounts have no
 * fixed low rate limit; credit billing is the natural limit. This ceiling is
 * only a high abuse guard and is configurable via API_KEY_BURST_LIMIT_PER_MINUTE.
 */
export const API_KEY_DEFAULT_BURST_LIMIT_PER_MINUTE = 1_200;

/**
 * Default per-key concurrency cap (simultaneous in-flight streams). Prevents
 * runaway clients from exhausting server sockets/memory. Configurable via
 * API_KEY_MAX_CONCURRENT_STREAMS.
 */
export const API_KEY_DEFAULT_MAX_CONCURRENT_STREAMS = 50;

/** Retry-After (seconds) returned when the per-key concurrent stream cap is hit. */
export const API_KEY_CONCURRENCY_RETRY_AFTER_SECONDS = 5;

/** Fallback Retry-After (seconds) when an upstream provider 429 omits the header. */
export const API_KEY_UPSTREAM_RATE_LIMIT_RETRY_AFTER_SECONDS = 5;

/** Smallest monthly spend cap a key can have, in credits. */
export const API_KEY_SPEND_LIMIT_MIN = 1;

/** Largest monthly spend cap a key can have, in credits. */
export const API_KEY_SPEND_LIMIT_MAX = 10_000_000;

/**
 * Days after the first card purchase (or the first card purchase after a
 * refund or dispute) before card-funded credits unlock the full /v1 API (card
 * fraud: stolen cards burn credits through the API before the bank flags the
 * charge). Configurable via API_UNLOCK_CARD_WAIT_DAYS.
 */
export const API_UNLOCK_DEFAULT_CARD_WAIT_DAYS = 7;

/**
 * Credits a locked account may spend through /v1 per UTC day: enough for a
 * developer to test, too little to be worth a stolen card. Configurable via
 * API_LOCKED_DAILY_CREDITS.
 */
export const API_UNLOCK_DEFAULT_LOCKED_DAILY_CREDITS = 800;

/**
 * ID checks (and document uploads on appeals) stay off until the privacy
 * policy covers them. Configurable via API_UNLOCK_ID_CHECK_ENABLED.
 */
export const API_UNLOCK_DEFAULT_ID_CHECK_ENABLED = false;

/** Max active keys per user. */
export const API_KEY_MAX_ACTIVE = 20;

/** Matches the public OpenAI-compatible mount: /api/<locale>/v1/... */
export const V1_PATH_REGEX = V1_API_PATH_REGEX;

/**
 * Version of the provider-policies clause a user accepts when creating a key
 * (terms of service section "provider-policies"). Stored on the key row.
 */
export const API_KEY_PROVIDER_POLICIES_VERSION = "2026-12-08" as const;

/** Terms of service section a key creator accepts (relative to /<locale>). */
export const API_KEY_PROVIDER_POLICIES_PATH =
  "story/terms-of-service#provider-policies" as const;
