import "server-only";

import { accessSync, chmodSync, lstatSync, unlinkSync } from "node:fs";
import { createServer, type Server, type Socket } from "node:net";
import { resolve as resolvePath } from "node:path";

import { asSchema } from "ai";
import {
  type CountryLanguage,
  defaultLocale,
} from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import type { WidgetData } from "next-vibe/core/utils/json";
import { parseError } from "next-vibe/core/utils/parse-error";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { CoreTool } from "next-vibe/platforms/ai/tools-loader";
import { MCPToolSourceProtocol } from "next-vibe/platforms/mcp/server/tool-source-protocol";
import {
  type JsonRpcRequest,
  type JsonRpcResponse,
  MCPErrorCode,
  MCPMethod,
  type MCPTool,
  type MCPToolCallResult,
  type MCPToolsListResult,
} from "next-vibe/platforms/mcp/types";

import type { StdioMcpServer } from "../../../coding-agent/providers/antigravity/run";
import { scopedTranslation } from "../../stream/i18n";

const MAX_FRAME_BYTES = 4 * 1024 * 1024;
const MAX_PENDING_BYTES = 2 * MAX_FRAME_BYTES;
const MAX_PENDING_REQUESTS = 64;
const MAX_CONNECTIONS = 4;

type RequestId = NonNullable<JsonRpcRequest["id"]>;

export interface RunToolCall {
  name: string;
  tool: CoreTool;
  arguments: Record<string, WidgetData>;
  /** The client's JSON-RPC identifier, scoped to its connection. */
  requestId: RequestId;
  signal: AbortSignal;
}

export interface RunToolGatewayOptions {
  runDir: string;
  logger: EndpointLogger;
  locale?: CountryLanguage;
  signal?: AbortSignal;
  tools: Readonly<Record<string, CoreTool>>;
  call(request: RunToolCall): Promise<MCPToolCallResult>;
}

export interface RunToolGateway {
  socketPath: string;
  mcpServer: StdioMcpServer;
  /** Deny new tool calls. Requests already admitted can still send their replies. */
  closeAdmission(): void;
  /** Wait for the admitted calls to write their replies or lose their connection. */
  waitForIdle(): Promise<void>;
  /** Abort active requests and close the connections and socket. */
  close(): Promise<void>;
}

function readField(value: WidgetData, key: string): WidgetData {
  if (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    !(value instanceof Date) &&
    Object.hasOwn(value, key)
  ) {
    return value[key];
  }
  return undefined;
}

function readId(value: WidgetData): RequestId | undefined {
  return typeof value === "string" ||
    (typeof value === "number" && Number.isFinite(value))
    ? value
    : undefined;
}

function errorResponse(
  id: RequestId | null,
  code: MCPErrorCode,
  message: string,
): JsonRpcResponse {
  return { jsonrpc: "2.0", id, error: { code, message } };
}

function toolError(text: string): MCPToolCallResult {
  return { isError: true, content: [{ type: "text", text }] };
}

function writeReply(socket: Socket, response: JsonRpcResponse): Promise<void> {
  if (socket.destroyed) {
    return Promise.resolve();
  }

  let frame: string;
  try {
    frame = JSON.stringify(response);
  } catch {
    frame = JSON.stringify(
      errorResponse(
        response.id,
        MCPErrorCode.INTERNAL_ERROR,
        "Unserializable MCP response",
      ),
    );
  }
  let bytes = Buffer.byteLength(frame);
  if (bytes > MAX_FRAME_BYTES) {
    frame = JSON.stringify(
      errorResponse(
        response.id,
        MCPErrorCode.INTERNAL_ERROR,
        "MCP response exceeds the frame limit",
      ),
    );
    bytes = Buffer.byteLength(frame);
  }
  if (
    bytes > MAX_FRAME_BYTES ||
    socket.writableLength + bytes + 1 > MAX_PENDING_BYTES
  ) {
    socket.destroy();
    return Promise.resolve();
  }

  // A single write per frame keeps concurrent replies from interleaving.
  // Wait for the write callback so the terminating call's reply reaches the bridge.
  return new Promise((resolve) => {
    socket.write(`${frame}\n`, () => resolve());
  });
}

