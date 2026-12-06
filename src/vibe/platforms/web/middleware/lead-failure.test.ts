import { afterEach, expect, it, type Mock, mock, spyOn } from "bun:test";
import { DrizzleQueryError } from "drizzle-orm";
import { NextRequest } from "next-vibe/ui/lib/request";

import {
  AUTH_TOKEN_COOKIE_NAME,
  CSRF_TOKEN_COOKIE_NAME,
  CSRF_TOKEN_HEADER_NAME,
  LEAD_ID_COOKIE_NAME,
} from "@/env/constants";
import * as geo from "@/leads/geo/lookup";
import { CHROME_131_CRAWLER_UA } from "@/leads/growth/chrome-131-crawler";
import { proxy } from "@/proxy";

import { cortexDownloadUrl } from "../../../agent/cortex/_shared/document-download";
import { Methods } from "../../../core/definition/enums";
import { coreEnv } from "../../../core/env";
import { defaultLocale } from "../../../core/i18n/core/config";
import { validateCsrf } from "../../../core/route/csrf";
import { errorResponseSchema } from "../../../core/route/error-response.schema";
import { AuthRepository } from "../../../identity/auth/repository";
import * as leadDatabase from "../../../identity/lead/database-deadline";
import * as leadOps from "../../../identity/lead/middleware-ops";
import { createLeadId } from "../../../identity/middleware/lead-id";
import { UserPermissionRole } from "../../../identity/roles/enum";
import { DOCUMENT_LEAD_HEADER } from "../../../logger/document-lead-timing";
import { HTTP_CALLER_ADDRESS_HEADER } from "../../../logger/http-client-address";
import * as httpRefusal from "../../../logger/http-refusal";
import { OperationalOutcome } from "../../../logger/operational-outcomes";
import { PAGE_BUILD_HEADER_NAME } from "../../../logger/page-build-header";
import * as serverLogger from "../../../logger/server";
import type { EndpointLogger } from "../../../logger/types";
import { middleware } from "./index";
import {
  DEGRADED_PUBLIC_DOCUMENT_HEADER,
  forwardDegradedPublicDocument,
} from "./public-document";

const options = {
  defaultLocale,
  allowMixedLocales: true,
  supportedLocales: [defaultLocale],
};
const requestId = crypto.randomUUID();

function request(path: string, method = "GET", cookie = ""): NextRequest {
  return new NextRequest(new URL(path, "https://example.test"), {
    method,
    headers: {
      cookie,
      "x-request-id": requestId,
      [DEGRADED_PUBLIC_DOCUMENT_HEADER]: "1",
    },
  });
}

function apiRequestFromAddress(
  route: string,
  ip = "198.51.100.230",
): NextRequest {
  const incoming = request(`/api/${defaultLocale}/${route}`);
  incoming.headers.set("x-forwarded-for", ip);
  incoming.headers.set(HTTP_CALLER_ADDRESS_HEADER, `ha-edge:${ip}`);
  return incoming;
}

function captureErrors(): Mock<EndpointLogger["error"]> {
  const logger = serverLogger.createEndpointLogger(false, defaultLocale);
  const report = mock(logger.error).mockImplementation(() => undefined);
  spyOn(serverLogger, "createEndpointLogger").mockReturnValue({
    ...logger,
    error: report,
  });
  return report;
}

afterEach(() => {
  mock.restore();
});

it("forwards a signed session with a missing lead cookie for route authentication", async () => {
  const logger = serverLogger.createEndpointLogger(false, defaultLocale);
  const signed = await AuthRepository.signJwt(
    {
      isPublic: false,
      id: crypto.randomUUID(),
      leadId: crypto.randomUUID(),
      roles: [UserPermissionRole.CUSTOMER],
    },
    logger,
    defaultLocale,
  );
  expect(signed.success).toBe(true);
  if (!signed.success) {
    return;
  }
  const path = `/api/${defaultLocale}/vibe/env/settings/generate-key`;
  const signedRequest = request(
    path,
    "GET",
    `${AUTH_TOKEN_COOKIE_NAME}=${signed.data}`,
  );
  const forwarded = await middleware(signedRequest, options);
  expect(forwarded.headers.get("x-middleware-next")).toBe("1");
  expect(forwarded.cookies.has(LEAD_ID_COOKIE_NAME)).toBe(false);

  const signatureStart = signed.data.lastIndexOf(".") + 1;
  const replacement = signed.data[signatureStart] === "a" ? "b" : "a";
  const forgedToken =
    signed.data.slice(0, signatureStart) +
    replacement +
    signed.data.slice(signatureStart + 1);
  const forged = request(
    path,
    "GET",
    `${AUTH_TOKEN_COOKIE_NAME}=${forgedToken}`,
  );
  expect((await middleware(forged, options)).status).toBe(401);
});

it("attributes leadless telemetry separately from direct API callers", async () => {
  const logger = serverLogger.createEndpointLogger(false, defaultLocale);
  const warn = mock<EndpointLogger["warn"]>();
  spyOn(serverLogger, "createEndpointLogger").mockReturnValue({
    ...logger,
    warn,
  });

  const telemetry = request(
    `/api/${defaultLocale}/analytics/web-vitals`,
    "POST",
  );
  telemetry.headers.set("sec-fetch-site", "same-origin");
  const documentEdgeRequestId = "00000000-0000-4000-8000-000000000003";
  telemetry.headers.set("x-vibe-document-edge-request", documentEdgeRequestId);
  telemetry.headers.set(DOCUMENT_LEAD_HEADER, "cookie-set");
  telemetry.headers.set("accept-language", "en-US");
  telemetry.headers.set("user-agent", "Googlebot");
  telemetry.headers.set("x-forwarded-for", "192.0.2.41");
  const secondTelemetry = request(
    `/api/${defaultLocale}/leads/tracking`,
    "POST",
  );
  secondTelemetry.headers.set("user-agent", "meta-externalagent");
  secondTelemetry.headers.set(DOCUMENT_LEAD_HEADER, "cookie-set");
  secondTelemetry.headers.set(
    "x-vibe-document-edge-request",
    documentEdgeRequestId,
  );
  secondTelemetry.headers.set("x-forwarded-for", "192.0.2.42");
  const probe = request(`/api/${defaultLocale}/credits`);
  probe.headers.set("user-agent", "Googlebot");
  probe.headers.set("x-forwarded-for", "192.0.2.41");
  expect((await middleware(telemetry, options)).status).toBe(401);
  expect((await middleware(secondTelemetry, options)).status).toBe(401);
  expect((await middleware(probe, options)).status).toBe(401);
  const firstGroup = warn.mock.calls[0]?.[1];
  const secondGroup = warn.mock.calls[1]?.[1];
  const probeGroup = warn.mock.calls[2]?.[1];
  if (
    !firstGroup ||
    typeof firstGroup !== "object" ||
    !("httpRefusalGroup" in firstGroup)
  ) {
    expect.unreachable("missing refusal group");
    return;
  }
  expect(secondGroup).toMatchObject({
    httpRefusalGroup: firstGroup.httpRefusalGroup,
  });
  expect(probeGroup).not.toMatchObject({
    httpRefusalGroup: firstGroup.httpRefusalGroup,
  });
  expect(warn.mock.calls).toEqual([
    [
      "API identity rejected in middleware",
      expect.objectContaining({
        httpCaller: expect.objectContaining({ ip: "192.0.2.41" }),
        refusalDetail: expect.objectContaining({
          identityRequestContext: "telemetry",
          reportedDocumentEdgeRequestId: documentEdgeRequestId,
          reportedDocumentLeadState: "cookie-set",
          acceptLanguagePresent: true,
        }),
      }),
    ],
    [
      "API identity rejected in middleware",
      expect.objectContaining({
        httpCaller: expect.objectContaining({ ip: "192.0.2.42" }),
        refusalDetail: expect.objectContaining({
          identityRequestContext: "telemetry",
          reportedDocumentEdgeRequestId: null,
          reportedDocumentLeadState: null,
        }),
      }),
    ],
    [
      "API identity rejected in middleware",
      expect.objectContaining({
        refusalDetail: expect.objectContaining({
          identityRequestContext: "single-segment-api-without-fetch-metadata",
        }),
      }),
    ],
  ]);
});

