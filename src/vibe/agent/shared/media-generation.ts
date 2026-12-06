/**
 * Shared helpers for media generation endpoints (image, music, video).
 * Centralises the credit check + deduct pattern used by all generation repos.
 */

import "server-only";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import {
  httpCallerForLogger,
  markHttpRefusalReported,
  withHttpFailureSource,
} from "next-vibe/logger/security-event";
import type { EndpointLogger } from "next-vibe/logger/types";
import { Platform } from "next-vibe/platforms/platforms";

import { creditPolicyReason } from "@/credits/anti-farming/reason";
import { protectedBalance } from "@/credits/anti-farming/spending";
import type { UsageAttribution, UsageUpstreamCost } from "@/credits/db";
import type { CreditsT } from "@/credits/i18n";
import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";
import {
  CREDIT_HOLD_KEEPALIVE_MS,
  CreditRepository,
} from "@/credits/repository";
import {
  CREDIT_VALUE_USD,
  STANDARD_MARKUP_PERCENTAGE,
} from "@/products/constants";

import { parseStorageFileRef } from "../chat/storage/storage-url";
import { mimeFromUrl } from "../chat/storage/url-utils";
import { ChatFileRepository } from "../chat/threads/files/[threadId]/[filename]/repository";
import { scopedTranslation as agentScopedTranslation } from "../i18n";
import {
  ApiProvider,
  getProviderFundingFactor,
  resolveMediaCharge,
} from "../models/models";

/** `data:<type>/<subtype>[;params];base64,<payload>` */
const BASE64_DATA_URI =
  /^data:[a-z0-9.+-]+\/[a-z0-9.+-]+(?:;[^;,]+)*;base64,./i;

/**
 * Turn a reference media URL from a generation request (inputMediaUrl, video
 * frame references) into something a THIRD-PARTY provider can consume.
 *
 * Our own storage files sit behind the auth-gated thread-files route: a
 * provider (or our own server-side fetch) requesting that URL has no session,
 * so private-thread files 404 ("User does not have permission to access file").
 * So own files are read server-side with the REQUESTING user's permissions
 * (the same check the files route runs) and handed over as a base64 data URI.
 *
 * - `data:` URI (browser upload): returned unchanged when it is base64.
 * - Own storage file (any host / legacy route): data URI, or null when it is
 *   missing or the user may not view it.
 * - Public http(s) URL: returned unchanged (the provider fetches it).
 * - Anything else: null.
 *
 * The data URI is for the provider request only. Never put it into a tool
 * result, prompt text or persisted message.
 */
export async function resolveMediaReference(
  url: string,
  user: JwtPayloadType,
  logger: EndpointLogger,
  locale: CountryLanguage,
  onFailure?: (reason: string) => void,
): Promise<string | null> {
  if (url.startsWith("data:")) {
    if (BASE64_DATA_URI.test(url)) {
      return url;
    }
    onFailure?.("invalid-data-uri");
    return null;
  }
  // A Cortex upload path ("/uploads/images/<thread>/<file>.md", sometimes
  // prefixed with our origin by the model) names a stored attachment, not a
  // fetchable URL: swap in the attachment's real file URL. Only the caller's
  // own uploads resolve; anything else falls through unchanged.
  const uploadPath = cortexUploadPath(url);
  if (uploadPath && !user.isPublic) {
    const { resolveUploadAttachmentUrl } =
      await import("../cortex/mounts/uploads");
    const attachmentUrl = await resolveUploadAttachmentUrl(user.id, uploadPath);
    if (attachmentUrl && attachmentUrl !== url) {
      logger.info("[Media] Resolved Cortex upload path to its stored file", {
        uploadPath,
      });
      return resolveMediaReference(
        attachmentUrl,
        user,
        logger,
        locale,
        onFailure,
      );
    }
  }
  const ref = parseStorageFileRef(url);
  if (ref) {
    const file = await ChatFileRepository.getFile(ref, user, logger, locale);
    if (file.buffer.length === 0) {
      onFailure?.(file.failure ?? "attachment-content-empty");
      return null;
    }
    const mimeType =
      file.contentType === "application/octet-stream" ||
      file.contentType === "text/plain"
        ? mimeFromUrl(ref.filename)
        : file.contentType;
    return `data:${mimeType};base64,${file.buffer.toString("base64")}`;
  }
  if (url.startsWith("https://") || url.startsWith("http://")) {
    return url;
  }
  onFailure?.(
    uploadPath ? "unresolved-cortex-upload" : "unsupported-reference",
  );
  return null;
}

