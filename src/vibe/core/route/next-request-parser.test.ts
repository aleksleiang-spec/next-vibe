/**
 * Query-string parsing for GET requests: dot notation, array brackets and
 * qs-style object brackets must all land on the same nested shape.
 */

import { describe, expect, it } from "bun:test";
import { NextRequest } from "next-vibe/ui/lib/request";
import { z } from "zod";

import {
  httpValidationEvidence,
  setHttpSecurityContext,
} from "../../logger/security-event";
import { createEndpointLogger } from "../../logger/server";
import type { EndpointLogger, LoggerMetadata } from "../../logger/types";
import {
  MALFORMED_REQUEST_BODY,
  parseRequestBody,
  parseSearchParams,
} from "./next-request-parser";

it.each([
  { wire: "", contentType: "application/json", shape: "empty" },
  { wire: "  ", contentType: "application/json", shape: "empty" },
  { wire: "{}", contentType: "application/json", shape: "record" },
  { wire: '{"token":"fixture-secret"}', contentType: "application/json", shape: "record" },
  { wire: "[]", contentType: "application/json", shape: "array" },
  { wire: "token=fixture-secret", contentType: "application/x-www-form-urlencoded", shape: "record" },
])("retains the received body shape for schema failures ($shape)", async ({
  wire,
  contentType,
  shape,
}) => {
  const request = new NextRequest("https://example.test/api/en-US/newsletter/confirm", {
    method: "POST",
    headers: {
      "content-type": contentType,
      "content-length": String(wire.length),
    },
    body: wire,
  });
  const logger = createEndpointLogger(false, "en-US");
  setHttpSecurityContext(logger, request.headers, () => ({ method: "POST" }), request);
  expect(await parseRequestBody(request, logger)).not.toBe(MALFORMED_REQUEST_BODY);
  const evidence = httpValidationEvidence(logger);
  expect(evidence.httpRequestBody).toEqual({
    contentTypeFamily: contentType === "application/json" ? "json" : "urlencoded",
    contentLength: wire.length,
    receivedCharacters: wire.length,
    parsedShape: shape,
  });
  expect(JSON.stringify(evidence)).not.toContain("fixture-secret");
});

describe("parseSearchParams", () => {
  it("keeps string fields literal while decoding structured fields and numbers", () => {
    const schema = z.object({
      query: z.string(),
      limit: z.number(),
      filter: z.object({ status: z.string() }),
    });
    for (const query of ['{"kind":"message"}', '["message"]', "false", "001"]) {
      const params = new URLSearchParams({
        query,
        limit: "10",
        filter: '{"status":"open"}',
      });
      expect(schema.parse(parseSearchParams(params, schema))).toEqual({
        query,
        limit: 10,
        filter: { status: "open" },
      });
    }
  });

  it("preserves nested string options and string-array entries", () => {
    const schema = z.object({
      table: z
        .object({
          search: z.string().optional(),
          page: z.number(),
          columns: z.array(z.string()).optional(),
        })
        .optional(),
    });
    const parsed = parseSearchParams(
      new URLSearchParams(
        "table.search=00404&table.page=2&table.columns[0]=false&table.columns[1]=123",
      ),
      schema,
    );
    expect(schema.parse(parsed)).toEqual({
      table: { search: "00404", page: 2, columns: ["false", "123"] },
    });
  });

  it("parses dot notation into nested objects", () => {
    expect(
      parseSearchParams(
        new URLSearchParams("paginationInfo.page=2&paginationInfo.limit=100"),
      ),
    ).toEqual({ paginationInfo: { page: 2, limit: 100 } });
  });

  it("parses object bracket notation like dot notation", () => {
    expect(
      parseSearchParams(
        new URLSearchParams("paginationInfo[page]=1&paginationInfo[limit]=100"),
      ),
    ).toEqual({ paginationInfo: { page: 1, limit: 100 } });
  });

  it("keeps numeric brackets as array indexes", () => {
    expect(
      parseSearchParams(new URLSearchParams("status[0]=a&status[1]=b")),
    ).toEqual({
      status: ["a", "b"],
    });
    expect(
      parseSearchParams(
        new URLSearchParams("filter[types][0]=x&filter[types][1]=y"),
      ),
    ).toEqual({ filter: { types: ["x", "y"] } });
  });
});

