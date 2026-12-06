import { expect, it } from "bun:test";

import type { WsSubscribedFrame, WsWireMessage } from "../core/types";
import { writeSubscriptionReplay } from "./ws-replay-write";

const acknowledgement: WsSubscribedFrame = {
  type: "subscribed",
  channel: "ws-fixture",
  cursor: 9,
  complete: true,
};

function makeEvent(seq: number): WsWireMessage {
  return {
    channel: acknowledgement.channel,
    event: "__event__",
    seq,
    data: {
      endpointPath: ["replay-test"],
      endpointMethod: "GET",
      eventName: "fixture",
      responseData: undefined,
      requestData: undefined,
      urlPathParams: {},
      payload: { fixture: true, seq },
      channel: acknowledgement.channel,
    },
  };
}

const event = makeEvent(9);

it.each([
  { result: 0, batchWrite: "dropped", complete: false },
  { result: -1, batchWrite: "queued", complete: true },
])(
  "acknowledges a $batchWrite replay batch with complete=$complete",
  async ({ result, batchWrite, complete }) => {
    const frames: string[] = [];
    const writes = await writeSubscriptionReplay(
      (frame) => {
        frames.push(frame);
        return frames.length === 1 ? result : -1;
      },
      [event],
      acknowledgement,
    );
    expect(frames).toEqual([
      JSON.stringify({ type: "batch", events: [event] }),
      JSON.stringify({ ...acknowledgement, complete }),
    ]);
    expect(writes).toEqual({
      batchWrite,
      acknowledgementWrite: "queued",
      acknowledgementComplete: complete,
    });
  },
);

it("distinguishes an empty replay from a dropped frame", async () => {
  const frames: string[] = [];
  const writes = await writeSubscriptionReplay(
    (frame) => {
      frames.push(frame);
      return 32;
    },
    [],
    acknowledgement,
  );
  expect(frames).toEqual([JSON.stringify(acknowledgement)]);
  expect(writes).toEqual({
    batchWrite: "no-events",
    acknowledgementWrite: "sent",
    acknowledgementComplete: true,
  });
});

it("chunks large replays across event-loop turns and flushes live events before subscribed ack", async () => {
  const frames: string[] = [];
  let yields = 0;
  let lastCursor = 5;
  const liveQueue: WsWireMessage[] = [];
  const replayEvents = [makeEvent(1), makeEvent(2), makeEvent(3), makeEvent(4), makeEvent(5)];

  const writes = await writeSubscriptionReplay(
    (frame) => {
      frames.push(frame);
      return frame.length;
    },
    replayEvents,
    () => ({
      type: "subscribed",
      channel: acknowledgement.channel,
      cursor: lastCursor,
      complete: true,
    }),
    {
      chunkSize: 2,
      yieldTurn: async () => {
        yields++;
        if (yields === 1) {
          liveQueue.push(makeEvent(6));
        }
        await Promise.resolve();
      },
      drainQueued: () => {
        const drained = liveQueue.splice(0, liveQueue.length);
        for (const item of drained) {
          lastCursor = Math.max(lastCursor, item.seq);
        }
        return drained;
      },
    },
  );

  expect(yields).toBe(3);
  expect(frames).toEqual([
    JSON.stringify({ type: "batch", events: [replayEvents[0], replayEvents[1]] }),
    JSON.stringify({ type: "batch", events: [replayEvents[2], replayEvents[3]] }),
    JSON.stringify({ type: "batch", events: [replayEvents[4]] }),
    JSON.stringify({ type: "batch", events: [makeEvent(6)] }),
    JSON.stringify({
      type: "subscribed",
      channel: acknowledgement.channel,
      cursor: 6,
      complete: true,
    }),
  ]);
  expect(writes).toEqual({
    batchWrite: "sent",
    acknowledgementWrite: "sent",
    acknowledgementComplete: true,
  });
});

it("marks replay incomplete when any chunk is dropped and aborts if unsubscribed mid-yield", async () => {
  const droppedFrames: string[] = [];
  const droppedWrites = await writeSubscriptionReplay(
    (frame) => {
      droppedFrames.push(frame);
      return droppedFrames.length === 2 ? 0 : frame.length;
    },
    [makeEvent(1), makeEvent(2), makeEvent(3)],
    acknowledgement,
    { chunkSize: 2, yieldTurn: async () => Promise.resolve() },
  );
  expect(droppedWrites).toEqual({
    batchWrite: "dropped",
    acknowledgementWrite: "sent",
    acknowledgementComplete: false,
  });

  let subscribed = true;
  const abortedFrames: string[] = [];
  const abortedWrites = await writeSubscriptionReplay(
    (frame) => {
      abortedFrames.push(frame);
      return frame.length;
    },
    [makeEvent(1), makeEvent(2), makeEvent(3)],
    acknowledgement,
    {
      chunkSize: 2,
      shouldContinue: () => subscribed,
      yieldTurn: async () => {
        subscribed = false;
        await Promise.resolve();
      },
    },
  );
  expect(abortedFrames).toHaveLength(1);
  expect(abortedWrites).toEqual({
    batchWrite: "sent",
    acknowledgementWrite: "not-attempted",
    acknowledgementComplete: null,
  });
});
