/**
 * Guest media cleanup selects expired lead-owned files outside saved threads,
 * including files whose lead is linked to an account.
 */
import { describe, expect, it } from "bun:test";

import type { FileMetadata } from "../index";
import {
  classifyGuestMedia,
  collectLeadIds,
  GuestMediaVerdict,
  guestMediaCutoff,
  isUuidCandidate,
  selectGuestMediaForDeletion,
} from "./selection";

const NOW = new Date("2026-11-13T06:00:00.000Z");
const CUTOFF = guestMediaCutoff(NOW);
const OLD = new Date(CUTOFF.getTime() - 60_000);
const FRESH = new Date(CUTOFF.getTime() + 60_000);

const INCOGNITO_THREAD = "11111111-1111-4111-8111-111111111111";
const STORED_THREAD = "22222222-2222-4222-8222-222222222222";
const STORED = new Set([STORED_THREAD]);

const GUEST_LEAD = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
const GUEST_LEAD_2 = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
const GUEST_LEAD_3 = "cccccccc-cccc-4ccc-8ccc-cccccccccccc";
const ACCOUNT_LEAD = "dddddddd-dddd-4ddd-8ddd-dddddddddddd";
const UNKNOWN_LEAD = "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee";
const KNOWN_LEADS = new Set([
  GUEST_LEAD,
  GUEST_LEAD_2,
  GUEST_LEAD_3,
  ACCOUNT_LEAD,
]);

let counter = 0;
function file(overrides: Partial<FileMetadata>): FileMetadata {
  counter++;
  return {
    id: `file-${counter}`,
    filename: `file-${counter}.png`,
    originalFilename: "generated-image.png",
    mimeType: "image/png",
    size: 1000,
    uploadedAt: OLD,
    threadId: INCOGNITO_THREAD,
    ...overrides,
  };
}

function classify(f: FileMetadata): string {
  return classifyGuestMedia(f, STORED, KNOWN_LEADS, CUTOFF);
}

describe("retention", () => {
  it("uses four calendar months and clamps dates at the end of the month", () => {
    expect(CUTOFF.toISOString()).toBe("2026-07-13T06:00:00.000Z");
    expect(
      guestMediaCutoff(new Date("2026-12-31T06:00:00Z")).toISOString(),
    ).toBe("2026-08-31T06:00:00.000Z");
    expect(
      guestMediaCutoff(new Date("2026-07-31T06:00:00Z")).toISOString(),
    ).toBe("2026-03-31T06:00:00.000Z");
    expect(
      guestMediaCutoff(new Date("2026-10-31T06:00:00Z")).toISOString(),
    ).toBe("2026-06-30T06:00:00.000Z");
  });

  it("applies the calendar cutoff even when four months exceed 120 days", () => {
    expect(
      classify(
        file({
          leadId: GUEST_LEAD,
          uploadedAt: new Date("2026-07-14T06:00:00.000Z"),
        }),
      ),
    ).toBe(GuestMediaVerdict.TOO_NEW);
    expect(
      classify(
        file({
          leadId: GUEST_LEAD,
          uploadedAt: new Date("2026-07-12T06:00:00.000Z"),
        }),
      ),
    ).toBe(GuestMediaVerdict.DELETE);
  });
});

