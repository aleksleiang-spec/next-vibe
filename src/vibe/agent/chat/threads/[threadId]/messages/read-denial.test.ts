import { expect, it, mock, spyOn } from "bun:test";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  success,
} from "next-vibe/core/route/response.schema";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { UserRolesRepository } from "next-vibe/identity/roles/repository";
import { PAGE_BUILD_HEADER_NAME } from "next-vibe/logger/page-build-header";
import {
  httpFailureSource,
  setHttpSecurityContext,
} from "next-vibe/logger/security-event";
import { createEndpointLogger } from "next-vibe/logger/server";
import { Platform } from "next-vibe/platforms/platforms";
import { NextRequest } from "next-vibe/ui/lib/request";

import { ChatMessageRole, ThreadModerationStatus } from "../../../enum";
import { scopedTranslation } from "./i18n";

const thread = {
  id: crypto.randomUUID(),
  userId: crypto.randomUUID(),
  leadId: null,
  rootFolderId: DefaultFolderId.PRIVATE,
  rolesView: null,
  moderationStatus: ThreadModerationStatus.VISIBLE,
  folderId: null,
};
const limit = mock(
  (): Promise<(typeof thread | { deletedAt: Date })[]> =>
    Promise.resolve([thread]),
);
const where = mock((): { limit: typeof limit } => ({ limit }));
const from = mock((): { where: typeof where } => ({ where }));
const select = mock((): { from: typeof from } => ({ from }));
void mock.module("next-vibe/database", () => ({ db: { select } }));

it("records the same owner-only gate for the HTTP and WS reads and keeps it server-side", async () => {
  const { MessagesRepository } = await import("./repository");
  const user: JwtPrivatePayloadType = {
    isPublic: false,
    id: crypto.randomUUID(),
    leadId: crypto.randomUUID(),
    roles: [],
  };
  const logger = createEndpointLogger(false, defaultLocale);
  const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
  const hasRole = spyOn(UserRolesRepository, "hasRole").mockResolvedValue(
    success(false),
  );
  try {
    const params = { threadId: thread.id };
    const result = await MessagesRepository.listMessages(
      params,
      user,
      scopedTranslation.scopedT(defaultLocale).t,
      logger,
      defaultLocale,
    );
    expect(result).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.FORBIDDEN,
    });
    expect(JSON.stringify(result)).not.toContain("owner-only");
    expect(
      await MessagesRepository.resolveSubscriptionChannel({
        user,
        urlPathParams: params,
        logger,
        locale: defaultLocale,
      }),
    ).toEqual({ kind: "deny" });
    expect(select).toHaveBeenCalledTimes(2);
    expect(hasRole).toHaveBeenCalledTimes(2);
    for (const operation of ["list-messages", "subscribe-messages"]) {
      expect(warn).toHaveBeenCalledWith("[Chat] Thread message access denied", {
        operation,
        gate: "owner-only",
        rootFolder: "private",
        accountOwner: "different-account",
        actor: "authenticated",
        hasParentFolder: false,
        refusalDetail: {
          leadRelationship: "unassigned",
          moderationStatus: thread.moderationStatus,
          parentFolderFound: false,
        },
      });
    }
    expect(
      await MessagesRepository.resolveSubscriptionChannel({
        user: { ...user, id: thread.userId },
        urlPathParams: params,
        logger,
        locale: defaultLocale,
      }),
    ).toEqual({ kind: "user" });
    expect(warn).toHaveBeenCalledTimes(2);
  } finally {
    hasRole.mockRestore();
    warn.mockRestore();
  }
});

