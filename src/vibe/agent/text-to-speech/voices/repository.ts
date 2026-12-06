/**
 * Voice cloning repository: consent, reference clips, the voice list and
 * admin blocks. TextToSpeechRepository resolves a voice for
 * synthesis through {@link VoicesRepository.resolveForSynthesis}.
 */

import "server-only";

import { and, count, desc, eq, gte, isNull, ne } from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { securityClientIp } from "next-vibe/logger/security-event";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { NextRequest } from "next-vibe/ui/lib/request";

import { getStorageAdapter } from "../../chat/storage/index";
import { parseStorageFileRef } from "../../chat/storage/storage-url";
import { ModelSelectionType } from "../../skills/enum";
import type { VoiceModelSelection } from "../models";
import type {
  VoiceBlockRequestOutput,
  VoiceBlockResponseOutput,
} from "./[id]/block/definition";
import type {
  VoiceDeleteResponseOutput,
  VoicePatchRequestOutput,
  VoicePatchResponseOutput,
} from "./[id]/definition";
import { calculateVoiceCloneCredits } from "./clone-models";
import {
  isAcceptedVoiceSampleType,
  VOICE_CONSENT_VERSION,
  VOICE_SAMPLE_MAX_BYTES,
  VOICE_SAMPLE_MIN_BYTES,
  VOICES_PER_USER_MAX,
  voiceSampleExtension,
} from "./constants";
import { type CustomVoice, customVoices, voiceCloneConsents } from "./db";
import type {
  CustomVoiceItem,
  VoicesGetResponseOutput,
  VoicesPostRequestOutput,
  VoicesPostResponseOutput,
} from "./definition";
import { scopedTranslation, type VoicesT } from "./i18n";
import type { VoiceForSynthesis } from "./types";

export class VoicesRepository {
  private static toItem(row: CustomVoice): CustomVoiceItem {
    return {
      id: row.id,
      name: row.name,
      sampleUrl: row.sampleUrl,
      sampleSeconds: row.sampleSeconds,
      transcript: row.transcript,
      readAloud: row.readAloud,
      blocked: row.blockedAt !== null,
      blockedReason: row.blockedReason,
      createdAt: row.createdAt,
      lastUsedAt: row.lastUsedAt,
    };
  }

  private static async currentConsent(
    userId: string,
  ): Promise<{ id: string; createdAt: Date } | undefined> {
    const [row] = await db
      .select({
        id: voiceCloneConsents.id,
        createdAt: voiceCloneConsents.createdAt,
      })
      .from(voiceCloneConsents)
      .where(
        and(
          eq(voiceCloneConsents.userId, userId),
          gte(voiceCloneConsents.textVersion, VOICE_CONSENT_VERSION),
        ),
      )
      .orderBy(desc(voiceCloneConsents.createdAt))
      .limit(1);
    return row;
  }

  private static async ownedVoice(
    user: JwtPayloadType,
    id: string,
  ): Promise<CustomVoice | undefined> {
    if (user.isPublic) {
      return undefined;
    }
    const [row] = await db
      .select()
      .from(customVoices)
      .where(and(eq(customVoices.id, id), eq(customVoices.userId, user.id)))
      .limit(1);
    return row;
  }

  /** GET: the caller's voices, consent status and the per-1,000-character price. */
  static async list(
    user: JwtPayloadType,
    logger: EndpointLogger,
    t: VoicesT,
  ): Promise<ResponseType<VoicesGetResponseOutput>> {
    if (user.isPublic) {
      return fail({
        message: t("errors.unauthorized.title"),
        errorType: ErrorResponseTypes.UNAUTHORIZED,
      });
    }
    try {
      const [consent, rows] = await Promise.all([
        VoicesRepository.currentConsent(user.id),
        db
          .select()
          .from(customVoices)
          .where(eq(customVoices.userId, user.id))
          .orderBy(desc(customVoices.createdAt)),
      ]);
      return success({
        consent: {
          accepted: consent !== undefined,
          textVersion: VOICE_CONSENT_VERSION,
          acceptedAt: consent?.createdAt ?? null,
        },
        voices: rows.map((row) => VoicesRepository.toItem(row)),
        readAloudVoiceId:
          rows.find((row) => row.readAloud && row.blockedAt === null)?.id ??
          null,
        creditsPer1000Characters: calculateVoiceCloneCredits(1000),
      });
    } catch (error) {
      logger.error("Failed to list custom voices", parseError(error));
      return fail({
        message: t("errors.server.title"),
        errorType: ErrorResponseTypes.DATABASE_ERROR,
      });
    }
  }

