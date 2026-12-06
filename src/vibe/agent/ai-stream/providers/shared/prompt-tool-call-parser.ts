/**
 * Tool-call detection for prompt-engineered models (no native tool calling:
 * Uncensored LM, Venice, FreedomGPT, Gab). They are taught one canonical
 * format (`<tool_calls>[...]</tool_calls>`) but in practice also write the
 * formats they saw in training. Prod 2026-11 samples that were shown to the
 * user as text instead of running:
 *
 *   [Tool Calls]\n[{"name": "rename-thread", "arguments": {...}}]
 *   ```json\n{"name": "cortex-write", "arguments": {...}}\n```
 *   ### Tool Call:\n```json ...```
 *   <execute-tool toolName="rename-thread" input={...} callbackMode="endLoop"/>
 *   <tool_call>{"toolName": "rename-thread", "input": {...}}</tool_call>
 *   <tool_call>execute-tool><![CDATA[{...}]]></tool_call>   (GLM)
 *
 * Covered formats: canonical `<tool_calls>`; `<tool_call>`, `<function_call>`,
 * `<function_calls>`, `<tool_use>`, `<|tool_call|>`-style tags (JSON body,
 * Qwen3-Coder `<function=..><parameter=..>`, Anthropic `<invoke>`, GLM
 * `name<arg_key>..</arg_key><arg_value>..</arg_value>`); Llama
 * `<function=name>{...}</function>`; `<invoke name=..><parameter name=..>`;
 * `<tool-name attr=.. />` tags; ```json / ```tool_call fences; "Tool calls:",
 * "[Tool Calls]", "### Tool Call:", "[TOOL_CALLS]" headers; bare JSON call
 * objects/arrays at the start of a line. Entry shapes: {name, arguments},
 * {name, parameters}, {tool|tool_name, args}, {function: {name, arguments}}
 * (arguments as object or JSON string), {toolName, input} (execute-tool),
 * {action, action_input}, {tool_calls: [...]} wrappers, top-level
 * callbackMode.
 *
 * False-positive guard: every format except the canonical one only counts
 * when each call names a tool offered on this request. Anything else (a JSON
 * answer, a code block, prose mentioning "tool calls") stays visible text.
 */

import { parseError } from "next-vibe/core/utils/parse-error";
import { EXECUTE_TOOL_ALIAS } from "next-vibe/execute-tool/constants";
import type { EndpointLogger } from "next-vibe/logger/types";
import { z } from "zod";

export type JSONValue =
  | string
  | number
  | boolean
  | null
  | JSONValue[]
  | { [key: string]: JSONValue };

type JSONRecord = Record<string, JSONValue>;

export interface ParsedToolCall {
  name: string;
  arguments: JSONRecord;
  /**
   * Arguments the model sent as a string that is not a JSON object. Forwarded
   * as-is so the AI SDK reports invalid tool input and the model retries.
   */
  rawArguments?: string;
}

/** Offered tools: name -> parameter name -> declared JSON type. */
export type PromptToolIndex = ReadonlyMap<string, ReadonlyMap<string, string>>;

/** Undecided markup held back longer than this is released as text. */
export const MAX_PENDING_TOOL_CALL_CHARS = 80_000;

const CANONICAL_TAG = "<tool_calls>";

const parameterSchema = z.looseObject({
  properties: z
    .record(
      z.string(),
      z.looseObject({
        type: z.union([z.string(), z.array(z.string())]).optional(),
      }),
    )
    .optional(),
});

export function indexPromptTools(
  tools:
    | ReadonlyArray<{
        function: { name: string; parameters?: Record<string, JSONValue> };
      }>
    | undefined,
): PromptToolIndex | null {
  if (!tools || tools.length === 0) {
    return null;
  }
  const index = new Map<string, ReadonlyMap<string, string>>();
  for (const tool of tools) {
    const params = new Map<string, string>();
    const parsed = parameterSchema.safeParse(tool.function.parameters ?? {});
    for (const [key, schema] of Object.entries(
      parsed.success ? (parsed.data.properties ?? {}) : {},
    )) {
      const type = Array.isArray(schema.type) ? schema.type[0] : schema.type;
      if (type) {
        params.set(key, type);
      }
    }
    index.set(tool.function.name, params);
  }
  return index;
}

// ---------------------------------------------------------------------------
// Entry normalization
// ---------------------------------------------------------------------------

const jsonRecordSchema = z.record(z.string(), z.json());

function asRecord(value: JSONValue | undefined): JSONRecord | null {
  return value !== null &&
    value !== undefined &&
    typeof value === "object" &&
    !Array.isArray(value)
    ? value
    : null;
}

function stringField(record: JSONRecord, key: string): string | null {
  const value = record[key];
  return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
}

function argumentsRecord(value: JSONValue | undefined): {
  args: JSONRecord | null;
  raw?: string;
} {
  if (value === undefined || value === null) {
    return { args: null };
  }
  const record = asRecord(value);
  if (record) {
    return { args: record };
  }
  if (typeof value !== "string") {
    return { args: null };
  }
  if (value.trim() === "") {
    return { args: {} };
  }
  try {
    const parsed = jsonRecordSchema.safeParse(JSON.parse(value));
    return parsed.success ? { args: parsed.data } : { args: null, raw: value };
  } catch {
    return { args: null, raw: value };
  }
}

const NAME_KEYS = ["name", "tool", "tool_name", "recipient_name", "action"];
const ARG_KEYS = [
  "arguments",
  "parameters",
  "args",
  "input",
  "params",
  "action_input",
];

type EntryResult = ParsedToolCall | "nameless";

function normalizeEntry(
  entry: JSONValue,
  tools: PromptToolIndex | null,
): EntryResult[] {
  if (Array.isArray(entry)) {
    return entry.flatMap((item) => normalizeEntry(item, tools));
  }
  const record = asRecord(entry);
  if (!record) {
    return ["nameless"];
  }
  if (Array.isArray(record["tool_calls"])) {
    return normalizeEntry(record["tool_calls"], tools);
  }
  const functionCall = asRecord(record["function_call"]);
  if (functionCall) {
    return normalizeEntry(functionCall, tools);
  }

  // Echo of a stored call row: {"toolName":"execute-tool","request":{...}}.
  // Run the request itself (echoes with a "response" are dropped earlier).
  const request = asRecord(record["request"]);
  if (
    request &&
    stringField(request, "toolName") &&
    !stringField(record, "name")
  ) {
    return normalizeEntry(request, tools);
  }

  const fn = asRecord(record["function"]);
  let name =
    NAME_KEYS.map((key) => stringField(record, key)).find(Boolean) ??
    (fn ? stringField(fn, "name") : null) ??
    stringField(record, "function");
  let argSource: JSONValue | undefined =
    ARG_KEYS.map((key) => record[key]).find((value) => value !== undefined) ??
    fn?.["arguments"] ??
    fn?.["parameters"];

  // execute-tool shape: {"toolName": "rename-thread", "input": {...}}
  const wrapped = stringField(record, "toolName");
  if (!name && wrapped) {
    if (tools?.has(wrapped) && !tools.has(EXECUTE_TOOL_ALIAS)) {
      name = wrapped;
      argSource = record["input"] ?? record["arguments"];
    } else {
      name = EXECUTE_TOOL_ALIAS;
      argSource = record;
    }
  }
  if (!name) {
    return ["nameless"];
  }
  name = name.replace(/^functions\./, "");

  const { args, raw } = argumentsRecord(argSource);
  const result: ParsedToolCall = { name, arguments: args ?? {} };
  if (raw !== undefined) {
    result.rawArguments = raw;
  }
  // Models often put callbackMode next to the arguments instead of inside.
  const callbackMode = record["callbackMode"];
  if (
    args &&
    argSource !== record &&
    typeof callbackMode === "string" &&
    args["callbackMode"] === undefined
  ) {
    result.arguments = { ...args, callbackMode };
  }
  return [result];
}

