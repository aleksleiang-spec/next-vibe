/**
 * Generic Handler Utilities
 * Functions for creating generic handlers from endpoint configurations using unified core logic
 * Handles validation, handler execution, email handling for ALL platforms
 */

import "server-only";

import type { ToolExecutionContext } from "next-vibe/core/execution-context";
import type { NextRequest } from "next-vibe/ui/lib/request";
import type { z } from "zod";

import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";

import { parseTrustedJwtPayload } from "../../identity/auth/trusted-payload";
import type { UserRoleValue } from "../../identity/roles/enum";
import {
  filterUserPermissionRoles,
  UserPermissionRole,
} from "../../identity/roles/enum";
import { OperationalOutcome } from "../../logger/operational-outcomes";
import {
  httpCallerForLogger,
  markHttpRefusalReported,
  setHttpRefusalIdentity,
  withHttpFailureSource,
} from "../../logger/security-event";
import type { EndpointLogger } from "../../logger/types";
import { Platform } from "../../platforms/platforms";
import {
  collectServerDefaults,
  generateRoleFilteredRequestSchema,
} from "../../unified-ui/_shared/utils";
import { getPreferredToolName } from "../core-utils/path";
import { DEFAULT_ENDPOINT_TIMEOUT_MS } from "../definition/create";
import type { CreateApiEndpointAny } from "../definition/endpoint-base";
import type { CountryLanguage } from "../i18n/core/config";
import type { TranslatedKeyType } from "../i18n/core/scoped-translation";
import type { TParams } from "../i18n/core/static-types";
import { scopedTranslation as sharedScopedTranslation } from "../i18n/shared";
import {
  endpointAccessDenialCode,
  resolveEndpointAccessDenial,
} from "../permissions/denial-message";
import { permissionsRegistry } from "../permissions/registry";
import type { WidgetData } from "../utils/json";
import { parseError } from "../utils/parse-error";
import { checkPrototypeIntegrity } from "../utils/prototype-guard";
import {
  type MessagingHandlerOptions,
  type MessagingMethodConfig,
  runAfterHandlerMessaging,
} from "./handler-messaging";
import type {
  ChannelResolverField,
  OnRemoteEventField,
  RealtimeHandlerFields,
} from "./handler-realtime";
import type { InferJwtPayloadTypeFromRoles } from "./handler-roles";
import {
  validateHandlerRequestData,
  validateResponseData,
} from "./request-validator";
import {
  ErrorResponseTypes,
  fail,
  type HandlerResponse,
  isContentResponse,
  isFileResponse,
  isStreamingResponse,
  type ResponseType,
  success,
} from "./response.schema";
import type { ServerDefaultContext } from "./server-default";

/**
 * API handler props - handlers receive OUTPUT types (validated data)
 */
interface ApiHandlerProps<
  TRequestOutput,
  TUrlVariablesOutput,
  TUserRoleValue extends readonly UserRoleValue[],
  TPlatform extends Platform,
  TScopedTranslationKey extends string,
> {
  /** Request data (validated by Zod schema) */
  data: TRequestOutput;

  /** URL variables (validated by Zod schema) */
  urlPathParams: TUrlVariablesOutput;

  /** Authenticated user - type inferred from endpoint roles */
  user: InferJwtPayloadTypeFromRoles<TUserRoleValue>;

  /** Scoped translation function - keys inferred from endpoint's scopedTranslation */
  t: (key: TScopedTranslationKey, params?: TParams) => TranslatedKeyType;

  /** Locale */
  locale: CountryLanguage;

  /** Platform where the request originated */
  platform: TPlatform;

  /** Logger instance */
  logger: EndpointLogger;

  /** Original request (optional, platform-specific) */
  request?: NextRequest;

  /** Cron task DB ID when executed by the task runner (for lifecycle tracking) */
  cronTaskId?: string;

  /** Stream context - rich metadata about the AI streaming session.
   *  Contains rootFolderId, threadId, aiMessageId, etc.
   *  Populated at every entry point (web, CLI, MCP, cron, AI tool). */
  toolExecutionContext: ToolExecutionContext;
}

/**
 * API handler function type - receives validated data and returns validated response
 * Note: In our schema system, TRequestInput is the validated data (what handlers should receive)
 * but the current interface uses TRequestOutput for backward compatibility
 *
 * Can return either:
 * - ResponseType<TResponseOutput> for standard JSON responses
 * - StreamingResponse for streaming endpoints (e.g., AI chat)
 * - FileResponse for binary file responses (e.g., file downloads)
 * - ContentResponse for mixed content blocks (text + images)
 */
