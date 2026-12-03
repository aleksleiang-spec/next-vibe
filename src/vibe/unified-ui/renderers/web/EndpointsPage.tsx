/**
 * EndpointsPage Component
 * Wrapper component that handles endpoint logic, rendering, and UI layout
 */

"use client";

import { useQueryClient } from "@tanstack/react-query";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "next-vibe/ui/components/dialog";
import { Div } from "next-vibe/ui/components/div";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "next-vibe/ui/components/select";
import { P } from "next-vibe/ui/components/typography";
import {
  type ReactElement,
  type ReactNode,
  useContext,
  useMemo,
  useState,
} from "react";

import { endpointToUrlSegment } from "../../../core/core-utils/path";
import type { NavigationStackEntry } from "../../../core/definition/endpoint";
import type { CreateApiEndpointAny } from "../../../core/definition/endpoint-base";
import type { CountryLanguage } from "../../../core/i18n/core/config";
import type {
  ErrorResponseType,
  ResponseType,
} from "../../../core/route/response.schema";
import type { WidgetData } from "../../../core/utils/json";
import { resolveUiMeta } from "../../../help-tool/ui-meta";
import type { JwtPayloadType } from "../../../identity/auth/types";
import type { EndpointLogger } from "../../../logger/types";
import {
  isAgentPlatform,
  isCliPlatform,
  Platform,
} from "../../../platforms/platforms";
import { useObserveAdminRecordCompany } from "../../_shared/admin-record-company";
import { AdminRecordContext } from "../../_shared/admin-record-context";
import { cn } from "../../_shared/cn";
import {
  PickerProvider,
  usePickerCallback,
} from "../../_shared/picker-context";
import type {
  OptionsOptional,
  UseEndpointOptions,
  UseEndpointOptionsBase,
} from "../../hooks/endpoint-types";
import { scopedTranslation } from "../../hooks/i18n";
import type { ApiMutationOptions } from "../../hooks/types";
import { useEndpoint } from "../../hooks/use-endpoint";
import {
  NavigationStackProvider,
  useNavigationStack,
} from "../../hooks/use-navigation-stack";
import { endpointTemplates } from "../../templates/registry";
import {
  needsEndpointArgument,
  readLegacyQueueFacts,
} from "../../templates/states/legacy-facts";
import {
  readCollectionFacts,
  readSenseFreshness,
  resolveToolPageState,
} from "../../templates/states/model";
import { ToolPageStateView } from "../../templates/states/view";
import { EndpointRenderer, type SubmitButtonConfig } from "./EndpointRenderer";

interface ToolEndpointTemplateProps {
  endpoint: CreateApiEndpointAny;
  locale: CountryLanguage;
  response?: ResponseType<WidgetData>;
  data: WidgetData;
  pathParams: WidgetData;
  initialRequest: WidgetData;
  values: WidgetData;
  read?: ReturnType<typeof useEndpoint>["read"];
  admin: NonNullable<React.ContextType<typeof AdminRecordContext>>;
  children: ReactNode;
}

function EndpointPageContent({
  template,
  children,
}: {
  template?: Omit<ToolEndpointTemplateProps, "children">;
  children: ReactNode;
}): React.JSX.Element {
  return template ? (
    <ToolEndpointTemplate {...template}>{children}</ToolEndpointTemplate>
  ) : (
    <>{children}</>
  );
}

function ToolEndpointTemplate({
  endpoint,
  locale,
  response,
  data,
  pathParams,
  initialRequest,
  values,
  read,
  admin,
  children,
}: ToolEndpointTemplateProps): React.JSX.Element {
  const queryClient = useQueryClient();
  const pickerMode = usePickerCallback() !== undefined;
  const ui = resolveUiMeta(endpoint);
  const Template = endpointTemplates[ui.kind];
  const readFailed = read?.status === "error";
  const showCache =
    readFailed && read.isCachedData && response?.success === true;
  const cachedAt =
    showCache && "cacheKey" in read && typeof read.cacheKey === "string"
      ? queryClient.getQueryState([read.cacheKey])?.dataUpdatedAt
      : undefined;
  const currentData =
    read && response?.success === true && !read.isLoadingFresh;
  const empty =
    currentData && !read.isFetching
      ? (readLegacyQueueFacts(endpoint.path, initialRequest, data) ??
        (ui.kind === "collection" ? readCollectionFacts(data) : undefined))
      : undefined;
  const state = resolveToolPageState({
    response,
    missingArgument:
      response?.success !== true &&
      needsEndpointArgument(endpoint, pathParams, values),
    pending:
      read?.isFetching && (read.isLoadingFresh || response?.success !== true),
    allowReadRetry: read !== undefined,
    readFailed,
    hasCachedData: showCache,
    cachedAt: cachedAt || undefined,
    empty,
    sources: currentData ? readSenseFreshness(data) : [],
  });
  const actions = {
    back: { label: admin.browseLabel, onClick: admin.browse },
    retry: read ? (): void => void read.refetch() : undefined,
  };
  if (state.kind === "unavailable") {
    return (
      <ToolPageStateView
        state={state}
        kind={ui.kind}
        title=""
        locale={locale}
        actions={actions}
      />
    );
  }
  return (
    <Template
      endpoint={endpoint}
      ui={ui}
      locale={locale}
      state={state}
      actions={actions}
      data={read?.isLoadingFresh ? undefined : data}
      pickerMode={pickerMode}
    >
      {children}
    </Template>
  );
}

/**
 * Extracts mutation options from an endpoint, stripping onSuccess
 * (navigation stack handles its own onSuccess logic).
 * Returns ApiMutationOptions<unknown, unknown, unknown> to avoid type narrowing issues
 * when accessing options through the erased CreateApiEndpointAny generic.
 */
function extractMutationOptions(
  endpoint: CreateApiEndpointAny,
): ApiMutationOptions<WidgetData, WidgetData, WidgetData> | undefined {
  const opts = endpoint.options?.mutationOptions as
    | ApiMutationOptions<WidgetData, WidgetData, WidgetData>
    | undefined;
  if (!opts) {
    return undefined;
  }
  const { onError, invalidateQueries } = opts;
  if (!onError && !invalidateQueries) {
    return undefined;
  }
  return { onError, invalidateQueries };
}

interface EndpointsPagePropsBase<
  T extends {
    GET?: CreateApiEndpointAny;
    POST?: CreateApiEndpointAny;
    PUT?: CreateApiEndpointAny;
    PATCH?: CreateApiEndpointAny;
    DELETE?: CreateApiEndpointAny;
  },
