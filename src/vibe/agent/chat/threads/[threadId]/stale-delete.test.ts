import { describe, expect, it } from "bun:test";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import { ErrorResponseTypes, fail } from "next-vibe/core/route/response.schema";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";
import type { EndpointLogger } from "next-vibe/logger/types";

import { deliverStreamCancel } from "../../../ai-stream/cancel/cancel-signal";
import { LocalStreamRuns } from "../../../ai-stream/repository/core/local-stream-runs";
import { useAIStreamStore } from "../../../ai-stream/stream/hooks/store";
import { scopedTranslation } from "./i18n";
import { isVerifiedLocalStreamingThreadDeleteAbort } from "./repository";
import { handleThreadDeleteError } from "./stale-delete";

const { t } = scopedTranslation.scopedT("en-US");

function capturingLogger(): {
  logger: EndpointLogger;
  warns: string[];
} {
  const warns: string[] = [];
  const base = createEndpointLogger(false, "en-US");
  const logger: EndpointLogger = {
    ...base,
    warn: (message: string): void => {
      warns.push(message);
    },
  };
  return { logger, warns };
}

const row = {
  threadId: "c359d3c5-9539-4aef-8bb9-dd78f83c6746",
  rootFolderId: DefaultFolderId.PRIVATE,
  folderId: null,
  list: "folder-contents" as const,
  createdAt: new Date(Date.now() - 60_000),
  updatedAt: new Date(Date.now() - 30_000),
  ownerKnown: true,
  streamingState: null,
  isActive: false,
};

describe("thread-deleted delivery", () => {
  it("clears a deleted thread's pending cancel when the wire event has only request data", async () => {
    const store = useAIStreamStore.getState();
    const otherThreadId = crypto.randomUUID();
    store.setPending(row.threadId, true);
    store.setAborting(row.threadId, true);
    store.setAborting(otherThreadId, true);
    try {
      const handler = (await import("./definition")).default.DELETE.events?.[
        "thread-deleted"
      ]?.onEvent;
      expect(handler).toBeDefined();
      if (handler) {
        // This event selects requestFields only. Reproduce the actual envelope
        // supplied by the subscription dispatcher, including empty responseData.
        await Reflect.apply(handler, undefined, [
          {
            urlPathParams: { threadId: row.threadId },
            requestData: { rootFolderId: row.rootFolderId },
            responseData: {},
            logger: capturingLogger().logger,
          },
        ]);
      }
      expect(store.isPending(row.threadId)).toBe(false);
      expect(store.isAborting(row.threadId)).toBe(false);
      expect(store.isAborting(otherThreadId)).toBe(true);
    } finally {
      store.clearThread(row.threadId);
      store.clearThread(otherThreadId);
    }
  });

  it("classifies a direct local streaming delete abort as verified and keeps unverified/relayed deletes at warn", () => {
    const threadId = crypto.randomUUID();
    const runId = crypto.randomUUID();
    const userId = crypto.randomUUID();
    const controller = new AbortController();
    const { logger } = capturingLogger();
    const user = {
      isPublic: false as const,
      id: userId,
      leadId: crypto.randomUUID(),
      roles: [UserPermissionRole.CUSTOMER],
    };

    const deregister = LocalStreamRuns.register({
      threadId,
      runId,
      ownerKey: userId,
      rootFolderId: DefaultFolderId.PRIVATE,
      controller,
    });
    try {
      const cancellation = deliverStreamCancel(
        threadId,
        user,
        logger,
        () => undefined,
      );
      expect(controller.signal.aborted).toBe(true);
      const evidence = {
        delivery: "dispatched" as const,
        localRunFound: cancellation.run !== null,
        localRunMatchesDeletedRun: cancellation.run?.runId === runId,
        localRunAbortedNow: cancellation.abortedNow,
      };
      expect(
        isVerifiedLocalStreamingThreadDeleteAbort({
          relayed: false,
          streamingRunId: runId,
          cancellationEvidence: evidence,
        }),
      ).toBe(true);

      // Relayed, unmatched run, failed delivery, or missing local run stay warnings.
      expect(
        isVerifiedLocalStreamingThreadDeleteAbort({
          relayed: true,
          streamingRunId: runId,
          cancellationEvidence: evidence,
        }),
      ).toBe(false);
      expect(
        isVerifiedLocalStreamingThreadDeleteAbort({
          relayed: false,
          streamingRunId: crypto.randomUUID(),
          cancellationEvidence: {
            ...evidence,
            localRunMatchesDeletedRun: false,
          },
        }),
      ).toBe(false);
      expect(
        isVerifiedLocalStreamingThreadDeleteAbort({
          relayed: false,
          streamingRunId: runId,
          cancellationEvidence: { delivery: "failed", errorType: "Error" },
        }),
      ).toBe(false);
      expect(
        isVerifiedLocalStreamingThreadDeleteAbort({
          relayed: false,
          streamingRunId: runId,
          cancellationEvidence: {
            delivery: "dispatched",
            localRunFound: false,
            localRunMatchesDeletedRun: false,
            localRunAbortedNow: false,
          },
        }),
      ).toBe(false);
    } finally {
      deregister();
    }
  });
});

describe("handleThreadDeleteError", () => {
  it("logs the stale row and reconciles the list on 404", async () => {
    const { logger, warns } = capturingLogger();
    let refetched = 0;
    handleThreadDeleteError(
      fail({
        message: t("delete.errors.notFound.title"),
        errorType: ErrorResponseTypes.NOT_FOUND,
      }),
      row,
      logger,
      async () => {
        refetched += 1;
      },
    );
    await Promise.resolve();
    expect(refetched).toBe(1);
    expect(warns).toEqual([
      "[thread-delete] Sidebar listed a thread the server no longer has",
    ]);
  });

  it("leaves other failures to the caller", () => {
    const { logger, warns } = capturingLogger();
    let refetched = 0;
    handleThreadDeleteError(
      fail({
        message: t("delete.errors.forbidden.title"),
        errorType: ErrorResponseTypes.FORBIDDEN,
      }),
      row,
      logger,
      async () => {
        refetched += 1;
      },
    );
    expect(refetched).toBe(0);
    expect(warns).toEqual([]);
  });
});