/** Read LF-delimited, UTF-8 frames with a byte limit even before the newline arrives. */
function readFrames(socket: Socket, onFrame: (frame: Buffer) => void): void {
  let partial = Buffer.alloc(0);
  let length = 0;
  socket.on("data", (chunk: Buffer) => {
    let start = 0;
    while (start < chunk.length && !socket.destroyed) {
      const newline = chunk.indexOf(0x0a, start);
      const end = newline === -1 ? chunk.length : newline;
      const size = length + end - start;
      if (size > MAX_FRAME_BYTES) {
        socket.destroy();
        return;
      }

      if (length === 0 && newline !== -1) {
        onFrame(chunk.subarray(start, end));
      } else {
        if (size > partial.length) {
          const larger = Buffer.allocUnsafe(
            Math.min(MAX_FRAME_BYTES, Math.max(size, 4096, 2 * partial.length)),
          );
          partial.copy(larger, 0, 0, length);
          partial = larger;
        }
        chunk.copy(partial, length, start, end);
        length = size;
        if (newline !== -1) {
          onFrame(partial.subarray(0, length));
          length = 0;
        }
      }
      start = end + 1;
    }
  });
}

function handleConnection(
  socket: Socket,
  protocol: MCPToolSourceProtocol,
  accepting: () => boolean,
  activeCalls: Set<Promise<void>>,
  logger: EndpointLogger,
): void {
  const pending = new Map<
    RequestId,
    { abort: AbortController; finish(): void }
  >();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let pendingBytes = 0;

  socket.on("error", (error) => {
    logger.debug("[NativeAgent] MCP connection error", { error });
  });
  socket.once("close", () => {
    protocol.abortAllToolCalls();
    for (const { abort, finish } of pending.values()) {
      abort.abort();
      finish();
    }
  });

  readFrames(socket, (frame) => {
    let body: WidgetData;
    try {
      const line = decoder.decode(frame).trim();
      if (!line) {
        return;
      }
      // oxlint-disable-next-line typescript/no-unsafe-assignment -- JSON.parse without a reviver returns WidgetData
      body = JSON.parse(line);
    } catch {
      void writeReply(
        socket,
        errorResponse(null, MCPErrorCode.PARSE_ERROR, "Parse error"),
      );
      return;
    }

    const method = readField(body, "method");
    const params = readField(body, "params");
    const rawId = readField(body, "id");
    const id = readId(rawId);
    if (
      readField(body, "jsonrpc") !== "2.0" ||
      typeof method !== "string" ||
      (rawId !== undefined && id === undefined)
    ) {
      void writeReply(
        socket,
        errorResponse(null, MCPErrorCode.INVALID_REQUEST, "Invalid Request"),
      );
      return;
    }

    if (id === undefined) {
      if (method === "notifications/cancelled") {
        const cancelledId = readId(readField(params, "requestId"));
        if (cancelledId !== undefined) {
          pending.get(cancelledId)?.abort.abort();
        }
      }
      return;
    }

    const bytes = frame.length;
    if (
      pending.size >= MAX_PENDING_REQUESTS ||
      pendingBytes + bytes > MAX_PENDING_BYTES ||
      pending.has(id)
    ) {
      socket.destroy();
      return;
    }

    const isToolCall = method === MCPMethod.TOOLS_CALL;
    const admitted = isToolCall && accepting();
    const completion = Promise.withResolvers<void>();
    const abort = new AbortController();
    const finish = (): void => {
      if (pending.delete(id)) {
        pendingBytes -= bytes;
      }
      activeCalls.delete(completion.promise);
      completion.resolve();
    };
    pending.set(id, { abort, finish });
    pendingBytes += bytes;
    if (admitted) {
      activeCalls.add(completion.promise);
    }

    const respond = async (): Promise<void> => {
      const response: JsonRpcResponse =
        isToolCall && !admitted
          ? {
              jsonrpc: "2.0",
              id,
              result: toolError(
                "This turn is ending. No further tool calls can start.",
              ),
            }
          : await protocol.handleRequest(
              { jsonrpc: "2.0", method, params, id },
              abort.signal,
            );
      if (!abort.signal.aborted) {
        await writeReply(socket, response);
      }
    };
    void respond()
      .catch((error: Error) => {
        logger.error("[NativeAgent] MCP reply failed", error);
        socket.destroy();
      })
      .finally(finish);
  });
}

function listen(server: Server, socketPath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(socketPath, () => {
      server.off("error", reject);
      resolve();
    });
  });
}

