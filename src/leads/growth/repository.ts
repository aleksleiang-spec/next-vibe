/**
 * Growth Journey Repository
 *
 * Writes attribution touches and funnel steps onto the per-lead journey row.
 * Every method is best-effort: tracking must never break the request that
 * triggered it, so failures are logged and swallowed.
 */

import "server-only";

import { and, eq, isNull, or, sql } from "drizzle-orm";
import type { PgUpdateSetSource } from "drizzle-orm/pg-core";
import { coreEnv } from "next-vibe/core/env";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import { leads } from "next-vibe/identity/lead/db";
import type { DeviceType } from "next-vibe/identity/lead/enum";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { NextRequest } from "next-vibe/ui/lib/request";

import {
  deriveChannel,
  hasCampaignSignal,
  internalPagePath,
  isWebmailHost,
  localeFromPath,
  resolveSignupPath,
  type Touch,
} from "./attribution";
import { growthCampaignLinks, growthJourneys, growthVisits } from "./db";
import type { FunnelStepValue, PaidKindValue } from "./enum";
import { ChannelType, FunnelStep } from "./enum";

/** Coarse client family of a touch (parsed from the user agent upstream). */
export interface TouchClient {
  deviceType: (typeof DeviceType)[keyof typeof DeviceType] | null;
  browser: string | null;
  /** Primary Accept-Language subtag ("hi"), web document requests only. */
  acceptLanguage?: string | null;
  /** Normalized q-ordered top 3 Accept-Language tags ("hi-IN,hi,en-US"), web only. */
  acceptLanguages?: string | null;
}

/** First/last touch and signup page of a journey, for a sibling account on the same browser. */
function inheritedAttribution(
  source: typeof growthJourneys.$inferSelect,
): Partial<typeof growthJourneys.$inferInsert> {
  return {
    firstChannel: source.firstChannel,
    firstChannelType: source.firstChannelType,
    firstSource: source.firstSource,
    firstMedium: source.firstMedium,
    firstCampaign: source.firstCampaign,
    firstContent: source.firstContent,
    firstTerm: source.firstTerm,
    firstReferrerHost: source.firstReferrerHost,
    firstReferrerUrl: source.firstReferrerUrl,
    firstLandingPath: source.firstLandingPath,
    firstRefCode: source.firstRefCode,
    firstLinkId: source.firstLinkId,
    firstTouchAt: source.firstTouchAt,
    firstLocale: source.firstLocale,
    firstGeoCountry: source.firstGeoCountry,
    firstDeviceType: source.firstDeviceType,
    firstBrowser: source.firstBrowser,
    lastChannel: source.lastChannel,
    lastChannelType: source.lastChannelType,
    lastSource: source.lastSource,
    lastMedium: source.lastMedium,
    lastCampaign: source.lastCampaign,
    lastContent: source.lastContent,
    lastTerm: source.lastTerm,
    lastReferrerHost: source.lastReferrerHost,
    lastReferrerUrl: source.lastReferrerUrl,
    lastLandingPath: source.lastLandingPath,
    lastRefCode: source.lastRefCode,
    lastLinkId: source.lastLinkId,
    lastTouchAt: source.lastTouchAt,
    signupPath: source.signupPath,
    signupFlow: source.signupFlow,
  };
}

export class GrowthJourneyRepository {
  private static readonly visitOptOutKey = "visitMeasurementOptOut";

  static async isVisitMeasurementOff(leadId: string): Promise<boolean> {
    const [lead] = await db
      .select({ metadata: leads.metadata })
      .from(leads)
      .where(eq(leads.id, leadId));
    return lead?.metadata[GrowthJourneyRepository.visitOptOutKey] === true;
  }

  static async stopVisitMeasurement(leadId: string): Promise<boolean> {
    const [updated] = await db
      .update(leads)
      .set({
        metadata: sql`${leads.metadata} || jsonb_build_object(${GrowthJourneyRepository.visitOptOutKey}::text, true)`,
      })
      .where(eq(leads.id, leadId))
      .returning({ id: leads.id });
    return updated !== undefined;
  }

  /**
   * Same-site page an API call was made from (its Referer), sanitized, no
   * query string. Null for server-side calls, CLI, MCP or foreign origins.
   */
  static pageOfRequest(request: NextRequest | undefined): string | null {
    if (!request) {
      return null;
    }
    try {
      return internalPagePath(
        request.headers.get("referer"),
        new URL(request.url),
        [
          new URL(coreEnv.NEXT_PUBLIC_APP_URL).hostname,
          request.headers.get("x-forwarded-host")?.split(":")[0] ?? "",
        ].filter((host) => host.length > 0),
      );
    } catch {
      return null;
    }
  }

