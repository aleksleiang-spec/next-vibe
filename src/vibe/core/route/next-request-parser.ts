/**
 * Next.js Request Parser
 * Extracts raw data from Next.js requests WITHOUT validation
 * Validation is handled by genericHandler
 */

import "server-only";

import type { NextRequest } from "next-vibe/ui/lib/request";
import type { z } from "zod";

import { describeHttpCaller } from "../../logger/http-refusal";
import {
  httpCallerForLogger,
  httpRefusalForLogger,
  setHttpRequestBodyEvidence,
} from "../../logger/security-event";
import type { EndpointLogger } from "../../logger/types";
import { isStringQueryField } from "../definition/common.schema";
import { sanitizeTelemetryUrl } from "../utils/telemetry-url";
import { describeRequestForLog } from "./next-response";

/**
 * Parsed JSON value type - recursive type for any JSON-compatible structure
 */
type ParsedValue =
  | string
  | number
  | boolean
  | null
  | ParsedObject
  | readonly ParsedValue[];
interface ParsedObject {
  [key: string]: ParsedValue;
}
type ParsedArray = readonly ParsedValue[];

/**
 * Path segments that reach a prototype instead of a data property.
 * `?__proto__[x]=1` used to walk `current = current["__proto__"]` (inherited,
 * so `in` said yes) and write onto Object.prototype of the whole process:
 * every Next.js loader-tree walk (`for...in` over parallelRoutes) then hit the
 * inherited key and every page 500ed until restart (prod outage 2026-11-29).
 */
const UNSAFE_KEY_SEGMENTS: ReadonlySet<string> = new Set([
  "__proto__",
  "prototype",
  "constructor",
]);

/** True when any dot/bracket segment of a request key is a prototype hop. */
function hasUnsafeKeySegment(key: string): boolean {
  return key
    .split(/[.[\]]/)
    .some((segment) => UNSAFE_KEY_SEGMENTS.has(segment));
}

/** Own-property lookup: never follow inherited members while nesting. */
function hasOwnKey(target: ParsedObject | MergedObject, key: string): boolean {
  return Object.hasOwn(target, key);
}

/**
 * JSON.parse reviver that drops own `__proto__` keys at every depth.
 * JSON.parse keeps `{"__proto__": ...}` as a plain own key; any later spread,
 * merge or `obj[key] = value` copy would turn it into a prototype swap.
 * (`constructor` / `prototype` as JSON keys are ordinary own data.)
 */
function dropUnsafeJsonKeys(onUnsafeKey?: (key: string) => void) {
  return <T>(key: string, value: T): T | undefined => {
    if (key === "__proto__") {
      onUnsafeKey?.(key);
      return undefined;
    }
    return value;
  };
}

/**
 * Re-parent every plain object of parsed request data onto a null prototype,
 * in place. Zod reads each schema key with `input[key]`, so on a normal object
 * a polluted Object.prototype would fill every MISSING optional field of every
 * request (mass assignment across all users). With no prototype, a missing key
 * stays missing. Files and other class instances are left alone. Iterative, so
 * deeply nested JSON cannot overflow the stack.
 */
function detachPrototypes(root: MergedValue): void {
  const pending: MergedValue[] = [root];
  while (pending.length > 0) {
    const value = pending.pop();
    if (typeof value !== "object" || value === null) {
      continue;
    }
    if (Array.isArray(value)) {
      for (const item of value) {
        pending.push(item);
      }
      continue;
    }
    if (Object.getPrototypeOf(value) !== Object.prototype) {
      continue;
    }
    Object.setPrototypeOf(value, null);
    for (const child of Object.values(value)) {
      pending.push(child);
    }
  }
}

/**
 * Try to parse a value as JSON or coerce to appropriate type
 * Handles JSON objects/arrays, booleans, and numbers
 */
function tryParseValue(
  value: string,
  onUnsafeKey?: (key: string) => void,
): ParsedValue {
  // Check if value looks like JSON (starts with { or [)
  if (
    (value.startsWith("{") && value.endsWith("}")) ||
    (value.startsWith("[") && value.endsWith("]"))
  ) {
    try {
      return JSON.parse(value, dropUnsafeJsonKeys(onUnsafeKey)) as
        | ParsedObject
        | ParsedArray;
    } catch {
      // If parsing fails, return original string
      return value;
    }
  }

  // Coerce boolean strings
  if (value === "true") {
    return true;
  }
  if (value === "false") {
    return false;
  }

  // Coerce numeric strings (integers and floats)
  if (/^-?\d+$/.test(value)) {
    const parsed = parseInt(value, 10);
    if (!isNaN(parsed)) {
      return parsed;
    }
  }
  if (/^-?\d+\.\d+$/.test(value)) {
    const parsed = parseFloat(value);
    if (!isNaN(parsed)) {
      return parsed;
    }
  }

  return value;
}