/**
 * Normalize a parsed tool-call JSON value (array, one call object, or a
 * wrapper). An entry without a tool name is dropped and logged: forwarding it
 * made the AI SDK throw "Expected 'function.name' to be a string." and the
 * whole turn ended in an error bubble (prod 2026-11-26/27, Uncensored LM and
 * GLM 5.3 Flash sending rename-thread arguments without the name).
 */
export function normalizePromptToolCalls(
  parsed: JSONValue,
  logger: EndpointLogger | null,
  tools: PromptToolIndex | null = null,
): ParsedToolCall[] | null {
  if (parsed === null || typeof parsed !== "object") {
    return null;
  }
  const entries = normalizeEntry(parsed, tools);
  const calls = entries.filter(
    (entry): entry is ParsedToolCall => entry !== "nameless",
  );
  const dropped = entries.length - calls.length;
  if (dropped > 0) {
    logger?.warn("Prompt tool call without a tool name dropped", {
      droppedCount: dropped,
      entryCount: entries.length,
      entryKeys: Object.keys(asRecord(parsed) ?? {}).slice(0, 10),
    });
  }
  return calls;
}

// ---------------------------------------------------------------------------
// JSON parsing with repair
// ---------------------------------------------------------------------------

const adjacentToolCallObject = z.object({
  name: z.string().min(1),
  arguments: z.record(z.string(), z.json()),
});

const adjacentToolCallObjects = z.array(adjacentToolCallObject).min(2);

const adjacentToolCallArrays = z.array(z.array(adjacentToolCallObject)).min(2);

/**
 * Strip ASCII control characters (0x00–0x1F) that are invalid inside JSON strings,
 * except for the three whitespace escapes JSON allows (\t \n \r).
 * Models occasionally emit CAN/NAK/etc. inside tool-call IDs, which breaks JSON.parse.
 */
function stripControlChars(s: string): string {
  // eslint-disable-next-line no-control-regex
  return s.replaceAll(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "");
}

function parseJson(text: string): JSONValue | undefined {
  try {
    const parsed = z.json().safeParse(JSON.parse(text));
    return parsed.success ? parsed.data : undefined;
  } catch {
    return undefined;
  }
}

function jsonFailureToken(text: string, offset: number): string | null {
  if (offset < 0 || offset > text.length) {
    return null;
  }
  const token = text[offset];
  if (token === undefined) {
    return "end";
  }
  if ('[]{}:,"'.includes(token)) {
    return token;
  }
  if (/\s/.test(token)) {
    return "space";
  }
  return /[0-9]/.test(token) ? "digit" : "other";
}

/**
 * Parse a tool-call JSON body with progressive cleanup. `logger` null keeps
 * it quiet (used for speculative formats where a failure just means "text").
 */
