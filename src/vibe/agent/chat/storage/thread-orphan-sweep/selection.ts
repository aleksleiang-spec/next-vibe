/**
 * Thread orphan sweep: pure classification of one storage namespace.
 *
 * Thread files live in `chat-attachments/{threadId}/`. Namespaces without a
 * `chat_threads` row are either deleted threads (orphans) or legitimate
 * thread-less namespaces: incognito threads (lead-owned files), standalone
 * tool runs, Studio and /v1 results, caches. Verdicts, first match wins:
 * - notThread: not a uuid, or the skill avatar namespace
 * - storedThread: the thread exists (also a re-synced thread whose id was
 *   tombstoned earlier)
 * - empty: no file metadata (also an emptied local folder)
 * - tombstoned: the thread was deleted on this instance: every file goes
 * - referenced: a Studio or /v1 result still points into it
 * - leadOwned: any file belongs to a lead (incognito, guests): never touched
 *   here, guest-media-cleanup owns those
 * - unowned: any file has no owner (screenshots, caches)
 * - tooNew: any file is newer than the cutoff (or has no valid date); files
 *   from before tombstones went live never count as new
 * - untracked: account-owned, unreferenced and old: a thread deleted before
 *   tombstones existed, or an untracked standalone tool run. Deleted only
 *   when the run opts in (includeUntracked).
 */

import { SKILL_AVATAR_STORAGE_NAMESPACE } from "../../../skills/constants";
import { isUuidCandidate } from "../guest-media-cleanup/selection";
import type { FileMetadata } from "../index";
import { THREAD_TOMBSTONES_LIVE_AT } from "./constants";

export const OrphanVerdict = {
  NOT_THREAD: "notThread",
  STORED_THREAD: "storedThread",
  TOMBSTONED: "tombstoned",
  REFERENCED: "referenced",
  EMPTY: "empty",
  LEAD_OWNED: "leadOwned",
  UNOWNED: "unowned",
  TOO_NEW: "tooNew",
  UNTRACKED: "untracked",
} as const;

export type OrphanVerdictValue =
  (typeof OrphanVerdict)[keyof typeof OrphanVerdict];

/** Namespaces that could be a chat thread's (uuid, not a fixed namespace). */
export function isThreadNamespaceCandidate(namespace: string): boolean {
  return (
    isUuidCandidate(namespace) &&
    namespace.toLowerCase() !== SKILL_AVATAR_STORAGE_NAMESPACE
  );
}

export function orphanCutoff(now: Date, minAgeDays: number): Date {
  return new Date(now.getTime() - minAgeDays * 24 * 60 * 60 * 1000);
}

export function classifyNamespace(params: {
  namespace: string;
  files: readonly Pick<FileMetadata, "leadId" | "uploadedBy" | "uploadedAt">[];
  storedThreadIds: ReadonlySet<string>;
  tombstonedIds: ReadonlySet<string>;
  referencedIds: ReadonlySet<string>;
  cutoff: Date;
}): OrphanVerdictValue {
  const { files, storedThreadIds, tombstonedIds, referencedIds, cutoff } =
    params;
  const namespace = params.namespace.toLowerCase();
  if (!isThreadNamespaceCandidate(namespace)) {
    return OrphanVerdict.NOT_THREAD;
  }
  if (storedThreadIds.has(namespace)) {
    return OrphanVerdict.STORED_THREAD;
  }
  if (files.length === 0) {
    return OrphanVerdict.EMPTY;
  }
  if (tombstonedIds.has(namespace)) {
    return OrphanVerdict.TOMBSTONED;
  }
  if (referencedIds.has(namespace)) {
    return OrphanVerdict.REFERENCED;
  }
  if (files.some((file) => file.leadId)) {
    return OrphanVerdict.LEAD_OWNED;
  }
  if (files.some((file) => !file.uploadedBy)) {
    return OrphanVerdict.UNOWNED;
  }
  // Files from before tombstones went live are never in flight anymore: a
  // chat deleted then left them, so the minimum age does not hold them back.
  const cutoffMs = Math.max(
    cutoff.getTime(),
    THREAD_TOMBSTONES_LIVE_AT.getTime(),
  );
  if (
    files.some((file) => {
      const uploadedAtMs = new Date(file.uploadedAt).getTime();
      return Number.isNaN(uploadedAtMs) || uploadedAtMs >= cutoffMs;
    })
  ) {
    return OrphanVerdict.TOO_NEW;
  }
  return OrphanVerdict.UNTRACKED;
}

/** Thread namespaces a stored storage URL points into (lowercase). */
export function referencedNamespaces(
  urls: readonly (string | null)[],
  candidates: ReadonlySet<string>,
): Set<string> {
  const found = new Set<string>();
  for (const url of urls) {
    if (!url) {
      continue;
    }
    for (const match of url.matchAll(
      /\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\//gi,
    )) {
      const id = match[1]?.toLowerCase();
      if (id && candidates.has(id)) {
        found.add(id);
      }
    }
  }
  return found;
}
