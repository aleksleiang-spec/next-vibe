import {
  doublePrecision,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

import { chatThreads } from "../../../chat/db";
import type { NativeSessionStatus } from "./sync-plan";
import type { NativeCli } from "./tool-name";

export const nativeAgentSessions = pgTable(
  "native_agent_sessions",
  {
    threadId: uuid("thread_id")
      .notNull()
      .references(() => chatThreads.id, { onDelete: "cascade" }),
    instanceId: text("instance_id").notNull(),
    cli: text("cli").$type<NativeCli>().notNull(),
    model: text("model").notNull(),
    workspace: text("workspace").notNull(),
    sessionId: text("session_id"),
    headMessageId: uuid("head_message_id"),
    cursor: text("cursor"),
    compactionGeneration: text("compaction_generation"),
    historyDigest: text("history_digest"),
    status: text("status").$type<NativeSessionStatus>().notNull(),
    leaseRunId: text("lease_run_id"),
    cumulativeCostUsd: doublePrecision("cumulative_cost_usd"),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => [
    primaryKey({ columns: [table.threadId, table.instanceId, table.cli] }),
  ],
);