export function tryParseToolCallsJson(
  raw: string,
  logger: EndpointLogger | null,
  tools: PromptToolIndex | null = null,
): ParsedToolCall[] | null {
  const normalize = (value: JSONValue | undefined): ParsedToolCall[] | null =>
    value === undefined ? null : normalizePromptToolCalls(value, logger, tools);
  const trimmed = raw.trim();

  // First attempt: minimal cleanup (strip invalid control chars, trailing commas)
  const stripped = stripControlChars(trimmed);
  let jsonStr = stripped;
  jsonStr = jsonStr.replaceAll(/,(\s*[}\]])/g, "$1");
  const first = normalize(parseJson(jsonStr));
  if (first) {
    return first;
  }

  // Some models repeat the array wrapper instead of adding calls to the
  // existing array. Join complete arrays without changing argument strings.
  const adjacentArrays = trimmed.replaceAll(
    /"(?:[^"\\]|\\[\s\S])*"|\]\s*\[/g,
    (part) => (part.startsWith('"') ? part : "],["),
  );
  const adjacent = adjacentToolCallArrays.safeParse(
    parseJson(`[${adjacentArrays}]`),
  );
  if (adjacent.success) {
    const toolCalls = adjacent.data.flat();
    logger?.info("Parsed adjacent tool-call arrays", {
      arrayCount: adjacent.data.length,
      toolCallCount: toolCalls.length,
    });
    return toolCalls;
  }

  // Some models emit multiple tool-call objects inside one array (or back to
  // back) without a comma between `}` and `{` (prod 2026-12-06: UncensoredLM
  // closed array failing at `{` with Expected ','). Insert the missing comma
  // outside quoted strings and require every entry to be a complete tool call.
  const adjacentObjects = jsonStr.replaceAll(
    /"(?:[^"\\]|\\[\s\S])*"|\}\s*\{/g,
    (part) => (part.startsWith('"') ? part : "},{"),
  );
  if (adjacentObjects !== jsonStr) {
    const wrappedObjects =
      trimmed.startsWith("[") && trimmed.endsWith("]")
        ? adjacentObjects
        : `[${adjacentObjects}]`;
    const parsedObjects = adjacentToolCallObjects.safeParse(
      parseJson(wrappedObjects),
    );
    if (parsedObjects.success) {
      logger?.info("Parsed adjacent tool-call objects", {
        toolCallCount: parsedObjects.data.length,
      });
      return parsedObjects.data;
    }
  }

  // Some models emit a short non-JSON prefix inside `<tool_calls>` (e.g.
  // `json\n...` or `(` instead of `[`), omit the opening `[` before one or more
  // call objects while keeping the closing `]`, or omit the opening `[{` and
  // closing `}` around `"name": ..., "arguments": {...}]` (prod 2026-12-06:
  // UncensoredLM closed block with markupBodyKind="text-or-empty",
  // startsWithArray=false, endsWithArray=true, openContainers=0,
  // unmatchedClosingDelimiters=1).
  if (!jsonStr.startsWith("[")) {
    if (jsonStr.startsWith("{") && jsonStr.endsWith("]")) {
      const prepended = normalize(parseJson(`[${jsonStr}`));
      if (prepended) {
        logger?.info(
          "Parsed tool calls after prepending opening array bracket",
        );
        return prepended;
      }
    }
    if (jsonStr.startsWith('"') && jsonStr.endsWith("]")) {
      const wrappedEntry = normalize(parseJson(`[{${jsonStr.slice(0, -1)}}]`));
      if (wrappedEntry) {
        logger?.info(
          "Parsed tool calls after restoring missing opening wrapper",
        );
        return wrappedEntry;
      }
    }
    const firstBracket = jsonStr.indexOf("[");
    const firstBrace = jsonStr.indexOf("{");
    const firstOpener =
      firstBracket >= 0 && (firstBrace < 0 || firstBracket < firstBrace)
        ? firstBracket
        : firstBrace;
    if (firstOpener > 0 && !jsonStr.slice(0, firstOpener).includes('"')) {
      const candidate = jsonStr.slice(firstOpener);
      const unwrapped = normalize(
        parseJson(
          candidate.startsWith("{") && candidate.endsWith("]")
            ? `[${candidate}`
            : candidate,
        ),
      );
      if (unwrapped) {
        logger?.info(
          "Parsed tool calls after stripping leading non-JSON prefix",
        );
        return unwrapped;
      }
    }
  }

  // Second attempt: aggressive cleanup
  jsonStr = stripped.replaceAll(/\s+/g, " ");
  jsonStr = jsonStr.replaceAll(/,(\s*[}\]])/g, "$1");
  const openBraces = (jsonStr.match(/{/g) || []).length;
  const closeBraces = (jsonStr.match(/}/g) || []).length;
  if (openBraces > closeBraces) {
    jsonStr = jsonStr.replace(/]$/, `${"}".repeat(openBraces - closeBraces)}]`);
  }
  const cleaned = normalize(parseJson(jsonStr));
  if (cleaned) {
    logger?.info("Parsed tool calls after cleanup");
    return cleaned;
  }

  // Third attempt: truncate trailing garbage after the last closing bracket
  const truncated = jsonStr.slice(0, jsonStr.lastIndexOf("]") + 1);
  if (truncated) {
    const parsed = normalize(parseJson(truncated));
    if (parsed) {
      logger?.info("Parsed tool calls after truncation");
      return parsed;
    }
  }

  // Fourth attempt: repair unescaped quotes / raw newlines inside strings and
  // close anything a truncated generation left open.
  const { text: repaired, shape } = repairToolCallsJson(stripped);
  try {
    const parsed = normalizePromptToolCalls(
      z.json().parse(JSON.parse(repaired)),
      logger,
      tools,
    );
    if (parsed) {
      logger?.info("Parsed tool calls after structural repair");
      return parsed;
    }
  } catch (error) {
    if (logger) {
      const parsedError = parseError(error);
      const message = parsedError.message;
      const position = Number(/position (\d+)/.exec(message)?.[1] ?? -1);
      // The parser message carries the offset. As the logged error it became
      // part of the stored message, so every failure opened its own row.
      logger.error("Failed to parse tool calls JSON", {
        rawLength: raw.length,
        repairedLength: repaired.length,
        parserStage: "structural-repair",
        parserFailureKind: /unterminated string/i.test(message)
          ? "unterminated-string"
          : /unexpected end|end of (data|input)/i.test(message)
            ? "unexpected-end"
            : /expected|unexpected/i.test(message)
              ? "unexpected-token"
              : "other",
        parserErrorOffset: position >= 0 ? position : null,
        startsWithArray: trimmed.startsWith("["),
        endsWithArray: trimmed.endsWith("]"),
        parserRepairEvidence: {
          ...shape,
          adjacentArraySeparator: adjacentArrays !== trimmed,
          // Bun's parser can name an expected delimiter without an offset.
          // Do not save an unexpected token, identifier or error excerpt.
          expectedDelimiter: /Expected '(]|}|,|:)'/.exec(message)?.[1] ?? null,
          tokenAtOffset: jsonFailureToken(repaired, position),
          unrecognizedToken: /unrecognized token/i.test(message),
        },
      });
    }
  }
  return null;
}

const VALID_JSON_ESCAPES = '"\\/bfnrtu';

/**
 * Best-effort structural repair of LLM-emitted JSON:
 * - raw newlines/tabs inside strings are escaped
 * - a `"` inside a string that isn't followed by a JSON delimiter is a literal quote
 * - an unterminated string and unclosed `{`/`[` (truncated output) are closed
 * - invalid escapes (`\'`) lose their backslash
 */
function repairToolCallsJson(input: string): {
  text: string;
  shape: {
    openContainers: number;
    unmatchedClosingDelimiters: number;
    unclosedString: boolean;
    danglingEscape: boolean;
  };
} {
  const closers: string[] = [];
  let out = "";
  let inString = false;
  let escaped = false;
  let unmatchedClosingDelimiters = 0;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];

    if (inString) {
      if (escaped) {
        // An escape JSON doesn't know (models write `\'`, prod 2026-11-16):
        // drop the backslash, keep the character.
        out = VALID_JSON_ESCAPES.includes(ch)
          ? out + ch
          : out.slice(0, -1) + ch;
        escaped = false;
      } else if (ch === "\\") {
        out += ch;
        escaped = true;
      } else if (ch === '"') {
        const next = input.slice(i + 1).trimStart()[0];
        if (next === undefined || ",}]:".includes(next)) {
          out += ch;
          inString = false;
        } else {
          out += '\\"';
        }
      } else if (ch === "\n") {
        out += "\\n";
      } else if (ch === "\r") {
        out += "\\r";
      } else if (ch === "\t") {
        out += "\\t";
      } else {
        out += ch;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
    } else if (ch === "{") {
      closers.push("}");
    } else if (ch === "[") {
      closers.push("]");
    } else if (ch === "}" || ch === "]") {
      if (closers.length === 0) {
        unmatchedClosingDelimiters++;
        continue;
      }
      if (closers.pop() !== ch) {
        unmatchedClosingDelimiters++;
      }
    }
    out += ch;
  }

  if (inString) {
    out += '"';
  }
  out = out.replaceAll(/,(\s*)$/g, "$1");
  return {
    text: out + closers.toReversed().join(""),
    shape: {
      openContainers: closers.length,
      unmatchedClosingDelimiters,
      unclosedString: inString,
      danglingEscape: escaped,
    },
  };
}

// ---------------------------------------------------------------------------
// Scanner
// ---------------------------------------------------------------------------

export interface ToolCallBlock {
  /** Offset of the block (header / tag / fence) in the scanned content. */
  start: number;
  end: number;
  calls: ParsedToolCall[];
  /** The documented `<tool_calls>` block: hidden even when it fails to parse. */
  canonical: boolean;
}