it("distinguishes a Cortex download from a bare read without recording the file path", async () => {
  const logger = serverLogger.createEndpointLogger(false, defaultLocale);
  const warn = mock<EndpointLogger["warn"]>();
  spyOn(serverLogger, "createEndpointLogger").mockReturnValue({
    ...logger,
    warn,
  });
  const route = `/api/${defaultLocale}/vibe/agent/cortex/read`;
  const file = "/documents/private-fixture.md";
  const download = new URL(
    cortexDownloadUrl("https://example.test", defaultLocale, file),
  );

  for (const incoming of [request(route), request(route + download.search)]) {
    incoming.headers.delete("cookie");
    const response = await middleware(incoming, options);
    expect(response.status).toBe(401);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
  }

  expect(warn.mock.calls).toEqual([
    [
      "API identity rejected in middleware",
      expect.objectContaining({
        path: route,
        refusalDetail: expect.objectContaining({
          cortexRead: {
            pathParameterPresent: false,
            downloadRequested: false,
            userActivatedNavigation: false,
          },
        }),
      }),
    ],
    [
      "API identity rejected in middleware",
      expect.objectContaining({
        path: route,
        refusalDetail: expect.objectContaining({
          cortexRead: {
            pathParameterPresent: true,
            downloadRequested: true,
            userActivatedNavigation: false,
          },
        }),
      }),
    ],
  ]);
  expect(JSON.stringify(warn.mock.calls)).not.toContain("private-fixture.md");
});

it("reports missing and malformed API lead cookies without logging credentials", async () => {
  const logger = serverLogger.createEndpointLogger(false, defaultLocale);
  const warn = mock<EndpointLogger["warn"]>();
  spyOn(serverLogger, "createEndpointLogger").mockReturnValue({
    ...logger,
    warn,
  });
  const path = `/api/${defaultLocale}/credits`;
  const missingRequest = request(path);
  missingRequest.headers.delete("cookie");
  missingRequest.headers.set("sec-fetch-site", "cross-site");
  missingRequest.headers.set("sec-fetch-mode", "cors");
  missingRequest.headers.set("origin", "https://other.example.test");
  missingRequest.headers.set("user-agent", "Googlebot");
  missingRequest.headers.set("sec-fetch-dest", "document");
  missingRequest.headers.set("accept", "text/html");
  const missing = await middleware(missingRequest, options);
  const malformedRequest = request(
    path,
    "GET",
    `${LEAD_ID_COOKIE_NAME}=malformed-cookie; ${AUTH_TOKEN_COOKIE_NAME}=session-cookie; ${CSRF_TOKEN_COOKIE_NAME}=csrf-cookie`,
  );
  malformedRequest.headers.set(CSRF_TOKEN_HEADER_NAME, "csrf-header");
  malformedRequest.headers.set("sec-fetch-site", "unrecognized-site");
  malformedRequest.headers.set("sec-fetch-mode", "unrecognized-mode");
  malformedRequest.headers.set("sec-fetch-dest", "private-unrecognized-value");
  malformedRequest.headers.set("accept", "application/json, */*;q=0.1");
  malformedRequest.headers.set("authorization", "Basic private-credential");
  malformedRequest.headers.set("x-vibe-page-build", "saved-app-build");
  malformedRequest.headers.set(
    "referer",
    new URL(
      `/${defaultLocale}/threads/private/fixture-thread?ref=private`,
      coreEnv.NEXT_PUBLIC_APP_URL,
    ).href,
  );
  const malformed = await middleware(malformedRequest, options);
  expect([missing.status, malformed.status]).toEqual([401, 401]);
  for (const response of [missing, malformed]) {
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    const body = await response.json();
    expect(body).toMatchObject({ error: "invalid_identity" });
    expect(errorResponseSchema.parse(body)).toMatchObject({
      success: false,
      errorType: { errorCode: 401, errorKey: "errorTypes.auth_error" },
    });
  }
  expect(missing.headers.get("x-request-id")).toBe(requestId);
  expect(malformed.headers.get("x-request-id")).toBe(requestId);
  expect(missing.headers.get("access-control-allow-origin")).toBe(
    "https://other.example.test",
  );
  expect(warn.mock.calls).toEqual([
    [
      "API identity rejected in middleware",
      expect.objectContaining({
        requestId,
        path,
        method: "GET",
        reason: "missing",
        cookieHeaderPresent: false,
        sessionCookiePresent: false,
        csrfCookiePresent: false,
        csrfHeaderPresent: false,
        fetchSite: "cross-site",
        fetchMode: "cors",
        originMatchesPublicApp: false,
        refererMatchesPublicApp: null,
        browserAutomation: "other-crawler",
        refusalDetail: {
          client: "bot",
          fetchDestination: "document",
          acceptsJson: false,
          acceptsHtml: true,
          requestIdPresent: true,
          reportedPageBuildId: null,
          originHeaderPresent: true,
          refererHeaderPresent: false,
          authorizationPresent: false,
          leadCookiePresent: false,
          refererPage: null,
          identityRequestContext: "other-api",
          telemetryEndpoint: null,
          reportedDocumentEdgeRequestId: null,
          browserClientHintsPresent: false,
          acceptLanguagePresent: false,
          prefetchRequested: false,
          refererPublicDocument: null,
          routeSegmentCount: 1,
        },
      }),
    ],
    [
      "API identity rejected in middleware",
      expect.objectContaining({
        requestId,
        path,
        method: "GET",
        reason: "malformed",
        cookieHeaderPresent: true,
        sessionCookiePresent: true,
        csrfCookiePresent: true,
        csrfHeaderPresent: true,
        fetchSite: null,
        fetchMode: null,
        originMatchesPublicApp: null,
        refererMatchesPublicApp: true,
        browserAutomation: null,
        refusalDetail: {
          client: "none",
          fetchDestination: "other",
          acceptsJson: true,
          acceptsHtml: false,
          requestIdPresent: true,
          reportedPageBuildId: "saved-app-build",
          originHeaderPresent: false,
          refererHeaderPresent: true,
          authorizationPresent: true,
          leadCookiePresent: true,
          refererPage: "threads",
          identityRequestContext: "other-api",
          telemetryEndpoint: null,
          reportedDocumentEdgeRequestId: null,
          browserClientHintsPresent: false,
          acceptLanguagePresent: false,
          prefetchRequested: false,
          refererPublicDocument: false,
          routeSegmentCount: 1,
        },
      }),
    ],
  ]);
});

