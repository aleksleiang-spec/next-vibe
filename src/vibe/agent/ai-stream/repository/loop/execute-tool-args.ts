/**
 * Repair common execute-tool argument mistakes before
 * the call fails validation and costs the model a retry round-trip:
 *
 *  1. The real call nested one level too deep:
 *       { callbackMode: "wait", input: { toolName: "cortex-write", input: {...} } }
 *     → { callbackMode: "wait", toolName: "cortex-write", input: {...} }
 *  2. A recognized callbackMode in the wrong case is canonicalized. Other
 *     values survive for validation.
 *  3. `input` sent as a JSON-encoded string instead of an object
 *     (kimi-k3 / glm-5.3, prod 2026-11-17) → parsed, when it is valid JSON,
 *     or when it is one of the two broken shapes the wire repair knows (an
 *     object closed too early, or the object sent twice; glm-5.3 /
 *     venice-deepseek, prod 2026-11-25 "malformed-json"), or when it is the
 *     residue of an XML-style nested parameter ("toolName>tool-help",
 *     "<path>/a</path>"): hosts that parse tool calls from XML tags flatten
 *     a nested object into its tag text (minimax-m3.1-flash on Inferact,
 *     prod 2026-11-30).
 *  4. Target fields sent next to the envelope instead of inside `input`
 *     ({ toolName, path, input: { maxLines } }) move into `input` when no
 *     field would be overwritten.
 *  5. The whole target envelope repeated inside `input` for a target without
 *     an `input` field ({ toolName: "rename-thread", input: { toolName:
 *     "rename-thread", input: { title } } }) unwraps to the inner input.
 *  6. The tool-help lookup written backwards ({ toolName: "generate_image",
 *     input: { toolName: "tool-help" } }) becomes the lookup it names.
 *  7. A rename-thread call with endLoop in its input puts the mode at the top
 *     level so validation, the executor and the loop see the same control.
 *  8. A rename-thread call without the outer target, with target and title
 *     nested below the description, gets its envelope back.
 *
 * Anything else is returned unchanged so genuine mistakes (e.g. no toolName at
 * all) still produce the validation error the model learns from.
 */

import { THREAD_RENAME_ALIAS } from "next-vibe/agent/chat/threads/rename/constants";
import { CORTEX_WRITE_ALIAS } from "next-vibe/agent/cortex/constants";
import { DESCRIBE_IMAGE_ALIAS } from "next-vibe/agent/describe-image/constants";
import type { WidgetData } from "next-vibe/core/utils/json";
import {
  CallbackMode,
  CallbackModeDB,
  EXECUTE_TOOL_ALIAS,
} from "next-vibe/execute-tool/constants";
import { TOOL_HELP_ALIAS } from "next-vibe/help-tool/constants";

import { repairToolArguments } from "../../providers/shared/tool-call-delta-buffer";

interface ArgsRecord {
  [key: string]: WidgetData;
}

function isRecord(value: WidgetData): value is ArgsRecord {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    !(value instanceof Date)
  );
}

/** Describe model arguments without storing their contents in the error log. */
export function describeToolArgShape(value: WidgetData): string {
  if (value === undefined) {
    return "missing";
  }
  if (value === null) {
    return "null";
  }
  if (isRecord(value)) {
    return Object.keys(value).length === 0 ? "empty-record" : "record";
  }
  return Array.isArray(value) ? "array" : typeof value;
}

function without(record: ArgsRecord, key: string): ArgsRecord {
  return Object.fromEntries(Object.entries(record).filter(([k]) => k !== key));
}

function isKnownCallbackMode(value: WidgetData): boolean {
  return CallbackModeDB.some((mode) => mode === value);
}