describe("parseRequestBody diagnostic privacy", () => {
  const url =
    "https://example.test/api/en-US/finance/bank/import?private=query-secret";

  function captureDiagnostics(): {
    logs: LoggerMetadata[];
    logger: EndpointLogger;
  } {
    const logs: LoggerMetadata[] = [];
    const capture = (message: string, ...metadata: LoggerMetadata[]): void => {
      logs.push(message, ...metadata);
    };
    return {
      logs,
      logger: {
        isDebugEnabled: true,
        debug: capture,
        error: capture,
        info: capture,
        warn: capture,
        vibe: capture,
      },
    };
  }

  it("reports removed keys through the parser without including their values", async () => {
    const { logger } = captureDiagnostics();
    const keys: string[] = [];
    const request = new NextRequest(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: '{"nested":{"__proto__":"private","name":"kept"}}',
    });
    const body = await parseRequestBody(request, logger, (key) =>
      keys.push(key),
    );
    expect(body).toEqual({ nested: { name: "kept" } });
    expect(keys).toEqual(["__proto__"]);
  });

  it("logs only safe metadata for malformed JSON and multipart JSON", async () => {
    const badJson = '{unquoted-private-narration: "synthetic-secret"}';
    const multipart = new FormData();
    multipart.set("data", badJson);
    multipart.set("private-payee-name", "synthetic row");
    const { logs, logger } = captureDiagnostics();
    for (const req of [
      new NextRequest(url, {
        method: "POST",
        headers: {
          "content-type": "application/json; diagnostic=secret-parameter",
        },
        body: badJson,
      }),
      new NextRequest(url, { method: "POST", body: multipart }),
    ]) {
      expect(await parseRequestBody(req, logger)).toBe(MALFORMED_REQUEST_BODY);
    }
    expect(logs).toContainEqual(
      expect.objectContaining({
        contentTypeFamily: "json",
        bodyStage: "decode-json",
        refusalDetail: expect.objectContaining({
          jsonFailure: { inputShape: "starts-with-object", parserReason: "syntax" },
        }),
      }),
    );
    expect(logs).toContainEqual(
      expect.objectContaining({
        contentTypeFamily: "multipart",
        bodyStage: "decode-multipart-json",
        refusalDetail: expect.objectContaining({
          jsonFailure: { inputShape: "starts-with-object", parserReason: "syntax" },
        }),
      }),
    );
    const diagnostics = JSON.stringify(logs);
    for (const value of [
      "unquoted-private-narration",
      "synthetic-secret",
      "private-payee-name",
      "secret-parameter",
      "query-secret",
    ]) {
      expect(diagnostics).not.toContain(value);
    }
  });

  it("distinguishes a JSON decoder reaching the end of the body", async () => {
    const { logs, logger } = captureDiagnostics();
    const request = new NextRequest(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: '{"label":',
    });

    expect(await parseRequestBody(request, logger)).toBe(MALFORMED_REQUEST_BODY);
    expect(logs).toContainEqual(
      expect.objectContaining({
        refusalDetail: expect.objectContaining({
          jsonFailure: {
            inputShape: "starts-with-object",
            parserReason: "premature-end",
          },
        }),
      }),
    );
  });

  it("keeps multipart content in the parsed request and emits only counts", async () => {
    const multipart = new FormData();
    multipart.set(
      "data",
      JSON.stringify({ "private-draft-name": "synthetic row" }),
    );
    multipart.set(
      "fileUpload.files[]",
      new File(["fixture"], "sensitive-statement.csv"),
    );
    const { logs, logger } = captureDiagnostics();
    const req = new NextRequest(url, { method: "POST", body: multipart });
    expect(await parseRequestBody(req, logger)).toMatchObject({
      "private-draft-name": "synthetic row",
      fileUpload: {
        files: [expect.objectContaining({ name: "sensitive-statement.csv" })],
      },
    });
    expect(logs).toContainEqual({
      jsonFieldCount: 1,
      multipartFieldCount: 1,
      mergedFieldCount: 2,
    });
    expect(JSON.stringify(logs)).not.toContain("private-draft-name");
    expect(JSON.stringify(logs)).not.toContain("sensitive-statement.csv");
  });
});

