/**
 * Stop waiting for the next chunk as soon as the stream is aborted. Web Streams
 * resolve pending reads when cancelled, even if the upstream cancel hook is
 * still waiting on a provider or the SDK's retained replay branch.
 */
export function openCancellableStreamReader<Part>(
  stream: ReadableStream<Part>,
  signal: AbortSignal,
  onCancelError: (error: Error) => void,
): {
  read: () => Promise<
    { done: true; value: undefined } | { done: false; value: Part }
  >;
  close: () => void;
} {
  const reader = stream.getReader();
  let finished = false;
  const cancel = (): void => {
    if (finished) {
      return;
    }
    finished = true;
    const reason = signal.aborted ? signal.reason : undefined;
    void reader.cancel(reason).catch(onCancelError);
  };
  signal.addEventListener("abort", cancel, { once: true });
  if (signal.aborted) {
    cancel();
  }
  return {
    read: async () => {
      try {
        const part = await reader.read();
        if (part.done) {
          finished = true;
          return { done: true, value: undefined };
        }
        return { done: false, value: part.value };
      } catch (error) {
        finished = true;
        return Promise.reject(error);
      }
    },
    close: () => {
      signal.removeEventListener("abort", cancel);
      cancel();
      reader.releaseLock();
    },
  };
}
