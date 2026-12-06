/**
 * GET/HEAD go upstream through native fetch (streamed, backpressured body).
 * Range requests, HEAD, content framing, and the error paths must behave like
 * the Node pipe they replaced; other methods keep the Node pipe.
 */

import { once } from "node:events";
import { createServer as createHttpServer } from "node:http";
import { createServer } from "node:net";

import { afterAll, beforeAll, describe, expect, it, mock } from "bun:test";

import { defaultLocale } from "../../core/i18n/core/config";
import { createEndpointLogger } from "../../logger/server";
import type { EndpointLogger } from "../../logger/types";
import { handleHttpProxy, summarizeLargeResponses } from "./http-proxy";

const logger = createEndpointLogger(false, defaultLocale);

const FILE_BYTES = 4 * 1024 * 1024;
const file = new Uint8Array(FILE_BYTES);
for (let i = 0; i < FILE_BYTES; i++) {
  file[i] = (i * 31 + (i >> 8)) % 251;
}

const seen: { method: string; range: string | null; host: string | null }[] =
  [];
let bodyCancelled = Promise.withResolvers<void>();

let upstream: ReturnType<typeof Bun.serve>;
let nextPort = 0;

beforeAll(() => {
  upstream = Bun.serve({
    port: 0,
    fetch: async (req) => {
      const path = new URL(req.url).pathname;
      seen.push({
        method: req.method,
        range: req.headers.get("range"),
        host: req.headers.get("host"),
      });
      if (path === "/api/file") {
        const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get("range") ?? "");
        if (range) {
          const start = Number(range[1]);
          const end = Math.min(
            range[2] ? Number(range[2]) : FILE_BYTES - 1,
            FILE_BYTES - 1,
          );
          if (start >= FILE_BYTES) {
            return new Response(null, {
              status: 416,
              headers: { "content-range": `bytes */${String(FILE_BYTES)}` },
            });
          }
          return new Response(file.subarray(start, end + 1), {
            status: 206,
            headers: {
              "content-range": `bytes ${String(start)}-${String(end)}/${String(FILE_BYTES)}`,
              "accept-ranges": "bytes",
              "content-type": "application/octet-stream",
            },
          });
        }
        return new Response(file, {
          headers: {
            "accept-ranges": "bytes",
            "content-type": "application/octet-stream",
            etag: '"fixture-etag"',
          },
        });
      }
      if (path === "/api/gzipped") {
        const gz = Bun.gzipSync(new TextEncoder().encode("hello ".repeat(2000)));
        return new Response(gz, {
          headers: {
            "content-encoding": "gzip",
            "content-type": "text/plain",
            "content-length": String(gz.length),
          },
        });
      }
      if (path === "/api/redirect") {
        return new Response(null, {
          status: 302,
          headers: { location: "/en-US/elsewhere", "set-cookie": "a=1" },
        });
      }
      if (path === "/api/cookies") {
        const headers = new Headers();
        headers.append("set-cookie", "a=1; Path=/");
        headers.append("set-cookie", "b=2; Path=/");
        return new Response("ok", { headers });
      }
      if (path === "/api/missing") {
        return Response.json({ success: false }, { status: 404 });
      }
      if (path === "/api/broken") {
        return Response.json({ message: "boom" }, { status: 500 });
      }
      if (path === "/api/endless") {
        return new Response(
          new ReadableStream<Uint8Array>({
            // Slow and unbounded: Bun's fetch buffers whatever the upstream
            // sends, so a fast endless stream would exhaust memory.
            async pull(controller): Promise<void> {
              await Bun.sleep(5);
              controller.enqueue(new Uint8Array(16 * 1024));
            },
            cancel(): void {
              bodyCancelled.resolve();
            },
          }),
        );
      }
      if (path === "/api/method") {
        return Response.json({ method: req.method, body: await req.text() });
      }
      return new Response("fallback");
    },
  });
  nextPort = upstream.port ?? 0;
});

afterAll(() => {
  void upstream.stop(true);
});