/**
 * Prod outage 2026-11-29: `?__proto__[x]=1` walked into Object.prototype and
 * wrote an enumerable key onto it. Next.js walks the loader tree with
 * `for...in`, so every page then 500ed until the process restarted.
 */
describe("request parsing never pollutes prototypes", () => {
  const PROBE = "zzpollutionprobe";

  function prototypeKeys(): string[] {
    const keys: string[] = [];
    // oxlint-disable-next-line guard-for-in -- the test looks for inherited keys
    for (const key in {}) {
      keys.push(key);
    }
    return keys;
  }

  function assertClean(): void {
    expect(Object.hasOwn(Object.prototype, PROBE)).toBe(false);
    expect(Object.hasOwn(Object.prototype, "0")).toBe(false);
    expect(Object.hasOwn(Array.prototype, PROBE)).toBe(false);
    expect(prototypeKeys()).toEqual([]);
  }

  const queries = [
    `__proto__.${PROBE}=1`,
    `__proto__[${PROBE}]=x`,
    `__proto__[${PROBE}][deep]=x`,
    `constructor.prototype.${PROBE}=abc`,
    `constructor[prototype][${PROBE}]=abc`,
    `__proto__[0]=x`,
    `a.__proto__.${PROBE}=1`,
    `a[0].__proto__.${PROBE}=1`,
    `__proto__.b[0]=x`,
    `filter={"__proto__":{"${PROBE}":1}}`,
  ];

  for (const query of queries) {
    it(`ignores prototype hops in ?${query}`, () => {
      const parsed = parseSearchParams(new URLSearchParams(query));
      assertClean();
      expect(JSON.stringify(parsed)).not.toContain(PROBE);
    });
  }

  it("nests inherited member names as own data, never into the builtin", () => {
    expect(
      parseSearchParams(new URLSearchParams(`toString.${PROBE}=1`)),
    ).toEqual({
      toString: { [PROBE]: 1 },
    });
    expect(Object.hasOwn(Object.prototype.toString, PROBE)).toBe(false);
    assertClean();
  });

  it("still parses normal keys next to a hostile one", () => {
    expect(
      parseSearchParams(
        new URLSearchParams(
          `__proto__[${PROBE}]=1&paginationInfo[page]=2&status[0]=a`,
        ),
      ),
    ).toEqual({ paginationInfo: { page: 2 }, status: ["a"] });
    assertClean();
  });

  it("keeps a loader-tree style for...in walk intact after hostile queries", () => {
    for (const query of queries) {
      parseSearchParams(new URLSearchParams(query));
    }
    const parallelRoutes = { children: ["__PAGE__", {}, {}] };
    const visited: string[] = [];
    // oxlint-disable-next-line guard-for-in -- mirrors Next.js getDynamicStaleTime
    for (const key in parallelRoutes) {
      visited.push(key);
    }
    expect(visited).toEqual(["children"]);
  });

  const url = "https://example.test/api/en-US/vibe/env/settings";
  const silentLogger: EndpointLogger = {
    isDebugEnabled: false,
    debug: () => undefined,
    error: () => undefined,
    info: () => undefined,
    warn: () => undefined,
    vibe: () => undefined,
  };

  it("drops __proto__ keys from JSON bodies", async () => {
    const req = new NextRequest(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: `{"name":"ok","__proto__":{"${PROBE}":1},"nested":{"__proto__":{"${PROBE}":2}}}`,
    });
    const body = await parseRequestBody(req, silentLogger);
    expect(body).toEqual({ name: "ok", nested: {} });
    expect(Object.getPrototypeOf(body)).toBe(null);
    assertClean();
  });

  it("ignores prototype hops in multipart field names and merged JSON", async () => {
    const multipart = new FormData();
    multipart.set("data", `{"__proto__":{"${PROBE}":1},"title":"ok"}`);
    multipart.set(`__proto__.${PROBE}`, "x");
    multipart.set(`constructor[prototype].${PROBE}`, "x");
    multipart.set(`__proto__[0]`, "x");
    multipart.set(`__proto__[0].${PROBE}`, "x");
    multipart.set(`fileUpload.__proto__.${PROBE}`, "x");
    multipart.set("fileUpload.files[]", new File(["fixture"], "a.csv"));
    const req = new NextRequest(url, { method: "POST", body: multipart });
    const body = await parseRequestBody(req, silentLogger);
    assertClean();
    expect(body).toMatchObject({
      title: "ok",
      fileUpload: { files: [expect.objectContaining({ name: "a.csv" })] },
    });
    expect(Object.keys(body).toSorted()).toEqual(["fileUpload", "title"]);
  });

  it("ignores __proto__ in urlencoded bodies", async () => {
    const req = new NextRequest(url, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: `__proto__=x&List-Unsubscribe=One-Click`,
    });
    const body = await parseRequestBody(req, silentLogger);
    expect(body).toEqual({ "List-Unsubscribe": "One-Click" });
    expect(Object.getPrototypeOf(body)).toBe(null);
    assertClean();
  });
});

