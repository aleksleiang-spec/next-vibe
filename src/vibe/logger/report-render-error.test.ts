import { expect, it, mock } from "bun:test";

import { recordBrowserTransportFailure } from "./browser-transport-evidence";
import { RENDER_LOOP_MONITOR_SCRIPT } from "./render-loop-monitor";
import { reportRenderError } from "./report-render-error";
import type { EndpointLogger } from "./types";

const noop = (): void => undefined;

it("includes render-loop monitor evidence on boundary-caught update-depth errors", () => {
  const previousMonitor = globalThis.__vibeRenderLoop;
  const hook = { onCommitFiberRoot: noop };
  const target: {
    __vibeRenderLoop: typeof globalThis.__vibeRenderLoop;
    __REACT_DEVTOOLS_GLOBAL_HOOK__: typeof hook;
  } = {
    __vibeRenderLoop: undefined,
    __REACT_DEVTOOLS_GLOBAL_HOOK__: hook,
  };
  new Function("window", RENDER_LOOP_MONITOR_SCRIPT)(target);
  globalThis.__vibeRenderLoop = target.__vibeRenderLoop;

  const logError = mock<EndpointLogger["error"]>(noop);
  const logger: EndpointLogger = {
    info: noop,
    warn: noop,
    error: logError,
    debug: noop,
    vibe: noop,
    isDebugEnabled: false,
  };
  try {
    const updateDepthError = new Error("Minified React error #185");
    const unrelated = new Error("Rendering failed");
    reportRenderError({
      logger,
      boundary: "ErrorBoundary",
      error: updateDepthError,
    });
    reportRenderError({ logger, boundary: "ErrorBoundary", error: unrelated });

    expect(logError.mock.calls[0]?.[2]).toMatchObject({
      renderLoopHook: "wrapped",
      renderLoopCommitsLastSecond: 0,
    });
    expect(logError.mock.calls[1]?.[2]).not.toHaveProperty("renderLoopHook");
  } finally {
    globalThis.__vibeRenderLoop = previousMonitor;
  }
});

it("keeps a proxied render crash reportable and adds script attribution", () => {
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  const previousDocument = Object.getOwnPropertyDescriptor(
    globalThis,
    "document",
  );
  const location = new URL(
    "https://unbottled.ai/en-GLOBAL/threads/incognito/new",
  );
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: { location },
  });
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: {},
  });

  try {
    const error = new Error("Cannot read property 'data' of undefined");
    error.stack = `${error.name}: ${error.message}\n    at access (https://proxy.example/rh-svc/hammerhead?session=test-only:1:42)`;
    const logError = mock<EndpointLogger["error"]>(noop);
    const logger: EndpointLogger = {
      info: noop,
      warn: noop,
      error: logError,
      debug: noop,
      vibe: noop,
      isDebugEnabled: false,
    };

    reportRenderError({ logger, boundary: "ErrorBoundary", error });
    reportRenderError({ logger, boundary: "ErrorBoundary", error });

    expect(logError).toHaveBeenCalledTimes(1);
    expect(logError).toHaveBeenCalledWith(
      `React render error (ErrorBoundary): ${error.message}`,
      error,
      expect.objectContaining({
        errorSource: "third-party-script",
        scriptProxy: "hammerhead",
        documentEdgeRequestId: null,
        browserTransportDetail: {
          renderFrameScript: {
            kind: "cross-origin",
            origin: "https://proxy.example",
            applicationAsset: null,
          },
          renderExecutingScript: null,
          renderComponentScript: null,
          script: null,
          http: null,
          websocket: null,
        },
      }),
    );
    expect(JSON.stringify(logError.mock.calls[0]?.[2])).not.toContain(
      "test-only",
    );

    recordBrowserTransportFailure("http", "nearby-request", Date.now());
    const componentError = new Error("Cannot read property 'data' of undefined");
    componentError.stack = "";
    reportRenderError({
      logger,
      boundary: "ErrorBoundary",
      error: componentError,
      componentStack:
        "at Component (https://proxy.example/opaque-session!s!utf-8/_changed://example/bundle:1:42)",
    });
    expect(logError.mock.calls[1]?.[2]).toMatchObject({
      scriptProxy: "rewritten-script-url",
      browserTransportDetail: {
        renderComponentScript: {
          kind: "cross-origin",
          origin: "https://proxy.example",
        },
        http: { requestId: "nearby-request" },
      },
    });
  } finally {
    Object.defineProperty(
      globalThis,
      "window",
      previousWindow ?? { configurable: true, value: undefined },
    );
    Object.defineProperty(
      globalThis,
      "document",
      previousDocument ?? { configurable: true, value: undefined },
    );
  }
});
