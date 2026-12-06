import "server-only";

import type { WidgetData } from "../../../core/utils/json";
import { parseError } from "../../../core/utils/parse-error";
import type { EndpointLogger } from "../../../logger/types";
import type {
  JsonRpcError,
  JsonRpcRequest,
  JsonRpcResponse,
  MCPInitializeResult,
  MCPToolCallParams,
  MCPToolCallResult,
  MCPToolsListResult,
} from "../types";
import { MCPErrorCode, MCPMethod } from "../types";

export interface MCPToolSource {
  initialize?(): Promise<void>;
  list(): MCPToolsListResult | Promise<MCPToolsListResult>;
  call(
    params: MCPToolCallParams,
    requestId: string | number,
    signal: AbortSignal,
  ): Promise<MCPToolCallResult>;
  protocolVersions?: readonly string[];
}

/** Connection-scoped MCP JSON-RPC state. The caller supplies discovery and execution. */
export class MCPToolSourceProtocol {
  private initialized = false;
  private initializePromise: Promise<boolean> | null = null;
  private readonly activeToolCalls = new Map<
    AbortController,
    string | number
  >();

  constructor(
    private readonly logger: EndpointLogger,
    private readonly source: MCPToolSource,
  ) {}

  /**
   * Handle incoming JSON-RPC request
   */
  async handleRequest(
    request: JsonRpcRequest,
    signal?: AbortSignal,
  ): Promise<JsonRpcResponse> {
    this.logger.debug("[MCP Protocol] Received request", {
      method: request.method,
      id: request.id,
    });

    try {
      // Validate JSON-RPC version
      if (request.jsonrpc !== "2.0") {
        return this.fail(
          request.id ?? null,
          MCPErrorCode.INVALID_REQUEST,
          "Invalid JSON-RPC version",
        );
      }

      // Route to appropriate handler

      let result:
        | MCPInitializeResult
        | MCPToolsListResult
        | MCPToolCallResult
        | { [key: string]: never };

      switch (request.method) {
        case MCPMethod.INITIALIZE: {
          if (!request.params) {
            return this.fail(
              request.id ?? null,
              MCPErrorCode.INVALID_PARAMS,
              // eslint-disable-next-line i18next/no-literal-string
              "Initialize params are required",
            );
          }
          result = await this.startInitialize(request.params);
          break;
        }

        case MCPMethod.PING:
          result = await this.handlePing();
          break;

        case MCPMethod.TOOLS_LIST:
          if (!(await this.ensureInitialized())) {
            return this.fail(
              request.id ?? null,
              MCPErrorCode.INVALID_REQUEST,
              // eslint-disable-next-line i18next/no-literal-string
              "Server not initialized. Call initialize first.",
            );
          }

          result = await this.handleToolsList();
          break;

        case MCPMethod.TOOLS_CALL:
          if (!(await this.ensureInitialized())) {
            return this.fail(
              request.id ?? null,
              MCPErrorCode.INVALID_REQUEST,
              // eslint-disable-next-line i18next/no-literal-string
              "Server not initialized. Call initialize first.",
            );
          }
          const params = request.params;
          if (
            !params ||
            typeof params !== "object" ||
            Array.isArray(params) ||
            params instanceof Date ||
            !Object.hasOwn(params, "name") ||
            typeof params.name !== "string"
          ) {
            return this.fail(
              request.id ?? null,
              MCPErrorCode.INVALID_PARAMS,
              // eslint-disable-next-line i18next/no-literal-string
              "Tool call params are required",
            );
          }
          const args = Object.hasOwn(params, "arguments")
            ? params.arguments
            : undefined;
          if (
            args !== undefined &&
            (args === null ||
              typeof args !== "object" ||
              Array.isArray(args) ||
              args instanceof Date)
          ) {
            return this.fail(
              request.id ?? null,
              MCPErrorCode.INVALID_PARAMS,
              // eslint-disable-next-line i18next/no-literal-string
              "Tool arguments must be a JSON object",
            );
          }
          result = await this.handleToolCall(
            { name: params.name, arguments: args },
            request.id,
            signal,
          );
          break;

        default:
          return this.fail(
            request.id ?? null,
            MCPErrorCode.METHOD_NOT_FOUND,
            // eslint-disable-next-line i18next/no-literal-string
            `Method not found: ${request.method}`,
          );
      }

      return this.success(request.id ?? null, result);
    } catch (error) {
      const parsedError = parseError(error);
      this.logger.error("[MCP Protocol] Request handling failed", parsedError, {
        method: request.method,
        error: parsedError.message,
      });

      return this.fail(
        request.id ?? null,
        MCPErrorCode.INTERNAL_ERROR,
        parsedError.message,
      );
    }
  }

