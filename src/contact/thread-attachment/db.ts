/**
 * Threads attached to contact requests ("Send to support", error reports).
 * A sanitized export snapshot, readable only by admins, deleted by the
 * support-thread-cleanup task after the retention window or once the
 * contact is resolved/closed.
 */

import {
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import type { DefaultFolderId } from "next-vibe/core/execution-context";

import { contacts } from "../db";

export const contactThreadAttachments = pgTable(
  "contact_thread_attachments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    contactId: uuid("contact_id")
      .notNull()
      .references(() => contacts.id, { onDelete: "cascade" }),
    // Incognito thread ids exist only in the sender's browser: no FK.
    threadId: text("thread_id").notNull(),
    rootFolderId: text("root_folder_id").$type<DefaultFolderId>().notNull(),
    title: text("title").notNull(),
    messageCount: integer("message_count").notNull(),
    /** Serialized ThreadExportDocument (secrets stripped, size-capped). */
    exportJson: text("export_json").notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    contactIdIdx: index("contact_thread_attachments_contact_id_idx").on(
      table.contactId,
    ),
    expiresAtIdx: index("contact_thread_attachments_expires_at_idx").on(
      table.expiresAt,
    ),
  }),
);

export type ContactThreadAttachment =
  typeof contactThreadAttachments.$inferSelect;
export type NewContactThreadAttachment =
  typeof contactThreadAttachments.$inferInsert;
