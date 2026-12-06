/**
 * ExecuteTool Widget
 *
 * Renders any registered endpoint by toolName via EndpointsPage.
 * Uses getEndpoint() from generated/endpoint.ts to resolve the endpoint
 * definition by ID, then renders it with the full form/response UI.
 *
 * Watches the parent form's `input` JSON field and passes it as
 * autoPrefillData (mutations) or urlPathParams (GET/DELETE) so the
 * embedded endpoint form is pre-filled with the caller's data.
 */

"use client";

import type { AutocompleteOption } from "next-vibe/ui/components/autocomplete-field";
import { AutocompleteField } from "next-vibe/ui/components/autocomplete-field";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "next-vibe/ui/components/form/form";
import { Pre } from "next-vibe/ui/components/pre";
import { useThemeToggle } from "next-vibe/ui/components/theme-provider";
import { P } from "next-vibe/ui/components/typography";
import type { JSX } from "react";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { getEndpoint } from "@/generated/endpoints/endpoint";

import { getFullPath } from "../core/core-utils/path";
import type { CreateApiEndpointAny } from "../core/definition/endpoint-base";
import helpEndpoints from "../help-tool/definition";
import { VibeFrameHost } from "../platforms/vibe-frame/VibeFrameHost";
import remoteConnectionListDefinition from "../remote-connection/list/definition";
import {
  useWidgetDisabled,
  useWidgetForm,
  useWidgetLocale,
  useWidgetLogger,
  useWidgetOnCancel,
  useWidgetOnSubmit,
  useWidgetPlatform,
  useWidgetResponseOnly,
  useWidgetTranslation,
  useWidgetUser,
  useWidgetValue,
} from "../unified-ui/_shared/use-widget-context";
import type { UseEndpointOptions } from "../unified-ui/hooks/endpoint-types";
import { useEndpoint } from "../unified-ui/hooks/use-endpoint";
import { EndpointRenderer } from "../unified-ui/renderers/web/EndpointRenderer";
import { EndpointsPage } from "../unified-ui/renderers/web/EndpointsPage";
import { EXECUTE_TOOL_ALIAS } from "./constants";
import type definition from "./definition";
import { scopedTranslation as executeToolScopedTranslation } from "./i18n";

const EXECUTE_TOOL_PATH = "vibe/execute-tool";
const MAX_EXECUTE_TOOL_NESTING_DEPTH = 1;
const ExecuteToolDepthContext = createContext(0);

/**
 * Block self-referential execute-tool targets (e.g. a model emitting
 * `execute-tool` with `{ toolName: "execute-tool", input: ... }`, prod
 * `00sQZ2p7vbka1In9`). Resolving and mounting `execute-tool` inside
 * `ExecuteToolWidget` previously recursed via `EndpointsPage` until React's
 * `commitMutationEffects` overflowed the browser call stack.
 */
export function isSelfExecuteToolTarget(
  toolName: string,
  resolvedEndpoint?: {
    readonly path?: readonly string[];
    readonly aliases?: readonly string[];
  } | null,
): boolean {
  const trimmed = toolName.trim();
  if (trimmed) {
    const canonical = getFullPath(trimmed) ?? trimmed;
    const selfCanonical = getFullPath(EXECUTE_TOOL_ALIAS);
    if (
      trimmed === EXECUTE_TOOL_ALIAS ||
      trimmed === EXECUTE_TOOL_PATH ||
      (selfCanonical !== null && canonical === selfCanonical)
    ) {
      return true;
    }
  }
  if (resolvedEndpoint) {
    if (
      resolvedEndpoint.path?.join("/") === EXECUTE_TOOL_PATH ||
      resolvedEndpoint.aliases?.includes(EXECUTE_TOOL_ALIAS) === true
    ) {
      return true;
    }
  }
  return false;
}

interface EndpointMethods {
  GET?: CreateApiEndpointAny;
  POST?: CreateApiEndpointAny;
  PUT?: CreateApiEndpointAny;
  PATCH?: CreateApiEndpointAny;
  DELETE?: CreateApiEndpointAny;
}