/** A JSON-encoded object string as a record; null when it is anything else. */
function parseRecordString(value: string): ArgsRecord | null {
  const trimmed = value.trim();
  const json =
    /^```(?:json)?\s*\r?\n([\s\S]*?)\r?\n```$/i.exec(trimmed)?.[1]?.trim() ??
    trimmed;
  if (!json.startsWith("{")) {
    return null;
  }
  try {
    const parsed: WidgetData = JSON.parse(repairToolArguments(json).text);
    return isRecord(parsed) ? parsed : null;
  } catch {
    // Not valid JSON even after the wire repair (truncated, or garbage like
    // `<arg_value>`): leave it, the validation error tells the model what to fix.
    return null;
  }
}

/** One `<key>value</key>` pair, or the `key>value` residue a host leaves. */
const TAG_PAIR =
  /\s*<?([A-Za-z_][A-Za-z0-9_]*)>([^<>]*?)(?:<\/\1>)?\s*(?=<|$|[A-Za-z_][A-Za-z0-9_]*>)/y;

/**
 * Tag text left where a nested object was expected, as a record. Only when the
 * whole string is identifier-keyed pairs; anything else stays a string so the
 * validation error asks the model for a JSON object.
 */
function parseTaggedRecord(value: string): ArgsRecord | null {
  const text = value.trim();
  if (!text.includes(">")) {
    return null;
  }
  const out: ArgsRecord = {};
  TAG_PAIR.lastIndex = 0;
  while (TAG_PAIR.lastIndex < text.length) {
    const match = TAG_PAIR.exec(text);
    const key = match?.[1];
    const entry = match?.[2]?.trim();
    if (!match || !key || !entry || Object.hasOwn(out, key)) {
      return null;
    }
    out[key] = entry;
  }
  return Object.keys(out).length > 0 ? out : null;
}

/** Recover a single structured input without accepting an ambiguous array. */
function parseWrappedInput(value: WidgetData): ArgsRecord | null {
  const input = Array.isArray(value) && value.length === 1 ? value[0] : value;
  if (typeof input === "string") {
    return parseRecordString(input) ?? parseTaggedRecord(input);
  }
  return isRecord(input) ? input : null;
}

/** Targets without an `input` field of their own. */
const REPEATED_ENVELOPE_TARGETS: ReadonlySet<string> = new Set([
  CORTEX_WRITE_ALIAS,
  DESCRIBE_IMAGE_ALIAS,
  TOOL_HELP_ALIAS,
  THREAD_RENAME_ALIAS,
]);

const DISPATCH_CONTROL_LIKE =
  /^(?:end[_-]?loop|callback[_-]?mode|instance[_-]?id)$/i;

const ENVELOPE_KEYS = new Set([
  "toolName",
  "input",
  "callbackMode",
  "instanceId",
]);

/** Distinguish invalid JSON from a plain string without logging model input. */
export function describeExecuteToolInputEncoding(
  value: WidgetData,
): string | undefined {
  if (typeof value !== "string") {
    return undefined;
  }
  const trimmed = value.trim();
  if (trimmed.startsWith("```")) {
    return "code-fence";
  }
  if (trimmed.length === 0) {
    return "empty-string";
  }
  try {
    const parsed: WidgetData = JSON.parse(trimmed);
    return isRecord(parsed) ? "json-object" : "json-non-object";
  } catch {
    return trimmed.startsWith("{") || trimmed.startsWith("[")
      ? "malformed-json"
      : "plain-text";
  }
}

export function describeNestedExecuteToolArgs(value: WidgetData): {
  nestedExecuteToolTargetShape?: string;
  nestedExecuteToolInputShape?: string;
  nestedExecuteToolSiblingFields?: boolean;
} {
  if (!isRecord(value)) {
    return {};
  }
  return {
    nestedExecuteToolTargetShape: describeToolArgShape(value["toolName"]),
    nestedExecuteToolInputShape: describeToolArgShape(value["input"]),
    nestedExecuteToolSiblingFields: Object.keys(value).some(
      (key) =>
        !["toolName", "input", "callbackMode", "instanceId"].includes(key),
    ),
  };
}