it("reports missing threads for HTTP reads and writes without logging request values", async () => {
  const { MessagesRepository } = await import("./repository");
  const user: JwtPrivatePayloadType = {
    isPublic: false,
    id: crypto.randomUUID(),
    leadId: crypto.randomUUID(),
    roles: [],
  };
  const logger = createEndpointLogger(false, defaultLocale);
  const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
  const { t } = scopedTranslation.scopedT(defaultLocale);
  const params = { threadId: crypto.randomUUID() };
  const request = new NextRequest("https://example.test/api/en-US/messages");
  setHttpSecurityContext(logger, request.headers, undefined, request);
  limit
    .mockResolvedValueOnce([])
    .mockResolvedValueOnce([{ deletedAt: new Date(Date.now() - 5_000) }])
    .mockResolvedValueOnce([]);

  try {
    const read = await MessagesRepository.listMessages(
      { ...params, rootFolderId: DefaultFolderId.PRIVATE },
      user,
      t,
      logger,
      defaultLocale,
      { platform: Platform.NEXT_API, request },
    );
    const write = await MessagesRepository.createMessage(
      {
        ...params,
        rootFolderId: DefaultFolderId.PRIVATE,
        role: ChatMessageRole.USER,
        content: "Private fixture text",
      },
      {
        isPublic: true,
        leadId: user.leadId,
        roles: [UserPermissionRole.PUBLIC],
      },
      t,
      logger,
      defaultLocale,
    );
    for (const result of [read, write]) {
      expect(result).toMatchObject({
        success: false,
        errorType: ErrorResponseTypes.NOT_FOUND,
      });
    }
    expect(read.success ? null : httpFailureSource(read)).toEqual({
      stage: "handler-result",
      denialCode: "chat-list-thread-missing",
      evidence: {
        threadDeletion: "deleted-on-this-instance",
        deletionAgeMs: expect.any(Number),
      },
    });
    expect(warn.mock.calls).toEqual([
      [
        "[Chat] Thread missing for message request",
        {
          operation: "list-messages",
          actor: "authenticated",
          refusalDetail: {
            requestedRootFolder: DefaultFolderId.PRIVATE,
            threadId: params.threadId,
            platform: Platform.NEXT_API,
            reportedPageBuildId: null,
            threadDeletion: "deleted-on-this-instance",
            deletionAgeMs: expect.any(Number),
          },
        },
      ],
      [
        "[Chat] Thread missing for message request",
        {
          operation: "create-message",
          actor: "guest",
          refusalDetail: {
            requestedRootFolder: DefaultFolderId.PRIVATE,
            threadId: params.threadId,
          },
        },
      ],
    ]);
    expect(JSON.stringify(warn.mock.calls)).not.toContain("Private fixture text");
  } finally {
    warn.mockRestore();
  }
});

it.each([
  {
    state: "no-local-tombstone",
    mockTombstone: () => limit.mockResolvedValueOnce([]),
  },
  {
    state: "lookup-failed",
    mockTombstone: () =>
      limit.mockRejectedValueOnce(new Error("Fixture lookup failure")),
  },
])("keeps the message-list 404 when deletion evidence is $state", async ({
  state,
  mockTombstone,
}) => {
  const { MessagesRepository } = await import("./repository");
  const user: JwtPrivatePayloadType = {
    isPublic: false,
    id: crypto.randomUUID(),
    leadId: crypto.randomUUID(),
    roles: [],
  };
  const logger = createEndpointLogger(false, defaultLocale);
  const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
  const { t } = scopedTranslation.scopedT(defaultLocale);
  const request = new NextRequest("https://example.test/api/en-US/messages");
  setHttpSecurityContext(logger, request.headers, undefined, request);
  limit.mockResolvedValueOnce([]);
  mockTombstone();
  try {
    const result = await MessagesRepository.listMessages(
      { threadId: crypto.randomUUID(), rootFolderId: DefaultFolderId.PRIVATE },
      user,
      t,
      logger,
      defaultLocale,
      { platform: Platform.NEXT_API, request },
    );
    expect(result).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.NOT_FOUND,
      message: t("get.errors.notFound.title"),
    });
    const deletionEvidence = {
      threadDeletion: state,
      deletionAgeMs: null,
    };
    expect(result.success ? null : httpFailureSource(result)).toEqual({
      stage: "handler-result",
      denialCode: "chat-list-thread-missing",
      evidence: deletionEvidence,
    });
    expect(warn).toHaveBeenCalledWith(
      "[Chat] Thread missing for message request",
      expect.objectContaining({
        operation: "list-messages",
        refusalDetail: expect.objectContaining(deletionEvidence),
      }),
    );
  } finally {
    warn.mockRestore();
  }
});

it("reports an incognito list received on the server before reading the database", async () => {
  const { MessagesRepository } = await import("./repository");
  select.mockClear();
  const logger = createEndpointLogger(false, defaultLocale);
  const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
  const pageBuild = "c07ca1e49638cb708eb5b41a9087819500eff44f";
  try {
    const result = await MessagesRepository.listMessages(
      { threadId: thread.id, rootFolderId: DefaultFolderId.INCOGNITO },
      {
        isPublic: true,
        leadId: crypto.randomUUID(),
        roles: [UserPermissionRole.PUBLIC],
      },
      scopedTranslation.scopedT(defaultLocale).t,
      logger,
      defaultLocale,
      {
        platform: Platform.NEXT_API,
        request: {
          headers: new Headers({
            [PAGE_BUILD_HEADER_NAME]: pageBuild,
            "user-agent": "Firefox/140.0 private-user-agent-fixture",
            cookie: "session=private-cookie-fixture",
          }),
        },
      },
    );
    expect(result).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.FORBIDDEN,
    });
    expect(select).not.toHaveBeenCalled();
    expect(warn).toHaveBeenCalledWith(
      "[Chat] Incognito message list reached the server route",
      {
        operation: "list-messages",
        actor: "guest",
        refusalDetail: {
          platform: Platform.NEXT_API,
          hasHttpRequest: true,
          reportedPageBuildId: pageBuild,
          userAgentFamily: "firefox",
        },
      },
    );
    expect(JSON.stringify(warn.mock.calls)).not.toContain("private-");
  } finally {
    warn.mockRestore();
  }
});
