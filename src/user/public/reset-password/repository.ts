/**
 * Password Reset Repository
 * Manages password reset tokens and operations
 */

import "server-only";

import { randomBytes } from "node:crypto";

import { and, eq, gt } from "drizzle-orm";
import { jwtVerify, SignJWT } from "jose";
import { coreEnv } from "next-vibe/core/env";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { ResponseType } from "next-vibe/core/route/response.schema";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import { identityEnv } from "next-vibe/identity/env";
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

import { RESET_TOKEN_EXPIRY } from "@/env/constants";

import { scopedTranslation as passwordScopedTranslation } from "../../private/me/password/i18n";
import { PasswordUpdateRepository } from "../../private/me/password/repository";
import type { ResetPasswordConfirmPostResponseOutput } from "./confirm/definition";
import type { NewPasswordReset, PasswordReset } from "./db";
import { insertPasswordResetSchema, passwordResets } from "./db";
import type { ResetPasswordT } from "./i18n";
import { scopedTranslation } from "./i18n";
import type { ResetPasswordRequestPostResponseOutput } from "./request/definition";
import type { ResetPasswordValidateGetResponseOutput } from "./validate/definition";

/**
 * Password reset token payload
 */
interface PasswordResetTokenPayload {
  email: string;
  userId: string;
}

/**
 * Password Repository - Static class pattern
 */