  /**
   * Record a touch for a lead.
   * New journey → first = last = touch. Existing journey → first stays
   * (unless it is direct or has no page and the visitor has not signed up:
   * then the first sourced arrival takes its place), last moves only when
   * the touch carries UTM / ref / link id.
   */
  static async recordTouch(
    leadId: string,
    touch: Touch,
    logger: EndpointLogger,
    geoCountry: string | null = null,
    client: TouchClient | null = null,
  ): Promise<void> {
    try {
      const linkId = await GrowthJourneyRepository.resolveLinkId(touch.linkId);
      const t = deriveChannel({ ...touch, linkId });
      const now = new Date();
      const last = {
        lastChannel: t.channel,
        lastChannelType: t.channelType,
        lastSource: t.source,
        lastMedium: t.medium,
        lastCampaign: t.campaign,
        lastContent: t.content,
        lastTerm: t.term,
        lastReferrerHost: t.referrerHost,
        lastReferrerUrl: t.referrerUrl,
        lastLandingPath: t.landingPath,
        lastRefCode: t.refCode,
        lastLinkId: linkId,
        lastTouchAt: now,
      };
      await db.transaction(async (tx) => {
        // Serialize visit writes with an objection on the same visitor record.
        const [lead] = await tx
          .select({ metadata: leads.metadata, isBot: leads.isBot })
          .from(leads)
          .where(eq(leads.id, leadId))
          .for("no key update");
        if (
          !lead ||
          lead.isBot ||
          lead.metadata[GrowthJourneyRepository.visitOptOutKey] === true
        ) {
          return;
        }
        await tx.insert(growthVisits).values({
          leadId,
          visitedAt: now,
          source: t.source,
          medium: t.medium,
          campaign: t.campaign,
          content: t.content,
          referrerHost: t.referrerHost,
          refCode: t.refCode,
          landingPath: t.landingPath,
          geoCountry,
        });
        const acceptLanguage = client?.acceptLanguage ?? null;
        const acceptLanguages = client?.acceptLanguages ?? null;
        if (geoCountry || acceptLanguage || acceptLanguages) {
          // Fill supplied profile fields in one update. An absent input has no
          // reason to take the row lock just because its stored field is null.
          await tx
            .update(leads)
            .set({
              ...(geoCountry
                ? {
                    geoCountry: sql`COALESCE(${leads.geoCountry}, ${geoCountry})`,
                  }
                : {}),
              ...(acceptLanguage
                ? {
                    acceptLanguage: sql`COALESCE(${leads.acceptLanguage}, ${acceptLanguage})`,
                  }
                : {}),
              ...(acceptLanguages
                ? {
                    acceptLanguages: sql`COALESCE(${leads.acceptLanguages}, ${acceptLanguages})`,
                  }
                : {}),
            })
            .where(
              and(
                eq(leads.id, leadId),
                or(
                  geoCountry ? isNull(leads.geoCountry) : undefined,
                  acceptLanguage ? isNull(leads.acceptLanguage) : undefined,
                  acceptLanguages ? isNull(leads.acceptLanguages) : undefined,
                ),
              ),
            );
        }
        const insert = tx.insert(growthJourneys).values({
          leadId,
          firstChannel: t.channel,
          firstChannelType: t.channelType,
          firstSource: t.source,
          firstMedium: t.medium,
          firstCampaign: t.campaign,
          firstContent: t.content,
          firstTerm: t.term,
          firstReferrerHost: t.referrerHost,
          firstReferrerUrl: t.referrerUrl,
          firstLandingPath: t.landingPath,
          firstRefCode: t.refCode,
          firstLinkId: linkId,
          firstTouchAt: now,
          firstLocale: localeFromPath(t.landingPath),
          firstGeoCountry: geoCountry,
          firstDeviceType: client?.deviceType ?? null,
          firstBrowser: client?.browser ?? null,
          ...last,
        });

        await (hasCampaignSignal(t)
          ? insert.onConflictDoUpdate({
              target: growthJourneys.leadId,
              set: { ...last, updatedAt: now },
            })
          : insert.onConflictDoNothing({ target: growthJourneys.leadId }));

        // A journey started by a signup attempt (no visit recorded yet) has
        // no first page: the first real arrival before the signup completes
        // becomes its first touch. A direct first touch carries no source,
        // so the first sourced arrival before signup replaces it (direct
        // stays the residual: typed URL, app link, stripped referrer). An
        // untagged click from a webmail page is one of our own mails.
        if (t.landingPath) {
          await tx
            .update(growthJourneys)
            .set({
              firstChannel: t.channel,
              firstChannelType: t.channelType,
              firstSource: t.source,
              firstMedium: t.medium,
              firstCampaign: t.campaign,
              firstContent: t.content,
              firstTerm: t.term,
              firstReferrerHost: t.referrerHost,
              firstReferrerUrl: t.referrerUrl,
              firstLandingPath: t.landingPath,
              firstRefCode: t.refCode,
              firstLinkId: linkId,
              firstTouchAt: now,
              firstLocale: localeFromPath(t.landingPath),
              ...(geoCountry ? { firstGeoCountry: geoCountry } : {}),
              ...(client?.deviceType
                ? { firstDeviceType: client.deviceType }
                : {}),
              ...(client?.browser ? { firstBrowser: client.browser } : {}),
              ...last,
              updatedAt: now,
            })
            .where(
              and(
                eq(growthJourneys.leadId, leadId),
                isNull(growthJourneys.signedUpAt),
                t.channelType === ChannelType.DIRECT ||
                  (!hasCampaignSignal(t) && isWebmailHost(t.referrerHost))
                  ? isNull(growthJourneys.firstLandingPath)
                  : or(
                      isNull(growthJourneys.firstLandingPath),
                      eq(growthJourneys.firstChannelType, ChannelType.DIRECT),
                    ),
              ),
            );
        }

        if (linkId) {
          await tx
            .update(growthCampaignLinks)
            .set({ visits: sql`${growthCampaignLinks.visits} + 1` })
            .where(eq(growthCampaignLinks.id, linkId));
        }
      });
    } catch (error) {
      logger.error("Failed to record growth touch", parseError(error), {
        leadId,
      });
    }
  }

