/**
 * PGlite TCP-loopback Postgres wire-protocol server.
 *
 * Wraps a PGlite instance so N processes can connect via a standard `pg.Pool`.
 *
 * Protocol:
 *   1. SSL request (8 bytes, magic 80877103) → reply "N"
 *   2. Startup message → synthetic AuthOk + params + ReadyForQuery
 *   3. Frontend messages are batched per-connection until a fence (Q or S/Sync)
 *      and the entire batch executes under runExclusive — concurrent connections
 *      never interleave messages inside PGlite's single-threaded WASM backend.
 *
 * INSERT…RETURNING fix (PGlite v0.5.x bug in the raw protocol path):
 *   INSERT…RETURNING (Simple or Extended Query) runs through pg.query() and
 *   the rows are re-encoded as DataRow/CommandComplete/ReadyForQuery.
 */

import "server-only";

import { connect, createServer, type Server, type Socket } from "node:net";

import type { PGlite } from "@electric-sql/pglite";

import { defaultLocale } from "../core/i18n/core/config";
import { processManagesShutdown } from "../core/utils/process-shutdown";
import { createLogger } from "../logger/create-logger";
import { serverFileLog } from "../logger/file";
import { databaseEnv } from "./env";
import { describePgStatement } from "./pg-result-diagnostics";
import { PGLITE_OWNER_PID_PARAMETER } from "./pglite-pool-client";

const wireLogger = createLogger(false, defaultLocale, undefined, serverFileLog);

// ─── Wire-protocol constants ──────────────────────────────────────────────────

const SSL_REQUEST_CODE = 80877103;
const MSG_SIMPLE_QUERY = 0x51; // 'Q'
const MSG_PARSE = 0x50; // 'P'
const MSG_BIND = 0x42; // 'B'
const MSG_SYNC = 0x53; // 'S' (Extended Query fence)
const MSG_TERMINATE = 0x58; // 'X'

// ─── Response builders ────────────────────────────────────────────────────────

function buildAuthOk(): Buffer {
  const buf = Buffer.allocUnsafe(9);
  buf.writeUInt8(0x52, 0);
  buf.writeInt32BE(8, 1);
  buf.writeInt32BE(0, 5);
  return buf;
}

function buildParameterStatus(key: string, value: string): Buffer {
  const kb = Buffer.from(`${key}\0`, "utf8");
  const vb = Buffer.from(`${value}\0`, "utf8");
  const len = 4 + kb.length + vb.length;
  const buf = Buffer.allocUnsafe(1 + len);
  buf.writeUInt8(0x53, 0);
  buf.writeInt32BE(len, 1);
  kb.copy(buf, 5);
  vb.copy(buf, 5 + kb.length);
  return buf;
}

function buildBackendKeyData(pid: number, secret: number): Buffer {
  const buf = Buffer.allocUnsafe(13);
  buf.writeUInt8(0x4b, 0);
  buf.writeInt32BE(12, 1);
  buf.writeInt32BE(pid, 5);
  buf.writeInt32BE(secret, 9);
  return buf;
}

type TransactionStatus = "I" | "T" | "E";

function buildReadyForQuery(status: TransactionStatus = "I"): Buffer {
  const buf = Buffer.allocUnsafe(6);
  buf.writeUInt8(0x5a, 0);
  buf.writeInt32BE(5, 1);
  buf.writeUInt8(status.charCodeAt(0), 5);
  return buf;
}

function buildErrorResponse(error: Error | undefined): Buffer {
  const code =
    error &&
    "code" in error &&
    typeof error.code === "string" &&
    /^[0-9A-Z]{5}$/.test(error.code)
      ? error.code
      : "XX000";
  const message = error?.message ?? "PGlite error";
  // Each field is a one-byte tag immediately followed by a C string.
  const fields = Buffer.from(`SERROR\0C${code}\0M${message}\0\0`, "utf8");
  const len = 4 + fields.length;
  const buf = Buffer.allocUnsafe(1 + len);
  buf.writeUInt8(0x45, 0);
  buf.writeInt32BE(len, 1);
  fields.copy(buf, 5);
  return buf;
}

function buildCommandComplete(tag: string): Buffer {
  const tb = Buffer.from(`${tag}\0`, "utf8");
  const len = 4 + tb.length;
  const buf = Buffer.allocUnsafe(1 + len);
  buf.writeUInt8(0x43, 0);
  buf.writeInt32BE(len, 1);
  tb.copy(buf, 5);
  return buf;
}

