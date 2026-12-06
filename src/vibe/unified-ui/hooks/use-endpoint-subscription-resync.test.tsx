/// <reference path="./jsdom.d.ts" />

import { QueryObserver } from "@tanstack/react-query";
import { afterAll, beforeAll, describe, expect, it, mock } from "bun:test";
import { JSDOM } from "jsdom";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { JSX } from "react";

/**
 * Prod report 2026-12-05 (Android Chrome): back from another tab, the answer
 * had finished on the server but the chat still showed it running. When the
 * replay gap is too old the subscription refetches; the refetch restores the
 * cache but not what the missed stream-finished did outside it (aborting
 * spinner, pending flags). Events with `replayOnResync` now run their onEvent
 * once when the fresh data shows they happened.
 */

const resyncHandlers: Array<() => void> = [];

void mock.module("../../realtime/client/client", () => ({
  subscribeToChannel: (): (() => void) => (): void => undefined,
  getChannelCursor: (): number | null => null,
  onChannelResync: (_channel: string, handler: () => void): (() => void) => {
    resyncHandlers.push(handler);
    return (): void => undefined;
  },
}));
void mock.module("../../realtime/core/channel", () => ({
  buildWsChannel: (): string => "ws-path-channel",
  buildUserWsChannel: (): string => "user/u1/ws-path-channel",
}));

const dom = new JSDOM("<!doctype html><html><body></body></html>");
// jsdom without a URL has no localStorage; the incognito cleanup reads it.
const storage = new Map<string, string>();
const localStorageStub = {
  getItem: (key: string): string | null => storage.get(key) ?? null,
  setItem: (key: string, value: string): void => {
    storage.set(key, value);
  },
  removeItem: (key: string): void => {
    storage.delete(key);
  },
};

beforeAll(() => {
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    navigator: dom.window.navigator,
    HTMLElement: dom.window.HTMLElement,
    localStorage: localStorageStub,
    IS_REACT_ACT_ENVIRONMENT: true,
  });
});

afterAll(() => {
  dom.window.close();
});

const user: JwtPayloadType = {
  isPublic: false,
  id: "u1",
  leadId: "lead-1",
  roles: [],
};
const logger: EndpointLogger = {
  isDebugEnabled: false,
  debug: () => undefined,
  info: () => undefined,
  warn: () => undefined,
  vibe: () => undefined,
  error: () => undefined,
};
const CACHE_KEY = "messages-thread-resync";
const THREAD_ID = "thread-resync";

async function mountSubscription(): Promise<() => Promise<void>> {
  const { act } = await import("react");
  const { createRoot } = await import("react-dom/client");
  const { useEndpointSubscription } = await import(
    "./use-endpoint-subscription"
  );
  const { default: messagesDefinition } = await import(
    "../../agent/chat/threads/[threadId]/messages/definition"
  );
  function Subscriber(): JSX.Element | null {
    useEndpointSubscription(
      messagesDefinition.GET,
      true,
      { threadId: THREAD_ID },
      { rootFolderId: "private" },
      logger,
      CACHE_KEY,
      user,
      "en-US",
    );
    return null;
  }
  const container = dom.window.document.createElement("div");
  const root = createRoot(container);
  await act(async () => {
    root.render(<Subscriber />);
  });
  return async (): Promise<void> => {
    await act(async () => {
      root.unmount();
    });
  };
}

async function resync(): Promise<void> {
  for (const handler of resyncHandlers) {
    handler();
  }
  // Microtask coalescing, the invalidation and the async onEvent.
  for (let i = 0; i < 20; i++) {
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
}

describe("useEndpointSubscription resync replays missed side effects", () => {
  it("clears a stuck stop state only after a fresh idle response", async () => {
    const { useAIStreamStore } = await import(
      "../../agent/ai-stream/stream/hooks/store"
    );
    const { queryClient } = await import("./store");
    const response = (streamingState: string) => ({
      success: true,
      data: { streamingState, backgroundTasks: [], messages: [] },
    });
    const store = useAIStreamStore.getState();
    const unmount = await mountSubscription();
    let streamingState = "streaming";
    let failRefetch = true;
    const observer = new QueryObserver(queryClient, {
      queryKey: [CACHE_KEY],
      queryFn: () =>
        failRefetch
          ? Promise.reject(new Error("Fixture transport failure"))
          : Promise.resolve(response(streamingState)),
      retry: false,
      staleTime: Infinity,
    });
    queryClient.setQueryData([CACHE_KEY], response("idle"));
    const stopObserving = observer.subscribe(() => undefined);
    try {
      store.setAborting(THREAD_ID, true);
      store.setPending(THREAD_ID, true);

      // The failed fetch leaves an idle response from before the run.
      await resync();
      expect(observer.getCurrentResult().isRefetchError).toBe(true);
      expect(store.isAborting(THREAD_ID)).toBe(true);
      expect(store.isPending(THREAD_ID)).toBe(true);

      failRefetch = false;
      await resync();
      expect(store.isAborting(THREAD_ID)).toBe(true);
      expect(store.isPending(THREAD_ID)).toBe(true);

      streamingState = "idle";
      await resync();
      expect(store.isAborting(THREAD_ID)).toBe(false);
      expect(store.isPending(THREAD_ID)).toBe(false);
    } finally {
      stopObserving();
      await unmount();
      queryClient.removeQueries({ queryKey: [CACHE_KEY], exact: true });
    }
  });
});