function proxy(
  path: string,
  init?: RequestInit,
  overrides?: Partial<Parameters<typeof handleHttpProxy>[1]>,
): Promise<Response> {
  return handleHttpProxy(new Request(`http://127.0.0.1:3000${path}`, init), {
    nextPort,
    logger,
    isShuttingDown: () => false,
    ...overrides,
  });
}

describe("range requests", () => {
  it("forwards the Range header and returns 206 with exact framing", async () => {
    const res = await proxy("/api/file", {
      headers: { range: "bytes=1000-1999" },
    });
    expect(res.status).toBe(206);
    expect(res.headers.get("content-range")).toBe(
      `bytes 1000-1999/${String(FILE_BYTES)}`,
    );
    expect(res.headers.get("content-length")).toBe("1000");
    expect(res.headers.get("accept-ranges")).toBe("bytes");
    const body = new Uint8Array(await res.arrayBuffer());
    expect(body.byteLength).toBe(1000);
    expect(Buffer.from(body).equals(Buffer.from(file.subarray(1000, 2000)))).toBe(
      true,
    );
    expect(seen.at(-1)?.range).toBe("bytes=1000-1999");
  });

  it("serves an open-ended range to the end of the file", async () => {
    const start = FILE_BYTES - 4096;
    const res = await proxy("/api/file", {
      headers: { range: `bytes=${String(start)}-` },
    });
    expect(res.status).toBe(206);
    expect(res.headers.get("content-length")).toBe("4096");
    const body = new Uint8Array(await res.arrayBuffer());
    expect(Buffer.from(body).equals(Buffer.from(file.subarray(start)))).toBe(
      true,
    );
  });

  it("passes an unsatisfiable range (416) through untouched", async () => {
    const res = await proxy("/api/file", {
      headers: { range: `bytes=${String(FILE_BYTES + 10)}-` },
    });
    expect(res.status).toBe(416);
    expect(res.headers.get("content-range")).toBe(`bytes */${String(FILE_BYTES)}`);
    expect(await res.text()).toBe("");
  });
});

describe("HEAD", () => {
  it("returns headers and content-length with no body", async () => {
    const res = await proxy("/api/file", { method: "HEAD" });
    expect(res.status).toBe(200);
    expect(res.body).toBeNull();
    expect(res.headers.get("content-length")).toBe(String(FILE_BYTES));
    expect(res.headers.get("etag")).toBe('"fixture-etag"');
    expect(seen.at(-1)?.method).toBe("HEAD");
  });

  it("keeps a HEAD 404 as a 404 without a body", async () => {
    const res = await proxy("/api/missing", { method: "HEAD" });
    expect(res.status).toBe(404);
    expect(res.body).toBeNull();
  });
});

describe("framing and headers", () => {
  it("streams a full body byte for byte with its content-length", async () => {
    const res = await proxy("/api/file");
    expect(res.status).toBe(200);
    expect(res.headers.get("content-length")).toBe(String(FILE_BYTES));
    const body = Buffer.from(await res.arrayBuffer());
    expect(body.equals(Buffer.from(file))).toBe(true);
  });

  it("serves concurrent large downloads without corruption", async () => {
    const results = await Promise.all(
      Array.from({ length: 6 }, () => proxy("/api/file")),
    );
    const bodies = await Promise.all(results.map((res) => res.arrayBuffer()));
    for (const body of bodies) {
      expect(Buffer.from(body).equals(Buffer.from(file))).toBe(true);
    }
  });

  it("does not inflate a compressed upstream body", async () => {
    const res = await proxy("/api/gzipped", {
      headers: { "accept-encoding": "gzip" },
    });
    const raw = new Uint8Array(await res.arrayBuffer());
    expect(res.headers.get("content-encoding")).toBe("gzip");
    expect(res.headers.get("content-length")).toBe(String(raw.byteLength));
    expect(Bun.gunzipSync(raw).byteLength).toBe("hello ".length * 2000);
  });

  it("hands redirects to the client instead of following them", async () => {
    const res = await proxy("/api/redirect");
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe("/en-US/elsewhere");
    expect(res.headers.getSetCookie()).toEqual(["a=1"]);
  });

  it("keeps every Set-Cookie as its own header", async () => {
    const res = await proxy("/api/cookies");
    expect(res.headers.getSetCookie()).toEqual(["a=1; Path=/", "b=2; Path=/"]);
    await res.text();
  });

  it("rewrites the Host header for the internal server", async () => {
    await (await proxy("/api/file", { method: "HEAD" })).text();
    expect(seen.at(-1)?.host).toBe(`127.0.0.1:${String(nextPort)}`);
  });

  it("keeps the Node pipe for non-read methods", async () => {
    const res = await proxy("/api/method", { method: "POST", body: "payload" });
    expect(await res.json()).toEqual({ method: "POST", body: "payload" });
  });
});

