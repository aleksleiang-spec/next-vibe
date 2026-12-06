import { expect, test } from "bun:test";
import { rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import { createEndpointLogger } from "next-vibe/logger/server";

import {
  createFixtureDownload,
  downloadVisionMedia,
  type FixtureDownloadEvidence,
} from "./fixture-download";

test("records what a video download handed to the model without logging its URL or bytes", async () => {
  const clip = new Uint8Array([0, 0, 0, 8, 102, 116, 121, 112]);
  const server = Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    fetch(request) {
      switch (new URL(request.url).pathname) {
        case "/video":
          return new Response(clip, {
            headers: { "content-type": "application/octet-stream" },
          });
        case "/landing":
          return new Response("<html>", {
            headers: { "content-type": "text/html; private=do-not-log" },
          });
        default:
          return new Response(null, { status: 403 });
      }
    },
  });
  try {
    const records: FixtureDownloadEvidence[] = [];
    const download = createFixtureDownload(
      rootlessToolExecutionContext(),
      createEndpointLogger(false, "en-US"),
      (evidence) => {
        records.push(evidence);
      },
    );
    const result = await download([
      { url: new URL("/provider", server.url), isUrlSupportedByModel: true },
      { url: new URL("/denied", server.url), isUrlSupportedByModel: false },
      {
        url: new URL("/landing?private=do-not-log", server.url),
        isUrlSupportedByModel: false,
      },
      { url: new URL("/video", server.url), isUrlSupportedByModel: false },
    ]);

    expect(result[0]).toBeNull();
    expect(result[1]).toBeNull();
    expect(result[2]?.mediaType).toBe("text/html; private=do-not-log");
    expect(result[3]?.data).toEqual(clip);
    expect(records).toEqual([
      { disposition: "provider-url" },
      { disposition: "request" },
      { disposition: "provider-url", status: 403 },
      { disposition: "request" },
      { disposition: "response", status: 200, mimeType: "text/html" },
      {
        disposition: "downloaded",
        status: 200,
        mimeType: "text/html",
        byteLength: 6,
        container: "unrecognized",
      },
      { disposition: "request" },
      {
        disposition: "response",
        status: 200,
        mimeType: "application/octet-stream",
      },
      {
        disposition: "downloaded",
        status: 200,
        mimeType: "application/octet-stream",
        byteLength: 8,
        container: "iso-bmff",
      },
    ]);
  } finally {
    await server.stop(true);
  }
});

test("downloads remote vision data and reports refusals without including URLs", async () => {
  const clip = new Uint8Array([0, 0, 0, 8, 102, 116, 121, 112]);
  const server = Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    fetch(request) {
      switch (new URL(request.url).pathname) {
        case "/video":
          return new Response(clip, {
            headers: { "content-type": "application/octet-stream" },
          });
        case "/empty":
          return new Response(null);
        case "/redirect":
          return new Response(null, {
            status: 302,
            headers: { location: "/video" },
          });
        case "/refused":
          return new Response(null, {
            status: 302,
            headers: { location: "file:///unavailable" },
          });
        default:
          return new Response(null, { status: 403 });
      }
    },
  });
  const context = rootlessToolExecutionContext();
  const logger = createEndpointLogger(false, "en-US");
  try {
    const load = (path: string) =>
      downloadVisionMedia(new URL(path, server.url), context, logger);
    expect(await load("/redirect")).toMatchObject({
      ok: true,
      data: Buffer.from(clip),
      mediaType: "application/octet-stream",
      evidence: {
        disposition: "downloaded",
        status: 200,
        container: "iso-bmff",
        redirectHops: 1,
      },
    });
    expect(await load("/empty")).toMatchObject({
      ok: false,
      evidence: { disposition: "empty", status: 200 },
    });
    expect(await load("/missing?private=do-not-log")).toMatchObject({
      ok: false,
      evidence: { disposition: "http-failure", status: 403 },
    });
    expect(await load("/refused")).toEqual({
      ok: false,
      evidence: {
        disposition: "policy-refusal",
        redirectHops: 1,
        policyReason: "URL must use http or https",
      },
    });
  } finally {
    await server.stop(true);
  }
});

test("createFixtureDownload refuses non-http URLs and redirects to non-http schemes", async () => {
  const server = Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    fetch(request) {
      if (new URL(request.url).pathname === "/hop-to-file") {
        return new Response(null, {
          status: 302,
          headers: { location: "file:///etc/passwd" },
        });
      }
      return new Response("ok");
    },
  });
  try {
    const records: FixtureDownloadEvidence[] = [];
    const download = createFixtureDownload(
      rootlessToolExecutionContext(),
      createEndpointLogger(false, "en-US"),
      (evidence) => {
        records.push(evidence);
      },
    );
    const result = await download([
      { url: new URL("file:///etc/hosts"), isUrlSupportedByModel: false },
      {
        url: new URL("/hop-to-file", server.url),
        isUrlSupportedByModel: false,
      },
    ]);
    expect(result).toEqual([null, null]);
    expect(records).toEqual([
      { disposition: "request" },
      { disposition: "policy-refusal" },
      { disposition: "request" },
      { disposition: "policy-refusal" },
    ]);
  } finally {
    await server.stop(true);
  }
});
