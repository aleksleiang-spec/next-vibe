/**
 * Uncensored-model consent: funnel steps on the lead (lead_engagements).
 * - a refused run of an uncensored model records CONSENT_SEND_BLOCKED
 *   (chat surfaces only, never /v1 key callers)
 * - saving the consent records CONSENT_ACCEPTED, later runs record nothing
 * - an under-18 decision is a CONSENT_DECLINED step with decision=underage
 * - the browser's "shown" step is a valid tracking payload
 * Requires the dev DB.
 */

import { and, eq } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { leadEngagements } from "next-vibe/identity/lead/db";
import { EngagementTypes } from "next-vibe/identity/lead/enum";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";
import { sendTestRequest } from "next-vibe/tooling/testing/testing-suite/send-test-request";
import { afterAll, describe, expect, it } from "vitest";

import trackingEndpoints from "@/leads/tracking/definition";
import { recordServerConsentEvent } from "@/leads/tracking/wall-events";
import { WALL_META } from "@/leads/tracking/wall-meta";

import { ChatModelId, getChatModelById } from "../../ai-stream/models";
import {
  createE2EFreeGuest,
  type E2EFundedGuest,
} from "../../ai-stream/testing/e2e-credit-user";
import uncensoredConsentEndpoints from "./definition";
import { UncensoredConsentRepository } from "./repository";

const logger = createEndpointLogger(false, defaultLocale);
const TIMEOUT_MS = 60_000;
const UNCENSORED_MODEL = getChatModelById(ChatModelId.UNCENSORED_LM_V1_2);
const MODEL_NAME = UNCENSORED_MODEL?.name ?? "uncensored";

const cleanups: Array<() => Promise<void>> = [];

afterAll(async () => {
  for (const cleanup of cleanups.toReversed()) {
    await cleanup();
  }
});

function guestUser(leadId: string): JwtPayloadType {
  return { isPublic: true, leadId, roles: [UserPermissionRole.PUBLIC] };
}

async function newGuest(tag: string): Promise<E2EFundedGuest> {
  const guest = await createE2EFreeGuest(`consent-events-${tag}`);
  cleanups.push(guest.remove);
  return guest;
}

function gate(
  user: JwtPayloadType,
  surface?: "chat" | "api",
): ReturnType<typeof UncensoredConsentRepository.gate> {
  return UncensoredConsentRepository.gate({
    content: UNCENSORED_MODEL?.content,
    modelName: MODEL_NAME,
    user,
    locale: defaultLocale,
    logger,
    surface,
  });
}

async function stepsOf(
  leadId: string,
  type: (typeof leadEngagements.$inferSelect)["engagementType"],
): Promise<Array<typeof leadEngagements.$inferSelect>> {
  return await db
    .select()
    .from(leadEngagements)
    .where(
      and(
        eq(leadEngagements.leadId, leadId),
        eq(leadEngagements.engagementType, type),
      ),
    );
}

describe("consent funnel steps", () => {
  it(
    "a refused chat run is recorded as blocked, with model and caller kind",
    async () => {
      const guest = await newGuest("blocked");
      const refused = await gate(guestUser(guest.leadId));
      expect(refused.success).toBe(false);

      const blocked = await stepsOf(
        guest.leadId,
        EngagementTypes.CONSENT_SEND_BLOCKED,
      );
      expect(blocked).toHaveLength(1);
      expect(blocked[0]?.metadata[WALL_META.model]).toBe(MODEL_NAME);
      expect(blocked[0]?.metadata[WALL_META.who]).toBe("guest");
      expect(blocked[0]?.metadata[WALL_META.via]).toBe("server");
    },
    TIMEOUT_MS,
  );

  it(
    "a /v1 key refusal is not a chat funnel step",
    async () => {
      const guest = await newGuest("api");
      expect((await gate(guestUser(guest.leadId), "api")).success).toBe(false);
      expect(
        await stepsOf(guest.leadId, EngagementTypes.CONSENT_SEND_BLOCKED),
      ).toHaveLength(0);
    },
    TIMEOUT_MS,
  );

  it(
    "agreeing records accepted once; later runs record nothing",
    async () => {
      const guest = await newGuest("accepted");
      const user = guestUser(guest.leadId);
      expect((await gate(user)).success).toBe(false);

      const agreed = await sendTestRequest({
        endpoint: uncensoredConsentEndpoints.POST,
        data: { confirm: true },
        user,
        toolExecutionContext: undefined,
      });
      expect(agreed.success, JSON.stringify(agreed)).toBe(true);

      const accepted = await stepsOf(
        guest.leadId,
        EngagementTypes.CONSENT_ACCEPTED,
      );
      expect(accepted).toHaveLength(1);
      expect(accepted[0]?.metadata[WALL_META.decision]).toBe("adult");
      expect(accepted[0]?.metadata[WALL_META.via]).toBe("server");

      expect((await gate(user)).success).toBe(true);
      expect(
        await stepsOf(guest.leadId, EngagementTypes.CONSENT_SEND_BLOCKED),
      ).toHaveLength(1);
    },
    TIMEOUT_MS,
  );

  it(
    "an under-18 decision counts as declined, marked underage",
    async () => {
      const guest = await newGuest("underage");
      await recordServerConsentEvent(
        { kind: "underage", leadId: guest.leadId, isPublic: true, model: null },
        logger,
      );
      const declined = await stepsOf(
        guest.leadId,
        EngagementTypes.CONSENT_DECLINED,
      );
      expect(declined).toHaveLength(1);
      expect(declined[0]?.metadata[WALL_META.decision]).toBe("underage");
      expect(declined[0]?.metadata[WALL_META.model]).toBeUndefined();
    },
    TIMEOUT_MS,
  );

  it("the browser's shown step is accepted by the tracking endpoint", () => {
    const parsed = trackingEndpoints.POST.requestSchema.safeParse({
      engagementType: EngagementTypes.CONSENT_SHOWN,
      metadata: {
        url: "/en-US/threads/private/new",
        customData: {
          model: ChatModelId.UNCENSORED_LM_V1_2,
          who: "guest",
          via: "client",
          prompt: "send",
        },
      },
    });
    expect(parsed.success).toBe(true);
  });
});
