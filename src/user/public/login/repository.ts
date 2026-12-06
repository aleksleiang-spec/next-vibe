/**
 * Login repository implementation
 * Handles user authentication
 */
import "server-only";

import { and, count, desc, eq, gt, isNull, or } from "drizzle-orm";
import { type CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { ResponseType } from "next-vibe/core/route/response.schema";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import { verifyPassword } from "next-vibe/identity/auth/password";
import { AuthRepository } from "next-vibe/identity/auth/repository";
import type {
  JwtPrivatePayloadType,
  JWTPublicPayloadType,
} from "next-vibe/identity/auth/types";
import {
  DEFAULT_ADMIN_EMAIL,
  isDefaultAdminPassword,
} from "next-vibe/identity/default-admin-password";
import { identityEnv } from "next-vibe/identity/env";
import type { LeadsT } from "next-vibe/identity/lead/i18n";
import { scopedTranslation as leadsScopedTranslation } from "next-vibe/identity/lead/i18n";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { UserRolesRepository } from "next-vibe/identity/roles/repository";
import { SessionRepository } from "next-vibe/identity/session/repository";
import { canUseSetupBootstrap } from "next-vibe/identity/setup-state";
import { loginAttempts, users } from "next-vibe/identity/user/db";
import { UserDetailLevel } from "next-vibe/identity/user/enum";
import { UserRepository } from "next-vibe/identity/user/repository";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import {
  markHttpRefusalReported,
  withHttpFailureSource,
} from "next-vibe/logger/security-event";
import type { EndpointLogger } from "next-vibe/logger/types";
import { Platform } from "next-vibe/platforms/platforms";
import type { NextRequest } from "next-vibe/ui/lib/request";

import { AUTH_TOKEN_COOKIE_MAX_AGE_SECONDS } from "@/env/constants";

import { scopedTranslation as creditsScopedTranslation } from "../../../credits/i18n";
import { pendingSignups } from "../signup/db";
import { scopedTranslation as signupTranslation } from "../signup/i18n";
import { issueSignupChallenge, pendingStatus } from "../signup/pending";
import {
  claimAccountCode,
  requestAccountChallenge,
} from "../verify-email/account-challenge";
import { scopedTranslation as verifyTranslation } from "../verify-email/i18n";
import { VerifyEmailRepository } from "../verify-email/repository";
import type {
  LoginPostRequestOutput,
  LoginPostResponseOutput,
} from "./definition";
import type { LoginT, LoginTranslationKey } from "./i18n";
import { scopedTranslation } from "./i18n";
import type {
  LoginOptionsGetRequestOutput,
  LoginOptionsGetResponseOutput,
} from "./options/definition";

export interface LoginOptions {
  allowPasswordAuth: boolean;
  allowSocialAuth: boolean;
  maxAttempts: number;
  requireTwoFactor: boolean;
  socialProviders: Array<{
    enabled: boolean;
    name: LoginTranslationKey;
    providers: string[];
  }>;
}

/**
 * Login repository implementation
 */
export class LoginRepository {
  /**
   * DB-backed rate limiting constants.
   * An account is locked when MAX_FAILED_ATTEMPTS failures exist within WINDOW_MS.
   */
  private static readonly MAX_FAILED_ATTEMPTS = 5;
  private static readonly WINDOW_MS = 15 * 60 * 1000; // 15 minutes

  /**
   * A pre-computed Argon2id hash of a random placeholder used to normalise
   * timing for non-existent email lookups (prevents user-enumeration via timing).
   * Generated once; value is never compared to real user data.
   */
  private static dummyHash: string | null = null;
  private static async getDummyHash(): Promise<string> {
    if (!LoginRepository.dummyHash) {
      const { hashPassword } = await import("next-vibe/identity/auth/password");
      LoginRepository.dummyHash = await hashPassword(
        "__dummy_constant_time_placeholder__",
      );
    }
    return LoginRepository.dummyHash;
  }
  /**
   * Login a user with email and password
   * @param email - User email
   * @param password - User password
   * @param rememberMe - Whether to extend session duration
   * @param leadId - Lead ID for tracking conversion
   * @param logger - Logger instance for debugging and monitoring
   * @returns Login response with user session
   */
  static async login(
    data: LoginPostRequestOutput,
    user: JWTPublicPayloadType,
    locale: CountryLanguage,
    request: NextRequest | undefined,
    logger: EndpointLogger,
    platform: Platform,
    t: LoginT,
    deliver?: Parameters<typeof requestAccountChallenge>[4],
  ): Promise<ResponseType<LoginPostResponseOutput>> {
    // Extract data from request
    const { email, password, rememberMe } = data;
    const leadsT = leadsScopedTranslation.scopedT(locale).t;

    // Get leadId from user prop (JWT payload) - must be present
    const leadId = user.leadId;
    if (!leadId) {
      return withHttpFailureSource(
        logger,
        fail({
          message: t("errors.invalid_credentials"),
          errorType: ErrorResponseTypes.FORBIDDEN,
        }),
        "handler-result",
        "login-missing-lead",
      );
    }

    // Get client IP for security monitoring from request headers
    // In CLI context, request may be undefined
    const ipAddress = request
      ? request.headers.get("x-forwarded-for") ||
        request.headers.get("x-real-ip") ||
        "unknown"
      : "cli";
    try {
      logger.debug("Login attempt", { email });

      // DB-backed rate limiting - safe across restarts and load-balanced instances
      const isLocked = await this.isAccountLockedDb(email, ipAddress);
      if (isLocked) {
        logger.debug("Login failed: Account locked", { email });
        await this.recordAttemptDb(email, ipAddress, false, true);
        return withHttpFailureSource(
          logger,
          fail({
            message: t("errors.account_locked"),
            errorType: ErrorResponseTypes.FORBIDDEN,
          }),
          "handler-result",
          "login-account-locked",
        );
      }

      // Fetch user + password hash in one query.
      // We intentionally do this BEFORE checking user existence so that
      // the Argon2 verification below always runs - preventing timing-based
      // user enumeration (non-existent users get a dummy hash and take the
      // same ~500ms as real users with a wrong password).
      const userRow = await db
        .select({
          password: users.password,
          id: users.id,
          emailVerified: users.emailVerified,
          privateName: users.privateName,
          isBanned: users.isBanned,
          isActive: users.isActive,
          createdAt: users.createdAt,
        })
        .from(users)
        .where(eq(users.email, email))
        .then((rows) => rows[0]);

      const [pending] = userRow
        ? []
        : await db
            .select()
            .from(pendingSignups)
            .where(eq(pendingSignups.email, email))
            .orderBy(
              desc(eq(pendingSignups.leadId, leadId)),
              desc(pendingSignups.sentAt),
            )
            .limit(1);
      const storedHash =
        userRow?.password ??
        pending?.passwordHash ??
        (await LoginRepository.getDummyHash());

      // Always run Argon2 - constant-time regardless of whether user exists
      const matchesPassword = await verifyPassword(password, storedHash);
      const isBootstrap =
        email === DEFAULT_ADMIN_EMAIL && isDefaultAdminPassword(password);
      const isPasswordValid =
        matchesPassword &&
        (!isBootstrap || canUseSetupBootstrap(identityEnv, email, password));

      if (!userRow && pending && isPasswordValid) {
        const browser =
          request?.headers.get("sec-fetch-site") === "same-origin";
        if (!data.resendPending) {
          const expired = pending.expiresAt.getTime() <= Date.now();
          const mailAccepted =
            !!pending.messageId && !pending.bounced && !pending.deliveryFailed;
          const response = withHttpFailureSource(
            logger,
            fail({
              message: t("errors.pendingEmail"),
              errorType: ErrorResponseTypes.CONFLICT,
            }),
            "handler-result",
            "login-signup-pending",
            {
              expired,
              mailAccepted,
              bounced: pending.bounced,
              deliveryFailed: pending.deliveryFailed,
            },
          );
          if (browser && !expired && mailAccepted) {
            logger.info("Login awaiting signup confirmation", {
              expired,
              mailAccepted,
            });
            markHttpRefusalReported(response);
          }
          return response;
        }
        const signupT = signupTranslation.scopedT(locale).t;
        const issued = await issueSignupChallenge(
          pending,
          pending,
          request?.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
            request?.headers.get("x-real-ip") ||
            null,
          logger,
          signupT,
        );
        // A rotated challenge can be saved even if the mail send failed.
        const mailAccepted =
          issued.success &&
          !!issued.data.messageId &&
          !issued.data.bounced &&
          !issued.data.deliveryFailed;
        const response = withHttpFailureSource(
          logger,
          fail({
            message: issued.success
              ? pendingStatus(issued.data, signupT, "link").message
              : issued.message,
            errorType: ErrorResponseTypes.CONFLICT,
          }),
          "handler-result",
          mailAccepted
            ? "login-signup-pending-link-resent"
            : issued.success
              ? "login-signup-pending-link-delivery-failed"
              : "login-signup-pending-resend-refused",
          { mailAccepted, challengeRotated: issued.success },
        );
        if (browser && mailAccepted) {
          logger.info("Login signup confirmation link resent", {
            mailAccepted,
          });
          markHttpRefusalReported(response);
        }
        return response;
      }
      if (!userRow || !isPasswordValid) {
        logger.debug("Login failed: Invalid credentials", { email });
        const reason =
          matchesPassword && isBootstrap
            ? "setup_bootstrap_disabled"
            : userRow
              ? "wrong_password"
              : pending
                ? "pending_signup_password_mismatch"
                : "no_account";
        // The reply stays generic to prevent account enumeration.
        const credentialEvidence = {
          browserPageRequest:
            request?.headers.get("sec-fetch-site") === "same-origin",
          requestedJson:
            request?.headers.get("accept")?.includes("application/json") ??
            false,
          hasPendingSignup: Boolean(pending),
          pendingLeadMatches: pending ? pending.leadId === leadId : null,
          attemptedResendWithoutPending:
            Boolean(data.resendPending) && !pending,
          pendingSignupExpired: pending
            ? pending.expiresAt.getTime() <= Date.now()
            : null,
          pendingSignupBounced: pending?.bounced ?? null,
          pendingSignupDeliveryFailed: pending?.deliveryFailed ?? null,
          requestedPendingResend: data.resendPending ?? false,
          emailVerified: userRow?.emailVerified ?? null,
          isBanned: userRow?.isBanned ?? null,
          isActive: userRow?.isActive ?? null,
          accountAgeDays: userRow
            ? Math.floor(
                (Date.now() - userRow.createdAt.getTime()) / 86_400_000,
              )
            : null,
          locale,
        };
        const auditRecorded = await this.recordAttemptDb(
          email,
          ipAddress,
          false,
          false,
        );
        const response = withHttpFailureSource(
          logger,
          fail({
            message: t("errors.invalid_credentials"),
            errorType: ErrorResponseTypes.UNAUTHORIZED,
          }),
          "handler-result",
          `login-${reason}`,
          credentialEvidence,
        );
        // The credentials form shows this generic refusal and allows immediate
        // correction, password reset or signup. Keep challenge and bootstrap
        // failures, unverified clients and failed audit writes visible.
        if (
          auditRecorded &&
          platform === Platform.NEXT_API &&
          credentialEvidence.browserPageRequest &&
          credentialEvidence.requestedJson &&
          reason !== "setup_bootstrap_disabled" &&
          !data.resendPending &&
          !data.emailCode &&
          !data.twoFactorCode
        ) {
          logger.info(OperationalOutcome.LOGIN_CREDENTIALS_REFUSED, { reason });
          markHttpRefusalReported(response);
          return response;
        }
        logger.warn("Login failed: invalid credentials", {
          reason,
          loginStage: "password-check",
          platform,
          refusalDetail: { ...credentialEvidence, auditRecorded },
        });
        return response;
      }

      // Suspended (banned) or deactivated accounts never get a session.
      // Checked after the password so it reveals nothing to a guesser.
      if (userRow.isBanned || !userRow.isActive) {
        const suspendedEvidence = {
          browserPageRequest:
            request?.headers.get("sec-fetch-site") === "same-origin",
          requestedJson:
            request?.headers.get("accept")?.includes("application/json") ??
            false,
          isBanned: userRow.isBanned,
          isActive: userRow.isActive,
        };
        const auditRecorded = await this.recordAttemptDb(
          email,
          ipAddress,
          false,
          false,
        );
        const response = withHttpFailureSource(
          logger,
          fail({
            message: t("errors.account_suspended"),
            errorType: ErrorResponseTypes.FORBIDDEN,
          }),
          "handler-result",
          "login-account-suspended",
          suspendedEvidence,
        );
        // Same-origin browser form login attempts for a suspended account are
        // audited in login_attempts and shown localized errors.account_suspended.
        // Keep non-browser/script callers and failed audit writes at warn.
        if (
          auditRecorded &&
          platform === Platform.NEXT_API &&
          suspendedEvidence.browserPageRequest &&
          suspendedEvidence.requestedJson
        ) {
          logger.info(OperationalOutcome.LOGIN_ACCOUNT_SUSPENDED_REFUSED, {
            isBanned: userRow.isBanned,
            isActive: userRow.isActive,
          });
          markHttpRefusalReported(response);
          return response;
        }
        logger.warn("Login refused: account suspended", {
          userId: userRow.id,
          isBanned: userRow.isBanned,
          isActive: userRow.isActive,
          platform,
          refusalDetail: { ...suspendedEvidence, auditRecorded },
        });
        return response;
      }

      if (!userRow.emailVerified) {
        if (!data.emailCode) {
          const issued = await requestAccountChallenge(
            { id: userRow.id, privateName: userRow.privateName, email, leadId },
            data.resendPending ? "resend" : "login",
            locale,
            logger,
            deliver,
          );
          // Keep the email step open on a delivery error or cooldown so that
          // the person can retry explicitly without submitting another password.
          return fail({
            message: issued.success
              ? verifyTranslation
                  .scopedT(locale)
                  .t("accountChallenge.prompt", { email })
              : issued.message,
            errorType: ErrorResponseTypes.EMAIL_CONFIRMATION_REQUIRED,
          });
        }
        const claim = await claimAccountCode(
          userRow.id,
          email,
          data.emailCode,
          locale,
        );
        if (!claim.success) {
          return claim;
        }
        const confirmed = await VerifyEmailRepository.verify(
          claim.data,
          logger,
          verifyTranslation.scopedT(locale).t,
        );
        if (!confirmed.success) {
          return withHttpFailureSource(
            logger,
            confirmed,
            "handler-result",
            "login-email-confirmation-failed",
          );
        }
      }

      // Re-fetch full user object (needed downstream)
      const userResponse = await UserRepository.getUserByEmail(
        email,
        UserDetailLevel.STANDARD,
        locale,
        logger,
      );
      if (
        !userResponse.success ||
        userResponse.data.id !== userRow.id ||
        !userResponse.data.emailVerified
      ) {
        const reason = !userResponse.success
          ? "account-lookup-failed"
          : userResponse.data.id !== userRow.id
            ? "account-id-changed"
            : "email-unverified";
        logger.warn(
          "Login failed: account could not be verified after password check",
          {
            loginStage: "account-reload",
            reason,
            lookupErrorKey: userResponse.success
              ? null
              : userResponse.errorType.errorKey,
            locale,
            platform,
          },
        );
        return withHttpFailureSource(
          logger,
          fail({
            message: t("errors.invalid_credentials"),
            errorType: ErrorResponseTypes.UNAUTHORIZED,
            cause: userResponse.success ? undefined : userResponse,
          }),
          "handler-result",
          `login-${reason}`,
        );
      }

      // Two-factor gate: only users who completed TOTP setup are affected.
      // Everyone else logs in exactly as before. Wrong codes count as failed
      // attempts (same DB-backed lockout as bad passwords).
      const { TwoFactorRepository } =
        await import("../../private/me/two-factor/repository");
      const twoFactor = await TwoFactorRepository.verifyLoginCode(
        userRow.id,
        data.twoFactorCode,
      );
      if (twoFactor.required && !twoFactor.ok) {
        const missing = !data.twoFactorCode || data.twoFactorCode.trim() === "";
        if (!missing) {
          await this.recordAttemptDb(email, ipAddress, false, false);
        }
        logger.debug("Login blocked: two-factor code required/invalid", {
          userId: userRow.id,
          missing,
        });
        return withHttpFailureSource(
          logger,
          fail({
            message: missing
              ? t("errors.two_factor_required")
              : t("errors.invalid_two_factor_code"),
            // The UI keys on errorType. A wrong code stays on step 2 and
            // counts toward lockout.
            errorType: missing
              ? ErrorResponseTypes.TWO_FACTOR_REQUIRED
              : ErrorResponseTypes.UNAUTHORIZED,
          }),
          "handler-result",
          missing ? "login-two-factor-required" : "login-two-factor-invalid",
        );
      }

      // Record successful attempt (clears lock for this email)
      await this.recordAttemptDb(email, ipAddress, true, false);

      // Create session and return user data
      logger.debug("Login successful", {
        userId: userResponse.data.id,
        email,
        rememberMe,
      });
      const sessionResponse = await this.createSessionAndGetUser(
        userResponse.data.id,
        rememberMe,
        locale,
        platform,
        logger,
        user, // Pass entire user object from route handler
        t,
      );
      if (!sessionResponse.success) {
        return sessionResponse;
      }

      // Link leadId to user (always happens during login)
      await this.handleLeadConversion(
        leadId,
        email,
        userResponse.data.id,
        logger,
        leadsT,
      );

      return sessionResponse;
    } catch (error) {
      return fail({
        message: t("errors.auth_error", {
          email,
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Create user session and return user data (private helper method)
   * @param userId - User ID
   * @param rememberMe - Whether to extend session duration
   * @param locale - Locale for lead tracking
   * @param logger - Logger instance
   * @param handlerUser - User object from route handler containing leadId
   * @returns Login response with user session
   */
  private static async createSessionAndGetUser(
    userId: string,
    rememberMe = false,
    locale: CountryLanguage,
    platform: Platform,
    logger: EndpointLogger,
    handlerUser: JWTPublicPayloadType,
    t: LoginT,
  ): Promise<ResponseType<LoginPostResponseOutput>> {
    return await this.createOrRenewSession(
      userId,
      false,
      rememberMe,
      locale,
      platform,
      logger,
      handlerUser,
      t,
    );
  }

  /**
   * Internal method to create or renew session with shared logic
   * @param userId - User ID
   * @param setCookies - Whether to set auth cookies
   * @param isRenewal - Whether this is a session renewal
   * @param rememberMe - Whether to extend session duration
   * @param locale - Locale for lead tracking
   * @param handlerUser - User object from route handler containing leadId
   * @returns Login response with session data
   */
  private static async createOrRenewSession(
    userId: string,
    isRenewal = false,
    rememberMe = false,
    locale: CountryLanguage,
    platform: Platform,
    logger: EndpointLogger,
    handlerUser: JWTPublicPayloadType,
    t: LoginT,
  ): Promise<ResponseType<LoginPostResponseOutput>> {
    try {
      // Create session and get user data
      logger.debug(
        isRenewal ? "Renewing session for user" : "Creating session for user",
        {
          userId,
          isRenewal,
          rememberMe,
        },
      );

      // Get full user data
      const userResponse = await UserRepository.getUserById(
        userId,
        UserDetailLevel.COMPLETE,
        locale,
        logger,
      );
      if (!userResponse.success) {
        return fail({
          message: t("errors.user_not_found", { userId }),
          errorType: ErrorResponseTypes.NOT_FOUND,
          cause: userResponse,
        });
      }

      // Use leadId directly from handler user object
      const leadId = handlerUser.leadId;
      logger.debug("Using leadId from route handler", { leadId });

      // Link the leadId to the user
      // This ensures the userLeads table has the relationship for credit lookups
      const { LeadAuthRepository } =
        await import("next-vibe/identity/lead/device-auth");
      await LeadAuthRepository.linkLeadToUser(leadId, userId, logger);

      // A guest who confirmed the uncensored-model consent before logging in
      // keeps it on the account.
      const { UncensoredConsentRepository } =
        await import("next-vibe/agent/models/uncensored-consent/repository");
      await UncensoredConsentRepository.carryLeadConsentToUser(
        leadId,
        userId,
        logger,
      );

      // Initialize the account wallets from the saved lead link.
      const { CreditRepository } = await import("../../../credits/repository");
      const { t: creditsT } = creditsScopedTranslation.scopedT(locale);
      const mergeResult = await CreditRepository.mergePendingLeadWallets(
        userId,
        logger,
        creditsT,
        locale,
      );
      if (!mergeResult.success) {
        logger.error("Failed to merge lead wallet during login", {
          userId,
          leadId,
          error: mergeResult.message,
        });
      }

      const sessionDurationSeconds = AUTH_TOKEN_COOKIE_MAX_AGE_SECONDS;

      // Fetch user roles from DB to include in JWT
      const rolesResult = await UserRolesRepository.getUserRoles(
        userResponse.data.id,
        logger,
        locale,
      );
      // Default to CUSTOMER role if roles fetch fails
      const roles = rolesResult.success
        ? rolesResult.data
        : [UserPermissionRole.CUSTOMER];

      if (!rolesResult.success) {
        logger.warn(
          "Failed to fetch user roles for JWT, using default CUSTOMER role",
          {
            userId: userResponse.data.id,
          },
        );
      }

      // Create JWT payload with proper structure including leadId and roles
      const tokenPayload: JwtPrivatePayloadType = {
        id: userResponse.data.id,
        leadId: leadId,
        isPublic: false as const,
        roles,
      };

      // Sign JWT token
      const tokenResponse = await AuthRepository.signJwt(
        tokenPayload,
        logger,
        locale,
      );
      if (!tokenResponse.success) {
        return tokenResponse;
      }

      const expiresAt = new Date(Date.now() + sessionDurationSeconds * 1000);

      // Create a session in the database
      const sessionData = {
        userId,
        token: tokenResponse.data,
        expiresAt,
      };
      const session = await SessionRepository.create(sessionData, locale);
      if (!session.success) {
        return session;
      }

      // Create the response data - LoginPostResponseOutput
      // Always include the token in the response body so cross-origin clients
      // (e.g. local instance connecting to cloud via the remote-connect widget)
      // can extract it without needing to read httpOnly Set-Cookie headers,
      // which browsers block for cross-origin responses.
      const responseData: LoginPostResponseOutput = {
        message: "Welcome back! You have successfully logged in.",
        token: tokenResponse.data,
        leadId: leadId,
      };

      // Store auth token using platform-specific handler
      // Pass rememberMe flag to control cookie expiration
      const storeResult = await AuthRepository.storeAuthTokenForPlatform(
        tokenResponse.data,
        userId,
        leadId,
        platform,
        logger,
        locale,
        rememberMe, // Pass rememberMe to control session duration
      );
      if (storeResult.success) {
        logger.debug("Auth token stored successfully", {
          userId,
          isRenewal,
          rememberMe,
          sessionType: rememberMe ? "persistent (30 days)" : "session-only",
        });
      } else {
        logger.error("Error storing auth token", parseError(storeResult));
        // Continue even if token storage fails
      }

      // Return session data
      logger.debug("Login response data", { responseData });
      const finalResponse = success(responseData);
      logger.debug("Login final response");
      return finalResponse;
    } catch (error) {
      logger.error("Session creation failed", {
        userId,
        error: parseError(error).message,
      });
      return fail({
        message: t("errors.session_creation_failed", {
          userId,
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Get formatted login options matching definition response type
   * @param data - Request data with optional email
   * @param locale - Locale for translations
   * @param logger - Logger instance
   * @returns Login options formatted per definition
   */
  static async getLoginOptionsFormatted(
    data: LoginOptionsGetRequestOutput,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<ResponseType<LoginOptionsGetResponseOutput>> {
    const { t } = scopedTranslation.scopedT(locale);
    const email = data.email;
    const optionsResult = await this.getLoginOptions(logger, t, email);

    if (!optionsResult.success) {
      return optionsResult;
    }

    const options = optionsResult.data;

    return success({
      response: {
        success: true,
        message: t("options.messages.successMessage"),
        forUser: email,
        loginMethods: {
          password: {
            enabled: options.allowPasswordAuth,
            passwordDescription: t("options.messages.passwordAuthDescription"),
          },
          social: {
            enabled: options.allowSocialAuth,
            socialDescription: t("options.messages.socialAuthDescription"),
            providers:
              options.socialProviders?.map((provider) => ({
                name: t(provider.name),
                id: provider.providers[0] || "unknown",
                // A provider is only usable when social login itself is on
                enabled: options.allowSocialAuth && provider.enabled,
                description: t("options.messages.continueWithProvider", {
                  provider: t(provider.name),
                }),
              })) || [],
          },
        },
        security: {
          maxAttempts: options.maxAttempts,
          requireTwoFactor: options.requireTwoFactor,
          securityDescription: options.requireTwoFactor
            ? t("options.messages.twoFactorRequired")
            : t("options.messages.standardSecurity"),
        },
      },
    });
  }

  /**
   * Get login options based on configuration and user state
   * @param logger - Logger instance for debugging and monitoring
   * @param email - Optional email to check user-specific options
   * @returns Login options
   */
  static async getLoginOptions(
    logger: EndpointLogger,
    t: LoginT,
    email?: string,
  ): Promise<ResponseType<LoginOptions>> {
    try {
      logger.debug("Getting login options", { email });

      // Default options
      const options: LoginOptions = {
        allowPasswordAuth: true,
        allowSocialAuth: false,
        maxAttempts: 5,
        requireTwoFactor: false,
        // No user OAuth flow exists yet — advertise no providers. The
        // SocialProviders enum + response shape stay for when one ships.
        socialProviders: [],
      };

      // If email provided, check user-specific settings
      if (email) {
        // Check if account is locked (DB-backed, cross-instance)
        const isLocked = await this.isAccountLockedDb(email, "unknown");
        if (isLocked) {
          options.allowPasswordAuth = false;
          options.maxAttempts = 0; // Show that maximum attempts reached
        }
      }

      return success(options);
    } catch (error) {
      return fail({
        message: t("errors.auth_error", {
          email: email || "unknown",
          error: parseError(error).message,
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  private static async recordAttemptDb(
    email: string,
    ipAddress: string,
    succeeded: boolean,
    isBlocked: boolean,
  ): Promise<boolean> {
    try {
      await db.insert(loginAttempts).values({
        email: email.toLowerCase(),
        ipAddress,
        success: succeeded,
        isBlocked,
        failureCount: succeeded ? 0 : 1,
      });
      return true;
    } catch {
      // Non-critical - don't fail login if attempt recording fails
      return false;
    }
  }

  /**
   * Check if an account is locked due to too many recent failed attempts.
   * Uses the database so the count survives restarts and spans all instances.
   */
  private static async isAccountLockedDb(
    email: string,
    ipAddress: string,
  ): Promise<boolean> {
    try {
      const windowStart = new Date(Date.now() - LoginRepository.WINDOW_MS);
      const [row] = await db
        .select({ cnt: count() })
        .from(loginAttempts)
        .where(
          and(
            or(
              eq(loginAttempts.email, email.toLowerCase()),
              ipAddress !== "unknown" && ipAddress !== "cli"
                ? eq(loginAttempts.ipAddress, ipAddress)
                : isNull(loginAttempts.ipAddress),
            ),
            eq(loginAttempts.success, false),
            eq(loginAttempts.isBlocked, false),
            gt(loginAttempts.createdAt, windowStart),
          ),
        );
      return (row?.cnt ?? 0) >= LoginRepository.MAX_FAILED_ATTEMPTS;
    } catch {
      // If DB is unreachable, fail open (don't lock out all users)
      return false;
    }
  }

  /**
   * Handle lead conversion when user logs in
   * @param leadId - Lead ID from tracking if available
   * @param email - User email
   * @param userId - User ID
   * @param logger - Logger instance
   * @param user - JWT payload for authorization
   */
  private static async handleLeadConversion(
    leadId: string,
    email: string,
    userId: string,
    logger: EndpointLogger,
    leadsT: LeadsT,
  ): Promise<void> {
    try {
      logger.debug("Converting lead during user login", {
        leadId,
        email,
        userId,
      });

      // Convert lead with both email (for anonymous leads) and userId (for user relationship)
      const { LeadsRepository } =
        await import("next-vibe/identity/lead/repository");
      const convertResult = await LeadsRepository.convertLead(
        leadId,
        {
          email,
          userId,
        },
        logger,
        leadsT,
      );

      if (convertResult.success) {
        logger.debug("Lead conversion completed successfully during login", {
          leadId,
          email,
          userId,
          convertedLead: convertResult.data,
        });
      } else {
        // Check if it's a duplicate error (409) - this is expected if the lead is already linked
        if (convertResult.errorType.errorCode === 409) {
          logger.debug("Lead already linked to user during login", {
            leadId,
            email,
            userId,
          });
        } else {
          logger.error("Lead conversion failed during login", {
            leadId,
            email,
            userId,
            error: convertResult.message,
            errorType: convertResult.errorType,
          });
        }
      }
    } catch (error) {
      // Don't fail user login if lead conversion fails
      logger.error("Lead conversion failed during login", {
        email,
        userId,
        leadId,
        error: parseError(error).message,
      });
    }
  }
}
