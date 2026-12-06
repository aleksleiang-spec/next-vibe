import { expect, it, spyOn } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";

import { CortexNodeType } from "../enum";
import * as cortexRepository from "../repository";
import definition from "./definition";
import { scopedTranslation } from "./i18n";
import { CortexReadRepository } from "./repository";

const user: JwtPrivatePayloadType = {
  id: "00000000-0000-4000-8000-000000000001",
  leadId: "00000000-0000-4000-8000-000000000002",
  isPublic: false,
  roles: [UserPermissionRole.CUSTOMER],
};

it("reports the rejected path class or directory lookup without storing the path", async () => {
  const directory = "/documents/private-fixture";
  const rejected = "/documents/private%fixture";
  const timestamp = new Date();
  const getNode = spyOn(cortexRepository, "getNode").mockResolvedValue({
    id: "00000000-0000-4000-8000-000000000003",
    userId: user.id,
    path: directory,
    nodeType: CortexNodeType.DIR,
    content: null,
    size: 0,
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
  const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
  const { t } = scopedTranslation.scopedT(defaultLocale);
  try {
    for (const path of [rejected, directory]) {
      expect(
        await CortexReadRepository.readFile({
          user,
          userId: user.id,
          path,
          locale: defaultLocale,
          logger,
          t,
        }),
      ).toMatchObject({
        success: false,
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }

    expect(getNode).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls).toEqual([
      [
        "Cortex read rejected invalid file path",
        { endpoint: "cortex-read", pathError: "sql-like-wildcard" },
      ],
      ["Cortex read rejected a directory", { endpoint: "cortex-read" }],
    ]);
  } finally {
    getNode.mockRestore();
    warn.mockRestore();
  }
});

it("accepts underscores in read paths without logging a path validation warning", async () => {
  const path = "/documents/private_fixture.md";
  const content = "Underscore path content";
  const timestamp = new Date();
  const getNode = spyOn(cortexRepository, "getNode").mockResolvedValue({
    id: crypto.randomUUID(),
    userId: user.id,
    path,
    nodeType: CortexNodeType.FILE,
    content,
    size: Buffer.byteLength(content, "utf8"),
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
  const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
  const { t } = scopedTranslation.scopedT(defaultLocale);
  try {
    expect(
      await CortexReadRepository.readFile({
        user,
        userId: user.id,
        path,
        locale: defaultLocale,
        logger,
        t,
      }),
    ).toMatchObject({
      success: true,
      data: {
        content,
        size: Buffer.byteLength(content, "utf8"),
      },
    });
    expect(getNode).toHaveBeenCalledWith(user.id, path);
    expect(warn).not.toHaveBeenCalled();
  } finally {
    getNode.mockRestore();
    warn.mockRestore();
  }
});

it("reads a one-based excerpt and keeps the full document size", async () => {
  const path = "/documents/range-fixture";
  const content = "First\nSecond\nThird\nFourth";
  const timestamp = new Date();
  const getNode = spyOn(cortexRepository, "getNode").mockResolvedValue({
    id: crypto.randomUUID(),
    userId: user.id,
    path,
    nodeType: CortexNodeType.FILE,
    content,
    size: Buffer.byteLength(content, "utf8"),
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
  const { t } = scopedTranslation.scopedT(defaultLocale);
  const request = definition.GET.requestSchema.parse({
    path,
    startLine: "2",
    maxLines: "2",
  });
  try {
    expect(
      await CortexReadRepository.readFile({
        ...request,
        user,
        userId: user.id,
        locale: defaultLocale,
        logger,
        t,
      }),
    ).toMatchObject({
      success: true,
      data: {
        content: "Second\nThird",
        size: Buffer.byteLength(content, "utf8"),
        truncated: true,
      },
    });
  } finally {
    getNode.mockRestore();
  }
});
