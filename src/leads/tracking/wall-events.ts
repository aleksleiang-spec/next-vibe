/**
 * Conversion walls, server side: a person's chat send was refused for
 * missing credits (402) after the client's own guard let it through (stale
 * balance). Stored as a lead engagement next to the client-reported walls
 * (wall-beacon.ts), so the admin funnel counts every wall in one place.
 * Never fails the caller.
 */

import "server-only";

import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import { leadEngagements } from "next-vibe/identity/lead/db";
import { EngagementTypes } from "next-vibe/identity/lead/enum";
import type { EndpointLogger } from "next-vibe/logger/types";

import { WALL_META } from "./wall-meta";

export async function recordServerCreditWall(
  event: {
    leadId: string;
    isPublic: boolean;
    model: string;
  },
  logger: EndpointLogger,
): Promise<void> {
  try {
    await db.insert(leadEngagements).values({
      leadId: event.leadId,
      engagementType: EngagementTypes.CREDIT_WALL,
      metadata: {
        [WALL_META.model]: event.model,
        [WALL_META.who]: event.isPublic ? "guest" : "account",
        [WALL_META.via]: "server",
      },
    });
  } catch (error) {
    logger.error("Failed to record credit wall", parseError(error), {
      leadId: event.leadId,
    });
  }
}

const CONSENT_EVENT_TYPE = {
  accepted: EngagementTypes.CONSENT_ACCEPTED,
  underage: EngagementTypes.CONSENT_DECLINED,
  blocked: EngagementTypes.CONSENT_SEND_BLOCKED,
} as const;

/**
 * 18+ consent steps the server sees itself: the consent was saved
 * ("accepted"), declared under 18 ("underage", stored as CONSENT_DECLINED so
 * every "no" counts in one place), or a run of an uncensored model was refused
 * for missing consent ("blocked"). The dialog's own steps (shown, dismissed)
 * come from the browser (wall-beacon.ts). Never fails the caller.
 */
export async function recordServerConsentEvent(
  event: {
    kind: "accepted" | "underage" | "blocked";
    leadId: string;
    isPublic: boolean;
    model: string | null;
  },
  logger: EndpointLogger,
): Promise<void> {
  try {
    await db.insert(leadEngagements).values({
      leadId: event.leadId,
      engagementType: CONSENT_EVENT_TYPE[event.kind],
      metadata: {
        ...(event.model ? { [WALL_META.model]: event.model } : {}),
        [WALL_META.who]: event.isPublic ? "guest" : "account",
        [WALL_META.via]: "server",
        ...(event.kind === "blocked"
          ? {}
          : {
              [WALL_META.decision]:
                event.kind === "accepted" ? "adult" : "underage",
            }),
      },
    });
  } catch (error) {
    logger.error("Failed to record consent event", parseError(error), {
      leadId: event.leadId,
      kind: event.kind,
    });
  }
}
