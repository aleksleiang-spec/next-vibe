/**
 * A timed-out handler must stop using the task's resources. Its completion
 * path still needs the task signal to deliver the failure and revive waiters.
 */
export async function runWithAsyncTaskDeadline<T>(
  run: (signal: AbortSignal) => Promise<T>,
  taskSignal: AbortSignal,
  maxMs: number,
  timeoutError: Error,
): Promise<{ timedOut: false; result: T } | { timedOut: true }> {
  if (maxMs === 0) {
    return { timedOut: false, result: await run(taskSignal) };
  }

  const handlerAbort = new AbortController();
  const handlerSignal = AbortSignal.any([taskSignal, handlerAbort.signal]);
  const timedOut = Symbol("async-task-deadline");
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<typeof timedOut>((resolve) => {
    timer = setTimeout(() => resolve(timedOut), maxMs);
  });
  try {
    const result = await Promise.race([run(handlerSignal), deadline]);
    if (result === timedOut) {
      handlerAbort.abort(timeoutError);
      return { timedOut: true };
    }
    return { timedOut: false, result };
  } finally {
    clearTimeout(timer);
  }
}
