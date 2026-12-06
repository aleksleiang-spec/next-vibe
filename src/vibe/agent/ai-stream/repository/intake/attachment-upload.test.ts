import { describe, expect, spyOn, test } from "bun:test";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";

import { ChatMessageRole } from "../../../chat/enum";
import { scopedTranslation } from "../../stream/i18n";
import {
  type AttachmentUploadResult,
  chainAttachmentPersist,
  type StoredAttachment,
  toStoredAttachments,
} from "./attachment-upload";
import { createUserMessageWithAttachments } from "./messages";

test.each([DefaultFolderId.PRIVATE, DefaultFolderId.INCOGNITO])(
  "rejects an unsupported attachment before reading bytes in %s",
  async (rootFolderId) => {
    const logger = createEndpointLogger(false, defaultLocale);
    const error = spyOn(logger, "error").mockImplementation(() => undefined);
    const valid = new File(["saved sample"], "notes.txt", { type: "text/plain" });
    const invalid = new File(["<p>saved sample</p>"], "fixture.html", {
      type: "text/html",
    });
    const validRead = spyOn(valid, "arrayBuffer");
    const invalidRead = spyOn(invalid, "arrayBuffer");
    const { t } = scopedTranslation.scopedT(defaultLocale);
    const result = await createUserMessageWithAttachments({
      userMessageId: "message-fixture",
      operation: "send",
      hasToolConfirmations: false,
      isIncognito: rootFolderId === DefaultFolderId.INCOGNITO,
      threadId: "thread-fixture",
      rootFolderId,
      effectiveRole: ChatMessageRole.USER,
      effectiveContent: "",
      effectiveParentMessageId: null,
      userId: undefined,
      user: {
        isPublic: true,
        leadId: "lead-fixture",
        roles: [UserPermissionRole.PUBLIC],
      },
      attachments: [valid, invalid],
      logger,
      t,
    });
    expect(result).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.VALIDATION_ERROR,
      message: t("route.errors.fileTypeNotAllowed", { fileType: invalid.type }),
    });
    expect(validRead).not.toHaveBeenCalled();
    expect(invalidRead).not.toHaveBeenCalled();
    expect(error).toHaveBeenCalledWith(
      "[File Processing] File type not allowed",
      {
        mimeType: invalid.type,
        fileCount: 2,
        isIncognito: rootFolderId === DefaultFolderId.INCOGNITO,
        refusalDetail: {
          stage: "message-intake",
          operation: "send",
          sizeBytes: invalid.size,
          declaredTypePresent: true,
        },
      },
    );
  },
);

const stored: StoredAttachment[] = [
  {
    id: "file-1",
    url: "/api/storage/thread-1/file-1.png",
    filename: "shot.png",
    mimeType: "image/png",
    size: 6,
  },
];

const files = [{ mimeType: "image/png", size: 6 }];

describe("toStoredAttachments", () => {
  test("drops the inline base64 and every key outside the contract", () => {
    const result = toStoredAttachments([
      {
        id: "",
        url: "",
        filename: "shot.png",
        mimeType: "image/png",
        size: 6,
        data: "aGVsbG8h",
      },
    ]);
    expect(result).toEqual([
      { id: "", url: "", filename: "shot.png", mimeType: "image/png", size: 6 },
    ]);
    expect(JSON.stringify(result)).not.toContain("aGVsbG8h");
  });
});

describe("chainAttachmentPersist", () => {
  test("waits for the row insert even when the upload finished first", async () => {
    const logger = createEndpointLogger(false, defaultLocale);
    const row = Promise.withResolvers<void>();
    const order: string[] = [];
    const outcome = chainAttachmentPersist({
      uploadPromise: Promise.resolve({ success: true, data: stored }),
      rowWritten: row.promise.then(() => {
        order.push("insert");
        return undefined;
      }),
      persist: async (attachments) => {
        order.push("persist");
        expect(attachments).toEqual(stored);
        return 1;
      },
      userMessageId: "msg-1",
      threadId: "thread-1",
      files,
      logger,
    });

    await Bun.sleep(5);
    expect(order).toEqual([]);
    row.resolve();
    expect(await outcome).toEqual({
      success: true,
      userMessageId: "msg-1",
      attachments: stored,
    });
    expect(order).toEqual(["insert", "persist"]);
  });

  test("a row update that matched nothing is an error, not a success", async () => {
    const logger = createEndpointLogger(false, defaultLocale);
    const errorSpy = spyOn(logger, "error").mockImplementation(
      () => undefined,
    );
    const outcome = await chainAttachmentPersist({
      uploadPromise: Promise.resolve({ success: true, data: stored }),
      rowWritten: Promise.resolve(),
      persist: async () => 0,
      userMessageId: "msg-2",
      threadId: "thread-2",
      files,
      logger,
    });
    expect(outcome).toEqual({ success: false, userMessageId: "msg-2" });
    expect(errorSpy).toHaveBeenCalledTimes(1);
    expect(errorSpy.mock.calls[0]?.[1]).toMatchObject({
      messageId: "msg-2",
      threadId: "thread-2",
      mimeTypes: ["image/png"],
      sizes: [6],
      storedFileIds: ["file-1"],
    });
  });

  test("an upload failure is logged with context and never persists", async () => {
    const logger = createEndpointLogger(false, defaultLocale);
    const errorSpy = spyOn(logger, "error").mockImplementation(
      () => undefined,
    );
    let persisted = false;
    const failed: AttachmentUploadResult = {
      success: false,
      message: "File type not allowed",
    };
    const outcome = await chainAttachmentPersist({
      uploadPromise: Promise.resolve(failed),
      rowWritten: Promise.resolve(),
      persist: async () => {
        persisted = true;
        return 1;
      },
      userMessageId: "msg-3",
      threadId: "thread-3",
      files,
      logger,
    });
    expect(outcome.success).toBe(false);
    expect(persisted).toBe(false);
    expect(errorSpy.mock.calls[0]?.[1]).toMatchObject({
      messageId: "msg-3",
      threadId: "thread-3",
      errorMessage: "File type not allowed",
    });
  });

  test("a storage throw resolves to a logged failure instead of rejecting", async () => {
    const logger = createEndpointLogger(false, defaultLocale);
    const errorSpy = spyOn(logger, "error").mockImplementation(
      () => undefined,
    );
    const outcome = await chainAttachmentPersist({
      uploadPromise: Promise.reject(new Error("S3 PutObject timed out")),
      rowWritten: Promise.resolve(),
      persist: async () => 1,
      userMessageId: "msg-4",
      threadId: "thread-4",
      files,
      logger,
    });
    expect(outcome).toEqual({ success: false, userMessageId: "msg-4" });
    expect(errorSpy).toHaveBeenCalledTimes(1);
    expect(errorSpy.mock.calls[0]?.[1]).toMatchObject({
      messageId: "msg-4",
      threadId: "thread-4",
    });
  });
});
