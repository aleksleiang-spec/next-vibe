/**
 * Lead Tracking Repository
 * Centralized server-side tracking logic for lead engagement and conversion
 */

import "server-only";

import { and, eq, gt, isNull, or, sql } from "drizzle-orm";
import { coreEnv } from "next-vibe/core/env";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  getCountryFromLocale,
  getLanguageFromLocale,
} from "next-vibe/core/i18n/core/language-utils";
import type { ResponseType } from "next-vibe/core/route/response.schema";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import {
  sanitizeLeadUrlMetadata,
  sanitizeTelemetryUrl,
} from "next-vibe/core/utils/telemetry-url";
import { db } from "next-vibe/database";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { parseAcceptLanguage } from "next-vibe/identity/lead/accept-language";
import { leads } from "next-vibe/identity/lead/db";
import {
  EmailCampaignStage,
  EngagementTypes,
  isStatusTransitionAllowed,
  LeadSource,
  LeadStatus,
} from "next-vibe/identity/lead/enum";
import type { LeadsT } from "next-vibe/identity/lead/i18n";
import { scopedTranslation } from "next-vibe/identity/lead/i18n";
import { LeadsRepository } from "next-vibe/identity/lead/repository";
import { parseLeadUserAgent } from "next-vibe/identity/lead/user-agent";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import type { EndpointLogger } from "next-vibe/logger/types";
import { Platform } from "next-vibe/platforms/platforms";
import type { NextRequest } from "next-vibe/ui/lib/request";

import { recordCrawlerLeadSignal } from "@/credits/anti-farming/crawler";
import { linkHostingGuestPool } from "@/credits/anti-farming/related-pool";
import { geoCountryForIp } from "@/leads/geo/lookup";
import { emails } from "@/messenger/messages/db";
import { authPageHref } from "@/user/public/login/callback-url";

import type {
  ClickTrackingRequestOutput,
  ClickTrackingResponseOutput,
  LeadEngagementRequestOutput,
  LeadEngagementResponseOutput,
} from "./definition";
import type { TrackingEngagementT } from "./i18n";
import { resolveSafeRedirect, signRedirectUrl } from "./redirect-signature";

interface AnonymousLeadResult {
  leadId: string;
}

/**
 * Extracts a skillId from a URL path if the path matches /[locale]/skill/[skillId].
 * Works for relative URLs like "/en/skill/abc-123" or absolute URLs.
 */
/**
 * Handles all server-side tracking operations
 */
export class LeadTrackingRepository {
  /**
   * Helper to safely extract number from metadata
   */
  private static getMetadataNumber(
    meta: Record<string, string | number | boolean> | undefined,
    key: string,
  ): number {
    if (!meta) {
      return 0;
    }
    const value = meta[key];
    return typeof value === "number" ? value : 0;
  }

  private static isWebPlatform(platform: Platform | undefined): boolean {
    return (
      platform === undefined ||
      platform === Platform.NEXT_API ||
      platform === Platform.NEXT_PAGE ||
      platform === Platform.FRAME
    );
  }

  /**
   * Extract client information from request.
   * Parses `Accept-Language` (primary tag + q-ordered top 3, no other headers)
   * for web requests only.
   */
  static extractClientInfo(
    request: NextRequest | undefined,
    platform?: Platform,
  ): {
    userAgent: string;
    referer: string;
    ipAddress: string;
    timestamp: string;
    acceptLanguage?: string | null;
    acceptLanguages?: string | null;
  } {
    if (!request) {
      return {
        userAgent: "cli",
        referer: "",
        ipAddress: "cli",
        timestamp: new Date().toISOString(),
        acceptLanguage: null,
        acceptLanguages: null,
      };
    }

    const userAgent = request.headers.get("user-agent") || "";
    const referer = sanitizeTelemetryUrl(request.headers.get("referer")) ?? "";
    const ip =
      request.headers.get("x-forwarded-for") ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const acceptLang = LeadTrackingRepository.isWebPlatform(platform)
      ? parseAcceptLanguage(request.headers.get("accept-language"))
      : { primary: null, top: null };

    return {
      userAgent,
      referer,
      ipAddress: ip.split(",")[0].trim(), // Take first IP if multiple
      timestamp: new Date().toISOString(),
      acceptLanguage: acceptLang.primary,
      acceptLanguages: acceptLang.top,
    };
  }