it("gives an attested credentialless credits probe an identity bootstrap path", async () => {
  const logger = serverLogger.createEndpointLogger(false, defaultLocale);
  const info = mock<EndpointLogger["info"]>();
  const warn = mock<EndpointLogger["warn"]>();
  spyOn(serverLogger, "createEndpointLogger").mockReturnValue({
    ...logger,
    info,
    warn,
  });
  const direct = apiRequestFromAddress("credits", "198.51.100.232");
  direct.headers.delete("cookie");
  direct.headers.set("origin", coreEnv.NEXT_PUBLIC_APP_URL);
  const handled = await middleware(direct, options);
  expect(handled.status).toBe(401);
  expect(handled.headers.get("x-request-id")).toBe(requestId);
  expect(handled.headers.get("cache-control")).toBe("private, no-store");
  expect(await handled.json()).toMatchObject({
    error: "invalid_identity",
    reason: "missing_credentials",
    recoveryPath: `/${defaultLocale}/`,
  });
  expect(info).toHaveBeenCalledWith(
    "API credits read refused before identity bootstrap",
    expect.objectContaining({ requestId }),
  );
  expect(warn).not.toHaveBeenCalled();

  const browser = new NextRequest(direct);
  browser.headers.set("sec-fetch-site", "same-origin");
  const untrusted = new NextRequest(direct);
  untrusted.headers.delete(HTTP_CALLER_ADDRESS_HEADER);
  const otherRoute = apiRequestFromAddress("credits/history", "198.51.100.232");
  otherRoute.headers.delete("cookie");
  otherRoute.headers.set("origin", coreEnv.NEXT_PUBLIC_APP_URL);
  for (const other of [browser, untrusted, otherRoute]) {
    const response = await middleware(other, options);
    expect(response.status).toBe(401);
    expect(await response.json()).not.toHaveProperty("recoveryPath");
  }
  expect(warn).toHaveBeenCalledTimes(3);
});

it("returns a counted not-found response for observed unregistered probe targets", async () => {
  const logger = serverLogger.createEndpointLogger(false, defaultLocale);
  const info = mock<EndpointLogger["info"]>();
  const warn = mock<EndpointLogger["warn"]>();
  spyOn(serverLogger, "createEndpointLogger").mockReturnValue({
    ...logger,
    info,
    warn,
  });
  const address = "198.51.100.235";
  for (const route of ["status", "pricing", "credits/packages"]) {
    const incoming = apiRequestFromAddress(route, address);
    incoming.headers.delete("cookie");
    incoming.headers.set("origin", coreEnv.NEXT_PUBLIC_APP_URL);
    const response = await middleware(incoming, options);
    expect(response.status).toBe(404);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    expect(response.headers.get("x-request-id")).toBe(requestId);
    expect(response.headers.get("access-control-allow-origin")).toBe(
      coreEnv.NEXT_PUBLIC_APP_URL,
    );
    expect(response.headers.has("set-cookie")).toBe(false);
    expect(errorResponseSchema.parse(await response.json())).toMatchObject({
      success: false,
      errorType: { errorCode: 404, errorKey: "errorTypes.not_found" },
    });

    const head = new NextRequest(incoming, { method: "HEAD" });
    const headResponse = await middleware(head, options);
    expect(headResponse.status).toBe(404);
    expect(await headResponse.text()).toBe("");
    expect(info).toHaveBeenCalledWith(
      "API probe target returned not found",
      expect.objectContaining({
        route,
        requestId,
        method: "HEAD",
        refusalGuardEvidence: expect.objectContaining({ repeatedRoute: true }),
      }),
    );
  }
  expect(info).toHaveBeenCalledTimes(6);
  expect(warn).not.toHaveBeenCalled();

  const write = request(`/api/${defaultLocale}/credits/packages`, "POST");
  const registered = apiRequestFromAddress("credits/history", address);
  expect((await middleware(write, options)).status).toBe(401);
  expect((await middleware(registered, options)).status).toBe(401);
  expect(warn).toHaveBeenCalledTimes(2);
});

it("sends an anonymous attachment link navigation to sign-in with a safe return path", async () => {
  const logger = serverLogger.createEndpointLogger(false, defaultLocale);
  const info = mock<EndpointLogger["info"]>();
  const warn = mock<EndpointLogger["warn"]>();
  spyOn(serverLogger, "createEndpointLogger").mockReturnValue({
    ...logger,
    info,
    warn,
  });
  const path = `/api/${defaultLocale}/vibe/agent/chat/threads/files/${crypto.randomUUID()}/${crypto.randomUUID()}.webp`;
  const incoming = request(`${path}?download=Sample%20Name.webp&token=omitted`);
  incoming.headers.set("sec-fetch-mode", "navigate");
  incoming.headers.set("sec-fetch-dest", "document");
  incoming.headers.set("sec-fetch-user", "?1");
  const response = await middleware(incoming, options);
  const location = new URL(
    response.headers.get("location") ?? "",
    incoming.url,
  );
  expect(response.status).toBe(307);
  expect(response.headers.get("cache-control")).toBe("private, no-store");
  expect(response.headers.get("referrer-policy")).toBe("no-referrer");
  expect(response.headers.get("x-request-id")).toBe(requestId);
  expect(location.pathname).toBe(`/${defaultLocale}/user/login`);
  expect(location.searchParams.get("callbackUrl")).toBe(
    `${path}?download=sample-name.webp`,
  );
  expect(info).toHaveBeenCalledWith(
    "Attachment document redirected to sign in",
    { requestId },
  );
  expect(warn).not.toHaveBeenCalled();

  const image = request(path);
  image.headers.set("sec-fetch-mode", "no-cors");
  image.headers.set("sec-fetch-dest", "image");
  const range = new NextRequest(incoming);
  range.headers.set("range", "bytes=0-31");
  const withoutActivation = new NextRequest(incoming);
  withoutActivation.headers.delete("sec-fetch-user");
  for (const other of [
    image,
    range,
    withoutActivation,
    request(path, "HEAD"),
  ]) {
    const refused = await middleware(other, options);
    expect(refused.status).toBe(401);
    expect(refused.headers.has("location")).toBe(false);
  }
  expect(warn).toHaveBeenCalledTimes(4);
});

