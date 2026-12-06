/**
 * Voice cloning tables.
 *
 * voice_clone_consents: one row per confirmation of the consent text (who,
 * when, which text version, from which IP and lead). Rows outlive the voices
 * and the account link so misuse can still be traced.
 *
 * custom_voices: a user's saved reference clips. The clip itself lives in
 * storage under the voice id namespace, owned by the user.
 */

import {
  boolean,
  index,
  integer,
  pgTable,
  real,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { users } from "next-vibe/identity/user/db";
import type { z } from "zod";

export const voiceCloneConsents = pgTable(
  "voice_clone_consents",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    leadId: uuid("lead_id"),
    /** VOICE_CONSENT_VERSION of the text the user confirmed. */
    textVersion: integer("text_version").notNull(),
    /** Locale the text was shown in. */
    locale: text("locale").notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [index("voice_clone_consents_user_idx").on(table.userId)],
);

export const customVoices = pgTable(
  "custom_voices",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    /** Lead of the browser that uploaded the clip. */
    leadId: uuid("lead_id"),
    name: text("name").notNull(),
    /** Storage URL of the reference clip (namespace = voice id). */
    sampleUrl: text("sample_url").notNull(),
    sampleFileId: text("sample_file_id").notNull(),
    sampleMimeType: text("sample_mime_type").notNull(),
    sampleBytes: integer("sample_bytes").notNull(),
    sampleSeconds: real("sample_seconds").notNull(),
    /** Optional words spoken in the clip; improves the clone. */
    transcript: text("transcript"),
    consentId: uuid("consent_id")
      .notNull()
      .references(() => voiceCloneConsents.id),
    /** Read chat replies aloud in this voice (at most one per user). */
    readAloud: boolean("read_aloud").notNull().default(false),
    blockedAt: timestamp("blocked_at"),
    blockedReason: text("blocked_reason"),
    blockedBy: uuid("blocked_by"),
    lastUsedAt: timestamp("last_used_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [index("custom_voices_user_idx").on(table.userId)],
);

export const selectCustomVoiceSchema = createSelectSchema(customVoices);
export const insertCustomVoiceSchema = createInsertSchema(customVoices);
export type CustomVoice = z.infer<typeof selectCustomVoiceSchema>;
export type NewCustomVoice = z.infer<typeof insertCustomVoiceSchema>;

export const selectVoiceCloneConsentSchema =
  createSelectSchema(voiceCloneConsents);
export type VoiceCloneConsent = z.infer<typeof selectVoiceCloneConsentSchema>;
