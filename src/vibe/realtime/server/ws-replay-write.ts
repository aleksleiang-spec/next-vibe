import type { WsSubscribedFrame, WsWireMessage } from "../core/types";

type WriteStatus = "sent" | "queued" | "dropped" | "threw";

/**
 * Maximum replay events serialized into one WebSocket batch frame before
 * yielding to the event loop. Matches Redis replay parsing chunking so a
 * multi-thousand-event reconnect replay never stalls other sockets with one
 * synchronous JSON.stringify + ws.send (prod 2kUJ_y6gGsGEaGsz: 143 ms stall).
 */
export const REPLAY_WRITE_CHUNK = 64;

function yieldToEventLoop(): Promise<void> {
  return new Promise((resolve) => {
    setImmediate(resolve);
  });
}

function mergeBatchWriteStatus(
  current: WriteStatus | "no-events",
  next: WriteStatus,
): WriteStatus {
  if (current === "threw" || next === "threw") {
    return "threw";
  }
  if (current === "dropped" || next === "dropped") {
    return "dropped";
  }
  if (current === "queued" || next === "queued") {
    return "queued";
  }
  return "sent";
}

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

export interface WriteSubscriptionReplayOptions {
  chunkSize?: number;
  shouldContinue?: () => boolean;
  /** Drain live events buffered while chunked replay yielded between turns. */
  drainQueued?: () => readonly WsWireMessage[];
  yieldTurn?: () => Promise<void>;
}

/**
 * Send replay events in bounded event-loop-friendly chunks before
 * acknowledging the cursor. Return Bun's aggregated write outcomes.
 */
export async function writeSubscriptionReplay(
  send: (message: string) => number,
  events: readonly WsWireMessage[],
  acknowledgement: WsSubscribedFrame | (() => WsSubscribedFrame),
  options?: WriteSubscriptionReplayOptions,
): Promise<{
  batchWrite: WriteStatus | "no-events";
  acknowledgementWrite: WriteStatus | "not-attempted";
  acknowledgementComplete: boolean | null;
}> {
  const chunkSize = Math.max(1, options?.chunkSize ?? REPLAY_WRITE_CHUNK);
  const shouldContinue = options?.shouldContinue;
  const yieldTurn = options?.yieldTurn ?? yieldToEventLoop;

  let batchWrite: WriteStatus | "no-events" = "no-events";
  let chunksSent = 0;

  const sendEventsInChunks = async (
    batch: readonly WsWireMessage[],
  ): Promise<boolean> => {
    for (let offset = 0; offset < batch.length; offset += chunkSize) {
      if (chunksSent > 0) {
        await yieldTurn();
        if (shouldContinue && !shouldContinue()) {
          return false;
        }
      }
      const slice =
        offset === 0 && batch.length <= chunkSize
          ? batch
          : batch.slice(offset, offset + chunkSize);
      const status = writeFrame(send, { type: "batch", events: slice });
      chunksSent++;
      batchWrite = mergeBatchWriteStatus(batchWrite, status);
      if (status === "threw") {
        return false;
      }
    }
    return true;
  };

  if (events.length > 0) {
    const ok = await sendEventsInChunks(events);
    if (!ok) {
      return {
        batchWrite,
        acknowledgementWrite: "not-attempted",
        acknowledgementComplete: null,
      };
    }
  }

  // Drain any live events that queued while chunked replay yielded so they
  // flush in order before the subscribed acknowledgement in the same turn.
  if (options?.drainQueued) {
    for (;;) {
      const queued = options.drainQueued();
      if (queued.length === 0) {
        break;
      }
      const ok = await sendEventsInChunks(queued);
      if (!ok) {
        return {
          batchWrite,
          acknowledgementWrite: "not-attempted",
          acknowledgementComplete: null,
        };
      }
    }
  }

  if (shouldContinue && !shouldContinue()) {
    return {
      batchWrite,
      acknowledgementWrite: "not-attempted",
      acknowledgementComplete: null,
    };
  }

  const resolvedAck =
    typeof acknowledgement === "function" ? acknowledgement() : acknowledgement;
  // Bun buffers a queued batch in order. A dropped batch leaves a gap the
  // subscriber must refetch before treating the replay as complete.
  const complete = resolvedAck.complete && batchWrite !== "dropped";
  const acknowledgementWrite = writeFrame(send, {
    ...resolvedAck,
    complete,
  });
  return {
    batchWrite,
    acknowledgementWrite,
    acknowledgementComplete: complete,
  };
}
