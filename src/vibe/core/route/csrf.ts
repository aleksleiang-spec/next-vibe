/**
 * CSRF validation for browser requests (double-submit cookie plus
 * Fetch Metadata). Kept free of handler state so every rule is unit-tested.
 */

import type { NextRequest } from "next-vibe/ui/lib/request";

import {
  AUTH_TOKEN_COOKIE_NAME,
  CSRF_TOKEN_COOKIE_NAME,
  CSRF_TOKEN_HEADER_NAME,
  LEAD_ID_COOKIE_NAME,
} from "@/env/constants";

import { Methods } from "../definition/enums";

const MUTATING_METHODS = new Set([
  Methods.POST,
  Methods.PUT,
  Methods.DELETE,
  Methods.PATCH,
]);

/**
 * Only this prefix makes WebAuthHandler ignore the cookies. Any other
 * Authorization value (`Basic x`, `foo`) still authenticates by cookie, so it
 * must not skip the CSRF check either.
 */
const BEARER_PREFIX = "Bearer ";

export type CsrfReason =
  | "csrf_header_missing"
  | "csrf_token_mismatch"
  | "csrf_cross_site";

/** Compare wire evidence to the configured public URL independently of the internal proxy URL. */
export function matchesAppOrigin(
  value: string | null,
  appUrl: string,
): boolean | null {
  const supplied = value === null ? null : URL.parse(value);
  const configured = URL.parse(appUrl);
  if (
    !supplied ||
    !configured ||
    !["http:", "https:"].includes(supplied.protocol)
  ) {
    return null;
  }
  return supplied.origin === configured.origin;
}

export type CsrfCheckResult =
  | {
      valid: true;
      /** The double-submit token was compared (or the fallback applied). */
      checked: boolean;
      /** Set when the token failed but Fetch Metadata proved same-origin. */
      fetchMetadataFallback?: CsrfReason;
      /** Set when legacy guest tracking proved its origin with standard headers. */
      guestTrackingOriginFallback?: CsrfReason;
    }
  | { valid: false; reason: CsrfReason };

/**
 * Rules, in order:
 * 1. GET/HEAD/OPTIONS: nothing to check.
 * 2. `Sec-Fetch-Site: cross-site` carrying our auth or lead cookie: reject,
 *    even with a Bearer header (an invalid bearer falls back to the lead
 *    cookie). Those cookies only ride along cross-site when they were set
 *    `SameSite=None` (vibe-frame embeds), and the strict csrf cookie never
 *    does, so without this rule such a request would skip every check. None
 *    of our own callers send cookies cross-site (the frame's own requests are
 *    same-origin; the embed mount call sends no credentials).
 * 3. `Authorization: Bearer ...` (native, CLI, server-to-server): the auth
 *    layer then ignores the session cookie, so there is nothing to forge.
 * 4. No csrf cookie: non-browser client or first request. Allow.
 * 5. csrf cookie present: the X-CSRF-Token header must echo it, UNLESS the
 *    browser itself sent `Sec-Fetch-Site: same-origin`. That header is a
 *    forbidden request header (page script cannot set or change it), a
 *    cross-site or same-site (subdomain) initiator, or any redirect chain that
 *    crossed a site, can never produce it. A non-browser can send it, but a
 *    non-browser only holds its own cookies, so there is no victim. Browsers
 *    without Fetch Metadata still need the token, except for a guest tracking
 *    POST whose Origin and Referer both establish the configured public origin.
 */
export function validateCsrf(
  request: Pick<NextRequest, "headers" | "cookies">,
  method: Methods,
  appUrl?: string,
  allowGuestTrackingOriginFallback = false,
): CsrfCheckResult {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (!MUTATING_METHODS.has(method)) {
    // API responses reflect any Origin with Allow-Credentials, so a readable
    // (CORS-mode) cross-site read must never authenticate by cookie — even
    // when an Authorization: Bearer header is also sent (an invalid or empty
    // bearer falls back to the lead cookie in AuthRepository.authenticate, and
    // real Bearer clients never send cross-site browser cookies). Normal
    // session cookies are SameSite=Lax and never reach here; frame-redeemed
    // ones are SameSite=None and would let any site read the user's data.
    // Navigations and no-cors loads (email pixels, OAuth returns) stay open:
    // their responses are not readable cross-site.
    const originMatches =
      appUrl !== undefined
        ? matchesAppOrigin(request.headers.get("origin"), appUrl)
        : null;
    const refererMatches =
      appUrl !== undefined
        ? matchesAppOrigin(request.headers.get("referer"), appUrl)
        : null;
    const provenOwnOrigin =
      originMatches === true ||
      (originMatches === null && refererMatches === true);
    if (
      fetchSite === "cross-site" &&
      request.headers.get("sec-fetch-mode") === "cors" &&
      (request.cookies.has(AUTH_TOKEN_COOKIE_NAME) ||
        request.cookies.has(LEAD_ID_COOKIE_NAME)) &&
      !provenOwnOrigin
    ) {
      return { valid: false, reason: "csrf_cross_site" };
    }
    return { valid: true, checked: false };
  }
  const cookieToken = request.cookies.get(CSRF_TOKEN_COOKIE_NAME)?.value;
  const headerToken = request.headers.get(CSRF_TOKEN_HEADER_NAME);
  const tokenMatched = Boolean(cookieToken && headerToken === cookieToken);
  if (
    fetchSite === "cross-site" &&
    (request.cookies.has(AUTH_TOKEN_COOKIE_NAME) ||
      request.cookies.has(LEAD_ID_COOKIE_NAME))
  ) {
    // Some privacy extensions/proxies rewrite Sec-Fetch-Site to "cross-site"
    // on same-origin fetches. A genuine cross-site caller can neither read our
    // SameSite=Strict CSRF cookie nor send our public Origin, so a matching
    // double-submit token paired with our own Origin proves same-origin JS.
    if (
      tokenMatched &&
      appUrl !== undefined &&
      matchesAppOrigin(request.headers.get("origin"), appUrl) === true
    ) {
      return { valid: true, checked: true };
    }
    return { valid: false, reason: "csrf_cross_site" };
  }
  if (request.headers.get("authorization")?.startsWith(BEARER_PREFIX)) {
    return { valid: true, checked: false };
  }
  if (!cookieToken) {
    return { valid: true, checked: false };
  }
  const reason: CsrfReason | null = !headerToken
    ? "csrf_header_missing"
    : headerToken !== cookieToken
      ? "csrf_token_mismatch"
      : null;
  if (!reason) {
    return { valid: true, checked: true };
  }
  if (fetchSite === "same-origin") {
    return { valid: true, checked: true, fetchMetadataFallback: reason };
  }
  if (
    allowGuestTrackingOriginFallback &&
    method === Methods.POST &&
    fetchSite === null &&
    request.cookies.has(LEAD_ID_COOKIE_NAME) &&
    !request.cookies.has(AUTH_TOKEN_COOKIE_NAME) &&
    appUrl !== undefined &&
    URL.parse(appUrl)?.origin === request.headers.get("origin") &&
    matchesAppOrigin(request.headers.get("referer"), appUrl) === true
  ) {
    return {
      valid: true,
      checked: true,
      guestTrackingOriginFallback: reason,
    };
  }
  return { valid: false, reason };
}
