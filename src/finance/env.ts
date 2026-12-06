/**
 * Finance Environment Configuration
 * Optional extras for read-only revenue ingestion. Provider balance keys
 * (OPENROUTER_API_KEY, NANO_GPT_API_KEY, ...) live in the agent env,
 * Stripe / NOWPayments keys in the payment env.
 */

import "server-only";

import { coreEnv } from "next-vibe/core/env";
import { defineEnv } from "next-vibe/env/define-env";
import { Environment } from "next-vibe/env/env-util";
import { z } from "zod";

const recipientEmailSchema = z.email();

export const {
  env: financeEnv,
  schema: financeEnvSchema,
  examples: financeEnvExamples,
} = defineEnv({
  LOW_BALANCE_ALERT_EXTRA_TO: {
    schema: z
      .string()
      .transform((value) =>
        value
          .split(",")
          .map((address) => address.trim())
          .filter(Boolean)
          .join(","),
      )
      .refine(
        (value) =>
          value === "" ||
          value
            .split(",")
            .every(
              (address) => recipientEmailSchema.safeParse(address).success,
            ),
        "Use a comma-separated list of email addresses.",
      )
      .default(""),
    example: "billing@example.com,operations@example.com",
    comment:
      "Optional comma-separated addresses added to the standard recipients for production provider low-balance warnings and critical alerts.",
    commented: true,
    sensitive: true,
  },
  NOWPAYMENTS_EMAIL: {
    schema: z.string().optional(),
    example: "you@example.com",
    comment:
      "NOWPayments dashboard login. Only used to obtain a read-only JWT for the payment list (GET /payment needs a JWT, an API key is not enough). Without it, crypto revenue falls back to the local IPN ledger.",
    commented: true,
    fieldType: "email",
  },
  NOWPAYMENTS_PASSWORD: {
    schema: z.string().optional(),
    example: "your-nowpayments-password",
    comment: "NOWPayments dashboard password (see NOWPAYMENTS_EMAIL).",
    commented: true,
    sensitive: true,
  },
  UNCENSORED_AI_EMAIL: {
    schema: z.string().trim().email().optional(),
    example: "you@example.com",
    comment: "uncensored.ai dashboard email for API credit balance and usage.",
    commented: true,
    fieldType: "email",
    sensitive: true,
  },
  UNCENSORED_AI_PASSWORD: {
    schema: z.string().min(1).optional(),
    example: "your-uncensored-ai-password",
    comment: "uncensored.ai dashboard password (see UNCENSORED_AI_EMAIL).",
    commented: true,
    sensitive: true,
  },
  FREEDOMGPT_EMAIL: {
    schema: z.string().trim().email().optional(),
    example: "you@example.com",
    comment: "FreedomGPT dashboard email for account credit balance and usage.",
    commented: true,
    fieldType: "email",
    sensitive: true,
  },
  FREEDOMGPT_PASSWORD: {
    schema: z.string().min(1).optional(),
    example: "your-freedomgpt-password",
    comment: "FreedomGPT dashboard password (see FREEDOMGPT_EMAIL).",
    commented: true,
    sensitive: true,
  },
  MOJEEK_BALANCE_GBP: {
    schema: z.coerce.number().min(0).optional(),
    example: "20",
    comment:
      "Mojeek has no balance API. Prepaid balance in GBP as of MOJEEK_BALANCE_AS_OF; the monitor subtracts our own ledger spend since then and alerts below the low-balance floor. Update both after every top-up.",
    commented: true,
  },
  MOJEEK_BALANCE_AS_OF: {
    schema: z.string().datetime().optional(),
    example: "2026-11-28T00:00:00Z",
    comment:
      "ISO timestamp the MOJEEK_BALANCE_GBP figure was read from the Mojeek dashboard.",
    commented: true,
  },
  YEP_BALANCE_USD: {
    schema: z.coerce.number().min(0).optional(),
    example: "15",
    comment:
      "Yep has no balance API. Prepaid balance in USD as of YEP_BALANCE_AS_OF; the monitor subtracts our own ledger spend since then and alerts below the low-balance floor. Update both after every top-up.",
    commented: true,
  },
  BRAVE_BALANCE_USD: {
    schema: z.coerce.number().min(0).optional(),
    example: "20",
    comment:
      "Brave Search has no balance API (rate-limit headers carry no credits). Prepaid balance in USD as of BRAVE_BALANCE_AS_OF; the monitor subtracts our own ledger spend since then and alerts below the low-balance floor. Update both after every top-up.",
    commented: true,
  },
  BRAVE_BALANCE_AS_OF: {
    schema: z.string().datetime().optional(),
    example: "2026-11-28T00:00:00Z",
    comment:
      "ISO timestamp the BRAVE_BALANCE_USD figure was read from the Brave API dashboard.",
    commented: true,
  },
  BRAVE_DASHBOARD_EMAIL: {
    schema: z.string().trim().email().optional(),
    example: "you@example.com",
    comment:
      "Brave Search API dashboard login. With the password, the finance monitor signs in hourly (captcha solved in code, the emailed code is read from the Thea mailbox) and reads real month-to-date spend. Brave's code mail must reach THEA_MAIL_ADDRESS.",
    commented: true,
    fieldType: "email",
    sensitive: true,
  },
  BRAVE_DASHBOARD_PASSWORD: {
    schema: z.string().min(1).optional(),
    example: "your-brave-dashboard-password",
    comment: "Brave Search API dashboard password (see BRAVE_DASHBOARD_EMAIL).",
    commented: true,
    sensitive: true,
  },
  OPENUNCENSORED_FUNDING_EVIDENCE: {
    schema: z.string().optional(),
    example:
      '{"from":"2026-12-01T00:00:00Z","to":"2026-12-03T00:00:00Z","adjustments":[{"id":"receipt-123","at":"2026-12-01T08:00:00Z","usd":10}]}',
    comment:
      "Confirmed OpenUncensored wallet adjustments for this account, with a complete UTC time range. Supply wallet amounts and posting times from account evidence, including refunds and credits. Use an empty adjustments array only when the evidence confirms zero movements. The API has no wallet funding history.",
    commented: true,
    sensitive: true,
  },
  YEP_BALANCE_AS_OF: {
    schema: z.string().datetime().optional(),
    example: "2026-11-28T00:00:00Z",
    comment:
      "ISO timestamp the YEP_BALANCE_USD figure was read from the Yep dashboard.",
    commented: true,
  },
});

/**
 * True only on the production instance (Thea): NODE_ENV production without
 * --hermes/--preview. Atlas dev and Hermes run with Stripe test keys and test
 * data, so their finance crons stay off and their alerts never mail the ops
 * inboxes (a test-mode cancellation burst once mailed a false prod alert).
 */
export const isFinanceProductionInstance =
  coreEnv.NODE_ENV === Environment.PRODUCTION && !coreEnv.IS_PREVIEW_MODE;
