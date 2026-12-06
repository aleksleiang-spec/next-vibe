import { expect, it, mock, spyOn } from "bun:test";
import { NextRequest } from "next-vibe/ui/lib/request";

import { CSRF_TOKEN_HEADER_NAME, LEAD_ID_COOKIE_NAME } from "@/env/constants";

import { defaultLocale } from "../../core/i18n/core/config";
import {
  DOCUMENT_LEAD_HEADER,
  TELEMETRY_PROXY_COOKIE_HEADER,
} from "../../logger/document-lead-timing";
import * as serverLogger from "../../logger/server";
import type { EndpointLogger } from "../../logger/types";
import { middleware } from "../../platforms/web/middleware";
import { DOCUMENT_EDGE_REQUEST_HEADER } from "../core/proxy-timing";
import { handleHttpProxy } from "./http-proxy";

it("joins telemetry identity refusals to the cookie state at the Bun proxy", async () => {
  const logger = serverLogger.createEndpointLogger(false, defaultLocale);
  const warn = mock<EndpointLogger["warn"]>();
  const log = spyOn(serverLogger, "createEndpointLogger").mockReturnValue({
    ...logger,
    warn,
  });
  const upstream = Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    fetch(request) {
      return middleware(new NextRequest(request), {
        defaultLocale,
        allowMixedLocales: true,
        supportedLocales: [defaultLocale],
      });
    },
  });
  const postReceipt = crypto.randomUUID();
  const documentReceipt = crypto.randomUUID();
  const csrf = "fixture-csrf-token";
  const cookie = "unrelated=fixture-cookie";
  const invalidLead = "fixture-malformed-lead";
  const headers = {
    "x-request-id": postReceipt,
    "sec-fetch-site": "same-origin",
    [DOCUMENT_EDGE_REQUEST_HEADER]: documentReceipt,
    [DOCUMENT_LEAD_HEADER]: "cookie-set",
    [CSRF_TOKEN_HEADER_NAME]: csrf,
    [TELEMETRY_PROXY_COOKIE_HEADER]: "forwarded-lead",
  };
  try {
    const nextPort = upstream.port;
    if (nextPort === undefined) {
      expect.unreachable("The upstream fixture must have a TCP port");
      return;
    }
    const context = { nextPort, logger, isShuttingDown: () => false };
    for (const expected of ["absent", "forwarded-without-lead", "forwarded-lead", "removed"]) {
      const requestHeaders = new Headers(headers);
      if (expected !== "absent") {
        requestHeaders.set(
          "cookie",
          expected === "forwarded-lead"
            ? `${cookie}; ${LEAD_ID_COOKIE_NAME}=${invalidLead}`
            : cookie,
        );
      }
      if (expected === "removed") {
        requestHeaders.set("connection", "cookie");
      }
      const request = new Request(`http://127.0.0.1/api/${defaultLocale}/analytics/web-vitals/`, {
        method: "POST",
        headers: requestHeaders,
      });
      const response = await handleHttpProxy(request, context);
      expect(response.status).toBe(401);
      expect(response.headers.get("cache-control")).toBe("private, no-store");
      expect(await response.json()).toMatchObject({
        success: false,
        error: "invalid_identity",
      });
      expect(warn).toHaveBeenLastCalledWith(
        "API identity rejected in middleware",
        expect.objectContaining({
          requestId: postReceipt,
          csrfHeaderPresent: true,
          cookieHeaderPresent: expected.startsWith("forwarded"),
          refusalDetail: expect.objectContaining({
            leadCookiePresent: expected === "forwarded-lead",
            reportedDocumentEdgeRequestId: documentReceipt,
            reportedDocumentLeadState: "cookie-set",
            proxyCookieState: expected,
          }),
        }),
      );
    }

    const other = new Request(
      `http://127.0.0.1/api/${defaultLocale}/analytics/web-vitals/details`,
      { method: "POST", headers },
    );
    const response = await handleHttpProxy(other, context);
    expect(response.status).toBe(401);
    await response.body?.cancel();
    expect(warn.mock.calls.at(-1)?.[1]).toMatchObject({
      refusalDetail: { telemetryEndpoint: null },
    });
    expect(warn.mock.calls.at(-1)?.[1]).not.toMatchObject({
      refusalDetail: { proxyCookieState: expect.anything() },
    });
    const logged = JSON.stringify(warn.mock.calls);
    expect(logged).not.toContain(csrf);
    expect(logged).not.toContain(cookie);
    expect(logged).not.toContain(invalidLead);
  } finally {
    await upstream.stop(true);
    log.mockRestore();
  }
});
