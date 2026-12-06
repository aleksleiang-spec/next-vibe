/**
 * Unified Auth Repository
 * Provides platform-aware authentication interface with type-safe user inference
 * Contains all authentication business logic in compliance with repository-first architecture
 */
import "server-only";

import { eq } from "drizzle-orm";
import { SignJWT } from "jose/jwt/sign";
import { jwtVerify } from "jose/jwt/verify";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import { Environment, VibeMode } from "next-vibe/env/env-util";
import { scopedTranslation } from "next-vibe/identity/auth/i18n";
import { identityEnv } from "next-vibe/identity/env";
import { parseAcceptLanguage } from "next-vibe/identity/lead/accept-language";
import { leads, userLeadLinks } from "next-vibe/identity/lead/db";
import { LeadAuthRepository } from "next-vibe/identity/lead/device-auth";
import { LeadSource, LeadStatus } from "next-vibe/identity/lead/enum";
import {
  createAnonymousLead,
  validateLeadIdExists,
} from "next-vibe/identity/lead/middleware-ops";
import type { UserRoleValue } from "next-vibe/identity/roles/enum";
import { cookies, headers } from "next-vibe/ui/lib/headers";

import {
  AUTH_TOKEN_COOKIE_MAX_AGE_SECONDS,
  AUTH_TOKEN_COOKIE_NAME,
  BEARER_LEAD_ID_SEPARATOR,
  LEAD_ID_COOKIE_NAME,
} from "@/env/constants";

import { coreEnv } from "../../core/env";
import type { CountryLanguage } from "../../core/i18n/core/config";
import { getLanguageAndCountryFromLocale } from "../../core/i18n/core/language-utils";
import { throwErrorResponse } from "../../core/route/error-response-error";
import type { ResponseType } from "../../core/route/response.schema";
import { httpValidationEvidence } from "../../logger/security-event";
import type { EndpointLogger } from "../../logger/types";
import { isCliPlatform, Platform } from "../../platforms/platforms";
import {
  isDegradedPublicDocument,
  isVerifiedCrawlerDocument,
} from "../../platforms/web/middleware/public-document.server";
import { V1_API_PATH_REGEX } from "../../platforms/web/middleware/utils";
import {
  filterUserPermissionRoles,
  UserPermissionRole,
  UserRole,
  UserRoleDB,
} from "../roles/enum";
import { UserRolesRepository } from "../roles/repository";
import { scopedTranslation as sessionScopedTranslation } from "../session/i18n";
import { SessionRepository } from "../session/repository";
import { users } from "../user/db";
import { UserDetailLevel } from "../user/enum";
import { UserRepository } from "../user/repository";
import { type AuthContext } from "./base-auth-handler";
import { getPlatformAuthHandler } from "./factory";
import { parseTrustedJwtPayload } from "./trusted-payload";
import type {
  InferUserType,
  JwtPayloadType,
  JwtPrivatePayloadType,
} from "./types";

/**
 * True when the account is banned or deactivated (or gone). Such accounts
 * never authenticate, whatever token they hold. Module-level (not a static)
 * so the native AuthRepository shape stays unchanged.
 */
export async function isAccountSuspended(userId: string): Promise<boolean> {
  const [row] = await db
    .select({ isBanned: users.isBanned, isActive: users.isActive })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);
  return !row || row.isBanned || !row.isActive;
}

/**
 * Contains all authentication business logic consolidated from handlers and core
 * Platform-agnostic - delegates to platform handlers for storage
 */
export class AuthRepository {
  /**
   * Module-level secret key for JWT operations
   */
  private static readonly SECRET_KEY: Uint8Array = new TextEncoder().encode(
    identityEnv.JWT_SECRET_KEY,
  );

  /**
   * Helper to create public user payload
   */
  private static createPublicUser<TRoles extends readonly UserRoleValue[]>(
    leadId: string,
  ): InferUserType<TRoles> {
    return {
      isPublic: true,
      leadId,
      roles: [UserPermissionRole.PUBLIC],
    } as InferUserType<TRoles>;
  }

  /**
   * Anonymous public payload with NO lead (empty id). Used where a request
   * must not mint a lead (API-key surface: bad key = 401, never a new lead).
   */
  static anonymousPublicUser(): JwtPayloadType {
    return {
      isPublic: true,
      leadId: "",
      roles: [UserPermissionRole.PUBLIC],
    };
  }

