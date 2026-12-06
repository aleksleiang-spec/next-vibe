import { afterEach, beforeEach, describe, expect, it } from "bun:test";

import { fingerprintFromEvidence } from "../../../logger/fingerprint-evidence";
import {
  isClientOperationalOutcome,
  OperationalOutcome,
} from "../../../logger/operational-outcomes";
import type { EndpointLogger, LoggerMetadata } from "../../../logger/types";
import {
  classifyWebStorageEnvironment,
  createIndexedDbBackend,
  createLargeStorage,
  getLocalItem,
  isIndexedDbServerLostError,
  type LargeStoreBackend,
  type LargeStoreResult,
  removeLocalItem,
  resetQuotaOverflowForTests,
  resetWebStorageFallbackForTests,
  setIndexedDbBackendForTests,
  setLocalItem,
  type WebStorageEnvironment,
} from "./storage";

interface LoggedCall {
  level: "error" | "warn";
  message: string;
  context: LoggerMetadata;
}

function createCapturingLogger(calls: LoggedCall[]): EndpointLogger {
  return {
    info: () => undefined,
    vibe: () => undefined,
    debug: () => undefined,
    isDebugEnabled: false,
    error: (message, context) => {
      calls.push({ level: "error", message, context });
    },
    warn: (message, context) => {
      calls.push({ level: "warn", message, context });
    },
  };
}

/** Web Storage stand-in with an optional character quota. */
class FakeLocalStorage {
  readonly items = new Map<string, string>();
  constructor(private readonly quotaChars = Number.POSITIVE_INFINITY) {}
  get length(): number {
    return this.items.size;
  }
  key(index: number): string | null {
    return [...this.items.keys()][index] ?? null;
  }
  getItem(key: string): string | null {
    return this.items.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    let used = key.length + value.length;
    for (const [k, v] of this.items) {
      if (k !== key) {
        used += k.length + v.length;
      }
    }
    if (used > this.quotaChars) {
      const error = new Error("The quota has been exceeded.");
      error.name = "QuotaExceededError";
      // oxlint-disable-next-line no-restricted-syntax -- mimics DOMException from localStorage.setItem
      throw error;
    }
    this.items.set(key, value);
  }
  removeItem(key: string): void {
    this.items.delete(key);
  }
}

const ok = <T>(value: T): Promise<LargeStoreResult<T>> =>
  Promise.resolve({ ok: true, value });

function createMemoryBackend(failPut = false): {
  backend: LargeStoreBackend;
  data: Map<string, string>;
} {
  const data = new Map<string, string>();
  return {
    data,
    backend: {
      get: (key) => ok(data.get(key) ?? null),
      put: (key, value) => {
        if (failPut) {
          return Promise.resolve({
            ok: false,
            error: "QuotaExceededError",
            stage: "transaction-abort",
          });
        }
        data.set(key, value);
        return ok(true);
      },
      delete: (key) => {
        data.delete(key);
        return ok(true);
      },
      usage: () =>
        Promise.resolve({ originUsageBytes: 1, originQuotaBytes: 2 }),
    },
  };
}

function installLocalStorage(fake: FakeLocalStorage | undefined | null): void {
  Object.defineProperty(globalThis, "localStorage", {
    value: fake,
    configurable: true,
    writable: true,
  });
}