function buildDataRow(values: (string | null)[]): Buffer {
  const valBufs = values.map((v) =>
    v === null ? null : Buffer.from(v, "utf8"),
  );
  let size = 2;
  for (const b of valBufs) {
    size += 4 + (b === null ? 0 : b.length);
  }
  const buf = Buffer.allocUnsafe(1 + 4 + size);
  let off = 0;
  buf.writeUInt8(0x44, off++);
  buf.writeInt32BE(4 + size, off);
  off += 4;
  buf.writeInt16BE(values.length, off);
  off += 2;
  for (const b of valBufs) {
    if (b === null) {
      buf.writeInt32BE(-1, off);
      off += 4;
    } else {
      buf.writeInt32BE(b.length, off);
      off += 4;
      b.copy(buf, off);
      off += b.length;
    }
  }
  return buf;
}

/** Column type OIDs default to text (25) — the client then gets raw strings. */
function buildRowDescription(
  columns: string[],
  typeIds: readonly number[] = [],
): Buffer {
  const colBufs = columns.map((c) => Buffer.from(`${c}\0`, "utf8"));
  let size = 2;
  for (const b of colBufs) {
    size += b.length + 18;
  }
  const buf = Buffer.allocUnsafe(1 + 4 + size);
  let off = 0;
  buf.writeUInt8(0x54, off++);
  buf.writeInt32BE(4 + size, off);
  off += 4;
  buf.writeInt16BE(columns.length, off);
  off += 2;
  for (const [i, b] of colBufs.entries()) {
    b.copy(buf, off);
    off += b.length;
    buf.writeInt32BE(0, off);
    off += 4;
    buf.writeInt16BE(0, off);
    off += 2;
    buf.writeInt32BE(typeIds[i] ?? 25, off);
    off += 4;
    buf.writeInt16BE(-1, off);
    off += 2;
    buf.writeInt32BE(-1, off);
    off += 4;
    buf.writeInt16BE(0, off);
    off += 2;
  }
  return buf;
}

function parseStartupParameters(msg: Buffer): Map<string, string> {
  // StartupMessage: int32 len + int32 protocolVersion + (cstring key + cstring value)* + \0
  const params = new Map<string, string>();
  let off = 8;
  while (off < msg.length) {
    if (msg[off] === 0) {
      break;
    }
    const keyEnd = msg.indexOf(0, off);
    if (keyEnd === -1) {
      break;
    }
    const key = msg.subarray(off, keyEnd).toString("utf8");
    off = keyEnd + 1;
    const valEnd = msg.indexOf(0, off);
    if (valEnd === -1) {
      break;
    }
    const value = msg.subarray(off, valEnd).toString("utf8");
    off = valEnd + 1;
    if (key) {
      params.set(key, value);
    }
  }
  return params;
}

// ─── Extended Query message parsers ──────────────────────────────────────────

function readCString(buf: Buffer, off: number): { str: string; end: number } {
  const end = buf.indexOf(0, off);
  return { str: buf.slice(off, end).toString("utf8"), end: end + 1 };
}

function parseSqlFromParseMessage(msg: Buffer): string | null {
  // Parse message: 'P' + int32 len + cstring(stmt) + cstring(sql) + int16 + OIDs
  if (msg.readUInt8(0) !== MSG_PARSE) {
    return null;
  }
  const { end: sqlStart } = readCString(msg, 5); // skip stmt name
  const { str } = readCString(msg, sqlStart);
  return str;
}

function parseParamsFromBindMessage(msg: Buffer): (string | null)[] | null {
  // Bind: 'B' + int32 len + cstring(portal) + cstring(stmt) + int16 formatCount + formats
  //       + int16 paramCount + (int32 valueLen + bytes)*
  if (msg.readUInt8(0) !== MSG_BIND) {
    return null;
  }
  let off = 5;
  const { end: e1 } = readCString(msg, off);
  off = e1; // skip portal
  const { end: e2 } = readCString(msg, off);
  off = e2; // skip stmt name

  const fmtCount = msg.readInt16BE(off);
  off += 2;
  const fmts: number[] = [];
  for (let i = 0; i < fmtCount; i++) {
    fmts.push(msg.readInt16BE(off));
    off += 2;
  }

  const paramCount = msg.readInt16BE(off);
  off += 2;
  const params: (string | null)[] = [];
  for (let i = 0; i < paramCount; i++) {
    const len = msg.readInt32BE(off);
    off += 4;
    if (len === -1) {
      params.push(null);
    } else {
      const fmt = fmtCount === 0 ? 0 : (fmts[i] ?? fmts[0] ?? 0);
      if (fmt === 1) {
        // binary — convert to string best-effort
        params.push(msg.slice(off, off + len).toString("hex"));
      } else {
        params.push(msg.slice(off, off + len).toString("utf8"));
      }
      off += len;
    }
  }
  return params;
}

