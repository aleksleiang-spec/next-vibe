/**
 * System Mailbox IMAP Operations
 * Thin promise wrappers over the `imap` client already used by the messenger
 * IMAP stack (same library, same parser): append-to-Sent, list INBOX, read one.
 */

import "server-only";

import type Imap from "imap";

import { createImap } from "@/messenger/providers/email/imap-client/safe-imap";

import type { SystemMailboxConfig } from "./config";

export const SNIPPET_LENGTH = 160;

export interface InboxMessageSummary {
  uid: number;
  from: string;
  subject: string;
  date: string;
  snippet: string;
  unread: boolean;
}

export interface InboxMessageFull extends InboxMessageSummary {
  uidValidity: number;
  to: string;
  messageId: string;
  bodyText: string;
  replyAddress: string | null;
  references: string[];
}

export interface InboxListing {
  uidValidity: number;
  unreadCount: number;
  matchingCount: number;
  messages: InboxMessageSummary[];
}

type InboxPhase = "connect" | "open" | "search" | "fetch" | "parse";

class InboxOperationError extends Error {
  constructor(
    readonly phase: InboxPhase,
    cause: Error,
  ) {
    super("IMAP inbox operation failed", { cause });
  }
}

function protocolCode(value: string | undefined): string | null {
  return value && /^[a-z][a-z0-9_-]{0,39}$/i.test(value) ? value : null;
}

/** Record protocol categories without server text, message content or credentials. */
export function describeInboxFailure(
  config: SystemMailboxConfig["imap"],
  error: Error,
): {
  phase: InboxPhase | "unknown";
  kind: string;
  source: string | null;
  status: string | null;
  responseCode: string | null;
  socketCodes: string[];
} {
  const cause =
    error instanceof InboxOperationError && error.cause instanceof Error
      ? error.cause
      : error;
  const detail = describeImapFailure(config, cause);
  const kind = cause.message.startsWith("IMAP login did not finish within ")
    ? "login-deadline"
    : cause.message === "IMAP connection closed before login" ||
        cause.message === "IMAP connection closed"
      ? "disconnected"
      : cause.message === "IMAP inbox does not support persistent message UIDs"
        ? "missing-persistent-uids"
        : cause instanceof RangeError
          ? "range-error"
          : cause instanceof TypeError
            ? "type-error"
            : "imap-error";
  return {
    phase: error instanceof InboxOperationError ? error.phase : "unknown",
    kind,
    source: protocolCode(detail.source),
    status: protocolCode(detail.status),
    responseCode: protocolCode(detail.responseCode),
    socketCodes: (detail.socketCodes ?? []).filter(
      (code) => protocolCode(code) !== null,
    ),
  };
}

export function makeSnippet(text: string): string {
  return text.replace(/\s+/g, " ").trim().slice(0, SNIPPET_LENGTH);
}

const CONNECT_DEADLINE_MS = 30_000;

