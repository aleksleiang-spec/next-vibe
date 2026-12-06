import { expect, it, mock } from "bun:test";
import { rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createLogger } from "next-vibe/logger/create-logger";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { createEndpointLogger } from "next-vibe/logger/server";
import type { EndpointLogger } from "next-vibe/logger/types";
import { Platform } from "next-vibe/platforms/platforms";

import { SkillOwnershipType } from "./enum";

const limit = mock<() => Promise<Array<{ ownershipType: string }>>>();
const where = (): { limit: typeof limit } => ({ limit });
const from = (): { where: typeof where } => ({ where });
const select = mock(() => ({ from }));
void mock.module("next-vibe/database", () => ({ db: { select } }));

const edgeRequestId = "e591ed87-f9b3-4f4f-b16f-992ad06ec725";
const landingHeaders = new Headers({
  referer: "https://unbottled.ai/en-US/skill/private-referrer-landing",
  rsc: "1",
  "sec-fetch-site": "same-origin",
  "next-router-segment-prefetch": "private-referrer-segment",
  "sec-purpose": "prefetch;anonymous-client-ip",
  "user-agent": "Googlebot/2.1 private-user-agent-detail",
  "x-request-id": edgeRequestId,
});
const readCookies = mock(() => new Map<string, { value: string }>());
void mock.module("next-vibe/ui/lib/headers", () => ({
  headers: async (): Promise<Headers> => landingHeaders,
  getPathname: async (): Promise<string> => "/en-US/skill/missing-skill",
  cookies: readCookies,
}));

it.each([
  {
    id: "test-skill-removed-fixture",
    loggedId: "test-skill-removed-fixture",
    idShape: "slug",
    hidden: null,
    variant: null,
    reason: "missing",
    referer: null,
    refererPage: "skill",
  },
  {
    id: "private-skill__sample",
    loggedId: "private-skill",
    idShape: "slug",
    hidden: SkillOwnershipType.USER,
    variant: "sample",
    reason: "not-visible",
    referer: "https://unbottled.ai/pl-PL/skill/private-referrer-fragment",
    refererPage: "skill",
  },
  {
    id: `invalid/?content=${"x".repeat(2_000)}`,
    loggedId: null,
    idShape: "other",
    hidden: null,
    variant: null,
    reason: "invalid-id-shape",
    referer: "malformed referer",
    refererPage: null,
  },
  {
    id: "Example private display name",
    loggedId: null,
    idShape: "other",
    hidden: null,
    variant: null,
    reason: "invalid-id-shape",
    referer:
      "https://unbottled.ai/en-US/threads/private-referrer-fragment?name=private-referrer-query",
    refererPage: "threads",
  },
  {
    id: "gaming-bot",
    loggedId: "gaming-bot",
    idShape: "slug",
    hidden: null,
    variant: null,
    reason: "removed-legacy-skill",
    referer: "https://unbottled.ai/en-US/account/private-referrer-fragment",
    refererPage: "other",
  },
  {
    id: "gemini-4-carbon",
    loggedId: "gemini-4-carbon",
    idShape: "slug",
    hidden: null,
    variant: null,
    reason: "model-id",
    referer: null,
    refererPage: null,
  },
  {
    id: "example-skill",
    loggedId: "example-skill",
    idShape: "slug",
    hidden: "lookup-failed",
    variant: null,
    reason: "diagnostic-query-failed",
    referer: null,
    refererPage: null,
  },
])(
  "keeps the public skill 404 and reports bounded $idShape diagnostics",
  async ({
    id,
    loggedId,
    idShape,
    hidden,
    variant,
    reason,
    referer,
    refererPage,
  }) => {
    const { SkillsRepository } = await import("./repository");
    limit.mockResolvedValueOnce([]);
    if (hidden === "lookup-failed") {
      limit.mockRejectedValueOnce(new Error("Diagnostic query failed"));
    } else {
      limit.mockResolvedValueOnce(hidden ? [{ ownershipType: hidden }] : []);
    }
    const warn = mock<EndpointLogger["warn"]>();
    const logger = { ...createEndpointLogger(false, defaultLocale), warn };
    const source =
      id === "test-skill-removed-fixture"
        ? "skill-landing-page"
        : "single-skill-endpoint";
    const result = await SkillsRepository.getSkillById(
      { id },
      {
        isPublic: true,
        leadId: crypto.randomUUID(),
        roles: [UserPermissionRole.PUBLIC],
      },
      logger,
      defaultLocale,
      source,
      referer
        ? { headers: new Headers({ referer, "sec-fetch-mode": "navigate" }) }
        : undefined,
      source === "single-skill-endpoint"
        ? {
            platform: referer ? Platform.NEXT_API : Platform.AI,
            toolExecutionContext: {
              ...rootlessToolExecutionContext(),
              callerToolCallId: referer ? undefined : "private-tool-call-id",
              aiMessageId: referer ? undefined : "private-ai-message-id",
              remoteHttpDispatch: referer !== null,
            },
          }
        : undefined,
    );

    expect(result).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.NOT_FOUND,
    });
    expect(warn).toHaveBeenCalledWith(
      "Skill lookup found no skill visible to this user",
      expect.objectContaining({
        skillId: loggedId,
        skillIdLength: loggedId?.length ?? id.length,
        idShape,
        existsHidden: hidden,
        variantId: variant,
        hasExplicitVariant: variant !== null,
        refusalDetail: expect.objectContaining({
          source,
          dispatch:
            source === "single-skill-endpoint"
              ? {
                  platform: referer ? Platform.NEXT_API : Platform.AI,
                  hasHttpRequest: referer !== null,
                  hasToolCall: referer === null,
                  hasStreamContext: referer === null,
                  hasRemoteDispatch: referer !== null,
                }
              : null,
          reason,
          refererPage,
          requestMode:
            source === "skill-landing-page"
              ? {
                  documentNavigation: false,
                  flight: true,
                  routerPrefetch: true,
                  browserPrefetch: true,
                }
              : referer
                ? {
                    documentNavigation: true,
                    flight: false,
                    routerPrefetch: false,
                    browserPrefetch: false,
                  }
                : null,
          edgeRequestId: source === "skill-landing-page" ? edgeRequestId : null,
          userAgentFamily: source === "skill-landing-page" ? "bot" : "none",
          crawlerUserAgentClaim:
            source === "skill-landing-page" ? "google" : null,
          matchesPreviewSlugPrefix: source === "skill-landing-page",
          fetchSite: source === "skill-landing-page" ? "same-origin" : null,
          containsWhitespace: id.includes(" "),
          containsPathSeparator: id.includes("/"),
        }),
      }),
    );
    expect(JSON.stringify(warn.mock.calls)).not.toContain("private-referrer-");
    expect(JSON.stringify(warn.mock.calls)).not.toContain("private-user-agent-");
    const storedWarnings = JSON.stringify(warn.mock.calls);
    expect(storedWarnings).not.toContain("private-tool-call-id");
    expect(storedWarnings).not.toContain("private-ai-message-id");
    if (loggedId === null) {
      expect(JSON.stringify(warn.mock.calls)).not.toContain(id);
    }
  },
);