export interface ToolCallScan {
  blocks: ToolCallBlock[];
  /** Streaming only: undecided markup starts here and must be held back. */
  holdFrom: number | null;
}

type Classified =
  | { kind: "call"; end: number; calls: ParsedToolCall[] }
  | { kind: "text" }
  | { kind: "pending" };

const TEXT: Classified = { kind: "text" };
const PENDING: Classified = { kind: "pending" };

interface ScanContext {
  content: string;
  tools: PromptToolIndex | null;
  final: boolean;
  logger: EndpointLogger | null;
}

const WRAPPER_TAGS = [
  "tool_call",
  "tool_calls",
  "function_call",
  "function_calls",
  "functioncall",
  "toolcall",
  "tool_use",
  "tool_code",
];
const WRAPPER_OPEN =
  /<\|?(tool_calls?|function_calls?|functioncall|toolcall|tool_use|tool_code)(?:_start|_begin|_section_begin)?\|?>/iy;
const WRAPPER_CLOSE =
  /<\/(?:tool_calls?|function_calls?|functioncall|toolcall|tool_use|tool_code)\s*>|<\|\/(?:tool_calls?|function_calls?|toolcall)\|>|<\|(?:tool_calls?|function_calls?)_(?:end|section_end)\|>|<\|end_tool_calls?\|>/i;
const HEADER_LITERALS = [
  "tool call",
  "tool calls",
  "function call",
  "function calls",
  "example tool call",
  "example function call",
];
/** Keys a JSON call object starts with, at the start of a line. */
const BARE_KEYS = [
  "name",
  "tool",
  "tool_name",
  "toolName",
  "function",
  // OpenAI shape: {"id": "call_1", "type": "function", "function": {...}}
  "id",
  "type",
];
/** Inside a fence / after a header the JSON may also start with these. */
const BODY_KEYS = [
  ...BARE_KEYS,
  "recipient_name",
  "action",
  "tool_calls",
  "function_call",
];