> {
  /** Endpoint definitions (supports GET, POST, PUT, PATCH, DELETE) */
  endpoint: T;
  /** Eager root widget for the base endpoint, rendered inside its form and widget context. */
  widget?: ReactElement;
  /**
   * Optional pre-created endpoint instance from a parent's useEndpoint call.
   * When provided, EndpointsPage skips its own useEndpoint call and uses this
   * instance instead - the parent owns the query key, data, and side effects.
   * useEndpoint is still called internally (no conditional hooks) but its result
   * is discarded in favour of this instance.
   */
  endpointInstance?: ReturnType<typeof useEndpoint>;
  /** Locale for translations */
  locale: CountryLanguage;
  /** Optional description to show above the endpoint (usually not needed - comes from endpoint.description) */
  description?: string;
  /** Submit button configuration (backward compatibility - prefer using endpoint definition) */
  submitButton?: SubmitButtonConfig<string>;
  /** Enable debug logging (if not provided, reads from endpoint.debug) */
  debug?: boolean;
  /** Custom className for outer wrapper */
  className?: string;
  /** User object for permission checks */
  user: JwtPayloadType;
  /** Internal: Disable finalNavigation stack rendering (used for stacked instances) */
  _disableNavigationStack?: boolean;
  /** Force which endpoint method to render when multiple are present (e.g., both GET and PATCH) */
  forceMethod?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  /**
   * Web pages: sync the widget navigation stack with the URL and browser
   * history (`?view=<alias>&...`), so Back/Forward, refresh and deep links
   * work for inline views, and plain pushes to endpoints that have their own
   * page open that page. Only for the page's main EndpointsPage, never for
   * embedded or modal ones. Ignored on CLI/MCP/native and when nested.
   */
  urlNavigation?: boolean;
  /** Optional finalNavigation overrides (e.g., to override pop behavior in modals) */
  navigationOverride?: Partial<ReturnType<typeof useNavigationStack>>;
  /**
   * When true, renders the endpoint fields in read-only display mode.
   * No form submission, no network calls.
   */
  disabled?: boolean;
  /**
   * When true, renders only response fields (for CLI/MCP result-formatter mode).
   * Passed through to EndpointRenderer.
   */
  responseOnly?: boolean;
  /**
   * Platform override. When provided, passed to EndpointRenderer.
   */
  platform: Platform;
  /**
   * Logger for all endpoint calls. Required so CLI/MCP contexts without a
   * LoggerProvider work the same as web.
   */
  logger: EndpointLogger;
}

/**
 * Props for EndpointsPage component.
 * `endpointOptions` is required when the endpoint has URL path params or cache-key fields;
 * optional (and may be omitted) when nothing is required.
 */
type EndpointsPageProps<
  T extends {
    GET?: CreateApiEndpointAny;
    POST?: CreateApiEndpointAny;
    PUT?: CreateApiEndpointAny;
    PATCH?: CreateApiEndpointAny;
    DELETE?: CreateApiEndpointAny;
  },
> = EndpointsPagePropsBase<T> & {
  [
    K in "endpointOptions" as OptionsOptional<T> extends true ? never : K
  ]: UseEndpointOptions<T>;
} & {
  [
    K in "endpointOptions" as OptionsOptional<T> extends true ? K : never
  ]?: UseEndpointOptions<T>;
};

/**
 * Internal EndpointsPage Component (wrapped by provider)
 *
 * A complete page wrapper that handles:
 * - Endpoint hook logic (useEndpoint)
 * - Card layout with header and content
 * - Title with optional counts
 * - Submit button in header (if configured)
 * - EndpointRenderer for form and response display
 */
// Internal props type - erases the conditional endpointOptions requirement for use inside the component
type EndpointsPagePropsInternal<
  T extends {
    GET?: CreateApiEndpointAny;
    POST?: CreateApiEndpointAny;
    PUT?: CreateApiEndpointAny;
    PATCH?: CreateApiEndpointAny;
    DELETE?: CreateApiEndpointAny;
  },
> = EndpointsPagePropsBase<T> & {
  endpointOptions?: UseEndpointOptionsBase<T>;
  endpointInstance?: ReturnType<typeof useEndpoint>;
};

function EndpointsPageInternal<
  T extends {
    GET?: CreateApiEndpointAny;
    POST?: CreateApiEndpointAny;
    PUT?: CreateApiEndpointAny;
    PATCH?: CreateApiEndpointAny;
    DELETE?: CreateApiEndpointAny;
  },
