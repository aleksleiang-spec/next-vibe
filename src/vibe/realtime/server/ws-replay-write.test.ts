import { expect, it } from "bun:test";

import type { WsSubscribedFrame, WsWireMessage } from "../core/types";
import { writeSubscriptionReplay } from "./ws-replay-write";

const acknowledgement: WsSubscribedFrame = {
  type: "subscribed",
  channel: "ws-fixture",
  cursor: 9,
  complete: true,
};

const event: WsWireMessage = {
  channel: acknowledgement.channel,
  event: "__event__",
  seq: 9,
  data: {
    endpointPath: ["replay-test"],
    endpointMethod: "GET",
    eventName: "fixture",
    responseData: undefined,
    requestData: undefined,
    urlPathParams: {},
    payload: { fixture: true },
    channel: acknowledgement.channel,
  },
};

it.each([
  { result: 0, batchWrite: "dropped", complete: false },
  { result: -1, batchWrite: "queued", complete: true },
])(
  "acknowledges a $batchWrite replay batch with complete=$complete",
  ({ result, batchWrite, complete }) => {
    const frames: string[] = [];
    const writes = writeSubscriptionReplay(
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

it("distinguishes an empty replay from a dropped frame", () => {
  const frames: string[] = [];
  const writes = writeSubscriptionReplay(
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
