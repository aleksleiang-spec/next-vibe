/**
 * Chat File Serving Repository
 * Handles serving files from filesystem storage
 */

import fs from "node:fs/promises";
import path from "node:path";

import { S3ServiceException } from "@aws-sdk/client-s3";
import { eq } from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  createFileResponse,
  createStreamingResponse,
  type ErrorResponseType,
  ErrorResponseTypes,
  fail,
  fileResponseSecurityHeaders,
  type HandlerResponse,
} from "next-vibe/core/route/response.schema";
import { db } from "next-vibe/database";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { attachmentTargetTag } from "next-vibe/logger/attachment-target";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { withHttpFailureSource } from "next-vibe/logger/security-event";
import type { EndpointLogger } from "next-vibe/logger/types";

import { agentEnv } from "../../../../../env";
import { SKILL_AVATAR_STORAGE_NAMESPACE } from "../../../../../skills/constants";
import { chatFolders, chatThreads } from "../../../../db";
import { canViewThread } from "../../../../permissions/permissions";
import {
  PCM_PLAYBACK_FORMAT,
  PCM_PLAYBACK_PARAM,
} from "../../../../storage/audio-playback-url";
import {
  attachmentDisposition,
  DOWNLOAD_NAME_PARAM,
  sanitizeDownloadName,
} from "../../../../storage/download-name";
import {
  serveStoredFile,
  type StoredFileSource,
} from "../../../../storage/file-response";
import type { FileMetadata } from "../../../../storage/index";
import { getStorageAdapter } from "../../../../storage/index";
import { readInlineThreadImage } from "../../../../storage/inline-image";
import { findDeletedThreadNamespaces } from "../../../../storage/storage-purge/thread-deletion";
import { THREAD_TOMBSTONES_LIVE_AT } from "../../../../storage/thread-orphan-sweep/constants";
import { findReferencedNamespaces } from "../../../../storage/thread-orphan-sweep/references";
import { isThreadNamespaceCandidate } from "../../../../storage/thread-orphan-sweep/selection";
import {
  isSinglePathSegment,
  isStorageFileOwner,
} from "../../../../storage/url-utils";
import type { ChatFileResponseOutput } from "./definition";
import type { ChatFileUrlVariablesOutput } from "./definition";
import type { ChatFileT } from "./i18n";

/**
 * A thread-less, account-owned file written after thread deletes started
 * leaving tombstones belongs to a standalone tool run (CLI, MCP, tool page):
 * a chat deleted since then is tombstoned and refused before this check. An
 * older one may belong to a chat deleted before tombstones existed. (A 24 h
 * age window used here let files of chats deleted on 2026-12-04 through for
 * a day: prod report 2026-12-05.)
 */
function isPostTombstoneFile(uploadedAt: Date | string): boolean {
  const uploadedAtMs = new Date(uploadedAt).getTime();
  return (
    !Number.isNaN(uploadedAtMs) &&
    uploadedAtMs >= THREAD_TOMBSTONES_LIVE_AT.getTime()
  );
}

