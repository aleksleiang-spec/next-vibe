/**
 * MCP (Model Context Protocol) Type Definitions
 * Based on MCP Specification v1.0
 */

import type { JSONSchema7 } from "ai";
import type { z } from "zod";

import type { Methods } from "../../core/definition/enums";
import type { WidgetData } from "../../core/utils/json";
import type { BaseExecutionContext } from "../../execute-tool/repository/types";
import type { JwtPayloadType } from "../../identity/auth/types";
import type { UserRoleValue } from "../../identity/roles/enum";

/**
 * JSON-RPC 2.0 Base Types
 */
type JsonRpcVersion = "2.0";

/**
 * JSON-RPC Request (generic version)
 */

export interface JsonRpcRequest {
  jsonrpc: JsonRpcVersion;
  method: string;
  params?: WidgetData;
  id?: string | number;
}

/**
 * JSON-RPC Response (generic version)
 */

export interface JsonRpcResponse {
  jsonrpc: JsonRpcVersion;
  result?:
    | WidgetData
    | MCPInitializeResult
    | MCPToolsListResult
    | MCPToolCallResult;
  error?: JsonRpcError;
  id: string | number | null;
}

export interface JsonRpcError {
  code: number;
  message: string;
  data?: Record<string, WidgetData>;
}

/**
 * MCP Error Codes (JSON-RPC compatible)
 */
export enum MCPErrorCode {
  PARSE_ERROR = -32700,
  INVALID_REQUEST = -32600,
  METHOD_NOT_FOUND = -32601,
  INVALID_PARAMS = -32602,
  INTERNAL_ERROR = -32603,
  TOOL_NOT_FOUND = -32001,
  TOOL_EXECUTION_FAILED = -32002,
  PERMISSION_DENIED = -32003,
  AUTHENTICATION_FAILED = -32004,
}

/**
 * MCP Protocol Methods
 */
export enum MCPMethod {
  // Lifecycle
  INITIALIZE = "initialize",
  PING = "ping",

  // Tools
  TOOLS_LIST = "tools/list",
  TOOLS_CALL = "tools/call",

  // Prompts (future)
  PROMPTS_LIST = "prompts/list",
  PROMPTS_GET = "prompts/get",

  // Resources (future)
  RESOURCES_LIST = "resources/list",
  RESOURCES_READ = "resources/read",
}

export interface MCPInitializeResult {
  protocolVersion: string;
  capabilities: {
    tools?: { listChanged?: boolean };
    prompts?: { listChanged?: boolean };
    resources?: { subscribe?: boolean };
  };
  serverInfo: {
    name: string;
    version: string;
  };
}

/**
 * MCP Tool Definition
 */
export interface MCPTool {
  name: string;
  description: string;
  inputSchema: JSONSchema7 & { type: "object" };
}

export interface MCPToolsListResult {
  tools: MCPTool[];
  nextCursor?: string;
}

/**
 * MCP Tool Call
 */
export interface MCPToolCallParams {
  name: string;
  arguments?: Record<string, WidgetData>;
}

export interface MCPToolCallResult {
  content: MCPContent[];
  isError?: boolean;
}

export type MCPContent =
  | { type: "text"; text: string }
  | { type: "image"; data: string; mimeType: string }
  | { type: "resource"; uri: string; mimeType?: string };

/**
 * MCP Execution Context
 * Extends BaseExecutionContext with MCP-specific fields
 */
export interface MCPExecutionContext<
  TData = Record<string, WidgetData>,
> extends Omit<BaseExecutionContext<TData>, "user" | "requestId"> {
  /** More specific user type for MCP */
  user: JwtPayloadType;

  /** Request ID for tracking (required for MCP) */
  requestId: string | number;

  /** Optional abort signal to cancel long-running tool executions */
  signal: AbortSignal;
}

/**
 * MCP Tool Metadata extends shared SerializableToolMetadata
 * Uses same field names for consistency
 * Note: description, category, and tags are already translated strings
 */
export interface MCPToolMetadata {
  id: string; // Unique identifier
  toolName: string; // Tool name for serialization
  name: string;
  description: string;
  category?: string;
  tags: readonly string[];
  path: string; // API path
  routePath: string;
  definitionPath: string;
  method: Methods;
  allowedRoles: readonly UserRoleValue[];
  requiresAuth: boolean;
  requestSchema?: z.ZodTypeAny;
  responseSchema?: z.ZodTypeAny;
  aliases?: readonly string[];
}
