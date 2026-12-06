/**
 * CSRF rules: double-submit token, Fetch Metadata same-origin fallback,
 * cross-site cookie rejection and the Bearer-only skip.
 */

import { describe, expect, it } from "bun:test";
import { NextRequest } from "next-vibe/ui/lib/request";

import {
  AUTH_TOKEN_COOKIE_NAME,
  CSRF_TOKEN_COOKIE_NAME,
  CSRF_TOKEN_HEADER_NAME,
  LEAD_ID_COOKIE_NAME,
} from "@/env/constants";

import { Methods } from "../definition/enums";
import { type CsrfReason, matchesAppOrigin, validateCsrf } from "./csrf";

const TOKEN = "a".repeat(32);
const GUEST_COOKIES = `${CSRF_TOKEN_COOKIE_NAME}=${TOKEN}; ${LEAD_ID_COOKIE_NAME}=lead`;
const SESSION_COOKIES = `${GUEST_COOKIES}; ${AUTH_TOKEN_COOKIE_NAME}=jwt`;
const APP_ORIGIN = "https://unbottled.ai";

function req(headers: Record<string, string>): NextRequest {
  return new NextRequest(
    new URL("/api/en-US/leads/tracking", "https://unbottled.ai"),
    { method: "POST", headers },
  );
}