function escapeRegex(value: string): string {
  return value.replaceAll(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function toolTagRegex(tools: PromptToolIndex): RegExp | null {
  const names = [...tools.keys()]
    .filter((name) => !WRAPPER_TAGS.includes(name.toLowerCase()))
    .map(escapeRegex);
  return names.length > 0
    ? new RegExp(`<(${names.join("|")})(?=[\\s/>])`, "g")
    : null;
}

const regexCache = new WeakMap<PromptToolIndex, RegExp | null>();
function cachedToolTagRegex(tools: PromptToolIndex): RegExp | null {
  if (!regexCache.has(tools)) {
    regexCache.set(tools, toolTagRegex(tools));
  }
  return regexCache.get(tools) ?? null;
}

/**
 * Find tool-call blocks in `content` from `from` on. With `final` false
 * (streaming) a candidate that cannot be decided yet stops the scan and is
 * reported as `holdFrom`; with `final` true every candidate is decided.
 */
export function scanToolCalls(
  content: string,
  from: number,
  tools: PromptToolIndex | null,
  final: boolean,
  logger: EndpointLogger | null,
): ToolCallScan {
  const ctx: ScanContext = { content, tools, final, logger };
  const blocks: ToolCallBlock[] = [];
  let pos = from;
  while (pos < content.length) {
    const start = nextCandidate(ctx, pos);
    if (start === null) {
      break;
    }
    const result = classifyAt(ctx, start);
    if (result.kind === "pending") {
      if (
        !final &&
        content.length - start <= MAX_PENDING_TOOL_CALL_CHARS &&
        blocks.length === 0
      ) {
        return { blocks, holdFrom: start };
      }
      pos = start + 1;
      continue;
    }
    if (result.kind === "text") {
      pos = start + 1;
      continue;
    }
    blocks.push({
      start,
      end: result.end,
      calls: result.calls,
      canonical: content.startsWith(CANONICAL_TAG, start),
    });
    pos = Math.max(result.end, start + 1);
  }
  if (!final && blocks.length === 0) {
    const tail = partialTail(ctx, from);
    if (tail !== null) {
      return { blocks, holdFrom: tail };
    }
  }
  return { blocks, holdFrom: null };
}

/** Earliest offset >= pos where a tool-call format may begin. */
function nextCandidate(ctx: ScanContext, pos: number): number | null {
  const { content, tools } = ctx;
  let best = content.indexOf(CANONICAL_TAG, pos);
  const consider = (index: number): void => {
    if (index >= 0 && (best < 0 || index < best)) {
      best = index;
    }
  };
  if (!tools) {
    return best < 0 ? null : best;
  }
  const tagRegex =
    /<(?:\|?(?:tool_calls?|function_calls?|functioncall|toolcall|tool_use|tool_code)(?:_start|_begin|_section_begin)?\|?>|function=|invoke\s)/gi;
  tagRegex.lastIndex = pos;
  consider(tagRegex.exec(content)?.index ?? -1);
  const named = cachedToolTagRegex(tools);
  if (named) {
    named.lastIndex = pos;
    consider(named.exec(content)?.index ?? -1);
  }
  const lineRegex =
    /(?<=^|\n)[ \t]*(?=```|~~~|[{[#*>]|(?:example\s+)?(?:tool|function)[ _-]?calls?\b)/gi;
  lineRegex.lastIndex = pos;
  const line = lineRegex.exec(content);
  if (line) {
    consider(line.index + line[0].length);
  }
  return best < 0 ? null : best;
}

function classifyAt(ctx: ScanContext, start: number): Classified {
  const { content } = ctx;
  if (content.startsWith(CANONICAL_TAG, start)) {
    return classifyCanonical(ctx, start);
  }
  if (!ctx.tools) {
    return TEXT;
  }
  const ch = content[start];
  if (ch === "<") {
    return classifyTag(ctx, start);
  }
  if (content.startsWith("```", start) || content.startsWith("~~~", start)) {
    return classifyFence(ctx, start);
  }
  if (ch === "[") {
    // "[Tool Calls]" header or a bare JSON array.
    const header = classifyHeader(ctx, start);
    return header.kind === "text" ? classifyBareJson(ctx, start) : header;
  }
  if (ch === "{") {
    return classifyBareJson(ctx, start);
  }
  return classifyHeader(ctx, start);
}

// --- canonical -------------------------------------------------------------

function classifyCanonical(ctx: ScanContext, start: number): Classified {
  const { content } = ctx;
  const bodyStart = start + CANONICAL_TAG.length;
  // `</tool_calls]`: the closing tag finished with the array bracket and the
  // array itself left open (venice-uncensored-1-2, prod 2026-12-04).
  const close = /<\/tool_calls?\s*[>\]]/g;
  close.lastIndex = bodyStart;
  const closeMatch = close.exec(content);
  if (!closeMatch && !ctx.final) {
    // Streaming: the rest is markup until the response ends.
    return { kind: "call", end: content.length, calls: [] };
  }
  const end = closeMatch
    ? closeMatch.index + closeMatch[0].length
    : content.length;
  let body = content
    .slice(bodyStart, closeMatch ? closeMatch.index : undefined)
    .trim();
  body = stripFence(stripCdata(body));
  if (body === "") {
    return { kind: "call", end, calls: [] };
  }
  if (body.startsWith("<")) {
    const nested = parseTaggedBody(ctx, body);
    return { kind: "call", end, calls: nested ?? [] };
  }
  // Without the closing tag only a complete array counts (an unterminated
  // block - a runaway cut off at the cap - never runs).
  if (!closeMatch && !(body.startsWith("[") && body.endsWith("]"))) {
    return { kind: "call", end, calls: [] };
  }
  const calls = tryParseToolCallsJson(
    body.startsWith("{") && !body.endsWith("]") ? `[${body}]` : body,
    ctx.logger,
    ctx.tools,
  );
  return { kind: "call", end, calls: calls ?? [] };
}

// --- tags --------------------------------------------------------------------

function classifyTag(ctx: ScanContext, start: number): Classified {
  const { content } = ctx;
  WRAPPER_OPEN.lastIndex = start;
  const wrapper = WRAPPER_OPEN.exec(content);
  if (wrapper) {
    return classifyWrapper(ctx, start + wrapper[0].length);
  }
  if (content.startsWith("<function=", start)) {
    return classifyFunctionEquals(ctx, start);
  }
  if (/^<invoke\s/i.test(content.slice(start, start + 8))) {
    return classifyInvoke(ctx, start);
  }
  return classifyToolNameTag(ctx, start);
}

function classifyWrapper(ctx: ScanContext, bodyStart: number): Classified {
  const { content } = ctx;
  const rest = content.slice(bodyStart);
  const closeMatch = WRAPPER_CLOSE.exec(rest);
  let body: string;
  let end: number;
  if (closeMatch) {
    body = rest.slice(0, closeMatch.index);
    end = bodyStart + closeMatch.index + closeMatch[0].length;
  } else {
    const lead = rest.length - rest.trimStart().length;
    const trimmed = rest.trimStart();
    const jsonEnd =
      trimmed.startsWith("{") || trimmed.startsWith("[")
        ? balancedJsonEnd(trimmed, 0)
        : null;
    if (jsonEnd !== null) {
      body = trimmed.slice(0, jsonEnd);
      end = bodyStart + lead + jsonEnd;
    } else if (!ctx.final) {
      return PENDING;
    } else {
      body = rest;
      end = content.length;
    }
  }
  const calls = parseBody(ctx, body);
  return calls ? { kind: "call", end, calls } : TEXT;
}

/** Llama / Qwen3-Coder: `<function=name>{json}</function>` or `<parameter=k>`. */
function classifyFunctionEquals(ctx: ScanContext, start: number): Classified {
  const { content } = ctx;
  const head = /<function=([\w.:-]+)>/y;
  head.lastIndex = start;
  const match = head.exec(content);
  if (!match) {
    return !ctx.final && !content.slice(start).includes(">") ? PENDING : TEXT;
  }
  const bodyStart = start + match[0].length;
  const closeAt = content.indexOf("</function>", bodyStart);
  let body: string;
  let end: number;
  if (closeAt >= 0) {
    body = content.slice(bodyStart, closeAt);
    end = closeAt + "</function>".length;
  } else {
    const trimmed = content.slice(bodyStart).trimStart();
    const lead = content.length - bodyStart - trimmed.length;
    const jsonEnd = trimmed.startsWith("{")
      ? balancedJsonEnd(trimmed, 0)
      : null;
    if (jsonEnd !== null) {
      body = trimmed.slice(0, jsonEnd);
      end = bodyStart + lead + jsonEnd;
    } else if (!ctx.final) {
      return PENDING;
    } else {
      body = content.slice(bodyStart);
      end = content.length;
    }
  }
  const call = namedCall(ctx, match[1], body);
  return call ? { kind: "call", end, calls: [call] } : TEXT;
}

/** Anthropic-style `<invoke name="x"><parameter name="k">v</parameter></invoke>`. */
function classifyInvoke(ctx: ScanContext, start: number): Classified {
  const { content } = ctx;
  const closeAt = content.indexOf("</invoke>", start);
  if (closeAt < 0 && !ctx.final) {
    return PENDING;
  }
  const end = closeAt >= 0 ? closeAt + "</invoke>".length : content.length;
  const calls = parseInvokes(ctx, content.slice(start, end));
  return calls ? { kind: "call", end, calls } : TEXT;
}

/** `<execute-tool toolName="x" input={...} callbackMode="endLoop"/>` */
function classifyToolNameTag(ctx: ScanContext, start: number): Classified {
  const { content, tools } = ctx;
  const nameMatch = /<([\w.:-]+)/y;
  nameMatch.lastIndex = start;
  const name = nameMatch.exec(content)?.[1];
  if (!name || !tools?.has(name)) {
    return TEXT;
  }
  const attrs = parseAttributes(content, start + 1 + name.length);
  if (attrs === "incomplete") {
    return ctx.final ? TEXT : PENDING;
  }
  if (attrs === null) {
    return TEXT;
  }
  const params = tools.get(name);
  const args: JSONRecord = {};
  for (const [key, value] of attrs.values) {
    args[key] = coerceValue(value, params?.get(key));
  }
  if (attrs.selfClosing) {
    return { kind: "call", end: attrs.end, calls: [{ name, arguments: args }] };
  }
  const closeTag = `</${name}>`;
  const closeAt = content.indexOf(closeTag, attrs.end);
  if (closeAt < 0 && !ctx.final) {
    return PENDING;
  }
  const body = content
    .slice(attrs.end, closeAt >= 0 ? closeAt : undefined)
    .trim();
  const end = closeAt >= 0 ? closeAt + closeTag.length : content.length;
  if (body !== "") {
    const fromBody = bodyArguments(stripCdata(body), params);
    if (!fromBody) {
      return TEXT;
    }
    Object.assign(args, fromBody);
  }
  return { kind: "call", end, calls: [{ name, arguments: args }] };
}

interface Attributes {
  values: Array<[string, string]>;
  end: number;
  selfClosing: boolean;
}

/** Attribute list of a tag: key="v" | key='v' | key={json} | key=token. */
function parseAttributes(
  content: string,
  from: number,
): Attributes | "incomplete" | null {
  const values: Array<[string, string]> = [];
  let i = from;
  while (true) {
    while (i < content.length && /\s/.test(content[i])) {
      i++;
    }
    if (i >= content.length) {
      return "incomplete";
    }
    if (content.startsWith("/>", i)) {
      return { values, end: i + 2, selfClosing: true };
    }
    if (content[i] === "/") {
      return i + 1 >= content.length ? "incomplete" : null;
    }
    if (content[i] === ">") {
      return { values, end: i + 1, selfClosing: false };
    }
    const key = /[\w:-]+/y;
    key.lastIndex = i;
    const keyMatch = key.exec(content);
    if (!keyMatch) {
      return null;
    }
    i += keyMatch[0].length;
    while (i < content.length && /\s/.test(content[i])) {
      i++;
    }
    if (i >= content.length) {
      return "incomplete";
    }
    if (content[i] !== "=") {
      values.push([keyMatch[0], "true"]);
      continue;
    }
    i++;
    while (i < content.length && /\s/.test(content[i])) {
      i++;
    }
    if (i >= content.length) {
      return "incomplete";
    }
    const quote = content[i];
    if (quote === '"' || quote === "'") {
      let j = i + 1;
      while (j < content.length && content[j] !== quote) {
        j += content[j] === "\\" ? 2 : 1;
      }
      if (j >= content.length) {
        return "incomplete";
      }
      values.push([keyMatch[0], content.slice(i + 1, j)]);
      i = j + 1;
    } else if (quote === "{" || quote === "[") {
      const end = balancedJsonEnd(content, i);
      if (end === null) {
        return "incomplete";
      }
      values.push([keyMatch[0], content.slice(i, end)]);
      i = end;
    } else {
      const token = /[^\s/>]+/y;
      token.lastIndex = i;
      const tokenMatch = token.exec(content);
      if (!tokenMatch) {
        return null;
      }
      values.push([keyMatch[0], tokenMatch[0]]);
      i += tokenMatch[0].length;
    }
  }
}

// --- fences / headers / bare JSON -------------------------------------------

function classifyFence(ctx: ScanContext, start: number): Classified {
  const { content } = ctx;
  const marker = content.slice(start, start + 3);
  const newline = content.indexOf("\n", start);
  const langLine = content.slice(start + 3, newline < 0 ? undefined : newline);
  const lang = langLine.trim().toLowerCase();
  const allowed = [
    "",
    "json",
    "json5",
    "jsonc",
    "xml",
    "tool_call",
    "tool_calls",
    "tool_code",
    "tool",
    "tools",
    "function_call",
    "function_calls",
  ];
  if (newline < 0) {
    if (ctx.final) {
      return TEXT;
    }
    return allowed.some((candidate) => candidate.startsWith(lang))
      ? PENDING
      : TEXT;
  }
  if (!allowed.includes(lang)) {
    return TEXT;
  }
  const bodyStart = newline + 1;
  const prefix = bodyLooksLikeCall(ctx, bodyStart, BODY_KEYS);
  if (prefix !== "yes") {
    return prefix;
  }
  const closeRegex = new RegExp(`\\n[ \\t]*${escapeRegex(marker)}`, "g");
  closeRegex.lastIndex = bodyStart - 1;
  const closeMatch = closeRegex.exec(content);
  if (!closeMatch && !ctx.final) {
    return PENDING;
  }
  const body = content.slice(
    bodyStart,
    closeMatch ? closeMatch.index : undefined,
  );
  const end = closeMatch
    ? closeMatch.index + closeMatch[0].length
    : content.length;
  const calls = parseBody(ctx, body);
  return calls ? { kind: "call", end, calls } : TEXT;
}

function normalizeHeader(text: string): string {
  return text
    .replace(/^[#*>\s[]+/, "")
    .toLowerCase()
    .replaceAll(/[ _-]+/g, " ");
}

/** "[Tool Calls]", "Tool calls:", "### Tool Call:", "**Example Tool Call:**". */
function classifyHeader(ctx: ScanContext, start: number): Classified {
  const { content } = ctx;
  const newline = content.indexOf("\n", start);
  const line = content.slice(start, newline < 0 ? undefined : newline);
  const header =
    /^[#*>\s[]*(?:example\s+)?(?:tool|function)[ _-]?calls?\b\s*\]?[*:\s]*\]?[*:]*[ \t]*/i.exec(
      line,
    );
  if (!header) {
    const normalized = normalizeHeader(line);
    const couldGrow =
      newline < 0 &&
      !ctx.final &&
      (normalized === "" ||
        HEADER_LITERALS.some((literal) => literal.startsWith(normalized)));
    return couldGrow ? PENDING : TEXT;
  }
  let bodyStart = start + header[0].length;
  while (bodyStart < content.length && /\s/.test(content[bodyStart])) {
    bodyStart++;
  }
  if (bodyStart >= content.length) {
    return ctx.final ? TEXT : PENDING;
  }
  const ch = content[bodyStart];
  let inner: Classified;
  if (
    content.startsWith("```", bodyStart) ||
    content.startsWith("~~~", bodyStart)
  ) {
    inner = classifyFence(ctx, bodyStart);
  } else if (ch === "{" || ch === "[") {
    inner = classifyJsonAt(ctx, bodyStart, BODY_KEYS);
  } else if (ch === "<") {
    inner = classifyTag(ctx, bodyStart);
  } else {
    inner = TEXT;
  }
  return inner;
}

function classifyBareJson(ctx: ScanContext, start: number): Classified {
  return classifyJsonAt(ctx, start, BARE_KEYS);
}

function classifyJsonAt(
  ctx: ScanContext,
  start: number,
  keys: readonly string[],
): Classified {
  const prefix = bodyLooksLikeCall(ctx, start, keys);
  if (prefix !== "yes") {
    return prefix;
  }
  const { content } = ctx;
  const end = balancedJsonEnd(content, start);
  if (end === null && !ctx.final) {
    return PENDING;
  }
  const body = content.slice(start, end ?? undefined);
  const calls = parseBody(ctx, body);
  return calls ? { kind: "call", end: end ?? content.length, calls } : TEXT;
}

/**
 * Decide from the first characters whether a body can be a tool call:
 * a JSON object/array starting with a call key, or a tool-call tag.
 */
function bodyLooksLikeCall(
  ctx: ScanContext,
  start: number,
  keys: readonly string[],
): "yes" | Classified {
  const { content, tools } = ctx;
  const raw = content.slice(start, start + 120);
  const trimmed = raw.trimStart();
  if (trimmed === "") {
    return ctx.final || start + 120 <= content.length ? TEXT : PENDING;
  }
  if (trimmed.startsWith("<")) {
    return "yes";
  }
  const compact = raw.replaceAll(/\s+/g, "");
  const forms = keys.flatMap((key) => [`{"${key}":`, `[{"${key}":`]);
  if (forms.some((form) => compact.startsWith(form))) {
    // Early reject: a call name that is not an offered tool.
    const nameMatch = /^\[?\{"(name|tool|tool_name|toolName)":"([^"]*)"/.exec(
      compact,
    );
    if (nameMatch && tools) {
      const name = nameMatch[2].replace(/^functions\./, "");
      const viaExecuteTool =
        nameMatch[1] === "toolName" && tools.has(EXECUTE_TOOL_ALIAS);
      if (!tools.has(name) && !viaExecuteTool) {
        return TEXT;
      }
    }
    return "yes";
  }
  const canGrow =
    !ctx.final &&
    start + raw.length >= content.length &&
    forms.some((form) => form.startsWith(compact));
  return canGrow ? PENDING : TEXT;
}

/** Offset just past the JSON value starting at `start`, or null if unclosed. */
function balancedJsonEnd(text: string, start: number): number | null {
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let i = start; i < text.length; i++) {
    const ch = text[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
    } else if (ch === "{" || ch === "[") {
      depth++;
    } else if (ch === "}" || ch === "]") {
      depth--;
      if (depth === 0) {
        return i + 1;
      }
    }
  }
  return null;
}

// --- partial openers at the end of a stream ----------------------------------

/**
 * Offset of a trailing fragment that may still grow into a tool-call opener
 * ("<to", "<execute-to", "```", "Tool ca"), or null.
 */
function partialTail(ctx: ScanContext, from: number): number | null {
  const { content, tools } = ctx;
  const lastLt = content.lastIndexOf("<");
  if (lastLt >= from) {
    const tail = content.slice(lastLt);
    const openers = [CANONICAL_TAG];
    if (tools) {
      openers.push(
        ...WRAPPER_TAGS.map((tag) => `<${tag}>`),
        "<|tool_call|>",
        "<|tool_calls|>",
        "<function=",
        "<invoke ",
        ...[...tools.keys()].map((name) => `<${name} `),
      );
    }
    if (openers.some((opener) => opener.startsWith(tail))) {
      return lastLt;
    }
  }
  if (!tools) {
    return null;
  }
  const lineStart = content.lastIndexOf("\n") + 1;
  if (lineStart < from) {
    return null;
  }
  const line = content.slice(lineStart);
  const trimmed = line.trimStart();
  if (trimmed === "") {
    return null;
  }
  const at = lineStart + line.length - trimmed.length;
  if ("```".startsWith(trimmed) || "~~~".startsWith(trimmed)) {
    return at;
  }
  const normalized = normalizeHeader(trimmed);
  if (
    normalized !== "" &&
    HEADER_LITERALS.some((literal) => literal.startsWith(normalized))
  ) {
    return at;
  }
  return null;
}

// --- body parsing --------------------------------------------------------------

function stripCdata(text: string): string {
  return text.replaceAll(/<!\[CDATA\[([\s\S]*?)(?:\]\]>|$)/g, "$1");
}

function stripFence(text: string): string {
  const fenced =
    /^(?:```|~~~)[\w-]*\s*\n?([\s\S]*?)\n?\s*(?:```|~~~)?\s*$/.exec(text);
  return fenced && /^(?:```|~~~)/.test(text) ? fenced[1].trim() : text;
}

/** All calls named in a block body; null when it is not a valid call. */
function parseBody(ctx: ScanContext, rawBody: string): ParsedToolCall[] | null {
  const body = stripFence(stripCdata(rawBody).trim());
  if (body === "") {
    return null;
  }
  let calls: ParsedToolCall[] | null;
  if (body.startsWith("{") || body.startsWith("[")) {
    calls = tryParseToolCallsJson(body, null, ctx.tools);
  } else if (body.startsWith("<")) {
    calls = parseTaggedBody(ctx, body);
  } else {
    calls = parseNamePrefixedBody(ctx, body);
  }
  return calls && calls.length > 0 && calls.every((call) => known(ctx, call))
    ? calls
    : null;
}

function known(ctx: ScanContext, call: ParsedToolCall): boolean {
  return ctx.tools?.has(call.name) ?? false;
}

/** Nested tags inside a wrapper / fence / canonical block. */
function parseTaggedBody(
  ctx: ScanContext,
  body: string,
): ParsedToolCall[] | null {
  if (/<invoke\s/i.test(body)) {
    return parseInvokes(ctx, body);
  }
  const nested = scanToolCalls(body, 0, ctx.tools, true, null);
  const calls = nested.blocks.flatMap((block) => block.calls);
  return calls.length > 0 ? calls : null;
}

/** GLM: `name\n<arg_key>k</arg_key><arg_value>v</arg_value>` or `name>{json}`. */
function parseNamePrefixedBody(
  ctx: ScanContext,
  body: string,
): ParsedToolCall[] | null {
  const match = /^([\w.:-]+)\s*>?\s*([\s\S]*)$/.exec(body);
  if (!match) {
    return null;
  }
  const call = namedCall(ctx, match[1], match[2]);
  return call ? [call] : null;
}

/** A call whose name is known from markup; `body` holds its arguments. */
function namedCall(
  ctx: ScanContext,
  rawName: string,
  rawBody: string,
): ParsedToolCall | null {
  const name = rawName.replace(/^functions\./, "");
  if (!ctx.tools?.has(name)) {
    return null;
  }
  const body = stripCdata(rawBody).trim();
  if (body === "") {
    return { name, arguments: {} };
  }
  const args = bodyArguments(body, ctx.tools.get(name));
  if (args) {
    return { name, arguments: args };
  }
  return body.startsWith("{")
    ? { name, arguments: {}, rawArguments: body }
    : null;
}

/** Arguments from a JSON object or from `<parameter>` / `<arg_key>` pairs. */
function bodyArguments(
  body: string,
  params: ReadonlyMap<string, string> | undefined,
): JSONRecord | null {
  if (body.startsWith("{")) {
    const value = parseJson(body) ?? parseJson(repairToolCallsJson(body).text);
    return asRecord(value) ?? null;
  }
  const pairs: Array<[string, string]> = [];
  const paramRegex =
    /<parameter(?:=([\w.:-]+)|\s+name\s*=\s*["']([^"']+)["'])\s*>([\s\S]*?)(?:<\/parameter>|(?=<parameter[=\s])|$)/g;
  for (const m of body.matchAll(paramRegex)) {
    pairs.push([m[1] ?? m[2], m[3]]);
  }
  const argRegex =
    /<arg_key>([\s\S]*?)<\/arg_key>\s*<arg_value>([\s\S]*?)(?:<\/arg_value>|$)/g;
  for (const m of body.matchAll(argRegex)) {
    pairs.push([m[1].trim(), m[2]]);
  }
  if (pairs.length === 0) {
    return null;
  }
  const args: JSONRecord = {};
  for (const [key, value] of pairs) {
    args[key] = coerceValue(stripCdata(value).trim(), params?.get(key));
  }
  return args;
}

function parseInvokes(ctx: ScanContext, body: string): ParsedToolCall[] | null {
  const calls: ParsedToolCall[] = [];
  const invokeRegex =
    /<invoke\s+name\s*=\s*["']([^"']+)["']\s*>([\s\S]*?)(?:<\/invoke>|$)/gi;
  for (const m of body.matchAll(invokeRegex)) {
    const call = namedCall(ctx, m[1], m[2]);
    if (!call) {
      return null;
    }
    calls.push(call);
  }
  return calls.length > 0 ? calls : null;
}

/** Text value from markup, typed by the tool's declared parameter type. */
function coerceValue(value: string, type: string | undefined): JSONValue {
  const trimmed = value.trim();
  if (type === "string") {
    return value;
  }
  if (
    trimmed.startsWith("{") ||
    trimmed.startsWith("[") ||
    (type !== undefined &&
      /^(?:-?\d+(?:\.\d+)?|true|false|null)$/.test(trimmed))
  ) {
    const parsed = parseJson(trimmed);
    if (parsed !== undefined) {
      return parsed;
    }
  }
  return value;
}

/**
 * Parse tool calls from a complete model response.
 * `textContent` is the visible text before the first tool-call block.
 */
export function parseToolCalls(
  content: string,
  logger: EndpointLogger,
  tools: PromptToolIndex | null = null,
): {
  textContent: string;
  toolCalls: ParsedToolCall[] | null;
} {
  const echo = stripEchoedToolResults(content, 0, true);
  if (echo.stripped > 0) {
    logger.info("[PromptTools] Dropped echoed tool-result blocks", {
      blocks: echo.stripped,
    });
  }
  const text = echo.content;
  const scan = scanToolCalls(text, 0, tools, true, logger);
  const toolCalls = scan.blocks.flatMap((block) => block.calls);
  if (toolCalls.length === 0) {
    return { textContent: text, toolCalls: null };
  }
  return {
    textContent: text.slice(0, scan.blocks[0].start).trim(),
    toolCalls,
  };
}

// --- echoed tool results ---------------------------------------------------

/**
 * Prompt-engineered models receive tool results as user messages headed
 * "[Tool Result for <id>]" (tool-calling-prompt-engineering.ts). Some echo
 * that block at the start of their next reply (prod 2026-11-30, Uncensored
 * LM: four replies opened with the rename-thread result JSON). It is never
 * meant for the user: drop it from visible text and from history.
 */
const TOOL_RESULT_ECHO_HEADER = "[Tool Result for ";
const TOOL_RESULT_ECHO = /\[Tool Result for [^\]\n]{1,200}\][ \t]*\r?\n?/y;

const ECHO_OBJECT_PREFIX = '{"toolName":"execute-tool","request":';

function nextEchoCandidate(text: string, from: number): number {
  const bracket = text.indexOf("[", from);
  const brace = text.indexOf("{", from);
  if (bracket < 0) {
    return brace;
  }
  return brace >= 0 && brace < bracket ? brace : bracket;
}

/**
 * A stored tool-call row echoed as text: {"toolName":"execute-tool",
 * "request":{...},"response":{...}} (the shape users see and paste back).
 * Returns the end offset to drop, "hold" while it may still be streaming,
 * or null when the object is something else.
 */
function echoedResultObject(
  text: string,
  at: number,
  final: boolean,
): number | "hold" | null {
  if (!/(?:^|\n)[ \t]*$/.test(text.slice(Math.max(0, at - 200), at))) {
    return null;
  }
  const compact = text.slice(at, at + 160).replaceAll(/\s+/g, "");
  if (!compact.startsWith(ECHO_OBJECT_PREFIX)) {
    return !final &&
      at + 160 >= text.length &&
      ECHO_OBJECT_PREFIX.startsWith(compact)
      ? "hold"
      : null;
  }
  const end = balancedJsonEnd(text, at);
  if (end === null) {
    return final ? null : "hold";
  }
  const record = asRecord(parseJson(text.slice(at, end)));
  return record && record["response"] !== undefined ? end : null;
}

/**
 * Remove complete echoed tool-result blocks (header plus a JSON body, or the
 * header alone before plain text) from `content` at or after `from`.
 * `holdFrom`: where an echo that may still be streaming starts (a partial
 * header or an unclosed JSON body); always null when `final`.
 */
export function stripEchoedToolResults(
  content: string,
  from: number,
  final: boolean,
): { content: string; holdFrom: number | null; stripped: number } {
  let out = content;
  let stripped = 0;
  let pos = from;
  while (pos < out.length) {
    const at = nextEchoCandidate(out, pos);
    if (at < 0) {
      break;
    }
    if (out[at] === "{") {
      const obj = echoedResultObject(out, at, final);
      if (obj === "hold") {
        return { content: out, holdFrom: at, stripped };
      }
      if (obj === null) {
        pos = at + 1;
        continue;
      }
      const tail = /^[ \t]*(?:\r?\n)*/.exec(out.slice(obj))?.[0].length ?? 0;
      out = out.slice(0, at) + out.slice(obj + tail);
      stripped += 1;
      pos = at;
      continue;
    }
    const rest = out.slice(at, at + TOOL_RESULT_ECHO_HEADER.length);
    if (rest.length < TOOL_RESULT_ECHO_HEADER.length) {
      if (!final && TOOL_RESULT_ECHO_HEADER.startsWith(rest)) {
        return { content: out, holdFrom: at, stripped };
      }
      break;
    }
    if (rest !== TOOL_RESULT_ECHO_HEADER) {
      pos = at + 1;
      continue;
    }
    TOOL_RESULT_ECHO.lastIndex = at;
    const header = TOOL_RESULT_ECHO.exec(out);
    if (!header) {
      const lineEnd = out.indexOf("\n", at);
      const closed = out.indexOf("]", at);
      if (
        !final &&
        lineEnd < 0 &&
        closed < 0 &&
        out.length - at <= TOOL_RESULT_ECHO_HEADER.length + 200
      ) {
        return { content: out, holdFrom: at, stripped };
      }
      pos = at + 1;
      continue;
    }
    let end = at + header[0].length;
    const bodyStart = end + (/^\s*/.exec(out.slice(end))?.[0].length ?? 0);
    const opener = out[bodyStart];
    if (opener === "{" || opener === "[") {
      const bodyEnd = balancedJsonEnd(out, bodyStart);
      if (bodyEnd === null) {
        if (!final) {
          return { content: out, holdFrom: at, stripped };
        }
      } else {
        end = bodyEnd;
      }
    } else if (bodyStart >= out.length && !final) {
      // Header only so far: the body decides how much to drop.
      return { content: out, holdFrom: at, stripped };
    }
    end += /^[ \t]*(?:\r?\n)*/.exec(out.slice(end))?.[0].length ?? 0;
    out = out.slice(0, at) + out.slice(end);
    stripped += 1;
    pos = at;
  }
  return { content: out, holdFrom: null, stripped };
}
