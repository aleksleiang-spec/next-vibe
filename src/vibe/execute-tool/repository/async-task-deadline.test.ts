import { expect, it, jest, mock } from "bun:test";

import { runWithAsyncTaskDeadline } from "./async-task-deadline";

it("aborts the handler at the deadline and preserves the completion signal", async () => {
  jest.useFakeTimers();
  try {
    const task = new AbortController();
    const onAbort = mock<(matchesReason: boolean) => void>(() => undefined);
    const reason = new Error("task timeout");
    const result = runWithAsyncTaskDeadline(
      (signal) =>
        new Promise<string>((resolve) => {
          signal.addEventListener("abort", () => {
            onAbort(signal.reason === reason);
            resolve("late handler output");
          });
        }),
      task.signal,
      300_000,
      reason,
    );
    jest.advanceTimersByTime(299_999);
    expect(onAbort).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1);
    expect(await result).toEqual({ timedOut: true });
    expect(onAbort).toHaveBeenCalledTimes(1);
    expect(onAbort).toHaveBeenCalledWith(true);
    expect(task.signal.aborted).toBe(false);
  } finally {
    jest.useRealTimers();
  }
});

it("returns the original result and clears the deadline after success", async () => {
  jest.useFakeTimers();
  try {
    const task = new AbortController();
    const onAbort = mock(() => undefined);
    const result = await runWithAsyncTaskDeadline(
      async (signal) => {
        signal.addEventListener("abort", onAbort);
        return "ready";
      },
      task.signal,
      300_000,
      new Error("task timeout"),
    );
    expect(result).toEqual({ timedOut: false, result: "ready" });
    jest.advanceTimersByTime(300_001);
    expect(onAbort).not.toHaveBeenCalled();
  } finally {
    jest.useRealTimers();
  }
});

it.each([0, 300_000])(
  "passes watchdog cancellation through with a %d ms deadline",
  async (maxMs) => {
    const task = new AbortController();
    const result = runWithAsyncTaskDeadline(
      (signal) =>
        new Promise<string>((resolve) => {
          signal.addEventListener("abort", () => resolve("stopped"));
        }),
      task.signal,
      maxMs,
      new Error("task timeout"),
    );
    task.abort();
    expect(await result).toEqual({ timedOut: false, result: "stopped" });
  },
);