export function ExecuteToolWidget(): JSX.Element {
  const form = useWidgetForm<typeof definition.POST>();
  const locale = useWidgetLocale();
  const user = useWidgetUser();
  const logger = useWidgetLogger();
  const t = useWidgetTranslation<typeof definition.POST>();
  const disabled = useWidgetDisabled();
  const responseOnly = useWidgetResponseOnly();
  const platform = useWidgetPlatform();
  const onSubmit = useWidgetOnSubmit();
  const onCancel = useWidgetOnCancel();

  // Get values from form (interactive mode) or widget value (read-only tool call display)
  const fieldValue = useWidgetValue<typeof definition.POST>();

  const rawToolName = form.watch("toolName") ?? "";

  // In disabled mode, form is pre-filled with merged args+result data from the tool call.
  // Use all form values as-is - the inner endpoint's widget knows what to render.
  const allFormValues = form.watch();

  // In disabled (tool call display) mode, the inner tool's response data lives in
  // fieldValue.result (a response field from the widget context, seeded by ToolCallRenderer).
  // allFormValues only contains request schema fields (toolName, input, callbackMode) —
  // it does NOT include the result. Use fieldValue.result for the actual response data.
  const resultData = disabled
    ? (fieldValue?.result ?? allFormValues)
    : fieldValue?.result;

  // Parse remote tool prefix: "hermes__ssh_exec_POST" → instanceId + toolName
  const remoteInfo = useMemo(() => {
    const name = rawToolName ?? "";
    const sepIdx = name.indexOf("__");
    if (sepIdx === -1) {
      return { instanceId: undefined, toolName: name };
    }
    return {
      instanceId: name.slice(0, sepIdx),
      toolName: name.slice(sepIdx + 2),
    };
  }, [rawToolName]);
  const toolName = remoteInfo.toolName;
  const isRemoteTool = remoteInfo.instanceId !== undefined;

  const inputData = form.watch("input");

  const [resolvedEndpoint, setResolvedEndpoint] =
    useState<CreateApiEndpointAny | null>(null);
  const [resolveError, setResolveError] = useState<string | null>(null);
  const nestingDepth = useContext(ExecuteToolDepthContext);
  const isSelfTarget = !isRemoteTool && isSelfExecuteToolTarget(toolName);
  const isNestingBlocked =
    isSelfTarget || nestingDepth >= MAX_EXECUTE_TOOL_NESTING_DEPTH;

  // Nothing to resolve - drop any previous resolution (adjust state during render)
  const isResolvable = !!toolName && !isRemoteTool && !isNestingBlocked;
  if (!isResolvable && (resolvedEndpoint !== null || resolveError !== null)) {
    setResolvedEndpoint(null);
    setResolveError(null);
  }

  useEffect((): (() => void) => {
    if (!toolName || isRemoteTool || isNestingBlocked) {
      return () => undefined;
    }

    let cancelled = false;

    const resolve = async (): Promise<void> => {
      const canonicalId = getFullPath(toolName) ?? toolName;
      const ep = await getEndpoint(canonicalId);
      if (cancelled) {
        return;
      }
      if (ep && !isSelfExecuteToolTarget(toolName, ep)) {
        setResolvedEndpoint(ep);
        setResolveError(null);
      } else {
        setResolvedEndpoint(null);
        setResolveError(t("executeTool.post.widget.unknownTool", { toolName }));
      }
    };

    void resolve();

    return () => {
      cancelled = true;
    };
  }, [toolName, isRemoteTool, isNestingBlocked, t]);

  const effectiveResolveError = isSelfTarget
    ? t("executeTool.post.widget.unknownTool", { toolName })
    : resolveError;

  const method = resolvedEndpoint?.method as
    | "GET"
    | "POST"
    | "PUT"
    | "PATCH"
    | "DELETE"
    | undefined;

  // Build endpointOptions to pre-fill the target endpoint's form
  // with data from the parent `input` JSON field
  const hasInput =
    inputData !== undefined &&
    inputData !== null &&
    Object.keys(inputData).length > 0;

  const endpointOptions = useMemo(():
    | UseEndpointOptions<EndpointMethods>
    | undefined => {
    if (!method) {
      return undefined;
    }

    // GET/DELETE: pass as urlPathParams (the hook handles splitting)
    if (method === "GET") {
      return {
        read: {
          ...(hasInput ? { urlPathParams: inputData as never } : {}),
          // Never auto-fetch inside execute-tool - user triggers fetch explicitly
          queryOptions: { enabled: false },
          // Disable auto-submit: prevents the debounced form-watch from calling
          // query.refetch() (which ignores enabled:false) when form values change
          formOptions: { autoSubmit: false },
        },
      };
    }

    if (!hasInput) {
      return undefined;
    }

    // disabled mutations are no-ops - only GET needs the enabled flag

    if (method === "DELETE") {
      return {
        delete: {
          urlPathParams: inputData as never,
          autoPrefillData: inputData as never,
        },
      };
    }

    // POST/PUT/PATCH: pass as autoPrefillData
    if (method === "POST") {
      return {
        create: {
          autoPrefillData: inputData as never,
        },
      };
    }

    if (method === "PATCH") {
      return {
        update: {
          autoPrefillData: inputData as never,
        },
      };
    }

    if (method === "PUT") {
      return {
        create: {
          autoPrefillData: inputData as never,
        },
      };
    }

    return undefined;
  }, [hasInput, method, inputData]);

  const handleSubmit =
    form && onSubmit
      ? (): void => {
          form.handleSubmit(onSubmit)();
        }
      : undefined;

  return (
    <Div
      className={disabled ? "flex flex-col gap-0" : "flex flex-col gap-4 p-4"}
    >
      {form && !disabled && !responseOnly && (
        <ExecuteToolPicker onSubmit={handleSubmit} />
      )}

      {!disabled && !toolName && (
        <P className="text-sm text-muted-foreground">
          {t("executeTool.post.widget.enterToolName")}
        </P>
      )}

      {!disabled && effectiveResolveError && (
        <P className="text-sm text-destructive">{effectiveResolveError}</P>
      )}

      {!disabled &&
        !responseOnly &&
        toolName &&
        !isRemoteTool &&
        !isNestingBlocked &&
        !resolvedEndpoint &&
        !effectiveResolveError && (
          <P className="text-sm text-muted-foreground">
            {t("executeTool.post.widget.resolving")}
          </P>
        )}

      {remoteInfo.instanceId !== undefined && !resultData && (
        <RemoteToolPanel
          instanceId={remoteInfo.instanceId}
          toolName={toolName}
        />
      )}

      {/* Local tool: render via EndpointsPage */}
      {!isRemoteTool &&
        !isNestingBlocked &&
        resolvedEndpoint &&
        method &&
        !resultData && (
          <ExecuteToolDepthContext.Provider value={nestingDepth + 1}>
            <EndpointsPage
              logger={logger}
              endpoint={{ [method]: resolvedEndpoint }}
              locale={locale}
              user={user}
              platform={platform}
              disabled={disabled}
              endpointOptions={endpointOptions}
            />
          </ExecuteToolDepthContext.Provider>
        )}

      {/* Response mode: render the target endpoint with merged input+result data (read-only) */}
      {!isRemoteTool &&
        !isNestingBlocked &&
        resolvedEndpoint &&
        method &&
        Boolean(resultData) &&
        (responseOnly ? (
          // CLI/MCP responseOnly: use EndpointRenderer directly to avoid async query fetching
          <ExecuteToolDepthContext.Provider value={nestingDepth + 1}>
            <EndpointRenderer
              endpoint={resolvedEndpoint}
              locale={locale}
              user={user}
              logger={logger}
              data={resultData as never}
              response={{ success: true, data: resultData as never }}
              responseOnly={true}
              platform={platform}
            />
          </ExecuteToolDepthContext.Provider>
        ) : (
          <ExecuteToolDepthContext.Provider value={nestingDepth + 1}>
            <EndpointsPage
              logger={logger}
              endpoint={{ [method]: resolvedEndpoint }}
              locale={locale}
              user={user}
              platform={platform}
              disabled={true}
              endpointOptions={(() => {
                const mergedResult =
                  inputData &&
                  resultData &&
                  typeof resultData === "object" &&
                  !Array.isArray(resultData)
                    ? { ...inputData, ...resultData }
                    : resultData;
                if (method === "GET") {
                  return { read: { initialData: mergedResult as never } };
                }
                if (method === "DELETE") {
                  return {
                    delete: {
                      urlPathParams: mergedResult as never,
                      autoPrefillData: mergedResult as never,
                    },
                  };
                }
                if (method === "PATCH") {
                  return { update: { autoPrefillData: mergedResult as never } };
                }
                return { create: { autoPrefillData: mergedResult as never } };
              })()}
            />
          </ExecuteToolDepthContext.Provider>
        ))}

      {/* Blocked nested/self-referential execute-tool response: render raw stored result without recursing */}
      {!isRemoteTool &&
        isNestingBlocked &&
        fieldValue?.result !== undefined && (
          <Div className="rounded-md bg-muted/50 p-3 text-xs font-mono overflow-x-auto">
            <Pre>{JSON.stringify(fieldValue.result, null, 2)}</Pre>
          </Div>
        )}

      {/* Remote tool response: render raw result data */}
      {isRemoteTool && Boolean(resultData) && (
        <Div className="rounded-md bg-muted/50 p-3 text-xs font-mono overflow-x-auto">
          <Pre>{JSON.stringify(resultData, null, 2)}</Pre>
        </Div>
      )}

      {/* Confirmation mode: render Confirm / Cancel buttons when onSubmit/onCancel are provided */}
      {(onSubmit ?? onCancel) && (
        <Div className="flex gap-2 pt-2">
          {onSubmit && form && (
            <Button
              type="button"
              variant="ghost"
              data-testid="endpoint-submit"
              onClick={(): void => {
                form.handleSubmit(onSubmit)();
              }}
            >
              {t("executeTool.post.actions.confirm")}
            </Button>
          )}
          {onCancel && (
            <Button type="button" variant="ghost" onClick={onCancel}>
              {t("executeTool.post.actions.cancel")}
            </Button>
          )}
        </Div>
      )}
    </Div>
  );
}

