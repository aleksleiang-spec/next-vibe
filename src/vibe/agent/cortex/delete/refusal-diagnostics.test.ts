import { expect, it, mock, spyOn } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import {
  httpFailureSource,
  setHttpSecurityContext,
} from "next-vibe/logger/security-event";
import { createEndpointLogger } from "next-vibe/logger/server";
import type { EndpointLogger } from "next-vibe/logger/types";
import { NextRequest } from "next-vibe/ui/lib/request";

import * as mountResolver from "../mounts/resolver";
import { scopedTranslation } from "./i18n";

const limit = (): Promise<[]> => Promise.resolve([]);
const where = (): { limit: typeof limit } => ({ limit });
const select = mock(() => ({
  from: (): { where: typeof where } => ({ where }),
}));
void mock.module("next-vibe/database", () => ({ db: { select } }));

it.each([
  {
    lookup: "native-node",
    mountPrefix: "/documents",
    denialCode: "cortex-delete-native-target-missing",
    lookupDetail: { tombstoneFound: false, pathDepth: 2, pathNormalized: false },
  },
  {
    lookup: "virtual-mount",
    mountPrefix: "/skills",
    denialCode: "cortex-delete-virtual-target-missing",
    lookupDetail: {},
  },
])("describes a missing $lookup without logging its path", async ({
  lookup,
  mountPrefix,
  denialCode,
  lookupDetail,
}) => {
  const { CortexDeleteRepository } = await import("./repository");
  const resolveVirtualDelete = spyOn(
    mountResolver,
    "resolveVirtualDelete",
  ).mockResolvedValue(null);
  const warn = mock<EndpointLogger["warn"]>();
  const userId = crypto.randomUUID();
  const logger = { ...createEndpointLogger(false, defaultLocale), warn };
  const request = new NextRequest("https://example.test/fixture");
  setHttpSecurityContext(logger, request.headers, undefined, request);
  try {
    const result = await CortexDeleteRepository.deleteNode({
      userId,
      user: {
        id: userId,
        isPublic: false,
        leadId: crypto.randomUUID(),
        roles: [UserPermissionRole.CUSTOMER],
      },
      locale: defaultLocale,
      path: `${mountPrefix}/private-path-fragment.md`,
      logger,
      t: scopedTranslation.scopedT(defaultLocale).t,
      recursive: true,
    });

    expect(result).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.NOT_FOUND,
    });
    if (result.success) {
      expect.unreachable("expected the missing target refusal");
    }
    expect(httpFailureSource(result)).toEqual({
      stage: "handler-result",
      denialCode,
    });
    expect(JSON.stringify(result)).not.toContain("private-path-fragment");
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn).toHaveBeenCalledWith("Cortex delete target not found", {
      lookup,
      mountPrefix,
      refusalDetail: { recursive: true, relayed: false, ...lookupDetail },
    });
  } finally {
    resolveVirtualDelete.mockRestore();
  }
});
