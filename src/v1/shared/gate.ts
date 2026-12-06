/**
 * Request gate shared by every /v1 endpoint: API-key identity + per-key rate
 * limit. Returns a format-neutral V1Error when the call must stop; the caller
 * renders it in its own wire format (OpenAI or Anthropic).
 */

import "server-only";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { toIntlLocale } from "next-vibe/core/i18n/core/language-utils";
import type {
  JwtPayloadType,
  JwtPrivatePayloadType,
} from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";

import { buildApiUnlockUrl, getApiAccessPrices } from "@/api-keys/access";
import {
  API_KEY_LOOKUP_RETRY_AFTER_SECONDS,
  ApiKeyAuth,
  type ApiKeyResolution,
} from "@/api-keys/auth";
import { API_KEYS_PAGE_PATH } from "@/api-keys/constants";
import type { UserApiKey } from "@/api-keys/db";
import { apiKeysEnv } from "@/api-keys/env";
import {
  acquireStreamSlot,
  consumeRateLimit,
  effectiveBurstLimit,
} from "@/api-keys/keys";
import { isPaidUser } from "@/api-keys/paid";
import { buildPublicOrigin } from "@/api-keys/repository";
import {
  isKeyBudgetExhausted,
  spendDayResetsAt,
  spendPeriodResetsAt,
  spentThisPeriod,
} from "@/api-keys/spend";
import { ApiUnlockHold } from "@/api-keys/unlock/enum";
import type { ApiUnlockDecision } from "@/api-keys/unlock/rules";
import {
  apiUnlockConfig,
  apiUnlockForRequest,
  reportLockedCapReached,
} from "@/api-keys/unlock/status";
import { formatCreditAmount } from "@/products/credit-money";

import type { V1T } from "../i18n";
import { type V1Error, v1Error } from "./errors";

export type GateResult =
  | { ok: true; user: JwtPrivatePayloadType; key: UserApiKey }
  | { ok: false; error: V1Error };

export interface GateOptions {
  /**
   * false = authenticate without consuming the per-minute budget (free,
   * local-only calls such as token counting that clients fire constantly).
   */
  consumeRateLimit?: boolean;
  /**
   * false = the call never bills (model list), so a key that reached its
   * monthly spend cap may still make it. Default true.
   */
  chargeable?: boolean;
}

export async function gateApiKeyRequest(
  user: JwtPayloadType,
  request: Request | undefined,
  locale: CountryLanguage,
  t: V1T,
  logger: EndpointLogger,
  options: GateOptions = {},
): Promise<GateResult> {
  const resolution: ApiKeyResolution = request
    ? await ApiKeyAuth.keyForRequest(request, logger)
    : { status: "missing" };
  // Lookup failed (DB slow/down): the key may be valid. Retryable 503, never
  // a 401 that tells the client to throw its key away. Logged in ApiKeyAuth.
  if (resolution.status === "unavailable") {
    return {
      ok: false,
      error: v1Error(
        503,
        t("openai.authUnavailable", {
          seconds: API_KEY_LOOKUP_RETRY_AFTER_SECONDS,
        }),
        "server_error",
        "auth_unavailable",
        null,
        { "Retry-After": String(API_KEY_LOOKUP_RETRY_AFTER_SECONDS) },
      ),
    };
  }
  if (user.isPublic || resolution.status !== "ok") {
    const missing = resolution.status === "missing";
    return {
      ok: false,
      error: v1Error(
        401,
        missing ? t("openai.missingKey") : t("openai.invalidKey"),
        "authentication_error",
        missing ? "missing_api_key" : "invalid_api_key",
      ),
    };
  }
  const { key } = resolution;
  if (key.userId !== user.id) {
    // Defence in depth: the key must belong to the resolved user.
    return {
      ok: false,
      error: v1Error(
        401,
        t("openai.invalidKey"),
        "authentication_error",
        "invalid_api_key",
      ),
    };
  }
  // /v1 is a paid feature. Free accounts may hold keys (made ahead of their
  // first purchase), but every call answers 402 with the exact fix: what to
  // buy, what it costs, and the absolute URL to buy it at.
  if (!(await isPaidUser(user.id))) {
    return {
      ok: false,
      error: v1Error(
        402,
        t("openai.paidRequired", {
          subPrice: getApiAccessPrices(locale).subPrice,
          url: buildApiUnlockUrl(buildPublicOrigin(request), locale),
        }),
        "insufficient_quota",
        "paid_plan_required",
      ),
    };
  }
  if (options.consumeRateLimit === false) {
    return { ok: true, user, key };
  }
  // Card-funded accounts unlock the full API after the waiting period or an
  // approved ID check (src/api-keys/unlock/rules.ts). Until then /v1 bills
  // at most the daily cap; the chat app is not affected.
  if (options.chargeable !== false) {
    const unlock = await apiUnlockForRequest(request, user);
    if (!unlock.unlocked && unlock.remainingToday <= 0) {
      void reportLockedCapReached(user, unlock, logger);
      return {
        ok: false,
        error: apiUnlockRequiredError(unlock, request, locale, t),
      };
    }
  }
  if (options.chargeable !== false && isKeyBudgetExhausted(key)) {
    logger.info("API key monthly spend cap reached", {
      keyId: key.id,
      limit: key.monthlySpendLimit,
      spent: spentThisPeriod(key),
    });
    return {
      ok: false,
      error: keySpendLimitError(key, request, locale, t),
    };
  }
  const burstLimit = effectiveBurstLimit(key.rateLimitPerMinute);
  const limit = consumeRateLimit(key.id, burstLimit);
  if (!limit.allowed) {
    return {
      ok: false,
      error: v1Error(
        429,
        t("openai.rateLimited", {
          seconds: limit.retryAfterSeconds,
        }),
        "rate_limit_error",
        "rate_limit_exceeded",
        null,
        { "Retry-After": String(limit.retryAfterSeconds) },
      ),
    };
  }
  return { ok: true, user, key };
}