// The picker owns its query form only while the user can choose a tool.
// Compact history can mount many disabled tool widgets at once.
function ExecuteToolPicker({
  onSubmit,
}: {
  onSubmit: (() => void) | undefined;
}): JSX.Element {
  const form = useWidgetForm<typeof definition.POST>();
  const locale = useWidgetLocale();
  const logger = useWidgetLogger();
  const user = useWidgetUser();
  const t = useWidgetTranslation<typeof definition.POST>();
  const { t: tWidget } = executeToolScopedTranslation.scopedT(locale);

  // Fetch available tools from help endpoint (role-based filtering).
  // statsFilter "all": every tool the caller may run — the default "pinned"
  // view would offer only the handful of pinned tools.
  const helpState = useEndpoint(
    helpEndpoints,
    {
      read: {
        initialState: { pageSize: 500, statsFilter: "all" },
        queryOptions: {
          refetchOnWindowFocus: false,
          staleTime: 5 * 60 * 1000, // 5 minutes
        },
      },
    },
    logger,
    user,
  );

  const toolOptions = useMemo((): AutocompleteOption[] => {
    const response = helpState?.read?.response;
    if (!response || response.success !== true) {
      return [];
    }
    return response.data.tools
      .filter(
        (tool) =>
          !isSelfExecuteToolTarget(tool.name, {
            aliases: tool.aliases,
          }),
      )
      .map((tool) => {
        const alias = tool.aliases?.[0];
        const label = alias ?? tool.name;
        return {
          value: tool.name,
          label: tWidget("widget.value", { value: label }),
          description: tool.description
            ? tWidget("widget.value", { value: tool.description })
            : undefined,
          category: tool.category
            ? tWidget("widget.value", { value: tool.category })
            : undefined,
        };
      });
  }, [helpState?.read?.response, tWidget]);

  return (
    <Form form={form} onSubmit={onSubmit}>
      <FormField
        control={form.control}
        name="toolName"
        render={({ field: formField }) => (
          <FormItem>
            <FormLabel>
              {t("executeTool.post.fields.toolName.label")}
            </FormLabel>
            <AutocompleteField
              value={formField.value}
              onChange={(val) => {
                formField.onChange(val);
              }}
              onBlur={formField.onBlur}
              options={toolOptions}
              placeholder={t(
                "executeTool.post.fields.toolName.placeholder",
              )}
              searchPlaceholder={t(
                "executeTool.post.fields.toolName.description",
              )}
              allowCustom={true}
            />
            <FormMessage t={t} />
          </FormItem>
        )}
      />
    </Form>
  );
}