it("handles attested Google user-triggered fetchers on private thread attachments across extensions", async () => {
  const logger = serverLogger.createEndpointLogger(false, defaultLocale);
  const info = mock<EndpointLogger["info"]>();
  const warn = mock<EndpointLogger["warn"]>();
  spyOn(serverLogger, "createEndpointLogger").mockReturnValue({
    ...logger,
    info,
    warn,
  });

  for (const [ip, ext] of [
    ["66.102.8.2", "webp"],
    ["66.102.8.4", "png"],
    ["142.250.32.2", "jpg"],
    ["2001:4860:4801:4004::1", "mp4"],
  ] as const) {
    const path = `/api/${defaultLocale}/vibe/agent/chat/threads/files/${crypto.randomUUID()}/${crypto.randomUUID()}.${ext}`;
    const incoming = new NextRequest(new URL(path, "https://example.test"), {
      method: "GET",
      headers: {
        "x-request-id": requestId,
        "x-forwarded-for": ip,
        [HTTP_CALLER_ADDRESS_HEADER]: `ha-edge:${ip}`,
        "user-agent":
          "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
        accept: "text/html,application/xhtml+xml,*/*;q=0.8",
      },
    });
    const response = await middleware(incoming, options);
    expect(response.status).toBe(401);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    expect(response.headers.get("x-request-id")).toBe(requestId);
    const body = await response.json();
    expect(body).toMatchObject({
      success: false,
      error: "invalid_identity",
    });
  }
  expect(info).toHaveBeenCalledTimes(4);
  expect(info).toHaveBeenCalledWith(
    "External fetcher thread attachment read refused",
    expect.objectContaining({
      requestId,
      method: "GET",
      attachmentTargetTag: expect.stringMatching(/^[A-Za-z0-9_-]{12}$/),
    }),
  );
  expect(warn).not.toHaveBeenCalled();

  // Signed-out human clicking a .png attachment link now gets the login redirect.
  const pngNav = new NextRequest(
    new URL(
      `/api/${defaultLocale}/vibe/agent/chat/threads/files/${crypto.randomUUID()}/${crypto.randomUUID()}.png`,
      "https://example.test",
    ),
    {
      headers: {
        "x-request-id": requestId,
        "sec-fetch-mode": "navigate",
        "sec-fetch-dest": "document",
        "sec-fetch-user": "?1",
      },
    },
  );
  expect((await middleware(pngNav, options)).status).toBe(307);

  // Non-Google IP, unattested Google IP, or Google IP with referer still warn.
  const privatePath = `/api/${defaultLocale}/vibe/agent/chat/threads/files/${crypto.randomUUID()}/${crypto.randomUUID()}.png`;
  const nonGoogle = new NextRequest(new URL(privatePath, "https://example.test"), {
    headers: {
      "x-request-id": requestId,
      "x-forwarded-for": "198.51.100.12",
      [HTTP_CALLER_ADDRESS_HEADER]: "ha-edge:198.51.100.12",
    },
  });
  const unattested = new NextRequest(
    new URL(privatePath, "https://example.test"),
    {
      headers: {
        "x-request-id": requestId,
        "x-forwarded-for": "66.102.8.2",
      },
    },
  );
  const withReferer = new NextRequest(
    new URL(privatePath, "https://example.test"),
    {
      headers: {
        "x-request-id": requestId,
        "x-forwarded-for": "66.102.8.2",
        [HTTP_CALLER_ADDRESS_HEADER]: "ha-edge:66.102.8.2",
        referer: "https://example.test/en-GLOBAL/threads",
      },
    },
  );
  for (const incoming of [nonGoogle, unattested, withReferer]) {
    expect((await middleware(incoming, options)).status).toBe(401);
  }
  expect(warn).toHaveBeenCalledTimes(3);
});

it("redirects user-activated anonymous Cortex download navigations to sign-in", async () => {
  const logger = serverLogger.createEndpointLogger(false, defaultLocale);
  const info = mock<EndpointLogger["info"]>();
  const warn = mock<EndpointLogger["warn"]>();
  spyOn(serverLogger, "createEndpointLogger").mockReturnValue({
    ...logger,
    info,
    warn,
  });

  const downloadPath = `${cortexDownloadUrl("", defaultLocale, "/notes/report.md")}&extra=omitted`;
  const incoming = request(downloadPath);
  incoming.headers.set("sec-fetch-mode", "navigate");
  incoming.headers.set("sec-fetch-dest", "document");
  incoming.headers.set("sec-fetch-user", "?1");
  const response = await middleware(incoming, options);
  const location = new URL(
    response.headers.get("location") ?? "",
    incoming.url,
  );
  expect(response.status).toBe(307);
  expect(response.headers.get("cache-control")).toBe("private, no-store");
  expect(response.headers.get("referrer-policy")).toBe("no-referrer");
  expect(response.headers.get("x-request-id")).toBe(requestId);
  expect(location.pathname).toBe(`/${defaultLocale}/user/login`);
  expect(location.searchParams.get("callbackUrl")).toBe(
    cortexDownloadUrl("", defaultLocale, "/notes/report.md"),
  );
  expect(info).toHaveBeenCalledWith("Cortex download redirected to sign in", {
    requestId,
  });
  expect(warn).not.toHaveBeenCalled();

  // Bare read, non-download navigation, or non-activated navigation still warn.
  const withoutDownload = request(
    `/api/${defaultLocale}/vibe/agent/cortex/read?path=%2Fnotes%2Freport.md`,
  );
  withoutDownload.headers.set("sec-fetch-mode", "navigate");
  withoutDownload.headers.set("sec-fetch-dest", "document");
  withoutDownload.headers.set("sec-fetch-user", "?1");
  const withoutActivation = new NextRequest(incoming);
  withoutActivation.headers.delete("sec-fetch-user");
  const bareRead = request(`/api/${defaultLocale}/vibe/agent/cortex/read`);
  for (const other of [withoutDownload, withoutActivation, bareRead]) {
    const refused = await middleware(other, options);
    expect(refused.status).toBe(401);
    expect(refused.headers.has("location")).toBe(false);
  }
  expect(warn).toHaveBeenCalledTimes(3);
});

