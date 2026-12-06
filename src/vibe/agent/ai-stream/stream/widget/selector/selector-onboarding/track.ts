"use client";

import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { parseError } from "next-vibe/core/utils/parse-error";
import { sanitizeTelemetryUrl } from "next-vibe/core/utils/telemetry-url";
import type { JWTPublicPayloadType } from "next-vibe/identity/auth/types";
import { EngagementTypes } from "next-vibe/identity/lead/enum";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import type { EndpointLogger } from "next-vibe/logger/types";
import { withLogContext } from "next-vibe/logger/with-log-context";
import { VERIFIED_CRAWLER_META_NAME } from "next-vibe/platforms/web/middleware/public-document";
import { getVisibilityState, querySelector } from "next-vibe/ui/lib/dom";
import { getCurrentUrl } from "next-vibe/ui/lib/location";
import { isOnline } from "next-vibe/ui/lib/media";
import { executeMutation } from "next-vibe/unified-ui/hooks/mutation-executor";

import trackingEndpoints from "@/leads/tracking/definition";

/** Funnel events of the first-run selector onboarding, one engagement row each. */
export type OnboardingEvent =
  | "shown"
  | "completed"
  | "dismissed"
  | "arrival_added";

/** New visitor (no skill link) or arrival from a skill page (`?skill=`). */
export type OnboardingMode = "full" | "arrival";

// The server resolves the real lead from the cookie; this only types the call.
const TRACKING_USER = {
  isPublic: true,
  leadId: "00000000-0000-0000-0000-000000000000",
  roles: [UserPermissionRole.PUBLIC],
} satisfies JWTPublicPayloadType;

/**
 * Record one onboarding funnel step as a FORM_SUBMIT engagement
 * (formType "onboarding", formId = event), the same pipe lead tracking uses.
 * Fire and forget: a lost event is logged, never shown.
 */
export function trackOnboarding(
  logger: EndpointLogger,
  event: OnboardingEvent,
  data: {
    mode: OnboardingMode;
    companionId?: string;
    specialists?: string;
    arrivalSkillId?: string;
  },
): void {
  // The rendered crawler document has no lead for this engagement write.
  if (
    typeof document !== "undefined" &&
    querySelector(`meta[name="${VERIFIED_CRAWLER_META_NAME}"][content="1"]`)
  ) {
    return;
  }
  const startedAt = Date.now();
  const endpoint = trackingEndpoints.POST.path.join("/");
  let firstRequestId: string | undefined;
  let requestId: string | undefined;
  let reportedTransportRequestId: string | undefined;
  let attempts = 0;
  const customData: Record<string, string> = {
    mode: data.mode,
  };
  if (data.companionId) {
    customData["companionId"] = data.companionId;
  }
  if (data.specialists) {
    customData["specialists"] = data.specialists;
  }
  if (data.arrivalSkillId) {
    customData["arrivalSkillId"] = data.arrivalSkillId;
  }
  void executeMutation({
    endpoint: trackingEndpoints.POST,
    logger: withLogContext(logger, {
      onboardingEvent: event,
      onboardingMode: data.mode,
    }),
    user: TRACKING_USER,
    requestData: {
      engagementType: EngagementTypes.FORM_SUBMIT,
      metadata: {
        formType: "onboarding",
        formId: event,
        source: data.mode,
        url: sanitizeTelemetryUrl(getCurrentUrl()) ?? undefined,
        timestamp: new Date().toISOString(),
        customData,
      },
    },
    pathParams: undefined,
    locale: defaultLocale,
    onRequestId: (id) => {
      firstRequestId ??= id;
      requestId = id;
      attempts++;
    },
    options: {
      onTransportFailureReported: (id) => {
        reportedTransportRequestId = id;
      },
    },
  })
    .then((result) => {
      // The final attempt's transport error already carries this step.
      if (
        !result.success &&
        (requestId === undefined || reportedTransportRequestId !== requestId)
      ) {
        logger.warn("Onboarding tracking write unconfirmed", {
          event,
          mode: data.mode,
          endpoint,
          requestId,
          firstRequestId,
          attempts,
          errorCodeSource: "endpoint-error-envelope",
          errorType: result.errorType.errorKey,
          errorCode: result.errorType.errorCode,
          durationMs: Date.now() - startedAt,
          reason: result.message,
          causeKey: result.cause?.errorType.errorKey,
          hasRequestId: requestId !== undefined,
          retriedWithNewRequestId: firstRequestId !== requestId,
          online: isOnline(),
          visibilityState: getVisibilityState(),
        });
      }
      return undefined;
    })
    .catch((error: Error) => {
      logger.warn("Onboarding tracking event threw", {
        event,
        mode: data.mode,
        endpoint,
        requestId,
        firstRequestId,
        attempts,
        durationMs: Date.now() - startedAt,
        error: parseError(error).message,
      });
    });
}