type ApiHandlerFunction<TEndpoint extends CreateApiEndpointAny> = (
  props: ApiHandlerProps<
    TEndpoint["types"]["RequestOutput"],
    TEndpoint["types"]["UrlVariablesOutput"],
    TEndpoint["allowedRoles"],
    Platform,
    TEndpoint["types"]["ScopedTranslationKey"]
  >,
) =>
  | Promise<HandlerResponse<TEndpoint["types"]["ResponseOutput"]>>
  | HandlerResponse<TEndpoint["types"]["ResponseOutput"]>;

/**
 * Context passed to `requestDefaults` callbacks.
 * Same shape as ServerDefaultContext — reused for consistency.
 */
export type RequestDefaultsContext = ServerDefaultContext;

/**
 * Pre-parse request defaults callback.
 * Receives raw (pre-validation) request and url params, returns a patch
 * merged into the request data BEFORE Zod validation. The patch wins over
 * whatever the caller provided — use for server-authoritative values (e.g.
 * resolving the active favorite's model for AI-hidden fields where the AI
 * may pass a stale example value).
 */
export type RequestDefaultsFn<TEndpoint extends CreateApiEndpointAny> = (
  ctx: RequestDefaultsContext,
  raw: {
    requestData: Partial<TEndpoint["types"]["RequestInput"]>;
    urlPathParams: Partial<TEndpoint["types"]["UrlVariablesInput"]>;
  },
) =>
  | Promise<Partial<TEndpoint["types"]["RequestInput"]>>
  | Partial<TEndpoint["types"]["RequestInput"]>;

/**
 * Handler configuration for a single method.
 */
export type MethodHandlerConfig<TEndpoint extends CreateApiEndpointAny> = {
  handler: ApiHandlerFunction<TEndpoint>;
  /**
   * Pre-parse defaults. Runs BEFORE Zod validation. The returned patch is
   * merged over the raw request so missing required fields can be filled in
   * (validation catches anything still absent). The patch always wins — use
   * for server-authoritative values like resolving the active favorite's model.
   */
  requestDefaults?: RequestDefaultsFn<TEndpoint>;
  fieldDefaults?: Partial<
    Record<
      keyof TEndpoint["types"]["RequestOutput"] & string,
      (ctx: ServerDefaultContext) => Promise<WidgetData | undefined>
    >
  >;
} & MessagingMethodConfig<TEndpoint> &
  ChannelResolverField<TEndpoint> &
  OnRemoteEventField<TEndpoint>;

export interface ApiHandlerOptions<
  TEndpoint extends CreateApiEndpointAny,
> extends MessagingHandlerOptions<TEndpoint> {
  endpoint: TEndpoint;
  handler: ApiHandlerFunction<TEndpoint>;
  /**
   * Pre-parse defaults. Runs BEFORE Zod validation. The returned patch is
   * merged over the raw request so missing required fields can be filled in
   * (validation catches anything still absent). The patch always wins — use
   * for server-authoritative values like resolving the active favorite's model.
   */
  requestDefaults?: RequestDefaultsFn<TEndpoint>;
  /**
   * Server-side field defaults for fields hidden from this platform.
   * Runs after validation, before the handler. Values from here take precedence
   * over any `serverDefault` declared on the definition field.
   * Keyed by request field name. Only fires if the field is absent in the validated data.
   */
  fieldDefaults?: Partial<
    Record<
      keyof TEndpoint["types"]["RequestOutput"] & string,
      (ctx: ServerDefaultContext) => Promise<WidgetData | undefined>
    >
  >;
}

