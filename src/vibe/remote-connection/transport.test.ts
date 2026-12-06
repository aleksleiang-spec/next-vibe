import { describe, expect, it } from "bun:test";

import {
  BEARER_LEAD_ID_SEPARATOR,
  LEAD_ID_COOKIE_NAME,
} from "@/env/constants";

import { defaultLocale } from "../core/i18n/core/config";
import { ErrorResponseTypes } from "../core/route/response.schema";
import healthDefinition from "../platforms/web/health/definition";
import { RemoteTransport } from "./transport";

describe("Remote HTTP transport", () => {
  it("sends GET input in the query string without a request body", async () => {
    const server = Bun.serve({
      hostname: "127.0.0.1",
      port: 0,
      fetch(request) {
        const url = new URL(request.url);
        expect(url.pathname).toBe(
          `/api/${defaultLocale}/vibe/platforms/web/health`,
        );
        expect(url.searchParams.get("detailed")).toBe("true");
        expect(url.searchParams.get("includeDatabase")).toBe("false");
        expect(request.body).toBeNull();
        return Response.json({ success: true, data: {} });
      },
    });

    try {
      const result = await RemoteTransport.callEndpointDirect({
        connection: { remoteUrl: server.url.origin, token: "test-token" },
        definition: healthDefinition.GET,
        locale: defaultLocale,
        input: {
          detailed: true,
          includeDatabase: false,
          includeTasks: false,
          includeSystem: false,
        },
      });
      expect(result.networkError).toBe(false);
      expect(result.status).toBe(200);
    } finally {
      await server.stop(true);
    }
  });

  it("sends lead_id cookie without Authorization on pre-login calls", async () => {
    const seen: Array<{ authorization: string | null; cookie: string | null }> =
      [];
    const server = Bun.serve({
      hostname: "127.0.0.1",
      port: 0,
      fetch(request) {
        seen.push({
          authorization: request.headers.get("authorization"),
          cookie: request.headers.get("cookie"),
        });
        return Response.json({ success: true, data: {} });
      },
    });

    try {
      const leadId = "96d023b6-463a-49d6-9baa-100de4c741d1";
      await RemoteTransport.callEndpointDirect({
        connection: { remoteUrl: server.url.origin, leadId },
        definition: healthDefinition.GET,
        locale: defaultLocale,
        input: {
          detailed: false,
          includeDatabase: false,
          includeTasks: false,
          includeSystem: false,
        },
      });
      await RemoteTransport.callEndpointDirect({
        connection: { remoteUrl: server.url.origin, token: "", leadId },
        definition: healthDefinition.GET,
        locale: defaultLocale,
        input: {
          detailed: false,
          includeDatabase: false,
          includeTasks: false,
          includeSystem: false,
        },
      });
      await RemoteTransport.callEndpointDirect({
        connection: {
          remoteUrl: server.url.origin,
          token: "session-jwt",
          leadId,
        },
        definition: healthDefinition.GET,
        locale: defaultLocale,
        input: {
          detailed: false,
          includeDatabase: false,
          includeTasks: false,
          includeSystem: false,
        },
      });
      expect(seen).toEqual([
        { authorization: null, cookie: `${LEAD_ID_COOKIE_NAME}=${leadId}` },
        { authorization: null, cookie: `${LEAD_ID_COOKIE_NAME}=${leadId}` },
        {
          authorization: `Bearer session-jwt${BEARER_LEAD_ID_SEPARATOR}${leadId}`,
          cookie: null,
        },
      ]);
    } finally {
      await server.stop(true);
    }
  });
});

describe("Remote login credential rejection", () => {
  it("treats HTTP 401 and 403 unauthorized errorKey as invalid credentials", () => {
    expect(RemoteTransport.isLoginCredentialsRejected(401, undefined)).toBe(
      true,
    );
    expect(
      RemoteTransport.isLoginCredentialsRejected(
        403,
        ErrorResponseTypes.UNAUTHORIZED.errorKey,
      ),
    ).toBe(true);
    expect(
      RemoteTransport.isLoginCredentialsRejected(
        403,
        ErrorResponseTypes.FORBIDDEN.errorKey,
      ),
    ).toBe(false);
    expect(RemoteTransport.isLoginCredentialsRejected(403, undefined)).toBe(
      false,
    );
  });
});

describe("Remote session rejection", () => {
  it("recognizes an explicit authentication failure", () => {
    expect(RemoteTransport.isSessionRejected(401, undefined)).toBe(true);
  });

  it("recognizes legacy public authorization denials", () => {
    expect(
      RemoteTransport.isSessionRejected(
        403,
        "User public lacks required roles: Customer, Admin (has: Public)",
      ),
    ).toBe(true);
  });

  it("keeps authenticated denials, network errors and server failures retryable", () => {
    expect(
      RemoteTransport.isSessionRejected(
        403,
        "User account-id lacks required roles: Admin (has: Customer)",
      ),
    ).toBe(false);
    expect(RemoteTransport.isSessionRejected(403, undefined)).toBe(false);
    expect(RemoteTransport.isSessionRejected(0, undefined)).toBe(false);
    expect(RemoteTransport.isSessionRejected(503, undefined)).toBe(false);
  });
});