  /**
   * An internal document load (no campaign markers) is not an acquisition,
   * but a lead with no first page yet (no journey, or only the placeholder a
   * signup attempt started) has nothing recorded: its first page becomes a
   * direct first touch, so a later signup is not an unexplained
   * "direct -> unknown" (opened in a new tab, API-created lead, blocked
   * referrer). Never overwrites a recorded first page, never after signup.
   */
  static async recordFirstTouchIfMissing(
    leadId: string,
    touch: Touch,
    logger: EndpointLogger,
    resolveGeo: () => Promise<string | null>,
    client: TouchClient | null = null,
  ): Promise<void> {
    try {
      const [existing] = await db
        .select({
          firstLandingPath: growthJourneys.firstLandingPath,
          signedUpAt: growthJourneys.signedUpAt,
        })
        .from(growthJourneys)
        .where(eq(growthJourneys.leadId, leadId))
        .limit(1);
      if (
        !touch.landingPath ||
        (existing &&
          (existing.firstLandingPath !== null || existing.signedUpAt !== null))
      ) {
        return;
      }
      await GrowthJourneyRepository.recordTouch(
        leadId,
        touch,
        logger,
        await resolveGeo(),
        client,
      );
    } catch (error) {
      logger.error("Failed to record first page", parseError(error), {
        leadId,
      });
    }
  }

