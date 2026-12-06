import type { WsSubscribedFrame, WsWireMessage } from "../core/types";

type WriteStatus = "sent" | "queued" | "dropped" | "threw";

function writeFrame(
  send: (message: string) => number,
  frame:
    | WsSubscribedFrame
    | { type: "batch"; events: readonly WsWireMessage[] },
): WriteStatus {
  try {
    const result = send(JSON.stringify(frame));
    return result === 0 ? "dropped" : result < 0 ? "queued" : "sent";
  } catch {
    return "threw";
  }
}

/** Send replay events before acknowledging the cursor. Return Bun's write outcomes. */
export function writeSubscriptionReplay(
  send: (message: string) => number,
  events: readonly WsWireMessage[],
  acknowledgement: WsSubscribedFrame,
): {
  batchWrite: WriteStatus | "no-events";
  acknowledgementWrite: WriteStatus | "not-attempted";
  acknowledgementComplete: boolean | null;
} {
  const batchWrite =
    events.length > 0
      ? writeFrame(send, { type: "batch", events })
      : "no-events";
  if (batchWrite === "threw") {
    return {
      batchWrite,
      acknowledgementWrite: "not-attempted",
      acknowledgementComplete: null,
    };
  }
  // Bun buffers a queued batch in order. A dropped batch leaves a gap the
  // subscriber must refetch before treating the replay as complete.
  const complete = acknowledgement.complete && batchWrite !== "dropped";
  const acknowledgementWrite = writeFrame(send, {
    ...acknowledgement,
    complete,
  });
  return {
    batchWrite,
    acknowledgementWrite,
    acknowledgementComplete: complete,
  };
}