it("throttles distinct API refusals at one address and still serves a second address", async () => {
  const logger = serverLogger.createEndpointLogger(false, defaultLocale);
  const warn = mock<EndpointLogger["warn"]>();
  spyOn(serverLogger, "createEndpointLogger").mockReturnValue({
    ...logger,
    warn,
  });
  for (let i = 0; i < 20; i++) {
    expect(
      (await middleware(apiRequestFromAddress("repeated"), options)).status,
    ).toBe(401);
  }
  expect(warn.mock.calls[0]?.[1]).toMatchObject({
    refusalGuardEvidence: { priorDistinctRoutes: 0, repeatedRoute: false },
  });
  expect(warn.mock.calls[1]?.[1]).toMatchObject({
    refusalGuardEvidence: { priorDistinctRoutes: 1, repeatedRoute: true },
  });
  for (let i = 0; i < 15; i++) {
    expect(
      (
        await middleware(
          apiRequestFromAddress(`endpoint-${String(i)}`),
          options,
        )
      ).status,
    ).toBe(401);
  }
  const blocked = await middleware(apiRequestFromAddress("different"), options);
  expect(blocked.status).toBe(429);
  expect(Number(blocked.headers.get("retry-after"))).toBeGreaterThan(0);
  expect(blocked.headers.get("cache-control")).toBe("no-store");
  expect(blocked.headers.get("x-request-id")).toBe(requestId);
  const envelope = errorResponseSchema.safeParse(await blocked.json());
  expect(envelope.success && envelope.data.errorType.errorKey).toBe(
    "errorTypes.too_many_requests",
  );
  expect(
    (await middleware(apiRequestFromAddress("different"), options)).status,
  ).toBe(429);
  expect(
    (
      await middleware(
        apiRequestFromAddress("different", "198.51.100.231"),
        options,
      )
    ).status,
  ).toBe(401);
  expect(
    warn.mock.calls.filter(
      ([message]) =>
        message ===
        "API caller temporarily rate limited after repeated refusals",
    ),
  ).toHaveLength(1);
  expect(warn).toHaveBeenCalledWith(
    "API caller temporarily rate limited after repeated refusals",
    expect.objectContaining({ requestId, decisionScope: "local" }),
  );
});

it("identifies a leadless attachment retrieval without logging its file or range", async () => {
  const logger = serverLogger.createEndpointLogger(false, defaultLocale);
  const warn = mock<EndpointLogger["warn"]>();
  spyOn(serverLogger, "createEndpointLogger").mockReturnValue({
    ...logger,
    warn,
  });
  const download = request(
    `/api/${defaultLocale}/vibe/agent/chat/threads/files/example-token/example-file.webm?download=example-name.webm`,
  );
  download.headers.set("range", "bytes=123-456");
  download.headers.set("sec-fetch-dest", "video");
  download.headers.set("sec-fetch-user", "?1");
  download.headers.set("if-none-match", '"fixture-private-etag"');
  expect((await middleware(download, options)).status).toBe(401);
  expect(warn.mock.calls[0]?.[1]).toMatchObject({
    reason: "missing",
    path: `/api/${defaultLocale}/vibe/agent/chat/threads/files/:id/:id`,
    refusalDetail: {
      identityRequestContext: "thread-attachment",
      fetchDestination: "video",
      rangeHeaderPresent: true,
      downloadRequested: true,
      userActivatedNavigation: true,
      attachmentTargetTag: expect.stringMatching(/^[A-Za-z0-9_-]{12}$/),
      conditionalAttachmentRequest: true,
      browserClientHintsPresent: false,
    },
  });
  const repeat = request(
    `/api/${defaultLocale}/vibe/agent/chat/threads/files/example-token/example-file.webm?download=other-name.webm`,
  );
  expect((await middleware(repeat, options)).status).toBe(401);
  expect(warn.mock.calls).toHaveLength(2);
  for (const [, detail] of warn.mock.calls) {
    expect(detail).toMatchObject({
      refusalDetail: { attachmentTargetTag: "qBYEGoEt-wFd" },
    });
  }
  const logged = JSON.stringify(warn.mock.calls);
  expect(logged).not.toContain("bytes=123-456");
  expect(logged).not.toContain("fixture-private-etag");
  expect(logged).not.toContain("other-name");
  expect(logged).not.toContain("example-file");
  expect(logged).not.toContain("example-token");
  expect(logged).not.toContain("example-name");
});

it("limits public fallback to anonymous read-only documents and keeps real DB errors visible", async () => {
  const report = captureErrors();
  const create = spyOn(leadOps, "createAnonymousLead");
  for (const [path, method, cookie, operation, reason, status] of [
    // Bare locale roots redirect guests to the story page before any lead
    // work (locale-redirect.test.ts), so the fallback is checked on pages.
    ["/en-US/models", "GET", "", "insert", "Query read timeout", 200],
    ["/en-US/story/", "HEAD", "", "insert", "Query read timeout", 200],
    [
      "/en-US/story?ref=fixture",
      "GET",
      "",
      "insert",
      "Query read timeout",
      200,
    ],
    [
      "/en-US/tools?cat=ai",
      "GET",
      `${AUTH_TOKEN_COOKIE_NAME}=session`,
      "insert",
      "Query read timeout",
      503,
    ],
    [
      "/en-US",
      "GET",
      `${AUTH_TOKEN_COOKIE_NAME}=session`,
      "insert",
      "Query read timeout",
      503,
    ],
    ["/en-US/story", "GET", "", "insert", "Query read timeout", 200],
    [
      "/en-US/story/blog/uncensored-llm-api",
      "GET",
      "",
      "insert",
      "Query read timeout",
      200,
    ],
    [
      "/en-US/models/model",
      "HEAD",
      `${LEAD_ID_COOKIE_NAME}=invalid`,
      "select",
      "timeout exceeded when trying to connect",
      200,
    ],
    ["/en-US/skill/uncensored", "GET", "", "insert", "Query read timeout", 503],
    ["/en-US/docs/api", "GET", "", "insert", "constraint error", 500],
    [
      "/en-US/docs/api",
      "GET",
      `${AUTH_TOKEN_COOKIE_NAME}=session`,
      "select",
      "Query read timeout",
      503,
    ],
    ["/en-US/story", "POST", "", "insert", "Query read timeout", 503],
    ["/en-US/story?id=private", "GET", "", "insert", "Query read timeout", 503],
    ["/en-US/user/signup", "GET", "", "insert", "Query read timeout", 503],
    ["/en-US/subscription/buy", "GET", "", "insert", "Query read timeout", 503],
    [
      "/api/en-US/user/public/login",
      "POST",
      "",
      "insert",
      "Query read timeout",
      503,
    ],
  ] as const) {
    create.mockRejectedValueOnce(
      new DrizzleQueryError(
        `${operation} example`,
        ["private-input"],
        new Error(reason),
      ),
    );
    const incoming = request(path, method, cookie);
    const isToolsPage = path.startsWith("/en-US/tools");
    if (isToolsPage) {
      incoming.headers.set("Accept", "text/html");
    }
    const response = await middleware(incoming, {
      ...options,
      supportedLocales: ["en-US"],
    });
    expect(response.status).toBe(status);
    expect(response.headers.has("x-middleware-next")).toBe(status === 200);
    expect(response.headers.has("set-cookie")).toBe(false);
    expect(response.headers.get("Retry-After")).toBe(
      status === 503 ? "5" : null,
    );
    expect(response.headers.get("Server-Timing")).toBe(
      status === 200 ? null : 'vibe-lead;desc="provision"',
    );
    if (status !== 200) {
      expect(response.headers.get("x-request-id")).toBe(requestId);
    }
    expect(response.headers.get("Cache-Control")).toBe(
      status === 200 ? "private, no-store" : "no-store",
    );
    if (path.startsWith("/api/")) {
      expect(response.headers.get("Content-Type")).toContain(
        "application/json",
      );
      expect(
        errorResponseSchema.parse(await response.json()).errorType,
      ).toEqual({
        errorKey: "errorTypes.database_error",
        errorCode: status,
      });
    } else if (isToolsPage) {
      expect(response.headers.get("Content-Type")).toBe(
        "text/html; charset=utf-8",
      );
      expect(response.headers.get("Content-Disposition")).toBeNull();
      expect(response.headers.get("Location")).toBeNull();
      const body = await response.text();
      expect(body).toContain('<a href="">Reload page</a>');
      expect(body).not.toContain("?cat=ai");
    }
    expect(report).toHaveBeenLastCalledWith(
      "Anonymous lead creation failed in middleware",
      expect.objectContaining({
        stage: operation === "select" ? "lookup" : "insert",
        method,
        status,
        requestId,
        renderWithoutLead: status === 200,
      }),
    );
    expect(JSON.stringify(report.mock.lastCall)).not.toContain("private-input");
  }
});