describe("validateCsrf", () => {
  it("compares browser origins to the public app behind a proxy without logging URLs", () => {
    const app = "https://app.example";
    expect(matchesAppOrigin("https://app.example:443/thread?private=1", app)).toBe(true);
    expect(matchesAppOrigin("http://localhost:3000", app)).toBe(false);
    expect(matchesAppOrigin("https://app.example:444", app)).toBe(false);
    expect(matchesAppOrigin("null", app)).toBeNull();
    expect(matchesAppOrigin(null, app)).toBeNull();
  });

  it("accepts a matching token", () => {
    expect(
      validateCsrf(
        req({ cookie: SESSION_COOKIES, [CSRF_TOKEN_HEADER_NAME]: TOKEN }),
        Methods.POST,
      ),
    ).toEqual({ valid: true, checked: true });
  });

  it("accepts same-origin Fetch Metadata without a token", () => {
    expect(
      validateCsrf(
        req({ cookie: SESSION_COOKIES, "sec-fetch-site": "same-origin" }),
        Methods.POST,
      ),
    ).toEqual({
      valid: true,
      checked: true,
      fetchMetadataFallback: "csrf_header_missing",
    });
  });

  it("accepts same-origin Fetch Metadata with a stale token", () => {
    expect(
      validateCsrf(
        req({
          cookie: SESSION_COOKIES,
          "sec-fetch-site": "same-origin",
          [CSRF_TOKEN_HEADER_NAME]: "b".repeat(32),
        }),
        Methods.POST,
      ),
    ).toEqual({
      valid: true,
      checked: true,
      fetchMetadataFallback: "csrf_token_mismatch",
    });
  });

  it("rejects a missing token when Fetch Metadata is absent", () => {
    expect(
      validateCsrf(req({ cookie: SESSION_COOKIES }), Methods.POST),
    ).toEqual({ valid: false, reason: "csrf_header_missing" });
  });

  it("rejects a mismatched token when Fetch Metadata is absent", () => {
    expect(
      validateCsrf(
        req({
          cookie: SESSION_COOKIES,
          [CSRF_TOKEN_HEADER_NAME]: "b".repeat(32),
        }),
        Methods.POST,
      ),
    ).toEqual({ valid: false, reason: "csrf_token_mismatch" });
  });

  const trackingTokens: {
    header: Record<string, string>;
    reason: CsrfReason;
  }[] = [
    { header: {}, reason: "csrf_header_missing" },
    {
      header: { [CSRF_TOKEN_HEADER_NAME]: "fixture-stale-token" },
      reason: "csrf_token_mismatch",
    },
  ];
  it.each(trackingTokens)(
    "accepts a guest tracking POST with verified origin for $reason",
    ({ header, reason }) => {
      expect(
        validateCsrf(
          req({
            cookie: GUEST_COOKIES,
            origin: APP_ORIGIN,
            referer: `${APP_ORIGIN}/en-US/story`,
            ...header,
          }),
          Methods.POST,
          APP_ORIGIN,
          true,
        ),
      ).toEqual({
        valid: true,
        checked: true,
        guestTrackingOriginFallback: reason,
      });
    },
  );

  const rejectedTrackingRequests: {
    case: string;
    fallback: boolean;
    headers: Record<string, string>;
    method?: Methods;
    appUrl?: string;
  }[] = [
    { case: "other endpoint", fallback: false, headers: {} },
    { case: "other method", fallback: true, headers: {}, method: Methods.PUT },
    { case: "session cookie", fallback: true, headers: { cookie: SESSION_COOKIES } },
    {
      case: "missing guest identity",
      fallback: true,
      headers: { cookie: `${CSRF_TOKEN_COOKIE_NAME}=${TOKEN}` },
    },
    { case: "absent public URL", fallback: true, headers: {}, appUrl: "" },
    { case: "same-site metadata", fallback: true, headers: { "sec-fetch-site": "same-site" } },
    { case: "opaque origin", fallback: true, headers: { origin: "null" } },
    { case: "absent origin", fallback: true, headers: { origin: "" } },
    { case: "foreign origin", fallback: true, headers: { origin: "https://unbottled.ai.example" } },
    { case: "origin with a path", fallback: true, headers: { origin: `${APP_ORIGIN}/path` } },
    { case: "different port", fallback: true, headers: { origin: `${APP_ORIGIN}:444` } },
    { case: "foreign referrer", fallback: true, headers: { referer: "https://app.unbottled.ai" } },
    { case: "absent referrer", fallback: true, headers: { referer: "" } },
  ];
  it.each(rejectedTrackingRequests)(
    "requires the token when tracking has $case",
    ({ fallback, headers, method, appUrl }) => {
      expect(
        validateCsrf(
          req({
            cookie: GUEST_COOKIES,
            origin: APP_ORIGIN,
            referer: `${APP_ORIGIN}/en-US/story`,
            ...headers,
          }),
          method ?? Methods.POST,
          appUrl ?? APP_ORIGIN,
          fallback,
        ),
      ).toEqual({ valid: false, reason: "csrf_header_missing" });
    },
  );

  it("still rejects a guest tracking request marked cross-site", () => {
    expect(
      validateCsrf(
        req({
          cookie: GUEST_COOKIES,
          origin: APP_ORIGIN,
          referer: `${APP_ORIGIN}/en-US/story`,
          "sec-fetch-site": "cross-site",
        }),
        Methods.POST,
        APP_ORIGIN,
        true,
      ),
    ).toEqual({ valid: false, reason: "csrf_cross_site" });
  });

  it("rejects same-site (subdomain) and none without a token", () => {
    for (const site of ["same-site", "none"]) {
      expect(
        validateCsrf(
          req({ cookie: SESSION_COOKIES, "sec-fetch-site": site }),
          Methods.POST,
        ),
      ).toEqual({ valid: false, reason: "csrf_header_missing" });
    }
  });

  it("rejects cross-site requests carrying session cookies without a proven same-origin token", () => {
    const crossSite: Record<string, string>[] = [
      { cookie: SESSION_COOKIES, "sec-fetch-site": "cross-site" },
      {
        cookie: `${AUTH_TOKEN_COOKIE_NAME}=jwt`,
        "sec-fetch-site": "cross-site",
      },
      {
        cookie: `${LEAD_ID_COOKIE_NAME}=lead`,
        "sec-fetch-site": "cross-site",
        authorization: "Bearer junk",
      },
      {
        cookie: SESSION_COOKIES,
        "sec-fetch-site": "cross-site",
        [CSRF_TOKEN_HEADER_NAME]: TOKEN,
        origin: "https://evil.example",
      },
      {
        cookie: SESSION_COOKIES,
        "sec-fetch-site": "cross-site",
        [CSRF_TOKEN_HEADER_NAME]: "b".repeat(32),
        origin: "https://unbottled.ai",
      },
    ];
    for (const headers of crossSite) {
      expect(
        validateCsrf(req(headers), Methods.POST, "https://unbottled.ai"),
      ).toEqual({
        valid: false,
        reason: "csrf_cross_site",
      });
    }
  });

  it("accepts a rewritten cross-site header when double-submit token and public Origin both match", () => {
    expect(
      validateCsrf(
        req({
          cookie: SESSION_COOKIES,
          "sec-fetch-site": "cross-site",
          "sec-fetch-mode": "navigate",
          origin: "https://unbottled.ai",
          [CSRF_TOKEN_HEADER_NAME]: TOKEN,
        }),
        Methods.POST,
        "https://unbottled.ai",
      ),
    ).toEqual({ valid: true, checked: true });
  });

  it("allows cross-site requests without our cookies (embed mount call)", () => {
    expect(
      validateCsrf(req({ "sec-fetch-site": "cross-site" }), Methods.POST),
    ).toEqual({ valid: true, checked: false });
  });

  it("skips the token for Bearer auth but not for other Authorization schemes", () => {
    expect(
      validateCsrf(
        req({ cookie: SESSION_COOKIES, authorization: "Bearer jwt" }),
        Methods.POST,
      ),
    ).toEqual({ valid: true, checked: false });
    expect(
      validateCsrf(
        req({ cookie: SESSION_COOKIES, authorization: "Basic x" }),
        Methods.POST,
      ),
    ).toEqual({ valid: false, reason: "csrf_header_missing" });
  });

  it("allows clients without a csrf cookie (CLI, MCP, server)", () => {
    expect(validateCsrf(req({}), Methods.POST)).toEqual({
      valid: true,
      checked: false,
    });
  });

  it("does not check safe methods", () => {
    expect(
      validateCsrf(
        req({ cookie: SESSION_COOKIES, "sec-fetch-site": "cross-site" }),
        Methods.GET,
      ),
    ).toEqual({ valid: true, checked: false });
  });
});