// ─── INSERT…RETURNING intercept ───────────────────────────────────────────────

/** A value as PGlite parses it (rowMode "array"). */
type PgliteValue =
  | string
  | number
  | boolean
  | bigint
  | null
  | undefined
  | Date
  | Uint8Array
  | PgliteValue[]
  | { [key: string]: PgliteValue };

/** PGlite query parser that keeps a column's raw server text. */
function keepText(value: string): string {
  return value;
}

const OID_DATE = 1082;
const OID_TIMESTAMP = 1114;
const OID_TIMESTAMPTZ = 1184;
const OID_JSON = 114;
const OID_JSONB = 3802;

/**
 * Re-encode a parsed PGlite value in Postgres TEXT format, exactly what a real
 * server sends for that column type — the client parses it by the declared
 * OID (drizzle: `new Date(value + "+0000")` for timestamp), so never JS
 * `String(date)` / "[object Object]".
 */
function toPgText(value: PgliteValue, typeId: number): string | null {
  if (value === null || value === undefined) {
    return null;
  }
  // JSON first: a jsonb `true` / `"x"` / `[1]` is JSON text on the wire, never
  // the boolean "t" or an array literal (the client JSON.parses it by OID).
  if (typeId === OID_JSON || typeId === OID_JSONB) {
    return JSON.stringify(value);
  }
  if (value instanceof Date) {
    const iso = value.toISOString();
    if (typeId === OID_DATE) {
      return iso.slice(0, 10);
    }
    const stamp = `${iso.slice(0, 10)} ${iso.slice(11, 23)}`;
    return typeId === OID_TIMESTAMPTZ ? `${stamp}+00` : stamp;
  }
  if (typeof value === "boolean") {
    return value ? "t" : "f";
  }
  if (value instanceof Uint8Array) {
    return `\\x${Buffer.from(value).toString("hex")}`;
  }
  if (Array.isArray(value)) {
    // Postgres array literal: {a,"b c",NULL}
    const items = value.map((item) => {
      const text = toPgText(item, 0);
      return text === null
        ? "NULL"
        : `"${text.replaceAll("\\", "\\\\").replaceAll('"', '\\"')}"`;
    });
    return `{${items.join(",")}}`;
  }
  if (typeof value === "object") {
    return JSON.stringify(value);
  }
  return String(value);
}

async function execInsertReturning(
  pg: PGlite,
  sql: string,
  params: (string | null)[],
  status: TransactionStatus,
): Promise<Buffer> {
  // pg.query() runs INSERT…RETURNING correctly — only the raw wire-protocol
  // path corrupts it. The rows come back exactly as RETURNING lists them
  // (never re-selected: "last row by ctid" is a different row whenever the
  // insert lands in reused page space).
  // Date/time columns stay raw server text: PGlite parses `timestamp` (no tz)
  // into a Date in this process's LOCAL zone, so re-encoding it via
  // toISOString shifted every RETURNING timestamp by the host's UTC offset
  // (e.g. cortex-write's created flag was always false on a CET host).
  const result = await pg.query<PgliteValue[]>(sql, params, {
    rowMode: "array",
    parsers: {
      [OID_DATE]: keepText,
      [OID_TIMESTAMP]: keepText,
      [OID_TIMESTAMPTZ]: keepText,
    },
  });
  const cols = result.fields.map((f) => f.name);
  const typeIds = result.fields.map((f) => f.dataTypeID);
  const parts: Buffer[] = [buildRowDescription(cols, typeIds)];
  for (const row of result.rows) {
    parts.push(
      buildDataRow(typeIds.map((typeId, i) => toPgText(row[i], typeId))),
    );
  }
  parts.push(buildCommandComplete(`INSERT 0 ${String(result.rows.length)}`));
  parts.push(buildReadyForQuery(status));
  return Buffer.concat(parts);
}