describe("largeStorage (IndexedDB with localStorage migration)", () => {
  let calls: LoggedCall[];
  let logger: EndpointLogger;

  beforeEach(() => {
    calls = [];
    logger = createCapturingLogger(calls);
  });

  afterEach(() => {
    installLocalStorage(undefined);
  });

  it("stores values bigger than the localStorage quota in the backend", async () => {
    const local = new FakeLocalStorage(1000);
    installLocalStorage(local);
    const { backend, data } = createMemoryBackend();
    const store = createLargeStorage(() => backend);

    const big = "x".repeat(10_000);
    await store.setItem("incognito_messages", big, logger);

    expect(data.get("incognito_messages")).toBe(big);
    expect(local.items.has("incognito_messages")).toBe(false);
    expect(await store.getItem("incognito_messages", logger)).toBe(big);
    expect(calls).toEqual([]);
  });

  it("reads a legacy localStorage value and moves it to the backend", async () => {
    const local = new FakeLocalStorage();
    local.items.set("chat-draft:abc-attachments", "[legacy]");
    installLocalStorage(local);
    const { backend, data } = createMemoryBackend();
    const store = createLargeStorage(() => backend);

    expect(await store.getItem("chat-draft:abc-attachments", logger)).toBe(
      "[legacy]",
    );
    expect(data.get("chat-draft:abc-attachments")).toBe("[legacy]");
    expect(local.items.has("chat-draft:abc-attachments")).toBe(false);
    expect(calls).toEqual([]);
  });

  it("keeps the legacy value readable and reports when the move fails", async () => {
    const local = new FakeLocalStorage();
    local.items.set("incognito_messages", "{}");
    installLocalStorage(local);
    const { backend } = createMemoryBackend(true);
    const store = createLargeStorage(() => backend);

    expect(await store.getItem("incognito_messages", logger)).toBe("{}");
    expect(local.items.get("incognito_messages")).toBe("{}");
    expect(calls).toHaveLength(1);
    // Nothing is lost (still readable from localStorage), so it is a warning
    expect(calls[0]?.level).toBe("warn");
    expect(calls[0]?.message).toBe("[storage] indexedDB.migrate failed");
  });

  it("reports a failed backend write as an error with usage context", async () => {
    installLocalStorage(new FakeLocalStorage());
    const { backend } = createMemoryBackend(true);
    const store = createLargeStorage(() => backend);

    await store.setItem("incognito_messages", "{}", logger);

    expect(calls).toHaveLength(1);
    expect(calls[0]?.level).toBe("error");
    expect(calls[0]?.message).toBe("[storage] indexedDB.set failed");
    expect(calls[0]?.context).toMatchObject({
      key: "incognito_messages",
      valueLength: 2,
      originQuotaBytes: 2,
      indexedDbStage: "transaction-abort",
    });
  });

  it("reports the request error before the transaction receives it", async () => {
    const open = new EventTarget();
    const request = new EventTarget();
    const transaction = new EventTarget();
    Object.assign(transaction, {
      error: null,
      objectStore: () => ({
        put: (): EventTarget => {
          queueMicrotask(() => {
            request.dispatchEvent(new Event("error"));
            transaction.dispatchEvent(new Event("error"));
          });
          return request;
        },
      }),
    });
    Object.assign(request, {
      error: new DOMException("Write refused", "QuotaExceededError"),
    });
    Object.assign(open, {
      result: Object.assign(new EventTarget(), {
        objectStoreNames: { contains: () => true },
        transaction: () => transaction,
      }),
    });
    const original = Object.getOwnPropertyDescriptor(globalThis, "indexedDB");
    Object.defineProperty(globalThis, "indexedDB", {
      configurable: true,
      value: {
        open: () => {
          queueMicrotask(() => open.dispatchEvent(new Event("success")));
          return open;
        },
      },
    });
    try {
      const backend = createIndexedDbBackend();
      const store = createLargeStorage(() => backend);
      await store.setItem("incognito_messages", "{}", logger);
      expect(calls).toHaveLength(1);
      expect(calls[0]?.context).toMatchObject({
        errorName: "QuotaExceededError",
        errorMessage: "Write refused",
        indexedDbStage: "write-request",
      });
    } finally {
      if (original) {
        Object.defineProperty(globalThis, "indexedDB", original);
      } else {
        Reflect.deleteProperty(globalThis, "indexedDB");
      }
    }
  });

  it("reports a commit abort with the request and database lifecycle evidence", async () => {
    const request = new EventTarget();
    const transaction = Object.assign(new EventTarget(), {
      error: new DOMException("Internal error committing transaction.", "UnknownError"),
      durability: "default",
      objectStore: () => ({
        put: (): EventTarget => {
          queueMicrotask(() => {
            request.dispatchEvent(new Event("success"));
            transaction.dispatchEvent(new Event("abort"));
          });
          return request;
        },
      }),
    });
    const open = Object.assign(new EventTarget(), {
      result: Object.assign(new EventTarget(), {
        version: 3,
        objectStoreNames: { contains: () => true },
        transaction: () => transaction,
      }),
    });
    const original = Object.getOwnPropertyDescriptor(globalThis, "indexedDB");
    Object.defineProperty(globalThis, "indexedDB", {
      configurable: true,
      value: {
        open: () => {
          queueMicrotask(() => open.dispatchEvent(new Event("success")));
          return open;
        },
      },
    });
    try {
      const backend = createIndexedDbBackend();
      const store = createLargeStorage(() => backend);
      await store.setItem("incognito_messages", "fixture", logger);
      expect(calls[0]?.context).toMatchObject({
        indexedDbStage: "transaction-abort",
        indexedDbRequestSucceeded: true,
        indexedDbDurability: "default",
        indexedDbConnectionAgeMs: expect.any(Number),
        indexedDbConnectionState: "open",
        indexedDbVersion: 3,
      });
    } finally {
      if (original) {
        Object.defineProperty(globalThis, "indexedDB", original);
      } else {
        Reflect.deleteProperty(globalThis, "indexedDB");
      }
    }
  });

  it.each([true, false])(
    "shares one retry after IndexedDB's internal open error (recovers: %s)",
    async (recovered) => {
      installLocalStorage(new FakeLocalStorage());
      let openCalls = 0;
      let readCalls = 0;
      const database = Object.assign(new EventTarget(), {
        objectStoreNames: { contains: () => true },
        transaction: () => ({
          objectStore: (): { get: () => EventTarget } => ({
            get: (): EventTarget => {
              readCalls += 1;
              const request = Object.assign(new EventTarget(), {
                result: "[saved]",
              });
              queueMicrotask(() => request.dispatchEvent(new Event("success")));
              return request;
            },
          }),
        }),
      });
      const original = Object.getOwnPropertyDescriptor(globalThis, "indexedDB");
      Object.defineProperty(globalThis, "indexedDB", {
        configurable: true,
        value: {
          open: () => {
            openCalls += 1;
            const failed = openCalls === 1 || !recovered;
            const request = Object.assign(new EventTarget(), {
              error: failed
                ? new DOMException("Internal error.", "UnknownError")
                : null,
              result: database,
            });
            queueMicrotask(() =>
              request.dispatchEvent(new Event(failed ? "error" : "success")),
            );
            return request;
          },
        },
      });
      try {
        const backend = createIndexedDbBackend();
        const store = createLargeStorage(() => backend);
        const values = await Promise.all([
          store.getItem("incognito_messages", logger),
          store.getItem("incognito_threads", logger),
        ]);
        expect(openCalls).toBe(2);
        if (recovered) {
          expect(values).toEqual(["[saved]", "[saved]"]);
          expect(readCalls).toBe(2);
          expect(calls).toEqual([]);
        } else {
          expect(values).toEqual([null, null]);
          expect(readCalls).toBe(0);
          expect(calls).toHaveLength(2);
          for (const call of calls) {
            expect(call.context).toMatchObject({
              errorName: "UnknownError",
              indexedDbStage: "open-request",
              indexedDbOpenRetried: true,
            });
          }
        }
      } finally {
        if (original) {
          Object.defineProperty(globalThis, "indexedDB", original);
        } else {
          Reflect.deleteProperty(globalThis, "indexedDB");
        }
      }
    },
  );

  it("backs off open retries when Safari loses its IndexedDB server connection", async () => {
    installLocalStorage(new FakeLocalStorage());
    expect(
      isIndexedDbServerLostError(
        new DOMException(
          "Connection to Indexed Database server lost. Refresh the page to try again",
          "UnknownError",
        ),
      ),
    ).toBe(true);
    expect(
      isIndexedDbServerLostError(
        new DOMException("Internal error.", "UnknownError"),
      ),
    ).toBe(false);
    expect(
      isIndexedDbServerLostError(
        new DOMException(
          "Connection to Indexed Database server lost.",
          "QuotaExceededError",
        ),
      ),
    ).toBe(false);

    let openCalls = 0;
    const database = Object.assign(new EventTarget(), {
      objectStoreNames: { contains: () => true },
      version: 1,
      close: () => undefined,
      transaction: () => ({
        objectStore: (): { get: () => EventTarget } => ({
          get: (): EventTarget => {
            const request = Object.assign(new EventTarget(), {
              result: "[recovered-folders]",
            });
            queueMicrotask(() => request.dispatchEvent(new Event("success")));
            return request;
          },
        }),
      }),
    });
    const original = Object.getOwnPropertyDescriptor(globalThis, "indexedDB");
    Object.defineProperty(globalThis, "indexedDB", {
      configurable: true,
      value: {
        open: () => {
          openCalls += 1;
          const failed = openCalls < 3;
          const request = Object.assign(new EventTarget(), {
            error: failed
              ? new DOMException(
                  "Connection to Indexed Database server lost. Refresh the page to try again",
                  "UnknownError",
                )
              : null,
            result: database,
          });
          queueMicrotask(() =>
            request.dispatchEvent(new Event(failed ? "error" : "success")),
          );
          return request;
        },
      },
    });
    try {
      const backend = createIndexedDbBackend({
        serverLostRetryDelaysMs: [10, 15],
      });
      const store = createLargeStorage(() => backend);
      const startedAt = Date.now();
      const value = await store.getItem("incognito_folders", logger);
      expect(Date.now() - startedAt).toBeGreaterThanOrEqual(20);
      expect(openCalls).toBe(3);
      expect(value).toBe("[recovered-folders]");
      expect(calls).toEqual([]);
    } finally {
      if (original) {
        Object.defineProperty(globalThis, "indexedDB", original);
      } else {
        Reflect.deleteProperty(globalThis, "indexedDB");
      }
    }
  });

  it("reports an IndexedDB open failure on reads and keeps legacy data readable", async () => {
    const local = new FakeLocalStorage();
    local.items.set("incognito_messages", "[legacy]");
    installLocalStorage(local);
    const { backend } = createMemoryBackend();
    backend.get = (): ReturnType<LargeStoreBackend["get"]> =>
      Promise.resolve({
        ok: false,
        error: "QuotaExceededError",
        stage: "open-request",
      });
    const store = createLargeStorage(() => backend);

    expect(await store.getItem("incognito_messages", logger)).toBe("[legacy]");
    expect(calls[0]?.context).toMatchObject({
      quotaExceeded: true,
      originUsageBytes: 1,
      originQuotaBytes: 2,
      indexedDbStage: "open-request",
      fallbackValueFound: true,
    });
    expect(await store.getItem("incognito_threads", logger)).toBeNull();
    expect(calls[1]?.context).toMatchObject({
      indexedDbStage: "open-request",
      fallbackValueFound: false,
    });
  });

  it("recovers an inactive read transaction without losing the stored value", async () => {
    installLocalStorage(new FakeLocalStorage());
    const { backend, data } = createMemoryBackend();
    data.set("incognito_threads", "[saved]");
    const read = backend.get;
    let attempts = 0;
    backend.get = async (key): ReturnType<LargeStoreBackend["get"]> => {
      attempts++;
      return attempts === 1
        ? {
            ok: false,
            error:
              "Attempt to get a record from database without an in-progress transaction",
            stage: "read-request",
          }
        : read(key);
    };
    const store = createLargeStorage(() => backend);
    expect(await store.getItem("incognito_threads", logger)).toBe("[saved]");
    expect(attempts).toBe(2);
    expect(calls).toHaveLength(0);
  });

  it("removes the key from both stores", async () => {
    const local = new FakeLocalStorage();
    local.items.set("k", "old");
    installLocalStorage(local);
    const { backend, data } = createMemoryBackend();
    data.set("k", "new");
    const store = createLargeStorage(() => backend);

    await store.removeItem("k", logger);

    expect(data.has("k")).toBe(false);
    expect(local.items.has("k")).toBe(false);
  });

  it("verifies an interrupted draft deletion without erasing a newer attachment", async () => {
    const key = "chat-draft:fixture-attachments";
    const local = new FakeLocalStorage();
    installLocalStorage(local);
    const { backend, data } = createMemoryBackend();
    const outcomes: string[] = [];
    logger.info = (message) => {
      outcomes.push(message);
    };
    const store = createLargeStorage(() => backend);
    let removes = 0;
    backend.delete = async () => {
      removes++;
      return {
        ok: false,
        stage: "write-request",
        error: new DOMException(
          "Attempt to delete a record without an in-progress transaction",
          "UnknownError",
        ),
      };
    };

    await store.removeItem(key, logger);
    expect(outcomes).toEqual([OperationalOutcome.INDEXED_DB_REMOVE_VERIFIED]);
    expect(isClientOperationalOutcome(outcomes[0] ?? "")).toBe(true);
    expect(calls).toEqual([]);

    data.set(key, "[new attachments]");
    await store.removeItem(key, logger);
    expect(data.get(key)).toBe("[new attachments]");
    expect(removes).toBe(2);
    expect(outcomes).toHaveLength(1);
    expect(calls).toHaveLength(1);
    expect(calls[0]).toMatchObject({
      level: "warn",
      message: "[storage] indexedDB.remove failed",
      context: {
        indexedDbStage: "write-request",
        indexedDbRemoveVerification: "present",
      },
    });

    backend.get = async () => ({
      ok: false,
      stage: "read-request",
      error: new DOMException("Database closed", "InvalidStateError"),
    });
    await store.removeItem(key, logger);
    expect(outcomes).toHaveLength(1);
    expect(calls[1]?.context).toMatchObject({
      indexedDbRemoveVerification: "unavailable",
      errorName: "UnknownError",
    });
  });

  it("falls back to localStorage where IndexedDB is unavailable", async () => {
    const local = new FakeLocalStorage();
    installLocalStorage(local);
    const store = createLargeStorage(() => null);

    await store.setItem("k", "v", logger);
    expect(local.items.get("k")).toBe("v");
    expect(await store.getItem("k", logger)).toBe("v");
  });
});

