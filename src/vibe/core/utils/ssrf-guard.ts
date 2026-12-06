/**
 * SSRF guard for server-side fetches of user-supplied URLs.
 *
 * A URL a user (or an AI acting for one) hands us must never make the server
 * call internal services — cloud metadata (169.254.169.254), the local DB,
 * admin ports. Hostname patterns alone miss `evil.com → 10.0.0.1`, so in
 * production the host is also resolved and every address checked.
 *
 * Dev/test/preview allow private targets: local-to-local instances and E2E
 * runs legitimately fetch from localhost.
 */

import "server-only";

import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

import { Environment } from "../../env/env-util";
import { coreEnv } from "../env";

const PRIVATE_ADDRESS_PATTERNS = [
  /^localhost$/i,
  /\.localhost$/i,
  /^127\./,
  /^0\./,
  /^10\./,
  /^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./, // carrier-grade NAT (100.64.0.0/10)
  /^169\.254\./, // link-local / cloud metadata
  /^172\.(1[6-9]|2\d|3[01])\./,
  /^192\.0\.0\./, // IETF protocol assignments (192.0.0.0/24)
  /^192\.168\./,
  /^198\.1[89]\./, // benchmarking (198.18.0.0/15)
  /^(?:22[4-9]|23\d)\./, // IPv4 multicast (224.0.0.0/4)
  /^(?:24\d|25[0-5])\./, // IPv4 reserved / broadcast (240.0.0.0/4)
  /^::1?$/,
  /^::\d+\.\d+\.\d+\.\d+$/, // IPv4-compatible IPv6 (dotted)
  /^::[0-9a-f]{1,4}:[0-9a-f]{1,4}$/i, // IPv4-compatible IPv6 (WHATWG hex form)
  /^::ffff:/i, // IPv4-mapped IPv6 — re-checked as IPv4 below
  /^64:ff9b(?::1)?:/i, // NAT64 (64:ff9b::/96, 64:ff9b:1::/48)
  /^fc[0-9a-f]{2}:/i, // IPv6 unique local (fc00::/7)
  /^fd[0-9a-f]{2}:/i,
  /^fe[89ab][0-9a-f]:/i, // IPv6 link-local (fe80::/10)
  /^fe[cdef][0-9a-f]:/i, // IPv6 deprecated site-local (fec0::/10)
  /^ff[0-9a-f]{2}:/i, // IPv6 multicast (ff00::/8)
];

/** True for loopback / private / link-local hosts and literal addresses. */
export function isPrivateAddress(host: string): boolean {
  const bare = host.replace(/^\[|\]$/g, "").replace(/\.+$/, "");
  const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(bare)?.[1];
  if (mapped) {
    return isPrivateAddress(mapped);
  }
  return PRIVATE_ADDRESS_PATTERNS.some((re) => re.test(bare));
}

export function allowsPrivateTargets(): boolean {
  return (
    coreEnv.NODE_ENV === Environment.DEVELOPMENT ||
    coreEnv.NODE_ENV === Environment.TEST ||
    coreEnv.IS_PREVIEW_MODE === true
  );
}

/**
 * Null when `rawUrl` is a public http(s) URL the server may fetch, else the
 * reason it may not.
 */
export async function checkPublicHttpUrl(
  rawUrl: string,
): Promise<string | null> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return "Invalid URL";
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return "URL must use http or https";
  }
  if (allowsPrivateTargets()) {
    return null;
  }
  const host = parsed.hostname;
  if (isPrivateAddress(host)) {
    return "URL must not point to a private or loopback address";
  }
  if (isIP(host.replace(/^\[|\]$/g, "")) === 0) {
    const addresses = await lookup(host, { all: true }).catch(() => null);
    if (!addresses || addresses.length === 0) {
      return "URL host does not resolve";
    }
    if (addresses.some((entry) => isPrivateAddress(entry.address))) {
      return "URL must not point to a private or loopback address";
    }
  }
  return null;
}

const MAX_REDIRECTS = 3;

/**
 * Fetch a user-supplied URL, re-checking every redirect hop — a public URL
 * that 302s to http://169.254.169.254/ is the classic bypass. Null when any
 * hop is refused.
 */
export async function fetchPublicUrl(
  url: string,
  fetchImpl: typeof globalThis.fetch,
  init: RequestInit = {},
  onOutcome?: (evidence: {
    redirectHops: number;
    refusal: string | null;
  }) => void,
): Promise<Response | null> {
  let current = url;
  // Next.js patches globalThis.fetch with createDedupeFetch, which tees every
  // GET/HEAD response without options.signal and holds the second branch alive
  // in React.cache. Per the WHATWG Streams spec, cancelling one branch of a
  // tee() never resolves until the sibling branch is also cancelled, so any
  // subsequent response.body.cancel() deadlocks forever (prod r1204c/d/r1205l).
  // Supplying a signal opts external SSRF-guarded fetches out of dedupeFetch.
  const signal = init.signal ?? new AbortController().signal;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const refusal = await checkPublicHttpUrl(current);
    if (refusal !== null) {
      onOutcome?.({ redirectHops: hop, refusal });
      return null;
    }
    const response = await fetchImpl(current, {
      ...init,
      redirect: "manual",
      signal,
    });
    const location = response.headers.get("location");
    if (response.status < 300 || response.status >= 400 || !location) {
      onOutcome?.({ redirectHops: hop, refusal: null });
      return response;
    }
    void response.body?.cancel().catch(() => undefined);
    const nextUrl = URL.parse(location, current);
    if (!nextUrl) {
      onOutcome?.({
        redirectHops: hop + 1,
        refusal: "Invalid redirect URL",
      });
      return null;
    }
    current = nextUrl.toString();
  }
  onOutcome?.({
    redirectHops: MAX_REDIRECTS + 1,
    refusal: "Redirect limit exceeded",
  });
  return null;
}