/** Start the private MCP endpoint for a run's exact, already-authorized CoreTools. */
export async function startRunToolGateway({
  runDir,
  logger,
  locale = defaultLocale,
  signal,
  tools,
  call,
}: RunToolGatewayOptions): Promise<ResponseType<RunToolGateway>> {
  const { t } = scopedTranslation.scopedT(locale);
  const failed = (error: Error): ResponseType<RunToolGateway> => {
    logger.error("[NativeAgent] MCP gateway setup failed", error);
    return fail({
      message: t("errors.toolExecutionFailed"),
      errorType: ErrorResponseTypes.INTERNAL_ERROR,
    });
  };

  const cancelled = (): ResponseType<RunToolGateway> =>
    fail({
      message: t("errors.userDeclinedTool"),
      errorType: ErrorResponseTypes.INTERNAL_ERROR,
    });

  if (signal?.aborted) {
    return cancelled();
  }

  const socketPath = resolvePath(runDir, "tools.sock");
  const bridgePath = resolvePath(
    "src/vibe/agent/ai-stream/providers/native-agent/mcp-bridge.ts",
  );
  const granted = new Map(Object.entries(tools));
  const catalog: MCPTool[] = [];
  try {
    const dir = lstatSync(runDir);
    if (
      !dir.isDirectory() ||
      (dir.mode & 0o077) !== 0 ||
      dir.uid !== process.getuid?.()
    ) {
      return failed(
        new Error("Native tool gateway requires an owner-only run directory"),
      );
    }
    const maxSocketPathBytes = process.platform === "linux" ? 107 : 103;
    if (Buffer.byteLength(socketPath) > maxSocketPathBytes) {
      return failed(
        new Error(
          "Native tool gateway socket path exceeds the Unix socket path limit",
        ),
      );
    }
    accessSync(bridgePath);

    for (const [name, tool] of granted) {
      const inputSchema = await asSchema(tool.inputSchema).jsonSchema;
      if (inputSchema.type !== "object") {
        return failed(
          new Error(`Native tool ${name} must have an object input schema`),
        );
      }
      catalog.push({
        name,
        description: tool.description ?? "",
        inputSchema: { ...inputSchema, type: inputSchema.type },
      });
    }
  } catch (error) {
    return failed(parseError(error));
  }

  if (signal?.aborted) {
    return cancelled();
  }

  let admitting = true;
  let closing: Promise<void> | undefined;
  let boundSocket: { dev: number; ino: number } | undefined;
  const connections = new Set<Socket>();
  const activeCalls = new Set<Promise<void>>();
  const server = createServer((socket) => {
    if (closing || connections.size >= MAX_CONNECTIONS) {
      socket.destroy();
      return;
    }

    connections.add(socket);
    socket.once("close", () => connections.delete(socket));
    const protocol = new MCPToolSourceProtocol(logger, {
      protocolVersions: ["2025-03-26", "2025-06-18", "2025-11-25"],
      list: (): MCPToolsListResult => ({ tools: catalog }),
      call: async (
        { name, arguments: args },
        requestId,
        callSignal,
      ): Promise<MCPToolCallResult> => {
        const executionSignal = signal
          ? AbortSignal.any([signal, callSignal])
          : callSignal;
        if (executionSignal.aborted || socket.destroyed) {
          return toolError("Tool call cancelled.");
        }
        const tool = granted.get(name);
        if (!tool) {
          return toolError("Tool is unavailable in this run.");
        }
        return await call({
          name,
          tool,
          arguments: args ?? {},
          requestId,
          signal: executionSignal,
        });
      },
    });
    handleConnection(socket, protocol, () => admitting, activeCalls, logger);
  });

  const removeSocket = (): void => {
    try {
      const current = lstatSync(socketPath, { throwIfNoEntry: false });
      if (
        boundSocket &&
        current?.isSocket() &&
        current.dev === boundSocket.dev &&
        current.ino === boundSocket.ino
      ) {
        unlinkSync(socketPath);
      }
    } catch (error) {
      logger.error(
        "[NativeAgent] MCP socket cleanup failed",
        parseError(error),
      );
    }
  };
  const closeAdmission = (): void => {
    admitting = false;
  };
  const close = (): Promise<void> => {
    if (!closing) {
      closeAdmission();
      signal?.removeEventListener("abort", onAbort);
      closing = new Promise((resolve) => {
        server.close(() => {
          removeSocket();
          resolve();
        });
      });
      for (const socket of connections) {
        socket.destroy();
      }
    }
    return closing;
  };
  const onAbort = (): void => {
    void close();
  };

  try {
    await listen(server, socketPath);
    boundSocket = lstatSync(socketPath);
    chmodSync(socketPath, 0o600);
  } catch (error) {
    if (server.listening) {
      await close();
    }
    return failed(parseError(error));
  }

  server.on("error", (error) => {
    logger.error("[NativeAgent] MCP socket server failed", error);
    void close();
  });
  signal?.addEventListener("abort", onAbort, { once: true });
  if (signal?.aborted) {
    await close();
    return cancelled();
  }

  return success({
    socketPath,
    mcpServer: {
      name: "vibe",
      command: process.execPath,
      args: [bridgePath, socketPath],
      env: [],
    },
    closeAdmission,
    waitForIdle: async () => {
      while (activeCalls.size > 0) {
        await Promise.all(activeCalls);
      }
    },
    close,
  });
}
