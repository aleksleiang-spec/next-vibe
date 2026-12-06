import "server-only";

import { defineEnv } from "next-vibe/env/define-env";
import { z } from "zod";

import {
  API_KEY_DEFAULT_BURST_LIMIT_PER_MINUTE,
  API_KEY_DEFAULT_MAX_CONCURRENT_STREAMS,
  API_UNLOCK_DEFAULT_CARD_WAIT_DAYS,
  API_UNLOCK_DEFAULT_ID_CHECK_ENABLED,
  API_UNLOCK_DEFAULT_LOCKED_DAILY_CREDITS,
} from "./constants";

export const {
  env: apiKeysEnv,
  schema: apiKeysEnvSchema,
  examples: apiKeysEnvExamples,
} = defineEnv({
  API_KEY_BURST_LIMIT_PER_MINUTE: {
    schema: z.coerce
      .number()
      .int()
      .min(1)
      .default(API_KEY_DEFAULT_BURST_LIMIT_PER_MINUTE),
    example: String(API_KEY_DEFAULT_BURST_LIMIT_PER_MINUTE),
    commented: true,
    comment:
      "Per-key burst abuse guard (requests per minute). Paying users have no fixed low rate limit.",
  },
  API_KEY_MAX_CONCURRENT_STREAMS: {
    schema: z.coerce
      .number()
      .int()
      .min(1)
      .default(API_KEY_DEFAULT_MAX_CONCURRENT_STREAMS),
    example: String(API_KEY_DEFAULT_MAX_CONCURRENT_STREAMS),
    commented: true,
    comment:
      "Maximum simultaneous in-flight streaming requests per API key (abuse guard).",
  },
  API_UNLOCK_CARD_WAIT_DAYS: {
    schema: z.coerce
      .number()
      .int()
      .min(0)
      .default(API_UNLOCK_DEFAULT_CARD_WAIT_DAYS),
    example: String(API_UNLOCK_DEFAULT_CARD_WAIT_DAYS),
    commented: true,
    comment:
      "Days after the first card purchase (or the first card purchase after a refund or dispute) until card-funded credits unlock the full /v1 API (an approved ID check unlocks it earlier). 0 = no wait.",
  },
  API_UNLOCK_ID_CHECK_ENABLED: {
    schema: z
      .string()
      .optional()
      .transform((value) =>
        value === undefined
          ? API_UNLOCK_DEFAULT_ID_CHECK_ENABLED
          : value === "true",
      ),
    example: String(API_UNLOCK_DEFAULT_ID_CHECK_ENABLED),
    commented: true,
    fieldType: "boolean",
    comment:
      "Let card buyers upload an ID document (ID check, appeal attachment) to unlock the /v1 API early. Keep false until the privacy policy covers ID checks; the waiting period and the daily cap apply either way.",
  },
  API_LOCKED_DAILY_CREDITS: {
    schema: z.coerce
      .number()
      .min(0)
      .default(API_UNLOCK_DEFAULT_LOCKED_DAILY_CREDITS),
    example: String(API_UNLOCK_DEFAULT_LOCKED_DAILY_CREDITS),
    commented: true,
    comment:
      "Credits a not-yet-unlocked card account may spend through /v1 per UTC day. The chat app is never limited by this.",
  },
});
