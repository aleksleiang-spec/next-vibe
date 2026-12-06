/**
 * CLI User Factory
 * Consolidated CLI user creation logic
 * Eliminates 5+ duplicate implementations across the codebase
 */

import type { CountryLanguage } from "../../../core/i18n/core/config";
import type { ResponseType } from "../../../core/route/response.schema";
import { ErrorResponseTypes, fail } from "../../../core/route/response.schema";
import { parseError } from "../../../core/utils/parse-error";
import type {
  JwtPayloadType,
  JwtPrivatePayloadType,
  JWTPublicPayloadType,
} from "../../../identity/auth/types";
import { identityEnv } from "../../../identity/env";
import {
  UserPermissionRole,
  type UserPermissionRoleValue,
} from "../../../identity/roles/enum";
import type { EndpointLogger } from "../../../logger/types";
import { scopedTranslation as cliScopedTranslation } from "../i18n";

/**
 * Default CLI user configuration
 */
const DEFAULT_CLI_USER_ID = "00000000-0000-0000-0000-000000000001";

/**
 * Get CLI user email from environment
 * Returns null if VIBE_ADMIN_USER_EMAIL is not set
 */
function getCliUserEmail(): string | null {
  return identityEnv.VIBE_ADMIN_USER_EMAIL ?? null;
}

/**
 * Create a default CLI user payload for auth bypass scenarios
 * Used for commands that don't require authenticated user (e.g., seed, dev)
 */
export function createDefaultCliUser(): JwtPrivatePayloadType {
  return {
    isPublic: false,
    id: DEFAULT_CLI_USER_ID,
    leadId: DEFAULT_CLI_USER_ID,
    roles: [],
  };
}

/**
 * Create a CLI user from database user data
 */
function createCliUserFromDb(
  userId: string,
  leadId: string,
  roles: (typeof UserPermissionRoleValue)[],
): JwtPrivatePayloadType {
  return {
    isPublic: false,
    id: userId,
    leadId,
    roles,
  };
}

/**
 * Get CLI user with proper authentication flow:
 * 1. Check for session user (from .vibe.session file)
 * 2. Check VIBE_ADMIN_USER_EMAIL from .env and authenticate from DB
 * 3. Return a public user when the command allows guests and no email is set
 * 4. Return the authentication error when an account was required
 *
 * @param logger - Logger instance for debugging
 * @param locale - Locale for database queries
 * @param requireAccount - Require a database-backed identity for this command
 * @returns ResponseType with CLI user payload or error
 */
