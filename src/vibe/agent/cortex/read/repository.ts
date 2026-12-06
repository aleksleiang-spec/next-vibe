import "server-only";

import { coreEnv } from "next-vibe/core/env";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  createFileResponse,
  ErrorResponseTypes,
  fail,
  fileResponseSecurityHeaders,
  type HandlerResponse,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
/**
 * Cortex Read Repository
 * Reads files from both the document workspace and virtual mounts
 */
import type { EndpointLogger } from "next-vibe/logger/types";

import {
  cortexAttachmentDisposition,
  cortexDocumentFilename,
  cortexDocumentMimeType,
  cortexDownloadUrl,
} from "../_shared/document-download";
import { CortexNodeType } from "../enum";
import {
  getMountPrefix,
  getNode,
  getPathValidationError,
  getRemovedTemplatePaths,
  isVirtualWritable,
  isWritablePath,
  normalizePath,
  normalizeToCanonicalPath,
} from "../repository";
import type { CortexReadResponseOutput } from "./definition";
import type { CortexReadT } from "./i18n";
import { type ReadLineRange, readLineRange } from "./line-range";

export class CortexReadRepository {
  /**
   * GET handler: the read result with its stable `downloadUrl`, or with
   * `download: true` the whole file itself (owner-only like every read).
   */
  static async readOrDownload({
    download,
    startLine,
    maxLines,
    locale,
    ...params
  }: {
    userId: string;
    user: JwtPrivatePayloadType;
    locale: CountryLanguage;
    path: string;
    download?: boolean;
    logger: EndpointLogger;
    t: CortexReadT;
  } & ReadLineRange): Promise<HandlerResponse<CortexReadResponseOutput>> {
    const result = await CortexReadRepository.readFile({
      ...params,
      locale,
      // A download is always the whole file.
      startLine: download ? undefined : startLine,
      maxLines: download ? undefined : maxLines,
    });
    if (!result.success) {
      return result;
    }
    const { responsePath, content } = result.data;
    if (download) {
      const contentType = cortexDocumentMimeType(responsePath);
      const body = Buffer.from(content, "utf8");
      return createFileResponse(body, contentType, {
        ...fileResponseSecurityHeaders(contentType),
        "Content-Disposition": cortexAttachmentDisposition(
          cortexDocumentFilename(responsePath),
        ),
        "Content-Length": String(body.length),
        "Cache-Control": "private, no-store",
      });
    }
    return success({
      ...result.data,
      downloadUrl: cortexDownloadUrl(
        coreEnv.NEXT_PUBLIC_APP_URL,
        locale,
        responsePath,
      ),
    });
  }

