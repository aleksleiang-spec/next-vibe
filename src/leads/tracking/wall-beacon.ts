"use client";

/**
 * Conversion walls, client side: the chat refused a send before it left the
 * browser (credit guard), the 18+ consent dialog opened ("consent-shown") or
 * it was closed without agreeing ("consent"). Reported through the lead
 * tracking endpoint as an engagement.
 * Fire-and-forget: never blocks or changes the UI.
 */

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { parseError } from "next-vibe/core/utils/parse-error";
import { sanitizeTelemetryUrl } from "next-vibe/core/utils/telemetry-url";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { EngagementTypes } from "next-vibe/identity/lead/enum";
import type { EndpointLogger } from "next-vibe/logger/types";
import { getCurrentUrl } from "next-vibe/ui/lib/location";
import { apiClient } from "next-vibe/unified-ui/hooks/store";

import trackingEndpoints from "./definition";

const WALL_ENGAGEMENT = {
  credits: EngagementTypes.CREDIT_WALL,
  consent: EngagementTypes.CONSENT_DECLINED,
  "consent-shown": EngagementTypes.CONSENT_SHOWN,
} as const;

export function sendWallBeacon(params: {
  wall: "credits" | "consent" | "consent-shown";
  model: string;
  user: JwtPayloadType;
  locale: CountryLanguage;
  logger: EndpointLogger;
  /** consent only: why the dialog opened */
  prompt?: "select" | "send";
}): void {
  const { wall, model, user, locale, logger, prompt } = params;
  void (async (): Promise<void> => {
    const result = await apiClient.mutate(
      trackingEndpoints.POST,
      logger,
      user,
      {
        engagementType: WALL_ENGAGEMENT[wall],
        metadata: {
          url: sanitizeTelemetryUrl(getCurrentUrl()) ?? undefined,
          customData: {
            model,
            who: user.isPublic ? "guest" : "account",
            via: "client",
            ...(prompt ? { prompt } : {}),
          },
        },
      },
      undefined,
      locale,
    );
    if (!result.success) {
      logger.debug("Wall beacon not recorded", {
        wall,
        error: parseError(result).message,
      });
    }
  })();
}
