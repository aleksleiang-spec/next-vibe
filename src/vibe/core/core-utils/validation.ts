import type { ZodError, ZodIssue } from "zod";
import { z } from "zod";
import hindiZodLocale from "zod/v4/locales/hi.js";
import indonesianZodLocale from "zod/v4/locales/id.js";
import portugueseZodLocale from "zod/v4/locales/pt.js";
import slovakZodLocale from "zod/v4/locales/sk.js";

import type { OperationalOutcomeName } from "../../logger/operational-outcomes";
import { sanitizeLogText } from "../../logger/telemetry-privacy";
import type { EndpointLogger, LoggerMetadata } from "../../logger/types";
import type { Platform } from "../../platforms/platforms";
import { isAgentPlatform, isCliPlatform } from "../../platforms/platforms";
import type { CreateApiEndpointAny } from "../definition/endpoint-base";
import { type CountryLanguage, Languages } from "../i18n/core/config";
import { getLanguageFromLocale } from "../i18n/core/language-utils";
import { scopedTranslation as sharedScopedTranslation } from "../i18n/shared";
import type { ResponseType } from "../route/response.schema";
import { ErrorResponseTypes, fail } from "../route/response.schema";
import type { WidgetData } from "../utils/json";
import { parseError } from "../utils/parse-error";
import {
  formatValidationErrorCompact,
  formatValidationErrorDetails,
} from "./format-validation-error";

const { localeError: slovakZodError } = slovakZodLocale();
const { localeError: hindiZodError } = hindiZodLocale();
const { localeError: indonesianZodError } = indonesianZodLocale();
const { localeError: portugueseZodError } = portugueseZodLocale();

/** Zod default messages for site languages whose Zod defaults are not English. */
const zodLocaleErrors: Partial<Record<Languages, typeof slovakZodError>> = {
  [Languages.SK]: slovakZodError,
  [Languages.HI]: hindiZodError,
  [Languages.PT]: portugueseZodError,
  [Languages.ID]: indonesianZodError,
};

/**
 * Validate data against a schema
 * Accepts any data (from HTTP, user input, etc.) and validates it
 * @param data - The data to validate (can be any type from HTTP)
 * @param schema - The schema to validate against
 * @param logger - Logger instance
 * @returns A response with the validated data or error
 */
