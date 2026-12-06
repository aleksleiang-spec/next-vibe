/**
 * Report a React render crash caught by an error boundary (or a router
 * error component) to the error log, with the component stack and route.
 * Client-safe: no React, no server imports.
 */

import { getCurrentOrigin, getCurrentUrl } from "next-vibe/ui/lib/location";

import { routeRenderTransportEvidence } from "./browser-transport-evidence";
import { handleChunkLoadFailure, isChunkLoadError } from "./chunk-reload";
import { claimErrorReport, detectClientPlatform } from "./client-context";
import { classifyErrorSource, scriptProxyFromFrame } from "./error-source";
import { renderLoopMetadata } from "./render-loop-monitor";
import {
  executingScriptEvidence,
  navigationTimingEvidence,
  scriptLocationEvidence,
} from "./resource-diagnostics";
import type { EndpointLogger, LoggerMetadata } from "./types";

export function reportRenderError({
  logger,
  boundary,
  error,
  componentStack,
  extra,
}: {
  logger: EndpointLogger;
  /** Which boundary caught it (root, widget, route, ...). */
  boundary: string;
  error: Error;
  componentStack?: string | null;
  extra?: Record<string, LoggerMetadata>;
}): void {
  if (!claimErrorReport(error)) {
    return;
  }
  const digest =
    "digest" in error && typeof error.digest === "string" ? error.digest : null;
  if (isChunkLoadError(error)) {
    handleChunkLoadFailure(logger, {
      source: `error-boundary:${boundary}`,
      error,
      context: {
        boundary,
        digest,
        componentStack: componentStack ? componentStack.slice(0, 2000) : null,
        ...extra,
      },
    });
    return;
  }
  const isBrowser = detectClientPlatform() === "web";
  const pageOrigin = isBrowser ? getCurrentOrigin() : "";
  const source =
    !isBrowser
      ? undefined
      : classifyErrorSource({
          message: error.message,
          stack: error.stack,
          pageOrigin,
          pageUrl: getCurrentUrl(),
        });
  const componentSource = source && componentStack
    ? classifyErrorSource({
        message: "",
        stack: componentStack,
        pageOrigin,
        pageUrl: getCurrentUrl(),
      })
    : undefined;
  logger.error(`React render error (${boundary}): ${error.message}`, error, {
    boundary,
    digest,
    componentStack: componentStack ? componentStack.slice(0, 2000) : null,
    ...extra,
    ...navigationTimingEvidence(),
    ...renderLoopMetadata(error.message),
    errorSource: source?.errorSource,
    injectedGlobal: source?.injectedGlobal,
    extensionScheme: source?.extensionScheme,
    extensionName: source?.extensionName,
    scriptProxy:
      scriptProxyFromFrame(source?.topFrameUrl) ??
      scriptProxyFromFrame(componentSource?.topFrameUrl),
    ...(source
      ? {
          browserTransportDetail: {
            renderFrameScript: scriptLocationEvidence(
              source.topFrameUrl,
              pageOrigin,
            ),
            renderExecutingScript: executingScriptEvidence(),
            renderComponentScript: scriptLocationEvidence(
              componentSource?.topFrameUrl ?? null,
              pageOrigin,
            ),
            ...routeRenderTransportEvidence(Date.now()),
          },
        }
      : {}),
  });
}
