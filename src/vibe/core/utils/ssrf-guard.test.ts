import { describe, expect, it } from "bun:test";

import { fetchPublicUrl, isPrivateAddress } from "./ssrf-guard";

describe("isPrivateAddress", () => {
  it.each([
    "localhost",
    "localhost.",
    "api.localhost",
    "api.localhost.",
    "127.0.0.1",
    "0.0.0.0",
    "10.1.2.3",
    "100.64.0.1",
    "172.16.0.1",
    "172.31.255.255",
    "192.0.0.1",
    "192.168.1.1",
    "198.18.0.1",
    "169.254.169.254",
    "224.0.0.1",
    "240.0.0.1",
    "255.255.255.255",
    "::",
    "::1",
    "[::1]",
    "::ffff:127.0.0.1",
    "::ffff:7f00:1",
    "::127.0.0.1",
    "::7f00:1",
    "::a9fe:a9fe",
    "64:ff9b::7f00:1",
    "64:ff9b:1::1",
    "fc00::1",
    "fd12:3456::1",
    "fe80::1",
    "fe90::1",
    "febf::1",
    "fec0::1",
    "ff02::1",
  ])("blocks %s", (host) => {
    expect(isPrivateAddress(host)).toBe(true);
  });

  it.each([
    "example.com",
    "8.8.8.8",
    "172.32.0.1",
    "100.128.0.1",
    "::ffff:8.8.8.8",
    "2606:4700::1111",
  ])("allows %s", (host) => {
    expect(isPrivateAddress(host)).toBe(false);
  });
});

describe("fetchPublicUrl", () => {
  it("returns null without throwing on a malformed redirect Location header", async () => {
    const outcomes: Array<{ redirectHops: number; refusal: string | null }> =
      [];
    const fetchImpl = Object.assign(
      (): Promise<Response> =>
        Promise.resolve(
          new Response(null, {
            status: 302,
            headers: { location: "http://[::1" },
          }),
        ),
      { preconnect: (): void => undefined },
    );

    const response = await fetchPublicUrl(
      "https://files.example.com/start",
      fetchImpl,
      {},
      (outcome) => {
        outcomes.push(outcome);
      },
    );
    expect(response).toBeNull();
    expect(outcomes).toEqual([
      { redirectHops: 1, refusal: "Invalid redirect URL" },
    ]);
  });

  it("always forwards an AbortSignal to opt out of Next.js dedupeFetch body teeing", async () => {
    const receivedSignals: Array<AbortSignal | null | undefined> = [];
    const fetchImpl = Object.assign(
      (_input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
        receivedSignals.push(init?.signal);
        return Promise.resolve(new Response("ok", { status: 200 }));
      },
      { preconnect: (): void => undefined },
    );

    const resWithoutSignal = await fetchPublicUrl(
      "https://93.184.215.14/file.png",
      fetchImpl,
      {},
    );
    expect(resWithoutSignal?.status).toBe(200);
    expect(receivedSignals[0]).toBeInstanceOf(AbortSignal);

    const caller = new AbortController();
    const resWithSignal = await fetchPublicUrl(
      "https://93.184.215.14/file.png",
      fetchImpl,
      { signal: caller.signal },
    );
    expect(resWithSignal?.status).toBe(200);
    expect(receivedSignals[1]).toBe(caller.signal);
  });

  it("does not deadlock on a 3xx redirect whose body is teed with an unconsumed sibling branch", async () => {
    // Mirrors Next.js createDedupeFetch: original.body.tee() returns branch1
    // while keeping branch2 strongly referenced in the per-request cache.
    // Awaiting branch1.cancel() hangs forever per the WHATWG Streams spec.
    const upstream = new ReadableStream<Uint8Array>({
      start(controller): void {
        controller.enqueue(new TextEncoder().encode("redirect body"));
        controller.close();
      },
    });
    const [branch1, branch2] = upstream.tee();
    let calls = 0;
    const fetchImpl = Object.assign(
      (): Promise<Response> => {
        calls++;
        if (calls === 1) {
          return Promise.resolve(
            new Response(branch1, {
              status: 302,
              headers: { location: "https://93.184.215.14/final.png" },
            }),
          );
        }
        return Promise.resolve(new Response("final", { status: 200 }));
      },
      { preconnect: (): void => undefined },
    );

    try {
      const response = await fetchPublicUrl(
        "https://93.184.215.14/start.png",
        fetchImpl,
        {},
      );
      expect(response?.status).toBe(200);
      expect(await response?.text()).toBe("final");
    } finally {
      await branch2.cancel().catch(() => undefined);
    }
  });
});