export function describeImapFailure(
  config: SystemMailboxConfig["imap"],
  error: Error,
): {
  host: string;
  port: number;
  tls: boolean;
  responseText: string;
  status: string | undefined;
  responseCode: string | undefined;
  source: string | undefined;
  socketCodes?: string[];
} {
  const escapedPassword = config.password.replace(/[\\"]/g, "\\$&");
  const redact = (text: string): string =>
    config.password
      ? text
          .replaceAll(escapedPassword, "[redacted]")
          .replaceAll(config.password, "[redacted]")
      : text;

  // A dual-stack connect can reject with an empty AggregateError.message.
  // Keep the socket codes without collecting any remote addresses.
  const failures = error instanceof AggregateError ? error.errors : [error];
  const socketCodes = new Set<string>();
  for (const failure of failures) {
    if (
      failure instanceof Error &&
      "code" in failure &&
      typeof failure.code === "string" &&
      /^(?:E[A-Z0-9_]{2,35}|ERR_[A-Z0-9_]{2,32})$/.test(failure.code)
    ) {
      socketCodes.add(redact(failure.code));
    }
  }

  return {
    host: config.host,
    port: config.port,
    tls: config.secure,
    responseText: redact(error.message || error.name),
    ...(socketCodes.size ? { socketCodes: [...socketCodes] } : {}),
    status:
      "type" in error && typeof error.type === "string"
        ? redact(error.type)
        : undefined,
    responseCode:
      "textCode" in error && typeof error.textCode === "string"
        ? redact(error.textCode)
        : undefined,
    source:
      "source" in error && typeof error.source === "string"
        ? redact(error.source)
        : undefined,
  };
}

function connect(
  config: SystemMailboxConfig["imap"],
  verifyTls: boolean,
  deadlineMs = CONNECT_DEADLINE_MS,
): Promise<Imap> {
  return new Promise<Imap>((resolve, reject) => {
    const options = {
      user: config.username,
      password: config.password,
      host: config.host,
      port: config.port,
      tls: config.secure,
      tlsOptions: { rejectUnauthorized: verifyTls, servername: config.host },
      connTimeout: Math.min(15_000, deadlineMs),
      authTimeout: Math.min(10_000, deadlineMs),
      socketTimeout: 15000,
    };
    const imap = createImap(options);
    // Hard deadline: a DNS lookup that never settles must not hold a task
    // for the watchdog's 15 minutes (seen in prod with an invalid host).
    const cleanup = (): void => {
      clearTimeout(deadline);
      imap.off("ready", ready);
      imap.off("error", failed);
      imap.off("close", closed);
    };
    const ready = (): void => {
      cleanup();
      resolve(imap);
    };
    const failed = (error: Error): void => {
      cleanup();
      reject(error);
      imap.destroy();
    };
    const closed = (): void => {
      failed(new Error("IMAP connection closed before login"));
    };
    const deadline = setTimeout(() => {
      failed(new Error(`IMAP login did not finish within ${deadlineMs} ms`));
    }, deadlineMs);
    imap.once("ready", ready);
    imap.once("error", failed);
    imap.once("close", closed);
    imap.connect();
  });
}

async function withImap<T>(
  config: SystemMailboxConfig["imap"],
  fn: (imap: Imap) => Promise<T>,
  verifyTls = false,
): Promise<T> {
  const imap = await connect(config, verifyTls);
  return withConnectedImap(imap, fn);
}

async function withConnectedImap<T>(
  imap: Imap,
  fn: (imap: Imap) => Promise<T>,
): Promise<T> {
  try {
    const disconnected = Promise.withResolvers<never>();
    imap.once("error", disconnected.reject);
    imap.once("close", () =>
      disconnected.reject(new Error("IMAP connection closed")),
    );
    return await Promise.race([disconnected.promise, fn(imap)]);
  } finally {
    imap.end();
  }
}

interface BoxLike {
  special_use_attrib?: string;
  delimiter?: string;
}

function isSentBox(box: BoxLike): boolean {
  return (box.special_use_attrib ?? "").toLowerCase() === "\\sent";
}

function getSentFolderName(imap: Imap): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    imap.getBoxes((err, boxes) => {
      if (err) {
        reject(err);
        return;
      }
      for (const [name, box] of Object.entries(boxes)) {
        if (isSentBox(box)) {
          resolve(name);
          return;
        }
      }
      resolve("Sent");
    });
  });
}

/** Append a raw RFC822 message to the Sent folder (flagged \Seen). */
export function appendToSent(
  config: SystemMailboxConfig["imap"],
  raw: Buffer,
): Promise<string> {
  return withImap(
    config,
    async (imap) => {
      const folder = await getSentFolderName(imap);
      await new Promise<void>((resolve, reject) => {
        imap.append(raw, { mailbox: folder, flags: ["\\Seen"] }, (err) => {
          if (err) {
            reject(err);
            return;
          }
          resolve();
        });
      });
      return folder;
    },
    true,
  );
}

function openInbox(imap: Imap, readOnly = true): Promise<Imap.Box> {
  return new Promise<Imap.Box>((resolve, reject) => {
    imap.openBox("INBOX", readOnly, (err, box) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(box);
    });
  });
}

async function openUidInbox(imap: Imap, readOnly = true): Promise<Imap.Box> {
  const box = await openInbox(imap, readOnly);
  if (
    !box.persistentUIDs ||
    !Number.isInteger(box.uidvalidity) ||
    box.uidvalidity < 1
  ) {
    return Promise.reject(
      new Error("IMAP inbox does not support persistent message UIDs"),
    );
  }
  return box;
}

type SearchCriterion =
  | string
  | [string, ...(SearchCriterion | Date | number)[]];

function searchUids(
  imap: Imap,
  criteria: SearchCriterion[],
): Promise<number[]> {
  return new Promise<number[]>((resolve, reject) => {
    imap.search(criteria, (err, uids) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(uids);
    });
  });
}