it("forwards only the proxy's decision and preserves an unverified guest cookie", async () => {
  const report = captureErrors();
  const validate = spyOn(leadOps, "validateLeadIdExists").mockRejectedValue(
    new leadDatabase.GuestLeadDatabaseDeadlineError("lookup", null),
  );
  const create = spyOn(leadOps, "createAnonymousLead");
  const cookie = `${LEAD_ID_COOKIE_NAME}=${crypto.randomUUID()}`;
  for (const path of [
    "/en-US/story",
    "/en-US/user/signup",
    "/en-US/subscription/buy",
    "/api/en-US/user/public/signup",
    "/api/en-US/payment/create",
  ]) {
    const incoming = request(
      path,
      path.startsWith("/api/") ? "POST" : "GET",
      cookie,
    );
    incoming.headers.set("sec-fetch-mode", "navigate");
    const response = await proxy(incoming);
    const headers = new Headers(incoming.headers);
    const degraded = path === "/en-US/story";
    expect(response.status).toBe(degraded ? 200 : 503);
    expect(forwardDegradedPublicDocument(headers, response)).toBe(degraded);
    expect(
      response.headers.get(
        `x-middleware-request-${DEGRADED_PUBLIC_DOCUMENT_HEADER}`,
      ),
    ).toBe(degraded ? "1" : null);
    expect(response.headers.has("set-cookie")).toBe(false);
    if (degraded) {
      expect(response.headers.get("Server-Timing")).toBe(
        'vibe-document-lead;desc="degraded"',
      );
    }
    expect(report).toHaveBeenLastCalledWith(
      "Anonymous lead lookup failed in middleware",
      expect.objectContaining({ path, databaseDeadlinePhase: "lookup" }),
    );
  }
  expect(create).not.toHaveBeenCalled();
  validate.mockResolvedValue(true);
  const incoming = request(
    "/en-US/story",
    "GET",
    `${cookie}; lead_locale=en-US`,
  );
  incoming.headers.set("sec-fetch-mode", "navigate");
  incoming.headers.set("sec-fetch-site", "same-origin");
  const normal = await proxy(incoming);
  expect(normal.status).toBe(200);
  expect(
    normal.headers.has(
      `x-middleware-request-${DEGRADED_PUBLIC_DOCUMENT_HEADER}`,
    ),
  ).toBe(false);
  const headers = new Headers(incoming.headers);
  expect(forwardDegradedPublicDocument(headers, normal)).toBe(false);
  expect(headers.has(DEGRADED_PUBLIC_DOCUMENT_HEADER)).toBe(false);
  expect(normal.headers.get("Server-Timing")).toBe(
    'vibe-document-lead;desc="cookie-present"',
  );
});

it("bootstraps the lead and CSRF cookies before the first document POST", async () => {
  const leadId = crypto.randomUUID();
  spyOn(geo, "geoCountryForIp").mockResolvedValue(null);
  spyOn(leadOps, "createAnonymousLead").mockResolvedValue(leadId);
  spyOn(leadOps, "validateLeadIdExists").mockResolvedValue(true);
  const incoming = request("/en-US/docs/api");
  incoming.headers.set("sec-fetch-mode", "navigate");
  incoming.headers.set("sec-fetch-site", "same-origin");
  const response = await proxy(incoming);

  expect(response.cookies.get(LEAD_ID_COOKIE_NAME)?.value).toBe(leadId);
  const csrf = response.cookies.get(CSRF_TOKEN_COOKIE_NAME);
  expect(csrf).toMatchObject({
    value: expect.stringMatching(/^[a-f0-9]{32}$/),
    path: "/",
    sameSite: "strict",
  });
  expect(csrf?.httpOnly).not.toBe(true);
  expect(response.headers.get("Server-Timing")).toBe(
    'vibe-document-lead;desc="cookie-set"',
  );

  const telemetry = request(
    "/api/en-US/analytics/web-vitals",
    "POST",
    `${LEAD_ID_COOKIE_NAME}=${leadId}; ${CSRF_TOKEN_COOKIE_NAME}=${csrf?.value}; lead_locale=en-US`,
  );
  telemetry.headers.set("sec-fetch-site", "same-origin");
  telemetry.headers.set(CSRF_TOKEN_HEADER_NAME, csrf?.value ?? "");
  const forwarded = await proxy(telemetry);
  expect(forwarded.headers.get("x-middleware-next")).toBe("1");
  expect(validateCsrf(telemetry, Methods.POST)).toEqual({
    valid: true,
    checked: true,
  });
});