// A local tool or a stored remote result does not need a connection form.
function RemoteToolPanel({
  instanceId,
  toolName,
}: {
  instanceId: string;
  toolName: string;
}): JSX.Element | null {
  const form = useWidgetForm<typeof definition.POST>();
  const user = useWidgetUser();
  const locale = useWidgetLocale();
  const logger = useWidgetLogger();
  const t = useWidgetTranslation<typeof definition.POST>();
  const disabled = useWidgetDisabled();
  const onSubmit = useWidgetOnSubmit();
  const { theme } = useThemeToggle();
  const inputData = form.watch("input");
  const handleSubmit =
    form && onSubmit
      ? (): void => {
          form.handleSubmit(onSubmit)();
        }
      : undefined;

  // Fetch remote connections for VibeFrameHost rendering
  const connectionsState = useEndpoint(
    remoteConnectionListDefinition,
    {
      read: {
        queryOptions: {
          refetchOnWindowFocus: false,
          staleTime: 5 * 60 * 1000,
          enabled: true,
        },
      },
    },
    logger,
    user,
  );
  const remoteConnection = useMemo(() => {
    const resp = connectionsState?.read?.response;
    if (!resp || resp.success !== true) {
      return null;
    }
    return (
      resp.data.connections.find(
        (c) => c.instanceId === instanceId && c.isActive,
      ) ?? null
    );
  }, [instanceId, connectionsState?.read?.response]);

  if (remoteConnection) {
    return (
      <VibeFrameHost
        serverUrl={remoteConnection.remoteUrl}
        endpoint={toolName}
        locale={locale}
        theme={theme}
        data={
          inputData
            ? Object.fromEntries(
                Object.entries(inputData).map(([k, v]) => [k, String(v)]),
              )
            : undefined
        }
        className="w-full min-h-[200px]"
        onSuccess={(data) => {
          // When the remote frame signals success, submit the parent form
          if (form) {
            form.setValue("input", data);
            if (onSubmit) {
              form.handleSubmit(onSubmit)();
            }
          }
        }}
      />
    );
  }
  if (disabled) {
    return null;
  }

  return (
    <Div className="flex flex-col gap-3">
      <P className="text-sm text-muted-foreground">
        {t("executeTool.post.widget.unknownTool", {
          toolName: `${instanceId}__${toolName}`,
        })}
      </P>
      {/* Show the JSON input field so the user can still submit via execute-tool */}
      {form && (
        <Form form={form} onSubmit={handleSubmit}>
          <FormField
            control={form.control}
            name="input"
            render={({ field: formField }) => (
              <FormItem>
                <FormLabel>
                  {t("executeTool.post.fields.input.label")}
                </FormLabel>
                <Pre className="rounded-md bg-muted/50 p-3 text-xs font-mono overflow-x-auto min-h-[80px] whitespace-pre-wrap">
                  {typeof formField.value === "object"
                    ? JSON.stringify(formField.value, null, 2)
                    : String(formField.value ?? "{}")}
                </Pre>
              </FormItem>
            )}
          />
        </Form>
      )}
    </Div>
  );
}