/**
 * 402 for a key whose monthly spend cap is used up: what it spent, when it
 * resets (first of next month, UTC) and where to raise the cap.
 */
export function keySpendLimitError(
  key: Pick<UserApiKey, "monthlySpendLimit" | "spendPeriod" | "spendInPeriod">,
  request: Request | undefined,
  locale: CountryLanguage,
  t: V1T,
  now: Date = new Date(),
): V1Error {
  return v1Error(
    402,
    t("openai.keySpendLimitReached", {
      limit: formatCreditAmount(key.monthlySpendLimit ?? 0, locale),
      spent: formatCreditAmount(spentThisPeriod(key, now), locale),
      resetsAt: new Intl.DateTimeFormat(toIntlLocale(locale), {
        dateStyle: "medium",
        timeZone: "UTC",
      }).format(spendPeriodResetsAt(now)),
      url: `${buildPublicOrigin(request)}/${locale}/${API_KEYS_PAGE_PATH}`,
    }),
    "insufficient_quota",
    "key_spend_limit_reached",
  );
}

/**
 * 402 for a card-funded account that is not unlocked yet and used up today's
 * /v1 allowance: why, when it unlocks on its own, and where to verify or
 * appeal.
 */
export function apiUnlockRequiredError(
  unlock: Extract<ApiUnlockDecision, { unlocked: false }>,
  request: Request | undefined,
  locale: CountryLanguage,
  t: V1T,
  now: Date = new Date(),
): V1Error {
  const config = apiUnlockConfig();
  const formatDate = (date: Date): string =>
    new Intl.DateTimeFormat(toIntlLocale(locale), {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "UTC",
    }).format(date);
  const params = {
    cap: formatCreditAmount(config.lockedDailyCredits, locale),
    resetsAt: formatDate(spendDayResetsAt(now)),
    url: `${buildPublicOrigin(request)}/${locale}/${API_KEYS_PAGE_PATH}`,
  };
  const message = unlock.unlocksAt
    ? t(
        config.idCheckEnabled
          ? "openai.apiUnlockRequired"
          : "openai.apiUnlockRequiredNoId",
        {
          ...params,
          days: config.cardWaitDays,
          unlocksAt: formatDate(unlock.unlocksAt),
        },
      )
    : unlock.hold === ApiUnlockHold.REJECTED_CHECK
      ? t("openai.apiUnlockRejected", params)
      : t("openai.apiUnlockAfterRefund", {
          ...params,
          days: config.cardWaitDays,
        });
  return v1Error(402, message, "insufficient_quota", "api_unlock_required");
}

export type StreamSlotGateResult =
  | { ok: true; release: () => void }
  | { ok: false; error: V1Error };

/**
 * Reserves one concurrent stream slot for a key before opening an SSE stream.
 * Returns a 429 V1Error with Retry-After when the per-key abuse cap is reached.
 */
export function acquireV1StreamSlot(
  keyId: string,
  t: V1T,
  maxConcurrent: number = apiKeysEnv.API_KEY_MAX_CONCURRENT_STREAMS,
): StreamSlotGateResult {
  const slot = acquireStreamSlot(keyId, maxConcurrent);
  if (!slot.allowed) {
    return {
      ok: false,
      error: v1Error(
        429,
        t("openai.tooManyStreams", {
          limit: maxConcurrent,
          seconds: slot.retryAfterSeconds,
        }),
        "rate_limit_error",
        "rate_limit_exceeded",
        null,
        { "Retry-After": String(slot.retryAfterSeconds) },
      ),
    };
  }
  return { ok: true, release: slot.release };
}