it("shares an ongoing lead lookup only with the same visitor", async () => {
  const guest = crypto.randomUUID();
  const anotherGuest = crypto.randomUUID();
  const firstLookup = Promise.withResolvers<boolean>();
  const lookup = spyOn(leadDatabase, "withLeadLookupDeadline")
    .mockReturnValueOnce(firstLookup.promise)
    .mockResolvedValue(false);
  const start = performance.now();
  const first = leadOps.validateLeadIdExists(guest, start + 1000);
  const second = leadOps.validateLeadIdExists(guest, start + 1200);
  const other = leadOps.validateLeadIdExists(anotherGuest, start + 1200);
  expect(lookup).toHaveBeenCalledTimes(2);

  firstLookup.resolve(true);
  expect(await Promise.all([first, second, other])).toEqual([
    true,
    true,
    false,
  ]);
  expect(await leadOps.validateLeadIdExists(guest, start + 1500)).toBe(false);
  expect(lookup).toHaveBeenCalledTimes(3);
});

it("bounds a cold geo lookup before the insert starts", async () => {
  const report = captureErrors();
  spyOn(geo, "geoCountryForIp").mockReturnValue(
    Promise.withResolvers<null>().promise,
  );
  const create = spyOn(leadOps, "createAnonymousLead");
  const start = performance.now();
  const response = await createLeadId(
    request("/en-US/story"),
    defaultLocale,
    start + 30,
  );
  expect(response.status).toBe(200);
  expect(performance.now() - start).toBeLessThan(500);
  expect(create).not.toHaveBeenCalled();
  expect(report).toHaveBeenLastCalledWith(
    "Anonymous lead creation failed in middleware",
    expect.objectContaining({ stage: "geo", requestId }),
  );
});

it("preserves the guest cookie when optional geo work exceeds its budget", async () => {
  const logger = serverLogger.createEndpointLogger(false, defaultLocale);
  const warn = mock<EndpointLogger["warn"]>();
  const leadLogger = { ...logger, warn };
  spyOn(serverLogger, "createEndpointLogger").mockReturnValue(leadLogger);
  const lookup = spyOn(geo, "geoCountryForIp").mockReturnValue(
    Promise.withResolvers<null>().promise,
  );
  spyOn(geo, "geoRefreshDiagnostics").mockReturnValue({
    geoRefreshPhase: "version-query",
    elapsedMs: 151,
  });
  const leadId = crypto.randomUUID();
  const create = spyOn(leadOps, "createAnonymousLead").mockResolvedValue(
    leadId,
  );
  const ipAddress = "198.51.100.77";
  const incoming = request("/en-US/story?private=hidden", "POST");
  incoming.headers.set("x-real-ip", ipAddress);
  const response = await createLeadId(incoming, defaultLocale);

  expect(response.cookies.get(LEAD_ID_COOKIE_NAME)?.value).toBe(leadId);
  expect(lookup).toHaveBeenCalledWith(ipAddress, leadLogger, {
    allowStale: true,
  });
  expect(create).toHaveBeenCalledTimes(1);
  const [provisionCall] = create.mock.calls;
  expect(provisionCall?.[0]).toMatchObject({ geoCountry: null });
  expect(provisionCall?.[1]).toBe(defaultLocale);
  expect(provisionCall?.[3]).toBeGreaterThan(0);
  provisionCall?.[2].warn("Fixture provisioning warning");
  expect(warn).toHaveBeenCalledWith("Fixture provisioning warning", {
    requestId,
  });
  expect(warn).toHaveBeenCalledWith(
    "Guest geo lookup did not finish before lead provisioning",
    expect.objectContaining({
      requestId,
      path: "/en-US/story",
      method: "POST",
      geoRefreshPhase: "version-query",
      elapsedMs: 151,
    }),
  );
});

it("serves Chrome 131 crawler documents before guest provisioning", async () => {
  captureErrors();
  const create = spyOn(leadOps, "createAnonymousLead").mockRejectedValue(
    new Error("Lead provisioning attempted"),
  );
  const headers = {
    "user-agent": CHROME_131_CRAWLER_UA,
    accept: "text/html",
    referer: "https://www.google.com/",
    "sec-fetch-site": "cross-site",
  };
  for (const path of [
    "/fr-FR/models/example",
    "/it-IT/models/compare/example/another",
    "/pl-PL/skill/uncensored",
    "/es-ES/story/blog/example",
  ]) {
    const incoming = new NextRequest(`https://example.test${path}`, {
      headers,
    });
    const response = await proxy(incoming);
    expect(response.status).toBe(200);
    expect(response.headers.has("set-cookie")).toBe(false);
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
    expect(forwardDegradedPublicDocument(new Headers(), response)).toBe(true);
  }
  expect(create).not.toHaveBeenCalled();

  for (const [path, extraHeaders] of [
    [
      "/en-US/models/example",
      {
        "sec-fetch-mode": "navigate",
        "sec-fetch-dest": "document",
        "sec-fetch-user": "?1",
        "sec-ch-ua": '"Chromium";v="131"',
      },
    ],
    ["/en-US/models/example", { "sec-fetch-mode": "navigate" }],
    ["/en-US/models/example", { "sec-fetch-dest": "document" }],
    ["/en-US/models/example", { "sec-fetch-user": "?1" }],
    ["/en-US/models/example", { "sec-ch-ua": '"Chromium";v="131"' }],
    ["/en-US/models/example", { referer: "https://www.google.com/search" }],
    ["/en-US/models/example", { referer: "https://google.com.example.test/" }],
    ["/en-US/models/example", { cookie: `${AUTH_TOKEN_COOKIE_NAME}=session` }],
    ["/en-US/models/example", { cookie: "theme=dark" }],
    ["/en-US/models/example?ref=partner", {}],
    ["/en-US/user/signup", {}],
  ] as const) {
    const incoming = new NextRequest(`https://example.test${path}`, {
      headers: { ...headers, ...extraHeaders },
    });
    expect((await proxy(incoming)).status).toBe(500);
  }
  expect(create).toHaveBeenCalledTimes(11);
});

