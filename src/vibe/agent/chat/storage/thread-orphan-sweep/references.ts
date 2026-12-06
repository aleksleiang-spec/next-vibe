/**
 * Thread-less storage namespaces that a Studio generation, a /v1 media job
 * or a cloned voice's reference clip still points into. Shared by the orphan sweep (never deletes them) and the
 * thread file route (still serves them after their thread row is gone).
 */

import "server-only";

import { like, or } from "drizzle-orm";
import { db } from "next-vibe/database";

import { v1MediaJobs } from "@/v1/db";

import { studioGenerations } from "../../../media-studio/db";
import { customVoices } from "../../../text-to-speech/voices/db";
import { referencedNamespaces } from "./selection";

/** Lowercase ids of `ids` that a Studio or /v1 result URL or a voice clip points into. */
export async function findReferencedNamespaces(
  ids: readonly string[],
): Promise<Set<string>> {
  if (ids.length === 0) {
    return new Set();
  }
  const candidates = new Set(ids.map((id) => id.toLowerCase()));
  const studioRows = await db
    .select({ url: studioGenerations.url })
    .from(studioGenerations)
    .where(or(...ids.map((id) => like(studioGenerations.url, `%/${id}/%`))));
  const jobRows = await db
    .select({ url: v1MediaJobs.resultUrl })
    .from(v1MediaJobs)
    .where(or(...ids.map((id) => like(v1MediaJobs.resultUrl, `%/${id}/%`))));
  const voiceRows = await db
    .select({ url: customVoices.sampleUrl })
    .from(customVoices)
    .where(or(...ids.map((id) => like(customVoices.sampleUrl, `%/${id}/%`))));
  return referencedNamespaces(
    [...studioRows, ...jobRows, ...voiceRows].map((row) => row.url),
    candidates,
  );
}
