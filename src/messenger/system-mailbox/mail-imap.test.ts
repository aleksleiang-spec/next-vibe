import { EventEmitter } from "node:events";

import { afterEach, expect, it, mock } from "bun:test";

import type { SystemMailboxConfig } from "./config";

const writes: { uids: number[]; flags: string }[] = [];
const searches: (string | (string | number)[])[][] = [];
const connection = {
  host: "mail.example.test",
  port: 993,
  secure: true,
  username: "sender@example.test",
  password: "fixture-password",
};
let uidValidity = 7;
let openError: Error | null = null;

class FixtureImap extends EventEmitter {
  connect(): void {
    this.emit("ready");
  }

  end(): void {
    this.emit("close");
  }

  openBox(
    name: string,
    readOnly: boolean,
    done: (
      error: Error | null,
      box: { uidvalidity: number; persistentUIDs: boolean },
    ) => void,
  ): void {
    expect(name).toBe("INBOX");
    expect(readOnly).toBe(openError !== null);
    done(openError, { uidvalidity: uidValidity, persistentUIDs: true });
  }

  search(
    criteria: (string | (string | number)[])[],
    done: (error: null, uids: number[]) => void,
  ): void {
    searches.push(criteria);
    done(null, criteria.includes("SEEN") ? [42] : [42, 43]);
  }

  addFlags(uids: number[], flags: string, done: (error: null) => void): void {
    writes.push({ uids, flags });
    done(null);
  }
}

mock.module("@/messenger/providers/email/imap-client/safe-imap", () => ({
  createImap: (
    config: { tlsOptions?: { rejectUnauthorized?: boolean } } & Partial<
      SystemMailboxConfig["imap"]
    >,
  ): FixtureImap => {
    expect(config.tlsOptions?.rejectUnauthorized).toBe(true);
    return new FixtureImap();
  },
}));

afterEach(() => {
  writes.length = 0;
  searches.length = 0;
  uidValidity = 7;
  openError = null;
});

it("stores Seen by exact UID list and confirms which messages still exist", async () => {
  const { markInboxSeen } = await import("./imap-ops");
  expect(await markInboxSeen(connection, 7, [42, 44, 43])).toEqual([42]);
  expect(searches).toEqual([[["UID", 42, 44, 43]], [["UID", 42, 43], "SEEN"]]);
  expect(writes).toEqual([{ uids: [42, 43], flags: "\\Seen" }]);
});

it("rejects a stale UIDVALIDITY before searching or mutating", async () => {
  const { markInboxSeen } = await import("./imap-ops");
  uidValidity = 8;
  expect(await markInboxSeen(connection, 7, [42, 44])).toBeNull();
  expect(searches).toEqual([]);
  expect(writes).toEqual([]);
});

it("reports where a single-message read failed without exposing server text", async () => {
  const { describeInboxFailure, readInboxMessage } = await import("./imap-ops");
  openError = Object.assign(
    new Error("Mailbox server returned fixture-password"),
    {
      type: "NO",
      textCode: "UNAVAILABLE",
    },
  );
  const result = await readInboxMessage(connection, 42).catch((error: Error) =>
    describeInboxFailure(connection, error),
  );
  expect(result).toEqual({
    phase: "open",
    kind: "imap-error",
    source: null,
    status: "NO",
    responseCode: "UNAVAILABLE",
    socketCodes: [],
  });
});