export class PasswordRepository {
  private static async findValidByToken(
    token: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<PasswordReset | null>> {
    try {
      const now = new Date();
      const results = await db
        .select()
        .from(passwordResets)
        .where(
          and(
            eq(passwordResets.token, token),
            gt(passwordResets.expiresAt, now),
          ),
        );

      return success(results.length > 0 ? results[0] : null);
    } catch (error) {
      logger.error("Error finding valid reset token", parseError(error));
      const { t } = scopedTranslation.scopedT(locale);
      return fail({
        message: t("errors.tokenValidationFailed"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  private static async findByUserId(
    userId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<PasswordReset | null>> {
    try {
      const results = await db
        .select()
        .from(passwordResets)
        .where(eq(passwordResets.userId, userId));

      return success(results.length > 0 ? results[0] : null);
    } catch (error) {
      logger.error("Error finding reset by user ID", parseError(error));
      const { t } = scopedTranslation.scopedT(locale);
      return fail({
        message: t("errors.userLookupFailed"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  private static async deleteByToken(
    token: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<null>> {
    try {
      await db.delete(passwordResets).where(eq(passwordResets.token, token));
      return success(null);
    } catch (error) {
      logger.error("Error deleting reset token", parseError(error));
      const { t } = scopedTranslation.scopedT(locale);
      return fail({
        message: t("errors.tokenDeletionFailed"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  private static async deleteByUserId(
    userId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<null>> {
    try {
      await db.delete(passwordResets).where(eq(passwordResets.userId, userId));
      return success(null);
    } catch (error) {
      logger.error("Error deleting reset by user ID", parseError(error));
      const { t } = scopedTranslation.scopedT(locale);
      return fail({
        message: t("errors.userDeletionFailed"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Generate a JWT token for password reset
   */
  private static async generateJwtToken(
    email: string,
    userId: string,
    logger: EndpointLogger,
    t: ResetPasswordT,
    locale: CountryLanguage,
  ): Promise<ResponseType<string>> {
    try {
      const SECRET_KEY = new TextEncoder().encode(identityEnv.JWT_SECRET_KEY);
      const RESET_TOKEN_EXPIRY_STRING = `${RESET_TOKEN_EXPIRY}h`;
      const randomToken = randomBytes(16).toString("hex");

      const token = await new SignJWT({ email, userId, randomToken })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime(RESET_TOKEN_EXPIRY_STRING)
        .sign(SECRET_KEY);

      const expiryDate = new Date(
        Date.now() + RESET_TOKEN_EXPIRY * 60 * 60 * 1000,
      );
      const existingRecordResponse = await this.findByUserId(
        userId,
        logger,
        locale,
      );

      if (existingRecordResponse.success && existingRecordResponse.data) {
        await db
          .update(passwordResets)
          .set({
            token,
            expiresAt: expiryDate,
          })
          .where(eq(passwordResets.userId, userId));
      } else {
        const resetData: NewPasswordReset = {
          userId,
          token,
          expiresAt: expiryDate,
        };

        const validatedData = insertPasswordResetSchema.parse(resetData);

        const results = await db
          .insert(passwordResets)
          .values(validatedData)
          .returning();

        if (!results || results.length === 0) {
          return fail({
            message: t("errors.tokenCreationFailed"),
            errorType: ErrorResponseTypes.DATABASE_ERROR,
          });
        }
      }

      return success(token);
    } catch (error) {
      logger.error("Error generating JWT token", parseError(error));
      return fail({
        message: t("errors.tokenCreationFailed"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Verify a JWT token
   */
  private static async verifyJwtToken(
    token: string,
    logger: EndpointLogger,
    t: ResetPasswordT,
    locale: CountryLanguage,
  ): Promise<ResponseType<PasswordResetTokenPayload>> {
    try {
      const SECRET_KEY = new TextEncoder().encode(identityEnv.JWT_SECRET_KEY);

      try {
        const { payload } = await jwtVerify<PasswordResetTokenPayload>(
          token,
          SECRET_KEY,
        );

        const resetRecordResponse = await this.findByUserId(
          payload.userId,
          logger,
          locale,
        );
        if (!resetRecordResponse.success || !resetRecordResponse.data) {
          return fail({
            message: t("errors.tokenInvalid"),
            errorType: ErrorResponseTypes.NOT_FOUND,
          });
        }

        const resetRecord = resetRecordResponse.data;
        if (resetRecord.expiresAt < new Date()) {
          const deleteResponse = await this.deleteByUserId(
            payload.userId,
            logger,
            locale,
          );
          if (!deleteResponse.success) {
            logger.debug("Failed to delete expired token", {
              userId: payload.userId,
            });
          }

          return fail({
            message: t("errors.tokenExpired"),
            errorType: ErrorResponseTypes.TOKEN_EXPIRED_ERROR,
          });
        }

        return success({
          email: payload.email,
          userId: payload.userId,
        });
      } catch (jwtError) {
        logger.debug("Invalid JWT token", parseError(jwtError));
        return fail({
          message: t("errors.tokenInvalid"),
          errorType: ErrorResponseTypes.VALIDATION_ERROR,
        });
      }
    } catch (error) {
      logger.error("Error verifying JWT token", parseError(error));
      return fail({
        message: t("errors.tokenVerificationFailed"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Create a password reset token
   */
  static async createResetToken(
    email: string,
    locale: CountryLanguage,
    logger: EndpointLogger,
    t: ResetPasswordT,
  ): Promise<ResponseType<string>> {
    try {
      logger.debug("Creating password reset token", { email });

      const userResponse = await UserRepository.getUserByEmail(
        email,
        UserDetailLevel.STANDARD,
        locale,
        logger,
      );
      if (!userResponse.success) {
        return fail({
          message: t("errors.userNotFound"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }

      const userId = userResponse.data.id;

      return await this.generateJwtToken(email, userId, logger, t, locale);
    } catch (error) {
      logger.error("Error creating password reset token", parseError(error));
      return fail({
        message: t("errors.tokenCreationFailed"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Internal: Verify token and return userId
   */
  private static async verifyTokenInternal(
    token: string,
    logger: EndpointLogger,
    t: ResetPasswordT,
    locale: CountryLanguage,
  ): Promise<ResponseType<string>> {
    try {
      const passwordResetResponse = await this.findValidByToken(
        token,
        logger,
        locale,
      );

      if (!passwordResetResponse.success || !passwordResetResponse.data) {
        return fail({
          message: t("errors.tokenInvalid"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }

      return success(passwordResetResponse.data.userId);
    } catch (error) {
      logger.error("Error verifying password reset token", parseError(error));
      return fail({
        message: t("errors.tokenVerificationFailed"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Verify a password reset token - returns full endpoint response
   */
  static async verifyResetToken(
    token: string,
    logger: EndpointLogger,
    t: ResetPasswordT,
    locale: CountryLanguage,
  ): Promise<ResponseType<ResetPasswordValidateGetResponseOutput>> {
    logger.debug("Verifying password reset token");

    const verifyResult = await this.verifyTokenInternal(
      token,
      logger,
      t,
      locale,
    );

    if (!verifyResult.success) {
      return verifyResult;
    }

    return success({
      response: {
        valid: true,
        message: t("validate.success.description"),
        userId: verifyResult.data,
        expiresAt: undefined,
        nextSteps: [
          t("validate.response.nextSteps.setPassword"),
          t("validate.response.nextSteps.choosePassword"),
        ],
      },
    });
  }

  /**
   * Handle password reset request - returns full endpoint response
   * The email handler does the actual token creation work
   */
  static async handleResetRequest(
    logger: EndpointLogger,
  ): Promise<ResponseType<ResetPasswordRequestPostResponseOutput>> {
    logger.debug("Password reset request processed");
    return success({
      message:
        "If an account with that email exists, a password reset link has been sent.",
    });
  }

  /**
   * Reset a password using a token
   */
  private static async resetPassword(
    token: string,
    newPassword: string,
    logger: EndpointLogger,
    t: ResetPasswordT,
    locale: CountryLanguage,
  ): Promise<ResponseType<ResetPasswordConfirmPostResponseOutput>> {
    try {
      logger.debug("Resetting password with token");

      const verifyResponse = await this.verifyTokenInternal(
        token,
        logger,
        t,
        locale,
      );
      if (!verifyResponse.success) {
        return verifyResponse;
      }

      const userId = verifyResponse.data;

      const { t: passwordT } = passwordScopedTranslation.scopedT(locale);
      const updatedUser = await PasswordUpdateRepository.setPassword(
        userId,
        newPassword,
        logger,
        passwordT,
      );

      if (!updatedUser) {
        return fail({
          message: t("errors.passwordUpdateFailed"),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }

      await this.deleteByToken(token, logger, locale);

      return success({
        message: t("success.password_reset"),
      });
    } catch (error) {
      logger.error("Error resetting password with token", parseError(error));
      return fail({
        message: t("errors.passwordResetFailed"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  private static isResetConfirmFormRequest(
    platform: Platform | undefined,
    request: NextRequest | undefined,
  ): boolean {
    if (platform !== Platform.NEXT_API || request?.method !== "POST") {
      return false;
    }
    const referrer = URL.parse(request.headers.get("referer") ?? "");
    const requestUrl = URL.parse(request.url);
    const appOrigin = URL.parse(coreEnv.NEXT_PUBLIC_APP_URL)?.origin;
    const sameOrigin =
      referrer !== null &&
      (referrer.origin === requestUrl?.origin || referrer.origin === appOrigin);
    return (
      sameOrigin &&
      /^\/[a-z]{2}(?:-[a-zA-Z]+)?\/user\/reset-password\/.+/.test(
        referrer.pathname,
      ) &&
      request.headers.get("sec-fetch-site") === "same-origin" &&
      request.headers.get("accept")?.includes("application/json") === true
    );
  }

  /**
   * Confirm a password reset
   */
  static async confirmPasswordReset(
    token: string,
    email: string,
    password: string,
    confirmPassword: string,
    locale: CountryLanguage,
    logger: EndpointLogger,
    t: ResetPasswordT,
    platform?: Platform,
    request?: NextRequest,
  ): Promise<ResponseType<ResetPasswordConfirmPostResponseOutput>> {
    try {
      logger.debug("Processing password reset confirmation", { email });

      if (password !== confirmPassword) {
        const response = withHttpFailureSource(
          logger,
          fail({
            message: t("confirm.validation.passwords.mismatch"),
            errorType: ErrorResponseTypes.VALIDATION_ERROR,
          }),
          "handler-result",
          "reset-password-mismatch",
        );
        if (PasswordRepository.isResetConfirmFormRequest(platform, request)) {
          // The confirmation form shows the mismatch inline and in the form
          // alert while preserving inputs and leaving the token intact.
          logger.info(OperationalOutcome.PASSWORD_RESET_MISMATCH, {
            confirmationIsPrefix: password.startsWith(confirmPassword),
          });
          markHttpRefusalReported(response);
        }
        return response;
      }

      const resetPayloadResponse = await this.verifyJwtToken(
        token,
        logger,
        t,
        locale,
      );
      if (!resetPayloadResponse.success) {
        return fail({
          message: t("errors.tokenExpired"),
          errorType: ErrorResponseTypes.TOKEN_EXPIRED_ERROR,
        });
      }

      const resetPayload = resetPayloadResponse.data;

      if (resetPayload.email !== email) {
        logger.debug("Email mismatch", {
          email,
          tokenEmail: resetPayload.email,
        });
        return fail({
          message: t("errors.emailMismatch"),
          errorType: ErrorResponseTypes.VALIDATION_ERROR,
        });
      }

      const userResponse = await UserRepository.getUserById(
        resetPayload.userId,
        UserDetailLevel.STANDARD,
        locale,
        logger,
      );
      if (!userResponse.success) {
        return fail({
          message: t("errors.userNotFound"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }

      const updateResponse = await this.resetPassword(
        token,
        password,
        logger,
        t,
        locale,
      );
      if (!updateResponse.success) {
        return updateResponse;
      }

      logger.debug("Password reset successful", {
        userId: resetPayload.userId,
        email,
      });
      return success({
        message: t("confirm.success.message"),
      });
    } catch (error) {
      logger.error("Error confirming password reset", parseError(error));
      return fail({
        message: t("errors.confirmationFailed"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
