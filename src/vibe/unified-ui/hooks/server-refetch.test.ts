import { expect, it } from "bun:test";

import { consumeServerRefetch, requireServerRefetch } from "./server-refetch";

it("lets exactly the next run of a resynced query reach the server", () => {
  const key = ["query-vibe-agent-chat-threads-[threadId]-messages-GET-x"];
  // Untouched queries keep answering from cache (staleTime: Infinity).
  expect(consumeServerRefetch(key)).toBe(false);
  requireServerRefetch("query-vibe-agent-chat-threads-[threadId]-messages-GET-x");
  expect(consumeServerRefetch(["another-key"])).toBe(false);
  expect(consumeServerRefetch(key)).toBe(true);
  // One server run per resync: later refetches use the cache again.
  expect(consumeServerRefetch(key)).toBe(false);
  expect(consumeServerRefetch([{ not: "a cache key" }])).toBe(false);
});
