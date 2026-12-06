/**
 * Route stall breaker: fail a chat model over to its next route after the
 * current route's upstream STALLED.
 *
 * Trigger (evidence only, no timer of ours): the tool-call buffer saw the
 * upstream stop mid-response, i.e. an in-band "stream stalled" /
 * "upstream connection closed" error part, a response body that the
 * upstream terminated without any abort on our side, or EOF before the
 * terminal event (bufferToolCallDeltas `onUpstreamStall`). Busy/overloaded
 * answers and our own aborts (user stop, client disconnect, repetition
 * guard) never count. Exceptions: an OpenUncensored key-check throttle or
 * empty-body front-proxy 503 on every SDK retry of a request, because that
 * route served nothing for the whole turn, and an in-band upstream timeout
 * part after the stream opened (see `kind`).
 *
 * Effect: turn setup (model-credit-phase) skips the stalled route while the
 * model has another configured route, so the next turn runs on the next
 * cheapest route of the same model (GLM 5.3 Uncensored: OpenUncensored ->
 * NanoGPT -> Refuseless). Each turn bills its own route, so ledger rows keep
 * the provider that actually served them. Nothing is aborted here: a
 * running stream still ends only on its own evidence.
 *
 * Re-admission: a stalled route stays skipped for ROUTE_STALL_HOLD_MS after
 * its LAST evidenced stall, then serves again as the first route (a new stall
 * re-opens the hold). Process-local on purpose: each HA node learns from the
 * stalls its own requests saw.
 */

/** How long a route with an evidenced stall is skipped by new turns. */
export const ROUTE_STALL_HOLD_MS = 15 * 60_000;

export interface RouteStallEvidence {
  /** Which stall signal the buffer saw. */
  readonly kind:
    | "interrupted"
    | "body-terminated"
    | "eof-before-finish"
    // OpenUncensored answered every SDK attempt of one request with its
    // "Too many requests with unrecognised API keys" throttle (orchestrator
    // 2026-12-06): the route could not serve the turn at all.
    | "keycheck-throttled"
    // Its front proxy answered every SDK attempt with an empty-body 503
    // (orchestrator 2026-12-06, fcEQJtMenMDBTMTI): no model host was reached.
    | "front-proxy-unavailable"
    // An in-band upstream timeout part ("Request timed out", 504) after the
    // stream opened (orchestrator 2026-12-06): the host stalled mid-turn.
    | "upstream-timeout";
  readonly providerRequestId?: string | null;
  readonly attemptElapsedMs?: number;
  readonly lastEventAgeMs?: number | null;
}

interface RouteStallRecord {
  readonly stalledAt: number;
  readonly stalls: number;
  readonly evidence: RouteStallEvidence;
}

declare global {
  // eslint-disable-next-line no-var
  var __vibeRouteStalls: Map<string, RouteStallRecord> | undefined;
}

const stalls = (globalThis.__vibeRouteStalls ??= new Map());

function routeKey(apiProvider: string, providerModel: string): string {
  return `${apiProvider}\u0000${providerModel}`;
}

/** Record an evidenced upstream stall on one provider route. */
export function recordRouteStall(
  apiProvider: string,
  providerModel: string,
  evidence: RouteStallEvidence,
  now: number = Date.now(),
): RouteStallRecord {
  const key = routeKey(apiProvider, providerModel);
  const previous = stalls.get(key);
  const record: RouteStallRecord = {
    stalledAt: now,
    stalls:
      previous && now - previous.stalledAt < ROUTE_STALL_HOLD_MS
        ? previous.stalls + 1
        : 1,
    evidence,
  };
  stalls.set(key, record);
  return record;
}

/** True while the route's last evidenced stall is inside the hold. */
export function isRouteStalled(
  route: { readonly apiProvider: string; readonly providerModel: string },
  now: number = Date.now(),
): boolean {
  const key = routeKey(route.apiProvider, route.providerModel);
  const record = stalls.get(key);
  if (!record) {
    return false;
  }
  if (now - record.stalledAt >= ROUTE_STALL_HOLD_MS) {
    stalls.delete(key);
    return false;
  }
  return true;
}

/** Test helper: forget every recorded stall. */
export function clearRouteStalls(): void {
  stalls.clear();
}
