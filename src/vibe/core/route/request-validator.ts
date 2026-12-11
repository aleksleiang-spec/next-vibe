/**
 * Core Validation Module
 * Generic validation utilities used by all handler types
 * Platform-specific validation logic should be in respective handler folders
 */

import "server-only";

import { z } from "zod";

import { foreignScriptRejectionOutcome } from "../../logger/http-refusal";
import {
  httpCallerForLogger,
  httpRefusalForLogger,
  httpValidationEvidence,
  markHttpRefusalReported,
} from "../../logger/security-event";
import type { EndpointLogger, LoggerMetadata } from "../../logger/types";
import {
  isAgentPlatform,
  isCliPlatform,
  Platform,
} from "../../platforms/platforms";
import { validateData } from "../core-utils/validation";
import type { CreateApiEndpointAny } from "../definition/endpoint-base";
import type { Methods } from "../definition/enums";
import type { CountryLanguage } from "../i18n/core/config";
import { scopedTranslation as sharedScopedTranslation } from "../i18n/shared";
import type { WidgetData } from "../utils/json";
import { parseError } from "../utils/parse-error";
import { repairBlankOptionalFields } from "./blank-optional-repair";
import { repairEnumShorthands } from "./enum-shorthand-repair";
import { ErrorResponseTypes, fail, type ResponseType } from "./response.schema";
import { validateLocale } from "./validate-locale";

/**
 * CLI validation context
 */
interface HandlerValidationContext<TRequestData, TUrlParameters> {
  /** HTTP method being used */
  method: Methods;
  /** Direct request data */
  requestData: TRequestData;
  /** Direct URL parameters */
  urlParameters: TUrlParameters;
  /** Locale for error messages */
  locale: CountryLanguage;
  /** Endpoint path for logging context (optional) */
  endpointPath: string;
}

/**
 * Validated request data - contains validated data (OUTPUT types) ready for handler
 * This represents the final validated data that domain handlers receive
 */
export interface ValidatedRequestData<TRequestOutput, TUrlVariablesOutput> {
  /** Validated request data (OUTPUT type - what handlers receive) */
  requestData: TRequestOutput;
  /** Validated URL parameters (OUTPUT type - what handlers receive) */
  urlPathParams: TUrlVariablesOutput;
  /** Validated locale */
  locale: CountryLanguage;
}

/** Strip optional/nullable/default wrappers to reach the field's own schema. */
function unwrapFieldSchema(
  schema: z.core.$ZodType | undefined,
): z.core.$ZodType | undefined {
  let field = schema;
  while (
    field instanceof z.ZodOptional ||
    field instanceof z.ZodNullable ||
    field instanceof z.ZodDefault ||
    field instanceof z.ZodPrefault
  ) {
    field = field.unwrap();
  }
  return field;
}

/**
 * Recursively parse JSON strings in request data.
 * AI models sometimes send object/array fields as JSON-stringified strings.
 * This normalizes them so Zod validation succeeds. A string the field's own
 * schema already accepts (e.g. a JSON file passed to a string field via
 * `--field-file`) stays a string.
 */
function deepParseJsonStrings(
  value: WidgetData,
  schema?: z.core.$ZodType,
): WidgetData {
  const field = unwrapFieldSchema(schema);
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (
      (trimmed.startsWith("{") && trimmed.endsWith("}")) ||
      (trimmed.startsWith("[") && trimmed.endsWith("]"))
    ) {
      if (field && z.safeParse(field, value).success) {
        return value;
      }
      try {
        return JSON.parse(trimmed) as WidgetData;
      } catch {
        // not valid JSON, return as-is
      }
    }
    return value;
  }
  if (Array.isArray(value)) {
    const element = field instanceof z.ZodArray ? field.element : undefined;
    return value.map((item) => deepParseJsonStrings(item, element));
  }
  if (value instanceof File || value instanceof Blob) {
    return value;
  }
  if (value !== null && typeof value === "object") {
    const shape = field instanceof z.ZodObject ? field.shape : undefined;
    const result: Record<string, WidgetData> = {};
    for (const [k, v] of Object.entries(value)) {
      result[k] = deepParseJsonStrings(
        v,
        shape && Object.hasOwn(shape, k) ? shape[k] : undefined,
      );
    }
    return result;
  }
  return value;
}

/**
 * Validate CLI request data
 * Types flow naturally from schemas - no explicit type parameters needed
 */
export function validateHandlerRequestData<
  TRequestSchema extends z.ZodTypeAny,
  TUrlSchema extends z.ZodTypeAny,