interface FetchedRaw {
  uid: number;
  flags: string[];
  raw: Buffer;
  receivedAt: Date;
}

function fetchRaw(
  imap: Imap,
  uids: number[],
  bodies = "",
): Promise<FetchedRaw[]> {
  return new Promise<FetchedRaw[]>((resolve, reject) => {
    if (uids.length === 0) {
      resolve([]);
      return;
    }
    const out: FetchedRaw[] = [];
    const fetch = imap.fetch(uids, { bodies, markSeen: false });
    fetch.on("message", (msg) => {
      const chunks: Buffer[] = [];
      let uid = 0;
      let flags: string[] = [];
      let receivedAt = new Date(0);
      msg.on("body", (stream) => {
        stream.on("data", (chunk: Buffer) => chunks.push(chunk));
      });
      msg.once("attributes", (attrs: Imap.ImapMessageAttributes) => {
        uid = attrs.uid;
        flags = attrs.flags;
        receivedAt = attrs.date;
      });
      msg.once("end", () => {
        out.push({ uid, flags, raw: Buffer.concat(chunks), receivedAt });
      });
    });
    fetch.once("error", (err: Error) => reject(err));
    fetch.once("end", () => resolve(out));
  });
}

async function parseFull(
  item: FetchedRaw,
  uidValidity: number,
): Promise<InboxMessageFull> {
  // Lazy: mailparser's module graph (libmime charsets, encoding tables,
  // linkify TLD regex) costs ~80 ms of sync evaluation; loading it statically
  // put that on the event loop of every process importing this module.
  const { simpleParser } = await import("mailparser");
  const parsed = await simpleParser(item.raw);
  const text = parsed.text ?? "";
  const replyTo = (parsed.replyTo ?? parsed.from)?.value;
  return {
    uid: item.uid,
    uidValidity,
    from: parsed.from?.text ?? "",
    to: Array.isArray(parsed.to)
      ? parsed.to.map((a) => a.text).join(", ")
      : (parsed.to?.text ?? ""),
    subject: parsed.subject ?? "",
    date: (parsed.date ?? item.receivedAt).toISOString(),
    messageId: parsed.messageId ?? "",
    snippet: makeSnippet(text),
    unread: !item.flags.includes("\\Seen"),
    bodyText: text,
    replyAddress: replyTo?.length === 1 ? (replyTo[0]?.address ?? null) : null,
    references: [parsed.references ?? parsed.inReplyTo ?? []].flat(),
  };
}

/** Newest-first INBOX summaries. Filtering happens server-side before the limit. */
export function listInbox(
  config: SystemMailboxConfig["imap"],
  options: { limit: number; unreadOnly: boolean },
): Promise<InboxListing> {
  let phase: InboxPhase = "connect";
  return withImap(
    config,
    async (imap) => {
      phase = "open";
      const box = await openUidInbox(imap);
      phase = "search";
      const unseen = await searchUids(imap, ["UNSEEN"]);
      const uids = options.unreadOnly
        ? unseen
        : await searchUids(imap, ["ALL"]);
      const newest = uids.toSorted((a, b) => b - a).slice(0, options.limit);
      // Keep previews bounded even when the most recent messages carry large attachments.
      const small = newest.length
        ? await searchUids(imap, [
            ["UID", ...newest],
            ["SMALLER", 64_000],
          ])
        : [];
      const previewUids = new Set(small);
      phase = "fetch";
      const previews = await fetchRaw(
        imap,
        newest.filter((uid) => previewUids.has(uid)),
      );
      const headers = await fetchRaw(
        imap,
        newest.filter((uid) => !previewUids.has(uid)),
        "HEADER.FIELDS (FROM TO SUBJECT DATE)",
      );
      phase = "parse";
      const parsed = await Promise.all(
        [...previews, ...headers].map((message) =>
          parseFull(message, box.uidvalidity),
        ),
      );
      const messages = parsed
        .toSorted((a, b) => b.uid - a.uid)
        .map((m): InboxMessageSummary => ({
          uid: m.uid,
          from: m.from,
          subject: m.subject,
          date: m.date,
          snippet: m.snippet,
          unread: m.unread,
        }));
      return {
        uidValidity: box.uidvalidity,
        unreadCount: unseen.length,
        matchingCount: uids.length,
        messages,
      };
    },
    true,
  ).catch((error: Error) =>
    Promise.reject(new InboxOperationError(phase, error)),
  );
}

