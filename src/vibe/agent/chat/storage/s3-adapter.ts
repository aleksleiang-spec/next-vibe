/**
 * S3 storage adapter for chat file attachments
 */

import { Readable } from "node:stream";

import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  ListObjectsV2Command,
  ListObjectVersionsCommand,
  PutObjectCommand,
  S3Client,
  S3ServiceException,
} from "@aws-sdk/client-s3";

import { RunningTaskRegistry } from "../../../tasks/watchdog/registry";
import { agentEnv } from "../../env";
import { createStorageFileId } from "./file-id";
import type {
  ByteRange,
  FileListOptions,
  FileMetadata,
  FileUploadMetadata,
  StorageAdapter,
  StoredFileContent,
} from "./index";
import { streamS3NodeBody } from "./s3-body-stream";
import { buildStorageFileUrl, isSinglePathSegment } from "./url-utils";

// S3 SDK XML parsing runs on the application thread. Keep pages small and
// yield between pages so guest cleanup never stalls concurrent HTTP traffic.
const ATTACHMENT_LIST_PAGE_SIZE = 25;
/** Version listing pages read per permanent delete (1000 entries each). */
const MAX_VERSION_LIST_PAGES = 10;

/**
 * Yield a full macrotask timer turn so event-loop lag tickers and HTTP
 * readiness probes run between consecutive S3 list/metadata operations.
 */
function yieldToEventLoop(): Promise<void> {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, 0);
  });
}

export class S3StorageAdapter implements StorageAdapter {
  private client!: S3Client;
  private bucket!: string;
  private publicUrlBase?: string;

  constructor() {
    if (agentEnv.CHAT_STORAGE_TYPE !== "s3") {
      return;
    }

    this.bucket = agentEnv.S3_BUCKET;
    this.publicUrlBase = agentEnv.S3_PUBLIC_URL_BASE;

    this.client = new S3Client({
      region: agentEnv.S3_REGION,
      endpoint: agentEnv.S3_ENDPOINT,
      credentials: {
        accessKeyId: agentEnv.S3_ACCESS_KEY_ID,
        secretAccessKey: agentEnv.S3_SECRET_ACCESS_KEY,
      },
      forcePathStyle: true,
      // HA S2 reaches MinIO over WireGuard: a black-holed connect must fail
      // in seconds (the SDK then retries on a fresh socket, maxAttempts 3)
      // instead of hanging for the OS TCP timeout; a stalled transfer is cut
      // after a minute without bytes.
      requestHandler: {
        connectionTimeout: 5_000,
        requestTimeout: 60_000,
      },
    });
    this.client.middlewareStack.add(
      (next, context) =>
        (args): ReturnType<typeof next> => {
          const endPhase = RunningTaskRegistry.beginPhase(
            `s3:${context.commandName ?? "unknown"}`,
          );
          return next(args).finally(endPhase);
        },
      { step: "deserialize", name: "traceS3Lag" },
    );
    // The SDK's logger middleware walks every response through the schema
    // sensitive-field filter even with the default no-op logger (it calls
    // NoOpLogger.info with the filtered output). Profiled as the hot frame
    // of 1.3-1.9 s event-loop stalls during guest-media-cleanup on prod
    // (2026-11-25 06:00 UTC, ~1,900 List/Get calls). No logger is configured
    // here, so the middleware only burns CPU.
    this.client.middlewareStack.remove("loggerMiddleware");
  }

  async uploadFile(
    file: File | Buffer,
    metadata: FileUploadMetadata,
  ): Promise<{
    url: string;
    fileId: string;
    metadata: FileMetadata;
  }> {
    const fileId = createStorageFileId(metadata.fileIdPrefix);
    if (agentEnv.CHAT_STORAGE_TYPE !== "s3") {
      return {
        url: "",
        fileId,
        metadata: {
          id: fileId,
          filename: metadata.filename,
          originalFilename: metadata.filename,
          mimeType: metadata.mimeType,
          size: 0,
          uploadedAt: new Date(),
          threadId: metadata.threadId,
        },
      };
    }

    const ext = metadata.filename.split(".").pop();
    const storedFilename = `${fileId}${ext ? `.${ext}` : ""}`;

    // Key structure: chat-attachments/{threadId}/{fileId}.{ext}
    const fileKey = `chat-attachments/${metadata.threadId}/${storedFilename}`;

    let buffer: Buffer;
    let size: number;

    if (Buffer.isBuffer(file)) {
      buffer = file;
      size = buffer.length;
    } else {
      // File type - convert to Buffer
      const arrayBuffer = await (file as File).arrayBuffer();
      buffer = Buffer.from(arrayBuffer);
      size = (file as File).size;
    }

    // Upload the file to S3
    const uploadCommand = new PutObjectCommand({
      Bucket: this.bucket,
      Key: fileKey,
      Body: buffer,
      ContentType: metadata.mimeType,
    });

    await this.client.send(uploadCommand);

    // Store metadata as a separate JSON object in S3
    const fileMetadata: FileMetadata = {
      id: fileId,
      filename: storedFilename,
      originalFilename: metadata.filename,
      mimeType: metadata.mimeType,
      size,
      uploadedAt: new Date(),
      uploadedBy: metadata.userId,
      leadId: metadata.leadId,
      threadId: metadata.threadId,
      messageId: metadata.messageId,
    };

    await this.writeFileMetadata(fileMetadata);

    // Generate URL
    const url = this.publicUrlBase
      ? `${this.publicUrlBase}/${fileKey}`
      : buildStorageFileUrl(metadata.threadId, storedFilename);

    return {
      url,
      fileId,
      metadata: fileMetadata,
    };
  }