>(
  endpoint: {
    requestSchema: TRequestSchema;
    requestUrlPathParamsSchema: TUrlSchema;
  },
  context: HandlerValidationContext<
    z.input<TRequestSchema>,
    z.input<TUrlSchema>
  >,
  logger: EndpointLogger,
  platform: Platform,
  /**
   * Full endpoint definition, used to build the CLI example command shown on a
   * validation failure.
   *
   * REQUIRED, and threaded from the route rather than looked up here. The route
   * has already loaded this definition before dispatch — passing it down is free,
   * whereas re-resolving it at this depth would mean a registry lookup or a
   * module-level cache, i.e. ambient state standing in for an argument the
   * caller already holds.
   *
   * Kept separate from the schemas above because the caller passes a
   * ROLE-FILTERED request schema, not the endpoint's raw one; this is the
   * unfiltered definition, and conflating them would leak fields a role cannot
   * see into the example command.
   */
  endpointDefinition: CreateApiEndpointAny,
): ResponseType<
  ValidatedRequestData<z.output<TRequestSchema>, z.output<TUrlSchema>>
> {
  try {
    // Validate locale
    const localeResult = validateLocale(context.locale, logger, platform);
    if (!localeResult.success) {
      return localeResult;
    }
    const validatedLocale = localeResult.data;
    const logEvidence =
      platform === Platform.NEXT_API
        ? (): ReturnType<typeof httpValidationEvidence> =>
            httpValidationEvidence(logger)
        : undefined;
    const httpCaller =
      platform === Platform.NEXT_API ? httpCallerForLogger(logger) : undefined;
    // The 400 answer is the outcome for a script's input; our own clients'
    // rejected input stays an error (see foreignScriptRejectionOutcome).
    const foreignScriptOutcome = foreignScriptRejectionOutcome(httpCaller);
    let refusalReported = false;
    const reportEvidence = (
      scope: string,
      phase: "rejected" | "exception",
    ): Record<string, LoggerMetadata> => {
      const refusal =
        platform === Platform.NEXT_API
          ? httpRefusalForLogger(
              logger,
              phase === "exception" ? `${scope}-exception` : scope,
            )
          : undefined;
      refusalReported = refusal !== undefined;
      return { ...logEvidence?.(), ...refusal };
    };
    const logUrlParams = (): Record<string, LoggerMetadata> => ({
      urlParamKeys: Object.keys(context.urlParameters ?? {}),
      emptyUrlParamKeys: Object.entries(context.urlParameters ?? {})
        .filter(([, value]) => typeof value === "string" && value.trim() === "")
        .map(([key]) => key),
      missingUrlParamKeys:
        endpoint.requestUrlPathParamsSchema instanceof z.ZodObject
          ? Object.keys(endpoint.requestUrlPathParamsSchema.shape).filter(
              (key) => !Object.hasOwn(context.urlParameters ?? {}, key),
            )
          : undefined,
      nonStringUrlParamKeys: Object.entries(context.urlParameters ?? {})
        .filter(([, value]) => typeof value !== "string")
        .map(([key]) => key),
    });

    const urlValidation = validateData(
      context.urlParameters,
      endpoint.requestUrlPathParamsSchema,
      logger,
      platform,
      `${context.endpointPath}/url-params`,
      validatedLocale,
      endpointDefinition,
      logEvidence
        ? (phase): Record<string, LoggerMetadata> => ({
            ...reportEvidence("url-validation", phase),
            ...logUrlParams(),
          })
        : undefined,
      platform === Platform.NEXT_API,
      foreignScriptOutcome,
    );
    if (!urlValidation.success) {
      if (refusalReported) {
        markHttpRefusalReported(urlValidation);
        return urlValidation;
      }
      // Same split as request validation below: an agent caller (a model's
      // tool call, MCP, cron) gets the validation message back as its result,
      // and the AI loop reports model mistakes with delivery evidence
      // ("[AI Stream] Invalid model tool arguments" / its counted outcome).
      // Prod 12-08 02:01: a guest model called thread-messages and
      // folders-list without their path params, read the error and retried
      // folders-list correctly 3.5 s later; this logged two error rows.
      const logUrl =
        isCliPlatform(platform) || isAgentPlatform(platform)
          ? logger.debug.bind(logger)
          : logger.error.bind(logger);
      logUrl("URL validation failed", {
        endpoint: context.endpointPath,
        platform,
        locale: validatedLocale,
        error: urlValidation.message,
        ...logUrlParams(),
        refusalDetail: {
          expectedPathKeys:
            endpoint.requestUrlPathParamsSchema instanceof z.ZodObject
              ? Object.keys(endpoint.requestUrlPathParamsSchema.shape)
              : [],
          requestKeyCount: Object.keys(context.requestData ?? {}).length,
        },
        ...logEvidence?.(),
      });
      return urlValidation;
    }

    // Normalize: AI/CLI models sometimes send object fields as JSON strings — parse them.
    // Only for agent/CLI platforms: machine-to-machine HTTP calls send properly typed
    // data and must not have their string values auto-parsed.
    const isLenientCaller =
      isAgentPlatform(platform) || isCliPlatform(platform);
    let normalizedRequestData = isLenientCaller
      ? deepParseJsonStrings(
          context.requestData as WidgetData,
          endpoint.requestSchema,
        )
      : (context.requestData as WidgetData);
    // AI/CLI callers send enum shorthands ("BRAVE" for "enums.provider.BRAVE");
    // map an unambiguous one to the real value instead of failing the call.
    if (isLenientCaller) {
      const enumRepair = repairEnumShorthands(
        normalizedRequestData,
        endpoint.requestSchema,
      );
      if (enumRepair.repaired.length > 0) {
        logger.debug("Repaired enum shorthand in request data", {
          endpoint: context.endpointPath,
          fields: enumRepair.repaired.join(", "),
        });
        normalizedRequestData = enumRepair.data;
      }
      // Models fill unneeded optional fields with "": drop a blank value the
      // field rejects but would accept as absent (blank-optional-repair.ts).
      const blankRepair = repairBlankOptionalFields(
        normalizedRequestData,
        endpoint.requestSchema,
      );
      if (blankRepair.removed.length > 0) {
        logger.debug("Dropped blank optional fields from request data", {
          endpoint: context.endpointPath,
          fields: blankRepair.removed.join(", "),
        });
        normalizedRequestData = blankRepair.data;
      }
    }

    // Now validate the final merged data
    const logReceivedKeys = (): string =>
      normalizedRequestData &&
      typeof normalizedRequestData === "object" &&
      !Array.isArray(normalizedRequestData)
        ? Object.keys(normalizedRequestData).join(", ")
        : typeof normalizedRequestData;
    const requestValidation = validateData(
      normalizedRequestData,
      endpoint.requestSchema,
      logger,
      platform,
      context.endpointPath,
      validatedLocale,
      endpointDefinition,
      logEvidence
        ? (phase): Record<string, LoggerMetadata> => ({
            ...reportEvidence("request-validation", phase),
            usedLenientNormalization: isLenientCaller,
            receivedKeys: logReceivedKeys(),
          })
        : undefined,
      platform === Platform.NEXT_API,
      foreignScriptOutcome,
    );
    if (!requestValidation.success) {
      if (refusalReported) {
        markHttpRefusalReported(requestValidation);
        return requestValidation;
      }
      const logReq =
        isCliPlatform(platform) || isAgentPlatform(platform)
          ? logger.debug.bind(logger)
          : logger.error.bind(logger);
      logReq("Request validation failed", {
        endpoint: context.endpointPath,
        platform,
        locale: validatedLocale,
        usedLenientNormalization: isLenientCaller,
        error: requestValidation.message,
        receivedKeys: logReceivedKeys(),
        ...logEvidence?.(),
      });
      return requestValidation;
    }

    return {
      success: true,
      data: {
        requestData: requestValidation.data,
        urlPathParams: urlValidation.data,
        locale: validatedLocale,
      },
    };
  } catch (error) {
    const evidence = httpRefusalForLogger(
      logger,
      "request-validation-exception",
    );
    logger.error("Request validation failed (exception)", parseError(error), {
      endpoint: context.endpointPath,
      ...httpValidationEvidence(logger),
      ...evidence,
    });
    const { t } = sharedScopedTranslation.scopedT(context.locale);
    const refusal = fail({
      message: t("errors.invalidRequestDataDetail", {
        error: parseError(error).message,
      }),
      errorType: ErrorResponseTypes.INVALID_REQUEST_ERROR,
    });
    if (evidence) {
      markHttpRefusalReported(refusal);
    }
    return refusal;
  }
}

/**
 * Validate response data against endpoint schema
 * Returns validated data or error
 */
export function validateResponseData<TResponseOutput>(
  // eslint-disable-next-line restricted/no-unknown -- Schema validation: Response data can be any type until validated against schema, so unknown is correct.
  data: unknown,
  schema: z.ZodTypeAny,
  logger: EndpointLogger,
  locale: CountryLanguage,
  platform: Platform,
  endpointPath: string,
): ResponseType<TResponseOutput> {
  const { t } = sharedScopedTranslation.scopedT(locale);
  const validation = validateData(
    data,
    schema,
    logger,
    platform,
    endpointPath,
    locale,
  );

  if (!validation.success) {
    logger.error("[Request Validator] Response validation failed", {
      error: validation.message,
      endpoint: endpointPath,
    });
    // `errorTypes.invalid_response_error` is the generic ErrorResponseTypes
    // label and renders param-free, so the schema detail gets its own key.
    return fail({
      message: t("errors.invalidResponseDetail", {
        error: validation.message,
      }),
      errorType: ErrorResponseTypes.INVALID_RESPONSE_ERROR,
    });
  }

  return {
    success: true,
    data: validation.data as TResponseOutput,
  };
}
