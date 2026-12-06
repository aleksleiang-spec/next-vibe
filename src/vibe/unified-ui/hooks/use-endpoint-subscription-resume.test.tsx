import { afterAll, beforeAll, describe, expect, it, mock } from "bun:test";
import { JSDOM } from "jsdom";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { JSX } from "react";

/**
 * Prod report 2026-12-05: switching to another chat thread while an answer
 * streams, then coming back, left the answer frozen until a page refresh.
 * Leaving the thread closes its WS channel while its cached messages stay
 * (staleTime Infinity); the new subscription started from "now", so every
 * event of the gap (deltas, stream-finished) was lost. The subscription now
 * resumes from the cursors of the one that closed, unless the cached data was
 * fetched again meanwhile.
 */

const PATH_CHANNEL = "ws-path-channel";
const USER_CHANNEL = "user/u1/ws-path-channel";
const subscribes: Array<{ channel: string; resumeFromSeq: number | undefined }> =
  [];
const cursors = new Map<string, number>();

void mock.module("../../realtime/client/client", () => ({
  subscribeToChannel: (
    channel: string,
    _event: string,
    _handler: () => void,
    _locale: string,
    _logger: EndpointLogger,
    _descriptor: undefined,
    _refreshGuestIdentity: boolean,
    resumeFromSeq?: number,
  ): (() => void) => {
    subscribes.push({ channel, resumeFromSeq });
    return (): void => undefined;
  },
  getChannelCursor: (channel: string): number | null =>
    cursors.get(channel) ?? null,
  onChannelResync: (): (() => void) => (): void => undefined,
}));
void mock.module("../../realtime/core/channel", () => ({
  buildWsChannel: (): string => PATH_CHANNEL,
  buildUserWsChannel: (): string => USER_CHANNEL,
}));

const dom = new JSDOM("<!doctype html><html><body></body></html>");

beforeAll(() => {
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    navigator: dom.window.navigator,
    HTMLElement: dom.window.HTMLElement,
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
const CACHE_KEY = "messages-thread-a";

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
      { threadId: "thread-a" },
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

function lastSubscribes(): Record<string, number | undefined> {
  return Object.fromEntries(
    subscribes.slice(-2).map((s) => [s.channel, s.resumeFromSeq]),
  );
}

describe("useEndpointSubscription resume after unmount", () => {
  it("resumes a reopened channel from the cursor the cache reached", async () => {
    const { queryClient } = await import("./store");
    queryClient.setQueryData([CACHE_KEY], { success: true, data: {} });

    const unmountFirst = await mountSubscription();
    expect(lastSubscribes()).toEqual({
      [PATH_CHANNEL]: undefined,
      [USER_CHANNEL]: undefined,
    });

    // Events up to these seqs reached the cache, then the user switched away.
    cursors.set(PATH_CHANNEL, 41);
    cursors.set(USER_CHANNEL, 42);
    await unmountFirst();
    cursors.clear();

    const unmountSecond = await mountSubscription();
    expect(lastSubscribes()).toEqual({
      [PATH_CHANNEL]: 41,
      [USER_CHANNEL]: 42,
    });

    cursors.set(USER_CHANNEL, 50);
    await unmountSecond();
    cursors.clear();

    // Fetched again while away: the fresh data already holds the gap.
    await queryClient.fetchQuery({
      queryKey: [CACHE_KEY],
      queryFn: () => Promise.resolve({ success: true, data: {} }),
      staleTime: 0,
    });
    const unmountThird = await mountSubscription();
    expect(lastSubscribes()).toEqual({
      [PATH_CHANNEL]: undefined,
      [USER_CHANNEL]: undefined,
    });
    await unmountThird();
  });
});