  /**
   * Start initialization and expose a promise that concurrent requests can
   * await while initialization is in flight.
   */
  private startInitialize(params: WidgetData): Promise<MCPInitializeResult> {
    let ready: Promise<boolean> | null = null;
    const run = (async (): Promise<MCPInitializeResult> => {
      const initResult = await this.handleInitialize(params);
      this.initialized = true;
      return initResult;
    })();
    ready = run.then(
      () => true,
      () => {
        if (this.initializePromise === ready) {
          this.initializePromise = null;
        }
        return false;
      },
    );
    this.initializePromise = ready;
    return run;
  }

  /**
   * Return true once initialized, awaiting an in-flight `initialize` request
   * if one has already been received. Returns false when no `initialize`
   * request has been received yet (or initialization failed).
   */
  private async ensureInitialized(): Promise<boolean> {
    if (this.initialized) {
      return true;
    }
    if (!this.initializePromise) {
      return false;
    }
    return await this.initializePromise;
  }

  /**
   * Handle initialize request
   */
  async handleInitialize(params: WidgetData): Promise<MCPInitializeResult> {
    const typedParams = params;
    const clientInfo =
      typeof typedParams === "object" &&
      typedParams !== null &&
      "clientInfo" in typedParams &&
      typeof typedParams.clientInfo === "object" &&
      typedParams.clientInfo !== null
        ? typedParams.clientInfo
        : null;
    const clientName =
      clientInfo && "name" in clientInfo ? String(clientInfo.name) : "unknown";
    const clientVersion =
      clientInfo && "version" in clientInfo
        ? String(clientInfo.version)
        : "unknown";
    const protocolVersion =
      typeof typedParams === "object" &&
      typedParams !== null &&
      "protocolVersion" in typedParams
        ? String(typedParams.protocolVersion)
        : "unknown";
    this.logger.debug(
      `[MCP Protocol] Init client=${clientName}@${clientVersion} protocol=${protocolVersion}`,
    );

    await this.source.initialize?.();

    return {
      protocolVersion: this.source.protocolVersions?.includes(protocolVersion)
        ? protocolVersion
        : "2024-11-05",
      capabilities: {
        tools: { listChanged: false },
      },
      serverInfo: {
        // eslint-disable-next-line i18next/no-literal-string
        name: "Vibe MCP Server",
        version: "1.0.0",
      },
    };
  }

  /**
   * Handle tools/list request
   */
  async handleToolsList(): Promise<MCPToolsListResult> {
    this.logger.debug("[MCP Protocol] Listing tools");

    const result = await this.source.list();
    this.logger.debug(
      `[MCP Protocol] Tools listed count=${result.tools.length}`,
    );
    return result;
  }

  /**
   * Handle tools/call request
   */
  async handleToolCall(
    params: MCPToolCallParams,
    requestId?: string | number,
    signal?: AbortSignal,
  ): Promise<MCPToolCallResult> {
    this.logger.debug("[MCP Protocol] Calling tool", {
      toolName: params.name,
      argumentsKeys: Object.keys(params.arguments ?? {}),
    });

    const callId = requestId ?? Date.now();
    const abortController = new AbortController();
    this.activeToolCalls.set(abortController, callId);
    try {
      const result = await this.source.call(
        params,
        callId,
        signal
          ? AbortSignal.any([signal, abortController.signal])
          : abortController.signal,
      );

      this.logger.debug("[MCP Protocol] Tool call complete", {
        toolName: params.name,
        isError: result.isError,
      });

      return result;
    } finally {
      this.activeToolCalls.delete(abortController);
    }
  }

  /**
   * Abort all in-flight tool calls (e.g. on transport disconnect)
   */
  abortAllToolCalls(): void {
    for (const [controller, id] of this.activeToolCalls) {
      this.logger.info("[MCP Protocol] Aborting in-flight tool call", { id });
      controller.abort(new Error("MCP connection closed"));
    }
    this.activeToolCalls.clear();
  }

  /**
   * Handle ping request
   */
  // eslint-disable-next-line @typescript-eslint/require-await
  async handlePing(): Promise<{ [key: string]: never }> {
    this.logger.debug("[MCP Protocol] Ping");
    return {};
  }

  /**
   * Create success response
   */
  private success(
    id: string | number | null,
    result:
      | MCPInitializeResult
      | MCPToolsListResult
      | MCPToolCallResult
      | { [key: string]: never },
  ): JsonRpcResponse {
    return {
      jsonrpc: "2.0",
      result,
      id,
    };
  }

  /**
   * Create error response
   */
  private fail(
    id: string | number | null,
    code: MCPErrorCode,
    message: string,
    data?: Record<string, WidgetData>,
  ): JsonRpcResponse {
    const error: JsonRpcError = {
      code,
      message,
      data,
    };

    return {
      jsonrpc: "2.0",
      error,
      id,
    };
  }
}