it("counts a credentialless HTTP-library read and still warns for browser callers", async () => {
  const logger = serverLogger.createEndpointLogger(false, defaultLocale);
  const warn = mock<EndpointLogger["warn"]>();
  const info = mock<EndpointLogger["info"]>();
  spyOn(serverLogger, "createEndpointLogger").mockReturnValue({
    ...logger,
    warn,
    info,
  });

  const script = apiRequestFromAddress("agent/models", "198.51.100.231");
  script.headers.delete("cookie");
  script.headers.set("user-agent", "curl/8.11.1");
  const scriptResponse = await middleware(script, options);
  expect(scriptResponse.status).toBe(401);
  expect(scriptResponse.headers.get("cache-control")).toBe("private, no-store");
  expect(errorResponseSchema.safeParse(await scriptResponse.json()).success).toBe(
    true,
  );

  const head = apiRequestFromAddress("agent/models", "198.51.100.231");
  head.headers.delete("cookie");
  head.headers.set("user-agent", "python-requests/2.32");
  const headRequest = new NextRequest(head.url, {
    method: "HEAD",
    headers: head.headers,
  });
  expect((await middleware(headRequest, options)).status).toBe(401);

  const browser = apiRequestFromAddress("agent/models", "198.51.100.232");
  browser.headers.delete("cookie");
  browser.headers.set("user-agent", "curl/8.11.1");
  browser.headers.set("sec-fetch-site", "same-origin");
  expect((await middleware(browser, options)).status).toBe(401);

  expect(info.mock.calls.filter(([message]) => message === OperationalOutcome.CREDENTIALLESS_SCRIPT_READ)).toEqual([
    [
      OperationalOutcome.CREDENTIALLESS_SCRIPT_READ,
      expect.objectContaining({
        route: "agent/models",
        method: "GET",
        httpCaller: expect.objectContaining({ userAgentFamily: "script" }),
      }),
    ],
    [
      OperationalOutcome.CREDENTIALLESS_SCRIPT_READ,
      expect.objectContaining({ method: "HEAD" }),
    ],
  ]);
  expect(warn.mock.calls).toEqual([
    [
      "API identity rejected in middleware",
      expect.objectContaining({
        httpCaller: expect.objectContaining({ ip: "198.51.100.232" }),
      }),
    ],
  ]);
});

it("counts cookieless same-origin app reads after the browser cleared its cookies", async () => {
  const logger = serverLogger.createEndpointLogger(false, defaultLocale);
  const warn = mock<EndpointLogger["warn"]>();
  const info = mock<EndpointLogger["info"]>();
  spyOn(serverLogger, "createEndpointLogger").mockReturnValue({
    ...logger,
    warn,
    info,
  });
  const appPage = new URL(`/${defaultLocale}/threads/private`, coreEnv.NEXT_PUBLIC_APP_URL).href;
  function appRead(ip: string, withBuild: boolean, cookie?: string): NextRequest {
    const incoming = apiRequestFromAddress("credits", ip);
    incoming.headers.delete("cookie");
    if (cookie) {
      incoming.headers.set("cookie", cookie);
    }
    incoming.headers.set("user-agent", CHROME_131_CRAWLER_UA);
    incoming.headers.set("sec-fetch-site", "same-origin");
    incoming.headers.set("sec-fetch-mode", "cors");
    incoming.headers.set("sec-fetch-dest", "empty");
    incoming.headers.set("referer", appPage);
    if (withBuild) {
      incoming.headers.set(PAGE_BUILD_HEADER_NAME, "06b4ceccf8b30cf6f283225c40cafa5c8ff47234");
    }
    return incoming;
  }

  const cleared = await middleware(appRead("198.51.100.241", true), options);
  expect(cleared.status).toBe(401);
  expect(cleared.headers.get("cache-control")).toBe("private, no-store");
  expect(errorResponseSchema.safeParse(await cleared.json()).success).toBe(true);

  // Without the page build header, or with other cookies still present, the
  // caller is not proven to be our page after a cookie wipe: keep the warning.
  expect((await middleware(appRead("198.51.100.242", false), options)).status).toBe(401);
  expect((await middleware(appRead("198.51.100.243", true, "theme=dark"), options)).status).toBe(401);

  // The same page's telemetry POST without any cookie (prod 2026-12-06 18:05,
  // CUkIka1o6I-MdYkE: Firefox web-vitals after the document set the cookie).
  const telemetry = new NextRequest(
    new URL(`/api/${defaultLocale}/analytics/web-vitals`, "https://example.test"),
    { method: "POST", headers: appRead("198.51.100.244", true).headers },
  );
  expect((await middleware(telemetry, options)).status).toBe(401);

  expect(info.mock.calls.filter(([message]) => message === OperationalOutcome.API_SESSION_COOKIES_CLEARED)).toEqual([
    [
      OperationalOutcome.API_SESSION_COOKIES_CLEARED,
      expect.objectContaining({ route: "credits", method: "GET", refererPage: "threads", telemetryEndpoint: null }),
    ],
    [
      OperationalOutcome.API_SESSION_COOKIES_CLEARED,
      expect.objectContaining({ method: "POST", telemetryEndpoint: "analytics/web-vitals" }),
    ],
  ]);
  expect(warn.mock.calls).toEqual([
    [
      "API identity rejected in middleware",
      expect.objectContaining({
        httpCaller: expect.objectContaining({ ip: "198.51.100.242" }),
      }),
    ],
    [
      "API identity rejected in middleware",
      expect.objectContaining({
        httpCaller: expect.objectContaining({ ip: "198.51.100.243" }),
      }),
    ],
  ]);
});

it("counts a verified search crawler's leadless page reads instead of warning", async () => {
  const logger = serverLogger.createEndpointLogger(false, defaultLocale);
  const info = mock<EndpointLogger["info"]>();
  const warn = mock<EndpointLogger["warn"]>();
  spyOn(serverLogger, "createEndpointLogger").mockReturnValue({
    ...logger,
    info,
    warn,
  });
  // Prod reads the address the Bun proxy attested for the HA edge.
  const describe = httpRefusal.describeHttpCaller;
  spyOn(httpRefusal, "describeHttpCaller").mockImplementation(
    (incoming, identity) => ({
      ...describe(incoming, identity),
      ipSource: "ha-edge",
    }),
  );
  const googlebotUa =
    "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
  const renderRead = (ip: string): NextRequest => {
    const incoming = apiRequestFromAddress("credits", ip);
    incoming.headers.set("cookie", "consent=1");
    incoming.headers.set("user-agent", googlebotUa);
    incoming.headers.set("accept", "application/json");
    incoming.headers.set(PAGE_BUILD_HEADER_NAME, "rendered-page-build");
    incoming.headers.set(
      "referer",
      new URL(`/${defaultLocale}/story`, coreEnv.NEXT_PUBLIC_APP_URL).href,
    );
    return incoming;
  };
  // Google's published crawler range: verified without DNS.
  const verified = await middleware(renderRead("66.249.66.1"), options);
  expect(verified.status).toBe(401);
  expect(await verified.json()).toMatchObject({ error: "invalid_identity" });
  expect(
    info.mock.calls.filter(
      ([message]) => message === OperationalOutcome.VERIFIED_CRAWLER_API_READ,
    ),
  ).toEqual([
    [
      OperationalOutcome.VERIFIED_CRAWLER_API_READ,
      expect.objectContaining({
        route: "credits",
        method: "GET",
        crawler: "google",
        crawlerVerification: "cidr",
      }),
    ],
  ]);
  expect(warn).not.toHaveBeenCalled();

  // The same user agent from an address outside every crawler range warns.
  expect((await middleware(renderRead("198.51.100.247"), options)).status).toBe(
    401,
  );
  expect(warn.mock.calls.map(([message]) => message)).toEqual([
    "API identity rejected in middleware",
  ]);
});