  async deleteFile(fileId: string, threadId?: string): Promise<void> {
    if (agentEnv.CHAT_STORAGE_TYPE !== "s3") {
      return;
    }

    const metadata = threadId
      ? await this.readMetadataObject(
          `chat-attachments/${threadId}/.metadata/${fileId}.json`,
        )
      : await this.getFileMetadata(fileId);
    if (!metadata) {
      return;
    }

    const fileKey = `chat-attachments/${metadata.threadId}/${metadata.filename}`;
    const metadataKey = `chat-attachments/${metadata.threadId}/.metadata/${fileId}.json`;

    // Delete the file
    try {
      const deleteFileCommand = new DeleteObjectCommand({
        Bucket: this.bucket,
        Key: fileKey,
      });
      await this.client.send(deleteFileCommand);
    } catch {
      // File already deleted or doesn't exist
    }

    // Delete the metadata
    try {
      const deleteMetadataCommand = new DeleteObjectCommand({
        Bucket: this.bucket,
        Key: metadataKey,
      });
      await this.client.send(deleteMetadataCommand);
    } catch {
      // Metadata already deleted or doesn't exist
    }
  }

  async getFileUrl(fileId: string): Promise<string> {
    const metadata = await this.getFileMetadata(fileId);
    if (!metadata) {
      return "";
    }

    const fileKey = `chat-attachments/${metadata.threadId}/${metadata.filename}`;

    if (this.publicUrlBase) {
      return `${this.publicUrlBase}/${fileKey}`;
    }

    return buildStorageFileUrl(metadata.threadId, metadata.filename);
  }

  async deleteFileContent(
    file: FileMetadata,
    signal?: AbortSignal,
  ): Promise<void> {
    await this.deleteAllVersions(
      `chat-attachments/${file.threadId}/${file.filename}`,
      signal,
    );
  }

  async deleteFileMetadata(file: FileMetadata): Promise<void> {
    await this.deleteAllVersions(
      `chat-attachments/${file.threadId}/.metadata/${file.id}.json`,
      AbortSignal.timeout(10_000),
    );
  }

  /**
   * Remove an object for good. The prod bucket is versioned (MinIO S1->S2
   * replication requires it), so a plain DeleteObject only adds a delete
   * marker and the bytes stay behind as a noncurrent version. This deletes
   * every version and delete marker of the exact key by VersionId; with
   * delete replication on, the replica drops them too. An unversioned bucket
   * lists one "null" version, which deletes the same way. Nothing listed
   * (already gone): one plain delete, which is a no-op.
   */
  private async deleteAllVersions(
    key: string,
    signal?: AbortSignal,
  ): Promise<void> {
    const versionIds: string[] = [];
    let keyMarker: string | undefined;
    let versionIdMarker: string | undefined;
    for (let page = 0; page < MAX_VERSION_LIST_PAGES; page++) {
      const listing = await this.client.send(
        new ListObjectVersionsCommand({
          Bucket: this.bucket,
          Prefix: key,
          KeyMarker: keyMarker,
          VersionIdMarker: versionIdMarker,
        }),
        { abortSignal: signal },
      );
      for (const entry of [
        ...(listing.Versions ?? []),
        ...(listing.DeleteMarkers ?? []),
      ]) {
        // Prefix match: skip longer keys that merely start with this one.
        if (entry.Key === key && entry.VersionId) {
          versionIds.push(entry.VersionId);
        }
      }
      if (!listing.IsTruncated) {
        break;
      }
      keyMarker = listing.NextKeyMarker;
      versionIdMarker = listing.NextVersionIdMarker;
    }

    if (versionIds.length === 0) {
      await this.client.send(
        new DeleteObjectCommand({ Bucket: this.bucket, Key: key }),
        { abortSignal: signal },
      );
      return;
    }
    for (const versionId of versionIds) {
      await this.client.send(
        new DeleteObjectCommand({
          Bucket: this.bucket,
          Key: key,
          VersionId: versionId,
        }),
        { abortSignal: signal },
      );
    }
  }