// ─── Global serialisation queue ───────────────────────────────────────────────
// All PGlite access MUST be serialised: execProtocolRaw, pg.query() inside
// execInsertReturning, etc.  pg.runExclusive() is per-instance and re-entrant
// only within the same microtask chain.  Cross-connection re-entrancy causes
// deadlocks (Connection A holds runExclusive, Connection B's pg.query() waits
// forever).  We replace runExclusive with our own FIFO promise-chain queue.
//
// Stored on globalThis so HMR module reloads share the same queue — if each
// reload got its own queue, old-module and new-module connections would race
// into PGlite simultaneously and corrupt the WASM heap (Aborted()).

const gq = globalThis as typeof globalThis & {
  __pglite_queue__?: Promise<void>;
  __pglite_queue_turn__?: { startedAt: number; nextTurn: Promise<void> };
  __pglite_transaction__?: {
    socket: Socket;
    done: Promise<void>;
    release: () => void;
  };
};
if (!gq.__pglite_queue__) {
  gq.__pglite_queue__ = Promise.resolve();
}

const QUEUE_TURN_BUDGET_MS = 8;

// Watchdog: the queue is strictly serial, so ONE statement that never settles
// stalls every connection with no error anywhere. Log the stuck statement so a
// wedge is diagnosable instead of silent.
const STUCK_AFTER_MS = 15_000;
const SLOW_BATCH_MS = 500;

function withWatchdog<T>(
  describe: () => string,
  fn: () => Promise<T>,
  applicationName?: string,
): () => Promise<T> {
  return async () => {
    const startedAt = performance.now();
    const timer = setInterval(() => {
      wireLogger.error("[pglite] Statement is blocking the queue", {
        elapsedMs: Math.round(performance.now() - startedAt),
        statement: describe(),
        processId: process.pid,
        ...(applicationName ? { applicationName } : {}),
      });
    }, STUCK_AFTER_MS);
    try {
      return await fn();
    } finally {
      clearInterval(timer);
      // Synchronous WASM can block the watchdog timer until the batch returns.
      const elapsedMs = Math.round(performance.now() - startedAt);
      if (elapsedMs >= SLOW_BATCH_MS) {
        wireLogger.warn("[pglite] Database batch held the queue", {
          elapsedMs,
          statement: describe(),
          processId: process.pid,
          ...(applicationName ? { applicationName } : {}),
        });
      }
    }
  };
}

function serialise<T>(
  fn: () => Promise<T>,
  describe = (): string => "direct",
  socket?: Socket,
  applicationName?: string,
): Promise<T> {
  const result = (gq.__pglite_queue__ ?? Promise.resolve()).then<
    { wait: Promise<void> } | { value: T }
  >(async () => {
    const turn = gq.__pglite_queue_turn__;
    if (turn && performance.now() - turn.startedAt >= QUEUE_TURN_BUDGET_MS) {
      await turn.nextTurn;
    }
    const transaction = gq.__pglite_transaction__;
    if (transaction && transaction.socket !== socket) {
      return { wait: transaction.done };
    }
    // Already queued batches can execute in consecutive microtasks. Give I/O
    // a turn between batches once the budget is spent, without releasing the
    // FIFO slot or interrupting a wire batch.
    gq.__pglite_queue_turn__ ??= {
      startedAt: performance.now(),
      nextTurn: new Promise<void>((resolve) => {
        setImmediate(() => {
          gq.__pglite_queue_turn__ = undefined;
          resolve();
        });
      }),
    };
    return { value: await withWatchdog(describe, fn, applicationName)() };
  });
  // Swallow errors on the queue tail so one failure doesn't poison later work
  gq.__pglite_queue__ = result.then(
    () => undefined,
    () => undefined,
  );
  // Wait outside the FIFO chain. The owner must be able to enqueue its
  // COMMIT or ROLLBACK while other sockets are waiting.
  return result.then((entry) =>
    "wait" in entry
      ? entry.wait.then(() => serialise(fn, describe, socket, applicationName))
      : entry.value,
  );
}

/**
 * Serialise any direct PGlite access through the same global FIFO queue used
 * by the socket server.  Call this wherever pgliteClient is used directly
 * (migrations, db-functions, etc.) to prevent concurrent WASM access.
 */
export function serialisePglite<T>(fn: () => Promise<T>): Promise<T> {
  return serialise(fn);
}

// ─── Per-connection state machine ─────────────────────────────────────────────

let nextPid = 10000;

