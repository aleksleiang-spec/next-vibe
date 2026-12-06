import { expect, it, mock } from "bun:test";
import { rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";
import type { EndpointLogger } from "next-vibe/logger/types";

import { scopedTranslation } from "./i18n";

const insert = mock();
void mock.module("next-vibe/database", () => ({ db: { insert } }));

it.each([
  {
    path: "/documents/sample%private%name.md",
    pathError: "sql-like-wildcard",
    message: "Replace any % characters in the file path with hyphens.",
  },
  {
    path: "/documents/ /notes.md",
    pathError: "blank-segment",
    message:
      "Use a short file path with named folders. Leave out repeated dots and control characters.",
  },
  {
    path: "/documents/",
    pathError: null,
    message: "Add a file name to the folder path, such as notes.md.",
  },
])("gives actionable feedback for $path", async ({ path, pathError, message }) => {
  const { CortexWriteRepository } = await import("./repository");
  const warn = mock<EndpointLogger["warn"]>();
  const logger = { ...createEndpointLogger(false, defaultLocale), warn };
  const userId = crypto.randomUUID();
  const result = await CortexWriteRepository.writeFile({
    userId,
    user: {
      id: userId,
      isPublic: false,
      leadId: crypto.randomUUID(),
      roles: [UserPermissionRole.CUSTOMER],
    },
    locale: defaultLocale,
    path,
    content: "Fixture content",
    logger,
    t: scopedTranslation.scopedT(defaultLocale).t,
    toolExecutionContext: rootlessToolExecutionContext(),
  });

  expect(result).toMatchObject({
    success: false,
    errorType: ErrorResponseTypes.VALIDATION_ERROR,
    message,
  });
  expect(insert).not.toHaveBeenCalled();
  if (pathError) {
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn).toHaveBeenCalledWith("Cortex write rejected invalid file path", {
      endpoint: "cortex-write",
      pathError,
      relayed: false,
      refusalDetail: {
        pathLength: expect.any(Number),
        canonicalizationChangedPath: false,
        hadLeadingSlash: path.startsWith("/"),
        hasParentToolCall: false,
      },
    });
  } else {
    expect(warn).not.toHaveBeenCalled();
  }
});

it("accepts underscores in Cortex paths and escapes SQL LIKE wildcards", async () => {
  const { escapeLikePattern, getPathValidationError, isValidPath } =
    await import("../repository");
  expect(getPathValidationError("/documents/sample_private_name.md")).toBeNull();
  expect(isValidPath("/memories/user_profile/notes_01.md")).toBe(true);
  expect(getPathValidationError("/documents/percent%20name.md")).toBe(
    "sql-like-wildcard",
  );
  expect(escapeLikePattern("/documents/my_dir/a%b\\c")).toBe(
    "/documents/my\\_dir/a\\%b\\\\c",
  );
});
