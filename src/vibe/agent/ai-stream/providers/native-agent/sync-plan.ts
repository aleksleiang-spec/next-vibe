/**
 * Which native session a turn runs in (design 3.2). Pure: the session row comes from `native_agent_sessions`
 * (slice 3b), the chain from the thread.
 *
 * - resume: the row is idle, matches cli/model/workspace/compaction, and the message it last saw is on the
 *   current chain before the tip. The turn prompt is the delta after that message.
 * - seed: anything else. A fresh session gets the whole chain as transcript. v1 never forks.
 */

export type NativeSessionStatus = "idle" | "running" | "dirty";

export interface NativeSessionRow {
  sessionId: string;
  cli: string;
  model: string;
  workspace: string;
  /** Last vibe message the native session saw. */
  headMessageId: string;
  compactionGeneration: string | null;
  status: NativeSessionStatus;
}

export type NativeSeedReason =
  | "no-session"
  | "dirty"
  | "switched"
  | "compacted"
  | "branched";

export type NativeSyncPlan =
  | {
      kind: "resume";
      sessionId: string;
      /** Index into the chain of the first message the session has not seen. */
      deltaFrom: number;
    }
  | { kind: "seed"; reason: NativeSeedReason };

export function planNativeSync(params: {
  row: NativeSessionRow | null;
  /** Message ids of the current chain, root first, the new user message last. */
  chainMessageIds: readonly string[];
  cli: string;
  model: string;
  workspace: string;
  compactionGeneration: string | null;
  supportsModelChange?: boolean;
}): NativeSyncPlan {
  const { row, chainMessageIds } = params;
  if (!row) {
    return { kind: "seed", reason: "no-session" };
  }
  if (row.status !== "idle") {
    return { kind: "seed", reason: "dirty" };
  }
  if (
    row.cli !== params.cli ||
    (!params.supportsModelChange && row.model !== params.model) ||
    row.workspace !== params.workspace
  ) {
    return { kind: "seed", reason: "switched" };
  }
  if (row.compactionGeneration !== params.compactionGeneration) {
    return { kind: "seed", reason: "compacted" };
  }
  const head = chainMessageIds.indexOf(row.headMessageId);
  // The tip itself counts as branched: a retry of the turn the session already answered.
  if (head === -1 || head >= chainMessageIds.length - 1) {
    return { kind: "seed", reason: "branched" };
  }
  return { kind: "resume", sessionId: row.sessionId, deltaFrom: head + 1 };
}
