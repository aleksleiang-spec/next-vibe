/**
 * Storage adapter factory for chat file attachments
 * Supports both S3 and local filesystem storage
 */

import { agentEnv } from "../../env";
import { LocalStorageAdapter } from "./local-adapter";
import { S3StorageAdapter } from "./s3-adapter";

export interface ByteRange {
  start: number;
  end: number;
}

export interface StoredFileContent {
  body: ReadableStream<Uint8Array<ArrayBuffer>>;
  length: number;
}

// ─── File Storage Types ───────────────────────────────────────────────────────

export interface FileMetadata {
  id: string;
  filename: string;
  originalFilename: string;
  mimeType: string;
  size: number;
  uploadedAt: Date;
  uploadedBy?: string;
  /**
   * Owning lead for files from incognito threads and guests' standalone tool
   * runs (no server-side thread row). Serving matches it against the
   * caller's leadId, so the same browser keeps access whether or not the
   * user is logged in. The guest-media-cleanup job applies retention to these
   * files, including incognito uploads made while signed in.
   */
  leadId?: string;
  threadId: string;
  messageId?: string;
}

export interface FileListOptions {
  strict?: boolean;
  signal?: AbortSignal;
  /** Only return files uploaded after this cutoff. */
  uploadedAfter?: Date;
  fileIdPrefix?: string;
}

export interface FileUploadMetadata {
  filename: string;
  mimeType: string;
  threadId: string;
  messageId?: string;
  userId?: string;
  leadId?: string;
  /** First two UUID groups followed by a hyphen, for prefix-scoped listings. */
  fileIdPrefix?: string;
}

export interface StorageAdapter {
  /**
   * Upload a file and return its metadata and URL
   */
  uploadFile(
    file: File | Buffer,
    metadata: FileUploadMetadata,
  ): Promise<{
    url: string;
    fileId: string;
    metadata: FileMetadata;
  }>;

  /**
   * Delete a file by its ID. Pass the owning threadId when known: it skips the
   * search across every thread namespace.
   */
  deleteFile(fileId: string, threadId?: string): Promise<void>;

  /**
   * Strict, idempotent, permanent deletes for the guest media cleanup and the
   * storage purge: on a versioned bucket every version of the object goes.
   */
  deleteFileContent(file: FileMetadata, signal?: AbortSignal): Promise<void>;
  deleteFileMetadata(file: FileMetadata): Promise<void>;
  writeFileMetadata(file: FileMetadata): Promise<void>;

  /**
   * Get a file's public URL
   */
  getFileUrl(fileId: string): Promise<string>;

  /**
   * Get file metadata. Pass the owning threadId when known: it reads the one
   * metadata object directly instead of searching every thread namespace
   * (on S3 that search lists the whole bucket per call).
   * A strict scoped S3 read rejects on failures other than a missing key.
   */
  getFileMetadata(
    fileId: string,
    threadId?: string,
    options?: { strict: boolean },
  ): Promise<FileMetadata | null>;

  /**
   * Check if a file exists
   */
  fileExists(fileId: string): Promise<boolean>;

  /**
   * Read file contents as base64
   * Used for passing file data to AI when processing message history
   */
  readFileAsBase64(fileId: string, threadId: string): Promise<string | null>;

  /**
   * Read a file's raw bytes plus its metadata with one metadata lookup.
   * Used to serve files: no base64 round trip on the event loop (a video was
   * encoded to base64 and decoded back per request, prod lag 2026-11-25).
   */
  readFileBytes(
    fileId: string,
    threadId: string,
  ): Promise<{ bytes: Buffer; metadata: FileMetadata } | null>;

  /** Size of the stored bytes, without opening a response body. */
  getFileSize(threadId: string, filename: string): Promise<number | null>;

  /** Open the stored bytes by filename, optionally for an inclusive byte range. */
  readFileContent(
    threadId: string,
    filename: string,
    range?: ByteRange,
  ): Promise<StoredFileContent | null>;

  /**
   * List all file metadata entries within a given threadId namespace.
   * Used for cleanup tasks that need to enumerate files without knowing their IDs.
   */
  listFilesByThread(
    threadId: string,
    options?: FileListOptions,
  ): Promise<FileMetadata[]>;

  /**
   * List every threadId namespace that holds files (stored threads, incognito
   * threads, standalone tool namespaces, caches). Used by storage cleanup jobs.
   */
  listThreadIds(signal?: AbortSignal): Promise<string[]>;
}

let storageInstance: StorageAdapter | null = null;

/**
 * Get or create the storage adapter instance (singleton)
 */
export function getStorageAdapter(): StorageAdapter {
  if (storageInstance) {
    return storageInstance;
  }

  if (agentEnv.CHAT_STORAGE_TYPE === "s3") {
    storageInstance = new S3StorageAdapter();
  } else {
    storageInstance = new LocalStorageAdapter();
  }

  return storageInstance;
}