/** Human-readable label of a batch for the watchdog (first SQL in it). */
function describeBatch(messages: Buffer, fenceType: number): string {
  if (fenceType === MSG_SIMPLE_QUERY) {
    return describePgStatement(
      messages.toString("utf8", 5, messages.length - 1),
    );
  }
  let off = 0;
  while (off + 5 <= messages.length) {
    const bLen = messages.readInt32BE(off + 1);
    if (messages.readUInt8(off) === MSG_PARSE) {
      const sql = parseSqlFromParseMessage(
        messages.subarray(off, off + 1 + bLen),
      );
      return sql === null ? "parse" : describePgStatement(sql);
    }
    off += 1 + bLen;
  }
  return "extended batch";
}

function handleConnection(pg: PGlite, socket: Socket): void {
  const pid = nextPid++;
  const secret = (pid * 1234567) & 0x7fffffff;
  let startupDone = false;
  let clientApplicationName = "";
  let recvBuf = Buffer.alloc(0);
  let batchBuf = Buffer.alloc(0);
  let busy = false;
  let idleTransactionTimer: ReturnType<typeof setTimeout> | undefined;
  // Last ReadyForQuery status this connection saw: 'I' idle, 'T' in a
  // transaction, 'E' failed transaction. PGlite has ONE session shared by
  // every connection, so a connection that dies mid-transaction would leave
  // the whole database inside a zombie (or aborted) transaction.
  let txStatus: TransactionStatus = "I";

  function setTxStatus(status: TransactionStatus): void {
    txStatus = status;
    const transaction = gq.__pglite_transaction__;
    if (status === "I") {
      if (transaction?.socket === socket) {
        gq.__pglite_transaction__ = undefined;
        transaction.release();
      }
    } else if (!transaction) {
      const done = Promise.withResolvers<void>();
      gq.__pglite_transaction__ = {
        socket,
        done: done.promise,
        release: done.resolve,
      };
    }
  }

  function trackTxStatus(resp: Uint8Array): void {
    // The response always ends with ReadyForQuery: 'Z' + int32(5) + status.
    if (resp.length >= 6 && resp[resp.length - 6] === 0x5a) {
      const status = String.fromCharCode(resp[resp.length - 1] ?? 0x49);
      if (status === "I" || status === "T" || status === "E") {
        setTxStatus(status);
      }
    }
  }

  socket.on("data", (chunk: Buffer) => {
    recvBuf = Buffer.concat([recvBuf, chunk]);
    if (!busy) {
      void pump();
    }
  });
  socket.on("error", () => undefined);
  socket.on("close", () => {
    clearTimeout(idleTransactionTimer);
    recvBuf = Buffer.alloc(0);
    batchBuf = Buffer.alloc(0);
    if (busy || txStatus !== "I") {
      void serialise(
        async () => {
          if (txStatus === "I") {
            return;
          }
          try {
            await pg.exec("ROLLBACK");
          } finally {
            setTxStatus("I");
          }
        },
        () => "ROLLBACK (orphaned tx)",
        socket,
        clientApplicationName || undefined,
      ).catch((error) => {
        process.stderr.write(
          `[pglite${clientApplicationName ? ` app=${clientApplicationName}` : ""}] Orphaned transaction rollback failed: ${error instanceof Error ? error.message : String(error)}\n`,
        );
      });
    }
  });

  async function pump(): Promise<void> {
    clearTimeout(idleTransactionTimer);
    busy = true;
    try {
      while (recvBuf.length > 0) {
        if (!startupDone) {
          if (!processStartup()) {
            break;
          }
        } else {
          // Yield only for a database batch. If a partial frame yields before
          // clearing busy, the rest can arrive while no pump will pick it up.
          const next = processFrontend();
          if (next === false) {
            break;
          }
          if (next !== true) {
            await next;
          }
        }
      }
    } finally {
      busy = false;
      const timeoutMs = databaseEnv.DATABASE_IDLE_IN_TRANSACTION_TIMEOUT_MS;
      if (txStatus !== "I" && timeoutMs > 0 && !socket.destroyed) {
        idleTransactionTimer = setTimeout(() => {
          process.stderr.write(
            `[pglite${clientApplicationName ? ` app=${clientApplicationName}` : ""}] Closing connection with a transaction idle for ${String(timeoutMs)}ms\n`,
          );
          socket.destroy();
        }, timeoutMs);
      }
    }
  }

  function processStartup(): boolean {
    if (recvBuf.length < 4) {
      return false;
    }
    const len = recvBuf.readInt32BE(0);
    if (recvBuf.length < len) {
      return false;
    }
    const msg = recvBuf.slice(0, len);
    recvBuf = recvBuf.slice(len);
    const code = msg.readInt32BE(4);
    if (code === SSL_REQUEST_CODE) {
      socket.write(Buffer.from("N"));
      return true;
    }
    const startupParams = parseStartupParameters(msg);
    clientApplicationName = startupParams.get("application_name") ?? "";
    // Startup message — send synthetic auth + params
    socket.write(
      Buffer.concat([
        buildAuthOk(),
        buildParameterStatus("server_version", "14.0"),
        buildParameterStatus("client_encoding", "UTF8"),
        buildParameterStatus("server_encoding", "UTF8"),
        buildParameterStatus("DateStyle", "ISO, MDY"),
        buildParameterStatus("integer_datetimes", "on"),
        buildParameterStatus("application_name", clientApplicationName),
        buildParameterStatus(PGLITE_OWNER_PID_PARAMETER, String(process.pid)),
        buildBackendKeyData(pid, secret),
        buildReadyForQuery(),
      ]),
    );
    startupDone = true;
    return true;
  }

  function processFrontend(): boolean | Promise<void> {
    if (recvBuf.length < 5) {
      return false;
    }
    const msgType = recvBuf.readUInt8(0);
    const bodyLen = recvBuf.readInt32BE(1);
    const totalLen = 1 + bodyLen;
    if (recvBuf.length < totalLen) {
      return false;
    }

    const msg = recvBuf.slice(0, totalLen);
    recvBuf = recvBuf.slice(totalLen);

    if (msgType === MSG_TERMINATE) {
      socket.end();
      return false;
    }

    batchBuf = Buffer.concat([batchBuf, msg]);

    // Flush on fence
    if (msgType === MSG_SIMPLE_QUERY || msgType === MSG_SYNC) {
      const toFlush = batchBuf;
      batchBuf = Buffer.alloc(0);
      return flushBatch(toFlush, msgType);
    }
    return true;
  }

  async function flushBatch(
    messages: Buffer,
    fenceType: number,
  ): Promise<void> {
    // Simple Query with INSERT…RETURNING — intercept and rewrite
    if (fenceType === MSG_SIMPLE_QUERY) {
      const sql = messages
        .slice(5, messages.length - 1)
        .toString("utf8")
        .trim();
      if (/^\s*insert\s+into\s/i.test(sql) && /\sreturning\s/i.test(sql)) {
        try {
          const response = await serialise(
            async () =>
              socket.destroyed
                ? null
                : execInsertReturning(pg, sql, [], txStatus),
            () => describePgStatement(sql),
            socket,
            clientApplicationName || undefined,
          );
          if (response) {
            socket.write(response);
          }
        } catch (e) {
          setTxStatus(txStatus === "I" ? "I" : "E");
          socket.write(
            Buffer.concat([
              buildErrorResponse(e instanceof Error ? e : undefined),
              buildReadyForQuery(txStatus),
            ]),
          );
        }
        return;
      }
    }

    // Extended Query with INSERT…RETURNING — extract SQL+params from P/B messages
    // and rewrite via pg.query() to avoid PGlite v0.5.x INSERT…RETURNING corruption.
    if (fenceType === MSG_SYNC) {
      let parseMsg: Buffer | null = null;
      let bindMsg: Buffer | null = null;
      let off2 = 0;
      while (off2 < messages.length) {
        const t = messages.readUInt8(off2);
        const bLen = messages.readInt32BE(off2 + 1);
        const end = off2 + 1 + bLen;
        const msg = messages.slice(off2, end);
        if (t === MSG_PARSE) {
          parseMsg = msg;
        } else if (t === MSG_BIND) {
          bindMsg = msg;
        }
        off2 = end;
      }
      if (parseMsg !== null) {
        const sql = parseSqlFromParseMessage(parseMsg)?.trim() ?? "";
        if (/^\s*insert\s+into\s/i.test(sql) && /\sreturning\s/i.test(sql)) {
          const params =
            bindMsg !== null ? (parseParamsFromBindMessage(bindMsg) ?? []) : [];
          const parseComplete = Buffer.from([0x31, 0x00, 0x00, 0x00, 0x04]);
          const bindComplete = Buffer.from([0x32, 0x00, 0x00, 0x00, 0x04]);
          try {
            const dataResp = await serialise(
              async () =>
                socket.destroyed
                  ? null
                  : execInsertReturning(pg, sql, params, txStatus),
              () => describePgStatement(sql),
              socket,
              clientApplicationName || undefined,
            );
            if (dataResp) {
              socket.write(
                Buffer.concat([parseComplete, bindComplete, dataResp]),
              );
            }
          } catch (e) {
            setTxStatus(txStatus === "I" ? "I" : "E");
            socket.write(
              Buffer.concat([
                parseComplete,
                buildErrorResponse(e instanceof Error ? e : undefined),
                buildReadyForQuery(txStatus),
              ]),
            );
          }
          return;
        }
      }
    }

    // All other messages: relay the entire batch as one execProtocolRaw call.
    // Splitting P/B/E/S into separate calls causes PGlite to emit ReadyForQuery
    // after each message, which desynchronises the pg client and causes EPIPE.
    try {
      await serialise(
        async () => {
          if (socket.destroyed) {
            return;
          }
          const bytes = new Uint8Array(
            messages.buffer,
            messages.byteOffset,
            messages.byteLength,
          );
          const resp = await pg.execProtocolRaw(bytes);
          trackTxStatus(resp);
          socket.write(Buffer.from(resp));
        },
        () => describeBatch(messages, fenceType),
        socket,
        clientApplicationName || undefined,
      );
    } catch (e) {
      setTxStatus(txStatus === "I" ? "I" : "E");
      socket.write(
        Buffer.concat([
          buildErrorResponse(e instanceof Error ? e : undefined),
          buildReadyForQuery(txStatus),
        ]),
      );
    }
  }
}