export function describeExecuteToolValidationStage(args: ArgsRecord): string {
  const target = args["toolName"];
  if (typeof target !== "string" || target.length === 0) {
    return "wrapper-target";
  }
  const input = args["input"];
  if (input !== undefined && !isRecord(input)) {
    return "wrapper-input";
  }
  return "wrapper-target-and-input-valid";
}

export function normalizeExecuteToolArgs(args: ArgsRecord): ArgsRecord {
  let out: ArgsRecord = args;

  const encodedInput = out["input"];
  if (typeof encodedInput === "string" || Array.isArray(encodedInput)) {
    const decoded = parseWrappedInput(encodedInput);
    if (decoded) {
      out = { ...out, input: decoded };
    }
  }

  // glm-5.3 on OpenUncensored dropped the outer target and put the rename's
  // target and title one level below its description (prod 2026-12-06 16:47:
  // { input: { input: { title, toolName: "rename-thread" }, description } }).
  // Every supplied field has exactly one place, so restore the envelope.
  const splitRename = out["input"];
  const splitRenameInner = isRecord(splitRename) ? splitRename["input"] : null;
  const splitRenameTarget = isRecord(splitRenameInner)
    ? splitRenameInner["toolName"]
    : null;
  if (
    !Object.hasOwn(out, "toolName") &&
    out["instanceId"] === undefined &&
    Object.keys(out).every(
      (key) => key === "input" || key === "callbackMode",
    ) &&
    (out["callbackMode"] === undefined ||
      out["callbackMode"] === CallbackMode.END_LOOP) &&
    isRecord(splitRename) &&
    Object.keys(splitRename).length === 2 &&
    typeof splitRename["description"] === "string" &&
    isRecord(splitRenameInner) &&
    Object.keys(splitRenameInner).length === 2 &&
    typeof splitRenameInner["title"] === "string" &&
    typeof splitRenameTarget === "string" &&
    (splitRenameTarget === THREAD_RENAME_ALIAS ||
      splitRenameTarget.endsWith(`__${THREAD_RENAME_ALIAS}`))
  ) {
    out = {
      ...out,
      toolName: splitRenameTarget,
      input: {
        title: splitRenameInner["title"],
        description: splitRename["description"],
      },
    };
  }

  const nested = out["input"];
  const redundantWrapper =
    out["toolName"] === EXECUTE_TOOL_ALIAS && !out["instanceId"];
  if (
    (typeof out["toolName"] !== "string" || redundantWrapper) &&
    nested !== undefined &&
    isRecord(nested) &&
    typeof nested["toolName"] === "string"
  ) {
    const {
      toolName,
      input: rawInner,
      callbackMode,
      instanceId,
      ...fields
    } = nested;
    // Both mistakes at once (minimax-m3.1-flash, prod 2026-11-19): nested
    // one level too deep AND the inner input JSON-encoded.
    const innerInput = parseWrappedInput(rawInner) ?? rawInner;
    const targetFields = Object.keys(fields);
    // A repair must account for every field. Ambiguous envelopes need a retry.
    if (
      (rawInner !== undefined &&
        targetFields.length > 0 &&
        (!isRecord(innerInput) ||
          targetFields.some((key) => Object.hasOwn(innerInput, key)))) ||
      (!redundantWrapper &&
        Object.hasOwn(out, "toolName") &&
        out["toolName"] !== toolName) ||
      (out["instanceId"] !== undefined &&
        instanceId !== undefined &&
        out["instanceId"] !== instanceId) ||
      (out["callbackMode"] !== undefined &&
        callbackMode !== undefined &&
        out["callbackMode"] !== callbackMode)
    ) {
      return out;
    }
    out = {
      ...without(out, "input"),
      toolName,
      input: isRecord(innerInput)
        ? { ...fields, ...innerInput }
        : innerInput === undefined
          ? fields
          : innerInput,
    };
    if (out["callbackMode"] === undefined && callbackMode !== undefined) {
      out["callbackMode"] = callbackMode;
    }
    if (out["instanceId"] === undefined && instanceId !== undefined) {
      out["instanceId"] = instanceId;
    }
  }

  // When the outer envelope already names a non-wrapper target tool, strip a
  // redundant `input.toolName` that matches the outer `toolName` (kimi-k3,
  // prod 2026-11-29).
  const targetTool = out["toolName"];
  const targetInput = out["input"];
  if (
    typeof targetTool === "string" &&
    targetTool.length > 0 &&
    targetTool !== EXECUTE_TOOL_ALIAS &&
    !targetTool.endsWith(`__${EXECUTE_TOOL_ALIAS}`) &&
    targetInput !== undefined &&
    isRecord(targetInput) &&
    targetInput["toolName"] === targetTool
  ) {
    const repeatedInput = targetInput["input"];
    const repeatedFields = Object.keys(targetInput).length;
    const nestedRenameEndLoop =
      targetTool === THREAD_RENAME_ALIAS &&
      repeatedFields === 3 &&
      targetInput["callbackMode"] === CallbackMode.END_LOOP &&
      (out["callbackMode"] === undefined ||
        out["callbackMode"] === CallbackMode.END_LOOP) &&
      isRecord(repeatedInput) &&
      !Object.hasOwn(repeatedInput, "callbackMode");
    // OpenRouter repeated the entire target envelope for these tools, and
    // glm-5.3 on OpenUncensored did it for rename-thread (prod 2026-12-02..04,
    // 18 rejected calls). Qwen also included the rename's endLoop in the
    // repeated envelope. Keep conflicting dispatch controls for validation.
    const hasRepeatedEnvelope =
      REPEATED_ENVELOPE_TARGETS.has(targetTool) &&
      out["instanceId"] === undefined &&
      (repeatedFields === 2 || nestedRenameEndLoop) &&
      isRecord(repeatedInput);
    out = {
      ...out,
      ...(hasRepeatedEnvelope && nestedRenameEndLoop
        ? { callbackMode: CallbackMode.END_LOOP }
        : {}),
      input: hasRepeatedEnvelope
        ? repeatedInput
        : without(targetInput, "toolName"),
    };
  }

  // Target fields beside the envelope (minimax-m3.1-flash, prod 2026-11-30:
  // { toolName: "cortex-read", path, input: { maxLines } }).
  const target = out["toolName"];
  const stray = Object.keys(out).filter((key) => !ENVELOPE_KEYS.has(key));
  const strayInput = out["input"];
  if (
    stray.length > 0 &&
    // Misspelled dispatch controls keep their validation hint.
    !stray.some((key) => DISPATCH_CONTROL_LIKE.test(key)) &&
    typeof target === "string" &&
    target !== EXECUTE_TOOL_ALIAS &&
    !target.endsWith(`__${EXECUTE_TOOL_ALIAS}`) &&
    (strayInput === undefined || isRecord(strayInput)) &&
    !stray.some(
      (key) => strayInput !== undefined && Object.hasOwn(strayInput, key),
    )
  ) {
    const moved: ArgsRecord = { ...strayInput };
    let envelope: ArgsRecord = out;
    for (const key of stray) {
      moved[key] = out[key];
      envelope = without(envelope, key);
    }
    out = { ...envelope, input: moved };
  }

  // The schema lookup written backwards: the target named as the envelope's
  // toolName and tool-help inside input (minimax-m3.1-flash, prod 2026-11-30,
  // five failed calls in a row for generate_image / rename-thread).
  const helpTarget = out["toolName"];
  const helpInput = out["input"];
  if (
    typeof helpTarget === "string" &&
    helpTarget !== TOOL_HELP_ALIAS &&
    helpTarget !== EXECUTE_TOOL_ALIAS &&
    !helpTarget.includes("__") &&
    isRecord(helpInput) &&
    Object.keys(helpInput).length === 1 &&
    helpInput["toolName"] === TOOL_HELP_ALIAS &&
    !out["instanceId"]
  ) {
    out = {
      ...out,
      toolName: TOOL_HELP_ALIAS,
      input: { toolName: helpTarget },
    };
  }

  // The model retried this Describe Image call with the same file and
  // request text under context (production 2026-12-05).
  const describeInput = out["input"];
  if (
    out["toolName"] === DESCRIBE_IMAGE_ALIAS &&
    out["instanceId"] === undefined &&
    isRecord(describeInput) &&
    Object.keys(describeInput).length === 2 &&
    Object.hasOwn(describeInput, "fileUrl") &&
    Object.hasOwn(describeInput, "query") &&
    typeof describeInput["fileUrl"] === "string" &&
    typeof describeInput["query"] === "string"
  ) {
    out = {
      ...out,
      input: {
        fileUrl: describeInput["fileUrl"],
        context: describeInput["query"],
      },
    };
  }

  const mode = out["callbackMode"];
  const renameTarget = out["toolName"];
  const renameInput = out["input"];
  // OpenUncensored GLM Flash put the title and repeated target one level
  // deeper than the description. Retain the supplied title, preview and mode.
  if (
    renameTarget === THREAD_RENAME_ALIAS &&
    out["instanceId"] === undefined &&
    (mode === undefined || mode === CallbackMode.END_LOOP) &&
    isRecord(renameInput) &&
    Object.keys(renameInput).length === 3 &&
    typeof renameInput["description"] === "string" &&
    renameInput["callbackMode"] === CallbackMode.END_LOOP &&
    isRecord(renameInput["input"]) &&
    Object.keys(renameInput["input"]).length === 2 &&
    renameInput["input"]["toolName"] === THREAD_RENAME_ALIAS &&
    typeof renameInput["input"]["title"] === "string"
  ) {
    return {
      ...out,
      callbackMode: CallbackMode.END_LOOP,
      input: {
        title: renameInput["input"]["title"],
        description: renameInput["description"],
      },
    };
  }
  if (
    typeof renameTarget === "string" &&
    (renameTarget === THREAD_RENAME_ALIAS ||
      renameTarget.endsWith(`__${THREAD_RENAME_ALIAS}`)) &&
    isRecord(renameInput) &&
    renameInput["callbackMode"] === CallbackMode.END_LOOP &&
    (mode === undefined || mode === CallbackMode.END_LOOP)
  ) {
    return {
      ...out,
      callbackMode: CallbackMode.END_LOOP,
      input: without(renameInput, "callbackMode"),
    };
  }

  if (mode !== undefined && mode !== null && !isKnownCallbackMode(mode)) {
    // A real mode in the wrong case ("Detach", "ENDLOOP") keeps its meaning -
    // dropping it would silently turn an async call synchronous.
    const caseFixed =
      typeof mode === "string"
        ? CallbackModeDB.find(
            (known) =>
              known.toLowerCase() ===
              mode
                .trim()
                .toLowerCase()
                .replace(/^end_loop$/, "endloop")
                .replace(/^wake_up$/, "wakeup"),
          )
        : undefined;
    out = caseFixed !== undefined ? { ...out, callbackMode: caseFixed } : out;
  }

  return out;
}

/** Loop control reads the same envelope used for dispatch, not the display defaults. */
export function modelDispatchControls(
  toolName: string,
  args: WidgetData,
): {
  callbackMode?: (typeof CallbackModeDB)[number];
  wrappedToolName?: string;
} {
  if (!isRecord(args)) {
    return {};
  }
  const dispatch =
    toolName === EXECUTE_TOOL_ALIAS ? normalizeExecuteToolArgs(args) : args;
  return {
    callbackMode: CallbackModeDB.find(
      (mode) => mode === dispatch["callbackMode"],
    ),
    wrappedToolName:
      typeof dispatch["toolName"] === "string"
        ? dispatch["toolName"]
        : undefined,
  };
}