>({
  endpoint,
  widget,
  locale,
  description,
  endpointOptions,
  endpointInstance: providedEndpointInstance,
  submitButton,
  debug,
  className,
  user,
  _disableNavigationStack = false,
  forceMethod,
  navigationOverride: navigationOverrideRaw,
  disabled,
  responseOnly,
  platform,
  logger,
}: EndpointsPagePropsInternal<T>): React.JSX.Element {
  // Check finalNavigation stack to render stacked endpoints (only for base layer)
  const navigation = useNavigationStack();
  const admin = useContext(AdminRecordContext);

  // Extract stable Zustand refs directly - these are stable function/array references
  // that only change when the store actually changes (push/pop), not on every render.
  const navigationPop = navigation.pop;
  const navigationReplace = navigation.replace;
  const navigationStack = navigation.stack;
  const navigationIsPushPending = navigation.isPushPending;

  // Apply navigationOverride if provided.
  // IMPORTANT: navigation is a new plain object every render (useNavigationStack returns
  // { push, replace, pop, stack, canGoBack, current } inline). We must NOT put `navigation`
  // in the dep array or the body - use only the stable extracted refs so the memoized
  // object reference stays stable across renders when nothing actually changed.
  const navigationPush = navigation.push;
  const navigationCanGoBack = navigation.canGoBack;
  const navigationCurrent = navigation.current;
  const finalNavigation = useMemo(() => {
    const base = {
      push: navigationPush,
      replace: navigationReplace,
      pop: navigationPop,
      stack: navigationStack,
      canGoBack: navigationCanGoBack,
      current: navigationCurrent,
      isPushPending: navigationIsPushPending,
    };
    if (!navigationOverrideRaw) {
      return base;
    }
    const overridePush = navigationOverrideRaw.push;
    const wrappedPush = overridePush
      ? <TEndpoint extends CreateApiEndpointAny>(
          ep: TEndpoint,
          options?: Parameters<typeof navigationPush>[1],
        ): void => {
          overridePush(ep, options, navigationPush);
        }
      : navigationPush;
    return {
      ...base,
      ...navigationOverrideRaw,
      push: wrappedPush,
    } as ReturnType<typeof useNavigationStack>;
  }, [
    navigationOverrideRaw,
    navigationStack,
    navigationPush,
    navigationReplace,
    navigationPop,
    navigationCanGoBack,
    navigationCurrent,
    navigationIsPushPending,
  ]);
  // Determine which endpoint to use for base layer
  // If forceMethod is provided, use that; otherwise use default priority
  const forcedEndpoint = forceMethod ? endpoint[forceMethod] : undefined;

  const isGetEndpoint = forcedEndpoint ? forceMethod === "GET" : !!endpoint.GET;
  const isMutationEndpoint = forcedEndpoint
    ? forceMethod === "POST" || forceMethod === "PUT" || forceMethod === "PATCH"
    : !!(endpoint.POST ?? endpoint.PUT ?? endpoint.PATCH) && !endpoint.GET;
  const isDeleteEndpoint = forcedEndpoint
    ? forceMethod === "DELETE"
    : !!endpoint.DELETE &&
      !endpoint.GET &&
      !endpoint.POST &&
      !endpoint.PUT &&
      !endpoint.PATCH;

  // Get the active endpoint definition for rendering response data
  // Priority: Forced method > GET (for response rendering) > POST/PUT/PATCH (for form) > DELETE
  const activeEndpoint =
    forcedEndpoint ??
    endpoint.GET ??
    endpoint.POST ??
    endpoint.PUT ??
    endpoint.PATCH ??
    endpoint.DELETE;

  // Read configuration from endpoint definition with fallbacks

  // Use finalNavigation (override-aware) for mutation success handlers.
  // Raw Zustand refs (navigationPop, etc.) would bypass the URL-synced override.
  const finalNavigationPop = finalNavigation.pop;
  const finalNavigationReplace = finalNavigation.replace;
  const finalNavigationStack = finalNavigation.stack;

  // Build mutation options with onSuccess callback for finalNavigation
  const mutationOptionsWithNav = useMemo(() => {
    // Only work with caller's options - don't merge with endpoint options here
    // (useEndpointCreate will do that merge)
    const callerMutationOptions = endpointOptions?.create?.mutationOptions;

    // For POST/PUT endpoints, wrap to add navigation AFTER onSuccess
    if (isMutationEndpoint && (endpoint.POST ?? endpoint.PUT)) {
      const callerOnSuccess = callerMutationOptions?.onSuccess as
        | ApiMutationOptions<WidgetData, WidgetData, WidgetData>["onSuccess"]
        | undefined;

      return {
        ...callerMutationOptions,
        onSuccess: async ({
          responseData,
          requestData,
          pathParams,
          logger: callLogger,
          user: callUser,
          locale: callLocale,
        }: Parameters<
          NonNullable<
            ApiMutationOptions<WidgetData, WidgetData, WidgetData>["onSuccess"]
          >
        >[0]): Promise<void | ErrorResponseType> => {
          // Call caller's onSuccess if it exists
          const result = await callerOnSuccess?.({
            responseData,
            requestData,
            pathParams,
            logger: callLogger,
            user: callUser,
            locale: callLocale,
          });

          if (result) {
            return result;
          }

          // Handle navigation pop or replace
          const currentEntry =
            finalNavigationStack[finalNavigationStack.length - 1];
          const popCount = currentEntry?.popNavigationOnSuccess;
          const replaceConfig = currentEntry?.replaceOnSuccess;
          const successCallback = currentEntry?.onSuccessCallback;

          if (replaceConfig) {
            const urlPathParams = replaceConfig.getUrlPathParams
              ? replaceConfig.getUrlPathParams(responseData)
              : undefined;
            finalNavigationReplace(replaceConfig.endpoint, {
              urlPathParams,
              prefillFromGet: replaceConfig.prefillFromGet,
              getEndpoint: replaceConfig.prefillFromGet
                ? replaceConfig.getEndpoint
                : undefined,
            });
          } else if (popCount && popCount > 0) {
            for (let i = 0; i < popCount; i++) {
              finalNavigationPop();
            }
            successCallback?.();
          }
        },
      };
    }

    return callerMutationOptions;
  }, [
    isMutationEndpoint,
    endpoint.POST,
    endpoint.PUT,
    endpointOptions?.create?.mutationOptions,
    finalNavigationPop,
    finalNavigationReplace,
    finalNavigationStack,
  ]);

  // Create wrapped PATCH mutation options with finalNavigation handling
  const patchMutationOptionsWithNav = useMemo(() => {
    const patchEndpoint = endpoint.PATCH;
    const existingPatchOptions = endpointOptions?.update?.mutationOptions as
      | ApiMutationOptions<WidgetData, WidgetData, WidgetData>
      | undefined;

    if (!patchEndpoint) {
      return existingPatchOptions;
    }

    return {
      ...existingPatchOptions,
      onSuccess: async ({
        responseData,
        requestData,
        pathParams,
        logger: callLogger,
        user: callUser,
        locale: callLocale,
      }: Parameters<
        NonNullable<
          ApiMutationOptions<WidgetData, WidgetData, WidgetData>["onSuccess"]
        >
      >[0]): Promise<void | ErrorResponseType> => {
        // Call existing onSuccess first
        if (existingPatchOptions?.onSuccess) {
          const result = await existingPatchOptions.onSuccess({
            responseData,
            requestData,
            pathParams,
            logger: callLogger,
            user: callUser,
            locale: callLocale,
          });
          if (result) {
            return result;
          }
        }

        // Handle popNavigationOnSuccess or replaceOnSuccess from finalNavigation entry
        const currentEntry =
          finalNavigationStack[finalNavigationStack.length - 1];
        const popCount = currentEntry?.popNavigationOnSuccess;
        const replaceConfig = currentEntry?.replaceOnSuccess;
        const successCallback = currentEntry?.onSuccessCallback;

        if (replaceConfig) {
          const urlPathParams = replaceConfig.getUrlPathParams
            ? replaceConfig.getUrlPathParams(responseData)
            : undefined;
          finalNavigationReplace(replaceConfig.endpoint, {
            urlPathParams,
            prefillFromGet: replaceConfig.prefillFromGet,
            getEndpoint: replaceConfig.prefillFromGet
              ? replaceConfig.getEndpoint
              : undefined,
          });
        } else if (popCount && popCount > 0) {
          for (let i = 0; i < popCount; i++) {
            finalNavigationPop();
          }
          successCallback?.();
        }
      },
    };
  }, [
    endpoint.PATCH,
    endpointOptions?.update?.mutationOptions,
    finalNavigationPop,
    finalNavigationReplace,
    finalNavigationStack,
  ]);

  // Create wrapped DELETE mutation options with finalNavigation handling
  const deleteMutationOptionsWithNav = useMemo(() => {
    const deleteEndpoint = endpoint.DELETE;
    const existingDeleteOptions = endpointOptions?.delete?.mutationOptions as
      | ApiMutationOptions<WidgetData, WidgetData, WidgetData>
      | undefined;

    if (!deleteEndpoint) {
      return existingDeleteOptions;
    }

    return {
      ...existingDeleteOptions,
      onSuccess: async ({
        responseData,
        requestData,
        pathParams,
        logger: callLogger,
        user: callUser,
        locale: callLocale,
      }: Parameters<
        NonNullable<
          ApiMutationOptions<WidgetData, WidgetData, WidgetData>["onSuccess"]
        >
      >[0]): Promise<void | ErrorResponseType> => {
        // Call existing onSuccess first
        if (existingDeleteOptions?.onSuccess) {
          const result = await existingDeleteOptions.onSuccess({
            responseData,
            requestData,
            pathParams,
            logger: callLogger,
            user: callUser,
            locale: callLocale,
          });
          if (result) {
            return result;
          }
        }

        // Handle popNavigationOnSuccess or replaceOnSuccess from finalNavigation entry
        const currentEntry =
          finalNavigationStack[finalNavigationStack.length - 1];
        const popCount = currentEntry?.popNavigationOnSuccess;
        const replaceConfig = currentEntry?.replaceOnSuccess;
        const successCallback = currentEntry?.onSuccessCallback;

        if (replaceConfig) {
          const urlPathParams = replaceConfig.getUrlPathParams
            ? replaceConfig.getUrlPathParams(responseData)
            : undefined;
          finalNavigationReplace(replaceConfig.endpoint, {
            urlPathParams,
            prefillFromGet: replaceConfig.prefillFromGet,
            getEndpoint: replaceConfig.prefillFromGet
              ? replaceConfig.getEndpoint
              : undefined,
          });
        } else if (popCount && popCount > 0) {
          for (let i = 0; i < popCount; i++) {
            finalNavigationPop();
          }
          successCallback?.();
        }
      },
    };
  }, [
    endpoint.DELETE,
    endpointOptions?.delete?.mutationOptions,
    finalNavigationPop,
    finalNavigationReplace,
    finalNavigationStack,
  ]);

  // Merge finalNavigation-aware mutation options and endpoint's built-in options.
  // Default subscribeToEvents on for event-bearing GETs. A caller may disable
  // it for offline data. If a parent already owns the subscription through
  // endpointInstance, keep our render-only hook from applying events twice.
  const finalEndpointOptions = useMemo((): UseEndpointOptionsBase<T> => {
    const getEndpointDef = endpoint.GET;
    const hasEvents =
      getEndpointDef &&
      "events" in getEndpointDef &&
      getEndpointDef.events &&
      Object.keys(getEndpointDef.events).length > 0;

    const baseOptions: UseEndpointOptionsBase<T> = {
      ...endpointOptions,
      ...(providedEndpointInstance
        ? { subscribeToEvents: false }
        : hasEvents && endpointOptions?.subscribeToEvents === undefined
          ? { subscribeToEvents: true }
          : {}),
    };

    if (
      !mutationOptionsWithNav &&
      !patchMutationOptionsWithNav &&
      !deleteMutationOptionsWithNav
    ) {
      return baseOptions;
    }

    const result: UseEndpointOptionsBase<T> = { ...baseOptions };

    if (mutationOptionsWithNav) {
      result.create = {
        ...endpointOptions?.create,
        ...baseOptions.create,
        mutationOptions: mutationOptionsWithNav,
      } as typeof result.create;
    }

    if (patchMutationOptionsWithNav) {
      result.update = {
        ...endpointOptions?.update,
        ...baseOptions.update,
        mutationOptions: patchMutationOptionsWithNav,
      } as typeof result.update;
    }

    if (deleteMutationOptionsWithNav) {
      result.delete = {
        ...endpointOptions?.delete,
        ...baseOptions.delete,
        mutationOptions: deleteMutationOptionsWithNav,
      } as typeof result.delete;
    }

    return result;
  }, [
    endpoint.GET,
    endpointOptions,
    providedEndpointInstance,
    mutationOptionsWithNav,
    patchMutationOptionsWithNav,
    deleteMutationOptionsWithNav,
  ]);

  const ownEndpointState = useEndpoint(
    endpoint,
    finalEndpointOptions as UseEndpointOptions<T>,
    logger,
    user,
  );
  const endpointState = (providedEndpointInstance ??
    ownEndpointState) as ReturnType<typeof useEndpoint>;

  // Extract response and data based on endpoint type
  let response;
  let responseData: WidgetData | undefined;
  let isLoading = false;

  if (isGetEndpoint && endpointState.read) {
    const read = endpointState.read;
    response = read.response;
    responseData =
      read.response?.success === true ? read.response.data : undefined;
    isLoading = read.isLoading;
  } else if (
    isMutationEndpoint &&
    (endpointState.create || endpointState.update)
  ) {
    const operation = endpointState.update ?? endpointState.create;
    if (operation) {
      response = operation.response;
      // When disabled (display-only) and no mutation has been fired,
      // seed response from autoPrefillData so useWidgetValue() works.
      // Mirrors how GET endpoints use initialData to seed the response.
      if (!response && disabled) {
        const prefillData = (endpointOptions?.update?.autoPrefillData ??
          endpointOptions?.create?.autoPrefillData) as WidgetData | undefined;
        if (prefillData) {
          response = { success: true, data: prefillData } as typeof response;
        }
      }
      responseData = response?.success === true ? response.data : undefined;
      isLoading = operation.isSubmitting;
    }

    // CRITICAL: For mutations with prefillFromGet (GET + PATCH/PUT), use GET data for prefilling
    // The mutation response data is for showing success/error, not for prefilling the form
    if (endpointState.read) {
      const readResponse = endpointState.read.response;
      const readData =
        readResponse?.success === true ? readResponse.data : undefined;
      if (readData) {
        responseData = readData;
        // Use GET response as fallback only before any mutation has fired.
        // Once a mutation runs, its response (success or error) takes priority
        // so FormAlertWidget and AlertWidget reflect the actual mutation outcome.
        if (!response) {
          response = readResponse;
        }
      }
    }
  } else if (isDeleteEndpoint && endpointState.delete) {
    const deleteOp = endpointState.delete;
    response = deleteOp.response;
    responseData =
      deleteOp.response?.success === true ? deleteOp.response.data : undefined;
    isLoading = deleteOp.isSubmitting;
  }

  useObserveAdminRecordCompany(
    activeEndpoint,
    endpointOptions?.read?.urlPathParams,
    !disabled &&
      !responseOnly &&
      isGetEndpoint &&
      !endpointState.read?.isLoadingFresh &&
      !endpointState.read?.error
      ? responseData
      : undefined,
  );

  // Build endpoint mutations for context - memoized so WidgetContextProvider
  // does not broadcast a new context object on unrelated parent re-renders.
  const endpointMutations = useMemo(
    () => ({
      create: endpointState.create
        ? {
            submit: async (): Promise<void> => {
              await endpointState.create?.onSubmit();
            },
            isSubmitting: endpointState.create.isSubmitting,
          }
        : undefined,
      update: endpointState.update
        ? {
            submit: async (data: Record<string, WidgetData>): Promise<void> => {
              await endpointState.update?.submit(data as never);
              if (endpointState.read) {
                await endpointState.read.refetch();
              }
            },
            isSubmitting: endpointState.update.isSubmitting,
          }
        : undefined,
      delete: endpointState.delete
        ? {
            submit: async (): Promise<void> => {
              await endpointState.delete?.submit();
              if (endpointState.read) {
                await endpointState.read.refetch();
              }
            },
            isSubmitting: endpointState.delete.isSubmitting,
          }
        : undefined,
      read: endpointState.read
        ? {
            refetch: async (): Promise<void> => {
              await endpointState.read?.refetch();
            },
            refetchResult: endpointState.read.refetch,
            remove: (): void => {
              endpointState.read?.remove();
            },
            isLoading: endpointState.read.isLoading,
            isLoadingFresh: endpointState.read.isLoadingFresh,
            isFetching: endpointState.read.isFetching,
          }
        : undefined,
    }),
    [
      endpointState.create,
      endpointState.update,
      endpointState.delete,
      endpointState.read,
    ],
  );

  // Modal state tracking
  const [modalOpenState, setModalOpenState] = useState<Record<number, boolean>>(
    {},
  );

  // Check if top entry is a modal
  const topEntry = finalNavigation.stack[finalNavigation.stack.length - 1];
  const topIsModal = topEntry?.renderInModal ?? false;

  // Base layer is visible when:
  // - Disabled (read-only display mode), OR
  // - Stack is disabled, OR
  // - Stack is empty, OR
  // - Stack has ONLY a modal (base is the background for that modal), OR
  // - A push/replace is pending (widget preloading — keep old view while loading)
  const isBaseVisible =
    disabled ||
    _disableNavigationStack ||
    finalNavigation.stack.length === 0 ||
    (finalNavigation.stack.length === 1 && topIsModal) ||
    navigationIsPushPending;

  // The base layer mounts the first time it is visible and then stays mounted
  // (hidden) to preserve its state under stacked entries. A page that opens
  // straight onto a stack entry (a tool URL restored on load) never renders a
  // hidden second copy of the same form: duplicate labels and ids broke
  // accessible names and strict locators.
  const [baseMounted, setBaseMounted] = useState(isBaseVisible);
  if (isBaseVisible && !baseMounted) {
    setBaseMounted(true);
  }

  let templateProps: Omit<ToolEndpointTemplateProps, "children"> | undefined;
  if (
    activeEndpoint &&
    admin &&
    platform === Platform.NEXT_PAGE &&
    !user.isPublic &&
    !disabled &&
    !responseOnly
  ) {
    const read = isGetEndpoint ? endpointState.read : undefined;
    const operation =
      endpointState.update ?? endpointState.create ?? endpointState.delete;
    const pathParams = isGetEndpoint
      ? finalEndpointOptions.read?.urlPathParams
      : (
          finalEndpointOptions.update ??
          finalEndpointOptions.create ??
          finalEndpointOptions.delete
        )?.urlPathParams;
    templateProps = {
      endpoint: activeEndpoint,
      locale,
      response,
      data: responseData,
      pathParams,
      initialRequest: finalEndpointOptions.read?.initialState,
      values: (read ?? operation)?.form.getValues(),
      read,
      admin,
    };
  }

  return (
    <>
      {/* Base endpoint layer - mounted once shown, kept to preserve state */}
      <Div className={cn(className, !isBaseVisible && "hidden")}>
        {description && (
          <Div className="mb-6">
            <P className="text-gray-600 dark:text-gray-400">{description}</P>
          </Div>
        )}

        {activeEndpoint && baseMounted && (
          <EndpointPageContent template={templateProps}>
            {disabled && (
              <EndpointRenderer
                endpoint={activeEndpoint}
                widget={widget}
                locale={locale}
                isSubmitting={false}
                data={
                  responseData ??
                  (finalEndpointOptions.create?.autoPrefillData as
                    | WidgetData
                    | undefined) ??
                  (finalEndpointOptions.update?.autoPrefillData as
                    | WidgetData
                    | undefined)
                }
                className={className}
                response={response}
                endpointMutations={endpointMutations}
                logger={logger}
                user={user}
                disabled={true}
                responseOnly={responseOnly}
                platform={platform}
                navigationOverride={finalNavigation}
              />
            )}
            {!disabled && isGetEndpoint && endpointState.read && (
              <EndpointRenderer
                endpoint={activeEndpoint}
                widget={widget}
                form={endpointState.create?.form ?? endpointState.read.form}
                onSubmit={
                  endpointState.create
                    ? (): void => {
                        void endpointState.create?.onSubmit();
                      }
                    : (): void => {
                        void endpointState.read?.submitForm();
                      }
                }
                locale={locale}
                isSubmitting={endpointState.create?.isSubmitting ?? isLoading}
                data={responseData}
                className={className}
                submitButton={submitButton}
                response={response}
                endpointMutations={endpointMutations}
                logger={logger}
                user={user}
                responseOnly={responseOnly}
                platform={platform}
                navigationOverride={finalNavigation}
              />
            )}
            {!disabled &&
              isMutationEndpoint &&
              (endpointState.create || endpointState.update) && (
                <EndpointRenderer
                  endpoint={activeEndpoint}
                  widget={widget}
                  form={
                    endpointState.update?.form ?? endpointState.create?.form
                  }
                  onSubmit={(): void => {
                    if (endpointState.update) {
                      void endpointState.update.submit(
                        endpointState.update.form.getValues(),
                      );
                    } else {
                      void endpointState.create?.onSubmit();
                    }
                  }}
                  locale={locale}
                  isSubmitting={endpointState.update?.isSubmitting ?? isLoading}
                  data={responseData}
                  className={className}
                  submitButton={submitButton}
                  response={response}
                  endpointMutations={endpointMutations}
                  logger={logger}
                  user={user}
                  responseOnly={responseOnly}
                  platform={platform}
                  navigationOverride={finalNavigation}
                />
              )}
            {!disabled && isDeleteEndpoint && endpointState.delete && (
              <EndpointRenderer
                endpoint={activeEndpoint}
                widget={widget}
                form={endpointState.delete.form}
                onSubmit={(): void => {
                  void endpointState.delete?.submitForm();
                }}
                locale={locale}
                isSubmitting={isLoading}
                data={responseData}
                submitButton={submitButton}
                response={response}
                endpointMutations={endpointMutations}
                logger={logger}
                user={user}
                responseOnly={responseOnly}
                platform={platform}
                navigationOverride={finalNavigation}
              />
            )}
          </EndpointPageContent>
        )}
      </Div>

      {/* Stacked endpoint layers - each mounted to preserve state */}
      {/* Only render finalNavigation stack for base layer (not for stacked instances, not for disabled) */}
      {!disabled &&
        !_disableNavigationStack &&
        finalNavigation.stack.map((entry, index) => (
          <StackEntryLayer
            key={`nav-${entry.timestamp}-${index}`}
            entry={entry}
            index={index}
            className={className}
            submitButton={submitButton}
            debug={debug}
            user={user}
            locale={locale}
            platform={platform}
            modalOpenState={modalOpenState}
            setModalOpenState={setModalOpenState}
            finalNavigation={finalNavigation}
            logger={logger}
          />
        ))}
    </>
  );
}