describe("setLocalItem quota failure", () => {
  afterEach(() => {
    installLocalStorage(undefined);
    resetQuotaOverflowForTests();
    setIndexedDbBackendForTests(undefined);
  });

  it("reports once per key, keeps the value in memory, stops retrying", async () => {
    const local = new FakeLocalStorage(100);
    local.items.set("hog", "y".repeat(90));
    installLocalStorage(local);
    setIndexedDbBackendForTests(null);
    const calls: LoggedCall[] = [];
    const logger = createCapturingLogger(calls);

    setLocalItem("draft", "z".repeat(50), logger);
    setLocalItem("draft", "z".repeat(51), logger);
    setLocalItem("draft", "z".repeat(52), logger);
    await Promise.resolve();
    await Promise.resolve();

    // The page keeps working with the latest value
    expect(getLocalItem("draft", logger)).toBe("z".repeat(52));
    expect(local.items.has("draft")).toBe(false);
    expect(calls).toHaveLength(1);
    expect(calls[0]?.level).toBe("error");
    expect(calls[0]?.message).toBe("[storage] localStorage.set failed");
    expect(calls[0]?.context).toMatchObject({
      key: "draft",
      valueLength: 50,
      quotaExceeded: true,
      usedChars: 93,
      keyCount: 1,
      largestKey: "hog",
      largestChars: 93,
      fallback: "memory",
      recoveredAfterCleanup: false,
    });
  });

  it("moves a stale large value to IndexedDB and restores the overflowed write", async () => {
    const local = new FakeLocalStorage(100);
    local.items.set("incognito_messages", "m".repeat(90));
    installLocalStorage(local);
    const { backend, data } = createMemoryBackend();
    setIndexedDbBackendForTests(backend);
    const calls: LoggedCall[] = [];
    const logger = createCapturingLogger(calls);

    setLocalItem("chat-draft:new", "hello there", logger);
    for (let i = 0; i < 10; i++) {
      await Promise.resolve();
    }

    expect(data.get("incognito_messages")).toBe("m".repeat(90));
    expect(local.items.has("incognito_messages")).toBe(false);
    expect(local.items.get("chat-draft:new")).toBe("hello there");
    expect(calls).toHaveLength(1);
    expect(calls[0]?.context).toMatchObject({
      key: "chat-draft:new",
      largestKey: "incognito_messages",
      recoveredAfterCleanup: true,
    });
  });
});

