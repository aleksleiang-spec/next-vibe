import { expect, it } from "bun:test";

import {
  getCommittedThreadUrl,
  ownsSendNavigation,
  shouldWarnOnNavigationRevert,
} from "./send-navigation";

it("restores the failed send only while it owns the active composer", () => {
  const original = { activeThreadId: null, currentRootFolderId: "private", currentSubFolderId: null };
  const adopted = { ...original, activeThreadId: "optimistic-thread" };
  expect(ownsSendNavigation(adopted, original, "optimistic-thread")).toBe(true);
  expect(ownsSendNavigation(original, original, null)).toBe(true);
  expect(ownsSendNavigation({ ...adopted, activeThreadId: "later-thread" }, original, "optimistic-thread")).toBe(false);
  expect(ownsSendNavigation({ ...original, currentSubFolderId: "other-folder" }, original, null)).toBe(false);
});

it("publishes a newly created thread only after acknowledgement and while it is active", () => {
  const navigation = {
    activeThreadId: "committed-thread",
    currentRootFolderId: "private",
    currentSubFolderId: "subfolder",
  };
  const pending = { success: false, createdThreadId: "committed-thread" };
  const committed = { ...pending, success: true };
  expect(getCommittedThreadUrl("en-US", navigation, pending)).toBeNull();
  expect(getCommittedThreadUrl("en-US", navigation, committed)).toBe(
    "/en-US/threads/private/subfolder/committed-thread",
  );
    expect(
      getCommittedThreadUrl(
        "en-US",
        { ...navigation, activeThreadId: "different-thread" },
        committed,
      ),
    ).toBeNull();
});

it("suppresses duplicate rollback warnings only when startStream already logged requestId on the owned thread", () => {
  expect(
    shouldWarnOnNavigationRevert(true, {
      stage: "transport",
      requestId: "req-1",
    }),
  ).toBe(false);
  expect(
    shouldWarnOnNavigationRevert(true, {
      stage: "non-api-response",
      requestId: "req-2",
    }),
  ).toBe(false);
  expect(
    shouldWarnOnNavigationRevert(true, {
      stage: "server-rejection",
      requestId: "req-3",
      errorCode: 402,
    }),
  ).toBe(false);
  expect(
    shouldWarnOnNavigationRevert(false, {
      stage: "transport",
      requestId: "req-1",
    }),
  ).toBe(true);
  expect(shouldWarnOnNavigationRevert(true, { stage: "consent" })).toBe(true);
  expect(shouldWarnOnNavigationRevert(true, undefined)).toBe(true);
});