  async writeFileMetadata(file: FileMetadata): Promise<void> {
    await this.client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: `chat-attachments/${file.threadId}/.metadata/${file.id}.json`,
        Body: JSON.stringify(file, null, 2),
        ContentType: "application/json",
      }),
    );
  }

  async getFileMetadata(
    fileId: string,
    threadId?: string,
    options?: { strict: boolean },
  ): Promise<FileMetadata | null> {
    if (
      agentEnv.CHAT_STORAGE_TYPE !== "s3" ||
      !isSinglePathSegment(fileId) ||
      (threadId !== undefined && !isSinglePathSegment(threadId))
    ) {
      return null;
    }

    if (threadId) {
      return this.readMetadataObject(
        `chat-attachments/${threadId}/.metadata/${fileId}.json`,
        options,
      );
    }

    // Search through all thread directories for this fileId
    // List all objects under chat-attachments/
    try {
      const { keys } = await this.listAllKeys("chat-attachments/");

      // Find all .metadata directories and check for our fileId
      for (const key of keys) {
        // Check if this is a metadata file for our fileId
        if (key.includes("/.metadata/") && key.endsWith(`/${fileId}.json`)) {
          const metadata = await this.readMetadataObject(key);
          if (metadata) {
            return metadata;
          }
        }
      }
    } catch {
      // Bucket or prefix doesn't exist
      return null;
    }

    return null;
  }

  async fileExists(fileId: string): Promise<boolean> {
    if (agentEnv.CHAT_STORAGE_TYPE !== "s3") {
      return false;
    }

    const metadata = await this.getFileMetadata(fileId);
    if (!metadata) {
      return false;
    }

    try {
      const fileKey = `chat-attachments/${metadata.threadId}/${metadata.filename}`;
      const headCommand = new HeadObjectCommand({
        Bucket: this.bucket,
        Key: fileKey,
      });

      await this.client.send(headCommand);
      return true;
    } catch {
      return false;
    }
  }

  async readFileAsBase64(
    fileId: string,
    threadId: string,
  ): Promise<string | null> {
    const file = await this.readFileBytes(fileId, threadId);
    return file ? file.bytes.toString("base64") : null;
  }

  async readFileBytes(
    fileId: string,
    threadId: string,
  ): Promise<{ bytes: Buffer; metadata: FileMetadata } | null> {
    if (
      agentEnv.CHAT_STORAGE_TYPE !== "s3" ||
      !isSinglePathSegment(fileId) ||
      !isSinglePathSegment(threadId)
    ) {
      return null;
    }

    const metadata = await this.readMetadataObject(
      `chat-attachments/${threadId}/.metadata/${fileId}.json`,
    );
    if (!metadata || !isSinglePathSegment(metadata.filename)) {
      return null;
    }

    try {
      const fileResult = await this.client.send(
        new GetObjectCommand({
          Bucket: this.bucket,
          Key: `chat-attachments/${threadId}/${metadata.filename}`,
        }),
      );
      const fileBytes = await fileResult.Body?.transformToByteArray();
      if (!fileBytes) {
        return null;
      }
      // Wrap the received bytes without copying them.
      return {
        bytes: Buffer.from(
          fileBytes.buffer,
          fileBytes.byteOffset,
          fileBytes.byteLength,
        ),
        metadata,
      };
    } catch {
      // File doesn't exist or couldn't be read
      return null;
    }
  }

  async getFileSize(
    threadId: string,
    filename: string,
  ): Promise<number | null> {
    if (
      agentEnv.CHAT_STORAGE_TYPE !== "s3" ||
      !isSinglePathSegment(threadId) ||
      !isSinglePathSegment(filename)
    ) {
      return null;
    }
    try {
      const result = await this.client.send(
        new HeadObjectCommand({
          Bucket: this.bucket,
          Key: `chat-attachments/${threadId}/${filename}`,
        }),
      );
      return result.ContentLength ?? null;
    } catch {
      return null;
    }
  }

  async readFileContent(
    threadId: string,
    filename: string,
    range?: ByteRange,
  ): Promise<StoredFileContent | null> {
    if (
      agentEnv.CHAT_STORAGE_TYPE !== "s3" ||
      !isSinglePathSegment(threadId) ||
      !isSinglePathSegment(filename)
    ) {
      return null;
    }
    try {
      const result = await this.client.send(
        new GetObjectCommand({
          Bucket: this.bucket,
          Key: `chat-attachments/${threadId}/${filename}`,
          Range: range ? `bytes=${range.start}-${range.end}` : undefined,
        }),
      );
      if (!result.Body) {
        return null;
      }
      const body =
        result.Body instanceof Readable
          ? streamS3NodeBody(result.Body)
          : result.Body.transformToWebStream();
      if (
        result.ContentLength === undefined ||
        (range &&
          (!result.ContentRange?.startsWith(
            `bytes ${range.start}-${range.end}/`,
          ) ||
            result.ContentLength !== range.end - range.start + 1))
      ) {
        await body.cancel();
        return null;
      }
      return { body, length: result.ContentLength };
    } catch {
      return null;
    }
  }

  async listFilesByThread(
    threadId: string,
    options?: FileListOptions,
  ): Promise<FileMetadata[]> {
    if (agentEnv.CHAT_STORAGE_TYPE !== "s3") {
      return [];
    }

    const prefix = `chat-attachments/${threadId}/.metadata/${options?.fileIdPrefix ?? ""}`;
    const results: FileMetadata[] = [];

    try {
      const { keys } = await this.listAllKeys(prefix, {
        maxKeys: ATTACHMENT_LIST_PAGE_SIZE,
        signal: options?.signal,
        // Listings can round LastModified down to a whole second. The
        // metadata timestamp below applies the exact cache cutoff.
        modifiedAfter: options?.uploadedAfter
          ? new Date(options.uploadedAfter.getTime() - 1_000)
          : undefined,
      });

      for (const key of keys) {
        if (!key.endsWith(".json")) {
          continue;
        }
        const metadata = await this.readMetadataObject(key, options);
        if (
          metadata &&
          (!options?.uploadedAfter ||
            metadata.uploadedAt > options.uploadedAfter)
        ) {
          results.push(metadata);
        }
        await yieldToEventLoop();
      }
    } catch (error) {
      if (options?.strict) {
        return Promise.reject(error);
      }
      // Bucket/prefix doesn't exist - return empty
    }

    return results;
  }

  async listThreadIds(signal?: AbortSignal): Promise<string[]> {
    if (agentEnv.CHAT_STORAGE_TYPE !== "s3") {
      return [];
    }

    const root = "chat-attachments/";
    const { prefixes } = await this.listAllKeys(root, {
      delimiter: "/",
      maxKeys: ATTACHMENT_LIST_PAGE_SIZE,
      signal,
    });
    return prefixes
      .map((prefix) => prefix.slice(root.length).replace(/\/$/, ""))
      .filter((threadId) => threadId.length > 0);
  }

  /**
   * List every key (and, with a delimiter, every common prefix) under a
   * prefix, following continuation tokens past the 1000-object page limit.
   */
  private async listAllKeys(
    prefix: string,
    options?: {
      delimiter?: string;
      maxKeys?: number;
      signal?: AbortSignal;
      modifiedAfter?: Date;
    },
  ): Promise<{ keys: string[]; prefixes: string[] }> {
    const keys: string[] = [];
    const prefixes: string[] = [];
    let continuationToken: string | undefined;

    do {
      const response = await this.client.send(
        new ListObjectsV2Command({
          Bucket: this.bucket,
          Prefix: prefix,
          Delimiter: options?.delimiter,
          MaxKeys: options?.maxKeys,
          ContinuationToken: continuationToken,
        }),
        { abortSignal: options?.signal },
      );
      for (const obj of response.Contents ?? []) {
        if (
          obj.Key &&
          (!options?.modifiedAfter ||
            !obj.LastModified ||
            obj.LastModified > options.modifiedAfter)
        ) {
          keys.push(obj.Key);
        }
      }
      for (const common of response.CommonPrefixes ?? []) {
        if (common.Prefix) {
          prefixes.push(common.Prefix);
        }
      }
      continuationToken = response.IsTruncated
        ? response.NextContinuationToken
        : undefined;
      if (continuationToken) {
        await yieldToEventLoop();
      }
    } while (continuationToken);

    return { keys, prefixes };
  }

  private async readMetadataObject(
    key: string,
    options?: { strict?: boolean; signal?: AbortSignal },
  ): Promise<FileMetadata | null> {
    try {
      const result = await this.client.send(
        new GetObjectCommand({ Bucket: this.bucket, Key: key }),
        { abortSignal: options?.signal },
      );
      const body = await result.Body?.transformToString();
      if (!body) {
        return null;
      }
      const metadata = JSON.parse(body) as FileMetadata;
      // Convert uploadedAt string back to Date
      metadata.uploadedAt = new Date(metadata.uploadedAt);
      return metadata;
    } catch (error) {
      if (
        options?.strict &&
        !(error instanceof S3ServiceException && error.name === "NoSuchKey")
      ) {
        return Promise.reject(error);
      }
      // Missing or unreadable metadata object
      return null;
    }
  }
}