export type GenericHandlerReturnType<TEndpoint extends CreateApiEndpointAny> =
  ((props: {
    data: TEndpoint["types"]["RequestOutput"];
    urlPathParams: TEndpoint["types"]["UrlVariablesOutput"];
    user?: InferJwtPayloadTypeFromRoles<TEndpoint["types"]["UserRoleValue"]>; // Optional: if provided, skip auth; if not, do auth
    locale: CountryLanguage;
    logger: EndpointLogger;
    platform: Platform;
    request?: NextRequest; // Optional NextRequest for Next.js platform
    cronTaskId?: string; // Cron task DB ID when executed by the task runner
    toolExecutionContext: ToolExecutionContext;
  }) => Promise<HandlerResponse<TEndpoint["types"]["ResponseOutput"]>>) & {
    /** Pre-parse defaults exposed so dispatchers (e.g. execute-tool remote dispatch)
     *  can apply them at the caller before shipping the call to a peer. */
    requestDefaults?: RequestDefaultsFn<CreateApiEndpointAny>;
    /** Server-side field-default resolvers, exposed so dispatchers (execute-tool
     *  remote dispatch) can pre-resolve caller-context defaults before sending
     *  the call to a peer that lacks the caller's skill/favorite context. The
     *  local execution path resolves these inside createGenericHandler; remote
     *  dispatch resolves them at the caller — same resolvers, same context,
     *  either way ("transport is invisible"). */
    fieldDefaults?: ApiHandlerOptions<TEndpoint>["fieldDefaults"];
  } & RealtimeHandlerFields<TEndpoint>;

/**
 * Base type for generic handlers when exact types are not known
 * Used for dynamic handler loading where specific types cannot be inferred
 *
 * This type represents the structural shape of a handler function without
 * constraining the specific types, allowing handlers with different specific
 * types to be stored together while maintaining type safety at the call site.
 */
export type GenericHandlerBase = GenericHandlerReturnType<CreateApiEndpointAny>;

class HandlerTimeoutError extends Error {}

function makeTimeoutRace<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(
      () =>
        reject(
          new HandlerTimeoutError(`Handler timeout after ${String(ms)}ms`),
        ),
      ms,
    );
    void promise.then(
      (v) => {
        clearTimeout(timer);
        return resolve(v);
      },
      (e: Error) => {
        clearTimeout(timer);
        return reject(e);
      },
    );
  });
}

/**
 * Node/Bun timers are objects with unref(). Taken as a parameter so the union
 * survives regardless of which setInterval overload the active lib picked.
 */
function unrefTimer(handle: number | { unref?: () => void }): void {
  if (typeof handle === "object") {
    handle.unref?.();
  }
}

async function noopReleaseHold(): Promise<void> {
  // No credit hold was acquired for this endpoint invocation.
}