  /**
   * Build the private payload for a user id (fresh roles + primary lead).
   * Caller has already proven identity (e.g. a verified API key).
   */
  static async authenticateUserById(
    userId: string,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<ResponseType<JwtPrivatePayloadType>> {
    const leadId = await AuthRepository.getLeadIdForUser(
      userId,
      locale,
      logger,
    );
    if (!leadId) {
      const { t } = scopedTranslation.scopedT(locale);
      return fail({
        message: t("errors.session_retrieval_failed"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
    const userRolesResponse = await UserRolesRepository.findByUserId(
      userId,
      logger,
      locale,
    );
    const roles = userRolesResponse.success
      ? userRolesResponse.data.map((r) => r.role)
      : [UserPermissionRole.CUSTOMER];
    return success({ isPublic: false, id: userId, leadId, roles });
  }

  /**
   * Helper to create private user payload
   * Note: This is a helper for creating payload structure - roles should be fetched from DB
   */
  private static createPrivateUser<TRoles extends readonly UserRoleValue[]>(
    userId: string,
    leadId: string,
    roles: (typeof UserPermissionRole)[keyof typeof UserPermissionRole][],
  ): InferUserType<TRoles> {
    return {
      isPublic: false,
      id: userId,
      leadId,
      roles,
    } as InferUserType<TRoles>;
  }
  /**
   * Update lead ID cookie (for API routes only, not pages)
   * This is called when a new lead is created for a public user
   * IMPORTANT: Lead ID cookie NEVER expires - it persists across all sessions
   */
  private static async updateLeadIdCookieIfPossible(
    leadId: string,
    platform: Platform,
    logger: EndpointLogger,
  ): Promise<void> {
    // Only update cookies in API route context, not in page context
    if (platform !== Platform.NEXT_API) {
      logger.debug("Skipping cookie update (not in API context)", { platform });
      return;
    }

    try {
      const cookieStore = await cookies();
      cookieStore.set({
        name: LEAD_ID_COOKIE_NAME,
        value: leadId,
        httpOnly: true,
        path: "/",
        secure:
          coreEnv.NODE_ENV === Environment.PRODUCTION &&
          !coreEnv.IS_PREVIEW_MODE,
        sameSite: "lax" as const,
        maxAge: 365 * 24 * 60 * 60 * 10, // 10 years (effectively permanent)
      });

      logger.debug("Updated lead ID cookie after creating new lead", {
        leadId,
      });
    } catch (error) {
      // Cookie update might fail in some contexts
      // This is not critical, the middleware will set it on next request
      logger.warn("Could not update lead ID cookie", {
        leadId,
        error: parseError(error).message,
      });
    }
  }

  /**
   * Deduplicates concurrent lead-creation requests for the same stale cookie value.
   * Key: stale leadId string. Value: in-flight promise resolving to the new leadId.
   * Cleared after resolution so memory doesn't grow unbounded.
   */
  private static readonly pendingLeadCreations = new Map<
    string,
    Promise<string>
  >();

  /**
   * Get leadId from database (platform-agnostic)
   * Note: This method should not access cookies directly - platform handlers manage storage
   * Returns both the leadId and a flag indicating if the cookie should be updated
   */
  private static async getLeadIdFromDb(
    userId: string | undefined,
    locale: CountryLanguage,
    logger: EndpointLogger,
    platform: Platform | undefined,
    /** leadId extracted from Bearer "####<leadId>" suffix - cross-origin callers only */
    headerLeadId?: string,
  ): Promise<{ leadId: string | null; shouldUpdateCookie: boolean }> {
    if (userId) {
      const leadId = await AuthRepository.getLeadIdForUser(
        userId,
        locale,
        logger,
      );
      return { leadId, shouldUpdateCookie: false };
    }

    // For public users, check Bearer ####<leadId> suffix first (cross-origin callers),
    // then fall back to cookie (same-origin browser requests).
    // This prevents creating duplicate leads on every page load.
    const cookieStore = await cookies();
    const cookieLeadId = cookieStore.get(LEAD_ID_COOKIE_NAME)?.value;
    const existingLeadId = headerLeadId ?? cookieLeadId;

    // Use LeadAuthRepository to validate and reuse existing leadId
    if (existingLeadId) {
      const isValid = await LeadAuthRepository.validateLeadId(
        existingLeadId,
        logger,
      );
      // null = the lookup failed (DB timeout), not "lead is gone": keep the
      // visitor's lead instead of rotating their cookie on a DB hiccup. The
      // failure itself is logged by validateLeadId.
      if (isValid !== false) {
        return { leadId: existingLeadId, shouldUpdateCookie: false };
      }
      logger.warn("Guest lead reference missing, creating replacement", {
        invalidLeadId: existingLeadId,
        platform,
        leadIdSource: headerLeadId ? "bearer-suffix" : "cookie",
        ...httpValidationEvidence(logger),
        refusalDetail: {
          leadCookiePresent: cookieLeadId !== undefined,
          leadCookieMatchesBearer:
            headerLeadId && cookieLeadId ? headerLeadId === cookieLeadId : null,
          replacementAlreadyPending:
            AuthRepository.pendingLeadCreations.has(existingLeadId),
        },
      });
    }

    // Anonymous document reads can pass middleware without an identity. Do
    // not mint a replacement when the page resolves its public auth context.
    if (
      platform === Platform.NEXT_PAGE &&
      (await isVerifiedCrawlerDocument())
    ) {
      return { leadId: null, shouldUpdateCookie: false };
    }

    // Deduplicate concurrent requests carrying the same stale cookie:
    // if another request is already creating a lead for this cookie value,
    // reuse that promise instead of spawning a redundant DB insert.
    // A missing cookie does not identify a visitor. Independent requests
    // without one must get their own leads, even if they share a locale.
    const inflight = existingLeadId
      ? AuthRepository.pendingLeadCreations.get(existingLeadId)
      : undefined;
    if (inflight) {
      const newLeadId = await inflight;
      return { leadId: newLeadId, shouldUpdateCookie: true };
    }

    const creationPromise = AuthRepository.getLeadIdForPublicUser(
      locale,
      logger,
    ).finally(() => {
      if (existingLeadId) {
        AuthRepository.pendingLeadCreations.delete(existingLeadId);
      }
    });
    if (existingLeadId) {
      AuthRepository.pendingLeadCreations.set(existingLeadId, creationPromise);
    }

    const newLeadId = await creationPromise;
    logger.debug("Created new lead for public user, cookie will be updated", {
      leadId: newLeadId,
      platform,
    });
    return { leadId: newLeadId, shouldUpdateCookie: true };
  }

  /**
   * Validate user exists and session is active
   * Implements BaseAuthHandler.validateSession
   */
  static async validateSession(
    token: string,
    userId: string,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<JwtPrivatePayloadType | null> {
    try {
      // Validate that the user ID from the JWT token still exists in the database
      const userExistsResponse = await UserRepository.exists(
        userId,
        logger,
        locale,
      );
      if (!userExistsResponse.success || !userExistsResponse.data) {
        logger.debug("User ID not found in database", {
          userId,
        });
        return null;
      }
      if (await isAccountSuspended(userId)) {
        logger.debug("Session of a suspended account", { userId });
        return null;
      }

      // Validate that the session exists in the database
      const { t: sessionT } = sessionScopedTranslation.scopedT(locale);
      const sessionResponse = await SessionRepository.findByToken(
        token,
        sessionT,
      );
      if (!sessionResponse.success) {
        logger.debug("Session token not found in database", {
          userId,
          tokenExists: false,
        });
        return null;
      }

      const { leadId } = await AuthRepository.getLeadIdFromDb(
        userId,
        locale,
        logger,
        undefined,
      );
      if (!leadId) {
        logger.error("Failed to get or create lead for user", { userId });
        return null;
      }

      // Use the same implicit customer role as HTTP authentication. A live
      // account can have no explicit customer row (or only a partner role).
      const roles = await AuthRepository.getUserRolesInternal(
        userId,
        UserRoleDB,
        logger,
        locale,
      );

      return {
        isPublic: false,
        id: userId,
        leadId,
        roles: filterUserPermissionRoles(roles),
      };
    } catch (error) {
      logger.error("Error validating user session", parseError(error));
      return null;
    }
  }

  /**
   * Get user roles for authenticated user
   * @param userId - User ID
   * @param requiredRoles - Roles to check for
   * @param logger - Logger for debugging
   * @returns User roles or empty array
   */
  private static async getUserRolesInternal(
    userId: string,
    requiredRoles: readonly UserRoleValue[],
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<UserRoleValue[]> {
    try {
      const roles: UserRoleValue[] = [];

      // Customer role is allowed for any authenticated user
      if (requiredRoles.includes(UserRole.CUSTOMER)) {
        roles.push(UserRole.CUSTOMER);
      }

      // Check for other roles in database (e.g., ADMIN, MODERATOR)
      const userRolesResponse = await UserRolesRepository.findByUserId(
        userId,
        logger,
        locale,
      );
      if (userRolesResponse.success) {
        const dbRoles = userRolesResponse.data
          .map((r) => r.role)
          .filter((role) => requiredRoles.includes(role)) as UserRoleValue[];
        for (const role of dbRoles) {
          // Avoid duplicates
          if (!roles.includes(role)) {
            roles.push(role);
          }
        }
      }

      // If user has actual roles, return them (even if PUBLIC is in requiredRoles)
      // This ensures admin users get their ADMIN role, not PUBLIC
      if (roles.length > 0) {
        return roles;
      }

      // Only return PUBLIC role if user has no other roles
      // (This shouldn't happen for authenticated users, but handle gracefully)
      if (requiredRoles.includes(UserRole.PUBLIC)) {
        logger.debug(
          "User has no roles in database, returning PUBLIC as fallback",
          {
            userId,
            requiredRoles: [...requiredRoles] as string[],
          },
        );
        return [UserRole.PUBLIC];
      }

      return roles;
    } catch (error) {
      logger.error("Error getting user roles", parseError(error));
      return [];
    }
  }

  /**
   * The JWT's leadId when that lead still exists, else the user's linked lead
   * (created when none is left). A failed lookup keeps the JWT value: never
   * swap identity on a DB blip.
   */
  private static async resolveLiveUserLeadId(
    userId: string,
    jwtLeadId: string,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<string> {
    const exists = await validateLeadIdExists(jwtLeadId);
    if (exists !== false) {
      return jwtLeadId;
    }
    const liveLeadId = await AuthRepository.getLeadIdForUser(
      userId,
      locale,
      logger,
    );
    logger.warn("JWT leadId no longer exists, using the user's live lead", {
      userId,
      staleLeadId: jwtLeadId,
      liveLeadId,
    });
    return liveLeadId ?? jwtLeadId;
  }

  /**
   * Get leadId for authenticated user (platform-agnostic)
   * @param userId - User ID
   * @param locale - User locale for lead creation fallback
   * @param logger - Logger for debugging
   * @returns leadId
   */
  private static async getLeadIdForUser(
    userId: string,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<string | null> {
    try {
      // Get primary lead for user
      // With wallet-based system, no isPrimary - just get any linked lead
      const [userLeadLink] = await db
        .select()
        .from(userLeadLinks)
        .where(eq(userLeadLinks.userId, userId))
        .limit(1);

      if (userLeadLink) {
        return userLeadLink.leadId;
      }

      // Create new lead if none exists
      return await AuthRepository.createLeadForUser(userId, locale, logger);
    } catch (error) {
      logger.error("Error getting lead ID for user", parseError(error));
      // Try to create lead as fallback
      return await AuthRepository.createLeadForUser(userId, locale, logger);
    }
  }

  private static async createLeadForUser(
    userId: string,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<string | null> {
    const [user] = await db
      .select({ email: users.email })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (!user) {
      logger.error("User not found when creating lead", { userId });
      return null;
    }

    const { language, country } = getLanguageAndCountryFromLocale(locale);

    // Check if a lead already exists with this email
    const [existingLead] = await db
      .select({ id: leads.id })
      .from(leads)
      .where(eq(leads.email, user.email))
      .limit(1);

    if (existingLead) {
      logger.debug("Lead already exists for user email, linking it", {
        userId,
        leadId: existingLead.id,
        email: user.email,
      });

      // Link existing lead to user (use onConflictDoNothing to handle race conditions)
      await db
        .insert(userLeadLinks)
        .values({
          userId,
          leadId: existingLead.id,
          linkReason: "login",
        })
        .onConflictDoNothing();

      return existingLead.id;
    }

    const [insertedLead] = await db
      .insert(leads)
      .values({
        email: user.email,
        businessName: "",
        status: LeadStatus.SIGNED_UP,
        source: LeadSource.WEBSITE,
        country,
        language,
      })
      .returning({ id: leads.id });
    const newLeadId = insertedLead?.id;

    if (!newLeadId) {
      logger.error("Failed to retrieve new lead id after insert", { userId });
      return null;
    }

    await db
      .insert(userLeadLinks)
      .values({
        userId,
        leadId: newLeadId,
        linkReason: "signup",
      })
      .onConflictDoNothing();

    logger.debug("Created lead for user", { userId, leadId: newLeadId });
    return newLeadId;
  }

  /**
   * Get leadId for public user (platform-agnostic)
   * Creates a new anonymous lead in the database
   * @param locale - Locale for lead creation
   * @param logger - Logger for debugging
   * @returns leadId or null if creation fails
   */
  /**
   * Client identity of the current request for lead provisioning. Null outside
   * a request, or when it has neither an IP nor a user agent.
   */
  private static async requestClientInfo(): Promise<{
    ipAddress: string | undefined;
    userAgent: string | undefined;
    referer: string | undefined;
    acceptLanguage: string | null;
    acceptLanguages: string | null;
  } | null> {
    try {
      const [{ clientIpFromHeaders }, requestHeaders] = await Promise.all([
        import("@/leads/geo/lookup"),
        headers(),
      ]);
      const ipAddress = clientIpFromHeaders(requestHeaders);
      const userAgent = requestHeaders.get("user-agent") || undefined;
      if (!ipAddress && !userAgent) {
        return null;
      }
      const acceptLang = parseAcceptLanguage(
        requestHeaders.get("accept-language"),
      );
      return {
        ipAddress,
        userAgent,
        referer: requestHeaders.get("referer") || undefined,
        acceptLanguage: acceptLang.primary,
        acceptLanguages: acceptLang.top,
      };
    } catch {
      return null;
    }
  }

  private static async getLeadIdForPublicUser(
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<string> {
    try {
      // A request carries its client identity: mint through the same path as
      // the middleware (IP, user agent, ipKey, same-IP guest pool). A bare
      // insert gave every rotated/forged cookie a fresh, unpooled lead with a
      // full guest allowance (2026-11-29: 312 IP-less leads in 40 min).
      const clientInfo = await AuthRepository.requestClientInfo();
      if (clientInfo) {
        const leadId = await createAnonymousLead(clientInfo, locale, logger);
        logger.debug("Created public lead from request", { leadId });
        return leadId;
      }

      // No request context (or neither IP nor user agent): the reuse query in
      // createAnonymousLead would then match ANY recent guest, so keep a bare,
      // separate lead.
      const { language, country } = getLanguageAndCountryFromLocale(locale);
      const [insertedPublicLead] = await db
        .insert(leads)
        .values({
          email: null,
          businessName: "",
          status: LeadStatus.NEW,
          source: LeadSource.WEBSITE,
          country,
          language,
        })
        .returning({ id: leads.id });
      const newPublicLeadId = insertedPublicLead?.id;

      if (!newPublicLeadId) {
        logger.error("Failed to retrieve new public lead id after insert");
        const { t: tErr } = scopedTranslation.scopedT(locale);
        throwErrorResponse(
          tErr("errors.failed_to_create_lead"),
          ErrorResponseTypes.INTERNAL_ERROR,
        );
      }

      logger.debug("Created public lead", { leadId: newPublicLeadId });
      return newPublicLeadId;
    } catch (error) {
      logger.error("Error getting public lead ID", parseError(error));
      const { t } = scopedTranslation.scopedT(locale);
      throwErrorResponse(
        t("errors.failed_to_create_lead"),
        ErrorResponseTypes.INTERNAL_ERROR,
      );
    }
  }

  /**
   * Authenticate user with role checking
   * @param userId - User ID
   * @param leadId - Lead ID
   * @param requiredRoles - Required roles
   * @param logger - Logger for debugging
   * @returns Authenticated user or public user
   */
  private static async getAuthenticatedUserInternal<
    TRoles extends readonly UserRoleValue[],
  >(
    userId: string,
    leadId: string,
    requiredRoles: TRoles,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<InferUserType<TRoles>> {
    // Filter to get only actual permission roles (not platform markers)
    const permissionRoles = filterUserPermissionRoles(requiredRoles);

    // If no permission roles after filtering, allow any authenticated user
    if (permissionRoles.length === 0) {
      logger.debug(
        "No permission roles required (only platform markers), allowing authenticated user",
        {
          userId,
          leadId,
          originalRoles: [...requiredRoles] as string[],
        },
      );
      const userRoles = await AuthRepository.getUserRolesInternal(
        userId,
        requiredRoles,
        logger,
        locale,
      );
      return AuthRepository.createPrivateUser(
        userId,
        leadId,
        filterUserPermissionRoles(userRoles),
      ) as InferUserType<TRoles>;
    }

    // Check if endpoint only allows PUBLIC role (no authenticated users allowed)
    const onlyPublicAllowed =
      permissionRoles.length === 1 &&
      permissionRoles.includes(UserPermissionRole.PUBLIC);

    if (onlyPublicAllowed) {
      // Endpoint only allows public users - authenticated users should not access this
      logger.debug(
        "Endpoint only allows PUBLIC role, rejecting authenticated user",
        {
          userId,
          leadId,
          requiredRoles: [...permissionRoles] as string[],
        },
      );
      return AuthRepository.createPublicUser<TRoles>(leadId);
    }

    // Get user roles from database
    const userRoles = await AuthRepository.getUserRolesInternal(
      userId,
      requiredRoles,
      logger,
      locale,
    );

    // Customer role is allowed for any authenticated user
    if (permissionRoles.includes(UserPermissionRole.CUSTOMER)) {
      return AuthRepository.createPrivateUser(
        userId,
        leadId,
        filterUserPermissionRoles(userRoles),
      ) as InferUserType<TRoles>;
    }

    // For other roles (ADMIN, etc.), check the user's roles
    try {
      const userRolesResponse = await UserRolesRepository.findByUserId(
        userId,
        logger,
        locale,
      );
      if (!userRolesResponse.success) {
        // If we can't get user roles, but the user is authenticated,
        // treat them as a CUSTOMER (all authenticated users have CUSTOMER role)
        logger.warn("Failed to get user roles, defaulting to CUSTOMER", {
          userId,
          leadId,
        });
        // If CUSTOMER role is in permission roles, return authenticated user
        if (permissionRoles.includes(UserPermissionRole.CUSTOMER)) {
          return AuthRepository.createPrivateUser(
            userId,
            leadId,
            filterUserPermissionRoles(userRoles),
          ) as InferUserType<TRoles>;
        }
        // If PUBLIC role is in permission roles (mixed with other roles), return authenticated user
        // (authenticated users can access PUBLIC endpoints when mixed with other roles)
        if (permissionRoles.includes(UserPermissionRole.PUBLIC)) {
          return AuthRepository.createPrivateUser(
            userId,
            leadId,
            filterUserPermissionRoles(userRoles),
          ) as InferUserType<TRoles>;
        }
        // Otherwise, user doesn't have required roles
        logger.debug("User does not have required permission roles", {
          translationKey: "debug.userDoesNotHaveRequiredRoles",
          userId,
          leadId,
          requiredRoles: permissionRoles.join(", "),
        });
        return AuthRepository.createPublicUser<TRoles>(leadId);
      }

      // Check for required roles
      const hasRequiredRole = userRolesResponse.data.some((r) =>
        permissionRoles.some((requiredRole) => r.role === requiredRole),
      );

      if (hasRequiredRole) {
        return AuthRepository.createPrivateUser(
          userId,
          leadId,
          filterUserPermissionRoles(userRoles),
        ) as InferUserType<TRoles>;
      }

      // User doesn't have required roles
      // If CUSTOMER role is in permission roles, we already handled it above
      // If PUBLIC role is in permission roles (mixed with other roles), the user is still authenticated
      // so we should return the authenticated user, not downgrade to public
      if (permissionRoles.includes(UserPermissionRole.PUBLIC)) {
        // User is authenticated but doesn't have the specific role
        // However, since PUBLIC is allowed (mixed with other roles), we can return the authenticated user
        // as they have at least CUSTOMER role (all authenticated users have CUSTOMER)
        return AuthRepository.createPrivateUser(
          userId,
          leadId,
          filterUserPermissionRoles(userRoles),
        ) as InferUserType<TRoles>;
      }

      // User doesn't have required roles and PUBLIC is not allowed
      logger.debug("User does not have required permission roles", {
        translationKey: "debug.userDoesNotHaveRequiredRoles",
        userId,
        leadId,
        requiredRoles: permissionRoles.join(", "),
        userRoles: userRolesResponse.data.map((r) => r.role).join(", "),
      });
      return AuthRepository.createPublicUser<TRoles>(leadId);
    } catch (error) {
      logger.error("Error checking user authentication", {
        translationKey: "debug.errorCheckingUserAuth",
        error: parseError(error).message,
        userId,
        leadId,
      });
      // If there's an error but PUBLIC is allowed (mixed with other roles), return authenticated user
      if (permissionRoles.includes(UserPermissionRole.PUBLIC)) {
        // Fetch roles for error case
        const errorUserRoles = await AuthRepository.getUserRolesInternal(
          userId,
          requiredRoles,
          logger,
          locale,
        );
        return AuthRepository.createPrivateUser(
          userId,
          leadId,
          filterUserPermissionRoles(errorUserRoles),
        ) as InferUserType<TRoles>;
      }
      // Otherwise, return public user (will be rejected by endpoint handler)
      return AuthRepository.createPublicUser<TRoles>(leadId);
    }
  }

  /**
   * Sign a JWT token
   * @param payload - The payload to sign
   * @param logger - Logger for debugging
   * @returns ResponseType with the signed token
   */
  static async signJwt(
    payload: JwtPrivatePayloadType,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<string>> {
    try {
      const token = await new SignJWT(payload)
        .setJti(crypto.randomUUID())
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime(`${AUTH_TOKEN_COOKIE_MAX_AGE_SECONDS}s`)
        .sign(AuthRepository.SECRET_KEY);

      return success(token);
    } catch (error) {
      logger.error("Error signing JWT token", parseError(error));
      const { t } = scopedTranslation.scopedT(locale);
      return fail({
        message: t("errors.jwt_signing_failed", {
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Verify a JWT token
   * Implements BaseAuthHandler.verifyToken
   */
  static async verifyJwt(
    token: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<JwtPrivatePayloadType>> {
    try {
      // Verify the token
      const { payload } = await jwtVerify<JwtPrivatePayloadType>(
        token,
        AuthRepository.SECRET_KEY,
      );

      // Validate the payload structure
      if (!payload.id || typeof payload.id !== "string") {
        logger.debug("Invalid JWT token payload structure");
        const { t } = scopedTranslation.scopedT(locale);
        return fail({
          message: t("errors.invalid_token_signature"),
          errorType: ErrorResponseTypes.UNAUTHORIZED,
        });
      }

      // Validate leadId is present
      if (!payload.leadId || typeof payload.leadId !== "string") {
        logger.debug("Invalid JWT token payload structure");
        const { t } = scopedTranslation.scopedT(locale);
        return fail({
          message: t("errors.invalid_token_signature"),
          errorType: ErrorResponseTypes.UNAUTHORIZED,
        });
      }

      // Validate roles are present
      if (!payload.roles || !Array.isArray(payload.roles)) {
        logger.debug("Invalid JWT token payload structure");
        const { t } = scopedTranslation.scopedT(locale);
        return fail({
          message: t("errors.invalid_token_signature"),
          errorType: ErrorResponseTypes.UNAUTHORIZED,
        });
      }

      return success({
        isPublic: false,
        id: payload.id,
        leadId: payload.leadId,
        roles: payload.roles,
      });
    } catch (error) {
      logger.debug("Error verifying JWT token", {
        error: parseError(error),
      });
      const { t } = scopedTranslation.scopedT(locale);
      return fail({
        message: t("errors.invalid_token_signature_detail", {
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.UNAUTHORIZED,
      });
    }
  }

  /**
   * Authenticate user from context
   * Contains all authentication business logic
   * Platform handlers only provide storage access
   */
  /**
   * Extract the leadId suffix from a Bearer token string.
   * Format: "<jwtToken>####<leadId>" or "####<leadId>" (public, no JWT).
   * Returns undefined if no suffix present (cookie-based callers).
   */
  private static extractBearerLeadId(
    rawBearer: string | undefined,
  ): string | undefined {
    if (!rawBearer) {
      return undefined;
    }
    const sepIdx = rawBearer.indexOf(BEARER_LEAD_ID_SEPARATOR);
    if (sepIdx === -1) {
      return undefined;
    }
    const leadId = rawBearer.slice(sepIdx + BEARER_LEAD_ID_SEPARATOR.length);
    return leadId || undefined;
  }

  private static async authenticate(
    context: AuthContext,
    logger: EndpointLogger,
  ): Promise<ResponseType<JwtPayloadType>> {
    try {
      // Get platform-specific storage handler
      const authHandler = getPlatformAuthHandler(context.platform);

      // If JWT payload provided directly (e.g., from CLI), use it. Only an OWN
      // property counts: an inherited one (polluted Object.prototype) would let
      // a request impersonate any user id with that user's real DB roles.
      const providedPayload = Object.hasOwn(context, "jwtPayload")
        ? context.jwtPayload
        : undefined;
      if (providedPayload !== undefined) {
        const trusted = parseTrustedJwtPayload(providedPayload);
        if (!trusted.ok) {
          logger.error("Refused malformed provided JWT payload", {
            platform: context.platform,
            reason: trusted.reason,
          });
          const { t } = scopedTranslation.scopedT(context.locale);
          return fail({
            message: t("errors.session_retrieval_failed"),
            errorType: ErrorResponseTypes.UNAUTHORIZED,
          });
        }
        logger.debug("Using provided JWT payload");
        return success(trusted.payload);
      }

      // API-key surface (/api/<locale>/v1/*): keys authenticate here and
      // nowhere else. Resolved before JWT/cookie handling.
      if (
        context.request &&
        V1_API_PATH_REGEX.test(new URL(context.request.url).pathname)
      ) {
        const { ApiKeyAuth } = await import("@/api-keys/auth");
        const keyAuth = await ApiKeyAuth.authenticateRequest(
          context.request,
          context.locale,
          logger,
        );
        if (keyAuth) {
          return keyAuth;
        }
      }

      // Extract leadId from Bearer suffix before getStoredAuthToken strips it.
      // "Authorization: Bearer <jwt>####<leadId>" or "Bearer ####<leadId>"
      const rawBearer = context.request?.headers.get("authorization")?.slice(7); // after "Bearer "
      const bearerLeadId = AuthRepository.extractBearerLeadId(rawBearer);

      // Get token from platform-specific storage
      const token = await authHandler.getStoredAuthToken(context, logger);

      if (!token) {
        if (isCliPlatform(context.platform)) {
          // Try CLI email auth if no token (works for both CLI and CLI_PACKAGE)
          const cliEmail = identityEnv.VIBE_ADMIN_USER_EMAIL;
          if (cliEmail) {
            logger.debug("Attempting CLI email authentication");
            return await AuthRepository.authenticateUserByEmail(
              cliEmail,
              context.locale,
              logger,
            );
          }
        }

        if (coreEnv.NEXT_PUBLIC_VIBE_MODE === VibeMode.AGENT) {
          // Agent mode: auto-login as admin user on web when no session exists
          const adminEmail = identityEnv.VIBE_ADMIN_USER_EMAIL;
          if (adminEmail) {
            logger.debug("Agent mode: auto-login as admin user");
            return await AuthRepository.authenticateUserByEmail(
              adminEmail,
              context.locale,
              logger,
            );
          }
        }

        // Fall back to public user
        const { leadId, shouldUpdateCookie } =
          await AuthRepository.getLeadIdFromDb(
            undefined,
            context.locale,
            logger,
            context.platform,
            bearerLeadId,
          );
        if (shouldUpdateCookie && leadId) {
          await AuthRepository.updateLeadIdCookieIfPossible(
            leadId,
            context.platform,
            logger,
          );
        }
        return success(AuthRepository.createPublicUser(leadId || ""));
      }

      // Verify token
      const verifyResult = await AuthRepository.verifyJwt(
        token,
        logger,
        context.locale,
      );
      if (!verifyResult.success) {
        logger.debug(
          "Token verification failed - returning public user without clearing cookies",
        );
        // NEVER clear cookies on verification failure
        // Let tokens expire naturally to prevent losing sessions on temporary issues
        const { leadId, shouldUpdateCookie } =
          await AuthRepository.getLeadIdFromDb(
            undefined,
            context.locale,
            logger,
            context.platform,
          );
        if (shouldUpdateCookie && leadId) {
          await AuthRepository.updateLeadIdCookieIfPossible(
            leadId,
            context.platform,
            logger,
          );
        }
        return success(AuthRepository.createPublicUser(leadId || ""));
      }

      if (
        context.platform === Platform.NEXT_PAGE ||
        context.platform === Platform.NEXT_API
      ) {
        const sessionState = await AuthRepository.validateWebSession(
          token,
          verifyResult.data.id,
          logger,
          context.locale,
        );
        if (sessionState !== "valid") {
          logger.debug("Session validation failed - returning public user", {
            sessionState,
            userId: verifyResult.data.id,
            platform: context.platform,
          });
          // Only API handlers can write cookies. Keep the cookie on a DB
          // failure and leave bearer credentials to the caller that owns them.
          if (
            sessionState === "invalid" &&
            context.platform === Platform.NEXT_API &&
            context.request?.cookies.get(AUTH_TOKEN_COOKIE_NAME)?.value ===
              token &&
            !context.request.headers.has("authorization")
          ) {
            await authHandler.clearAuthToken(logger, context.locale);
          }
          const { leadId, shouldUpdateCookie } =
            await AuthRepository.getLeadIdFromDb(
              undefined,
              context.locale,
              logger,
              context.platform,
            );
          if (shouldUpdateCookie && leadId) {
            await AuthRepository.updateLeadIdCookieIfPossible(
              leadId,
              context.platform,
              logger,
            );
          }
          return success(AuthRepository.createPublicUser(leadId || ""));
        }
      }

      // For public users, return directly (no roles to fetch)
      if (verifyResult.data.isPublic) {
        if ((await validateLeadIdExists(verifyResult.data.leadId)) !== false) {
          return success(verifyResult.data);
        }
        // Lead behind the public token is gone: mint a live one (same path
        // as a stale cookie) instead of handing out a dangling FK.
        const { leadId, shouldUpdateCookie } =
          await AuthRepository.getLeadIdFromDb(
            undefined,
            context.locale,
            logger,
            context.platform,
          );
        if (shouldUpdateCookie && leadId) {
          await AuthRepository.updateLeadIdCookieIfPossible(
            leadId,
            context.platform,
            logger,
          );
        }
        return success(AuthRepository.createPublicUser(leadId || ""));
      }

      // A suspended (banned) or deactivated account loses every live token
      // at once, on every platform: its requests run as a guest.
      if (await isAccountSuspended(verifyResult.data.id)) {
        logger.debug("Suspended account token - treating as public", {
          userId: verifyResult.data.id,
        });
        const { leadId } = await AuthRepository.getLeadIdFromDb(
          undefined,
          context.locale,
          logger,
          context.platform,
        );
        return success(AuthRepository.createPublicUser(leadId || ""));
      }

      // For authenticated users, always refetch roles from database
      // Never trust roles from JWT/cookies - they may be stale
      const userRolesResponse = await UserRolesRepository.findByUserId(
        verifyResult.data.id,
        logger,
        context.locale,
      );
      const roles = userRolesResponse.success
        ? userRolesResponse.data.map((r) => r.role)
        : [UserPermissionRole.CUSTOMER];

      // The JWT's leadId is frozen at login; the lead can be gone since (DB
      // reset, admin delete). Every lead-FK insert (newsletter, credits,
      // consent) would then 500 on a foreign-key violation, so resolve a live
      // lead here, once, for every caller.
      const leadId = await AuthRepository.resolveLiveUserLeadId(
        verifyResult.data.id,
        verifyResult.data.leadId,
        context.locale,
        logger,
      );

      // Construct JWT payload with fresh roles from database
      const payload: JwtPrivatePayloadType = {
        isPublic: false,
        id: verifyResult.data.id,
        leadId,
        roles,
      };

      return success(payload);
    } catch (error) {
      logger.error("Authentication failed", parseError(error));
      const { leadId, shouldUpdateCookie } =
        await AuthRepository.getLeadIdFromDb(
          undefined,
          context.locale,
          logger,
          context.platform,
        );
      if (shouldUpdateCookie && leadId) {
        await AuthRepository.updateLeadIdCookieIfPossible(
          leadId,
          context.platform,
          logger,
        );
      }
      return success(AuthRepository.createPublicUser(leadId || ""));
    }
  }

  /**
   * Validate web session against database
   */
  private static async validateWebSession(
    token: string,
    userId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<"valid" | "invalid" | "unavailable"> {
    try {
      const { t: sessionT } = sessionScopedTranslation.scopedT(locale);
      const sessionResult = await SessionRepository.findByToken(
        token,
        sessionT,
      );
      if (!sessionResult.success) {
        return sessionResult.errorType.errorKey ===
          ErrorResponseTypes.NOT_FOUND.errorKey
          ? "invalid"
          : "unavailable";
      }

      const session = sessionResult.data;
      if (session.userId !== userId) {
        return "invalid";
      }

      // Auto-extend session when within 25% of remaining lifetime.
      // Keeps old short-lived sessions alive as long as they're actively used.
      const now = new Date();
      const totalLifetime =
        session.expiresAt.getTime() - session.createdAt.getTime();
      const remaining = session.expiresAt.getTime() - now.getTime();
      if (remaining < totalLifetime * 0.25 && totalLifetime > 0) {
        const newExpiry = new Date(
          now.getTime() + AUTH_TOKEN_COOKIE_MAX_AGE_SECONDS * 1000,
        );
        void SessionRepository.extendSession(token, newExpiry, sessionT);
        logger.debug("Session auto-extended", {
          userId,
          newExpiry: newExpiry.toISOString(),
        });
      }

      return "valid";
    } catch (error) {
      logger.error("Session validation failed", parseError(error));
      return "unavailable";
    }
  }

  /**
   * Get authenticated user with role checking (platform-aware) - generic return type
   */
  static async getAuthMinimalUser<TRoles extends readonly UserRoleValue[]>(
    roles: TRoles,
    context: AuthContext,
    logger: EndpointLogger,
  ): Promise<InferUserType<TRoles>> {
    // Middleware marks public documents (DB outage fallback or verified
    // search/social crawlers) that should render without a lead.
    // Resolve the public context without guest identity lookup or creation.
    if (
      context.platform === Platform.NEXT_PAGE &&
      ((await isDegradedPublicDocument()) ||
        (await isVerifiedCrawlerDocument()))
    ) {
      if (roles.includes(UserRole.PUBLIC)) {
        return AuthRepository.createPublicUser<TRoles>("");
      }
      const { t } = scopedTranslation.scopedT(context.locale);
      return throwErrorResponse(
        t("errors.publicUserNotAllowed"),
        ErrorResponseTypes.UNAUTHORIZED,
      );
    }

    // Extract leadId suffix from Bearer header once - used in all fallback paths.
    const rawBearer = context.request?.headers.get("authorization")?.slice(7);
    const bearerLeadId = AuthRepository.extractBearerLeadId(rawBearer);

    try {
      const authResult = await AuthRepository.authenticate(context, logger);

      if (!authResult.success) {
        logger.error("Platform authentication failed", {
          platform: context.platform,
          error: authResult.message,
        });
        const { leadId, shouldUpdateCookie } =
          await AuthRepository.getLeadIdFromDb(
            undefined,
            context.locale,
            logger,
            context.platform,
            bearerLeadId,
          );
        if (!leadId) {
          logger.error("Failed to get lead ID for public user");
          const { t } = scopedTranslation.scopedT(context.locale);
          return throwErrorResponse(
            t("errors.session_retrieval_failed"),
            ErrorResponseTypes.INTERNAL_ERROR,
          );
        }
        if (shouldUpdateCookie) {
          await AuthRepository.updateLeadIdCookieIfPossible(
            leadId,
            context.platform,
            logger,
          );
        }
        return AuthRepository.createPublicUser<TRoles>(leadId);
      }

      const jwtPayload = authResult.data;

      // If public user, return immediately if PUBLIC role is allowed
      if (jwtPayload.isPublic) {
        if (roles.includes(UserRole.PUBLIC)) {
          return jwtPayload as InferUserType<TRoles>;
        }
        logger.debug("Public user not allowed for this endpoint", {
          roles: JSON.stringify(roles),
        });
        const { t } = scopedTranslation.scopedT(context.locale);
        return throwErrorResponse(
          t("errors.publicUserNotAllowed"),
          ErrorResponseTypes.UNAUTHORIZED,
        );
      }

      // Authenticate with payload for private users
      return await AuthRepository.authenticateWithPayload<TRoles>(
        jwtPayload,
        roles,
        context.locale,
        logger,
      );
    } catch (error) {
      logger.debug("debug.errorInUnifiedGetAuthMinimalUser", parseError(error));
      const { leadId, shouldUpdateCookie } =
        await AuthRepository.getLeadIdFromDb(
          undefined,
          context.locale,
          logger,
          context.platform,
          bearerLeadId,
        );
      if (!leadId) {
        logger.error("Failed to get lead ID for public user");
        const { t } = scopedTranslation.scopedT(context.locale);
        return throwErrorResponse(
          t("errors.session_retrieval_failed"),
          ErrorResponseTypes.INTERNAL_ERROR,
        );
      }
      if (shouldUpdateCookie) {
        await AuthRepository.updateLeadIdCookieIfPossible(
          leadId,
          context.platform,
          logger,
        );
      }
      return AuthRepository.createPublicUser<TRoles>(leadId);
    }
  }

  /**
   * Authenticate user with JWT payload directly
   * Used when CLI provides a pre-validated JWT payload
   * @param jwtPayload - Pre-validated JWT payload
   * @param roles - Required roles
   * @param locale - Locale for lead creation
   * @param logger - Logger for debugging
   * @returns Authenticated user
   */
  private static async authenticateWithPayload<
    TRoles extends readonly UserRoleValue[],
  >(
    jwtPayload: JwtPrivatePayloadType,
    roles: TRoles,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<InferUserType<TRoles>> {
    try {
      logger.debug("Authenticating user with payload", {
        userId: jwtPayload.id,
        isPublic: jwtPayload.isPublic,
        leadId: jwtPayload.leadId,
      });

      // This method is only called for private users (isPublic: false)
      // If somehow a public user reaches here, it's an error
      if (jwtPayload.isPublic || !jwtPayload.id) {
        logger.error("Public user in private auth method", {
          isPublic: jwtPayload.isPublic,
          hasId: !!jwtPayload.id,
        });
        // Use leadId from payload (always present)
        return AuthRepository.createPublicUser<TRoles>(jwtPayload.leadId);
      }

      // Use leadId from payload (always present)
      const leadId = jwtPayload.leadId;

      // TypeScript narrowing: we've already checked !jwtPayload.id above
      const userId = jwtPayload.id;
      if (!userId) {
        // This should never happen due to check above, but satisfies TypeScript
        return AuthRepository.createPublicUser<TRoles>(leadId);
      }

      // Use internal method to check authentication with roles
      return await AuthRepository.getAuthenticatedUserInternal(
        userId,
        leadId,
        roles,
        logger,
        locale,
      );
    } catch (error) {
      logger.error(
        "debug.errorAuthenticatingCliUserWithPayload",
        parseError(error),
      );
      const leadId = await AuthRepository.getLeadIdForPublicUser(
        locale,
        logger,
      );
      if (!leadId) {
        // Try to use leadId from payload as last resort
        if (jwtPayload.leadId) {
          logger.warn("Using leadId from JWT payload as fallback", {
            leadId: jwtPayload.leadId,
          });
          return AuthRepository.createPublicUser<TRoles>(jwtPayload.leadId);
        }
        logger.error(
          "Failed to create public lead and no payload leadId available",
        );
        const { t } = scopedTranslation.scopedT(locale);

        return throwErrorResponse(
          t("errors.session_retrieval_failed"),
          ErrorResponseTypes.INTERNAL_ERROR,
        );
      }
      return AuthRepository.createPublicUser<TRoles>(leadId);
    }
  }

  /**
   * Store authentication token using platform-specific handler
   * Automatically detects platform from request context
   * @param rememberMe - If true, session cookie lasts 30 days; if false, session-only (browser session)
   */
  static async storeAuthTokenForPlatform(
    token: string,
    userId: string,
    leadId: string,
    platform: Platform,
    logger: EndpointLogger,
    locale: CountryLanguage,
    rememberMe = true, // Default to true (30 days)
  ): Promise<ResponseType<void>> {
    try {
      logger.debug("Storing auth token for platform", {
        platform,
        userId,
        rememberMe,
      });

      // Get platform-specific handler
      const handler = getPlatformAuthHandler(platform);

      // Delegate to platform handler
      return await handler.storeAuthToken(
        token,
        userId,
        leadId,
        logger,
        locale,
        rememberMe,
      );
    } catch (error) {
      logger.error("Error storing auth token for platform", parseError(error));
      const { t } = scopedTranslation.scopedT(locale);
      return fail({
        message: t("errors.cookie_set_failed", {
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Clear authentication token using platform-specific handler
   */
  static async clearAuthTokenForPlatform(
    platform: Platform,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<void>> {
    try {
      logger.debug("Clearing auth token for platform", { platform });

      // Get platform-specific handler
      const handler = getPlatformAuthHandler(platform);

      // Delegate to platform handler
      return await handler.clearAuthToken(logger, locale);
    } catch (error) {
      logger.error("Error clearing auth token for platform", parseError(error));
      const { t } = scopedTranslation.scopedT(locale);
      return fail({
        message: t("errors.cookie_clear_failed", {
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Create CLI token
   */
  static async createCliToken(
    userId: string,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<ResponseType<string>> {
    try {
      const leadIdResult = await LeadAuthRepository.getAuthenticatedUserLeadId(
        userId,
        undefined,
        locale,
        logger,
      );

      // Fetch user roles from DB to include in JWT
      const rolesResult = await UserRolesRepository.getUserRoles(
        userId,
        logger,
        locale,
      );

      // Default to CUSTOMER role if roles fetch fails
      const roles = rolesResult.success
        ? rolesResult.data
        : [UserPermissionRole.CUSTOMER];

      if (!rolesResult.success) {
        logger.warn(
          "Failed to fetch user roles for CLI token, using default CUSTOMER role",
          {
            userId,
          },
        );
      }

      const payload: JwtPrivatePayloadType = {
        isPublic: false,
        id: userId,
        leadId: leadIdResult.leadId,
        roles,
      };

      return await AuthRepository.signJwt(payload, logger, locale);
    } catch (error) {
      logger.error("Error creating CLI token", parseError(error));
      const { t } = scopedTranslation.scopedT(locale);
      return fail({
        message: t("errors.jwt_signing_failed", {
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Validate CLI token (stateless)
   */
  /**
   * Safely extract user ID from JWT payload
   * @param payload - The JWT payload to check
   * @returns The user ID if available, null otherwise
   */
  static extractUserId(payload: JwtPrivatePayloadType): string | null {
    if (
      !payload.isPublic &&
      "id" in payload &&
      typeof payload.id === "string"
    ) {
      return payload.id;
    }
    return null;
  }

  /**
   * Authenticate user by email (for CLI authentication)
   * Moved from CLI handler to enforce repository-first architecture
   */
  static async authenticateUserByEmail(
    email: string,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<ResponseType<JwtPrivatePayloadType>> {
    try {
      logger.debug(`Authenticating user by email (email: ${email})`);

      const userResult = await UserRepository.getUserByEmail(
        email,
        UserDetailLevel.COMPLETE,
        locale,
        logger,
      );

      if (!userResult.success) {
        if (
          userResult.errorType.errorKey !==
          ErrorResponseTypes.NOT_FOUND.errorKey
        ) {
          return userResult;
        }
        logger.debug("User not found in database", { email });
        const { t } = scopedTranslation.scopedT(locale);
        return fail({
          message: t("errors.user_not_authenticated", { email }),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }

      const user = userResult.data;
      const { leadId } = await AuthRepository.getLeadIdFromDb(
        user.id,
        locale,
        logger,
        undefined,
      );

      if (!leadId) {
        logger.error("Failed to get lead ID for user", { userId: user.id });
        const { t } = scopedTranslation.scopedT(locale);
        return fail({
          message: t("errors.session_retrieval_failed"),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }

      // Fetch user roles
      const userRolesResponse = await UserRolesRepository.findByUserId(
        user.id,
        logger,
        locale,
      );
      const roles = userRolesResponse.success
        ? userRolesResponse.data.map((r) => r.role)
        : [UserPermissionRole.CUSTOMER];

      return success({
        isPublic: false,
        id: user.id,
        leadId,
        roles,
      });
    } catch (error) {
      const parsedError = parseError(error);
      logger.error("Error authenticating by email", parsedError);
      const { t } = scopedTranslation.scopedT(locale);
      return fail({
        message: t("errors.authentication_failed", {
          error: parsedError.message,
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}

// Type for native repository type checking
export type AuthRepositoryType = Pick<
  typeof AuthRepository,
  keyof typeof AuthRepository
>;
