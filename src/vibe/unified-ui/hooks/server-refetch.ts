/**
 * Refetches that must reach the server.
 *
 * Queries with `staleTime: Infinity` (the chat's messages) answer a refetch
 * from their own cache, so optimistic data never hits a 404. A WebSocket
 * resync is the opposite case: the cache is known to have missed events, and
 * answering from it left a finished answer stuck at "Thinking..." until a
 * manual reload (prod report 2026-12-06). The resync marks its cache key here
 * and the query's next run goes to the server.
 */

import type { QueryKey } from "@tanstack/react-query";

const pendingServerRefetch = new Set<string>();

/** The next run of the query with this cache key fetches from the server. */
export function requireServerRefetch(cacheKey: string): void {
  pendingServerRefetch.add(cacheKey);
}

/** True once for a marked query key: this run must not answer from cache. */
export function consumeServerRefetch(queryKey: QueryKey): boolean {
  const [cacheKey] = queryKey;
  return typeof cacheKey === "string" && pendingServerRefetch.delete(cacheKey);
}
