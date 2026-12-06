/**
 * Thread orphan sweep classification: only namespaces of deleted threads are
 * orphans; incognito (lead-owned), unowned, referenced, recent and stored
 * namespaces are never touched.
 */
import { randomUUID } from "node:crypto";

import { describe, expect, it } from "bun:test";

import { SKILL_AVATAR_STORAGE_NAMESPACE } from "../../../skills/constants";
import { classifyNamespace, OrphanVerdict, referencedNamespaces } from "./selection";

const cutoff = new Date("2026-11-20T00:00:00Z");
const old = new Date("2026-10-01T00:00:00Z");
const user = randomUUID();
const postTombstones = new Date("2026-12-05T00:00:00Z");

function verdict(
  namespace: string,
  files: { uploadedBy?: string; leadId?: string; uploadedAt: Date }[],
  sets: { stored?: string[]; tombstoned?: string[]; referenced?: string[] } = {},
): string {
  return classifyNamespace({
    namespace,
    files,
    storedThreadIds: new Set(sets.stored ?? []),
    tombstonedIds: new Set(sets.tombstoned ?? []),
    referencedIds: new Set(sets.referenced ?? []),
    cutoff,
  });
}

describe("classifyNamespace", () => {
  it("skips fixed and non-uuid namespaces", () => {
    expect(verdict("url-fetch-cache", [{ uploadedAt: old }])).toBe(OrphanVerdict.NOT_THREAD);
    expect(verdict(SKILL_AVATAR_STORAGE_NAMESPACE, [{ uploadedBy: user, uploadedAt: old }])).toBe(
      OrphanVerdict.NOT_THREAD,
    );
  });

  it("keeps namespaces of existing threads, even when tombstoned earlier", () => {
    const id = randomUUID();
    expect(verdict(id, [{ uploadedBy: user, uploadedAt: old }], { stored: [id], tombstoned: [id] })).toBe(
      OrphanVerdict.STORED_THREAD,
    );
  });

  it("marks every tombstoned namespace an orphan, whatever its files", () => {
    const id = randomUUID();
    expect(verdict(id.toUpperCase(), [{ leadId: randomUUID(), uploadedAt: new Date() }], { tombstoned: [id] })).toBe(
      OrphanVerdict.TOMBSTONED,
    );
  });

  it("never touches referenced, lead-owned, unowned or recent namespaces", () => {
    const id = randomUUID();
    expect(verdict(id, [{ uploadedBy: user, uploadedAt: old }], { referenced: [id] })).toBe(OrphanVerdict.REFERENCED);
    expect(verdict(id, [])).toBe(OrphanVerdict.EMPTY);
    expect(verdict(id, [{ uploadedBy: user, uploadedAt: old }, { leadId: randomUUID(), uploadedAt: old }])).toBe(
      OrphanVerdict.LEAD_OWNED,
    );
    expect(verdict(id, [{ uploadedAt: old }])).toBe(OrphanVerdict.UNOWNED);
    expect(verdict(id, [{ uploadedBy: user, uploadedAt: old }, { uploadedBy: user, uploadedAt: postTombstones }])).toBe(
      OrphanVerdict.TOO_NEW,
    );
    expect(verdict(id, [{ uploadedBy: user, uploadedAt: new Date("invalid") }])).toBe(OrphanVerdict.TOO_NEW);
  });

  it("calls old, account-owned, unreferenced namespaces untracked", () => {
    expect(verdict(randomUUID(), [{ uploadedBy: user, uploadedAt: old }])).toBe(OrphanVerdict.UNTRACKED);
    // A chat deleted on 2026-12-04 before tombstones went live: its files are
    // younger than a 7-day minimum age but never in flight (prod 2026-12-05).
    expect(
      classifyNamespace({
        namespace: randomUUID(),
        files: [{ uploadedBy: user, uploadedAt: new Date("2026-12-04T07:10:40Z") }],
        storedThreadIds: new Set(),
        tombstonedIds: new Set(),
        referencedIds: new Set(),
        cutoff: new Date("2026-11-28T00:00:00Z"),
      }),
    ).toBe(OrphanVerdict.UNTRACKED);
  });
});

describe("referencedNamespaces", () => {
  it("finds candidate namespaces in stored file URLs only", () => {
    const id = randomUUID();
    const other = randomUUID();
    const found = referencedNamespaces(
      [`/api/en-GLOBAL/vibe/agent/chat/threads/files/${id.toUpperCase()}/${randomUUID()}.png`, null, `/x/${other}/y.png`],
      new Set([id]),
    );
    expect([...found]).toEqual([id]);
  });
});
