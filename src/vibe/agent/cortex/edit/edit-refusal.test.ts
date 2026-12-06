import { expect, it, spyOn } from "bun:test";
import { makeHeadlessContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import {
  httpFailureSource,
  setHttpSecurityContext,
} from "next-vibe/logger/security-event";
import { createEndpointLogger } from "next-vibe/logger/server";
import { NextRequest } from "next-vibe/ui/lib/request";

import { CortexNodeType } from "../enum";
import * as cortexRepository from "../repository";
import definition from "./definition";
import { resolveEditReplacement } from "./edit-params";
import { scopedTranslation } from "./i18n";
import { CortexEditRepository } from "./repository";

it("uses the supplied replacement text when unused edit fields arrive as null", () => {
  const parsed = definition.PATCH.requestSchema.parse({
    path: "/documents/fixture.md",
    find: "Before",
    replace: null,
    startLine: null,
    newContent: "After",
  });
  const edit = { ...parsed, startLine: parsed.startLine ?? undefined };
  expect(resolveEditReplacement(edit)).toEqual({
    replace: "After",
    newContent: undefined,
  });
  expect(
    definition.PATCH.requestSchema.safeParse({ ...parsed, startLine: 0 })
      .success,
  ).toBe(false);
  expect(
    definition.PATCH.requestSchema.parse({ ...parsed, startLine: "2" }).startLine,
  ).toBe(2);
  expect(resolveEditReplacement({ ...edit, replace: "" }).replace).toBe("");
});

it("identifies which Cortex edit 404 occurred without recording path or text", async () => {
  const user: JwtPrivatePayloadType = {
    id: "00000000-0000-4000-8000-000000000001",
    leadId: "00000000-0000-4000-8000-000000000002",
    isPublic: false,
    roles: [UserPermissionRole.CUSTOMER],
  };
  const path = "/documents/private-fixture.md";
  const timestamp = new Date();
  const getNode = spyOn(cortexRepository, "getNode")
    .mockResolvedValueOnce(null)
    .mockResolvedValueOnce({
      id: "00000000-0000-4000-8000-000000000003",
      userId: user.id,
      path,
      nodeType: CortexNodeType.FILE,
      content: "document fixture",
      size: 16,
      viewType: null,
      icon: null,
      frontmatter: {},
      tags: [],
      sortOrder: 0,
      embedding: null,
      contentHash: null,
      syncPolicy: null,
      syncId: null,
      isDeleted: false,
      createdAt: timestamp,
      updatedAt: timestamp,
    });
  const logger = createEndpointLogger(false, defaultLocale);
  const request = new NextRequest("https://example.test/fixture");
  setHttpSecurityContext(logger, request.headers, undefined, request);
  const { t } = scopedTranslation.scopedT(defaultLocale);
  try {
    for (const reason of [
      "cortex-edit-target-not-found",
      "cortex-edit-text-not-found",
    ]) {
      const result = await CortexEditRepository.editFile({
        user,
        userId: user.id,
        path,
        find: "private search fixture",
        replace: "replacement fixture",
        locale: defaultLocale,
        logger,
        t,
        toolExecutionContext: makeHeadlessContext(undefined, undefined, "UTC"),
      });

      expect(result).toMatchObject({
        success: false,
        errorType: ErrorResponseTypes.NOT_FOUND,
      });
      if (!result.success) {
        expect(httpFailureSource(result)).toEqual({
          stage: "handler-result",
          denialCode: reason,
        });
      }
    }
  } finally {
    getNode.mockRestore();
  }
});
