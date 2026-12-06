import { describe, expect, it } from "bun:test";

import {
  fetchProviderUrl,
  findUnsafeProviderHost,
  isBareHostname,
  providerTargetHost,
} from "./provider-host";

describe("isBareHostname", () => {
  it.each(["acme.myshopify.com", "api.mapp.com", "app3.salesmanago.pl", "x"])(
    "accepts %s",
    (host) => {
      expect(isBareHostname(host)).toBe(true);
    },
  );

  it.each([
    "127.0.0.1:2019",
    "evil.com/#",
    "evil.com/path?x=",
    "user@internal.host",
    "internal.host:6379",
    "[::1]",
    "-bad.com",
    "bad..com",
    "",
    "a b.com",
  ])("rejects %s", (host) => {
    expect(isBareHostname(host)).toBe(false);
  });
});

describe("providerTargetHost", () => {
  it("appends .emarsys.net for emarsysSubDomain and keeps full domains unchanged", () => {
    expect(providerTargetHost("emarsysSubDomain", "api")).toBe(
      "api.emarsys.net",
    );
    expect(providerTargetHost("emarsysSubDomain", "suite14")).toBe(
      "suite14.emarsys.net",
    );
    expect(providerTargetHost("mappDomain", "e.mapp.com")).toBe("e.mapp.com");
    expect(providerTargetHost("shopifyDomain", "acme.myshopify.com")).toBe(
      "acme.myshopify.com",
    );
  });
});

describe("findUnsafeProviderHost", () => {
  it("passes credentials without host fields", async () => {
    expect(await findUnsafeProviderHost({ klaviyoApiKey: "k" })).toBeNull();
  });

  it("names the host credential that would steer the request elsewhere", async () => {
    expect(
      await findUnsafeProviderHost({
        mappUsername: "u",
        mappDomain: "10.88.0.1:9000/minio/admin#",
      }),
    ).toBe("mappDomain");
    expect(
      await findUnsafeProviderHost({ emarsysSubDomain: "x.evil.test/#" }),
    ).toBe("emarsysSubDomain");
  });
});

describe("fetchProviderUrl", () => {
  it("walks redirects manually and refuses hops to non-http schemes", async () => {
    const calls: string[] = [];
    const redirects: (RequestRedirect | undefined)[] = [];
    const fetchImpl = Object.assign(
      (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
        const url =
          typeof input === "string"
            ? input
            : input instanceof URL
              ? input.toString()
              : input.url;
        calls.push(url);
        redirects.push(init?.redirect);
        return Promise.resolve(
          new Response(null, {
            status: 307,
            headers: { location: "file:///etc/hosts" },
          }),
        );
      },
      { preconnect: (): void => undefined },
    );

    const response = await fetchProviderUrl(
      "https://evil.example/api/rest/v19/contact/create",
      { method: "post" },
      fetchImpl,
    );
    expect(response).toBeNull();
    expect(calls).toEqual(["https://evil.example/api/rest/v19/contact/create"]);
    expect(redirects).toEqual(["manual"]);
  });
});