// ─── Server lifecycle ─────────────────────────────────────────────────────────

// Store on globalThis so HMR module reloads don't lose the running server ref.
// Without this, a hot reload would create a NEW server module with activeServer=null,
// then startPgliteServer would unlink the socket and rebind — dropping all live
// pg.Pool connections with "Connection terminated unexpectedly".
const g = globalThis as typeof globalThis & {
  __pglite_server__?: Server | null;
  __pglite_cleanup_registered__?: boolean;
};

function getActiveServer(): Server | null {
  return g.__pglite_server__ ?? null;
}

function setActiveServer(s: Server | null): void {
  g.__pglite_server__ = s;
}

export interface PgliteServerOptions {
  /**
   * TCP loopback port. Node-postgres's Unix-socket auto-detection only
   * fires when `host` starts with "/" (see `pg/lib/connection-parameters.js`),
   * which never matches a Windows drive-letter path — so cross-process
   * sharing uses a TCP loopback server instead of a Unix domain socket.
   */
  port: number;
}

/** Does a real TCP peer answer a connect on this port right now? */
function isSomethingListening(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = connect({ host: "127.0.0.1", port, timeout: 300 });
    const finish = (result: boolean): void => {
      socket.removeAllListeners();
      // A graceful end() (FIN) rather than destroy() (RST) — this is a probe,
      // not a real client, but the peer's connection handler still sees a
      // normal close instead of a spurious ECONNRESET in its logs.
      socket.end();
      resolve(result);
    };
    socket.once("connect", () => finish(true));
    socket.once("error", () => finish(false));
    socket.once("timeout", () => finish(false));
  });
}