  /**
   * Signup: the user inherits the lead's journey (and its attribution).
   * A user keeps the first journey it was attached to.
   *
   * `inheritFromLeadId`: the browser's lead when the account got a separate
   * lead (the visitor lead already belonged to another account). The new
   * journey copies that lead's first/last touch instead of starting as an
   * unexplained direct visit. `geoCountry` (resolved from the signup IP) fills
   * the country when the visit never recorded one.
   */
  static async attachUser(
    leadId: string,
    userId: string,
    logger: EndpointLogger,
    options: {
      inheritFromLeadId?: string | null;
      geoCountry?: string | null;
    } = {},
  ): Promise<void> {
    try {
      const now = new Date();
      const [source] =
        options.inheritFromLeadId && options.inheritFromLeadId !== leadId
          ? await db
              .select()
              .from(growthJourneys)
              .where(eq(growthJourneys.leadId, options.inheritFromLeadId))
              .limit(1)
          : [];
      const attribution = source ? inheritedAttribution(source) : null;
      // Visit never recorded (bot filter, API-first client) → direct journey
      await db
        .insert(growthJourneys)
        .values({
          leadId,
          firstChannel: "direct",
          firstChannelType: ChannelType.DIRECT,
          lastChannel: "direct",
          lastChannelType: ChannelType.DIRECT,
          firstTouchAt: now,
          lastTouchAt: now,
          ...attribution,
          firstGeoCountry:
            attribution?.firstGeoCountry ?? options.geoCountry ?? null,
        })
        .onConflictDoNothing({ target: growthJourneys.leadId });

      if (options.geoCountry) {
        await db
          .update(leads)
          .set({ geoCountry: options.geoCountry })
          .where(and(eq(leads.id, leadId), isNull(leads.geoCountry)));
        await db
          .update(growthJourneys)
          .set({ firstGeoCountry: options.geoCountry })
          .where(
            and(
              eq(growthJourneys.leadId, leadId),
              isNull(growthJourneys.firstGeoCountry),
              isNull(growthJourneys.userId),
            ),
          );
      }

      const [owned] = await db
        .select({ id: growthJourneys.id })
        .from(growthJourneys)
        .where(eq(growthJourneys.userId, userId))
        .limit(1);
      if (owned) {
        return;
      }

      await db
        .update(growthJourneys)
        .set({
          userId,
          signedUpAt: sql`coalesce(${growthJourneys.signedUpAt}, now())`,
          updatedAt: now,
        })
        .where(
          and(eq(growthJourneys.leadId, leadId), isNull(growthJourneys.userId)),
        );
    } catch (error) {
      logger.error(
        "Failed to attach user to growth journey",
        parseError(error),
        {
          leadId,
          userId,
        },
      );
    }
  }

  /**
   * The visitor opened the signup page: remember the page that linked to it.
   * Moves with each visit until the signup completes (frozen afterwards).
   */
  static async recordSignupEntry(
    leadId: string,
    entryPath: string,
    logger: EndpointLogger,
  ): Promise<void> {
    try {
      const { path, flow } = resolveSignupPath({
        formPath: null,
        callbackPath: null,
        entryPath,
      });
      if (!path) {
        return;
      }
      await db
        .update(growthJourneys)
        .set({ signupPath: path, signupFlow: flow, updatedAt: new Date() })
        .where(
          and(
            eq(growthJourneys.leadId, leadId),
            isNull(growthJourneys.signedUpAt),
          ),
        );
    } catch (error) {
      logger.error("Failed to record signup entry page", parseError(error), {
        leadId,
      });
    }
  }

  /**
   * A signup form was submitted: store where (the form's page, else the
   * callback it returns to, else the page that led to the signup page).
   * Frozen once the signup completes.
   */
  static async recordSignupAttempt(
    leadId: string,
    pages: { formPath: string | null; callbackPath: string | null },
    logger: EndpointLogger,
  ): Promise<void> {
    try {
      const [journey] = await db
        .select({ signupPath: growthJourneys.signupPath })
        .from(growthJourneys)
        .where(eq(growthJourneys.leadId, leadId))
        .limit(1);
      const { path, flow } = resolveSignupPath({
        ...pages,
        entryPath: journey?.signupPath ?? null,
      });
      const now = new Date();
      // No recorded visit yet (API-first client): the journey starts here.
      await db
        .insert(growthJourneys)
        .values({
          leadId,
          firstChannel: "direct",
          firstChannelType: ChannelType.DIRECT,
          lastChannel: "direct",
          lastChannelType: ChannelType.DIRECT,
          firstTouchAt: now,
          lastTouchAt: now,
          signupPath: path,
          signupFlow: flow,
        })
        .onConflictDoUpdate({
          target: growthJourneys.leadId,
          set: { signupPath: path, signupFlow: flow, updatedAt: now },
          setWhere: isNull(growthJourneys.signedUpAt),
        });
    } catch (error) {
      logger.error("Failed to record signup page", parseError(error), {
        leadId,
      });
    }
  }

  /**
   * A checkout was opened: the page it started from is the last touch
   * before the purchase. Matches the user's journey first, then the lead's.
   */
  static async recordCheckoutPage(
    ids: { userId: string; leadId: string | null },
    path: string | null,
    logger: EndpointLogger,
  ): Promise<void> {
    if (!path) {
      return;
    }
    try {
      const set = {
        lastCheckoutPath: path,
        lastCheckoutAt: new Date(),
        updatedAt: new Date(),
      };
      const updated = await db
        .update(growthJourneys)
        .set(set)
        .where(eq(growthJourneys.userId, ids.userId))
        .returning({ id: growthJourneys.id });
      if (updated.length === 0 && ids.leadId) {
        await db
          .update(growthJourneys)
          .set(set)
          .where(eq(growthJourneys.leadId, ids.leadId));
      }
    } catch (error) {
      logger.error("Failed to record checkout page", parseError(error), {
        userId: ids.userId,
      });
    }
  }