/**
 * Parse search params and convert dot notation to nested objects
 * Also handles JSON-stringified values for complex nested objects
 * Also handles bracket notation for arrays: status[0]=a&status[1]=b => { status: ["a", "b"] }
 * Example: ?user.name=John&user.age=30 => { user: { name: "John", age: "30" } }
 * Example: ?filters={"status":"active"} => { filters: { status: "active" } }
 */
export function parseSearchParams(
  searchParams: URLSearchParams,
  requestSchema?: z.ZodType,
  onUnsafeKey?: (key: string) => void,
): ParsedObject {
  const result: ParsedObject = {};

  for (const [rawKey, value] of searchParams.entries()) {
    // Object bracket notation (qs / PHP style, what most HTTP clients emit):
    // paginationInfo[page]=1 => paginationInfo.page=1. Numeric brackets stay
    // array indexes. Without this a hand-written API call got "paginationInfo:
    // expected object" with the value sitting right there (prod 2026-11-14).
    const key = rawKey.replace(/\[([^\]\d][^\]]*)\]/g, ".$1");
    if (hasUnsafeKeySegment(key)) {
      onUnsafeKey?.(rawKey);
      continue;
    }
    const parsedValue = isStringQueryField(requestSchema, key)
      ? value
      : tryParseValue(value, onUnsafeKey);
    // Handle bracket notation for arrays: name[0], name[1], etc.
    // Also handles dot+bracket combined: a.b[0] => { a: { b: [...] } }
    const bracketMatch = /^([^[]+)\[(\d+)\]$/.exec(key);
    if (bracketMatch) {
      const arrayKey = bracketMatch[1];
      const index = parseInt(bracketMatch[2], 10);
      if (arrayKey) {
        if (arrayKey.includes(".")) {
          // Dot+bracket notation: navigate to the nested object first
          const parts = arrayKey.split(".");
          let current: ParsedObject = result;
          for (let i = 0; i < parts.length - 1; i++) {
            const part = parts[i];
            if (part) {
              if (
                !hasOwnKey(current, part) ||
                typeof current[part] !== "object" ||
                current[part] === null
              ) {
                current[part] = {};
              }
              current = current[part] as ParsedObject;
            }
          }
          const lastPart = parts.at(-1);
          if (lastPart) {
            if (
              !hasOwnKey(current, lastPart) ||
              !Array.isArray(current[lastPart])
            ) {
              current[lastPart] = [];
            }
            const arr = current[lastPart] as ParsedValue[];
            arr[index] = parsedValue;
          }
        } else {
          if (
            !hasOwnKey(result, arrayKey) ||
            !Array.isArray(result[arrayKey])
          ) {
            result[arrayKey] = [];
          }
          const arr = result[arrayKey] as ParsedValue[];
          arr[index] = parsedValue;
        }
      }
    } else if (key.includes(".")) {
      // Handle dot notation for nested objects
      const parts = key.split(".");
      let current: ParsedObject = result;

      for (let i = 0; i < parts.length - 1; i++) {
        const part = parts[i];
        if (part) {
          if (
            !hasOwnKey(current, part) ||
            typeof current[part] !== "object" ||
            current[part] === null
          ) {
            current[part] = {};
          }
          current = current[part] as ParsedObject;
        }
      }

      const lastPart = parts.at(-1);
      if (lastPart) {
        current[lastPart] = parsedValue;
      }
    } else {
      result[key] = parsedValue;
    }
  }

  detachPrototypes(result);
  return result;
}

/**
 * Parse FormData and convert dot notation to nested objects
 * Example: fileUpload.file => { fileUpload: { file: File } }
 * Handles multiple values with same key as arrays (e.g., multiple attachments)
 */
function parseFormData(
  // eslint-disable-next-line restricted/restricted-syntax, @typescript-eslint/no-explicit-any -- Infrastructure: FormData type compatibility between Next.js and web standards
  formData: any,
  onUnsafeKey?: (key: string) => void,
): Record<
  string,
  | string
  | number
  | boolean
  | null
  | File
  | File[]
  | MergedObject
  | MergedObject[]