  /** POST: record the consent when needed, store the clip, save the voice. */
  static async upload(
    data: VoicesPostRequestOutput,
    user: JwtPayloadType,
    locale: CountryLanguage,
    request: NextRequest | undefined,
    logger: EndpointLogger,
    t: VoicesT,
  ): Promise<ResponseType<VoicesPostResponseOutput>> {
    if (user.isPublic) {
      return fail({
        message: t("errors.unauthorized.title"),
        errorType: ErrorResponseTypes.UNAUTHORIZED,
      });
    }
    const file = data.fileUpload.files[0];
    if (!file) {
      return fail({
        message: t("errors.fileMissing"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }
    if (file.size > VOICE_SAMPLE_MAX_BYTES) {
      return fail({
        message: t("errors.fileTooLarge"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }
    if (file.size < VOICE_SAMPLE_MIN_BYTES) {
      return fail({
        message: t("errors.fileTooSmall"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }
    if (!isAcceptedVoiceSampleType(file.type)) {
      logger.info("Rejected voice sample type", {
        mimeType: file.type || "none",
      });
      return fail({
        message: t("errors.unsupportedType"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }

    try {
      const [{ total }] = await db
        .select({ total: count() })
        .from(customVoices)
        .where(eq(customVoices.userId, user.id));
      if (total >= VOICES_PER_USER_MAX) {
        return fail({
          message: t("errors.limitReached", { max: VOICES_PER_USER_MAX }),
          errorType: ErrorResponseTypes.CONFLICT,
        });
      }

      let consentId = (await VoicesRepository.currentConsent(user.id))?.id;
      if (!consentId) {
        if (data.consent !== true) {
          return fail({
            message: t("errors.consentRequired"),
            errorType: ErrorResponseTypes.FORBIDDEN,
          });
        }
        const [consent] = await db
          .insert(voiceCloneConsents)
          .values({
            userId: user.id,
            leadId: user.leadId,
            textVersion: VOICE_CONSENT_VERSION,
            locale,
            ipAddress: request ? securityClientIp(request.headers) : null,
            userAgent:
              request?.headers.get("user-agent")?.slice(0, 512) ?? null,
          })
          .returning({ id: voiceCloneConsents.id });
        consentId = consent?.id;
        logger.info("Voice clone consent recorded", {
          userId: user.id,
          textVersion: VOICE_CONSENT_VERSION,
        });
      }
      if (!consentId) {
        return fail({
          message: t("errors.server.title"),
          errorType: ErrorResponseTypes.DATABASE_ERROR,
        });
      }

      const id = crypto.randomUUID();
      const mimeType =
        file.type.split(";")[0]?.trim().toLowerCase() || "audio/mpeg";
      let stored: { url: string; fileId: string };
      try {
        stored = await getStorageAdapter().uploadFile(
          Buffer.from(await file.arrayBuffer()),
          {
            filename: `voice-sample.${voiceSampleExtension(mimeType)}`,
            mimeType,
            threadId: id,
            userId: user.id,
          },
        );
      } catch (uploadError) {
        logger.error("Failed to store voice sample", parseError(uploadError));
        return fail({
          message: t("errors.uploadFailed"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }

      const [row] = await db
        .insert(customVoices)
        .values({
          id,
          userId: user.id,
          leadId: user.leadId,
          name: data.name,
          sampleUrl: stored.url,
          sampleFileId: stored.fileId,
          sampleMimeType: mimeType,
          sampleBytes: file.size,
          sampleSeconds: data.sampleSeconds,
          transcript: data.transcript?.trim() || null,
          consentId,
        })
        .returning({ id: customVoices.id, name: customVoices.name });
      if (!row) {
        return fail({
          message: t("errors.server.title"),
          errorType: ErrorResponseTypes.DATABASE_ERROR,
        });
      }
      logger.info("Custom voice saved", {
        voiceId: row.id,
        sampleBytes: file.size,
        sampleSeconds: data.sampleSeconds,
        mimeType,
      });
      return success({ id: row.id, voiceName: row.name });
    } catch (error) {
      logger.error("Failed to save custom voice", parseError(error));
      return fail({
        message: t("errors.server.title"),
        errorType: ErrorResponseTypes.DATABASE_ERROR,
      });
    }
  }

  /** PATCH: rename, or pick the voice that reads chat replies. */
  static async update(
    data: VoicePatchRequestOutput,
    urlPathParams: { id: string },
    user: JwtPayloadType,
    logger: EndpointLogger,
    t: VoicesT,
  ): Promise<ResponseType<VoicePatchResponseOutput>> {
    if (user.isPublic) {
      return fail({
        message: t("errors.unauthorized.title"),
        errorType: ErrorResponseTypes.UNAUTHORIZED,
      });
    }
    const userId = user.id;
    try {
      const voice = await VoicesRepository.ownedVoice(user, urlPathParams.id);
      if (!voice) {
        return fail({
          message: t("errors.notFound.title"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }
      if (data.readAloud === true && voice.blockedAt) {
        return fail({
          message: voice.blockedReason
            ? t("errors.blocked", { reason: voice.blockedReason })
            : t("errors.blockedNoReason"),
          errorType: ErrorResponseTypes.FORBIDDEN,
        });
      }
      await db.transaction(async (tx) => {
        if (data.readAloud === true) {
          await tx
            .update(customVoices)
            .set({ readAloud: false, updatedAt: new Date() })
            .where(
              and(
                eq(customVoices.userId, userId),
                ne(customVoices.id, voice.id),
              ),
            );
        }
        await tx
          .update(customVoices)
          .set({
            ...(data.name !== undefined ? { name: data.name } : {}),
            ...(data.readAloud !== undefined
              ? { readAloud: data.readAloud }
              : {}),
            updatedAt: new Date(),
          })
          .where(eq(customVoices.id, voice.id));
      });
      return success({ message: t("update.saved") });
    } catch (error) {
      logger.error("Failed to update custom voice", parseError(error));
      return fail({
        message: t("errors.server.title"),
        errorType: ErrorResponseTypes.DATABASE_ERROR,
      });
    }
  }

  /** DELETE: the voice row and its reference clip. The consent row stays. */
  static async delete(
    urlPathParams: { id: string },
    user: JwtPayloadType,
    logger: EndpointLogger,
    t: VoicesT,
  ): Promise<ResponseType<VoiceDeleteResponseOutput>> {
    try {
      const voice = await VoicesRepository.ownedVoice(user, urlPathParams.id);
      if (!voice) {
        return fail({
          message: t("errors.notFound.title"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }
      await db.delete(customVoices).where(eq(customVoices.id, voice.id));
      try {
        await getStorageAdapter().deleteFile(voice.sampleFileId, voice.id);
      } catch (storageError) {
        // The row is gone, so nothing serves or uses the clip any more; the
        // orphan sweep removes the namespace later.
        logger.warn("Voice deleted, its sample file was not", {
          voiceId: voice.id,
          error: parseError(storageError).message,
        });
      }
      logger.info("Custom voice deleted", { voiceId: voice.id });
      return success({ message: t("remove.deleted") });
    } catch (error) {
      logger.error("Failed to delete custom voice", parseError(error));
      return fail({
        message: t("errors.server.title"),
        errorType: ErrorResponseTypes.DATABASE_ERROR,
      });
    }
  }

  /** POST (admin): block or unblock any voice. */
  static async block(
    data: VoiceBlockRequestOutput,
    urlPathParams: { id: string },
    user: JwtPayloadType,
    logger: EndpointLogger,
    t: VoicesT,
  ): Promise<ResponseType<VoiceBlockResponseOutput>> {
    try {
      const updated = await db
        .update(customVoices)
        .set(
          data.blocked
            ? {
                blockedAt: new Date(),
                blockedReason: data.reason?.trim() || null,
                blockedBy: user.isPublic ? null : user.id,
                readAloud: false,
                updatedAt: new Date(),
              }
            : {
                blockedAt: null,
                blockedReason: null,
                blockedBy: null,
                updatedAt: new Date(),
              },
        )
        .where(eq(customVoices.id, urlPathParams.id))
        .returning({ id: customVoices.id, userId: customVoices.userId });
      if (updated.length === 0) {
        return fail({
          message: t("errors.notFound.title"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }
      logger.info(
        data.blocked ? "Custom voice blocked" : "Custom voice unblocked",
        {
          voiceId: urlPathParams.id,
          ownerId: updated[0]?.userId ?? null,
        },
      );
      return success({
        message: data.blocked
          ? t("block.blockedDone")
          : t("block.unblockedDone"),
      });
    } catch (error) {
      logger.error("Failed to block custom voice", parseError(error));
      return fail({
        message: t("errors.server.title"),
        errorType: ErrorResponseTypes.DATABASE_ERROR,
      });
    }
  }

  /**
   * Cloned voice for speech the caller hears in a chat (streamed replies,
   * call mode): the voice picked in the running skill or favorite, else the
   * account's "read chat replies" voice. Goes through resolveForSynthesis, so
   * a skill shared by its owner never speaks in the owner's voice for anyone
   * else. Null = use the stock voice of the selection.
   */
  static async resolveChatVoice(
    user: JwtPayloadType,
    selection: VoiceModelSelection | null | undefined,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<VoiceForSynthesis | null> {
    if (user.isPublic) {
      return null;
    }
    let voiceId =
      selection?.selectionType === ModelSelectionType.MANUAL
        ? selection.customVoiceId
        : undefined;
    if (!voiceId) {
      try {
        const [row] = await db
          .select({ id: customVoices.id })
          .from(customVoices)
          .where(
            and(
              eq(customVoices.userId, user.id),
              eq(customVoices.readAloud, true),
              isNull(customVoices.blockedAt),
            ),
          )
          .limit(1);
        voiceId = row?.id;
      } catch (error) {
        logger.error("Failed to read the read-aloud voice", parseError(error));
        return null;
      }
    }
    if (!voiceId) {
      return null;
    }
    const voice = await VoicesRepository.resolveForSynthesis(
      user,
      voiceId,
      locale,
      logger,
    );
    return voice.success ? voice.data : null;
  }

  /**
   * The caller's voice with its reference clip as a data URI, for one TTS
   * request. Refuses voices of other users, blocked voices and missing clips.
   */
  static async resolveForSynthesis(
    user: JwtPayloadType,
    voiceId: string,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<ResponseType<VoiceForSynthesis>> {
    const { t } = scopedTranslation.scopedT(locale);
    // Owner-only, strictly: WHERE id AND user_id = caller AND not blocked.
    // Guests, other users and admins (no impersonation) all get the same
    // NOT_FOUND, so the answer never tells whether the voice exists.
    if (user.isPublic) {
      return fail({
        message: t("errors.notFound.title"),
        errorType: ErrorResponseTypes.NOT_FOUND,
      });
    }
    try {
      const [voice] = await db
        .select()
        .from(customVoices)
        .where(
          and(
            eq(customVoices.id, voiceId),
            eq(customVoices.userId, user.id),
            isNull(customVoices.blockedAt),
          ),
        )
        .limit(1);
      if (!voice) {
        logger.info("Cloned voice refused: not the caller's usable voice", {
          voiceId,
        });
        return fail({
          message: t("errors.notFound.title"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }
      const ref = parseStorageFileRef(voice.sampleUrl);
      const content = ref
        ? await getStorageAdapter().readFileContent(ref.threadId, ref.filename)
        : null;
      if (!content) {
        logger.error("Custom voice sample missing in storage", {
          voiceId: voice.id,
          sampleUrl: voice.sampleUrl,
        });
        return fail({
          message: t("errors.sampleMissing"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }
      const bytes = Buffer.from(await new Response(content.body).arrayBuffer());
      void db
        .update(customVoices)
        .set({ lastUsedAt: new Date() })
        .where(eq(customVoices.id, voice.id))
        .catch((error: Error) => {
          logger.warn("Could not record voice use", {
            voiceId: voice.id,
            error: error.message,
          });
        });
      return success({
        id: voice.id,
        name: voice.name,
        referenceAudio: `data:${voice.sampleMimeType};base64,${bytes.toString("base64")}`,
        transcript: voice.transcript,
      });
    } catch (error) {
      logger.error("Failed to load custom voice", parseError(error));
      return fail({
        message: t("errors.server.title"),
        errorType: ErrorResponseTypes.DATABASE_ERROR,
      });
    }
  }
}
