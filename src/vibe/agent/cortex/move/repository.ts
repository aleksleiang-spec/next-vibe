import "server-only";

import { and, eq, sql } from "drizzle-orm";
import {
  rootlessToolExecutionContext,
  type ToolExecutionContext,
} from "next-vibe/core/execution-context";
import {
  type CountryLanguage,
  defaultLocale,
} from "next-vibe/core/i18n/core/config";
import type { RemoteEventHandlerProps } from "next-vibe/core/route/handler-realtime";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import { createEndpointEmitter } from "next-vibe/realtime/core/emitter";

import { cortexNodes } from "../db";
import { CortexCreditFeature, CortexNodeType } from "../enum";
import {
  ensureParentDirs,
  escapeLikePattern,
  getMountPrefix,
  getNode,
  getVirtualTemplateEntries,
  isValidPath,
  isVirtualWritable,
  isWritablePath,
  materializeTemplateEntries,
  normalizePath,
  normalizeToCanonicalPath,
  pathExists,
  tombstoneTemplateEntries,
} from "../repository";
import moveDefinitions from "./definition";
import { type CortexMoveT, scopedTranslation } from "./i18n";

export class CortexMoveRepository {
  static async moveNode({
    userId,
    user,
    locale,
    from: rawFrom,
    to: rawTo,
    logger,
    t,
    relayed = false,
    toolExecutionContext,
  }: {
    userId: string;
    user: JwtPrivatePayloadType;
    locale: CountryLanguage;
    from: string;
    to: string;
    logger: EndpointLogger;
    t: CortexMoveT;
    /**
     * True when invoked from a cross-instance applier (the move was already
     * performed on the origin and relayed here). Suppresses the `node-moved`
     * emit so the event is not relayed back, preventing an infinite ping-pong.
     */
    relayed?: boolean;
    /** Fixture chain of the calling execution — the embedding call binds it. */
    toolExecutionContext: ToolExecutionContext;
  }): Promise<
    ResponseType<{
      responseFrom: string;
      responseTo: string;
      nodesAffected: number;
    }>
  > {
    const from = normalizeToCanonicalPath(normalizePath(rawFrom), locale);
    const to = normalizeToCanonicalPath(normalizePath(rawTo), locale);

    if (!isValidPath(from) || !isValidPath(to)) {
      return fail({
        message: t("post.errors.validation.title"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }

    // Virtual writable mount - both paths must share the same mount
    const fromMount = getMountPrefix(from, locale);
    const toMount = getMountPrefix(to, locale);
    if (isVirtualWritable(from) || isVirtualWritable(to)) {
      if (fromMount !== toMount) {
        // Cross-mount moves are forbidden
        return fail({
          message: t("post.errors.forbidden.title"),
          errorType: ErrorResponseTypes.FORBIDDEN,
        });
      }
      if (!fromMount || !isVirtualWritable(from)) {
        return fail({
          message: t("post.errors.forbidden.title"),
          errorType: ErrorResponseTypes.FORBIDDEN,
        });
      }
      try {
        const { resolveVirtualMove } = await import("../mounts/resolver");
        const result = await resolveVirtualMove(
          { userId, user, locale, logger, toolExecutionContext },
          from,
          to,
          fromMount,
        );
        if (!result) {
          return fail({
            message: t("post.errors.validation.title"),
            errorType: ErrorResponseTypes.VALIDATION_ERROR,
          });
        }
        return success({
          responseFrom: result.from,
          responseTo: result.to,
          nodesAffected: 1,
        });
      } catch (error) {
        logger.error("Cortex virtual move failed", parseError(error), {
          from,
          to,
        });
        return fail({
          message: t("post.errors.server.title"),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }
    }

    if (!isWritablePath(from, locale) || !isWritablePath(to, locale)) {
      return fail({
        message: t("post.errors.forbidden.title"),
        errorType: ErrorResponseTypes.FORBIDDEN,
      });
    }

    if (from === to) {
      return fail({
        message: t("post.errors.validation.title"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }

    // Check source exists. Platform templates shown by list/read have no row
    // until written; they count as a source and are materialized below.
    const virtualSources = await getVirtualTemplateEntries(
      userId,
      locale,
      from,
    );
    const sourceExists =
      virtualSources.length > 0 || (await pathExists(userId, from));
    if (!sourceExists) {
      return fail({
        message: t("post.errors.notFound.title"),
        errorType: ErrorResponseTypes.NOT_FOUND,
      });
    }

    // Check destination doesn't exist
    const destExists = await pathExists(userId, to);
    if (destExists) {
      return fail({
        message: t("post.errors.conflict.title"),
        errorType: ErrorResponseTypes.CONFLICT,
      });
    }

    try {
      // Tombstones left at the destination by an earlier delete would collide
      // with the unique (userId, path) index once the live subtree lands there.
      // The moved rows supersede them, so drop them.
      await db
        .delete(cortexNodes)
        .where(
          and(
            eq(cortexNodes.userId, userId),
            eq(cortexNodes.isDeleted, true),
            sql`(${cortexNodes.path} = ${to} OR ${cortexNodes.path} LIKE ${`${escapeLikePattern(to)}/%`} ESCAPE ${"\\"})`,
          ),
        );

      // Ensure parent dirs for destination
      await ensureParentDirs(userId, to);

      // Give virtual template sources real rows so the bulk rename carries them.
      await materializeTemplateEntries(userId, virtualSources);

      // Atomic bulk rename: update the node itself + all children
      const now = new Date();
      const result = await db
        .update(cortexNodes)
        .set({
          path: sql`CASE
            WHEN ${cortexNodes.path} = ${from} THEN ${to}
            ELSE ${to} || substr(${cortexNodes.path}, ${from.length + 1})
          END`,
          updatedAt: now,
        })
        .where(
          and(
            eq(cortexNodes.userId, userId),
            eq(cortexNodes.isDeleted, false),
            sql`(${cortexNodes.path} = ${from} OR ${cortexNodes.path} LIKE ${`${escapeLikePattern(from)}/%`} ESCAPE ${"\\"})`,
          ),
        );

      // The templates now live at the destination: hide them at the source.
      await tombstoneTemplateEntries(userId, virtualSources);

      const nodesAffected = result.rowCount ?? 0;
      logger.info(`Cortex move: ${from} → ${to} (${nodesAffected} nodes)`);

      // Re-queue embedding for the moved node - path changed so embedding text changed
      try {
        const movedFile = await getNode(userId, to);
        if (
          movedFile?.id &&
          movedFile.nodeType === CortexNodeType.FILE &&
          movedFile.content !== null &&
          movedFile.content !== undefined
        ) {
          const { queueEmbedding } = await import("../embeddings/auto-embed");
          queueEmbedding(movedFile.id, to, movedFile.content, {
            billCredits: false,
            user,
            locale,
            logger,
            feature: CortexCreditFeature.EMBEDDING,
            toolExecutionContext,
          });
        }
      } catch {
        // Best-effort
      }

      // This op owns its `node-moved` event: the move the user submitted
      // (requestFields). The peer's onRemoteEvent re-runs moveNode. Server-only.
      // Suppressed when applying a relayed move (avoids re-relay ping-pong).
      if (!relayed) {
        createEndpointEmitter(
          moveDefinitions.POST,
          logger,
          user,
        )("node-moved", {
          requestData: { from, to },
        });
      }

      return success({
        responseFrom: from,
        responseTo: to,
        nodesAffected,
      });
    } catch (error) {
      logger.error("Cortex move failed", parseError(error), { from, to });
      return fail({
        message: t("post.errors.server.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Cross-instance applier for `node-moved`: re-run the move on this instance with
   * the relayed from/to. Reuses moveNode so there is one move code path.
   */
  static async applyRemoteMove({
    requestData,
    user,
    logger,
    locale,
  }: RemoteEventHandlerProps<
    typeof moveDefinitions.POST,
    "node-moved"
  >): Promise<void> {
    const { t } = scopedTranslation.scopedT(locale);
    const result = await this.moveNode({
      userId: user.id,
      user,
      locale: defaultLocale,
      from: requestData.from,
      to: requestData.to,
      logger,
      t,
      relayed: true,
      // Relayed applier — no fixture chain crosses instances; an explicit
      // thread-less context routes embeddings live.
      toolExecutionContext: rootlessToolExecutionContext(),
    });
    if (!result.success) {
      logger.error("Failed to apply remote cortex move", {
        message: result.message,
      });
      return;
    }
    createEndpointEmitter(moveDefinitions.POST, logger, user, {
      fanOut: false,
    })("node-moved", {
      requestData: { from: requestData.from, to: requestData.to },
    });
  }
}