> {
  const result: Record<
    string,
    | string
    | number
    | boolean
    | null
    | File
    | File[]
    | MergedObject
    | MergedObject[]
  > = {};

  // First pass: collect all values for each key. `key[]` (the array
  // convention OpenAI's SDKs and most form libraries use, e.g. `image[]`)
  // collects under `key`; file uploads under it always become an array.
  const keyValues: Map<string, Array<string | File>> = new Map();
  const bracketArrayKeys = new Set<string>();
  for (const [rawKey, value] of formData.entries()) {
    const key = rawKey.endsWith("[]") ? rawKey.slice(0, -2) : rawKey;
    if (hasUnsafeKeySegment(key)) {
      onUnsafeKey?.(rawKey);
      continue;
    }
    if (key !== rawKey) {
      bracketArrayKeys.add(key);
    }
    if (!keyValues.has(key)) {
      keyValues.set(key, []);
    }
    keyValues.get(key)!.push(value);
  }

  // Second pass: process values
  for (const [key, values] of keyValues.entries()) {
    // Determine if this should be an array or single value
    // Keep as array only if all values are Files (to satisfy type system)
    const allFiles = values.every((v) => v instanceof File);

    let value: string | File | File[];
    if (
      key === "attachments" ||
      (allFiles && (values.length > 1 || bracketArrayKeys.has(key)))
    ) {
      value = values.filter((v): v is File => v instanceof File);
    } else {
      value = values[0];
    }

    // Handle simple bracket notation for arrays of scalars/files: attachments[0]
    const simpleBracketMatch = /^([^[]+)\[(\d+)\]$/.exec(key);
    // Handle bracket+dot notation for arrays of objects: tools[0].toolId
    const bracketDotMatch = /^([^[]+)\[(\d+)\]\.(.+)$/.exec(key);
    if (simpleBracketMatch) {
      const arrayKey = simpleBracketMatch[1];
      const index = parseInt(simpleBracketMatch[2], 10);
      if (arrayKey) {
        if (arrayKey.includes(".")) {
          // Dot+bracket notation: navigate to nested object first, then index into array
          // e.g. fileUpload.files[0] => result.fileUpload.files[0]
          const parts = arrayKey.split(".");
          let current: MergedObject = result;
          for (let i = 0; i < parts.length - 1; i++) {
            const part = parts[i];
            if (part) {
              if (
                !hasOwnKey(current, part) ||
                typeof current[part] !== "object" ||
                current[part] === null ||
                current[part] instanceof File
              ) {
                current[part] = {};
              }
              current = current[part] as MergedObject;
            }
          }
          const lastPart = parts.at(-1);
          if (lastPart) {
            if (!Array.isArray(current[lastPart])) {
              current[lastPart] = [];
            }
            (current[lastPart] as Array<string | File | File[] | MergedObject>)[
              index
            ] =
              typeof value === "string"
                ? (tryParseValue(value, onUnsafeKey) as string)
                : value;
          }
        } else {
          if (
            !hasOwnKey(result, arrayKey) ||
            !Array.isArray(result[arrayKey])
          ) {
            result[arrayKey] = [];
          }
          (result[arrayKey] as Array<string | File | File[] | MergedObject>)[
            index
          ] =
            typeof value === "string"
              ? (tryParseValue(value, onUnsafeKey) as string)
              : value;
        }
      }
    } else if (bracketDotMatch) {
      const arrayKey = bracketDotMatch[1];
      const index = parseInt(bracketDotMatch[2], 10);
      const propPath = bracketDotMatch[3];
      if (arrayKey) {
        if (!hasOwnKey(result, arrayKey) || !Array.isArray(result[arrayKey])) {
          result[arrayKey] = [];
        }
        const arr = result[arrayKey] as MergedObject[];
        if (!arr[index]) {
          arr[index] = {};
        }
        // Handle nested dot notation within the object (e.g. tools[0].nested.prop)
        const propParts = propPath.split(".");
        let current: MergedObject = arr[index];
        for (let i = 0; i < propParts.length - 1; i++) {
          const part = propParts[i];
          if (part) {
            if (
              !hasOwnKey(current, part) ||
              typeof current[part] !== "object" ||
              current[part] === null
            ) {
              current[part] = {};
            }
            current = current[part] as MergedObject;
          }
        }
        const lastProp = propParts.at(-1);
        if (lastProp) {
          current[lastProp] =
            typeof value === "string"
              ? tryParseValue(value, onUnsafeKey)
              : value;
        }
      }
    } else if (key.includes(".")) {
      // Handle dot notation for nested objects
      const parts = key.split(".");
      let current: MergedObject = result;

      for (let i = 0; i < parts.length - 1; i++) {
        const part = parts[i];
        if (part) {
          if (
            !hasOwnKey(current, part) ||
            typeof current[part] !== "object" ||
            current[part] === null
          ) {
            current[part] = {};
          }
          current = current[part] as MergedObject;
        }
      }

      const lastPart = parts.at(-1);
      if (lastPart) {
        current[lastPart] = value;
      }
    } else {
      // Simple key-value pair
      result[key] = value;
    }
  }

  return result;
}

/**
 * Merged value type - extends ParsedValue to include File and File[]
 */
type MergedValue =
  | string
  | number
  | boolean
  | null
  | File
  | File[]
  | MergedObject
  | readonly MergedValue[];
interface MergedObject {
  [key: string]: MergedValue;
}

/**
 * Deep merge two objects, with source values overwriting target values
 * Used to merge file fields into JSON data
 */
function deepMerge(target: MergedObject, source: MergedObject): MergedObject {
  const result: MergedObject = { ...target };

  for (const key of Object.keys(source)) {
    // An own "__proto__" key (JSON.parse keeps it) would swap the prototype.
    if (key === "__proto__") {
      continue;
    }
    const sourceValue = source[key];
    const targetValue = hasOwnKey(result, key) ? result[key] : undefined;

    if (
      sourceValue &&
      typeof sourceValue === "object" &&
      !Array.isArray(sourceValue) &&
      !(sourceValue instanceof File) &&
      targetValue &&
      typeof targetValue === "object" &&
      !Array.isArray(targetValue) &&
      !(targetValue instanceof File)
    ) {
      // Recursively merge nested objects
      result[key] = deepMerge(
        targetValue as MergedObject,
        sourceValue as MergedObject,
      );
    } else {
      // Overwrite with source value
      result[key] = sourceValue;
    }
  }

  return result;
}

export const MALFORMED_REQUEST_BODY = Symbol("malformed-request-body");

/**
 * Extract request body from Next.js request
 * Handles both JSON and multipart/form-data
 * Also handles mixed FormData with JSON "data" field plus file fields
 * Returns raw parsed data without validation
 */
export async function parseRequestBody(
  request: NextRequest,
  logger: EndpointLogger,
  onUnsafeKey?: (key: string) => void,
  beforeRejectionLog?: () => Promise<void>,
): Promise<
  | Record<
      string,
      | string
      | number
      | boolean
      | null
      | File
      | File[]
      | MergedObject
      | MergedObject[]
    >
  | typeof MALFORMED_REQUEST_BODY
> {
  let bodyStage = "read-body";
  let receivedCharacters: number | null = null;
  let jsonSource: string | null = null;
  const contentType = request.headers.get("content-type") ?? "";
  const contentTypeFamily = contentType.includes("multipart/form-data")
    ? "multipart"
    : contentType.includes("application/x-www-form-urlencoded")
      ? "urlencoded"
      : contentType.includes("application/json")
        ? "json"
        : contentType
          ? "other"
          : "none";
  const announcedLength = request.headers.get("content-length");
  const announcedBytes =
    announcedLength === null ? null : Number(announcedLength);
  const contentLength =
    announcedBytes !== null &&
    Number.isSafeInteger(announcedBytes) &&
    announcedBytes >= 0
      ? announcedBytes
      : null;
  const recordBody = (
    parsedShape: Parameters<
      typeof setHttpRequestBodyEvidence
    >[1]["parsedShape"],
  ): void => {
    setHttpRequestBodyEvidence(logger, {
      contentTypeFamily,
      contentLength,
      receivedCharacters,
      parsedShape,
    });
  };
  try {
    // Handle multipart/form-data (file uploads)
    if (contentTypeFamily === "multipart") {
      bodyStage = "decode-multipart";
      const formData = await request.formData();

      // Check if there's a "data" field with JSON (mixed FormData + JSON pattern)
      // eslint-disable-next-line restricted/restricted-syntax, @typescript-eslint/no-explicit-any -- Infrastructure: FormData type compatibility
      const dataField = (formData as any).get("data") as string | File | null;
      if (dataField && typeof dataField === "string") {
        bodyStage = "decode-multipart-json";
        receivedCharacters = dataField.length;
        jsonSource = dataField;
        const jsonData = JSON.parse(
          dataField,
          dropUnsafeJsonKeys(onUnsafeKey),
        ) as MergedObject;

        bodyStage = "merge-multipart";
        const fileFields = parseFormData(formData, onUnsafeKey);
        delete fileFields["data"];
        const merged = deepMerge(jsonData, fileFields);

        detachPrototypes(merged);
        recordBody("record");
        logger.debug("Parsed mixed FormData + JSON request", {
          jsonFieldCount: Object.keys(jsonData).length,
          multipartFieldCount: Object.keys(fileFields).length,
          mergedFieldCount: Object.keys(merged).length,
        });

        return merged as Record<
          string,
          | string
          | number
          | boolean
          | null
          | File
          | File[]
          | MergedObject
          | MergedObject[]
        >;
      }

      // Standard FormData parsing (dot notation only)
      const fields = parseFormData(formData, onUnsafeKey);
      detachPrototypes(fields);
      recordBody("record");
      return fields;
    }

    // Handle application/x-www-form-urlencoded (e.g. RFC 8058 one-click
    // unsubscribe POST: `List-Unsubscribe=One-Click`)
    if (contentTypeFamily === "urlencoded") {
      bodyStage = "decode-urlencoded";
      const bodyText = await request.text();
      receivedCharacters = bodyText.length;
      const params = new URLSearchParams(bodyText);
      const fields: Record<string, string> = {};
      for (const [key, value] of params.entries()) {
        if (key === "__proto__") {
          onUnsafeKey?.(key);
          continue;
        }
        fields[key] = value;
      }
      detachPrototypes(fields);
      recordBody(bodyText.length === 0 ? "empty" : "record");
      return fields;
    }

    // Handle JSON
    const bodyText = await request.text();
    receivedCharacters = bodyText.length;

    // If body is empty or whitespace only, return empty object
    if (!bodyText || bodyText.trim() === "") {
      // The sender announced a body that never arrived: lost in transit
      // (proxy retry, aborted upload). Validation then reports every field as
      // missing, which reads like a client bug - say what actually happened.
      // 2026-11-13: a burst of stream POSTs failed this way with no trace.
      if (contentLength !== null && contentLength > 0) {
        await beforeRejectionLog?.();
        logger.error("Request body empty despite Content-Length", {
          ...httpRefusalForLogger(logger, "empty-declared-request-body"),
          httpCaller:
            httpCallerForLogger(logger) ?? describeHttpCaller(request),
          contentLength,
          receivedCharacters,
          contentTypeFamily,
          bodyStage,
          pathname: sanitizeTelemetryUrl(request.nextUrl.pathname),
        });
      }
      const empty = {};
      detachPrototypes(empty);
      recordBody("empty");
      return empty;
    }

    // Parse the JSON body
    bodyStage = "decode-json";
    jsonSource = bodyText;
    const body = JSON.parse(
      bodyText,
      dropUnsafeJsonKeys(onUnsafeKey),
    ) as Record<
      string,
      | string
      | number
      | boolean
      | null
      | Record<string, string | number | boolean | null>
    >;
    detachPrototypes(body);
    recordBody(
      body === null
        ? "null"
        : Array.isArray(body)
          ? "array"
          : typeof body === "object"
            ? "record"
            : "primitive",
    );
    return body;
  } catch (error) {
    // Decoder exceptions may include raw input, field names or filenames.
    const firstJsonCharacter = jsonSource?.trimStart()[0];
    const jsonFailure =
      (bodyStage === "decode-json" || bodyStage === "decode-multipart-json") &&
      error instanceof SyntaxError
        ? {
            inputShape:
              firstJsonCharacter === "{"
                ? "starts-with-object"
                : firstJsonCharacter === "["
                  ? "starts-with-array"
                  : firstJsonCharacter === "<"
                    ? "starts-with-markup"
                    : firstJsonCharacter === undefined
                      ? "blank"
                      : "other",
            parserReason:
              /unexpected (?:end|eof)|end of (?:json )?input|unterminated/i.test(
                error.message,
              )
                ? "premature-end"
                : /after json|trailing (?:characters|content)/i.test(
                      error.message,
                    )
                  ? "trailing-content"
                  : "syntax",
          }
        : undefined;
    await beforeRejectionLog?.();
    logger.error("[Request Parser] Malformed request body", {
      ...httpRefusalForLogger(logger, "malformed-request-body"),
      httpCaller: httpCallerForLogger(logger) ?? describeHttpCaller(request),
      contentTypeFamily,
      bodyStage,
      status: 400,
      refusalDetail: {
        ...describeRequestForLog(request),
        contentLength,
        receivedCharacters,
        jsonFailure,
      },
    });
    return MALFORMED_REQUEST_BODY;
  }
}
