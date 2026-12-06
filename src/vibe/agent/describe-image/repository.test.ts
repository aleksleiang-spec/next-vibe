import { afterEach, expect, it, mock, spyOn } from "bun:test";
import { coreEnv } from "next-vibe/core/env";
import { rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import { wrapErrorResponse } from "next-vibe/core/route/next-response";
import { ErrorResponseTypes, success } from "next-vibe/core/route/response.schema";
import type { JWTPublicPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { createEndpointLogger } from "next-vibe/logger/server";
import * as inferenceState from "next-vibe/remote-connection/inference-state";

import { CreditRepository } from "@/credits/repository";

import { ProviderFactory } from "../ai-stream/repository/core/infra";
import { ModalityResolver } from "../ai-stream/repository/core/modality-resolver";
import { imageVisionModelOptions } from "../ai-stream/vision-models";
import { buildStorageFilePath } from "../chat/storage/storage-url";
import { ChatFileRepository } from "../chat/threads/files/[threadId]/[filename]/repository";
import endpoints from "./definition";
import { scopedTranslation } from "./i18n";
import { DescribeImageRepository } from "./repository";

afterEach(() => mock.restore());

it("keeps an authorized PDF out of vision and returns localized guidance", async () => {
  const locale = "de-DE";
  const { t } = scopedTranslation.scopedT(locale);
  const logger = createEndpointLogger(false, locale);
  const info = spyOn(logger, "info").mockImplementation(() => undefined);
  const getBalance = spyOn(CreditRepository, "getBalance");
  const getProvider = spyOn(ProviderFactory, "getProviderForModel");
  const user: JWTPublicPayloadType = {
    isPublic: true,
    leadId: crypto.randomUUID(),
    roles: [UserPermissionRole.PUBLIC],
  };
  const fileUrl = buildStorageFilePath(crypto.randomUUID(), "document.pdf");
  const read = spyOn(ChatFileRepository, "getFile").mockResolvedValue({
    buffer: Buffer.from("%PDF-1.7"),
    contentType: "application/pdf",
  });

  const result = await DescribeImageRepository.describeImage(
    { fileUrl },
    user,
    locale,
    logger,
    t,
    undefined,
    rootlessToolExecutionContext(),
  );

  expect(result).toMatchObject({
    success: false,
    errorType: ErrorResponseTypes.INVALID_FORMAT_ERROR,
  });
  if (!result.success) {
    expect(result.message).toContain("Hänge die PDF im Chat an");
    const response = wrapErrorResponse(result, logger, locale, endpoints.POST);
    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.INVALID_FORMAT_ERROR,
      message: expect.stringContaining("Hänge die PDF im Chat an"),
    });
  }
  expect(read).toHaveBeenCalledTimes(1);
  expect(getProvider).not.toHaveBeenCalled();
  expect(getBalance).not.toHaveBeenCalled();
  expect(info).toHaveBeenCalledWith(
    OperationalOutcome.PDF_IMAGE_TOOL_REJECTED,
    {
      tool: "describe-image",
    },
  );
});

it.each([
  {
    path: "/en-US/example",
    status: 404,
    handled: true,
    location: undefined,
    terminal: undefined,
  },
  {
    path: "/api/en-US/example",
    status: 404,
    handled: false,
    location: undefined,
    terminal: undefined,
  },
  {
    path: "/en-US/example",
    status: 502,
    handled: false,
    location: undefined,
    terminal: undefined,
  },
  {
    path: "/example",
    status: 404,
    handled: true,
    location: "/en-US/missing?fixture=private",
    terminal: "app-page",
  },
  {
    path: "/example",
    status: 404,
    handled: false,
    location: "/api",
    terminal: "api",
  },
  {
    path: "/example",
    status: 404,
    handled: false,
    location: "/files/uploads",
    terminal: "files-uploads",
  },
  {
    path: "/example",
    status: 404,
    handled: false,
    location: "/uploads",
    terminal: "cortex-upload",
  },
  {
    path: "/example",
    status: 404,
    handled: false,
    location: "https://image-fixture.invalid/missing",
    terminal: null,
  },
  {
    path: "/example",
    status: 502,
    handled: false,
    location: "/en-US/missing",
    terminal: "app-page",
  },
])(
  "classifies a remote $status for $path via $location before vision dispatch",
  async ({ path, status, handled, location, terminal }) => {
    const locale = "de-DE";
    const { t } = scopedTranslation.scopedT(locale);
    const logger = createEndpointLogger(false, locale);
    const info = spyOn(logger, "info").mockImplementation(() => undefined);
    const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
    const dispatch = spyOn(ProviderFactory, "getProviderForModel");
    const deduct = spyOn(CreditRepository, "deductCreditsForModelUsage");
    spyOn(inferenceState, "getInstanceInferenceState").mockResolvedValue({
      hasSystem: false,
      forceSystem: false,
    });
    spyOn(ModalityResolver, "resolveImageVisionModel").mockReturnValue(
      imageVisionModelOptions[0] ?? null,
    );
    spyOn(CreditRepository, "getBalance").mockResolvedValue(
      success({
        total: 10,
        free: 10,
        permanent: 0,
        expiring: 0,
        earned: 0,
        capacity: 10,
        expiresAt: null,
      }),
    );
    const fileUrl = new URL(path, coreEnv.NEXT_PUBLIC_APP_URL).href;
    const download = spyOn(globalThis, "fetch").mockImplementation(
      Object.assign(
        async (input: RequestInfo | URL): Promise<Response> =>
          location && input === fileUrl
            ? new Response(null, { status: 302, headers: { location } })
            : new Response(null, { status }),
        { preconnect: (): void => undefined },
      ),
    );

    const result = await DescribeImageRepository.describeImage(
      { fileUrl },
      {
        isPublic: true,
        leadId: crypto.randomUUID(),
        roles: [UserPermissionRole.PUBLIC],
      },
      locale,
      logger,
      t,
      undefined,
      rootlessToolExecutionContext(),
    );

    expect(download).toHaveBeenCalledTimes(location ? 2 : 1);
    if (location) {
      expect(download.mock.calls[1]?.[0]).toBe(new URL(location, fileUrl).href);
    }
    expect(dispatch).not.toHaveBeenCalled();
    expect(deduct).not.toHaveBeenCalled();
    expect(result).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.NOT_FOUND,
    });
    if (handled && !result.success) {
      expect(result.expected).toBe(true);
      const response = wrapErrorResponse(result, logger, locale, endpoints.POST);
      expect(response.status).toBe(404);
      expect(await response.json()).toMatchObject({
        message: expect.stringContaining("Lade das Bild hoch"),
      });
      expect(info).toHaveBeenCalledWith(
        location
          ? OperationalOutcome.REDIRECTED_IMAGE_MISSING
          : OperationalOutcome.REMOTE_IMAGE_MISSING,
        { tool: "describe-image", status: 404 },
      );
      expect(warn).not.toHaveBeenCalled();
    } else {
      expect(info).not.toHaveBeenCalled();
      expect(warn).toHaveBeenCalledWith(
        "[DescribeImage] Remote media could not be loaded",
        expect.objectContaining({
          mediaDownload: expect.objectContaining({
            status,
            redirectHops: location ? 1 : 0,
            terminalOwnPathKind: terminal,
          }),
        }),
      );
    }
  },
);