  static async readFile({
    userId,
    user,
    locale,
    path: rawPath,
    startLine,
    maxLines,
    logger,
    t,
  }: {
    userId: string;
    user: JwtPrivatePayloadType;
    locale: CountryLanguage;
    path: string;
    logger: EndpointLogger;
    t: CortexReadT;
  } & ReadLineRange): Promise<ResponseType<CortexReadResponseOutput>> {
    const path = normalizeToCanonicalPath(normalizePath(rawPath), locale);
    const range = { startLine, maxLines };

    const pathError = getPathValidationError(path);
    if (pathError !== null) {
      logger.warn("Cortex read rejected invalid file path", {
        endpoint: "cortex-read",
        pathError,
      });
      return fail({
        message: t("get.errors.validation.title"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }

    const mountPrefix = getMountPrefix(path, locale);

    // Virtual mount reads - delegate to mount resolvers
    if (mountPrefix && !isWritablePath(path, locale)) {
      const isAdmin =
        !user.isPublic && user.roles.includes(UserPermissionRole.ADMIN);
      return CortexReadRepository.readVirtualMount(
        userId,
        path,
        mountPrefix,
        range,
        logger,
        t,
        isAdmin,
        locale,
      );
    }

    // Document workspace read
    const node = await getNode(userId, path);
    if (!node) {
      // Fallback: check virtual templates. Path is already canonical (/memories/..., /documents/...).
      const { getAllTemplates } = await import("../seeds/templates");
      // A tombstone at a template path means the user deleted or moved it.
      const removed = await getRemovedTemplatePaths(userId);
      if (removed.has(path)) {
        return fail({
          message: t("get.errors.notFound.title"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }
      if (path.startsWith("/memories/")) {
        const templates = getAllTemplates(locale);
        const template = templates.find(
          (item) => item.seedOnlyNew && item.path === path,
        );
        if (template) {
          const content = template.content;
          return success({
            responsePath: path,
            ...readLineRange(content, range),
            size: Buffer.byteLength(content, "utf8"),
            readonly: false,
            nodeType: "file",
            updatedAt: new Date(),
          });
        }
      } else if (path.startsWith("/documents/")) {
        const templates = getAllTemplates(locale);
        const template = templates.find(
          (item) => item.updateIfUnchanged && item.path === path,
        );
        if (template) {
          const content = template.content;
          return success({
            responsePath: path,
            ...readLineRange(content, range),
            size: Buffer.byteLength(content, "utf8"),
            readonly: false,
            nodeType: "file",
            updatedAt: new Date(),
          });
        }
      }
      return fail({
        message: t("get.errors.notFound.title"),
        errorType: ErrorResponseTypes.NOT_FOUND,
      });
    }

    if (node.nodeType === CortexNodeType.DIR) {
      logger.warn("Cortex read rejected a directory", {
        endpoint: "cortex-read",
      });
      return fail({
        message: t("get.errors.validation.title"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }

    return success({
      responsePath: path,
      ...readLineRange(node.content ?? "", range),
      size: node.size,
      readonly: false,
      nodeType: "file",
      updatedAt: node.updatedAt,
    });
  }

  /**
   * Read from virtual mounts (/threads/, /memories/, /skills/, /tasks/)
   * These resolve to existing tables and render as markdown.
   */
  private static async readVirtualMount(
    userId: string,
    path: string,
    mountPrefix: string,
    range: ReadLineRange,
    logger: EndpointLogger,
    t: CortexReadT,
    isAdmin: boolean,
    locale: CountryLanguage,
  ): Promise<ResponseType<CortexReadResponseOutput>> {
    try {
      // Dynamic import to avoid pulling in all mount code at module load
      const { resolveVirtualRead } = await import("../mounts/resolver");
      const result = await resolveVirtualRead(
        userId,
        path,
        mountPrefix,
        isAdmin,
        locale,
      );

      if (!result) {
        // Path may be a directory in the virtual mount - render a listing summary
        const { resolveVirtualList } = await import("../mounts/resolver");
        const entries = await resolveVirtualList(
          userId,
          path,
          mountPrefix,
          isAdmin,
        );
        // Treat as a dir if it has entries OR if it's a known dir path (mount root or subdir)
        const isKnownDir =
          path === mountPrefix || path.startsWith(`${mountPrefix}/`);
        if (entries.length > 0 || isKnownDir) {
          const lines = [`# ${path}`, ""];
          for (const entry of entries) {
            const icon = entry.nodeType === "dir" ? "📁" : "📄";
            lines.push(`${icon} ${entry.name}`);
          }
          if (entries.length === 0) {
            lines.push("*(empty)*");
          }
          const content = lines.join("\n");
          return success({
            responsePath: path,
            content,
            size: Buffer.byteLength(content, "utf8"),
            truncated: false,
            readonly: true,
            nodeType: "dir",
            updatedAt: new Date(),
          });
        }
        return fail({
          message: t("get.errors.notFound.title"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }

      return success({
        responsePath: path,
        ...readLineRange(result.content, range),
        size: Buffer.byteLength(result.content, "utf8"),
        readonly: !isVirtualWritable(path),
        nodeType: result.nodeType,
        updatedAt: new Date(result.updatedAt),
      });
    } catch (error) {
      logger.error("Cortex virtual mount read failed", parseError(error), {
        path,
      });
      return fail({
        message: t("get.errors.server.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