/**
 * Try to become the exclusive PGlite owner by binding the loopback port.
 *
 * Binding a TCP port is atomically exclusive at the OS level — exactly one
 * process can ever succeed — and self-heals the instant an owner process
 * exits (the kernel frees the port immediately, no stale state left behind).
 * This replaces a lock-file election: no PID bookkeeping, no stale-lock
 * recovery, and it correctly supports any number of concurrent processes —
 * whichever one wins the bind opens PGlite; every other process (present or
 * future) just fails the bind and connects to the winner as a pool client.
 *
 * A bind failure (EADDRINUSE) does NOT always mean a live owner exists — a
 * just-killed process's socket can briefly linger in the OS (observed on
 * Windows after `taskkill`), making a fresh bind fail even though nobody is
 * actually listening. Treating that as "someone else owns it" would make
 * every caller become a client of a port nothing answers on — an immediate
 * ECONNREFUSED for the first query, forever, since nothing ever completes
 * the real election. So a bind failure is verified with an actual connect
 * attempt before being trusted; an unverifiable failure is retried instead.
 *
 * The returned server's `'connection'` handler is wired up atomically at
 * creation time — BEFORE `listen()` — even though the actual PGlite instance
 * doesn't exist yet at that point. A socket accepted before `servePgliteOn`
 * supplies PGlite is queued (not dropped): a `net.Server` starts accepting
 * TCP connections into the OS backlog the instant `listen()` succeeds, well
 * before the caller gets around to opening PGlite (a real, non-trivial delay
 * — WASM init). A connection accepted with no `'connection'` listener yet
 * would otherwise complete its TCP handshake and then just sit there forever
 * with nothing ever reading from it — the client hangs until its own
 * timeout, never seeing an error to react to. Queueing behind PGlite's
 * readiness removes that window entirely.
 *
 * Returns the claimed server (not yet actually dispatching to PGlite) on
 * success, or `null` if another process already owns the port.
 */
