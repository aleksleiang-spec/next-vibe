import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createInterface } from "node:readline";
import { Readable } from "node:stream";

import { expect, test } from "bun:test";

import { acquireTypecheckSlot } from "./semaphore";

const workerSource = `
  import { acquireTypecheckSlot } from ${JSON.stringify(join(import.meta.dir, "semaphore.ts"))};
  import { once } from "node:events";

  const [directory, mode] = process.argv.slice(-2);
  const release = await acquireTypecheckSlot({
    full: mode === "full",
    signal: new AbortController().signal,
    directory,
    capacity: 2,
    pollMs: 20,
    onWaiting: (running) => console.log(running)
  });
  console.log("started");
  process.stdin.resume();
  await once(process.stdin, "end");
  await release();
`;

interface RunningCheck {
  next: () => Promise<string | undefined>;
  release: () => Promise<void>;
  stop: () => Promise<void>;
}

function startCheck(
  cwd: string,
  directory: string,
  mode: "path" | "full",
): RunningCheck {
  const child = Bun.spawn(
    [process.execPath, "-e", workerSource, directory, mode],
    {
      cwd,
      stdout: "pipe",
      stderr: "inherit",
      stdin: "pipe",
    },
  );
  const output = createInterface({ input: Readable.from(child.stdout) });
  const events = output[Symbol.asyncIterator]();
  return {
    next: async (): Promise<string | undefined> => (await events.next()).value,
    release: async (): Promise<void> => {
      await child.stdin.end();
      expect(await child.exited).toBe(0);
    },
    stop: async (): Promise<void> => {
      child.kill("SIGKILL");
      await child.exited;
      output.close();
    },
  };
}

test("shares path slots across checkouts and queues later paths behind a full check", async () => {
  const root = await mkdtemp(join(tmpdir(), "vibe-check-semaphore-"));
  const firstCopy = join(root, "first");
  const secondCopy = join(root, "second");
  const directory = join(root, "shared");
  await Promise.all([mkdir(firstCopy), mkdir(secondCopy)]);
  const processes: RunningCheck[] = [];
  try {
    const first = startCheck(firstCopy, directory, "path");
    const second = startCheck(secondCopy, directory, "path");
    processes.push(first, second);
    expect(await first.next()).toBe("started");
    expect(await second.next()).toBe("started");

    const full = startCheck(firstCopy, directory, "full");
    processes.push(full);
    expect(await full.next()).toBe("2");

    const later = startCheck(secondCopy, directory, "path");
    processes.push(later);
    expect(await later.next()).toBe("2");

    await first.release();
    expect(await full.next()).toBe("1");
    expect(await later.next()).toBe("1");

    await second.release();
    expect(await full.next()).toBe("started");
    await full.release();
    let response = await later.next();
    if (response === "0") {
      response = await later.next();
    }
    expect(response).toBe("started");
    await later.release();
  } finally {
    await Promise.all(processes.map(async (process) => await process.stop()));
    await rm(root, { recursive: true, force: true });
  }
});

test("cancellation removes the queued ticket", async () => {
  const directory = await mkdtemp(join(tmpdir(), "vibe-check-semaphore-"));
  const abort = new AbortController();
  const full = {
    full: true,
    directory,
    pollMs: 20,
    signal: new AbortController().signal,
    onWaiting: (): void => undefined,
  };
  const release = await acquireTypecheckSlot(full);
  try {
    const queued = Promise.withResolvers<number>();
    const waiting = acquireTypecheckSlot({
      ...full,
      signal: abort.signal,
      onWaiting: queued.resolve,
    });
    expect(await queued.promise).toBe(1);
    abort.abort();
    await expect(waiting).rejects.toMatchObject({ name: "AbortError" });
    await release();
    const next = await acquireTypecheckSlot(full);
    await next();
  } finally {
    await release();
    await rm(directory, { recursive: true, force: true });
  }
});

test("reclaims a slot after its checker is killed", async () => {
  const root = await mkdtemp(join(tmpdir(), "vibe-check-semaphore-"));
  const directory = join(root, "shared");
  const abandoned = startCheck(root, directory, "full");
  let waiting: RunningCheck | undefined;
  try {
    expect(await abandoned.next()).toBe("started");
    waiting = startCheck(root, directory, "full");
    expect(await waiting.next()).toBe("1");
    await abandoned.stop();
    expect(await waiting.next()).toBe("started");
    await waiting.release();
  } finally {
    await Promise.all([abandoned.stop(), waiting?.stop()]);
    await rm(root, { recursive: true, force: true });
  }
});