/**
 * EndpointsPageInternal wrapped with NavigationStackProvider
 * This is the main export that should be used
 */
export function EndpointsPage<
  T extends {
    GET?: CreateApiEndpointAny;
    POST?: CreateApiEndpointAny;
    PUT?: CreateApiEndpointAny;
    PATCH?: CreateApiEndpointAny;
    DELETE?: CreateApiEndpointAny;
  },
>(props: EndpointsPageProps<T>): React.JSX.Element {
  const internalProps = props as EndpointsPagePropsInternal<T>;
  const { urlNavigation, endpoint, forceMethod, locale, platform } =
    internalProps;
  const baseEndpoint =
    (forceMethod ? endpoint[forceMethod] : undefined) ??
    endpoint.GET ??
    endpoint.POST ??
    endpoint.PUT ??
    endpoint.PATCH ??
    endpoint.DELETE;
  const urlSync = useMemo(
    () =>
      urlNavigation &&
      baseEndpoint &&
      !isCliPlatform(platform) &&
      !isAgentPlatform(platform)
        ? { owner: endpointToUrlSegment(baseEndpoint), locale }
        : undefined,
    [urlNavigation, baseEndpoint, platform, locale],
  );
  return (
    <NavigationStackProvider urlSync={urlSync}>
      <EndpointsPageInternal {...internalProps} />
    </NavigationStackProvider>
  );
}