export interface ClaimedPgliteServer {
  server: Server;
  attach: (pg: PGlite) => void;
  release: () => void;
}

export async function tryClaimPgliteOwnership(
  port: number,
): Promise<ClaimedPgliteServer | null> {
  const maxAttempts = 10;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    // eslint-disable-next-line no-await-in-loop -- sequential retry against a single shared port, not independent parallel work
    const claimed = await new Promise<ClaimedPgliteServer | null>((resolve) => {
      const pending: Socket[] = [];
      let pg: PGlite | null = null;
      const probe = createServer((socket) => {
        // Prevent an unhandled 'error' crash on a socket still waiting in
        // the queue — handleConnection() adds its own listener once
        // dequeued; EventEmitter allows multiple 'error' listeners.
        socket.on("error", () => undefined);
        if (pg) {
          handleConnection(pg, socket);
        } else {
          pending.push(socket);
        }
      });
      const onError = (): void => {
        probe.removeAllListeners();
        try {
          probe.close();
        } catch {
          /* ignore */
        }
        resolve(null);
      };
      probe.once("error", onError);
      probe.once("listening", () => {
        probe.removeListener("error", onError);
        resolve({
          server: probe,
          release: () => {
            probe.close();
            for (const socket of pending.splice(0)) {
              socket.destroy();
            }
          },
          attach: (freshPg) => {
            pg = freshPg;
            for (const socket of pending.splice(0)) {
              handleConnection(freshPg, socket);
            }
          },
        });
      });
      probe.listen(port, "127.0.0.1");
    });
    if (claimed) {
      return claimed;
    }
    // eslint-disable-next-line no-await-in-loop -- must check before deciding whether to retry
    if (await isSomethingListening(port)) {
      return null; // A live owner really is there — become a client.
    }
    if (attempt < maxAttempts) {
      // eslint-disable-next-line no-await-in-loop -- deliberate backoff before retrying the same port
      await new Promise((resolve) => {
        setTimeout(resolve, 150);
      });
    }
  }
  // Exhausted retries with the port neither bindable nor answering — give up
  // and become a client anyway rather than hanging startup indefinitely.
  return null;
}

/**
 * Wire an already-claimed server to serve a PGlite instance — flushing any
 * connections that arrived and queued while PGlite was still opening.
 * Use after `tryClaimPgliteOwnership` succeeds — no re-bind, no race window.
 */
export function servePgliteOn(
  claimed: ClaimedPgliteServer,
  pg: PGlite,
): Server {
  const existing = getActiveServer();
  if (existing && existing !== claimed.server) {
    try {
      existing.close();
    } catch {
      /* ignore */
    }
  }
  claimed.attach(pg);
  registerShutdownHandlers();
  setActiveServer(claimed.server);
  return claimed.server;
}

function exitUnmanagedProcess(): void {
  if (!processManagesShutdown()) {
    process.exit(0);
  }
}

function registerShutdownHandlers(): void {
  if (g.__pglite_cleanup_registered__) {
    return;
  }
  g.__pglite_cleanup_registered__ = true;
  process.once("SIGINT", exitUnmanagedProcess);
  process.once("SIGTERM", exitUnmanagedProcess);
}

export function startPgliteServer(
  pg: PGlite,
  opts: PgliteServerOptions,
): Server {
  const existing = getActiveServer();
  if (existing) {
    try {
      existing.close();
    } catch {
      /* ignore */
    }
    setActiveServer(null);
  }

  const server = createServer((socket: Socket) => {
    handleConnection(pg, socket);
  });

  registerShutdownHandlers();

  server.listen(opts.port, "127.0.0.1");
  setActiveServer(server);
  return server;
}