/**
 * Hardening after the 2026-11-29 outage: even if Object.prototype IS polluted
 * (some other bug, some dependency), parsed request data must not pick up the
 * inherited value. Zod reads `input[key]` per schema key, so a normal object
 * would fill every missing optional field of every request.
 */
describe("parsed request data has no prototype to inherit from", () => {
  const schema = z.object({
    name: z.string(),
    role: z.string().optional(),
    nested: z.object({ isAdmin: z.boolean().optional() }).optional(),
  });
  const url = "https://example.test/api/en-US/vibe/env/settings";
  const silentLogger: EndpointLogger = {
    isDebugEnabled: false,
    debug: () => undefined,
    error: () => undefined,
    info: () => undefined,
    warn: () => undefined,
    vibe: () => undefined,
  };

  function withPollution<T>(run: () => T): T {
    Object.defineProperty(Object.prototype, "role", {
      value: "enums.userRole.admin",
      enumerable: true,
      configurable: true,
      writable: true,
    });
    Object.defineProperty(Object.prototype, "isAdmin", {
      value: true,
      enumerable: true,
      configurable: true,
      writable: true,
    });
    try {
      return run();
    } finally {
      Reflect.deleteProperty(Object.prototype, "role");
      Reflect.deleteProperty(Object.prototype, "isAdmin");
    }
  }

  it("query data: missing optional fields stay missing under pollution", () => {
    const parsed = parseSearchParams(new URLSearchParams("name=ok&nested.x=1"));
    expect(Object.getPrototypeOf(parsed)).toBe(null);
    const result = withPollution(() => schema.safeParse(parsed));
    expect(result.success).toBe(true);
    expect(result.data?.role).toBeUndefined();
    expect(result.data?.nested?.isAdmin).toBeUndefined();
  });

  it("query JSON values are detached too", () => {
    const parsed = parseSearchParams(
      new URLSearchParams(`name=ok&nested={"x":1}`),
    );
    const result = withPollution(() => schema.safeParse(parsed));
    expect(result.data?.nested?.isAdmin).toBeUndefined();
  });

  it("JSON body: missing optional fields stay missing under pollution", async () => {
    const req = new NextRequest(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: "ok", nested: {} }),
    });
    const body = await parseRequestBody(req, silentLogger);
    const result = withPollution(() => schema.safeParse(body));
    expect(result.success).toBe(true);
    expect(result.data?.role).toBeUndefined();
    expect(result.data?.nested?.isAdmin).toBeUndefined();
  });

  it("multipart body keeps files intact while detaching objects", async () => {
    const multipart = new FormData();
    multipart.set("data", JSON.stringify({ name: "ok", nested: {} }));
    multipart.set("fileUpload.file", new File(["fixture"], "a.csv"));
    const req = new NextRequest(url, { method: "POST", body: multipart });
    const body = await parseRequestBody(req, silentLogger);
    expect(Object.getPrototypeOf(body)).toBe(null);
    const upload =
      body === MALFORMED_REQUEST_BODY ? undefined : body["fileUpload"];
    expect(
      typeof upload === "object" && upload !== null && "file" in upload
        ? upload.file instanceof File
        : false,
    ).toBe(true);
    const result = withPollution(() => schema.safeParse(body));
    expect(result.data?.role).toBeUndefined();
  });

  it("the same input on a normal object WOULD inherit (control)", () => {
    const result = withPollution(() =>
      schema.safeParse({ name: "ok", nested: {} }),
    );
    expect(result.data?.role).toBe("enums.userRole.admin");
  });
});