EndpointsPage.displayName = "EndpointsPage";

/**
 * Helper component to render content either as a hidden div or in a Dialog modal.
 * Uses next-vibe-ui Dialog for modal rendering (web: Radix portal + focus trap,
 * CLI: Ink border + focus scope + Esc handling).
 */
function StackEntryRenderer({
  entry,
  locale,
  platform,
  isModal,
  isVisible,
  className,
  children,
  modalOpenState,
  setModalOpenState,
  finalNavigation,
}: {
  entry: NavigationStackEntry;
  locale: CountryLanguage;
  platform: Platform;
  isModal: boolean;
  isVisible: boolean;
  className?: string;
  children: React.ReactNode;
  modalOpenState: Record<number, boolean>;
  setModalOpenState: (
    state:
      | Record<number, boolean>
      | ((prev: Record<number, boolean>) => Record<number, boolean>),
  ) => void;
  finalNavigation: ReturnType<typeof useNavigationStack>;
}): React.JSX.Element {
  const modalIsOpen = modalOpenState[entry.timestamp] ?? true;

  if (!isModal) {
    return (
      <Div
        key={`nav-${entry.timestamp}`}
        className={cn(className, !isVisible && "hidden")}
      >
        {children}
      </Div>
    );
  }

  const { endpoint } = entry;
  const { t } = endpoint.scopedTranslation.scopedT(locale);

  return (
    <Dialog
      open={modalIsOpen}
      onOpenChange={(open) => {
        if (!open) {
          setModalOpenState({
            ...modalOpenState,
            [entry.timestamp]: false,
          });
          finalNavigation.pop();
        }
      }}
    >
      {/* Dialogs share the z-[500] overlay layer with popovers/selects/menus:
          DOM (open) order stacks them, so a modal opened from the model
          selector popover covers it, and a select opened inside the modal
          covers the modal */}
      <DialogContent className="sm:max-w-[600px] max-w-[90vw] max-h-[min(80dvh,calc(100dvh-80px))] overflow-y-auto">
        {!isCliPlatform(platform) && (
          <>
            <DialogTitle className="sr-only">{t(endpoint.title)}</DialogTitle>
            <DialogDescription className="sr-only">
              {t(endpoint.description)}
            </DialogDescription>
          </>
        )}
        {children}
      </DialogContent>
    </Dialog>
  );
}

