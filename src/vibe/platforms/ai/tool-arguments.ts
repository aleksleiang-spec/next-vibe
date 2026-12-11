import type { JSONSchema7 } from "ai";
import { z } from "zod";

import { getFullPath } from "../../core/core-utils/path";
import type { WidgetData } from "../../core/utils/json";
import { WidgetDataSchema } from "../../core/utils/json";
import {
  CallbackMode,
  CallbackModeDB,
  type CallbackModeValue,
  EXECUTE_TOOL_ALIAS,
} from "../../execute-tool/constants";

export const EXECUTE_TOOL_ENVELOPE_HINT =
  'Set toolName to the exact target name from the tool catalog. Put its arguments directly inside input. Send both keys in the same call, for example {"toolName":"catalog-name","input":{"field":"value"}}. Use input: {} only for a target that takes no arguments.';

type FieldSchema = NonNullable<JSONSchema7["additionalProperties"]>;

function summarizeObject(schema: JSONSchema7, depth: number): string {
  const fields = Object.entries(schema.properties ?? {}).map(
    ([name, field]) =>
      `${name}${schema.required?.includes(name) ? "" : "?"}: ${summarizeField(field, depth)}`,
  );
  return fields.length ? `{ ${fields.join(", ")} }` : "{}";
}

function summarizeField(field: FieldSchema, depth: number): string {
  if (typeof field === "boolean") {
    return field ? "any" : "never";
  }
  if (field.enum) {
    return field.enum.join("|");
  }
  if (depth > 0) {
    const variants = field.anyOf;
    if (
      variants?.length === 2 &&
      variants.some(
        (variant) => typeof variant !== "boolean" && variant.type === "null",
      )
    ) {
      return variants
        .map((variant) => summarizeField(variant, depth - 1))
        .join("|");
    }
    if (field.properties) {
      return summarizeObject(field, depth - 1);
    }
    if (
      field.type === "array" &&
      field.items !== undefined &&
      !Array.isArray(field.items)
    ) {
      return `Array<${summarizeField(field.items, depth - 1)}>`;
    }
  }
  if (field.type === "integer" || field.type === "number") {
    const bounds = [
      field.minimum === undefined ? "" : `>= ${field.minimum}`,
      field.maximum === undefined ? "" : `<= ${field.maximum}`,
    ].filter(Boolean);
    if (bounds.length > 0) {
      return `${field.type} (${bounds.join(", ")})`;
    }
  }
  return Array.isArray(field.type)
    ? field.type.join("|")
    : (field.type ?? "any");
}

export function toolSchemaSummary(schema: JSONSchema7): string {
  // Show nullable arrays of structured entries while keeping recursive
  // arguments and larger nested schemas compact in the model's context.
  return summarizeObject(schema, 3);
}

/** Dispatch modes the caller's actual tool schema offers. */
export function toolCallbackModes(schema: JSONSchema7): CallbackModeValue[] {
  const field = schema.properties?.callbackMode;
  if (!field || typeof field === "boolean") {
    return [];
  }
  return CallbackModeDB.filter((mode) => field.enum?.includes(mode));
}

function toolFieldShape(value: WidgetData): string {
  if (typeof value === "string" && value.trim().length === 0) {
    return "blank-string";
  }
  if (value === null) {
    return "null";
  }
  return Array.isArray(value) ? "array" : typeof value;
}

function isRecord(value: WidgetData): value is Record<string, WidgetData> {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    !(value instanceof Date)
  );
}

/** Record field names from the offered schema and types from the submitted input. */
export function toolFieldEvidence(
  schema: JSONSchema7,
  input: WidgetData,
): {
  inputShape: string;
  missingRequiredFields: string[];
  suppliedFields: Record<string, string>;
  unrecognizedFieldCount: number;
} {
  const fields = schema.properties ?? {};
  const record = isRecord(input) ? input : undefined;
  const submitted = Object.keys(record ?? {});
  return {
    inputShape: input === undefined ? "missing" : toolFieldShape(input),
    missingRequiredFields: (schema.required ?? []).filter(
      (field) =>
        !record || !Object.hasOwn(record, field) || record[field] === undefined,
    ),
    suppliedFields: Object.fromEntries(
      submitted
        .filter((field) => Object.hasOwn(fields, field))
        .map((field) => [field, toolFieldShape(record?.[field])]),
    ),
    unrecognizedFieldCount: submitted.filter(
      (field) => !Object.hasOwn(fields, field),
    ).length,
  };
}