/** "/uploads/..." path of a Cortex upload reference (bare or with an origin). */
function cortexUploadPath(url: string): string | null {
  if (url.startsWith("/uploads/")) {
    return url;
  }
  if (!/^https?:\/\//.test(url)) {
    return null;
  }
  try {
    const { pathname } = new URL(url);
    return pathname.startsWith("/uploads/")
      ? decodeURIComponent(pathname)
      : null;
  } catch {
    return null;
  }
}

/** Split a base64 data URI into mime type + payload (null for anything else). */
export function parseBase64DataUri(
  uri: string,
): { mimeType: string; base64: string } | null {
  if (!BASE64_DATA_URI.test(uri)) {
    return null;
  }
  const comma = uri.indexOf(",");
  const mimeType = uri.slice(5, comma).split(";")[0] ?? "";
  return { mimeType, base64: uri.slice(comma + 1) };
}

export function rejectPdfInImageTool(
  tool: "view-image" | "describe-image",
  locale: CountryLanguage,
  logger: EndpointLogger,
): ResponseType<never> {
  logger.info(OperationalOutcome.PDF_IMAGE_TOOL_REJECTED, { tool });
  const { t } = agentScopedTranslation.scopedT(locale);
  return fail({
    message: t("media.pdfInImageTool"),
    errorType: ErrorResponseTypes.INVALID_FORMAT_ERROR,
    expected: true,
  });
}

export function rejectMissingRemoteImage(
  tool: "describe-image" | "venice-edit",
  locale: CountryLanguage,
  logger: EndpointLogger,
  redirectedAppPage = false,
): ResponseType<never> {
  const { t } = agentScopedTranslation.scopedT(locale);
  logger.info(
    redirectedAppPage
      ? OperationalOutcome.REDIRECTED_IMAGE_MISSING
      : OperationalOutcome.REMOTE_IMAGE_MISSING,
    { tool, status: 404 },
  );
  return fail({
    message: t("media.remoteImageMissing"),
    errorType: ErrorResponseTypes.NOT_FOUND,
    expected: true,
  });
}

/**
 * Node/Bun timers are objects with unref(). Taken as a parameter so the union
 * survives regardless of which setInterval overload the active lib picked.
 */
function unrefTimer(handle: number | { unref?: () => void }): void {
  if (typeof handle === "object") {
    handle.unref?.();
  }
}

export interface MediaBalanceCheckResult {
  tCredits: CreditsT;
  holdId?: string;
  releaseHold?: (settled?: boolean) => Promise<void>;
}

/**
 * Check that the user has sufficient credits for a generation request.
 * Uses the credits scoped translation internally.
 * Returns a fail() if balance check fails or balance is insufficient.
 * When `options.reserve` is true, acquires a pool credit hold with keepalive so
 * concurrent activity cannot deplete the wallet before post-generation billing.
 */
