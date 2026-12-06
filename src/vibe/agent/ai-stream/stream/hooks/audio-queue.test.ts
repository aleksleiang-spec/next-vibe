import { expect, it } from "bun:test";
import { createEndpointLogger } from "next-vibe/logger/server";

import { buildStorageFilePath } from "../../../chat/storage/storage-url";
import messagesDefinition from "../../../chat/threads/[threadId]/messages/definition";
import { SILENT_WAV_DATA_URI } from "../../../text-to-speech/audio-diagnostics";
import { getAudioQueue } from "./audio-queue";

it("uses the player unlocked during the gesture for every streamed chunk", async () => {
  const played: string[] = [];
  const players: GestureAudio[] = [];
  let gesture = true;
  class GestureAudio extends EventTarget {
    readyState = 4;
    paused = true;
    currentTime = 0;
    unlocked = false;
    constructor(public src = "") {
      super();
      players.push(this);
    }
    async play(): Promise<void> {
      if (gesture) {
        this.unlocked = true;
      }
      if (!this.unlocked) {
        return Promise.reject(
          new DOMException("Gesture required", "NotAllowedError"),
        );
      }
      this.paused = false;
      played.push(this.src);
    }
    pause(): void {
      this.paused = true;
    }
    removeAttribute(): void {
      this.src = "";
    }
    load(): void {
      // The fixture keeps an immediately playable source.
    }
  }
  const audio = Object.getOwnPropertyDescriptor(globalThis, "Audio");
  const media = Object.getOwnPropertyDescriptor(globalThis, "HTMLMediaElement");
  Object.defineProperty(globalThis, "Audio", {
    configurable: true,
    value: GestureAudio,
  });
  Object.defineProperty(globalThis, "HTMLMediaElement", {
    configurable: true,
    value: { HAVE_ENOUGH_DATA: 4, HAVE_NOTHING: 0 },
  });
  const logger = createEndpointLogger(false, "en-US");
  const queue = getAudioQueue(logger);
  const threadId = crypto.randomUUID();
  try {
    queue.primeForGesture();
    queue.stop();
    gesture = false;
    const pcm = buildStorageFilePath("fixture-thread", "voice-reply.pcm");
    queue.enqueueForThread(
      threadId,
      "data:audio/mpeg;base64,YQ==",
      0,
      logger,
    );
    queue.enqueueForThread(threadId, pcm, 1, logger);
    queue.discardThread("unrelated-thread");
    players[0]?.dispatchEvent(new Event("ended"));
    await Promise.resolve();
    expect(players).toHaveLength(1);
    expect(played).toEqual([
      SILENT_WAV_DATA_URI,
      "data:audio/mpeg;base64,YQ==",
      `${pcm}?audioPreview=wav`,
    ]);
    const onDelete = messagesDefinition.GET.events?.["thread-deleted"]?.onEvent;
    expect(onDelete).toBeDefined();
    if (onDelete) {
      await Reflect.apply(onDelete, undefined, [
        {
          urlPathParams: { threadId },
          requestData: {},
          responseData: {},
          logger,
        },
      ]);
    }
    expect(players[0]?.paused).toBe(true);
    expect(players[0]?.src).toBe("");
    queue.enqueueForThread(threadId, pcm, 2, logger);
    expect(played).toHaveLength(3);
    queue.enqueueForThread(
      "next-thread",
      "data:audio/mpeg;base64,Yg==",
      0,
      logger,
    );
    expect(played.at(-1)).toBe("data:audio/mpeg;base64,Yg==");
  } finally {
    queue.stop();
    if (audio) Object.defineProperty(globalThis, "Audio", audio);
    else Reflect.deleteProperty(globalThis, "Audio");
    if (media) Object.defineProperty(globalThis, "HTMLMediaElement", media);
    else Reflect.deleteProperty(globalThis, "HTMLMediaElement");
  }
});