  /**
   * Stamp a funnel step once. Matches the user's journey first, then the
   * lead's. Already-stamped steps are left untouched (no duplicates).
   */
  static async markStep(
    ids: { userId?: string | null; leadId?: string | null },
    step: typeof FunnelStepValue,
    logger: EndpointLogger,
    paidKind?: typeof PaidKindValue,
  ): Promise<void> {
    const set = GrowthJourneyRepository.stepUpdate(step, paidKind);
    if (!set) {
      return;
    }
    await GrowthJourneyRepository.applyStep(ids, set, step, logger);
  }

  /**
   * A person sent their first chat message: stamp the chat step and the model
   * it went to. Both are write-once, so later messages never move them. The
   * model is only taken with the first stamp: a journey that chatted before
   * models were recorded keeps it empty instead of naming a later model.
   */
  static async markFirstChat(
    ids: { userId?: string | null; leadId?: string | null },
    model: string | null,
    logger: EndpointLogger,
  ): Promise<void> {
    await GrowthJourneyRepository.applyStep(
      ids,
      {
        firstChatAt: sql`coalesce(${growthJourneys.firstChatAt}, now())`,
        ...(model
          ? {
              firstModel: sql`CASE WHEN ${growthJourneys.firstChatAt} IS NULL THEN ${model} ELSE ${growthJourneys.firstModel} END`,
            }
          : {}),
        updatedAt: new Date(),
      },
      FunnelStep.CHAT,
      logger,
    );
  }

  /** Apply a step update to the user's journey, else the lead's. */
  private static async applyStep(
    ids: { userId?: string | null; leadId?: string | null },
    set: PgUpdateSetSource<typeof growthJourneys>,
    step: typeof FunnelStepValue,
    logger: EndpointLogger,
  ): Promise<void> {
    try {
      if (ids.userId) {
        const updated = await db
          .update(growthJourneys)
          .set(set)
          .where(eq(growthJourneys.userId, ids.userId))
          .returning({ id: growthJourneys.id });
        if (updated.length > 0) {
          return;
        }
      }
      if (ids.leadId) {
        await db
          .update(growthJourneys)
          .set(set)
          .where(eq(growthJourneys.leadId, ids.leadId));
      }
    } catch (error) {
      logger.error("Failed to mark growth funnel step", parseError(error), {
        step,
        userId: ids.userId ?? null,
        leadId: ids.leadId ?? null,
      });
    }
  }

  private static stepUpdate(
    step: typeof FunnelStepValue,
    paidKind: typeof PaidKindValue | undefined,
  ): PgUpdateSetSource<typeof growthJourneys> | null {
    const now = new Date();
    switch (step) {
      case FunnelStep.CHAT:
        return {
          firstChatAt: sql`coalesce(${growthJourneys.firstChatAt}, now())`,
          updatedAt: now,
        };
      case FunnelStep.NEWSLETTER:
        return {
          newsletterConfirmedAt: sql`coalesce(${growthJourneys.newsletterConfirmedAt}, now())`,
          updatedAt: now,
        };
      case FunnelStep.PAID:
        return {
          firstPaidAt: sql`coalesce(${growthJourneys.firstPaidAt}, now())`,
          firstPaidKind: paidKind
            ? sql`coalesce(${growthJourneys.firstPaidKind}, ${paidKind})`
            : undefined,
          updatedAt: now,
        };
      case FunnelStep.RETAINED:
        return {
          retainedAt: sql`coalesce(${growthJourneys.retainedAt}, now())`,
          updatedAt: now,
        };
      case FunnelStep.VISIT:
      case FunnelStep.SIGNUP:
        // Visit = recordTouch, signup = attachUser
        return null;
    }
  }

  /** utm_id must point at an existing link, otherwise it is ignored. */
  private static async resolveLinkId(
    linkId: string | null,
  ): Promise<string | null> {
    if (!linkId) {
      return null;
    }
    const [link] = await db
      .select({ id: growthCampaignLinks.id })
      .from(growthCampaignLinks)
      .where(eq(growthCampaignLinks.id, linkId))
      .limit(1);
    return link?.id ?? null;
  }
}
