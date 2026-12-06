import fs from "node:fs/promises";
import path from "node:path";

import { afterAll, beforeAll, expect, mock, spyOn, test } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import type { JWTPublicPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import {
  httpFailureSource,
  setHttpSecurityContext,
} from "next-vibe/logger/security-event";
import { createEndpointLogger } from "next-vibe/logger/server";
import { NextRequest } from "next-vibe/ui/lib/request";

const threadId = "54f3349f-5d1b-4f8c-b063-eb9ab2971bb0";
const leadId = "f03a097c-59aa-4ba6-8d30-b19fbe5ee563";
const bytes = Buffer.from([0, 1, 2, 3, 4, 5, 6, 7, 8]);
const pcmBytes = Buffer.from([0, 0, 0xff, 0x7f, 0, 0x80]);
const waveHeader = Buffer.from(
  "524946462a00000057415645666d74201000000001000100c05d000080bb0000020010006461746106000000",
  "hex",
);
const waveBytes = Buffer.concat([waveHeader, pcmBytes]);
const cacheControl = "private, no-cache";
const fixtureEnv = { CHAT_STORAGE_TYPE: "filesystem", CHAT_STORAGE_PATH: "" };
const noThread = Object.assign(Promise.resolve([]), {
  limit: (): Promise<[]> => Promise.resolve([]),
});
const filteredThreads = { where: (): typeof noThread => noThread };
const threadQuery = { from: (): typeof filteredThreads => filteredThreads };
void mock.module("../../../../../env", () => ({ agentEnv: fixtureEnv }));
void mock.module("next-vibe/database", () => ({
  retryPgliteOperation: async <T>(operation: () => PromiseLike<T>): Promise<T> =>
    operation(),
  db: {
    select: (): typeof threadQuery => threadQuery,
  },
}));
void mock.module("next-vibe/identity/auth/repository", () => ({
  AuthRepository: {
    getAuthMinimalUser: (
      ...[, { request }]: [readonly string[], { request: Request }]
    ): Promise<JWTPublicPayloadType> =>
      Promise.resolve({
        isPublic: true,
        leadId: request.headers.get("X-Fixture-Lead") ?? "",
        roles: [UserPermissionRole.PUBLIC],
      }),
  },
}));

let requestFile: (
  method: "GET" | "HEAD",
  headers?: HeadersInit,
  owner?: boolean,
  query?: string,
  kind?: "video" | "pcm",
) => Promise<Response | undefined>;
let storedFileUrl: string;
let storedFilename: string;

beforeAll(async () => {
  fixtureEnv.CHAT_STORAGE_PATH = await fs.mkdtemp(".tmp/thread-file-range-");
  const { getStorageAdapter } = await import("../../../../storage/index");
  const storage = getStorageAdapter();
  const stored = await storage.uploadFile(bytes, {
    threadId,
    filename: "clip.mp4",
    mimeType: "video/mp4",
    leadId,
  });
  storedFileUrl = stored.url;
  storedFilename = stored.metadata.filename;
  const pcm = await storage.uploadFile(pcmBytes, {
    threadId,
    filename: "speech.pcm",
    mimeType: "audio/pcm",
    leadId,
  });
  const { wrapNextApiRoute } = await import("next-vibe/platforms/web/frameworks/tanstack-start/nextjs-compat-wrapper");
  const handlers = wrapNextApiRoute(() => import("./route"));
  requestFile = (
    method,
    headers,
    owner = true,
    query = "",
    kind = "video",
  ): Promise<Response | undefined> => {
    const file = kind === "pcm" ? pcm : stored;
    const requestHeaders = new Headers(headers);
    if (owner) {
      requestHeaders.set("X-Fixture-Lead", leadId);
    }
    return Promise.resolve(handlers[method]?.({
      request: new Request(`http://localhost${file.url}${query}`, { method, headers: requestHeaders }),
      params: { locale: defaultLocale, threadId, filename: file.metadata.filename },
    }));
  };
});

afterAll(async () => {
  if (fixtureEnv.CHAT_STORAGE_PATH) {
    const destination = ".tmp/todelete/thread-file-range";
    await fs.mkdir(destination, { recursive: true });
    await fs.rename(fixtureEnv.CHAT_STORAGE_PATH, path.join(destination, path.basename(fixtureEnv.CHAT_STORAGE_PATH)));
  }
});

test.each([
  { range: "bytes=0-1", start: 0, end: 1 },
  { range: "bytes=4-", start: 4, end: 8 },
  { range: "bytes=-3", start: 6, end: 8 },
  { range: "bytes=7-999999999999999999999", start: 7, end: 8 },
])("serves $range as partial content", async ({ range, start, end }) => {
  const response = await requestFile("GET", { Range: range });
  expect(response?.status).toBe(206);
  expect(response?.headers.get("Content-Range")).toBe(`bytes ${start}-${end}/${bytes.length}`);
  expect(response?.headers.get("Content-Length")).toBe(String(end - start + 1));
  expect(response?.headers.get("Content-Type")).toBe("video/mp4");
  expect(response?.headers.get("Accept-Ranges")).toBe("bytes");
  expect(response?.headers.get("Cache-Control")).toBe(cacheControl);
  expect(response?.headers.get("X-Content-Type-Options")).toBe("nosniff");
  expect(await response?.bytes()).toEqual(new Uint8Array(bytes.subarray(start, end + 1)));
});

test.each(["bytes=9-", "bytes=-0", "bytes=999999999999999999999-"])(
  "rejects unsatisfiable range %s without a body",
  async (range) => {
    const response = await requestFile("GET", { Range: range });
    expect(response?.status).toBe(416);
    expect(response?.headers.get("Content-Range")).toBe(`bytes */${bytes.length}`);
    expect(response?.headers.get("Content-Length")).toBe("0");
    expect(response?.body).toBeNull();
  },
);

const fullResponseHeaders: HeadersInit[] = [
  {},
  { Range: "bytes=0-1,4-5" },
  { Range: "bytes=5-4" },
  { Range: "bytes=x-y" },
  { Range: "items=0-1" },
  { Range: "bytes=0-1", "If-Range": '"old"' },
];
test.each(fullResponseHeaders)("serves the full file for %j", async (headers) => {
  const response = await requestFile("GET", headers);
  expect(response?.status).toBe(200);
  expect(response?.headers.get("Content-Range")).toBeNull();
  expect(response?.headers.get("Content-Length")).toBe(String(bytes.length));
  expect(response?.headers.get("Cache-Control")).toBe(cacheControl);
  expect(await response?.bytes()).toEqual(new Uint8Array(bytes));
});

test("?download= names the file as an attachment with the stored extension", async () => {
  const named = await requestFile("GET", {}, true, "?download=unbottled-kling-2026-11-26.tmp");
  expect(named?.status).toBe(200);
  expect(named?.headers.get("Content-Disposition")).toBe(
    "attachment; filename=\"unbottled-kling-2026-11-26.mp4\"; filename*=UTF-8''unbottled-kling-2026-11-26.mp4",
  );
  expect(await named?.bytes()).toEqual(new Uint8Array(bytes));
  const plain = await requestFile("GET");
  expect(plain?.headers.get("Content-Disposition")).toBeNull();
  const stranger = await requestFile("GET", {}, false, "?download=x");
  expect(stranger?.status).toBe(404);
});

test("HEAD returns full-file headers and no body", async () => {
  const response = await requestFile("HEAD", { Range: "bytes=0-1" });
  expect(response?.status).toBe(200);
  expect(response?.headers.get("Content-Range")).toBeNull();
  expect(response?.headers.get("Content-Length")).toBe(String(bytes.length));
  expect(response?.headers.get("Accept-Ranges")).toBe("bytes");
  expect(response?.headers.get("Cache-Control")).toBe(cacheControl);
  expect(response?.body).toBeNull();
});

test("a stranger cannot read bytes or learn the file size", async () => {
  const get = await requestFile("GET", { Range: "bytes=100-" }, false);
  const head = await requestFile("HEAD", {}, false);
  expect(get?.status).toBe(404);
  expect(get?.headers.get("Content-Range")).toBeNull();
  expect(head?.status).toBe(404);
  expect(head?.headers.get("Accept-Ranges")).toBeNull();
  expect(head?.body).toBeNull();
});

test("an owner mismatch records browser context without the referring URL", async () => {
  const { ChatFileRepository } = await import("./repository");
  const { scopedTranslation } = await import("./i18n");
  const logger = createEndpointLogger(false, defaultLocale);
  const error = spyOn(logger, "error").mockImplementation(() => undefined);
  try {
    const request = new NextRequest(
      `http://localhost${storedFileUrl}?download=example`,
      {
        headers: {
          referer: "http://localhost/en-US/threads/private/redacted-thread?source=private-query",
          "sec-fetch-dest": "video",
          "sec-fetch-site": "same-origin",
        },
      },
    );
    setHttpSecurityContext(logger, request.headers, undefined, request);
    const response = await ChatFileRepository.getFileResponse(
      { threadId, filename: storedFilename },
      {
        isPublic: true,
        leadId: "other-lead",
        roles: [UserPermissionRole.PUBLIC],
      },
      logger,
      scopedTranslation.scopedT(defaultLocale).t,
      defaultLocale,
      request,
    );
    expect(response).toMatchObject({ success: false });
    if ("success" in response && !response.success) {
      expect(httpFailureSource(response)).toMatchObject({
        stage: "handler-result",
        denialCode: "attachment-owner-mismatch",
        evidence: {
          storage: "filesystem",
          refererPage: "threads",
          destination: "video",
        },
      });
      expect(JSON.stringify(response)).not.toContain("attachment-owner-mismatch");
    }
    expect(error).toHaveBeenCalledWith(
      "Chat file owner mismatch without a server thread",
      expect.objectContaining({
        refusalDetail: {
          transport: "http",
          requestIntent: null,
          refererPage: "threads",
          destination: "video",
          fetchSite: "same-origin",
          hasCookieHeader: false,
          hasAuthorizationHeader: false,
          downloadRequested: true,
          rangeRequested: false,
        },
      }),
    );
    expect(JSON.stringify(error.mock.calls)).not.toContain("private-query");
    expect(JSON.stringify(error.mock.calls)).not.toContain("redacted-thread");
  } finally {
    error.mockRestore();
  }
});

test("a missing file records request context without storing credentials or the referrer", async () => {
  const { ChatFileRepository } = await import("./repository");
  const { scopedTranslation } = await import("./i18n");
  const logger = createEndpointLogger(false, defaultLocale);
  const error = spyOn(logger, "error").mockImplementation(() => undefined);
  const request = new NextRequest(`http://localhost${storedFileUrl}`, {
    headers: {
      authorization: "Bearer fixture-credential",
      cookie: "fixture=fixture-cookie",
      referer: "https://example.test/private-path?fixture-referrer",
      "sec-fetch-dest": "document",
      "sec-fetch-site": "cross-site",
      "sec-fetch-user": "?1",
    },
  });
  setHttpSecurityContext(logger, request.headers, undefined, request);
  try {
    const response = await ChatFileRepository.getFileResponse(
      { threadId, filename: "missing.png" },
      { isPublic: true, leadId, roles: [UserPermissionRole.PUBLIC] },
      logger,
      scopedTranslation.scopedT(defaultLocale).t,
      defaultLocale,
      request,
    );
    expect(response).toMatchObject({ success: false });
    if ("success" in response && !response.success) {
      const source = httpFailureSource(response);
      expect(source).toMatchObject({
        stage: "handler-result",
        denialCode: "attachment-no-thread-or-metadata",
        evidence: {
          storage: "filesystem",
          refererPage: "external",
          requestIntent: "user-activated-navigation",
          hasAuthorizationHeader: true,
          hasCookieHeader: true,
        },
      });
      expect(JSON.stringify(source)).not.toMatch(
        /fixture-(?:credential|cookie|referrer)|private-path/,
      );
    }
    expect(error).toHaveBeenCalledWith(
      "Chat file not found: no thread row and no file metadata",
      expect.objectContaining({
        refusalDetail: expect.objectContaining({
          transport: "http",
          refererPage: "external",
          destination: "document",
          fetchSite: "cross-site",
          requestIntent: "user-activated-navigation",
          fileExtension: ".png",
          hasCookieHeader: true,
          hasAuthorizationHeader: true,
        }),
      }),
    );
    expect(JSON.stringify(error.mock.calls)).not.toMatch(
      /fixture-(?:credential|cookie|referrer)|private-path/,
    );
  } finally {
    error.mockRestore();
  }
});

test.each<HeadersInit>([
  {},
  { Range: "bytes=0-1", "If-Range": '"old"' },
])(
  "a PCM preview sends WAV and preserves raw access and downloads for %j",
  async (headers) => {
    const preview = await requestFile(
      "GET",
      headers,
      true,
      "?audioPreview=wav",
      "pcm",
    );
    expect(preview?.status).toBe(200);
    expect(preview?.headers.get("Content-Type")).toBe("audio/wav");
    expect(preview?.headers.get("Content-Range")).toBeNull();
    expect(preview?.headers.get("Content-Length")).toBe(
      String(waveBytes.length),
    );
    expect(await preview?.arrayBuffer()).toEqual(
      Uint8Array.from(waveBytes).buffer,
    );

    const raw = await requestFile("GET", {}, true, "", "pcm");
    expect(raw?.headers.get("Content-Type")).toBe("audio/pcm");
    expect(await raw?.bytes()).toEqual(new Uint8Array(pcmBytes));

    const download = await requestFile(
      "GET",
      {},
      true,
      "?audioPreview=wav&download=speech.pcm",
      "pcm",
    );
    expect(download?.headers.get("Content-Type")).toBe("audio/pcm");
    expect(download?.headers.get("Content-Disposition")).toContain(
      'filename="speech.pcm"',
    );
    expect(await download?.bytes()).toEqual(new Uint8Array(pcmBytes));
  },
);

test.each([
  { range: "bytes=0-1", start: 0, end: 1 },
  { range: "bytes=42-45", start: 42, end: 45 },
  { range: "bytes=45-", start: 45, end: 49 },
  { range: "bytes=-2", start: 48, end: 49 },
])(
  "serves $range against the WAV representation",
  async ({ range, start, end }) => {
    const response = await requestFile(
      "GET",
      { Range: range },
      true,
      "?audioPreview=wav",
      "pcm",
    );
    expect(response?.status).toBe(206);
    expect(response?.headers.get("Content-Type")).toBe("audio/wav");
    expect(response?.headers.get("Content-Range")).toBe(
      `bytes ${start}-${end}/${waveBytes.length}`,
    );
    expect(response?.headers.get("Content-Length")).toBe(String(end - start + 1));
    expect(await response?.arrayBuffer()).toEqual(
      Uint8Array.from(waveBytes.subarray(start, end + 1)).buffer,
    );
  },
);

test("PCM preview HEAD and unsatisfiable ranges describe the WAV size only to the owner", async () => {
  const query = "?audioPreview=wav";
  const head = await requestFile(
    "HEAD",
    { Range: "bytes=0-1" },
    true,
    query,
    "pcm",
  );
  expect(head?.status).toBe(200);
  expect(head?.headers.get("Content-Type")).toBe("audio/wav");
  expect(head?.headers.get("Content-Length")).toBe(String(waveBytes.length));
  expect(head?.body).toBeNull();

  const headers = { Range: `bytes=${waveBytes.length}-` };
  const unsatisfiable = await requestFile("GET", headers, true, query, "pcm");
  expect(unsatisfiable?.status).toBe(416);
  expect(unsatisfiable?.headers.get("Content-Range")).toBe(
    `bytes */${waveBytes.length}`,
  );
  const denied = await requestFile("GET", headers, false, query, "pcm");
  expect(denied?.status).toBe(404);
  expect(denied?.headers.get("Content-Range")).toBeNull();
});

test("a signed generated-media URL serves ranges and keeps its cache policy", async () => {
  const { signedMediaUrl } = await import("@/v1/shared/media");
  const { wrapNextApiRoute } = await import(
    "next-vibe/platforms/web/frameworks/tanstack-start/nextjs-compat-wrapper"
  );
  const handlers = wrapNextApiRoute(() => import("@/v1/media/[threadId]/[filename]/route"));
  const originRequest = new Request("http://localhost");
  const url = signedMediaUrl(storedFileUrl, originRequest);
  const params = { locale: defaultLocale, threadId, filename: storedFilename };
  const partial = await handlers.GET?.({
    request: new Request(url, { headers: { Range: "bytes=-2" } }),
    params,
  });
  expect(partial?.status).toBe(206);
  expect(partial?.headers.get("Content-Range")).toBe(`bytes 7-8/${bytes.length}`);
  expect(partial?.headers.get("Cache-Control")).toBe("private, max-age=86400");
  expect(await partial?.bytes()).toEqual(new Uint8Array([7, 8]));

  const head = await handlers.HEAD?.({ request: new Request(url, { method: "HEAD" }), params });
  expect(head?.status).toBe(200);
  expect(head?.headers.get("Content-Length")).toBe(String(bytes.length));
  expect(head?.body).toBeNull();

  const tamperedUrl = new URL(url);
  tamperedUrl.searchParams.set("sig", "0".repeat(64));
  const denied = await handlers.GET?.({
    request: new Request(tamperedUrl, { headers: { Range: "bytes=100-" } }),
    params,
  });
  expect(denied?.status).toBe(404);
  expect(denied?.headers.get("Content-Range")).toBeNull();
});