export function createGenericHandler<T extends CreateApiEndpointAny>(
  options: ApiHandlerOptions<T>,
): GenericHandlerReturnType<T> {
  const { endpoint, handler, requestDefaults, fieldDefaults } = options;

  const genericHandler: GenericHandlerReturnType<T> = async (
    params,
  ): Promise<HandlerResponse<T["types"]["ResponseOutput"]>> => {
    const {
      data,
      urlPathParams,
      locale,
      logger,
      platform,
      request,
      cronTaskId,
      toolExecutionContext,
    } = params;
    // A provided user skips authentication, so it must be an OWN property:
    // destructuring a missing `user` reads Object.prototype.user, and one
    // polluting request would run every later request as that identity
    // (prod outage 2026-11-29).
    const providedUser = Object.hasOwn(params, "user")
      ? params.user
      : undefined;

    // For inline endpoints (`createEndpoint` from create.ts) this resolves to a
    // pass-through that returns the key unchanged - their copy IS the key.
    const { t } = endpoint.scopedTranslation.scopedT(locale);
    const { t: tCredits } = creditsScopedTranslation.scopedT(locale);

    // 0. A polluted Object.prototype can fill any optional field on any object
    // (identity, roles, request data). Fail closed until the renderer restarts.
    if (!checkPrototypeIntegrity(logger)) {
      return fail({
        message: sharedScopedTranslation
          .scopedT(locale)
          .t("errors.authenticationFailed"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }

    // 1. Authenticate user - call authRepository directly if user not provided
    let user: InferJwtPayloadTypeFromRoles<T["allowedRoles"]>;
    if (providedUser !== undefined) {
      const trusted = parseTrustedJwtPayload(providedUser);
      if (!trusted.ok) {
        logger.error("[Generic Handler] Refused malformed provided user", {
          routePath: `${endpoint.path.join("/")}/${endpoint.method}`,
          platform,
          reason: trusted.reason,
        });
        return withHttpFailureSource(
          logger,
          fail({
            message: sharedScopedTranslation
              .scopedT(locale)
              .t("errors.authenticationFailed"),
            errorType: ErrorResponseTypes.UNAUTHORIZED,
          }),
          "authentication",
        );
      }
      user = providedUser as InferJwtPayloadTypeFromRoles<T["allowedRoles"]>;
    } else {
      const { AuthRepository } = await import("../../identity/auth/repository");
      const authUser = await AuthRepository.getAuthMinimalUser(
        endpoint.allowedRoles,
        { platform, locale, request, jwtPayload: undefined },
        logger,
      );

      if (!authUser) {
        // `errorTypes.unauthorized` is the generic ErrorResponseTypes label and
        // renders param-free, so the specific cause gets its own key.
        return withHttpFailureSource(
          logger,
          fail({
            message: sharedScopedTranslation
              .scopedT(locale)
              .t("errors.authenticationFailed"),
            errorType: ErrorResponseTypes.UNAUTHORIZED,
          }),
          "authentication",
        );
      }

      user = authUser as InferJwtPayloadTypeFromRoles<T["allowedRoles"]>;
    }

    if (platform === Platform.NEXT_API && request) {
      setHttpRefusalIdentity(logger, {
        userId: user.isPublic ? null : user.id,
        leadId: user.leadId ?? null,
      });
    }

    // 2. Validate endpoint access (platform + permissions)
    const accessValidation = permissionsRegistry.validateEndpointAccess(
      endpoint,
      user,
      platform,
    );

    if (!accessValidation.allowed) {
      const denialCode = endpointAccessDenialCode(accessValidation.denial);
      logger.debug(`[Generic Handler] Endpoint access denied`, {
        routePath: `${endpoint.path.join("/")}/${endpoint.method}`,
        userId: user.isPublic ? "public" : user.id,
        reason: denialCode,
      });
      return withHttpFailureSource(
        logger,
        resolveEndpointAccessDenial(accessValidation.denial, locale),
        "endpoint-access",
        denialCode,
      );
    }

    // Audit trail for admin HTTP requests: admin GETs leave no DB row, so
    // without this an admin read (or a hijacked admin identity) is invisible.
    if (
      request &&
      !user.isPublic &&
      filterUserPermissionRoles(user.roles).includes(UserPermissionRole.ADMIN)
    ) {
      logger.info("[Audit] Admin request", {
        routePath: `${endpoint.path.join("/")}/${endpoint.method}`,
        userId: user.isPublic ? null : user.id,
        platform,
        ip:
          request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
          request.headers.get("x-real-ip")?.trim() ||
          null,
      });
    }

    // 3. Validate request data using request validator
    // Build a role- and platform-filtered schema so fields gated by `visibleFor`
    // or `hiddenForPlatforms` are stripped - schema-level security guarantee.
    const permissionRoles = filterUserPermissionRoles(user.roles);
    const roleFilteredRequestSchema = generateRoleFilteredRequestSchema(
      endpoint.fields,
      permissionRoles,
      platform,
      endpoint.requestSchema,
    );

    // 3a. Apply pre-parse requestDefaults — runs BEFORE validation so the patch
    // can fill in fields that would otherwise fail required-field checks. The patch
    // wins over whatever the caller provided (e.g. stale AI example values for
    // platform-hidden fields get replaced with server-resolved favorites/skill values).
    let resolvedData = data;
    if (requestDefaults) {
      const defaultsCtx: RequestDefaultsContext = {
        user,
        locale,
        platform,
        toolExecutionContext,
      };
      const patch = await requestDefaults(defaultsCtx, {
        requestData: data as Partial<T["types"]["RequestInput"]>,
        urlPathParams: urlPathParams as Partial<
          T["types"]["UrlVariablesInput"]
        >,
      });
      if (patch && Object.keys(patch).length > 0) {
        resolvedData = { ...data, ...patch } as typeof data;
        // Keep the parser's null prototype (see next-request-parser
        // detachPrototypes): Zod must never read a missing field from
        // Object.prototype.
        if (
          typeof data === "object" &&
          data !== null &&
          Object.getPrototypeOf(data) === null
        ) {
          Object.setPrototypeOf(resolvedData, null);
        }
      }
    }

    const validationResult = validateHandlerRequestData(
      {
        requestSchema: roleFilteredRequestSchema,
        requestUrlPathParamsSchema: endpoint.requestUrlPathParamsSchema,
      },
      {
        method: endpoint.method,
        requestData: resolvedData as z.input<typeof roleFilteredRequestSchema>,
        urlParameters: urlPathParams as z.input<
          typeof endpoint.requestUrlPathParamsSchema
        >,
        locale,
        endpointPath: `${endpoint.path.join("/")}/${endpoint.method}`,
      },
      logger,
      platform,
      endpoint,
    );

    if (!validationResult.success) {
      if (
        platform === Platform.AI &&
        validationResult.errorType.errorKey ===
          ErrorResponseTypes.VALIDATION_ERROR.errorKey
      ) {
        const [
          { toolSchemaSummary },
          { toolInputToJsonSchema },
          { generateInputSchema },
        ] = await Promise.all([
          import("../../platforms/ai/tool-arguments"),
          import("../../platforms/ai/tool-json-schema"),
          import("../../platforms/ai/tools-loader"),
        ]);
        const modelSchema = generateInputSchema(endpoint, permissionRoles);
        return fail({
          message: sharedScopedTranslation
            .scopedT(locale)
            .t("errors.invalidRequestDataDetail", {
              error: `${validationResult.message}. Expected input ${toolSchemaSummary(toolInputToJsonSchema(modelSchema))}`,
            }),
          errorType: validationResult.errorType,
        });
      }
      return validationResult;
    }

    // 3b. Apply field-level server defaults for hidden fields.
    // Route-provided fieldDefaults take precedence over definition-level serverDefault.
    const definitionDefaults = collectServerDefaults(
      endpoint.fields,
      permissionRoles,
      platform,
    );
    const mergedDefaults = { ...definitionDefaults, ...fieldDefaults };
    if (Object.keys(mergedDefaults).length > 0) {
      const reqData = validationResult.data.requestData as Record<
        string,
        string | number | boolean | null | undefined
      >;
      const defaultCtx: ServerDefaultContext = {
        user,
        locale,
        platform,
        toolExecutionContext,
      };
      for (const [key, resolver] of Object.entries(mergedDefaults)) {
        if (reqData[key] === undefined && resolver) {
          const resolved = await resolver(defaultCtx);
          if (resolved !== undefined) {
            reqData[key] = resolved as string | number | boolean | null;
          }
        }
      }
    }

    // 4. Credit-priced endpoints: reserve the endpoint price under the pool's
    // credit-hold lock up front so concurrent tool calls (e.g. parallel
    // web-search invocations) cannot race past the balance or eat into an
    // active turn's hold, and bill only after the handler succeeded. A failed
    // search or fetch (every provider down, timeout, thrown handler) releases
    // the hold in finally and never costs the caller credits.
    const endpointCredits =
      endpoint.credits && endpoint.credits > 0 ? endpoint.credits : 0;
    const feature = endpointCredits > 0 ? getPreferredToolName(endpoint) : "";
    let endpointHoldId: string | undefined;
    let releaseEndpointHold: (settled?: boolean) => Promise<void> =
      noopReleaseHold;
    if (endpointCredits > 0) {
      const { CREDIT_HOLD_KEEPALIVE_MS, CreditRepository } =
        await import("@/credits/repository");
      const { resolveToolChargeAttribution, toolChargeRequestSchema } =
        await import("@/credits/tool-charge-attribution");
      const chargeRequest = toolChargeRequestSchema.safeParse(
        validationResult.data.requestData,
      );
      const attribution = resolveToolChargeAttribution(
        feature,
        chargeRequest.data,
      );
      const reservation = await CreditRepository.reserveModelRequest(
        {
          user,
          model: attribution?.modelId,
          desired: endpointCredits,
          minimum: endpointCredits,
        },
        logger,
        tCredits,
        locale,
      );
      if (!reservation.success) {
        return withHttpFailureSource(logger, reservation, "credit-precheck");
      }

      if (!reservation.data.holdId) {
        const refusalMeta = {
          routePath: `${endpoint.path.join("/")}/${endpoint.method}`,
          userId: user.isPublic ? "public" : user.id,
          cost: endpointCredits,
          walletKind: user.isPublic ? "lead" : "account",
          checkStage: "credit-hold-precheck",
          spendableCredits: reservation.data.spendable,
          reservedCredits: reservation.data.reserved,
          availableCredits: reservation.data.available,
          activeHolderCount: reservation.data.activeHolderCount ?? 0,
          refusalDetail: {
            platform,
            hasCronTask: cronTaskId !== undefined,
            hasParentToolCall:
              toolExecutionContext?.callerToolCallId !== undefined,
            transport: request ? "http" : "in-process",
          },
        };
        const refusal = withHttpFailureSource(
          logger,
          fail({
            message: tCredits("errors.insufficientCredits", {
              cost: endpointCredits,
            }),
            errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
          }),
          "credit-precheck",
        );
        if (cronTaskId !== undefined) {
          logger.warn("Insufficient credits for endpoint", refusalMeta);
        } else {
          logger.info(OperationalOutcome.ENDPOINT_CREDIT_REFUSED, refusalMeta);
          if (
            httpCallerForLogger(logger)?.requestContext?.fetchSite ===
            "same-origin"
          ) {
            markHttpRefusalReported(refusal);
          }
        }
        return refusal;
      }

      const holdId = reservation.data.holdId;
      endpointHoldId = holdId;
      const keepAliveTimer = setInterval(() => {
        void CreditRepository.extendCreditHolds([holdId], logger);
      }, CREDIT_HOLD_KEEPALIVE_MS);
      unrefTimer(keepAliveTimer);
      let holdReleased = false;
      releaseEndpointHold = async (settled = false): Promise<void> => {
        if (holdReleased) {
          return;
        }
        holdReleased = true;
        clearInterval(keepAliveTimer);
        if (!settled) {
          await CreditRepository.releaseCreditHolds([holdId], logger);
        }
      };
    }

    /** Bills the endpoint's credit price; called only on a successful result. */
    const chargeEndpointCredits = async (): Promise<
      ResponseType<{ messageId: string | undefined; feature: string }>
    > => {
      const { creditPolicyReason } =
        await import("@/credits/anti-farming/reason");
      const { CreditRepository } = await import("@/credits/repository");
      // Ledger stores the endpoint's stable tool name; reports translate it
      // into the viewer's locale when shown (credits/feature-label.ts).
      const {
        resolveToolChargeAttribution,
        resolveToolChargeCost,
        toolChargeRequestSchema,
      } = await import("@/credits/tool-charge-attribution");
      const chargeRequest = toolChargeRequestSchema.safeParse(
        validationResult.data.requestData,
      );
      const attribution = resolveToolChargeAttribution(
        feature,
        chargeRequest.data,
      );
      const deductResult = await CreditRepository.deductCreditsForFeature(
        user,
        endpointCredits,
        feature,
        logger,
        tCredits,
        locale,
        attribution,
        resolveToolChargeCost(attribution, endpointCredits),
        endpointHoldId ? [endpointHoldId] : undefined,
      );
      if (!deductResult.success) {
        const failureMeta = {
          routePath: `${endpoint.path.join("/")}/${endpoint.method}`,
          userId: user.isPublic ? "public" : user.id,
          cost: endpointCredits,
          walletKind: user.isPublic ? "lead" : "account",
          chargeFeature: feature,
          chargeErrorKey: deductResult.errorType.errorKey,
          reason: deductResult.message,
        };
        if (deductResult.errorType.errorCode >= 500) {
          logger.error("Failed to deduct credits for endpoint", failureMeta);
        } else if (creditPolicyReason(deductResult.errorType.errorKey)) {
          logger.debug(
            "Credit deduction refused by policy for endpoint",
            failureMeta,
          );
        } else {
          logger.warn("Credit deduction refused for endpoint", failureMeta);
        }
        return withHttpFailureSource(logger, deductResult, "credit-settlement");
      }
      await releaseEndpointHold(true);
      return success({ messageId: deductResult.data.messageId, feature });
    };

    const effectiveTimeoutMs =
      endpoint.timeoutMs === 0
        ? null // explicit 0 = no timeout
        : (endpoint.timeoutMs ?? DEFAULT_ENDPOINT_TIMEOUT_MS);

    try {
      const handlerStartedAt = performance.now();
      const handlerPromise: Promise<
        HandlerResponse<T["types"]["ResponseOutput"]>
      > = Promise.resolve().then(() =>
        handler({
          data: validationResult.data
            .requestData as T["types"]["RequestOutput"],
          urlPathParams: validationResult.data
            .urlPathParams as T["types"]["UrlVariablesOutput"],
          user,
          t,
          locale: validationResult.data.locale,
          logger,
          request,
          platform,
          cronTaskId,
          toolExecutionContext,
        }),
      );

      const raced =
        effectiveTimeoutMs !== null
          ? makeTimeoutRace(handlerPromise, effectiveTimeoutMs)
          : handlerPromise;

      const result = await raced.catch((err: Error) => {
        const error = parseError(err);
        const timedOut = err instanceof HandlerTimeoutError;
        logger.error("[Generic Handler] Handler timed out or threw", {
          routePath: `${endpoint.path.join("/")}/${endpoint.method}`,
          timeoutMs: effectiveTimeoutMs,
          elapsedMs: Math.round(performance.now() - handlerStartedAt),
          failureStage: timedOut ? "deadline" : "handler",
          errorName: error.name,
          platform,
          error: error.message,
          refusalDetail: {
            timeoutSource:
              endpoint.timeoutMs === undefined ? "default" : "endpoint",
            requestAborted: request?.signal.aborted ?? null,
            toolAborted: toolExecutionContext?.abortSignal.aborted ?? null,
            hasCronTask: cronTaskId !== undefined,
            streamRunId: toolExecutionContext?.streamRunId ?? null,
          },
        });
        return withHttpFailureSource(
          logger,
          fail({
            message: sharedScopedTranslation
              .scopedT(validationResult.data.locale)
              .t("errorTypes.internal_error"),
            errorType: ErrorResponseTypes.INTERNAL_ERROR,
          }),
          timedOut ? "handler-deadline" : "handler-exception",
        );
      });

      // 5. File, streaming and content responses are delivered results: bill
      // them before handing them out.
      if (
        endpointCredits > 0 &&
        (isFileResponse(result) ||
          isStreamingResponse(result) ||
          isContentResponse(result))
      ) {
        const charge = await chargeEndpointCredits();
        if (!charge.success) {
          return charge;
        }
      }

      // 5a. Handle file responses - return immediately without email/SMS processing
      if (isFileResponse(result)) {
        logger.debug("File response detected - returning immediately");
        return result;
      }

      // 6. Handle streaming responses - return immediately without email/SMS processing
      if (isStreamingResponse(result)) {
        logger.debug("Streaming response detected - returning immediately");
        return result;
      }

      // 6b. Handle content responses - return immediately without email/SMS processing
      if (isContentResponse(result)) {
        logger.debug("Content response detected - returning immediately");
        return result;
      }

      // 7. Return errors without validation (errors are already validated)
      if (!result.success) {
        return withHttpFailureSource(logger, result, "handler-result");
      }

      // 7. Validate response data using request validator
      const responseValidation = validateResponseData<
        T["types"]["ResponseOutput"]
      >(
        result.data,
        endpoint.responseSchema,
        logger,
        locale,
        platform,
        `${endpoint.path.join("/")}/${endpoint.method}`,
      );

      if (!responseValidation.success) {
        return withHttpFailureSource(
          logger,
          responseValidation,
          "response-validation",
        );
      }

      // 7b. Bill a validated success (an error-shaped success is not billed).
      if (endpointCredits > 0 && !result.isErrorResponse) {
        const charge = await chargeEndpointCredits();
        if (!charge.success) {
          return charge;
        }
        if (charge.data.messageId) {
          const { reattributeSearchChargeFromResponse } =
            await import("@/credits/tool-charge-attribution");
          await reattributeSearchChargeFromResponse(
            charge.data.feature,
            charge.data.messageId,
            responseValidation.data,
            logger,
          );
        }
      }

      await runAfterHandlerMessaging<T>(
        options,
        {
          responseData: responseValidation.data as T["types"]["ResponseOutput"],
          urlPathParams: validationResult.data
            .urlPathParams as T["types"]["UrlVariablesOutput"],
          requestData: validationResult.data
            .requestData as T["types"]["RequestOutput"],
          t,
          locale: validationResult.data.locale,
          user,
        },
        logger,
      );

      // Preserve response metadata from the handler result
      return {
        success: true,
        data: responseValidation.data as T["types"]["ResponseOutput"],
        ...(result.isErrorResponse && { isErrorResponse: true as const }),
        ...(result.performance && { performance: result.performance }),
        ...(result.headers && { headers: result.headers }),
      };
    } finally {
      await releaseEndpointHold();
    }
  };

  if (requestDefaults) {
    genericHandler.requestDefaults =
      requestDefaults as RequestDefaultsFn<CreateApiEndpointAny>;
  }
  if (fieldDefaults) {
    genericHandler.fieldDefaults = fieldDefaults;
  }

  return genericHandler;
}