/** One INBOX message by UID, or null when it does not exist. */
export function readInboxMessage(
  config: SystemMailboxConfig["imap"],
  uid: number,
): Promise<InboxMessageFull | null> {
  let phase: InboxPhase = "connect";
  return withImap(
    config,
    async (imap) => {
      phase = "open";
      const box = await openUidInbox(imap);
      phase = "fetch";
      const fetched = await fetchRaw(imap, [uid]);
      const message = fetched.find((item) => item.uid === uid);
      phase = "parse";
      return message ? await parseFull(message, box.uidvalidity) : null;
    },
    true,
  ).catch((error: Error) =>
    Promise.reject(new InboxOperationError(phase, error)),
  );
}

/** Returns null when the IDs belong to a previous incarnation of the INBOX. */
export function markInboxSeen(
  config: SystemMailboxConfig["imap"],
  uidValidity: number,
  uids: number[],
): Promise<number[] | null> {
  return withImap(
    config,
    async (imap) => {
      const box = await openUidInbox(imap, false);
      if (box.uidvalidity !== uidValidity) {
        return null;
      }

      const found = new Set(await searchUids(imap, [["UID", ...uids]]));
      const existing = uids.filter((uid) => found.has(uid));
      if (existing.length === 0) {
        return [];
      }
      await new Promise<void>((resolve, reject) => {
        imap.addFlags(existing, "\\Seen", (error) =>
          error ? reject(error) : resolve(),
        );
      });
      const seen = new Set(
        await searchUids(imap, [["UID", ...existing], "SEEN"]),
      );
      return existing.filter((uid) => seen.has(uid));
    },
    true,
  );
}

/** Every selectable mailbox path ("INBOX", "Archive/2026", ...). */
function listMailboxPaths(imap: Imap): Promise<string[]> {
  return new Promise<string[]>((resolve, reject) => {
    imap.getBoxes((err, boxes) => {
      if (err) {
        reject(err);
        return;
      }
      const paths: string[] = [];
      const walk = (tree: Imap.MailBoxes | null, prefix: string): void => {
        if (!tree) {
          return;
        }
        for (const [name, box] of Object.entries(tree)) {
          const path = `${prefix}${name}`;
          // node-imap reports "NOSELECT"; some servers keep the backslash.
          const selectable = !box.attribs.some(
            (a) => a.replace("\\", "").toUpperCase() === "NOSELECT",
          );
          if (selectable) {
            paths.push(path);
          }
          if (box.children) {
            walk(box.children, `${path}${box.delimiter}`);
          }
        }
      };
      walk(boxes, "");
      resolve(paths);
    });
  });
}

/**
 * Permanently deletes every message with this Message-ID from every mailbox
 * of the account (INBOX, archive folders, Trash): flag \Deleted, then
 * UID EXPUNGE of exactly those messages. Used to erase review mails that
 * carry identity documents. Returns how many messages were deleted.
 */
export function deleteMailByMessageId(
  config: SystemMailboxConfig["imap"],
  messageId: string,
): Promise<number> {
  return withImap(
    config,
    async (imap) => {
      let deleted = 0;
      for (const path of await listMailboxPaths(imap)) {
        await new Promise<void>((resolve, reject) => {
          imap.openBox(path, false, (err) => (err ? reject(err) : resolve()));
        });
        const uids = await searchUids(imap, [
          ["HEADER", "MESSAGE-ID", messageId],
        ]);
        if (uids.length === 0) {
          continue;
        }
        await new Promise<void>((resolve, reject) => {
          imap.addFlags(uids, "\\Deleted", (error) =>
            error ? reject(error) : resolve(),
          );
        });
        await new Promise<void>((resolve, reject) => {
          imap.expunge(uids, (error) => (error ? reject(error) : resolve()));
        });
        deleted += uids.length;
      }
      return deleted;
    },
    true,
  );
}

export interface TakenMail {
  uid: number;
  from: string;
  subject: string;
  date: Date;
  bodyText: string;
}

/**
 * Newest UNSEEN INBOX mail whose sender contains `fromIncludes` and which
 * arrived at or after `notBefore`. The mail is flagged \Seen before it is
 * returned, so a one-time code is consumed exactly once. Null when none match.
 */
