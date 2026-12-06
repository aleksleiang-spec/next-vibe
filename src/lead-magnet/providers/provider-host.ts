/**
 * Creator-supplied provider hosts.
 *
 * A few providers put a credential straight into the request host
 * (`https://${mappDomain}/api/...`). The creator types that value, and any
 * visitor who submits the creator's lead form makes our server call it, so it
 * must be a bare public hostname: no port, path, userinfo or query that would
 * steer the call elsewhere, and no private/loopback target.
 */

import "server-only";

import {
  checkPublicHttpUrl,
  fetchPublicUrl,
} from "next-vibe/core/utils/ssrf-guard";

/** Credential keys whose value becomes (part of) a request hostname. */
export const PROVIDER_HOST_CREDENTIAL_KEYS = [
  "emarsysSubDomain",
  "expertSenderApiDomain",
  "mappDomain",
  "salesManagoDomain",
  "shopifyDomain",
] as const;

export type ProviderHostCredentialKey =
  (typeof PROVIDER_HOST_CREDENTIAL_KEYS)[number];

const HOSTNAME_LABEL = "[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?";
const HOSTNAME = new RegExp(
  `^${HOSTNAME_LABEL}(?:\\.${HOSTNAME_LABEL})*$`,
  "i",
);

/** True for a syntactically bare hostname (letters, digits, hyphens, dots). */
export function isBareHostname(value: string): boolean {
  return value.length <= 253 && HOSTNAME.test(value);
}

/**
 * Resolve the actual hostname a provider forwarder will dial for a host
 * credential. Emarsys appends `.emarsys.net`, so checking the bare subdomain
 * label alone fails DNS resolution in production.
 */
export function providerTargetHost(
  key: ProviderHostCredentialKey,
  value: string,
): string {
  return key === "emarsysSubDomain" ? `${value}.emarsys.net` : value;
}

/**
 * Null when every host credential present is a bare public hostname, else the
 * key of the first one that is not.
 */
export async function findUnsafeProviderHost(
  credentials: Record<string, string>,
): Promise<string | null> {
  for (const key of PROVIDER_HOST_CREDENTIAL_KEYS) {
    const value = credentials[key];
    if (value === undefined || value === "") {
      continue;
    }
    if (!isBareHostname(value)) {
      return key;
    }
    const targetHost = providerTargetHost(key, value);
    if ((await checkPublicHttpUrl(`https://${targetHost}/`)) !== null) {
      return key;
    }
  }
  return null;
}

/**
 * Fetch a provider endpoint built from a creator-entered host through the
 * SSRF guard so redirects from an attacker-controlled public domain cannot
 * steer the request to internal hosts.
 */
export async function fetchProviderUrl(
  url: string,
  init: RequestInit,
  // oxlint-disable-next-line restricted/no-raw-fetch -- external provider API forwarded via fetchPublicUrl
  fetchImpl: typeof globalThis.fetch = fetch,
): Promise<Response | null> {
  return fetchPublicUrl(url, fetchImpl, init);
}