describe("classifyGuestMedia", () => {
  it("deletes expired guest media outside saved threads", () => {
    expect(classify(file({ leadId: GUEST_LEAD }))).toBe(
      GuestMediaVerdict.DELETE,
    );
  });

  it("matches guest leads case-insensitively", () => {
    expect(classify(file({ leadId: GUEST_LEAD.toUpperCase() }))).toBe(
      GuestMediaVerdict.DELETE,
    );
  });

  it("selects expired incognito media of a lead linked to a user account", () => {
    expect(classify(file({ leadId: ACCOUNT_LEAD }))).toBe(
      GuestMediaVerdict.DELETE,
    );
  });

  it("keeps files whose lead has no matching record", () => {
    expect(classify(file({ leadId: UNKNOWN_LEAD }))).toBe(
      GuestMediaVerdict.UNOWNED,
    );
  });

  it("keeps account-owned files even with a guest leadId", () => {
    expect(classify(file({ leadId: GUEST_LEAD, uploadedBy: "user-1" }))).toBe(
      GuestMediaVerdict.USER_OWNED,
    );
  });

  it("keeps files with no owner (legacy, screenshots, url cache)", () => {
    expect(classify(file({ threadId: "url-fetch-cache" }))).toBe(
      GuestMediaVerdict.UNOWNED,
    );
  });

  it("keeps guest files inside a saved thread", () => {
    expect(
      classify(file({ leadId: GUEST_LEAD, threadId: STORED_THREAD })),
    ).toBe(GuestMediaVerdict.STORED_THREAD);
  });

  it("matches saved threads case-insensitively", () => {
    expect(
      classify(
        file({ leadId: GUEST_LEAD, threadId: STORED_THREAD.toUpperCase() }),
      ),
    ).toBe(GuestMediaVerdict.STORED_THREAD);
  });

  it("keeps files inside the retention window and exactly at the cutoff", () => {
    expect(classify(file({ leadId: GUEST_LEAD, uploadedAt: FRESH }))).toBe(
      GuestMediaVerdict.TOO_NEW,
    );
    expect(classify(file({ leadId: GUEST_LEAD, uploadedAt: CUTOFF }))).toBe(
      GuestMediaVerdict.TOO_NEW,
    );
  });

  it("treats an unparseable upload date as too new", () => {
    expect(
      classify(
        file({ leadId: GUEST_LEAD, uploadedAt: new Date("not a date") }),
      ),
    ).toBe(GuestMediaVerdict.TOO_NEW);
  });
});

describe("selectGuestMediaForDeletion", () => {
  it("counts every verdict and respects the batch limit", () => {
    const deletable = [
      file({ leadId: GUEST_LEAD, size: 100 }),
      file({ leadId: GUEST_LEAD_2, size: 200 }),
      file({ leadId: GUEST_LEAD_3, size: 300 }),
    ];
    const selection = selectGuestMediaForDeletion({
      files: [
        ...deletable,
        file({ leadId: GUEST_LEAD, uploadedAt: FRESH }),
        file({ leadId: GUEST_LEAD, uploadedBy: "user-1" }),
        file({}),
        file({ leadId: GUEST_LEAD, threadId: STORED_THREAD }),
        file({ leadId: UNKNOWN_LEAD }),
      ],
      storedThreadIds: STORED,
      knownLeadIds: KNOWN_LEADS,
      cutoff: CUTOFF,
      limit: 2,
    });

    expect(selection.toDelete.map((f) => f.id)).toEqual([
      deletable[0]?.id,
      deletable[1]?.id,
    ]);
    expect(selection.deferred).toBe(1);
    expect(selection.skipped).toEqual({
      tooNew: 1,
      userOwned: 1,
      unowned: 2,
      storedThread: 1,
    });
  });

  it("deletes nothing when no lead can be resolved", () => {
    const selection = selectGuestMediaForDeletion({
      files: [file({ leadId: GUEST_LEAD }), file({ leadId: ACCOUNT_LEAD })],
      storedThreadIds: STORED,
      knownLeadIds: new Set(),
      cutoff: CUTOFF,
      limit: 100,
    });
    expect(selection.toDelete).toHaveLength(0);
    expect(selection.skipped.unowned).toBe(2);
  });

  it("returns nothing for an empty storage", () => {
    const selection = selectGuestMediaForDeletion({
      files: [],
      storedThreadIds: STORED,
      knownLeadIds: KNOWN_LEADS,
      cutoff: CUTOFF,
      limit: 100,
    });
    expect(selection.toDelete).toHaveLength(0);
    expect(selection.deferred).toBe(0);
  });
});

describe("collectLeadIds", () => {
  it("collects unique lowercased lead ids of lead-owned files only", () => {
    expect(
      collectLeadIds([
        file({ leadId: GUEST_LEAD }),
        file({ leadId: GUEST_LEAD.toUpperCase() }),
        file({ leadId: GUEST_LEAD_2, uploadedBy: "user-1" }),
        file({ leadId: "not-a-uuid" }),
        file({}),
      ]),
    ).toEqual([GUEST_LEAD]);
  });
});

describe("isUuidCandidate", () => {
  it("accepts uuids and rejects other namespaces", () => {
    expect(isUuidCandidate(INCOGNITO_THREAD)).toBe(true);
    expect(isUuidCandidate(INCOGNITO_THREAD.toUpperCase())).toBe(true);
    expect(isUuidCandidate("url-fetch-cache")).toBe(false);
    expect(isUuidCandidate("browser-session-abc")).toBe(false);
  });
});