export function validateData<TSchema extends z.ZodType>(
  data: Parameters<TSchema["parse"]>[0],
  schema: TSchema,
  logger: EndpointLogger,
  platform: Platform,
  endpointPath: string,
  locale: CountryLanguage,
  /**
   * Endpoint definition, used to build the CLI example command. Omitted by the
   * callers that validate something other than user input (the locale, and
   * response payloads), where an example command would be misleading.
   */
  endpoint?: CreateApiEndpointAny | null,
  logEvidence?: (
    phase: "rejected" | "exception",
  ) => Record<string, LoggerMetadata>,
  excludeInputFromLog = false,
  /**
   * The counted outcome when the HTTP caller is provably not one of our
   * clients (server-side `foreignScriptRejectionOutcome`: a script posing as
   * a browser, or curl and similar HTTP tools). Its rejected input is
   * answered with a 400 and counted; rejected input from our own clients
   * (null) stays an error.
   */
  foreignScriptOutcome: OperationalOutcomeName | null = null,
): ResponseType<z.infer<TSchema>> {
  if (isEmptyObjectSchema(schema)) {
    return { success: true, data: {} as z.infer<TSchema> };
  }
  if (isEmptySchema(schema)) {
    return { success: true, data: undefined as z.infer<TSchema> };
  }
  if (isNeverSchema(schema)) {
    return { success: true, data: undefined as z.infer<TSchema> };
  }

  // Not an endpoint handler, so there is no `t` prop to inherit - this is one of
  // the framework entry points that has to build its own from the request locale.
  const { t } = sharedScopedTranslation.scopedT(locale);
  const zodLocaleError = zodLocaleErrors[getLanguageFromLocale(locale)];
  const localeZodError =
    zodLocaleError === undefined
      ? undefined
      : (
          issue: Parameters<typeof slovakZodError>[0],
        ): ReturnType<typeof slovakZodError> =>
          issue.code === "invalid_format" && issue.format === "email"
            ? t("validation.invalidEmail")
            : zodLocaleError(issue);

  try {
    // reportInput puts the offending value on each issue, so the log says WHAT
    // was rejected (e.g. which model id) - summarizeIssueForLog redacts it.
    const result = schema.safeParse(data, {
      reportInput: true,
      // Each request uses its locale defaults. Schema-defined messages retain
      // precedence.
      error: endpoint?.requestErrorMap?.(locale) ?? localeZodError,
    });

    if (!result.success) {
      const issues = result.error.issues ?? [];
      const errorCount = issues.length;
      const loggedIssues = issues.slice(0, MAX_LOGGED_ISSUES);
      const unionAlternatives = loggedIssues.flatMap(describeUnionAlternatives);
      const isQuietPlatform =
        isCliPlatform(platform) || isAgentPlatform(platform);
      const logValidationDetails = isQuietPlatform
        ? logger.debug.bind(logger)
        : foreignScriptOutcome !== null
          ? (...[, metadata]: [string, LoggerMetadata]): void =>
              logger.info(foreignScriptOutcome, metadata)
          : logger.error.bind(logger);
      // The CLI is the only surface with room for the example command and the
      // --interactive hint; every other surface gets the compact field list.
      // Formatting here is what lets the response carry finished text instead of
      // parts that four separate consumers had to reassemble.
      // Schema messages are the endpoint's translation keys; the client form
      // translates them, but API, MCP and CLI callers read this text as is
      // (prod 2026-11-27: "description: post.skillDescription.validation.minLength").
      const shownIssues = endpoint
        ? translateIssueMessages(issues, endpoint, locale)
        : issues;
      const message = isCliPlatform(platform)
        ? formatValidationErrorDetails(
            t,
            shownIssues,
            endpoint,
            asInputData(data),
          )
        : formatValidationErrorCompact(t, shownIssues, endpoint);

      logValidationDetails("Validation error details", {
        endpoint: endpointPath,
        platform,
        locale,
        errorCount,
        inputKind:
          data === null ? "null" : Array.isArray(data) ? "array" : typeof data,
        // HTTP request input can contain credentials and arbitrary strings.
        // Retain schema evidence in the error monitor and return localized
        // field messages to the caller.
        ...(excludeInputFromLog
          ? {}
          : {
              errors: loggedIssues.map(summarizeIssueForLog),
              formattedErrors: formatZodErrors(result.error),
            }),
        validationIssueShapes: loggedIssues.map(describeIssueShape),
        refusalDetail: {
          schemaKind: schema.def.type,
          loggedIssueCount: loggedIssues.length,
          usedEndpointErrorMap: endpoint?.requestErrorMap !== undefined,
        },
        ...(unionAlternatives.length > 0 && { unionAlternatives }),
        ...logEvidence?.("rejected"),
      });

      return fail({
        message,
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }

    // For API responses, don't wrap the response in a success object, return the data directly
    return { data: result.data, success: true };
  } catch (error) {
    const parsedError = parseError(error);
    const evidence = logEvidence?.("exception");
    if (evidence) {
      logger.error("Unexpected validation error", parsedError, {
        endpoint: endpointPath,
        ...evidence,
      });
    } else {
      logger.error("Unexpected validation error", parsedError);
    }
    return fail({
      message: t("validation.unexpected", { error: parsedError.message }),
      errorType: ErrorResponseTypes.VALIDATION_ERROR,
    });
  }
}

/** A dotted translation key such as `post.skillDescription.validation.minLength`. */
const TRANSLATION_KEY_PATTERN = /^[A-Za-z][\w-]*(?:\.[\w-]+)+$/;

/**
 * Resolve issue messages that are translation keys of the endpoint's scope.
 * Zod's own text and keys outside the scope come back unchanged (the scoped
 * `t` returns the key when it finds nothing).
 */
function translateIssueMessages(
  issues: ZodIssue[],
  endpoint: CreateApiEndpointAny,
  locale: CountryLanguage,
): ZodIssue[] {
  const { t } = endpoint.scopedTranslation.scopedT(locale);
  return issues.map((issue) =>
    TRANSLATION_KEY_PATTERN.test(issue.message)
      ? { ...issue, message: t(issue.message) }
      : issue,
  );
}

/**
 * Narrow the payload to the record shape the --interactive hint pre-fills from.
 * Non-object payloads (a bare locale string) have nothing to pre-fill.
 */
function asInputData(
  // eslint-disable-next-line restricted/no-unknown -- Mirrors validateData's input, which is untyped until validated
  data: unknown,
): Record<string, WidgetData> | undefined {
  return typeof data === "object" && data !== null && !Array.isArray(data)
    ? // oxlint-disable-next-line restricted/restricted-syntax
      (data as Record<string, WidgetData>)
    : undefined;
}

/**
 * Format Zod errors into a readable format
 * @param zodError - The ZodError object to format
 * @returns A formatted error string array
 */
function formatZodErrors(zodError: ZodError): string[] {
  if (
    !zodError?.issues ||
    !Array.isArray(zodError.issues) ||
    zodError.issues.length === 0
  ) {
    return ["error.general.unknown_validation_error"];
  }
  return zodError.issues.map(
    (err: ZodIssue) => `${err.path.join(".")}: ${compactIssueMessage(err)}`,
  );
}

/** Max issues summarized in the "Validation error details" log. */
const MAX_LOGGED_ISSUES = 20;

/** Id prefixes that name where a misplaced identifier came from. */
const KNOWN_ID_PREFIXES = [
  "call_",
  "toolu_",
  "tool_",
  "chatcmpl-",
  "msg_",
  "gen-",
  "file_",
  "img_",
  "incognito",
  "thread",
] as const;

// A type alias (not an interface) so it stays assignable to LoggerMetadata.
type ReceivedFormatShape = {
  length: number;
  charset: "hex" | "hex-dash" | "alnum" | "word" | "other";
  knownPrefix: (typeof KNOWN_ID_PREFIXES)[number] | null;
};

/**
 * Value-free shape of a string a format check (uuid, url, ...) rejected:
 * length, character class and a known id prefix. Prod Nr4XixgPV6F1oFQn
 * (12-08): incognito pages requested a thread file whose thread segment was
 * not a UUID; the log could not say whether it was a tool call id, a
 * truncated UUID or something else.
 */
function describeFormatInput(input: string): ReceivedFormatShape {
  const lower = input.toLowerCase();
  return {
    length: input.length,
    charset: /^[0-9a-f]+$/i.test(input)
      ? "hex"
      : /^[0-9a-f-]+$/i.test(input)
        ? "hex-dash"
        : /^[a-z0-9]+$/i.test(input)
          ? "alnum"
          : /^[\w-]+$/.test(input)
            ? "word"
            : "other",
    knownPrefix:
      KNOWN_ID_PREFIXES.find((prefix) => lower.startsWith(prefix)) ?? null,
  };
}

/** Stable schema evidence for comparing callers across localized error text. */
function describeIssueShape(issue: ZodIssue): {
  path: string[];
  code: string;
  inputType: string;
  expectedType: string | null;
  allowedValueCount?: number;
  receivedStringShape?: "dotted" | "plain";
  format?: string;
  receivedFormatShape?: ReceivedFormatShape;
  bound?: number;
  inclusive?: boolean;
} {
  return {
    path: issue.path.slice(0, 8).map((part) => {
      if (typeof part === "number") {
        return "[]";
      }
      return typeof part === "string" && /^[\w-]{1,64}$/.test(part)
        ? part
        : "[key]";
    }),
    code: issue.code,
    inputType:
      issue.input === null
        ? "null"
        : Array.isArray(issue.input)
          ? "array"
          : typeof issue.input,
    expectedType: issue.code === "invalid_type" ? issue.expected : null,
    ...(issue.code === "invalid_value" && {
      allowedValueCount: issue.values.length,
      ...(typeof issue.input === "string" && {
        receivedStringShape: TRANSLATION_KEY_PATTERN.test(issue.input)
          ? "dotted"
          : "plain",
      }),
    }),
    ...(issue.code === "invalid_format" &&
      /^[a-z][a-z0-9_-]{0,31}$/.test(issue.format) && {
        format: issue.format,
      }),
    ...(issue.code === "invalid_format" &&
      typeof issue.input === "string" &&
      !issue.path.some(
        (part) => typeof part === "string" && SENSITIVE_PATH_PATTERN.test(part),
      ) && { receivedFormatShape: describeFormatInput(issue.input) }),
    ...((issue.code === "too_small" || issue.code === "too_big") && {
      bound: Number(issue.code === "too_small" ? issue.minimum : issue.maximum),
      inclusive: issue.inclusive ?? false,
    }),
  };
}

/** A union's top-level message can hide whether a client sent the wrong
 * container or a correctly shaped container with invalid elements. */
function describeUnionAlternatives(
  issue: ZodIssue,
  issueIndex: number,
): { issueIndex: number; branches: string[][] }[] {
  if (issue.code !== "invalid_union" || issue.errors.length === 0) {
    return [];
  }
  return [
    {
      issueIndex,
      branches: issue.errors.slice(0, 4).map((branch) =>
        branch.slice(0, 4).map((child) => {
          const expected =
            child.code === "invalid_type" ? ` expected=${child.expected}` : "";
          return `${child.code}${expected} depth=${String(child.path.length)}`;
        }),
      ),
    },
  ];
}

/** Enum issues listing more allowed values than this are collapsed to a count. */
const MAX_LISTED_ENUM_VALUES = 8;

/** Path segments whose received value must never reach the logs. */
const SENSITIVE_PATH_PATTERN =
  /pass(word)?|secret|token|api[-_]?key|otp|credential|cookie|authorization/i;

/** Zod's message, minus the full option list on large enums (e.g. every model id). */
function compactIssueMessage(issue: ZodIssue): string {
  if (
    issue.code === "invalid_value" &&
    issue.values.length > MAX_LISTED_ENUM_VALUES
  ) {
    return `Invalid option: not one of the ${issue.values.length} allowed values`;
  }
  return issue.message;
}

/**
 * One log line per issue: path, code, compact message and the received value
 * (primitives verbatim and truncated, objects/arrays as shape only, sensitive
 * paths redacted). Needs the issue parsed with `reportInput: true`.
 */
function summarizeIssueForLog(issue: ZodIssue): string {
  const path = issue.path.join(".") || "(root)";
  const input = issue.input;
  let received: string;
  if (SENSITIVE_PATH_PATTERN.test(path)) {
    received = "[redacted]";
  } else if (input === undefined) {
    received = "undefined";
  } else if (typeof input === "string") {
    const safeInput = sanitizeLogText(input);
    received = JSON.stringify(
      safeInput.length > 80 ? `${safeInput.slice(0, 77)}...` : safeInput,
    );
  } else if (
    input === null ||
    typeof input === "number" ||
    typeof input === "boolean" ||
    typeof input === "bigint"
  ) {
    received = String(input);
  } else if (Array.isArray(input)) {
    received = `array(${input.length})`;
  } else if (typeof input === "object") {
    const keys = Object.keys(input);
    received = `object{${keys.slice(0, 8).join(",")}${keys.length > 8 ? ",..." : ""}}`;
    // A discriminated-union miss reports the whole object as input; without
    // the discriminator's own value the log can't say WHICH variant was sent.
    const lastSegment = issue.path.at(-1);
    const lastKey = typeof lastSegment === "string" ? lastSegment : null;
    const keyValue =
      lastKey !== null && keys.includes(lastKey)
        ? Reflect.get(input, lastKey)
        : undefined;
    if (
      typeof keyValue === "string" ||
      typeof keyValue === "number" ||
      typeof keyValue === "boolean" ||
      keyValue === null
    ) {
      received += ` ${lastKey}=${JSON.stringify(keyValue)}`;
    }
  } else {
    received = typeof input;
  }
  return `${path}: [${issue.code}] ${compactIssueMessage(issue)} (received ${received})`;
}

/**
 * Check if request schema is an empty object
 */
export function isEmptyObjectSchema(schema: z.ZodSchema): boolean {
  return (
    schema instanceof z.ZodObject && Object.keys(schema.shape).length === 0
  );
}

/**
 * Check if schema expects no input (undefined or never)
 */
export function isEmptySchema(schema: z.ZodSchema): boolean {
  return (
    schema instanceof z.ZodUndefined ||
    schema instanceof z.ZodNever ||
    schema instanceof z.ZodVoid
  );
}

/**
 * Check if schema expects never type specifically
 */
export function isNeverSchema(schema: z.ZodSchema): boolean {
  try {
    const testResult = schema.safeParse({});
    return (
      !testResult.success &&
      testResult.error?.issues?.[0]?.code === "invalid_type" &&
      testResult.error?.issues?.[0]?.expected === "never"
    );
  } catch {
    return false;
  }
}
