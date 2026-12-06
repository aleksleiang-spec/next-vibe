/**
 * Guest media cleanup: pure selection logic.
 *
 * Incognito and guest tool uploads carry a leadId and no uploadedBy.
 * Expired files with a known lead outside saved threads are candidates even
 * after that lead signs up. The repository checks for saved Studio results
 * before deleting.
 */

import type { FileMetadata } from "../index";

export const GuestMediaVerdict = {
  DELETE: "delete",
  TOO_NEW: "tooNew",
  USER_OWNED: "userOwned",
  UNOWNED: "unowned",
  STORED_THREAD: "storedThread",
} as const;

export type GuestMediaVerdictValue =
  (typeof GuestMediaVerdict)[keyof typeof GuestMediaVerdict];

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Only uuid values can match a uuid column (`chat_threads.id`, `leads.id`). */
export function isUuidCandidate(value: string): boolean {
  return UUID_PATTERN.test(value);
}

/** Four UTC calendar months, clamped to the last day of the target month. */
export function guestMediaCutoff(now: Date): Date {
  const cutoff = new Date(now);
  const day = cutoff.getUTCDate();
  cutoff.setUTCDate(1);
  cutoff.setUTCMonth(cutoff.getUTCMonth() - 4);
  const endOfMonth = new Date(cutoff);
  endOfMonth.setUTCMonth(endOfMonth.getUTCMonth() + 1, 0);
  cutoff.setUTCDate(Math.min(day, endOfMonth.getUTCDate()));
  return cutoff;
}

/**
 * Lead ids of files with a lead owner and no user owner. The repository
 * resolves these against the DB.
 */
export function collectLeadIds(files: readonly FileMetadata[]): string[] {
  const ids = new Set<string>();
  for (const file of files) {
    if (!file.uploadedBy && file.leadId && isUuidCandidate(file.leadId)) {
      ids.add(file.leadId.toLowerCase());
    }
  }
  return [...ids];
}

export function classifyGuestMedia(
  file: Pick<FileMetadata, "leadId" | "uploadedBy" | "threadId" | "uploadedAt">,
  storedThreadIds: ReadonlySet<string>,
  knownLeadIds: ReadonlySet<string>,
  cutoff: Date,
): GuestMediaVerdictValue {
  if (file.uploadedBy) {
    return GuestMediaVerdict.USER_OWNED;
  }
  if (!file.leadId) {
    return GuestMediaVerdict.UNOWNED;
  }
  if (storedThreadIds.has(file.threadId.toLowerCase())) {
    return GuestMediaVerdict.STORED_THREAD;
  }
  const uploadedAtMs = new Date(file.uploadedAt).getTime();
  if (Number.isNaN(uploadedAtMs) || uploadedAtMs >= cutoff.getTime()) {
    return GuestMediaVerdict.TOO_NEW;
  }
  if (!knownLeadIds.has(file.leadId.toLowerCase())) {
    return GuestMediaVerdict.UNOWNED;
  }
  return GuestMediaVerdict.DELETE;
}

export interface GuestMediaSelection {
  toDelete: FileMetadata[];
  skipped: Record<
    Exclude<GuestMediaVerdictValue, typeof GuestMediaVerdict.DELETE>,
    number
  >;
  /** Deletable files left for the next run because `limit` was hit. */
  deferred: number;
}

export function selectGuestMediaForDeletion(params: {
  files: readonly FileMetadata[];
  storedThreadIds: ReadonlySet<string>;
  knownLeadIds: ReadonlySet<string>;
  cutoff: Date;
  limit: number;
}): GuestMediaSelection {
  const { files, storedThreadIds, knownLeadIds, cutoff, limit } = params;
  const selection: GuestMediaSelection = {
    toDelete: [],
    skipped: {
      tooNew: 0,
      userOwned: 0,
      unowned: 0,
      storedThread: 0,
    },
    deferred: 0,
  };

  for (const file of files) {
    const verdict = classifyGuestMedia(
      file,
      storedThreadIds,
      knownLeadIds,
      cutoff,
    );
    if (verdict !== GuestMediaVerdict.DELETE) {
      selection.skipped[verdict]++;
      continue;
    }
    if (selection.toDelete.length >= limit) {
      selection.deferred++;
      continue;
    }
    selection.toDelete.push(file);
  }

  return selection;
}
