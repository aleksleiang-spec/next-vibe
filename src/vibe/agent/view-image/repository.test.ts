import { afterEach, expect, it, mock, spyOn } from "bun:test";
import { rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import type { JWTPublicPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { createEndpointLogger } from "next-vibe/logger/server";

import * as fetchCache from "../ai-stream/testing/fetch-cache";
import { buildStorageFilePath } from "../chat/storage/storage-url";
import { ChatFileRepository } from "../chat/threads/files/[threadId]/[filename]/repository";
import { scopedTranslation } from "./i18n";
import { ViewImageRepository } from "./repository";

afterEach(() => mock.restore());

it.each(["application/pdf", "application/octet-stream"])(
  "returns document guidance for a stored PDF served as %s",
  async (contentType) => {
    const locale = "en-US";
    const { t } = scopedTranslation.scopedT(locale);
    const logger = createEndpointLogger(false, locale);
    const info = spyOn(logger, "info").mockImplementation(() => undefined);
    const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
    const user: JWTPublicPayloadType = {
      isPublic: true,
      leadId: crypto.randomUUID(),
      roles: [UserPermissionRole.PUBLIC],
    };
    const url = buildStorageFilePath(crypto.randomUUID(), "document.pdf");
    const read = spyOn(ChatFileRepository, "getFile").mockResolvedValue({
      buffer: Buffer.from("%PDF-1.7"),
      contentType,
    });

    const result = await ViewImageRepository.viewImage(
      { url },
      user,
      t,
      locale,
      logger,
      rootlessToolExecutionContext(),
    );

    expect(result).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.INVALID_FORMAT_ERROR,
      message: expect.stringContaining("Attach the PDF to a chat"),
    });
    expect(read).toHaveBeenCalledTimes(1);
    expect(info).toHaveBeenCalledWith(
      OperationalOutcome.PDF_IMAGE_TOOL_REJECTED,
      { tool: "view-image" },
    );
    expect(warn).not.toHaveBeenCalled();
  },
);

it("reports failed storage resolution without logging the image URL", async () => {
  const locale = "en-US";
  const { t } = scopedTranslation.scopedT(locale);
  const logger = createEndpointLogger(false, locale);
  const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
  const user: JWTPublicPayloadType = {
    isPublic: true,
    leadId: crypto.randomUUID(),
    roles: [UserPermissionRole.PUBLIC],
  };
  const context = rootlessToolExecutionContext();
  const threadId = crypto.randomUUID();
  context.threadId = threadId;
  const url = `${buildStorageFilePath(threadId, "sample.jpg")}?download=fixture-name`;
  const read = spyOn(ChatFileRepository, "getFile").mockResolvedValue({
    buffer: Buffer.alloc(0),
    contentType: "text/plain",
    failure: "attachment-thread-deleted",
  });

  expect(
    await ViewImageRepository.viewImage(
      { url },
      user,
      t,
      locale,
      logger,
      context,
    ),
  ).toMatchObject({ success: false, errorType: ErrorResponseTypes.NOT_FOUND });
  expect(read).toHaveBeenCalledTimes(1);
  expect(warn).toHaveBeenCalledWith(
    "[ViewImage] Image not found or fetch failed",
    {
      stage: "reference-resolution",
      sourceKind: "thread-storage",
      suppliedExtension: "jpg",
      sameThread: true,
      resolvedMediaType: undefined,
      refusalDetail: { referenceFailure: "attachment-thread-deleted" },
      accessContext: { isPublic: true, referenceWasAbsolute: false },
    },
  );
  expect(JSON.stringify(warn.mock.calls)).not.toContain("fixture-name");
});

it("reports an upstream HTTP refusal without keeping the URL or body", async () => {
  const locale = "en-US";
  const { t } = scopedTranslation.scopedT(locale);
  const logger = createEndpointLogger(false, locale);
  const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
  const user: JWTPublicPayloadType = {
    isPublic: true,
    leadId: crypto.randomUUID(),
    roles: [UserPermissionRole.PUBLIC],
  };
  const fetchFixture = mock(
    async (): Promise<Response> =>
      new Response("private response", { status: 403 }),
  );
  spyOn(fetchCache, "createFixtureFetch").mockReturnValue(
    Object.assign(fetchFixture, { preconnect: (): void => undefined }),
  );

  const result = await ViewImageRepository.viewImage(
    { url: "https://192.0.2.55/image.png?fixture=private-value" },
    user,
    t,
    locale,
    logger,
    rootlessToolExecutionContext(),
  );
  expect(result).toMatchObject({
    success: false,
    errorType: ErrorResponseTypes.NOT_FOUND,
  });
  expect(fetchFixture).toHaveBeenCalledTimes(1);
  expect(warn).toHaveBeenCalledWith(
    "[ViewImage] Image not found or fetch failed",
    expect.objectContaining({
      fileReadFailure: { kind: "upstream-http", status: 403 },
    }),
  );
  expect(JSON.stringify(warn.mock.calls)).not.toMatch(
    /private value|private-value|private response|192\.0\.2/,
  );
});
