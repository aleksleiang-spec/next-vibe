/**
 * Lightweight WebSocket JWT and session verification.
 *
 * Kept separate from AuthRepository so the first authenticated WS handshake
 * does not synchronously evaluate lead provisioning, UserRepository, or
 * public-document modules on the WS proxy event loop.
 */
import "server-only";

import { eq } from "drizzle-orm";
import { jwtVerify } from "jose/jwt/verify";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db, retryPgliteOperation } from "next-vibe/database";
import { databaseFailureDiagnostics } from "next-vibe/database/error-diagnostics";
import { scopedTranslation } from "next-vibe/identity/auth/i18n";
import { identityEnv } from "next-vibe/identity/env";
import { userLeadLinks } from "next-vibe/identity/lead/db";

import type { CountryLanguage } from "../../core/i18n/core/config";
import type { EndpointLogger } from "../../logger/types";
import {
  filterUserPermissionRoles,
  UserRole,
  UserRoleDB,
  type UserRoleValue,
} from "../roles/enum";
import { sessions } from "../session/db";
import { userRoles, users } from "../user/db";
import type { JwtPrivatePayloadType } from "./types";

let cachedSecretKey: Uint8Array | null = null;

function getSecretKey(): Uint8Array {
  cachedSecretKey ??= new TextEncoder().encode(identityEnv.JWT_SECRET_KEY);
  return cachedSecretKey;
}

export async function verifyWsJwt(
  token: string,
  logger: EndpointLogger,
  locale: CountryLanguage,
): Promise<ResponseType<JwtPrivatePayloadType>> {
  try {
    const { payload } = await jwtVerify<JwtPrivatePayloadType>(
      token,
      getSecretKey(),
    );

    if (!payload.id || typeof payload.id !== "string") {
      logger.debug("Invalid JWT token payload structure");
      const { t } = scopedTranslation.scopedT(locale);
      return fail({
        message: t("errors.invalid_token_signature"),
        errorType: ErrorResponseTypes.UNAUTHORIZED,
      });
    }

    if (!payload.leadId || typeof payload.leadId !== "string") {
      logger.debug("Invalid JWT token payload structure");
      const { t } = scopedTranslation.scopedT(locale);
      return fail({
        message: t("errors.invalid_token_signature"),
        errorType: ErrorResponseTypes.UNAUTHORIZED,
      });
    }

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

export async function validateWsSession(
  token: string,
  userId: string,
  locale: CountryLanguage,
  logger: EndpointLogger,
): Promise<JwtPrivatePayloadType | null> {
  try {
    const [userRow] = await db
      .select({
        id: users.id,
        isBanned: users.isBanned,
        isActive: users.isActive,
      })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (!userRow) {
      logger.debug("User ID not found in database", { userId });
      return null;
    }
    if (userRow.isBanned || !userRow.isActive) {
      logger.debug("Session of a suspended account", { userId });
      return null;
    }

    const [sessionRow] = await db
      .select({ id: sessions.id })
      .from(sessions)
      .where(eq(sessions.token, token))
      .limit(1);

    if (!sessionRow) {
      logger.debug("Session token not found in database", {
        userId,
        tokenExists: false,
      });
      return null;
    }

    const [userLeadLink] = await retryPgliteOperation(
      () =>
        db
          .select({ leadId: userLeadLinks.leadId })
          .from(userLeadLinks)
          .where(eq(userLeadLinks.userId, userId))
          .limit(1),
      (error) => {
        logger.error(
          "Error getting lead ID for user. Retrying.",
          databaseFailureDiagnostics(error),
        );
      },
    );

    if (!userLeadLink) {
      // Rare fallback: account has no linked lead yet; delegate provisioning.
      const { AuthRepository } = await import("./repository");
      return await AuthRepository.validateSession(
        token,
        userId,
        locale,
        logger,
      );
    }

    const dbRoleRows = await retryPgliteOperation(
      () =>
        db
          .select({ role: userRoles.role })
          .from(userRoles)
          .where(eq(userRoles.userId, userId)),
      (error) => {
        logger.error(
          "Error getting user roles. Retrying.",
          databaseFailureDiagnostics(error),
        );
      },
    );

    const allowedRoles: readonly UserRoleValue[] = UserRoleDB;
    const roles: UserRoleValue[] = [UserRole.CUSTOMER];
    for (const row of dbRoleRows) {
      const candidate: UserRoleValue = row.role;
      if (allowedRoles.includes(candidate) && !roles.includes(candidate)) {
        roles.push(candidate);
      }
    }

    return {
      isPublic: false,
      id: userId,
      leadId: userLeadLink.leadId,
      roles: filterUserPermissionRoles(roles),
    };
  } catch (error) {
    logger.error("Error validating user session", parseError(error));
    return null;
  }
}