/** Discriminated unions accept only fields from the selected variant. */
function matchesVariant(schema: FieldSchema, value: WidgetData): boolean {
  if (typeof schema === "boolean") {
    return schema;
  }
  const type = Array.isArray(value)
    ? "array"
    : value === null
      ? "null"
      : typeof value;
  const types = Array.isArray(schema.type) ? schema.type : [schema.type];
  if (
    schema.type &&
    !types.some(
      (candidate) =>
        candidate === type ||
        (candidate === "integer" && Number.isInteger(value)),
    )
  ) {
    return false;
  }
  if (!isRecord(value)) {
    return true;
  }
  return Object.entries(schema.properties ?? {}).every(([key, field]) => {
    if (typeof field === "boolean" || !Object.hasOwn(value, key)) {
      return true;
    }
    return (
      (field.const === undefined || field.const === value[key]) &&
      (!field.enum || field.enum.some((option) => option === value[key]))
    );
  });
}

/** Look for fields Zod would discard. Free-form records accept arbitrary names. */
export function unknownToolFields(
  schema: FieldSchema,
  value: WidgetData,
  path: string,
  callbackModes: readonly CallbackModeValue[] = typeof schema === "boolean"
    ? []
    : toolCallbackModes(schema),
): string[] {
  if (typeof schema === "boolean") {
    return [];
  }
  if (schema.anyOf || schema.oneOf) {
    const variants = (schema.anyOf ?? schema.oneOf ?? []).filter((part) =>
      matchesVariant(part, value),
    );
    const alternatives = variants.map((part) =>
      unknownToolFields(part, value, path, callbackModes),
    );
    return alternatives.toSorted((a, b) => a.length - b.length)[0] ?? [];
  }
  if (
    typeof value === "string" &&
    (schema.type === "object" || schema.type === "array")
  ) {
    // The route validator accepts JSON-encoded objects/arrays from agent callers.
    // Inspect the exact keys that parser would otherwise remove.
    const trimmed = value.trim();
    if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
      try {
        const decoded: WidgetData = JSON.parse(trimmed);
        return unknownToolFields(schema, decoded, path, callbackModes);
      } catch {
        return [];
      }
    }
  }
  if (Array.isArray(value) && schema.items) {
    const items = schema.items;
    return value.flatMap((entry, i) => {
      const item = Array.isArray(items)
        ? (items[i] ?? schema.additionalItems)
        : items;
      return item
        ? unknownToolFields(item, entry, `${path}[${i}]`, callbackModes)
        : [];
    });
  }
  if (!isRecord(value)) {
    return [];
  }
  // One message per object, not per key: the expected-shape summary can list
  // dozens of enum values (generate_image models), and a model inventing three
  // keys got it three times (prod 2026-11-26, uncensored-lm style/resolution/nsfw).
  const unknown: string[] = [];
  const hints: string[] = [];
  const nestedIssues = Object.entries(value).flatMap(([key, entry]) => {
    const properties = schema.properties;
    const field =
      properties && Object.hasOwn(properties, key)
        ? properties[key]
        : undefined;
    const nested = field ?? schema.additionalProperties;
    if (
      field === undefined &&
      (nested === false || (properties && nested === undefined))
    ) {
      unknown.push(`'${key}'`);
      if (path === "input" && key === "input" && isRecord(entry)) {
        hints.push(
          "Put the target fields directly inside the first input object",
        );
      } else if (
        key === "toolIds" &&
        properties &&
        Object.hasOwn(properties, "toolName")
      ) {
        hints.push("Use toolName with one exact tool name per call");
      } else if (
        key === "startLine" &&
        properties &&
        Object.hasOwn(properties, "maxLines")
      ) {
        hints.push("Use maxLines to limit the result. Omit startLine");
      } else if (/^end[_-]?loop$/i.test(key)) {
        hints.push(
          callbackModes.includes(CallbackMode.END_LOOP)
            ? `Use top-level callbackMode: "${CallbackMode.END_LOOP}" to end the turn`
            : `Omit ${key} from ${path}`,
        );
      } else if (/^callback[_-]?mode$/i.test(key)) {
        hints.push(
          callbackModes.length > 0
            ? `Set callbackMode at the top level: ${callbackModes.join("|")}`
            : `Omit ${key} from ${path}`,
        );
      } else if (properties && Object.hasOwn(properties, "aspectRatio")) {
        if (key === "aspect_ratio" || key === "ratio") {
          hints.push(
            Object.hasOwn(value, "aspectRatio")
              ? `Keep aspectRatio and remove ${key}`
              : "Use aspectRatio",
          );
        } else if (key === "resolution") {
          hints.push("Omit resolution. Use aspectRatio to set the shape");
        } else if (key === "style" && Object.hasOwn(properties, "prompt")) {
          hints.push("Describe the style in prompt");
        } else if (
          key === "outputFormat" &&
          Object.hasOwn(properties, "inputMediaUrl")
        ) {
          hints.push(
            "Omit outputFormat. Use the generated image URL returned by the tool",
          );
        }
      }
      return [];
    }
    return nested
      ? unknownToolFields(nested, entry, `${path}.${key}`, callbackModes)
      : [];
  });
  if (unknown.length === 0) {
    return nestedIssues;
  }
  const label = unknown.length === 1 ? "Unknown key" : "Unknown keys";
  return [
    `${label} ${unknown.join(", ")} in ${path}. Expected ${toolSchemaSummary(schema)}${hints.map((hint) => `. ${hint}`).join("")}`,
    ...nestedIssues,
  ];
}