export async function checkMediaBalance(
  user: JwtPayloadType,
  creditCost: number,
  locale: CountryLanguage,
  logger: EndpointLogger,
  model?: UsageAttribution["modelId"],
  options?: { reserve?: boolean },
): Promise<ResponseType<MediaBalanceCheckResult>> {
  const { t: tCredits } = creditsScopedTranslation.scopedT(locale);

  const balanceResult = await CreditRepository.getBalance(
    user,
    logger,
    tCredits,
    locale,
  );

  if (!balanceResult.success) {
    return fail({
      message: tCredits("errors.getBalanceFailed"),
      errorType: ErrorResponseTypes.INTERNAL_ERROR,
    });
  }

  const eligible = await protectedBalance(
    user.id,
    user.leadId,
    model,
    balanceResult.data.total,
    creditCost,
    tCredits,
    locale,
  );
  if (!eligible.success) {
    return eligible;
  }
  if (balanceResult.data.total < creditCost) {
    logger.info(OperationalOutcome.MEDIA_WALLET_BELOW_ESTIMATE, {
      refusalDetail: {
        model: model ?? null,
        publicCaller: user.isPublic,
        balanceCredits: balanceResult.data.total,
        eligibleCredits: eligible.data,
        freeCredits: balanceResult.data.free,
        permanentCredits: balanceResult.data.permanent,
        expiringCredits: balanceResult.data.expiring,
        earnedCredits: balanceResult.data.earned,
        requiredCredits: creditCost,
        stage: "before-provider-request",
      },
    });
    const refusal = withHttpFailureSource(
      logger,
      fail({
        message: tCredits("errors.insufficientCredits", { cost: creditCost }),
        errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
      }),
      "handler-result",
      "media-wallet-below-estimate",
      {
        model: model ?? null,
        balanceCredits: balanceResult.data.total,
        eligibleCredits: eligible.data,
        requiredCredits: creditCost,
      },
    );
    if (
      httpCallerForLogger(logger)?.requestContext?.fetchSite === "same-origin"
    ) {
      markHttpRefusalReported(refusal);
    }
    return refusal;
  }

  if (balanceResult.data.total === balanceResult.data.free) {
    // Media settles against the final provider price. The debit checks the
    // cap again, but an already exhausted allowance must stop dispatch.
    const cap = await CreditRepository.checkFeatureFreeTierCap(
      user,
      creditCost,
      model ?? "media-generation",
      logger,
      tCredits,
      locale,
    );
    if (!cap.success) {
      return withHttpFailureSource(
        logger,
        cap,
        "handler-result",
        "media-daily-allowance",
        { model: model ?? null, requiredCredits: creditCost },
      );
    }
  }

  if (options?.reserve && model !== undefined) {
    const reservation = await CreditRepository.reserveModelRequest(
      {
        user,
        model,
        desired: creditCost,
        minimum: creditCost,
      },
      logger,
      tCredits,
      locale,
    );
    if (!reservation.success) {
      return reservation;
    }
    if (!reservation.data.holdId) {
      logger.info("[MediaGen] Pool credits held by another in-flight request", {
        refusalDetail: {
          model,
          publicCaller: user.isPublic,
          requiredCredits: creditCost,
          spendableCredits: reservation.data.spendable,
          reservedCredits: reservation.data.reserved,
          availableCredits: reservation.data.available,
          activeHolderCount: reservation.data.activeHolderCount ?? 0,
          stage: "before-provider-request",
        },
      });
      return withHttpFailureSource(
        logger,
        fail({
          message: tCredits("errors.insufficientCredits", { cost: creditCost }),
          errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
        }),
        "handler-result",
        "media-credit-hold-contention",
        {
          model,
          requiredCredits: creditCost,
          availableCredits: reservation.data.available,
          reservedCredits: reservation.data.reserved,
        },
      );
    }
    const holdId = reservation.data.holdId;
    const keepAliveTimer = setInterval(() => {
      void CreditRepository.extendCreditHolds([holdId], logger);
    }, CREDIT_HOLD_KEEPALIVE_MS);
    unrefTimer(keepAliveTimer);
    let released = false;
    const releaseHold = async (settled = false): Promise<void> => {
      if (released) {
        return;
      }
      released = true;
      clearInterval(keepAliveTimer);
      if (!settled) {
        await CreditRepository.releaseCreditHolds([holdId], logger);
      }
    };
    return success({ tCredits, holdId, releaseHold });
  }

  return success({ tCredits });
}

/**
 * Credits a finished media generation is billed: the provider's real
 * reported cost x markup, else the listed price. A provider that reports its
 * cost on every call (`reportsUpstreamCost`) but did not this time is logged,
 * so a missing cost is visible instead of silently billing the list price.
 */
export function chargeMediaGeneration(params: {
  apiProvider: ApiProvider;
  upstreamCostUsd: number | undefined;
  listedCredits: number;
  reportsUpstreamCost: boolean;
  model: string;
  logTag: string;
  logger: EndpointLogger;
}): number {
  const charge = resolveMediaCharge(
    params.upstreamCostUsd,
    params.listedCredits,
    params.apiProvider,
  );
  if (!charge.fromUpstreamCost && params.reportsUpstreamCost) {
    params.logger.warn(
      `[${params.logTag}] Upstream cost missing - billing listed price`,
      {
        model: params.model,
        reportedCostUsd: params.upstreamCostUsd ?? null,
        listedCredits: params.listedCredits,
      },
    );
  }
  return charge.credits;
}