  /**
   * Best-effort first-visit backfill of browser Accept-Language columns when
   * still null (never overwrites a previously recorded value).
   */
  private static async backfillAcceptLanguage(
    leadId: string,
    acceptLanguage: string | null,
    acceptLanguages: string | null,
    logger: EndpointLogger,
  ): Promise<void> {
    if (!acceptLanguage && !acceptLanguages) {
      return;
    }
    try {
      await db
        .update(leads)
        .set({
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
            or(isNull(leads.acceptLanguage), isNull(leads.acceptLanguages)),
          ),
        );
    } catch (error) {
      logger.debug("Best-effort accept-language backfill failed", {
        leadId,
        error: parseError(error).message,
      });
    }
  }

  /**
   * Record engagement event
   * Returns LeadEngagementResponseOutput from definition
   */
  private static async recordEngagement(
    data: {
      leadId: string;
      engagementType: (typeof EngagementTypes)[keyof typeof EngagementTypes];
      campaignId?: string;
      metadata?: Record<string, string | number | boolean>;
    },
    clientInfo:
      | {
          userAgent: string;
          referer: string;
          ipAddress: string;
          timestamp: string;
        }
      | undefined,
    t: LeadsT,
    logger: EndpointLogger,
  ): Promise<ResponseType<LeadEngagementResponseOutput>> {
    try {
      logger.debug(
        `Engagement: ${data.engagementType} for lead ${data.leadId}${data.campaignId ? ` campaign ${data.campaignId}` : ""}`,
      );

      const metadata = data.metadata
        ? sanitizeLeadUrlMetadata(data.metadata, false)
        : undefined;
      const result = await LeadsRepository.recordEngagementInternal(
        {
          leadId: data.leadId,
          engagementType: data.engagementType,
          campaignId: data.campaignId,
          metadata: {
            ...metadata,
            ...clientInfo,
          },
        },
        logger,
        t,
      );

      if (!result.success || !result.data) {
        const databaseFailure =
          !result.success &&
          result.errorType.errorKey ===
            ErrorResponseTypes.DATABASE_ERROR.errorKey;
        logger.warn(
          "[LeadTracking] recordEngagementInternal returned no data",
          {
            engagementType: data.engagementType,
            outcome: result.success
              ? "empty-success"
              : databaseFailure
                ? "database-failure"
                : "rejected",
            errorKey: result.success ? undefined : result.errorType.errorKey,
            engagementCommitted: databaseFailure ? false : undefined,
            campaignEngagementUpdateSkipped: Boolean(data.campaignId),
          },
        );
        return result.success
          ? fail({
              message: t("tracking.errors.default"),
              errorType: ErrorResponseTypes.INTERNAL_ERROR,
            })
          : result;
      }

      // Type guard: result is now success response with data
      const engagementData = result.data;

      logger.debug(`Engagement recorded: ${engagementData.id}`);

      // Also update the email engagement in the emails table if campaign is present
      if (data.campaignId) {
        await this.updateEmailEngagementRecord(
          data.campaignId,
          data.engagementType,
          logger,
        );
      }

      // Transition lead status based on engagement type
      // Note: Not all engagement types trigger status transitions (e.g., LEAD_ATTRIBUTION)
      const actionMap: Partial<
        Record<
          (typeof EngagementTypes)[keyof typeof EngagementTypes],
          "website_visit" | "email_open" | "email_click" | "form_submit"
        >
      > = {
        [EngagementTypes.WEBSITE_VISIT]: "website_visit",
        [EngagementTypes.EMAIL_OPEN]: "email_open",
        [EngagementTypes.EMAIL_CLICK]: "email_click",
        [EngagementTypes.FORM_SUBMIT]: "form_submit",
        // LEAD_ATTRIBUTION intentionally omitted - no status transition needed
      };

      const action = actionMap[data.engagementType];
      if (action) {
        try {
          await this.transitionLeadStatus(data.leadId, action, t, logger, {
            engagementId: engagementData.id,
            ...(data.campaignId && { campaignId: data.campaignId }),
          });
        } catch (error) {
          // Don't fail the engagement recording if status transition fails
          logger.warn(
            "Engagement status transition failed",
            parseError(error).message,
          );
        }
      }

      // Return properly formatted response matching LeadEngagementResponseOutput
      return success({
        id: engagementData.id,
        responseLeadId: data.leadId,
        responseEngagementType: data.engagementType,
        responseCampaignId: data.campaignId,
        responseMetadata: metadata,
        timestamp: engagementData.timestamp,
        ipAddress: clientInfo?.ipAddress,
        userAgent: clientInfo?.userAgent,
        createdAt: engagementData.createdAt,
      });
    } catch (error) {
      logger.error("Engagement record error", {
        engagementType: data.engagementType,
        hasCampaign: Boolean(data.campaignId),
        error: parseError(error).message,
      });
      return fail({
        message: t("tracking.errors.default"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Update email engagement record in the emails table
   */
  private static async updateEmailEngagementRecord(
    campaignId: string,
    engagementType: (typeof EngagementTypes)[keyof typeof EngagementTypes],
    logger: EndpointLogger,
  ): Promise<void> {
    try {
      // Find the email record by campaign ID stored in metadata
      // Lead campaigns store the campaignId in the metadata field
      const [emailRecord] = await db
        .select()
        .from(emails)
        .where(sql`${emails.metadata}->>'campaignId' = ${campaignId}`)
        .limit(1);

      if (!emailRecord) {
        logger.debug(`Email record not found for campaign ${campaignId}`);
        return;
      }

      // Update the email engagement based on engagement type
      const engagement: {
        openedAt?: Date;
        clickedAt?: Date;
      } = {};

      if (engagementType === EngagementTypes.EMAIL_OPEN) {
        engagement.openedAt = new Date();
      } else if (engagementType === EngagementTypes.EMAIL_CLICK) {
        engagement.clickedAt = new Date();
        // Also mark as opened if not already opened
        if (!emailRecord.openedAt) {
          engagement.openedAt = new Date();
        }
      }

      if (Object.keys(engagement).length > 0) {
        // Update email engagement directly in database
        await db
          .update(emails)
          .set({
            ...engagement,
            updatedAt: new Date(),
          })
          .where(eq(emails.id, emailRecord.id));

        logger.debug(
          `Email engagement ${engagementType} for campaign ${campaignId}`,
        );
      }
    } catch (error) {
      logger.error("Email engagement update error", parseError(error).message);
      // Don't throw - this is a secondary operation
    }
  }

  /**
   * Create anonymous lead for website visitors
   */
  private static async createAnonymousLead(
    clientInfo: {
      userAgent: string;
      referer: string;
      ipAddress: string;
      timestamp: string;
      acceptLanguage?: string | null;
      acceptLanguages?: string | null;
    },
    locale: CountryLanguage,
    logger: EndpointLogger,
    t: LeadsT,
  ): Promise<ResponseType<AnonymousLeadResult>> {
    try {
      logger.debug("Creating anonymous lead for tracking", {
        userAgent: clientInfo.userAgent,
        ipAddress: clientInfo.ipAddress,
        locale,
      });

      // Check for existing anonymous lead with same IP and user agent within last 5 minutes
      // to prevent duplicate lead creation from multiple simultaneous requests
      const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
      const existingLead = await db
        .select()
        .from(leads)
        .where(
          and(
            eq(leads.status, LeadStatus.WEBSITE_USER),
            eq(leads.source, LeadSource.WEBSITE),
            isNull(leads.email), // Anonymous leads have no email
            gt(leads.createdAt, fiveMinutesAgo),
            // Check new typed columns first, fall back to metadata JSONB for old rows
            or(
              and(
                eq(leads.ipAddress, clientInfo.ipAddress),
                eq(leads.userAgent, clientInfo.userAgent),
              ),
              and(
                sql`${leads.metadata}->>'ipAddress' = ${clientInfo.ipAddress}`,
                sql`${leads.metadata}->>'userAgent' = ${clientInfo.userAgent}`,
              ),
            ),
          ),
        )
        .limit(1);

      if (existingLead.length > 0) {
        logger.debug(`Reusing anonymous lead ${existingLead[0].id}`);
        return success({ leadId: existingLead[0].id });
      }

      // Extract country and language from locale
      const country = getCountryFromLocale(locale);
      const language = getLanguageFromLocale(locale);

      const parsedDevice = parseLeadUserAgent(clientInfo.userAgent);

      const newLead = {
        email: `anonymous-${crypto.randomUUID()}@tracking.local`,
        businessName: "",
        contactName: "",
        phone: "",
        website: "",
        country,
        language,
        source: LeadSource.WEBSITE,
        status: LeadStatus.WEBSITE_USER, // Website leads are always WEBSITE_USER
        notes: "", // Will be set with proper translation key when needed
        currentCampaignStage: EmailCampaignStage.NOT_STARTED,
        // Identity columns - first-touch, written once
        ipAddress: clientInfo.ipAddress,
        geoCountry: await geoCountryForIp(clientInfo.ipAddress, logger),
        acceptLanguage: clientInfo.acceptLanguage ?? null,
        acceptLanguages: clientInfo.acceptLanguages ?? null,
        userAgent: clientInfo.userAgent,
        deviceType: parsedDevice.deviceType,
        browser: parsedDevice.browser,
        os: parsedDevice.os,
        metadata: {
          anonymous: true,
          createdFromTracking: true,
          referer: clientInfo.referer,
          timestamp: new Date().toISOString(),
        },
      };

      const [createdLead] = await db.insert(leads).values(newLead).returning();

      if (!createdLead) {
        logger.error("Failed to create anonymous lead - no record returned", {
          userAgent: clientInfo.userAgent,
          referer: clientInfo.referer,
          locale,
        });
        return fail({
          message: t("tracking.errors.default"),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }

      void linkHostingGuestPool(
        createdLead.id,
        createdLead.ipAddress,
        createdLead.userAgent,
        logger,
      );
      logger.debug(`Created anonymous lead ${createdLead.id}`);

      return success({
        leadId: createdLead.id,
      });
    } catch (error) {
      logger.error("Anonymous lead tracking error", parseError(error).message);
      return fail({
        message: t("tracking.errors.default"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Create tracking pixel response (1x1 transparent GIF)
   */
  static createTrackingPixelResponse(): Response {
    // 1x1 transparent GIF in base64
    const pixel = Buffer.from(
      "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
      "base64",
    );

    return new Response(pixel, {
      status: 200,
      headers: {
        "Content-Type": "image/gif",
        "Content-Length": pixel.length.toString(),
        // eslint-disable-next-line i18next/no-literal-string
        "Cache-Control": "no-cache, no-store, must-revalidate",
        Pragma: "no-cache",
        Expires: "0",
      },
    });
  }

  /**
   * Transition lead status based on user actions
   * Implements proper lead lifecycle management
   */
  private static async transitionLeadStatus(
    leadId: string,
    action:
      | "website_visit"
      | "email_open"
      | "email_click"
      | "form_submit"
      | "signup"
      | "contact"
      | "newsletter",
    t: LeadsT,
    logger: EndpointLogger,
    metadata?: Record<string, string | number | boolean>,
  ): Promise<
    ResponseType<{
      statusChanged: boolean;
      newStatus: (typeof LeadStatus)[keyof typeof LeadStatus];
      previousStatus: (typeof LeadStatus)[keyof typeof LeadStatus];
    }>
  > {
    try {
      logger.debug("Processing lead status transition", {
        leadId,
        action,
        metadata,
      });

      // Get current lead
      const leadResult = await LeadsRepository.getLeadByIdInternal(
        leadId,
        logger,
        t,
      );
      if (!leadResult.success || !leadResult.data) {
        return fail({
          message: t("tracking.errors.default"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }

      const leadDetail = leadResult.data.lead;
      const currentStatus = leadDetail.basicInfo.status;
      let newStatus = currentStatus;
      let statusChanged = false;

      // Define target status for each action
      const actionTargetStatus: Record<
        string,
        (typeof LeadStatus)[keyof typeof LeadStatus]
      > = {
        website_visit: LeadStatus.WEBSITE_USER, // Website visitors become WEBSITE_USER
        email_open: LeadStatus.WEBSITE_USER, // Email engagement keeps them as WEBSITE_USER
        email_click: LeadStatus.WEBSITE_USER, // Email engagement keeps them as WEBSITE_USER
        form_submit: LeadStatus.IN_CONTACT, // Form submission means they're in contact
        contact: LeadStatus.IN_CONTACT, // Contact form means they're in contact
        newsletter: LeadStatus.NEWSLETTER_SUBSCRIBER, // Newsletter subscription
        signup: LeadStatus.SIGNED_UP, // User signup
      };

      // Get target status for this action
      const targetStatus:
        | (typeof LeadStatus)[keyof typeof LeadStatus]
        | undefined = actionTargetStatus[action];
      if (targetStatus !== undefined) {
        // Check if transition is allowed using centralized validation
        if (isStatusTransitionAllowed(currentStatus, targetStatus)) {
          newStatus = targetStatus;
          statusChanged = currentStatus !== newStatus;

          if (statusChanged) {
            logger.debug("Transitioning lead status", {
              leadId,
              action,
              from: currentStatus,
              to: newStatus,
            });

            // Build properly typed metadata - filter existing metadata to only include valid types
            const filteredMetadata: Record<string, string | number | boolean> =
              {};
            if (leadDetail.metadata.metadata) {
              Object.entries(leadDetail.metadata.metadata).forEach(
                ([key, value]) => {
                  if (
                    typeof value === "string" ||
                    typeof value === "number" ||
                    typeof value === "boolean"
                  ) {
                    filteredMetadata[key] = value;
                  }
                },
              );
            }

            const updatedMetadata: Record<string, string | number | boolean> = {
              ...filteredMetadata,
              lastAction: action,
              lastActionAt: new Date().toISOString(),
              statusTransitionCount:
                LeadTrackingRepository.getMetadataNumber(
                  filteredMetadata,
                  "statusTransitionCount",
                ) + 1,
              lastTransition: [currentStatus, "to", newStatus].join("_"),
            };

            // Merge additional metadata if provided
            if (metadata) {
              Object.assign(updatedMetadata, metadata);
            }

            // Update lead status
            const writeStartedAt = performance.now();
            const updateResult = await LeadsRepository.updateLeadInternal(
              leadId,
              {
                status: newStatus,
                metadata: updatedMetadata,
              },
              logger,
              t,
            );

            if (!updateResult.success) {
              logger.error("Failed to update lead status in database", {
                leadId,
                action,
                from: currentStatus,
                to: newStatus,
                error: updateResult.message,
                errorKey: updateResult.errorType.errorKey,
                errorCode: updateResult.errorType.errorCode,
                writeElapsedMs: Math.round(performance.now() - writeStartedAt),
              });
              return fail({
                message: t("tracking.errors.default"),
                errorType: ErrorResponseTypes.INTERNAL_ERROR,
                cause: updateResult,
              });
            }

            logger.debug("Lead status transitioned successfully", {
              leadId,
              action,
              from: currentStatus,
              to: newStatus,
            });
          } else {
            logger.debug("Lead status unchanged for action", {
              leadId,
              action,
              currentStatus,
            });
          }
        } else {
          logger.debug("Lead status transition not allowed", {
            leadId,
            action,
            currentStatus,
            targetStatus,
          });
        }
      } else {
        logger.debug("Unknown tracking action for lead status update", {
          leadId,
          action,
          currentStatus,
        });
      }

      return success({
        statusChanged,
        newStatus,
        previousStatus: currentStatus,
      });
    } catch (error) {
      logger.error("Error processing lead status transition", {
        error: parseError(error),
        leadId,
        action,
      });
      return fail({
        message: t("tracking.errors.default"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  static async handleTrackingRequest(
    data: LeadEngagementRequestOutput,
    request: NextRequest | undefined,
    platform: Platform,
    locale: CountryLanguage,
    user: JwtPayloadType,
    logger: EndpointLogger,
    t: TrackingEngagementT,
  ): Promise<ResponseType<LeadEngagementResponseOutput>> {
    // Refuse stale clients that still send automatic analytics.
    if (
      (data.engagementType === EngagementTypes.WEBSITE_VISIT ||
        (data.engagementType === EngagementTypes.LEAD_ATTRIBUTION &&
          data.metadata?.customData?.["experiment"] === "model-starter-v1")) &&
      (user.isPublic || !user.roles.includes(UserPermissionRole.ADMIN))
    ) {
      return fail({
        message: t("post.errors.forbidden.description"),
        errorType: ErrorResponseTypes.FORBIDDEN,
      });
    }
    return LeadTrackingRepository.handleEngagementWithRelationship(
      data,
      LeadTrackingRepository.extractClientInfo(request, platform),
      locale,
      user,
      logger,
    );
  }

  /**
   * Handle engagement with relationship establishment
   * Combines engagement recording with lead-user relationship handling
   */
  static async handleEngagementWithRelationship(
    data: LeadEngagementRequestOutput,
    clientInfo: {
      userAgent: string;
      referer: string;
      ipAddress: string;
      timestamp: string;
      acceptLanguage?: string | null;
      acceptLanguages?: string | null;
    },
    locale: CountryLanguage,
    user: JwtPayloadType,
    logger: EndpointLogger,
  ): Promise<ResponseType<LeadEngagementResponseOutput>> {
    const { t } = scopedTranslation.scopedT(locale);
    try {
      // Tracking links may designate a different lead for event attribution.
      let leadId: string | undefined = data.leadId || user.leadId;

      logger.debug("Handling lead engagement and relationship", {
        leadId,
        engagementType: data.engagementType,
        userId: data.userId || user.id,
        isLoggedIn: !user.isPublic,
      });

      let leadCreated = false;
      let relationshipEstablished = false;

      let convertedUserId: string | null | undefined;
      if (leadId) {
        const leadResult = await LeadsRepository.getLeadByIdInternal(
          leadId,
          logger,
          t,
        );
        if (leadResult.success) {
          convertedUserId = leadResult.data.lead.conversion.convertedUserId;
        } else {
          if (
            leadResult.errorType.errorKey !==
            ErrorResponseTypes.NOT_FOUND.errorKey
          ) {
            return leadResult;
          }
          logger.debug("Provided lead ID not found, will create new lead", {
            invalidLeadId: leadId,
          });
          leadId = undefined; // Clear invalid lead ID
        }
      }

      // Create anonymous lead if leadId is missing or invalid
      // This should rarely happen since leadAuthService ensures leadId in JWT
      if (!leadId) {
        if (user.isPublic) {
          void recordCrawlerLeadSignal(clientInfo.userAgent, logger);
        }
        const anonymousLeadResult = await this.createAnonymousLead(
          clientInfo,
          locale,
          logger,
          t,
        );

        if (anonymousLeadResult.success && anonymousLeadResult.data) {
          leadId = anonymousLeadResult.data.leadId;
          leadCreated = true;
          logger.debug("Anonymous lead created for engagement tracking", {
            newLeadId: leadId,
          });
        } else {
          logger.warn(
            "[LeadTracking] Engagement lead provisioning returned no identity",
            {
              engagementType: data.engagementType,
              actor: user.isPublic ? "guest" : "signed-in",
              errorKey: anonymousLeadResult.success
                ? null
                : anonymousLeadResult.errorType.errorKey,
            },
          );
          return fail({
            message: t("tracking.errors.default"),
            errorType: ErrorResponseTypes.INTERNAL_ERROR,
          });
        }
      }

      // If we still don't have a leadId, return error
      if (!leadId) {
        return fail({
          message: t("tracking.errors.default"),
          errorType: ErrorResponseTypes.VALIDATION_ERROR,
        });
      }

      // Establish lead-user relationship if user is logged in
      // Check if relationship already exists before attempting conversion
      const isAdmin =
        !user.isPublic && user.roles.includes(UserPermissionRole.ADMIN);
      // Fill browser Accept-Language on first web visit when still null,
      // without letting an admin stamp their own header onto another lead.
      if (
        !leadCreated &&
        (!isAdmin || leadId === user.leadId) &&
        (clientInfo.acceptLanguage || clientInfo.acceptLanguages)
      ) {
        await this.backfillAcceptLanguage(
          leadId,
          clientInfo.acceptLanguage ?? null,
          clientInfo.acceptLanguages ?? null,
          logger,
        );
      }
      const currentUserId = user.isPublic
        ? undefined
        : isAdmin
          ? (data.userId ?? (leadId === user.leadId ? user.id : undefined))
          : user.id;
      if (currentUserId && (isAdmin || leadId === user.leadId)) {
        try {
          if (convertedUserId === currentUserId) {
            // Lead already converted to this user - skip conversion entirely
            relationshipEstablished = true;
            // No need to log - relationship already exists
          } else {
            // Attempt conversion
            const convertResult = await LeadsRepository.convertLeadInternal(
              leadId,
              {
                userId: currentUserId,
                email: "",
              },
              logger,
              t,
            );
            if (
              convertResult.success &&
              convertResult.data.convertedUserId === currentUserId
            ) {
              relationshipEstablished = true;
              logger.debug("Lead-user relationship established", {
                leadId,
                userId: currentUserId,
              });
            }
          }
        } catch (error) {
          // Don't fail the engagement if relationship establishment fails
          logger.debug(
            "Failed to establish lead-user relationship, continuing",
            {
              error: parseError(error),
              leadId,
              userId: currentUserId,
            },
          );
        }
      }

      // Convert typed metadata to flat format for storage
      const flatMetadata: Record<string, string | number | boolean> = {};
      const customDataPrefix = "custom_"; // Avoid literal string ESLint rule

      if (data.metadata) {
        // Add simple fields directly
        if (data.metadata.userAgent) {
          flatMetadata.userAgent = data.metadata.userAgent;
        }
        if (data.metadata.referrer) {
          flatMetadata.referrer = data.metadata.referrer;
        }
        if (data.metadata.url) {
          flatMetadata.url = data.metadata.url;
        }
        if (data.metadata.timestamp) {
          flatMetadata.timestamp = data.metadata.timestamp;
        }
        if (data.metadata.emailId) {
          flatMetadata.emailId = data.metadata.emailId;
        }
        if (data.metadata.emailSubject) {
          flatMetadata.emailSubject = data.metadata.emailSubject;
        }
        if (data.metadata.emailTemplate) {
          flatMetadata.emailTemplate = data.metadata.emailTemplate;
        }
        if (data.metadata.campaignName) {
          flatMetadata.campaignName = data.metadata.campaignName;
        }
        if (data.metadata.campaignStage) {
          flatMetadata.campaignStage = data.metadata.campaignStage;
        }
        if (data.metadata.abTestVariant) {
          flatMetadata.abTestVariant = data.metadata.abTestVariant;
        }
        if (data.metadata.formType) {
          flatMetadata.formType = data.metadata.formType;
        }
        if (data.metadata.formId) {
          flatMetadata.formId = data.metadata.formId;
        }
        if (data.metadata.source) {
          flatMetadata.source = data.metadata.source;
        }

        // Flatten customData if present
        if (data.metadata.customData) {
          Object.entries(data.metadata.customData).forEach(([key, value]) => {
            // Type guard to narrow unknown to allowed types
            if (
              typeof value === "string" ||
              typeof value === "number" ||
              typeof value === "boolean"
            ) {
              flatMetadata[customDataPrefix + key] = value;
            }
          });
        }
      }

      // Record engagement (never leak acceptLanguage columns into engagement metadata)
      const engagementClientInfo = {
        userAgent: clientInfo.userAgent,
        referer: clientInfo.referer,
        ipAddress: clientInfo.ipAddress,
        timestamp: clientInfo.timestamp,
      };
      const result = await this.recordEngagement(
        {
          leadId,
          engagementType: data.engagementType,
          campaignId: data.campaignId,
          metadata: flatMetadata,
        },
        engagementClientInfo,
        t,
        logger,
      );

      if (result.success && result.data) {
        return success({
          ...result.data,
          leadCreated,
          relationshipEstablished,
        });
      }

      return result;
    } catch (error) {
      logger.error("Error handling lead engagement relationship", {
        error: parseError(error),
      });
      return fail({
        message: t("tracking.errors.default"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Handle tracking pixel request
   */
  static async handleTrackingPixel(
    leadId: string,
    campaignId: string | undefined,
    clientInfo: {
      userAgent: string;
      referer: string;
      ipAddress: string;
      timestamp: string;
    },
    logger: EndpointLogger,
    t: LeadsT,
  ): Promise<
    ResponseType<{
      success: boolean;
      leadId: string;
      campaignId?: string;
      engagementRecorded: boolean;
    }>
  > {
    try {
      let engagementRecorded = false;

      // Record email open engagement if campaign is present
      if (campaignId) {
        const engagementClientInfo = {
          userAgent: clientInfo.userAgent,
          referer: clientInfo.referer,
          ipAddress: clientInfo.ipAddress,
          timestamp: clientInfo.timestamp,
        };
        const engagementResult = await this.recordEngagement(
          {
            leadId,
            campaignId,
            engagementType: EngagementTypes.EMAIL_OPEN,
            metadata: {
              ...engagementClientInfo,
              trackingMethod: "pixel",
            },
          },
          engagementClientInfo,
          t,
          logger,
        );

        engagementRecorded = engagementResult.success;
      }

      logger.debug("Tracking pixel processed", {
        leadId,
        campaignId,
        engagementRecorded,
      });

      return success({
        success: true,
        leadId,
        campaignId,
        engagementRecorded,
      });
    } catch (error) {
      logger.error("Pixel tracking failed", parseError(error).message);
      return fail({
        message: t("tracking.errors.default"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /** Record email clicks by their link ID and send referral visitors to signup. */
  static async handleClickTracking(
    data: ClickTrackingRequestOutput,
    user: JwtPayloadType,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<ResponseType<ClickTrackingResponseOutput>> {
    const { t } = scopedTranslation.scopedT(locale);
    try {
      const { leadId: trackingLeadId, campaignId, url, ref, sig } = data;
      const destination = resolveSafeRedirect(url, sig, locale);
      const isLoggedIn = !user.isPublic;
      let redirectUrl = destination;
      const appOrigin = new URL(coreEnv.NEXT_PUBLIC_APP_URL).origin;
      const target = new URL(destination, appOrigin);
      if (
        !isLoggedIn &&
        ref &&
        /^[\w-]{1,64}$/.test(ref) &&
        target.origin === appOrigin
      ) {
        const path = target.pathname + target.search + target.hash;
        const signup = `/${locale}/user/signup`;
        const href = authPageHref(
          locale,
          "signup",
          target.pathname === signup
            ? target.searchParams.get("callbackUrl")
            : path,
        );
        const query = href.includes("?") ? "&" : "?";
        redirectUrl = `${href}${query}ref=${encodeURIComponent(ref)}`;
      }

      let engagementRecorded = false;
      if (trackingLeadId && campaignId) {
        const clickResult = await this.recordEngagement(
          {
            leadId: trackingLeadId,
            campaignId,
            engagementType: EngagementTypes.EMAIL_CLICK,
            metadata: {
              destinationUrl: sanitizeTelemetryUrl(url) ?? "",
              trackingMethod: "redirect",
            },
          },
          {
            userAgent: "",
            referer: "",
            ipAddress: "",
            timestamp: new Date().toISOString(),
          },
          t,
          logger,
        );
        engagementRecorded = clickResult.success;
      }

      return success({
        success: true,
        redirectUrl,
        responseLeadId: trackingLeadId ?? "",
        responseCampaignId: campaignId,
        engagementRecorded,
        leadStatusUpdated: false,
        isLoggedIn,
      });
    } catch (error) {
      logger.error("Error processing tracking click", {
        error: error instanceof Error ? error.message : String(error),
      });
      return fail({
        message: t("tracking.errors.default"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Generate campaign tracking URL for email campaigns
   * Migrated from utils.ts
   */
  static generateCampaignTrackingUrl(
    baseUrl: string,
    leadId: string,
    campaignId: string,
    stage: string,
    locale: CountryLanguage,
    destinationUrl?: string,
  ): string {
    const finalDestinationUrl = destinationUrl || `${baseUrl}/`;

    // Prevent nested tracking URLs
    if (
      finalDestinationUrl.includes("/track?") ||
      (finalDestinationUrl.includes("/api/") &&
        finalDestinationUrl.includes("/tracking/"))
    ) {
      return finalDestinationUrl;
    }

    const url = new URL(`/${locale}/track`, baseUrl);
    url.searchParams.set("id", leadId);
    url.searchParams.set("campaignId", campaignId);
    url.searchParams.set("stage", stage);
    url.searchParams.set("source", "email");
    url.searchParams.set("url", finalDestinationUrl);
    url.searchParams.set("sig", signRedirectUrl(finalDestinationUrl));

    return url.toString();
  }
}