function describeAttachmentRequest(
  request?: Request,
): Record<string, string | boolean | null> {
  const requestUrl = request ? URL.parse(request.url) : null;
  const referer = URL.parse(request?.headers.get("referer") ?? "");
  const refererPage = referer?.pathname.match(
    /^\/(?:[a-z]{2}-(?:[A-Z]{2}|GLOBAL)\/)?(threads|create|skill|skills)(?:\/|$)/,
  )?.[1];
  const destination = request?.headers.get("sec-fetch-dest");
  const fetchSite = request?.headers.get("sec-fetch-site");
  const prefetch = [
    request?.headers.get("sec-purpose"),
    request?.headers.get("purpose"),
  ].some((value) => /(?:^|[;\s])prefetch(?:$|[;\s])/i.test(value ?? ""));
  return {
    transport: request ? "http" : "in-process",
    requestIntent: prefetch
      ? "prefetch"
      : request?.method === "HEAD"
        ? "head"
        : destination === "document" &&
            request?.headers.get("sec-fetch-user") === "?1"
          ? "user-activated-navigation"
          : null,
    refererPage: referer
      ? referer.origin === requestUrl?.origin
        ? (refererPage ?? "other")
        : "external"
      : null,
    destination:
      ["audio", "document", "empty", "image", "video"].find(
        (value) => value === destination,
      ) ?? null,
    fetchSite:
      ["same-origin", "same-site", "cross-site", "none"].find(
        (value) => value === fetchSite,
      ) ?? null,
    hasCookieHeader: request?.headers.has("cookie") ?? false,
    hasAuthorizationHeader: request?.headers.has("authorization") ?? false,
    downloadRequested:
      requestUrl?.searchParams.has(DOWNLOAD_NAME_PARAM) ?? false,
    rangeRequested: request?.headers.has("range") ?? false,
  };
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Direct browser tab / bookmark navigation to a file whose chat thread was
 * deleted and tombstoned, with no active app referer. Returning a localized
 * HTML 404 page gives the user a clean recovery link back to Chat while
 * keeping embedded media loads and in-app broken references at warn.
 */
export function isStaleDeletedAttachmentNavigation(
  denialCode: string,
  request: Request,
): boolean {
  if (denialCode !== "attachment-thread-deleted" || request.method !== "GET") {
    return false;
  }
  const requestUrl = URL.parse(request.url);
  return (
    request.headers.get("sec-fetch-mode") === "navigate" &&
    request.headers.get("sec-fetch-dest") === "document" &&
    request.headers.get("sec-fetch-user") === "?1" &&
    request.headers.get("referer") === null &&
    !(requestUrl?.searchParams.has(DOWNLOAD_NAME_PARAM) ?? false) &&
    !request.headers.has("range")
  );
}

export function buildDeletedAttachmentNotFoundResponse(
  locale: CountryLanguage,
  t: ChatFileT,
): Response {
  const lang = escapeHtml(locale.split("-")[0] ?? "en");
  const title = escapeHtml(t("get.errors.notFound.title"));
  const description = escapeHtml(t("get.errors.notFound.description"));
  const backLabel = escapeHtml(t("category"));
  const backHref = `/${escapeHtml(locale)}/threads`;
  const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <style>
    :root { color-scheme: light dark; }
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px; font-family: system-ui, -apple-system, sans-serif; background: Canvas; color: CanvasText; }
    main { max-width: 420px; width: 100%; border: 1px solid color-mix(in srgb, CanvasText 15%, transparent); border-radius: 12px; padding: 24px; }
    h1 { margin: 0 0 8px; font-size: 1.125rem; }
    p { margin: 0 0 18px; line-height: 1.5; opacity: 0.8; font-size: 0.9375rem; }
    a { display: inline-block; padding: 10px 16px; border-radius: 8px; text-decoration: none; font-weight: 500; background: CanvasText; color: Canvas; }
  </style>
</head>
<body>
  <main>
    <h1>${title}</h1>
    <p>${description}</p>
    <a href="${backHref}">${backLabel}</a>
  </main>
</body>
</html>`;
  return new Response(html, {
    status: 404,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy":
        "default-src 'none'; style-src 'unsafe-inline'",
    },
  });
}

export class ChatFileRepository {
  /**
   * Read the stored metadata JSON for a file within a thread namespace
   * (filesystem storage only).
   */
  private static async readFileMetadata(
    threadId: string,
    filename: string,
  ): Promise<FileMetadata | null> {
    const basePath = agentEnv.CHAT_STORAGE_PATH;
    if (
      !basePath ||
      typeof basePath !== "string" ||
      !isSinglePathSegment(threadId) ||
      !isSinglePathSegment(filename)
    ) {
      return null;
    }
    const fileId = filename.split(".")[0];
    if (!fileId || !isSinglePathSegment(fileId)) {
      return null;
    }
    const metadataPath = path.join(
      basePath,
      threadId,
      ".metadata",
      `${fileId}.json`,
    );
    // Security check: ensure the resolved path stays inside basePath (segment-aware)
    const relative = path.relative(basePath, metadataPath);
    if (
      relative === ".." ||
      relative.startsWith(`..${path.sep}`) ||
      path.isAbsolute(relative)
    ) {
      return null;
    }
    try {
      const metadataContent = await fs.readFile(metadataPath, "utf-8");
      return JSON.parse(metadataContent) as FileMetadata;
    } catch {
      return null;
    }
  }

  /**
   * Resolve a file's metadata regardless of the active storage backend.
   * Filesystem keeps the fast path-based read; S3/MinIO reads the
   * thread-scoped metadata object directly (never a bucket-wide search: the
   * old unpaginated listing only saw the first 1000 keys, so incognito files
   * in later threads 404'd as "Lead does not have permission"). Keeping this abstraction here is
   * what lets the serving route work when CHAT_STORAGE_TYPE=s3. Undefined
   * signals a logged storage failure, while null allows missing-sidecar fallback.
   */
  private static async resolveFileMetadata(
    threadId: string,
    filename: string,
    logger: EndpointLogger,
    authorizedThread: boolean,
  ): Promise<FileMetadata | null | undefined> {
    if (agentEnv.CHAT_STORAGE_TYPE === "filesystem") {
      return ChatFileRepository.readFileMetadata(threadId, filename);
    }
    const fileId = filename.split(".")[0];
    if (!fileId) {
      return null;
    }
    try {
      return await getStorageAdapter().getFileMetadata(fileId, threadId, {
        strict: true,
      });
    } catch (error) {
      logger.error("Chat file metadata lookup failed", {
        storageType: agentEnv.CHAT_STORAGE_TYPE,
        authorizedThread,
        failure:
          error instanceof S3ServiceException
            ? "service"
            : error instanceof SyntaxError
              ? "invalid-json"
              : "read",
        refusalDetail: {
          storageHttpStatus:
            error instanceof S3ServiceException
              ? (error.$metadata.httpStatusCode ?? null)
              : null,
          storageServiceCode:
            error instanceof S3ServiceException
              ? /^(?:NoSuchKey|NotFound|AccessDenied|SlowDown|ServiceUnavailable|InternalError|RequestTimeout|InvalidObjectState)$/.test(
                  error.name,
                )
                ? error.name
                : "other"
              : null,
          storageAttempts:
            error instanceof S3ServiceException
              ? (error.$metadata.attempts ?? null)
              : null,
          storageThrottled:
            error instanceof S3ServiceException
              ? (error.$retryable?.throttling ?? null)
              : null,
        },
      });
      return undefined;
    }
  }

  static async getFileSource(
    data: ChatFileUrlVariablesOutput,
    user: JwtPayloadType | undefined,
    logger: EndpointLogger,
    locale: CountryLanguage,
    request?: Request,
  ): Promise<StoredFileSource | null> {
    const lookup = await ChatFileRepository.lookupFileSource(
      data,
      user,
      logger,
      locale,
      request,
    );
    return lookup.source;
  }

  private static async lookupFileSource(
    data: ChatFileUrlVariablesOutput,
    user: JwtPayloadType | undefined,
    logger: EndpointLogger,
    locale: CountryLanguage,
    request?: Request,
  ): Promise<
    { source: StoredFileSource } | { source: null; denialCode: string }
  > {
    let fileMetadata: FileMetadata | null | undefined = null;
    let authorizedThread = false;
    // Check thread access permissions
    try {
      // Get thread
      const [thread] = await db
        .select()
        .from(chatThreads)
        .where(eq(chatThreads.id, data.threadId))
        .limit(1);

      // Check if user has permission to view the thread (and therefore its files)
      // Note: user can be a public user (isPublic=true) or authenticated user
      if (!user) {
        logger.error("User object not provided for file access");
        return { source: null, denialCode: "attachment-no-identity" };
      }

      if (!thread) {
        // A thread deleted on this instance: its files are gone or queued for
        // deletion. Refuse them even while an object remains (purge pending,
        // or a tool that was still running wrote one after the delete).
        const deletedNamespaces = await findDeletedThreadNamespaces(db, [
          data.threadId,
        ]);
        if (deletedNamespaces.size > 0) {
          logger.debug("Chat file refused: its thread was deleted", {
            threadId: data.threadId,
          });
          return { source: null, denialCode: "attachment-thread-deleted" };
        }
        // No server-side thread row: incognito threads and standalone tool
        // runs. Incognito/guest files carry the owning leadId (the same browser
        // keeps access whether logged in or not); a logged-in user's
        // standalone generations carry their user id.
        fileMetadata = await ChatFileRepository.resolveFileMetadata(
          data.threadId,
          data.filename,
          logger,
          false,
        );
        if (fileMetadata === undefined) {
          return {
            source: null,
            denialCode: "attachment-metadata-read-failed",
          };
        }
        if (!fileMetadata) {
          // Not a permission question: nothing exists under this thread id
          // (deleted file, wrong link, probe). Served as 404 like a denial.
          logger.error(
            "Chat file not found: no thread row and no file metadata",
            {
              storageType: agentEnv.CHAT_STORAGE_TYPE,
              isPublic: user.isPublic,
              isSkillAvatarNamespace:
                data.threadId === SKILL_AVATAR_STORAGE_NAMESPACE,
              refusalDetail: {
                ...describeAttachmentRequest(request),
                fileExtension:
                  /^\.(?:png|jpe?g|webp|gif|svg|mp4|webm|mp3|wav|pcm)$/i
                    .exec(path.extname(data.filename))?.[0]
                    ?.toLowerCase() ?? null,
              },
            },
          );
          return {
            source: null,
            denialCode: "attachment-no-thread-or-metadata",
          };
        }
        // Imported character avatars are public-read (copies of images the
        // source platform shows publicly; public skills show them to everyone).
        const isSkillAvatarNamespace =
          data.threadId === SKILL_AVATAR_STORAGE_NAMESPACE;
        const isPublicSkillAvatar =
          isSkillAvatarNamespace &&
          fileMetadata.mimeType.startsWith("image/") &&
          !fileMetadata.mimeType.includes("svg");
        if (!isPublicSkillAvatar && !isStorageFileOwner(fileMetadata, user)) {
          logger.error("Chat file owner mismatch without a server thread", {
            leadId: user.leadId,
            isPublic: user.isPublic,
            hasFileLeadId: !!fileMetadata.leadId,
            hasFileUploadedBy: !!fileMetadata.uploadedBy,
            hasCallerLeadId: Boolean(user.leadId),
            ownershipRule: user.isPublic ? "lead-only" : "account-or-lead",
            isSkillAvatarNamespace,
            fileMimeType: fileMetadata.mimeType,
            storageType: agentEnv.CHAT_STORAGE_TYPE,
            threadId: data.threadId,
            filename: data.filename,
            refusalDetail: describeAttachmentRequest(request),
          });
          return { source: null, denialCode: "attachment-owner-mismatch" };
        }
        // Account-owned files under a thread id without a thread row: a
        // standalone tool run, or a chat deleted before deletes tombstoned
        // their namespace (2026-12-04). Serve what a Studio generation or a
        // /v1 job still points to (the orphan sweep keeps those too) and
        // standalone results written after tombstones went live; refuse the
        // rest (prod report 2026-12-05).
        if (
          !isSkillAvatarNamespace &&
          !fileMetadata.leadId &&
          isThreadNamespaceCandidate(data.threadId) &&
          !isPostTombstoneFile(fileMetadata.uploadedAt)
        ) {
          const referenced = await findReferencedNamespaces([data.threadId]);
          if (!referenced.has(data.threadId.toLowerCase())) {
            logger.debug(
              "Chat file refused: account file of a thread that no longer exists",
              { threadId: data.threadId },
            );
            return {
              source: null,
              denialCode: "attachment-thread-gone-unreferenced",
            };
          }
        }
      } else {
        // Get folder for permission check
        let folder = null;
        if (thread.folderId) {
          [folder] = await db
            .select()
            .from(chatFolders)
            .where(eq(chatFolders.id, thread.folderId))
            .limit(1);
        }

        // Check thread access permissions - same logic as thread endpoint
        const hasAccess = await canViewThread(
          user,
          thread,
          folder,
          logger,
          locale,
        );

        if (!hasAccess) {
          logger.error("User does not have permission to access file", {
            userId: user.id || "public",
            isPublic: user.isPublic,
            threadId: data.threadId,
            threadUserId: thread.userId,
            threadRootFolderId: thread.rootFolderId,
            filename: data.filename,
            refusalDetail: {
              ...describeAttachmentRequest(request),
              moderationStatus: thread.moderationStatus,
              hasParentFolder: thread.folderId !== null,
              leadMatchesThread:
                thread.leadId === null ? null : user.leadId === thread.leadId,
            },
          });
          return {
            source: null,
            denialCode: "attachment-thread-access-denied",
          };
        }
        authorizedThread = true;
      }

      logger.debug("File access granted", {
        userId: user.id || "public",
        threadId: data.threadId,
        filename: data.filename,
      });
    } catch (error) {
      logger.error("Error checking thread permissions", {
        error: error instanceof Error ? error.message : String(error),
        threadId: data.threadId,
      });
      return { source: null, denialCode: "attachment-thread-check-failed" };
    }

    fileMetadata ??= await ChatFileRepository.resolveFileMetadata(
      data.threadId,
      data.filename,
      logger,
      authorizedThread,
    );
    if (!fileMetadata && authorizedThread) {
      const inline = await readInlineThreadImage(data.threadId, data.filename);
      if (inline) {
        return { source: inline };
      }
    }
    if (agentEnv.CHAT_STORAGE_TYPE === "filesystem") {
      // Older thread attachments can still be served without a sidecar.
      return {
        source: {
          threadId: data.threadId,
          filename: data.filename,
          contentType: fileMetadata?.mimeType ?? "application/octet-stream",
        },
      };
    }
    if (!fileMetadata) {
      return {
        source: null,
        denialCode:
          fileMetadata === undefined
            ? "attachment-metadata-read-failed"
            : "attachment-thread-has-no-matching-file",
      };
    }
    return {
      source: {
        threadId: data.threadId,
        filename: fileMetadata.filename,
        contentType: fileMetadata.mimeType || "application/octet-stream",
      },
    };
  }

  static async getFile(
    data: ChatFileUrlVariablesOutput,
    user: JwtPayloadType | undefined,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<{ buffer: Buffer; contentType: string; failure?: string }> {
    const lookup = await ChatFileRepository.lookupFileSource(
      data,
      user,
      logger,
      locale,
    );
    const { source } = lookup;
    if (source === null) {
      return {
        buffer: Buffer.alloc(0),
        contentType: "text/plain",
        failure: lookup.denialCode,
      };
    }
    let failure = "attachment-content-missing";
    try {
      if (source?.inlineBytes) {
        return {
          buffer: Buffer.from(source.inlineBytes),
          contentType: source.contentType,
        };
      }
      const file = await getStorageAdapter().readFileContent(
        source.threadId,
        source.filename,
      );
      if (file) {
        return {
          buffer: Buffer.from(await new Response(file.body).arrayBuffer()),
          contentType: source.contentType,
        };
      }
    } catch (error) {
      failure = "attachment-content-read-failed";
      logger.error("File not found", {
        operation: "read-content",
        storageType: agentEnv.CHAT_STORAGE_TYPE,
        errorType: error instanceof Error ? error.name : null,
        errorMessage: error instanceof Error ? error.message : String(error),
        threadId: data.threadId,
        filename: data.filename,
      });
    }
    return { buffer: Buffer.alloc(0), contentType: "text/plain", failure };
  }

  static async getFileResponse(
    urlPathParams: ChatFileUrlVariablesOutput,
    user: JwtPayloadType | undefined,
    logger: EndpointLogger,
    t: ChatFileT,
    locale: CountryLanguage,
    request?: Request,
  ): Promise<HandlerResponse<ChatFileResponseOutput>> {
    const headers = { "Cache-Control": "private, no-cache" };
    const notFound = (): ErrorResponseType =>
      fail({
        message: t("get.errors.notFound.title"),
        errorType: ErrorResponseTypes.NOT_FOUND,
      });
    if (request) {
      const lookup = await ChatFileRepository.lookupFileSource(
        urlPathParams,
        user,
        logger,
        locale,
        request,
      );
      if (lookup.source === null) {
        if (isStaleDeletedAttachmentNavigation(lookup.denialCode, request)) {
          logger.info(OperationalOutcome.DELETED_THREAD_ATTACHMENT_NAVIGATED, {
            storage: agentEnv.CHAT_STORAGE_TYPE,
          });
          return createStreamingResponse(
            buildDeletedAttachmentNotFoundResponse(locale, t),
          );
        }
        return withHttpFailureSource(
          logger,
          notFound(),
          "handler-result",
          lookup.denialCode,
          {
            ...describeAttachmentRequest(request),
            attachmentTargetTag: await attachmentTargetTag(
              request.url,
              request.url,
            ),
            storage: agentEnv.CHAT_STORAGE_TYPE,
          },
        );
      }
      const source = lookup.source;
      // ?download=<name>: the Media Studio download button asks for a
      // readable name; without it browsers keep `<uuid>.mp4` or a temp name.
      const query = new URL(request.url).searchParams;
      const requestedName = query.get(DOWNLOAD_NAME_PARAM);
      const downloadName = requestedName
        ? sanitizeDownloadName(requestedName, source.filename)
        : null;
      const pcmPreview =
        !query.has(DOWNLOAD_NAME_PARAM) &&
        source.contentType === "audio/pcm" &&
        source.filename.toLowerCase().endsWith(".pcm") &&
        query.get(PCM_PLAYBACK_PARAM) === PCM_PLAYBACK_FORMAT;
      const response = await serveStoredFile(
        source,
        request,
        {
          ...headers,
          ...fileResponseSecurityHeaders(source.contentType),
          ...(downloadName
            ? { "Content-Disposition": attachmentDisposition(downloadName) }
            : {}),
        },
        pcmPreview,
      );
      if (!response) {
        logger.error(
          pcmPreview
            ? "PCM speech preview could not be served"
            : "File not found in object storage",
          {
            storageType: agentEnv.CHAT_STORAGE_TYPE,
            operation: "serve-content",
            hasRange: request.headers.has("range"),
            method: request.method,
            fileMimeType: source.contentType,
          },
        );
        return withHttpFailureSource(
          logger,
          notFound(),
          "handler-result",
          pcmPreview
            ? "attachment-pcm-preview-failed"
            : "attachment-content-unavailable",
          {
            attachmentTargetTag: await attachmentTargetTag(
              request.url,
              request.url,
            ),
          },
        );
      }
      return createStreamingResponse(response);
    }
    const result = await ChatFileRepository.getFile(
      urlPathParams,
      user,
      logger,
      locale,
    );

    if (result.buffer.length === 0) {
      return notFound();
    }

    return createFileResponse(result.buffer, result.contentType, {
      ...headers,
      "Content-Length": String(result.buffer.length),
      "Accept-Ranges": "bytes",
    });
  }
}
