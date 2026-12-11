import { abortTest, isProductionTarget } from "./production-guard.mjs";

const nativeFetch = globalThis.fetch;
const MAX_REDIRECTS = 20;

function assertRequestTarget(url: URL | null): void {
  if (url && isProductionTarget(url)) {
    abortTest("HTTP request targets production.");
  }
}

async function guardedFetch(
  input: Parameters<typeof fetch>[0],
  init?: Parameters<typeof fetch>[1],
): Promise<Response> {
  const url = URL.parse(input instanceof Request ? input.url : String(input));
  assertRequestTarget(url);
  const redirect =
    init?.redirect ?? (input instanceof Request ? input.redirect : "follow");
  if (redirect !== "follow" || !url || !/^https?:$/.test(url.protocol)) {
    return nativeFetch(input, init);
  }

  // Check 307/308 too. They can otherwise forward a local POST and its body.
  let request = new Request(input, init);
  for (let count = 0; count <= MAX_REDIRECTS; count++) {
    const response = await nativeFetch(request.clone(), {
      ...init,
      method: request.method,
      headers: request.headers,
      body: undefined,
      redirect: "manual",
    });
    const location = response.headers.get("location");
    if (!location || ![301, 302, 303, 307, 308].includes(response.status)) {
      if (count > 0) {
        Object.defineProperty(response, "redirected", { value: true });
      }
      return response;
    }

    const previous = new URL(request.url);
    const target = URL.parse(location, previous);
    await response.body?.cancel();
    assertRequestTarget(target);
    if (
      !target ||
      !/^https?:$/.test(target.protocol) ||
      target.username ||
      target.password
    ) {
      return abortTest("HTTP redirect has an invalid destination.");
    }
    const becomesGet =
      ((response.status === 301 || response.status === 302) &&
        request.method === "POST") ||
      (response.status === 303 &&
        request.method !== "GET" &&
        request.method !== "HEAD");
    const headers = new Headers(request.headers);
    if (becomesGet) {
      for (const header of [
        "content-type",
        "content-length",
        "content-encoding",
        "content-language",
        "content-location",
      ]) {
        headers.delete(header);
      }
    }
    if (target.origin !== previous.origin) {
      for (const header of [
        "authorization",
        "proxy-authorization",
        "cookie",
        "host",
      ]) {
        headers.delete(header);
      }
    }
    request = new Request(target, {
      method: becomesGet ? "GET" : request.method,
      headers,
      body: becomesGet ? null : request.body,
      signal: request.signal,
    });
  }
  return abortTest("HTTP redirect limit exceeded.");
}

export function installTestFetchGuard(): void {
  globalThis.fetch = Object.assign(guardedFetch, nativeFetch, {
    preconnect: nativeFetch.preconnect,
  });
  const NativeWebSocket = globalThis.WebSocket;
  globalThis.WebSocket = class extends NativeWebSocket {
    constructor(...args: ConstructorParameters<typeof NativeWebSocket>) {
      assertRequestTarget(URL.parse(String(args[0])));
      super(...args);
    }
  };
}

function isPublicDocumentPath(pathname: string): boolean {
  try {
    return !/(?:^|\/)(?:sign-?up|register|unsubscribe|api)(?:\/|$)/i.test(
      decodeURIComponent(pathname),
    );
  } catch {
    return false;
  }
}

/** The SEO contract reads public documents from its explicit origin. */
export function fetchSeoContractPage(path: string): Promise<Response> {
  const configured = process.env["SEO_CONTRACT_ORIGIN"];
  const origin = configured ? URL.parse(configured) : null;
  const target = origin ? URL.parse(path, origin) : null;
  if (
    !target ||
    !origin ||
    target.origin !== origin.origin ||
    !/^https?:$/.test(origin.protocol) ||
    target.username ||
    target.password ||
    !isPublicDocumentPath(target.pathname)
  ) {
    return abortTest(
      "SEO_CONTRACT_ORIGIN permits public document GET requests only.",
    );
  }
  return nativeFetch(target, {
    method: "GET",
    redirect: "manual",
    signal: AbortSignal.timeout(30_000),
  });
}
