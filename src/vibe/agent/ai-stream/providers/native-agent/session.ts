import "server-only";

import { createHash } from "node:crypto";

import { and, eq } from "drizzle-orm";
import { db } from "next-vibe/database";
import type { EndpointLogger } from "next-vibe/logger/types";

import { type ChatMessage, chatThreads } from "../../../chat/db";
import type { NativeEvent } from "../../../coding-agent/runtime/native-events";
import { fetchAncestorBranch } from "../../repository/core/tree-walk";
import { nativeAgentSessions } from "./db";
import type { NativeGatewayPump } from "./gateway-pump";
import { planNativeSync } from "./sync-plan";
import type { NativeCli } from "./tool-name";

interface NativeSessionScope {
  threadId: string;
  instanceId: string;
  runId: string;
  chain: readonly ChatMessage[];
  compactionGeneration: string | null;
}

export interface NativeSessionInput {
  sessionId: string | null;
  cursor: string | null;
  messages: readonly ChatMessage[];
  cumulativeCostUsd: number | null;
}

function historyDigest(rows: readonly ChatMessage[]): string {
  const hash = createHash("sha256");
  for (const row of rows) {
    hash.update(
      JSON.stringify([
        row.id,
        row.parentId,
        row.role,
        row.content,
        row.model,
        row.metadata?.toolCall ?? null,
        row.metadata?.attachments ?? null,
      ]),
    );
  }
  return hash.digest("hex");
}

/** One loop owner's lease on a CLI session. Live producer only; fixtures never acquire it. */
export class NativeTurnSession {
  gateway?: NativeGatewayPump;
  private cli?: NativeCli;
  private sessionId?: string;
  private checkpoint?: {
    cursor: string | null;
    cumulativeCostUsd: number | null;
  };

  constructor(private readonly scope: NativeSessionScope) {}

  async claim(params: {
    cli: NativeCli;
    model: string;
    workspace: string;
  }): Promise<NativeSessionInput | null> {
    const { threadId, instanceId, runId, compactionGeneration, chain } =
      this.scope;
    const { cli, model, workspace } = params;
    return await db.transaction(async (tx) => {
      // Serialize against any new streaming owner before reading or mutating the session.
      const [thread] = await tx
        .select({ runId: chatThreads.streamingRunId })
        .from(chatThreads)
        .where(eq(chatThreads.id, threadId))
        .for("update");
      if (thread?.runId !== runId) {
        return null;
      }

      const [previous] = await tx
        .select()
        .from(nativeAgentSessions)
        .where(
          and(
            eq(nativeAgentSessions.threadId, threadId),
            eq(nativeAgentSessions.instanceId, instanceId),
            eq(nativeAgentSessions.cli, cli),
          ),
        );
      const headIndex = chain.findIndex(
        (message) => message.id === previous?.headMessageId,
      );
      const prefixMatches =
        headIndex >= 0 &&
        previous?.historyDigest ===
          historyDigest(chain.slice(0, headIndex + 1));
      const plan = planNativeSync({
        row:
          previous?.headMessageId && previous.sessionId && prefixMatches
            ? {
                ...previous,
                sessionId: previous.sessionId,
                headMessageId: previous.headMessageId,
              }
            : null,
        chainMessageIds: chain.map((message) => message.id),
        cli,
        model,
        workspace,
        compactionGeneration,
        supportsModelChange: cli === "claude",
      });

      // The session may move as soon as the process starts. Until the transcript
      // and the chat writer both finish, every subsequent claimant seeds fresh.
      const pending = {
        model,
        workspace,
        compactionGeneration,
        status: "running",
        leaseRunId: runId,
        updatedAt: new Date(),
      } satisfies Partial<typeof nativeAgentSessions.$inferInsert>;
      const insert: typeof nativeAgentSessions.$inferInsert = {
        threadId,
        instanceId,
        cli,
        ...pending,
      };
      await tx
        .insert(nativeAgentSessions)
        .values(insert)
        .onConflictDoUpdate({
          target: [
            nativeAgentSessions.threadId,
            nativeAgentSessions.instanceId,
            nativeAgentSessions.cli,
          ],
          set: pending,
        });
      this.cli = cli;
      return plan.kind === "resume"
        ? {
            sessionId: plan.sessionId,
            cursor: previous?.cursor ?? null,
            messages: chain.slice(plan.deltaFrom),
            cumulativeCostUsd: previous?.cumulativeCostUsd ?? null,
          }
        : {
            sessionId: null,
            cursor: null,
            messages: chain,
            cumulativeCostUsd: null,
          };
    });
  }

  get fullHistory(): readonly ChatMessage[] {
    return this.scope.chain;
  }

  observe(event: NativeEvent): void {
    if (event.type === "session") {
      this.sessionId = event.sessionId;
    } else if (event.type === "turn-end" && event.status === "completed") {
      this.checkpoint = {
        cursor: event.cursor ?? null,
        cumulativeCostUsd: event.costUsd ?? null,
      };
    }
  }

  async finalize(
    headMessageId: string | null,
    logger: EndpointLogger,
  ): Promise<void> {
    const { cli, sessionId, checkpoint } = this;
    if (!cli) {
      return;
    }
    const { threadId, instanceId, runId, chain } = this.scope;
    const persisted =
      sessionId && checkpoint && headMessageId
        ? await fetchAncestorBranch(threadId, headMessageId, logger)
        : [];
    const unchangedInput =
      persisted.length > chain.length &&
      historyDigest(persisted.slice(0, chain.length)) === historyDigest(chain);
    await db
      .transaction(async (tx) => {
        const [thread] = await tx
          .select({ runId: chatThreads.streamingRunId })
          .from(chatThreads)
          .where(eq(chatThreads.id, threadId))
          .for("update");
        if (thread?.runId !== runId) {
          return;
        }
        const values =
          sessionId && checkpoint && headMessageId && unchangedInput
            ? ({
                sessionId,
                headMessageId,
                ...checkpoint,
                historyDigest: historyDigest(persisted),
                status: "idle",
              } satisfies Partial<typeof nativeAgentSessions.$inferInsert>)
            : ({ status: "dirty" } satisfies Partial<
                typeof nativeAgentSessions.$inferInsert
              >);
        await tx
          .update(nativeAgentSessions)
          .set({ ...values, leaseRunId: null, updatedAt: new Date() })
          .where(
            and(
              eq(nativeAgentSessions.threadId, threadId),
              eq(nativeAgentSessions.instanceId, instanceId),
              eq(nativeAgentSessions.cli, cli),
              eq(nativeAgentSessions.leaseRunId, runId),
            ),
          );
      })
      .catch((error: Error) => {
        logger.error("[NativeAgent] Session checkpoint write failed", {
          threadId,
          error,
        });
      });
  }
}
