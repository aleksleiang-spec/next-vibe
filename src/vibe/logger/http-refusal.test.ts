import { expect, it } from "bun:test";
import { NextRequest } from "next-vibe/ui/lib/request";

import { coreEnv } from "../core/env";

import {
  describeHttpCaller,
  type HttpCaller,
  httpRefusalFingerprint,
  httpRefusalMetadata,
} from "./http-refusal";

function caller(ip: string, userId: string | null = null): HttpCaller {
  return {
    ip,
    ipSource: "ha-edge",
    userId,
    leadId: null,
    presentedLeadId: null,
    userAgentFamily: "chrome",
    cookieHeaderPresent: false,
    sessionCookiePresent: false,
    leadCookiePresent: false,
    authorizationPresent: false,
    reportedPageBuildId: null,
  };
}

const shape = ["POST", "analytics/web-vitals", "missing", "telemetry", "chrome"];

it("keeps one group per refusal shape across callers and keeps the caller in the sample", () => {
  const a = httpRefusalMetadata("middleware-identity", caller("203.0.113.1"), undefined, shape);
  const b = httpRefusalMetadata("middleware-identity", caller("203.0.113.2", "u"), undefined, shape);
  expect(httpRefusalFingerprint([a])).toBe(httpRefusalFingerprint([b]));
  expect(b.httpCaller.ip).toBe("203.0.113.2");
  const other = httpRefusalMetadata("middleware-identity", caller("203.0.113.1"), undefined, [
    "GET",
    ...shape.slice(1),
  ]);
  expect(httpRefusalFingerprint([other])).not.toBe(httpRefusalFingerprint([a]));
});

it("retains verified crawler telemetry separately from unverified automation", () => {
  const request = caller("203.0.113.1");
  const meta = httpRefusalMetadata("middleware-identity", request, {
    verifiedTelemetryCrawler: "meta",
  });
  const otherAddress = httpRefusalMetadata(
    "middleware-identity",
    caller("203.0.113.2"),
    { verifiedTelemetryCrawler: "meta" },
  );
  const unverified = httpRefusalMetadata("middleware-identity", request, {
    verifiedTelemetryCrawler: null,
  });
  const google = httpRefusalMetadata("middleware-identity", request, {
    verifiedTelemetryCrawler: "google",
  });

  expect(httpRefusalFingerprint([meta])).toBe(
    httpRefusalFingerprint([otherAddress]),
  );
  expect(
    new Set([
      meta.httpRefusalGroup,
      google.httpRefusalGroup,
      unverified.httpRefusalGroup,
    ]).size,
  ).toBe(3);
});

it("still groups per caller when no shape is given", () => {
  const a = httpRefusalMetadata("http-403:x", caller("203.0.113.1"));
  const b = httpRefusalMetadata("http-403:x", caller("203.0.113.2"));
  expect(httpRefusalFingerprint([a])).not.toBe(httpRefusalFingerprint([b]));
});

it("keeps categorical browser evidence without retaining header values", () => {
  const request = new NextRequest(coreEnv.NEXT_PUBLIC_APP_URL, {
    headers: {
      origin: "chrome-extension://fixture-extension",
      referer: `${coreEnv.NEXT_PUBLIC_APP_URL}/private?token=fixture-only`,
      "sec-fetch-site": "cross-site",
      "sec-fetch-mode": "cors",
      "sec-fetch-dest": "unrecognized-value",
      "sec-ch-ua": '"Microsoft Edge";v="142"',
      "user-agent": "Mozilla/5.0 Electron/30.0 Edg/142.0",
    },
  });
  const callerEvidence = describeHttpCaller(request);
  expect(callerEvidence.requestContext).toEqual({
    origin: "extension",
    referer: "app",
    fetchSite: "cross-site",
    fetchMode: "cors",
    fetchDestination: null,
    edgeClientHint: true,
    electronUserAgent: true,
  });
  expect(JSON.stringify(callerEvidence)).not.toMatch(
    /fixture-extension|fixture-only|unrecognized-value/,
  );
});