export function takeNewestUnseenMail(
  config: SystemMailboxConfig["imap"],
  options: { fromIncludes: string; notBefore: Date },
): Promise<TakenMail | null> {
  return withImap(config, async (imap) => {
    const box = await openInbox(imap, false);
    const uids = await searchUids(imap, ["UNSEEN"]);
    const fetched = await fetchRaw(imap, uids.slice(-20));
    const parsed = await Promise.all(
      fetched.map((message) => parseFull(message, box.uidvalidity)),
    );
    const match = parsed
      .filter(
        (m) =>
          m.from.toLowerCase().includes(options.fromIncludes.toLowerCase()) &&
          new Date(m.date).getTime() >= options.notBefore.getTime(),
      )
      .toSorted((a, b) => b.uid - a.uid)[0];
    if (!match) {
      return null;
    }
    await new Promise<void>((resolve, reject) => {
      imap.addFlags(match.uid, "\\Seen", (error) =>
        error ? reject(error) : resolve(),
      );
    });
    return {
      uid: match.uid,
      from: match.from,
      subject: match.subject,
      date: new Date(match.date),
      bodyText: match.bodyText,
    };
  });
}

const DELIVERY_REPORT_CHECKED = "SignupDsnChecked";
const DELIVERY_REPORT_LIMIT = 50;
const DELIVERY_REPORT_MAX_BYTES = 512_000;
const DELIVERY_REPORT_CONNECT_MS = 24_000;

/** Reads by UID without changing flags until the caller has processed the report. */
export async function visitDeliveryReports(
  configs: readonly SystemMailboxConfig["imap"][],
  onConnectionFailure: (
    config: SystemMailboxConfig["imap"],
    error: Error,
    timing: { attempt: number; elapsedMs: number; budgetMs: number },
  ) => void,
  since: Date,
  visit: (message: FetchedRaw) => Promise<{ markSeen: boolean } | null>,
): Promise<boolean> {
  let connection: Imap | null = null;
  // Share one connection budget across all candidates. Keep time for a scan
  // under the one-minute cron timeout, even when a provider never responds.
  const deadline = Date.now() + DELIVERY_REPORT_CONNECT_MS;
  for (let index = 0; index < configs.length; index++) {
    const remaining = deadline - Date.now();
    if (remaining <= 0) {
      break;
    }
    const config = configs[index];
    const attemptMs = Math.ceil(remaining / (configs.length - index));
    const startedAt = performance.now();
    connection = await connect(config, true, attemptMs).catch(
      (error: Error) => {
        onConnectionFailure(config, error, {
          attempt: index + 1,
          elapsedMs: Math.round(performance.now() - startedAt),
          budgetMs: attemptMs,
        });
        return null;
      },
    );
    if (connection) {
      break;
    }
  }
  if (!connection) {
    return false;
  }
  await withConnectedImap(connection, async (imap) => {
    const box = await openInbox(imap, false);
    const supportsKeyword = box.newKeywords;
    const candidates = (
      await searchUids(imap, [
        ["SINCE", since],
        ["SMALLER", DELIVERY_REPORT_MAX_BYTES],
        supportsKeyword ? ["UNKEYWORD", DELIVERY_REPORT_CHECKED] : "UNSEEN",
        [
          "OR",
          ["HEADER", "Content-Type", "multipart/report"],
          [
            "OR",
            ["HEADER", "X-Failed-Recipients", ""],
            ["OR", ["FROM", "mailer-daemon"], ["FROM", "postmaster"]],
          ],
        ],
      ])
    ).toSorted((a, b) => b - a);
    for (
      let offset = 0;
      offset < Math.min(candidates.length, DELIVERY_REPORT_LIMIT);
      offset += 5
    ) {
      const messages = await fetchRaw(
        imap,
        candidates.slice(offset, offset + 5),
      );
      for (const message of messages) {
        const outcome = await visit(message);
        if (outcome?.markSeen && !message.flags.includes("\\Seen")) {
          await new Promise<void>((resolve, reject) => {
            imap.addFlags(message.uid, "\\Seen", (err) =>
              err ? reject(err) : resolve(),
            );
          });
        }
        if (outcome && supportsKeyword) {
          await new Promise<void>((resolve, reject) => {
            imap.addKeywords(message.uid, DELIVERY_REPORT_CHECKED, (err) =>
              err ? reject(err) : resolve(),
            );
          });
        }
      }
    }
  });
  return true;
}