export async function getCliUser(
  logger: EndpointLogger,
  locale: CountryLanguage,
  requireAccount = false,
): Promise<ResponseType<JwtPayloadType>> {
  const { t } = cliScopedTranslation.scopedT(locale);
  if (requireAccount) {
    const databaseError = await probeCliDatabase().catch(parseError);
    if (databaseError) {
      return fail({
        message: t("auth.errors.databaseError", {
          error: databaseError.message,
        }),
        errorType: ErrorResponseTypes.DATABASE_ERROR,
      });
    }
  }

  // Step 1: Check for existing session from .vibe.session file.
  // readSessionToken reads even locally-expired files - DB is the source of truth.
  try {
    const { readSessionToken, writeSessionFile } =
      await import("./session-file");

    const sessionData = await readSessionToken(logger);

    if (sessionData?.token) {
      const { AuthRepository } =
        await import("../../../identity/auth/repository");

      // verifyJwt checks JWT signature + expiry (jose library)
      const verifyResult = await AuthRepository.verifyJwt(
        sessionData.token,
        logger,
        locale,
      );

      if (verifyResult.success && verifyResult.data) {
        // validateSession checks DB - this is the authoritative expiry check
        const dbValid = await AuthRepository.validateSession(
          sessionData.token,
          verifyResult.data.id,
          locale,
          logger,
        );

        if (dbValid) {
          // Refresh the local file's expiry if it was stale
          const localExpired = new Date(sessionData.expiresAt) < new Date();
          if (localExpired) {
            logger.debug(
              "[CLI AUTH] Local session file expired but DB session valid - refreshing local file",
            );
            await writeSessionFile(
              {
                ...sessionData,
                expiresAt: new Date(
                  Date.now() + 30 * 24 * 60 * 60 * 1000,
                ).toISOString(),
              },
              logger,
              locale,
            );
          }

          // If VIBE_ADMIN_USER_EMAIL is set and the session user isn't ADMIN,
          // prefer the env admin user so CLI tools requiring ADMIN are accessible.
          const sessionUser = createCliUserFromDb(
            dbValid.id,
            dbValid.leadId,
            dbValid.roles,
          );
          const isSessionAdmin = sessionUser.roles.includes(
            UserPermissionRole.ADMIN,
          );
          if (!isSessionAdmin && getCliUserEmail()) {
            logger.debug(
              "[CLI AUTH] Session user is not ADMIN and VIBE_ADMIN_USER_EMAIL is set - falling through to env admin",
            );
            // fall through to Step 2
          } else {
            return { success: true, data: sessionUser };
          }
        }
      }
    }
  } catch {
    // Session check failed, continue to email auth
  }

  // Step 2: Check VIBE_ADMIN_USER_EMAIL environment variable
  const cliUserEmail = getCliUserEmail();

  if (!cliUserEmail) {
    if (requireAccount) {
      return fail({
        message: t("auth.errors.authNotAvailable"),
        errorType: ErrorResponseTypes.UNAUTHORIZED,
      });
    }
    // Create a public user with a new lead directly from database
    // We can't use getLeadIdFromDb() here because it tries to access cookies
    try {
      const { getLanguageAndCountryFromLocale } =
        await import("../../../core/i18n/core/language-utils");
      const { language, country } = getLanguageAndCountryFromLocale(locale);
      const { db } = await import("../../../database");
      const { leads } = await import("../../../identity/lead/db");
      const { LeadStatus, LeadSource } =
        await import("../../../identity/lead/enum");

      const [newLead] = await db
        .insert(leads)
        .values({
          email: null,
          businessName: "",
          status: LeadStatus.NEW,
          source: LeadSource.WEBSITE,
          country,
          language,
        })
        .returning();

      logger.debug(
        `[CLI AUTH] Created public lead for CLI (leadId: ${newLead.id})`,
      );

      return {
        success: true,
        data: {
          isPublic: true,
          leadId: newLead.id,
          roles: [UserPermissionRole.PUBLIC],
        } satisfies JWTPublicPayloadType,
      };
    } catch (error) {
      logger.error(
        `[CLI AUTH] Failed to create public lead for CLI: ${parseError(error).message}`,
      );

      // Fallback to default ID if database fails
      return {
        success: true,
        data: {
          isPublic: true,
          leadId: DEFAULT_CLI_USER_ID,
          roles: [UserPermissionRole.PUBLIC],
        } satisfies JWTPublicPayloadType,
      };
    }
  }

  // Email is set, authenticate from database
  try {
    const { AuthRepository } =
      await import("../../../identity/auth/repository");

    const authResult = await AuthRepository.authenticateUserByEmail(
      cliUserEmail,
      locale,
      logger,
    );

    if (authResult.success) {
      const user = authResult.data;
      return {
        success: true,
        data: createCliUserFromDb(user.id, user.leadId, user.roles),
      };
    }
    if (
      authResult.errorType.errorKey !== ErrorResponseTypes.NOT_FOUND.errorKey
    ) {
      return authResult;
    }

    // User not found in database - this is expected for CLI_AUTH_BYPASS routes
    return {
      success: false,
      message: t("auth.errors.userNotFound", { email: cliUserEmail }),
      errorType: ErrorResponseTypes.UNAUTHORIZED,
    };
  } catch (error) {
    return {
      success: false,
      message: t("auth.errors.databaseError", {
        error: parseError(error).message,
      }),
      errorType: ErrorResponseTypes.INTERNAL_ERROR,
    };
  }
}

async function probeCliDatabase(): Promise<Error | undefined> {
  const { pgliteReady, pool } = await import("../../../database/client");
  const startupError = await pgliteReady;
  if (startupError || !pool) {
    return startupError ?? new Error("Database pool is unavailable");
  }

  // The CLI can own a cold PGlite database. If another process already owns
  // it, a TCP connect alone cannot tell whether its proxy is serving SQL.
  // Use one bounded query before session lookup and email auth so neither
  // can spend the app pool's retry budget on a dead database.
  const { Client } = await import("pg");
  const client = new Client({
    ...pool.options,
    connectionTimeoutMillis: 2500,
    query_timeout: 2500,
  });
  try {
    await client.connect();
    await client.query("SELECT 1");
    return undefined;
  } finally {
    await client.end();
  }
}