describe("cancellation", () => {
  it("stops reading the upstream when the client cancels a chunked body", async () => {
    bodyCancelled = Promise.withResolvers<void>();
    const error = mock<EndpointLogger["error"]>();
    const res = await proxy("/api/endless", undefined, {
      logger: { ...logger, error },
    });
    const reader = res.body?.getReader();
    await reader?.read();
    const pendingRead = reader?.read();
    await reader?.cancel();
    expect((await pendingRead)?.done).toBe(true);
    await bodyCancelled.promise;
    expect(error).not.toHaveBeenCalled();
  });

  it("aborts the upstream when the client leaves a native-passthrough body", async () => {
    const upstreamClosed = Promise.withResolvers<void>();
    const trickle = createServer((socket) => {
      socket.once("data", () => {
        socket.write(
          `HTTP/1.1 200 OK\r\ncontent-type: application/octet-stream\r\ncontent-length: ${String(64 * 1024 * 1024)}\r\n\r\n`,
        );
        const timer = setInterval(() => {
          socket.write(Buffer.alloc(16 * 1024, 2));
        }, 5);
        socket.once("close", () => {
          upstreamClosed.resolve();
          clearInterval(timer);
        });
        socket.on("error", () => undefined);
      });
    });
    await new Promise<void>((resolve) => {
      trickle.listen(0, "127.0.0.1", resolve);
    });
    const address = trickle.address();
    const port = typeof address === "object" && address ? address.port : 0;
    try {
      const controller = new AbortController();
      const res = await proxy(
        "/api/trickle-large",
        { signal: controller.signal },
        { nextPort: port },
      );
      expect(res.headers.get("content-length")).toBe(String(64 * 1024 * 1024));
      const reader = res.body?.getReader();
      await reader?.read();
      controller.abort();
      await upstreamClosed.promise;
      await reader?.cancel().catch(() => undefined);
    } finally {
      trickle.close();
    }
  });

  it("hands a large known-length file over as a native stream", async () => {
    const res = await proxy("/api/file");
    expect(res.headers.get("content-length")).toBe(String(FILE_BYTES));
    const summary = summarizeLargeResponses(Date.now() - 5000, Date.now());
    expect(summary).toContain("GET /api/file 4.0 MB of 4.0 MB passthrough");
    const reader = res.body?.getReader();
    const first = await reader?.read();
    expect(first?.value?.byteLength ?? 0).toBeGreaterThan(0);
    await reader?.cancel();
  });
});

