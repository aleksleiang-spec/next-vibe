import { randomUUID } from "node:crypto";
import {
  mkdir,
  readdir,
  readFile,
  rename,
  unlink,
  writeFile,
} from "node:fs/promises";
import { totalmem, userInfo } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

import { z } from "zod";

const ticketSchema = z.object({
  pid: z.number().int().positive(),
  sequence: z.number().int().positive().nullable(),
  full: z.boolean(),
  running: z.boolean(),
});

type Ticket = z.infer<typeof ticketSchema>;

const ticketPattern = /^\d+-[a-f0-9-]+\.json$/;
const pathCheckLimit = totalmem() >= 128 * 1024 ** 3 ? 2 : 1;

function isMissing(error: Error): boolean {
  return "code" in error && error.code === "ENOENT";
}

function processExists(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return !(
      error instanceof Error &&
      "code" in error &&
      error.code === "ESRCH"
    );
  }
}

async function removeTicket(path: string): Promise<void> {
  await unlink(path).catch((error: Error) => {
    if (!isMissing(error)) {
      return Promise.reject(error);
    }
    return undefined;
  });
}

/**
 * Ticket order is shared by independent checker processes. A process publishes
 * its choosing record before reading the other tickets (Lamport's bakery
 * algorithm). This prevents a process paused before publication from cutting
 * in front of a check that has already started.
 */
export async function acquireTypecheckSlot({
  full,
  signal,
  onWaiting,
  directory = join(
    userInfo().homedir,
    ".cache",
    "next-vibe-check",
    "typecheck",
  ),
  capacity = pathCheckLimit,
  pollMs = 500,
}: {
  full: boolean;
  signal: AbortSignal;
  onWaiting: (running: number) => void;
  directory?: string;
  capacity?: number;
  pollMs?: number;
}): Promise<() => Promise<void>> {
  signal.throwIfAborted();
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const name = `${process.pid}-${randomUUID()}.json`;
  const path = join(directory, name);
  const pendingPath = `${path}.tmp`;
  const ticket: Ticket = {
    pid: process.pid,
    sequence: null,
    full,
    running: false,
  };

  const publish = async (): Promise<void> => {
    await writeFile(pendingPath, JSON.stringify(ticket), { mode: 0o600 });
    await rename(pendingPath, path);
  };
  const release = async (): Promise<void> => {
    await Promise.all([removeTicket(path), removeTicket(pendingPath)]);
  };
  const readQueue = async (): Promise<
    Array<{ name: string; ticket: Ticket }>
  > => {
    const names = (await readdir(directory)).filter((entry) =>
      ticketPattern.test(entry),
    );
    const records = await Promise.all(
      names.map(async (entry) => {
        const entryPath = join(directory, entry);
        const raw = await readFile(entryPath, "utf8").catch((error: Error) =>
          isMissing(error) ? undefined : Promise.reject(error),
        );
        if (raw === undefined) {
          return undefined;
        }
        const queued = ticketSchema.parse(JSON.parse(raw));
        if (!processExists(queued.pid)) {
          await removeTicket(entryPath);
          return undefined;
        }
        return { name: entry, ticket: queued };
      }),
    );
    return records.filter((entry) => entry !== undefined);
  };

  let acquired = false;
  try {
    await publish();
    const queue = await readQueue();
    const sequence =
      Math.max(0, ...queue.map((entry) => entry.ticket.sequence ?? 0)) + 1;
    ticket.sequence = sequence;
    await publish();

    let lastRunning: number | undefined;
    // eslint-disable-next-line no-constant-condition -- rescan until the slot is available or the caller cancels
    while (true) {
      signal.throwIfAborted();
      // eslint-disable-next-line no-await-in-loop -- each decision needs the current queue
      const current = await readQueue();
      const ahead = current.filter(
        ({ name: other, ticket: queued }) =>
          queued.sequence !== null &&
          (queued.sequence < sequence ||
            (queued.sequence === sequence && other < name)),
      );
      if (
        current.every((entry) => entry.ticket.sequence !== null) &&
        (full
          ? ahead.length === 0
          : ahead.length < capacity &&
            !ahead.some((entry) => entry.ticket.full))
      ) {
        ticket.running = true;
        // eslint-disable-next-line no-await-in-loop -- publish the claim before starting the compiler
        await publish();
        acquired = true;
        return release;
      }

      const running = current.filter((entry) => entry.ticket.running).length;
      if (running !== lastRunning) {
        onWaiting(running);
        lastRunning = running;
      }
      // eslint-disable-next-line no-await-in-loop -- wait without busy-walking the cache directory
      await delay(pollMs, undefined, { signal });
    }
  } finally {
    if (!acquired) {
      await release();
    }
  }
}