describe("validateCsrf cross-site cookie reads", () => {
  function getReq(headers: Record<string, string>): NextRequest {
    return new NextRequest(
      new URL("/api/en-US/agent/chat/threads", "https://unbottled.ai"),
      { method: "GET", headers },
    );
  }
  const crossSiteCors = {
    "sec-fetch-site": "cross-site",
    "sec-fetch-mode": "cors",
    origin: "https://attacker.example",
    referer: "https://attacker.example/page",
  };

  it("rejects a readable cross-site GET that carries the session cookie", () => {
    expect(
      validateCsrf(
        getReq({ cookie: SESSION_COOKIES, ...crossSiteCors }),
        Methods.GET,
        APP_ORIGIN,
      ),
    ).toEqual({ valid: false, reason: "csrf_cross_site" });
  });

  it("rejects a readable cross-site GET that carries only the lead cookie", () => {
    expect(
      validateCsrf(
        getReq({ cookie: GUEST_COOKIES, ...crossSiteCors }),
        Methods.GET,
        APP_ORIGIN,
      ),
    ).toEqual({ valid: false, reason: "csrf_cross_site" });
  });

  const allowedReads: { case: string; headers: Record<string, string> }[] = [
    { case: "same-origin fetch", headers: { cookie: SESSION_COOKIES, "sec-fetch-site": "same-origin", "sec-fetch-mode": "cors" } },
    { case: "cross-site navigation", headers: { cookie: SESSION_COOKIES, "sec-fetch-site": "cross-site", "sec-fetch-mode": "navigate" } },
    { case: "cross-site no-cors pixel", headers: { cookie: GUEST_COOKIES, "sec-fetch-site": "cross-site", "sec-fetch-mode": "no-cors" } },
    { case: "cross-site fetch without cookies", headers: { ...crossSiteCors } },
    { case: "Bearer API client without cookies", headers: { ...crossSiteCors, authorization: "Bearer key" } },
    { case: "rewritten metadata from our own origin", headers: { cookie: SESSION_COOKIES, ...crossSiteCors, origin: APP_ORIGIN } },
    { case: "rewritten metadata with our own referrer", headers: { cookie: SESSION_COOKIES, ...crossSiteCors, origin: "", referer: `${APP_ORIGIN}/en-US/threads` } },
    { case: "no Fetch Metadata", headers: { cookie: SESSION_COOKIES } },
  ];
  it.each(allowedReads)("allows a GET for $case", ({ headers }) => {
    expect(validateCsrf(getReq(headers), Methods.GET, APP_ORIGIN)).toEqual({
      valid: true,
      checked: false,
    });
  });

  it("rejects cross-site cookie reads even with a Bearer or Basic Authorization header", () => {
    for (const headers of [
      { cookie: SESSION_COOKIES, ...crossSiteCors, authorization: "Bearer junk" },
      { cookie: GUEST_COOKIES, ...crossSiteCors, authorization: "Bearer " },
      { cookie: SESSION_COOKIES, ...crossSiteCors, authorization: "Basic x" },
      {
        cookie: SESSION_COOKIES,
        ...crossSiteCors,
        origin: "https://attacker.example",
        referer: `${APP_ORIGIN}/en-US/threads`,
      },
    ]) {
      expect(validateCsrf(getReq(headers), Methods.GET, APP_ORIGIN)).toEqual({
        valid: false,
        reason: "csrf_cross_site",
      });
    }
  });
});