/** The SDK uses the returned value for both the stored call and subsequent prompts. */
export function rawToolArgumentSchema(
  schema: JSONSchema7,
  validator: z.ZodType,
  normalize?: (args: Record<string, WidgetData>) => Record<string, WidgetData>,
): z.ZodRecord<z.ZodString, typeof WidgetDataSchema> {
  const callbackModes = toolCallbackModes(schema);
  return z
    .record(z.string(), WidgetDataSchema, {
      error: () =>
        `Expected a JSON object matching ${toolSchemaSummary(schema)}`,
    })
    .superRefine((raw, ctx) => {
      const args = normalize?.(raw) ?? raw;
      for (const message of unknownToolFields(
        schema,
        args,
        "arguments",
        callbackModes,
      )) {
        ctx.addIssue({ code: "custom", message });
      }
      const modeField = schema.properties?.callbackMode;
      if (
        args["callbackMode"] !== undefined &&
        modeField &&
        typeof modeField !== "boolean" &&
        modeField.enum &&
        !modeField.enum.some((mode) => mode === args["callbackMode"])
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["callbackMode"],
          message: `Expected ${modeField.enum.join("|")}`,
        });
      }
      // Dispatch controls must be visible to the loop as well as the executor.
      // Otherwise an inner endLoop can be hoisted after the loop has read wait.
      const input = args["input"];
      const target = args["toolName"];
      if (
        normalize &&
        typeof target === "string" &&
        target !== EXECUTE_TOOL_ALIAS &&
        !target.endsWith(`__${EXECUTE_TOOL_ALIAS}`) &&
        isRecord(input) &&
        Object.hasOwn(input, "callbackMode")
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["input", "callbackMode"],
          message: `Misplaced callbackMode in input. ${
            callbackModes.length > 0
              ? `Set it at the top level: ${callbackModes.join("|")}.`
              : "Omit callbackMode for this call."
          } Expected ${toolSchemaSummary(schema)}`,
        });
      }
      const parsed = validator.safeParse(args);
      if (!parsed.success) {
        for (const issue of parsed.error.issues) {
          let hint = "";
          if (normalize && issue.path[0] === "toolName") {
            hint = ` ${EXECUTE_TOOL_ENVELOPE_HINT}`;
          } else if (normalize && issue.path[0] === "input") {
            hint =
              " Use a JSON object for input. Put text inside the named field from the target tool schema. Use {} for a tool with no arguments.";
          }
          ctx.addIssue({
            code: "custom",
            path: issue.path,
            message: `${issue.message}. Expected ${toolSchemaSummary(schema)}${hint}`,
          });
        }
      }
    });
}

/** Only catalog identifiers can appear verbatim in argument telemetry. */
export function loggedToolName(name: string): string {
  const local = name.includes("__") ? name.slice(name.indexOf("__") + 2) : name;
  return getFullPath(local) ? local : "[unrecognized]";
}

const secretField =
  /pass(word)?|secret|token|credential|auth|cookie|api.?key|private.?key|pin|code/i;

/** Some refinements interpolate the rejected value into their diagnostics. */
export function safeToolIssues(
  message: string,
  raw: WidgetData,
  key = "",
): string {
  if (Array.isArray(raw)) {
    for (const entry of raw) {
      message = safeToolIssues(message, entry, key);
    }
  } else if (isRecord(raw)) {
    for (const [field, entry] of Object.entries(raw)) {
      message = safeToolIssues(
        message,
        entry,
        secretField.test(key) ? key : field,
      );
    }
  } else if (
    typeof raw === "string" &&
    raw.length > 0 &&
    toolArgsForLog(raw, key) !== raw
  ) {
    message = message.replaceAll(raw, "[redacted]");
  } else if (typeof raw === "number" && secretField.test(key)) {
    message = message.replaceAll(String(raw), "[redacted]");
  }
  return message;
}

/** Free text (including malformed JSON, shell input and credentials) is private. */
export function toolArgsForLog(value: WidgetData, key = ""): WidgetData {
  if (secretField.test(key)) {
    return "[redacted]";
  }
  if (key === "toolName" && typeof value === "string") {
    return loggedToolName(value);
  }
  if (Array.isArray(value)) {
    return value.map((entry) => toolArgsForLog(entry));
  }
  if (isRecord(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([name, entry]) => [
        name,
        toolArgsForLog(entry, name),
      ]),
    );
  }
  if (
    typeof value === "string" &&
    !(
      key === "callbackMode" &&
      Object.values(CallbackMode).some((mode) => mode === value)
    )
  ) {
    return "[redacted]";
  }
  return value;
}