function getPickerItemId(item: WidgetData): string {
  if (typeof item !== "object" || item === null || Array.isArray(item)) {
    return String(item);
  }
  const obj = item as Record<string, WidgetData>;
  if ("id" in obj) {
    return String(obj["id"] ?? "");
  }
  return JSON.stringify(item);
}

/**
 * CLI picker: fetches a list endpoint and renders a keyboard-navigable Select.
 * Used by StackEntryLayer when platform=CLI and pickerCallback is set.
 *
 * Items are extracted by looking for the pickerLabelField (e.g. "name") in each
 * item, falling back to common field names: name, title, label, id.
 */
function CliPickerSelect({
  entry,
  pickerCallbackWithPop,
  locale,
  user,
  logger,
}: {
  entry: NavigationStackEntry;
  pickerCallbackWithPop: ((value: WidgetData) => void) | undefined;
  locale: CountryLanguage;
  user: JwtPayloadType;
  logger: EndpointLogger;
}): React.JSX.Element {
  const endpointInstance = useEndpoint(
    { GET: entry.endpoint },
    {
      read: {
        urlPathParams: entry.params.urlPathParams,
        initialState: entry.params.data,
      },
    },
    logger,
    user,
  );

  const readResult = endpointInstance.read;
  const data = readResult?.data;

  // Extract items from the response — handle both array root and nested array fields
  const items: WidgetData[] = useMemo(() => {
    if (!data) {
      return [];
    }
    if (Array.isArray(data)) {
      return data as WidgetData[];
    }
    // Look for the first array-valued top-level key
    for (const val of Object.values(data as Record<string, WidgetData>)) {
      if (Array.isArray(val)) {
        return val as WidgetData[];
      }
    }
    return [];
  }, [data]);

  // Extract label from an item using pickerLabelField or heuristic
  const labelField = entry.pickerLabelField;
  const getLabel = (item: WidgetData): string => {
    if (typeof item !== "object" || item === null || Array.isArray(item)) {
      return String(item);
    }
    const obj = item as Record<string, WidgetData>;
    if (labelField && labelField in obj) {
      return String(obj[labelField] ?? "");
    }
    for (const key of ["name", "title", "label", "id"] as const) {
      if (key in obj && obj[key] !== undefined && obj[key] !== null) {
        return String(obj[key]);
      }
    }
    return JSON.stringify(item);
  };

  const { t: widgetT } = scopedTranslation.scopedT(locale);

  const [selected, setSelected] = useState<string | undefined>(undefined);

  const handleChange = (value: string): void => {
    const item = items.find((i) => getPickerItemId(i) === value);
    if (item && pickerCallbackWithPop) {
      pickerCallbackWithPop(item);
    }
    setSelected(value);
  };

  if (!data) {
    return <P>{widgetT("widgets.formFields.entityPicker.loading")}</P>;
  }

  if (items.length === 0) {
    return <P>{widgetT("widgets.formFields.entityPicker.noItems")}</P>;
  }

  return (
    <Select value={selected} onValueChange={handleChange}>
      <SelectTrigger>
        <SelectValue
          placeholder={widgetT("widgets.formFields.entityPicker.select")}
        />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => {
          const id = getPickerItemId(item);
          return (
            <SelectItem key={id} value={id}>
              {getLabel(item)}
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}

/**
 * Component to render a single finalNavigation stack entry
 * Handles hook calls at proper component level (not inside map)
 */
function StackEntryLayer({
  entry,
  index,
  className,
  submitButton,
  debug,
  user,
  locale,
  platform,
  modalOpenState,
  setModalOpenState,
  finalNavigation,
  logger,
}: {
  entry: NavigationStackEntry;
  index: number;
  className?: string;
  submitButton?: SubmitButtonConfig<string>;
  debug?: boolean;
  user: JwtPayloadType;
  locale: CountryLanguage;
  platform: Platform;
  modalOpenState: Record<number, boolean>;
  setModalOpenState: (
    state:
      | Record<number, boolean>
      | ((prev: Record<number, boolean>) => Record<number, boolean>),
  ) => void;
  finalNavigation: ReturnType<typeof useNavigationStack>;
  logger: EndpointLogger;
}): React.JSX.Element | null {
  const isTopEntry = index === finalNavigation.stack.length - 1;
  const topEntry = finalNavigation.stack[finalNavigation.stack.length - 1];
  const isBackgroundOfModal =
    index === finalNavigation.stack.length - 2 &&
    (topEntry?.renderInModal ?? false);

  // Show if: top entry OR background layer of a modal
  const isVisible = isTopEntry || isBackgroundOfModal;
  const isModal = isTopEntry && (entry.renderInModal ?? false);
  const method = entry.endpoint.method;

  // Hooks called at top level of this component (before any conditional returns)
  const navigationPop = finalNavigation.pop;
  const navigationPush = finalNavigation.push;
  const navigationReplace = finalNavigation.replace;
  // Expose the current entry as a single-element stack so that
  // mutationOptionsWithNav inside the stacked EndpointsPageInternal can read
  // popNavigationOnSuccess, replaceOnSuccess, onSuccessCallback from it.
  const entryStack = useMemo(() => [entry], [entry]);

  const navigationOverride = useMemo(() => {
    if (isModal) {
      return {
        push: navigationPush,
        replace: navigationReplace,
        pop: (): void => {
          setModalOpenState(
            (prev: Record<number, boolean>): Record<number, boolean> => ({
              ...prev,
              [entry.timestamp]: false,
            }),
          );
          navigationPop();
        },
        canGoBack: true,
        stack: entryStack,
        current: entry,
      };
    }
    return {
      push: navigationPush,
      replace: navigationReplace,
      pop: navigationPop,
      canGoBack: true,
      stack: entryStack,
      current: entry,
    };
  }, [
    isModal,
    entry,
    entryStack,
    navigationPop,
    navigationPush,
    navigationReplace,
    setModalOpenState,
  ]);

  // Wrap pickerCallback to auto-pop the modal/layer after a value is selected
  const pickerCallbackWithPop = useMemo(() => {
    if (!entry.pickerCallback) {
      return undefined;
    }
    const cb = entry.pickerCallback;
    const popFn = navigationOverride?.pop ?? navigationPop;
    return (value: WidgetData): void => {
      cb(value);
      popFn();
    };
  }, [entry.pickerCallback, navigationOverride, navigationPop]);

  // CLI picker mode: when pickerCallback is set and platform is CLI, render an
  // interactive Select instead of the full widget (Button onClick doesn't work in Ink)
  if (
    entry.pickerCallback &&
    platform !== undefined &&
    isCliPlatform(platform)
  ) {
    return (
      <CliPickerSelect
        entry={entry}
        pickerCallbackWithPop={pickerCallbackWithPop}
        locale={locale}
        user={user}
        logger={logger}
      />
    );
  }

  // Don't render if not visible
  if (!isVisible) {
    return null;
  }

  // Render appropriate endpoint based on method
  if (method === "GET") {
    return (
      <PickerProvider onSelect={pickerCallbackWithPop}>
        <StackEntryRenderer
          entry={entry}
          locale={locale}
          platform={platform}
          isModal={isModal}
          isVisible={isVisible}
          className={className}
          modalOpenState={modalOpenState}
          setModalOpenState={setModalOpenState}
          finalNavigation={finalNavigation}
        >
          <EndpointsPageInternal
            logger={logger}
            endpoint={{ GET: entry.endpoint }}
            locale={locale}
            className={className}
            endpointOptions={{
              read: {
                urlPathParams: entry.params.urlPathParams,
                initialState: entry.params.data,
              },
            }}
            submitButton={submitButton}
            debug={debug}
            user={user}
            platform={platform}
            _disableNavigationStack={true}
            navigationOverride={navigationOverride}
          />
        </StackEntryRenderer>
      </PickerProvider>
    );
  }

  if (method === "POST") {
    return (
      <PickerProvider onSelect={pickerCallbackWithPop}>
        <StackEntryRenderer
          entry={entry}
          locale={locale}
          platform={platform}
          isModal={isModal}
          isVisible={isVisible}
          className={className}
          modalOpenState={modalOpenState}
          setModalOpenState={setModalOpenState}
          finalNavigation={finalNavigation}
        >
          <EndpointsPageInternal
            logger={logger}
            user={user}
            platform={platform}
            endpoint={{ POST: entry.endpoint }}
            locale={locale}
            className={className}
            endpointOptions={{
              create: {
                urlPathParams: entry.params.urlPathParams,
                autoPrefillData: entry.params.data,
                mutationOptions: extractMutationOptions(entry.endpoint),
              },
            }}
            submitButton={submitButton}
            debug={debug}
            _disableNavigationStack={true}
            navigationOverride={navigationOverride}
          />
        </StackEntryRenderer>
      </PickerProvider>
    );
  }

  if (method === "PATCH" && entry.prefillFromGet && entry.getEndpoint) {
    return (
      <PickerProvider onSelect={pickerCallbackWithPop}>
        <StackEntryRenderer
          entry={entry}
          locale={locale}
          platform={platform}
          isModal={isModal}
          isVisible={isVisible}
          className={className}
          modalOpenState={modalOpenState}
          setModalOpenState={setModalOpenState}
          finalNavigation={finalNavigation}
        >
          <EndpointsPageInternal
            logger={logger}
            user={user}
            platform={platform}
            endpoint={{ GET: entry.getEndpoint, PATCH: entry.endpoint }}
            locale={locale}
            className={className}
            forceMethod={method}
            endpointOptions={{
              read: {
                urlPathParams: entry.params.urlPathParams as never,
              },
              update: {
                urlPathParams: entry.params.urlPathParams,
                autoPrefillData: entry.params.data,
                mutationOptions: extractMutationOptions(entry.endpoint),
                // When prefillFromGet provides data, also pass as initialState
                // so it takes priority over the GET response shape
                ...(entry.params.data
                  ? { initialState: entry.params.data }
                  : {}),
              },
            }}
            submitButton={submitButton}
            debug={debug}
            _disableNavigationStack={true}
            navigationOverride={navigationOverride}
          />
        </StackEntryRenderer>
      </PickerProvider>
    );
  }

  if (method === "PATCH") {
    return (
      <PickerProvider onSelect={pickerCallbackWithPop}>
        <StackEntryRenderer
          entry={entry}
          locale={locale}
          platform={platform}
          isModal={isModal}
          isVisible={isVisible}
          className={className}
          modalOpenState={modalOpenState}
          setModalOpenState={setModalOpenState}
          finalNavigation={finalNavigation}
        >
          <EndpointsPageInternal
            logger={logger}
            user={user}
            platform={platform}
            endpoint={{ PATCH: entry.endpoint }}
            locale={locale}
            className={className}
            forceMethod={method}
            endpointOptions={{
              update: {
                urlPathParams: entry.params.urlPathParams,
                autoPrefillData: entry.params.data,
                mutationOptions: extractMutationOptions(entry.endpoint),
              },
            }}
            submitButton={submitButton}
            debug={debug}
            _disableNavigationStack={true}
            navigationOverride={navigationOverride}
          />
        </StackEntryRenderer>
      </PickerProvider>
    );
  }

  if (method === "DELETE") {
    return (
      <PickerProvider onSelect={pickerCallbackWithPop}>
        <StackEntryRenderer
          entry={entry}
          locale={locale}
          platform={platform}
          isModal={isModal}
          isVisible={isVisible}
          className={className}
          modalOpenState={modalOpenState}
          setModalOpenState={setModalOpenState}
          finalNavigation={finalNavigation}
        >
          <EndpointsPageInternal
            logger={logger}
            user={user}
            platform={platform}
            endpoint={{ DELETE: entry.endpoint }}
            locale={locale}
            className={className}
            endpointOptions={{
              delete: {
                urlPathParams: entry.params.urlPathParams,
                autoPrefillData: {
                  ...entry.params.urlPathParams,
                  ...entry.params.data,
                },
                mutationOptions: {
                  ...extractMutationOptions(entry.endpoint),
                  onSuccess: async (ctx) => {
                    const base = extractMutationOptions(entry.endpoint);
                    if (base?.onSuccess) {
                      await base.onSuccess(ctx);
                    }
                    if (
                      entry.popNavigationOnSuccess &&
                      entry.popNavigationOnSuccess > 0
                    ) {
                      for (let i = 0; i < entry.popNavigationOnSuccess; i++) {
                        navigationOverride?.pop?.();
                      }
                    }
                  },
                },
              },
            }}
            debug={debug}
            _disableNavigationStack={true}
            navigationOverride={navigationOverride}
          />
        </StackEntryRenderer>
      </PickerProvider>
    );
  }

  if (method === "PUT") {
    const endpointConfig =
      entry.prefillFromGet && entry.getEndpoint
        ? { GET: entry.getEndpoint, PUT: entry.endpoint }
        : { PUT: entry.endpoint };

    return (
      <StackEntryRenderer
        entry={entry}
        locale={locale}
        platform={platform}
        isModal={isModal}
        isVisible={isVisible}
        className={className}
        modalOpenState={modalOpenState}
        setModalOpenState={setModalOpenState}
        finalNavigation={finalNavigation}
      >
        <EndpointsPageInternal
          logger={logger}
          user={user}
          platform={platform}
          endpoint={endpointConfig}
          locale={locale}
          className={className}
          forceMethod={method}
          endpointOptions={{
            ...(entry.prefillFromGet
              ? {
                  read: {
                    urlPathParams: entry.params.urlPathParams as never,
                  },
                }
              : {}),
            create: {
              urlPathParams: entry.params.urlPathParams,
              autoPrefillData: entry.params.data,
              // When prefillFromGet provides data, also pass as initialState
              // so it takes priority over the GET response shape
              // (GET may nest data differently than the PUT form expects)
              ...(entry.prefillFromGet && entry.params.data
                ? { initialState: entry.params.data }
                : {}),
            },
          }}
          submitButton={submitButton}
          debug={debug}
          _disableNavigationStack={true}
          navigationOverride={navigationOverride}
        />
      </StackEntryRenderer>
    );
  }

  return null;
}