/** Provider cost metadata for one media charge: invoice when reported, else listed price estimate. */
export function resolveMediaUpstreamCost(
  creditCost: number,
  apiProvider: UsageAttribution["apiProvider"],
  upstreamCostUsd: number | undefined,
): UsageUpstreamCost | undefined {
  if (
    upstreamCostUsd !== undefined &&
    Number.isFinite(upstreamCostUsd) &&
    upstreamCostUsd >= 0
  ) {
    return {
      upstreamCostUsd,
      fallbackCostUsd: 0,
      upstreamProvider: null,
      billingBasis: "upstream_cost",
    };
  }
  if (apiProvider === ApiProvider.UNBOTTLED || !(creditCost > 0)) {
    return undefined;
  }
  return {
    upstreamCostUsd: 0,
    fallbackCostUsd:
      (creditCost /
        ((1 + STANDARD_MARKUP_PERCENTAGE) *
          getProviderFundingFactor(apiProvider))) *
      CREDIT_VALUE_USD,
    upstreamProvider: null,
    billingBasis: "token_price",
  };
}

/**
 * Deduct credits for a generation feature after successful generation.
 * Uses the credits scoped translation internally.
 * Returns a fail() if deduction fails.
 */
export async function deductMediaCredits(
  user: JwtPayloadType,
  creditCost: number,
  feature: string,
  locale: CountryLanguage,
  logger: EndpointLogger,
  tCredits: CreditsT,
  attribution: UsageAttribution,
  upstreamCostUsd?: number,
  holdIds?: readonly string[],
): Promise<ResponseType<void>> {
  // Listed-price media (Venice images, ModelsLab) report no cost: record the
  // listed estimate as fallbackCostUsd so the ledger keeps a provider cost
  // (prod 2026-12-05 21:33 .. 12-06: 198 Venice image rows had none).
  const upstreamCost = resolveMediaUpstreamCost(
    creditCost,
    attribution.apiProvider,
    upstreamCostUsd,
  );
  const deductResult = await CreditRepository.deductCreditsForFeature(
    user,
    creditCost,
    feature,
    logger,
    tCredits,
    locale,
    attribution,
    upstreamCost,
    holdIds,
  );

  if (!deductResult.success) {
    logger.error("[MediaGen] Failed to deduct credits", {
      creditCost,
      feature,
      errorKey: deductResult.errorType.errorKey,
      refusalDetail: {
        model: attribution.modelId,
        apiProvider: attribution.apiProvider,
        providerJobId: attribution.providerJobId ?? null,
        priceSource:
          upstreamCost?.billingBasis === "upstream_cost"
            ? "provider"
            : "listed",
        stage: "post-generation-settlement",
      },
      causeKey: deductResult.cause?.errorType.errorKey,
    });
    if (creditPolicyReason(deductResult.errorType.errorKey)) {
      return deductResult;
    }
    // An empty wallet stays a 402 so every client shows its top-up path.
    const outOfCredits =
      deductResult.errorType.errorCode ===
      ErrorResponseTypes.PAYMENT_REQUIRED.errorCode;
    return fail({
      message: outOfCredits
        ? tCredits("errors.insufficientCredits", { cost: creditCost })
        : tCredits("errors.deductCreditsFailed"),
      errorType: outOfCredits
        ? ErrorResponseTypes.PAYMENT_REQUIRED
        : ErrorResponseTypes.PAYMENT_ERROR,
    });
  }

  return success(undefined);
}

/**
 * True when the caller's own model pick must survive requestDefaults.
 *
 * requestDefaults patches normally win over the request. For a human picking a
 * model in the web/CLI form the pick is always deliberate, so it is kept - else
 * overriding it silently charged them for a different (often far pricier) model.
 *
 * AI/MCP callers are trickier: they sometimes echo the stale example model id
 * baked into the tool schema, in which case defaults should win. But when the
 * AI passes a REAL, known model id it made a deliberate choice and we must
 * honour it - silently swapping it for the favorite/skill model ignored the
 * caller's explicit pick. So for AI/MCP we keep the pick only when it is a
 * known model id for that media type; an undefined, blank, or unknown
 * placeholder falls through to the favorite/skill default.
 *
 * @param isKnownModel - validates that requestedModel is a real model id for
 *   the calling media type (e.g. backed by getImageGenModelById). Only consulted
 *   for AI/MCP callers.
 */
export function keepsExplicitMediaModel(
  platform: Platform,
  requestedModel: string | undefined,
  isKnownModel: (model: string) => boolean,
): boolean {
  if (requestedModel === undefined || requestedModel === "") {
    return false;
  }
  if (platform !== Platform.AI && platform !== Platform.MCP) {
    return true;
  }
  return isKnownModel(requestedModel);
}