it.each([
  {
    label: "missing public landing",
    source: "skill-landing-page",
    id: "null",
    hidden: null,
    counted: true,
  },
  {
    label: "hidden skill",
    source: "skill-landing-page",
    id: "null",
    hidden: SkillOwnershipType.USER,
    counted: false,
  },
  {
    label: "explicit variant",
    source: "skill-landing-page",
    id: "null__sample",
    hidden: null,
    counted: false,
  },
  {
    label: "API lookup",
    source: "single-skill-endpoint",
    id: "null",
    hidden: null,
    counted: false,
  },
] as const)("keeps the not-found response for a null skill link from $label", async ({
  source,
  id,
  hidden,
  counted,
}) => {
  const { SkillsRepository } = await import("./repository");
  limit.mockResolvedValueOnce([]);
  limit.mockResolvedValueOnce(hidden ? [{ ownershipType: hidden }] : []);
  const persisted = mock();
  const outcome = mock();
  const logger = createLogger(false, defaultLocale, persisted, undefined, outcome);

  const result = await SkillsRepository.getSkillById(
    { id },
    {
      isPublic: true,
      leadId: crypto.randomUUID(),
      roles: [UserPermissionRole.PUBLIC],
    },
    logger,
    defaultLocale,
    source,
  );

  expect(result).toMatchObject({
    success: false,
    errorType: ErrorResponseTypes.NOT_FOUND,
  });
  if (counted) {
    expect(outcome).toHaveBeenCalledTimes(1);
    expect(outcome).toHaveBeenCalledWith(
      OperationalOutcome.INVALID_SKILL_LANDING_LINK,
      1,
    );
    expect(persisted).not.toHaveBeenCalled();
  } else {
    expect(outcome).not.toHaveBeenCalled();
    expect(persisted).toHaveBeenCalledTimes(1);
  }
});