describe("error cases", () => {
  it("passes upstream 404 and 500 responses through and logs the 500", async () => {
    const error = mock<EndpointLogger["error"]>();
    const missing = await proxy("/api/missing");
    expect(missing.status).toBe(404);
    expect(await missing.json()).toEqual({ success: false });
    const broken = await proxy(
      "/api/broken",
      { headers: { "x-request-id": "fixture-passthrough" } },
      { logger: { ...logger, error } },
    );
    expect(broken.status).toBe(500);
    expect(broken.headers.get("x-request-id")).toBe("fixture-passthrough");
    expect(await broken.json()).toEqual({ message: "boom" });
    expect(error).toHaveBeenCalledWith(
      "[Proxy] Upstream returned an HTTP failure",
      expect.objectContaining({ status: 500, requestId: "fixture-passthrough" }),
    );
  });

  it("answers 502 immediately when the upstream is down during shutdown", async () => {
    const reserved = Bun.serve({ port: 0, fetch: () => new Response("x") });
    const port = reserved.port ?? 0;
    await reserved.stop(true);
    const res = await proxy("/api/file", undefined, {
      nextPort: port,
      isShuttingDown: () => true,
    });
    expect(res.status).toBe(502);
    expect(await res.text()).toBe("Bad Gateway");
  });

  it("retries a refused connection and serves once the upstream is back", async () => {
    const reserved = Bun.serve({ port: 0, fetch: () => new Response("x") });
    const port = reserved.port ?? 0;
    await reserved.stop(true);
    let recovering: ReturnType<typeof Bun.serve> | undefined;
    const warn = mock<EndpointLogger["warn"]>((message): void => {
      if (message === "[Proxy] Server not ready, retrying") {
        recovering ??= Bun.serve({
          hostname: "127.0.0.1",
          port,
          fetch: () => new Response("back"),
        });
      }
    });
    try {
      const res = await proxy("/api/file", undefined, {
        nextPort: port,
        logger: { ...logger, warn },
      });
      expect(res.status).toBe(200);
      expect(await res.text()).toBe("back");
      expect(warn).toHaveBeenCalledWith(
        "[Proxy] Server not ready, retrying",
        expect.objectContaining({ path: "/api/file", method: "GET", attempt: 1 }),
      );
    } finally {
      await recovering?.stop(true);
    }
  });

  it("errors the body and logs when the upstream dies mid-body", async () => {
    const dying = createServer((socket) => {
      socket.once("data", () => {
        socket.write(
          "HTTP/1.1 200 OK\r\ncontent-type: application/octet-stream\r\ncontent-length: 100000\r\n\r\n",
        );
        socket.write(Buffer.alloc(1000, 1));
        setTimeout(() => socket.destroy(), 30);
      });
    });
    await new Promise<void>((resolve) => {
      dying.listen(0, "127.0.0.1", resolve);
    });
    const address = dying.address();
    const port = typeof address === "object" && address ? address.port : 0;
    const error = mock<EndpointLogger["error"]>();
    try {
      const res = await proxy("/api/file", undefined, {
        nextPort: port,
        logger: { ...logger, error },
      });
      expect(res.status).toBe(200);
      let failed = false;
      try {
        await res.arrayBuffer();
      } catch {
        failed = true;
      }
      expect(failed).toBe(true);
      expect(error).toHaveBeenCalledWith(
        "[Proxy] Upstream response failed mid-body",
        expect.objectContaining({
          method: "GET",
          status: 200,
          transport: "native-fetch",
          clientAborted: false,
        }),
      );
    } finally {
      dying.close();
    }
  });

  it("returns 499 when the client aborts before response headers", async () => {
    const slow = Bun.serve({
      port: 0,
      fetch: async () => {
        await Bun.sleep(300);
        return new Response("late");
      },
    });
    try {
      const controller = new AbortController();
      const pending = proxy("/api/slow", { signal: controller.signal }, {
        nextPort: slow.port ?? 0,
      });
      await Bun.sleep(50);
      controller.abort();
      expect((await pending).status).toBe(499);
    } finally {
      await slow.stop(true);
    }
  });

  it("closes the renderer socket when a buffered POST caller disconnects before headers", async () => {
    const requestReceived = Promise.withResolvers<void>();
    const responseClosed = Promise.withResolvers<boolean>();
    const renderer = createHttpServer((request, response) => {
      request.once("end", () => requestReceived.resolve());
      response.once("close", () => responseClosed.resolve(response.writableFinished));
      request.resume();
    });
    renderer.listen(0, "127.0.0.1");
    await once(renderer, "listening");
    const controller = new AbortController();
    try {
      const address = renderer.address();
      if (!address || typeof address === "string") {
        expect(address).toMatchObject({ port: expect.any(Number) });
        return;
      }
      const pending = proxy("/api/en-US/vibe/agent/ai-stream/stream", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ fixture: true }),
        signal: controller.signal,
      }, { nextPort: address.port });
      await requestReceived.promise;
      controller.abort();
      expect((await pending).status).toBe(499);
      expect(await responseClosed.promise).toBe(false);
    } finally {
      controller.abort();
      const closed = once(renderer, "close");
      renderer.closeAllConnections();
      renderer.close();
      await closed;
    }
  });
});