const ALOHA_ANDROID_WEBVIEW =
  "Mozilla/5.0 (Linux; Android 11; 21121119SG Build/RP1A.200720.011; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/151.0.7922.199 Mobile Safari/537.36 AlohaLite/1.7.3 AlohaBrowser/4.1.4";

function installUserAgent(userAgent: string | undefined): void {
  Object.defineProperty(globalThis, "navigator", {
    value:
      userAgent === undefined ? undefined : { userAgent, cookieEnabled: true },
    configurable: true,
    writable: true,
  });
}

describe("localStorage disabled by the browser (null, Android WebView)", () => {
  const realNavigator = globalThis.navigator;
  afterEach(() => {
    installLocalStorage(undefined);
    resetWebStorageFallbackForTests();
    Object.defineProperty(globalThis, "navigator", {
      value: realNavigator,
      configurable: true,
      writable: true,
    });
  });

  it("reports once per page and keeps values in memory for the page view", () => {
    installLocalStorage(null);
    installUserAgent(ALOHA_ANDROID_WEBVIEW);
    const calls: LoggedCall[] = [];
    const logger = createCapturingLogger(calls);

    expect(getLocalItem("theme_v2", logger)).toBeNull();
    setLocalItem("locale", "en-GLOBAL", logger);
    setLocalItem("chat-draft:incognito:new", "hello", logger);
    expect(getLocalItem("locale", logger)).toBe("en-GLOBAL");
    removeLocalItem("locale", logger);
    expect(getLocalItem("locale", logger)).toBeNull();
    expect(getLocalItem("chat-draft:incognito:new", logger)).toBe("hello");

    expect(calls).toHaveLength(1);
    expect(calls[0]?.level).toBe("error");
    expect(calls[0]?.message).toBe(
      "[storage] localStorage disabled by the browser (android-webview), using in-memory storage for this page",
    );
    expect(calls[0]?.context).toMatchObject({
      key: "theme_v2",
      operation: "open",
      disabled: true,
      uaFamily: "android-webview",
      disabledAreas: "localStorage",
      errorName: "UnknownError",
    });
  });

  it("groups one environment into one row across routes and first keys", () => {
    const sample = (route: string, key: string): string | undefined => {
      installLocalStorage(null);
      installUserAgent(ALOHA_ANDROID_WEBVIEW);
      const calls: LoggedCall[] = [];
      getLocalItem(key, createCapturingLogger(calls));
      resetWebStorageFallbackForTests();
      const call = calls[0];
      if (!call) {
        return undefined;
      }
      return fingerprintFromEvidence("error", null, `[client] ${call.message}`, [
        { locale: "en-GLOBAL" },
        call.context,
        { route, userAgent: ALOHA_ANDROID_WEBVIEW },
      ]);
    };
    const first = sample("/en-GLOBAL/story", "theme_v2");
    expect(first).toBeDefined();
    expect(sample("/de-DE/threads/private/new", "locale")).toBe(first);

    installUserAgent(
      "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 350.0.0.0",
    );
    installLocalStorage(null);
    const calls: LoggedCall[] = [];
    getLocalItem("theme_v2", createCapturingLogger(calls));
    expect(calls[0]?.message).toContain("(instagram-webview)");
    const instagram = fingerprintFromEvidence(
      "error",
      null,
      `[client] ${calls[0]?.message ?? ""}`,
      [calls[0]?.context ?? null],
    );
    expect(instagram).toBeDefined();
    expect(instagram).not.toBe(first);
  });

  it("still uses real storage when it works", () => {
    const local = new FakeLocalStorage();
    installLocalStorage(local);
    const calls: LoggedCall[] = [];

    setLocalItem("k", "v", createCapturingLogger(calls));

    expect(local.items.get("k")).toBe("v");
    expect(calls).toHaveLength(0);
  });
});

const ENVIRONMENT_CASES: readonly (readonly [string, WebStorageEnvironment])[] =
  [
    [ALOHA_ANDROID_WEBVIEW, "android-webview"],
    [
      "Mozilla/5.0 (Linux; Android 14; Pixel 8 Build/AP2A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/150.0.0.0 Mobile Safari/537.36 Instagram 350.0.0.0 Android",
      "instagram-webview",
    ],
    [
      "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/FBIOS;FBAV/480.0]",
      "facebook-webview",
    ],
    [
      "Mozilla/5.0 (Linux; Android 13; SM-A536B; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/150.0 Mobile Safari/537.36 musical_ly_2023",
      "tiktok-webview",
    ],
    [
      "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148",
      "ios-webview",
    ],
    [
      "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1",
      "safari",
    ],
    [
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
      "chromium",
    ],
    [
      "Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0",
      "firefox",
    ],
  ];

describe("classifyWebStorageEnvironment", () => {
  it.each(ENVIRONMENT_CASES)("classifies %s", (userAgent, expected) => {
    expect(classifyWebStorageEnvironment(userAgent)).toBe(expected);
  });

  it("returns unknown without a user agent", () => {
    expect(classifyWebStorageEnvironment(null)).toBe("unknown");
  });
});
