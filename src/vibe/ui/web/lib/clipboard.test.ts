import { afterEach, beforeEach, expect, it, mock } from "bun:test";

import type { EndpointLogger } from "../../../logger/types";
import { copyToClipboard } from "./clipboard";

const browserGlobals = [
  { target: globalThis, name: "document" },
  { target: globalThis, name: "isSecureContext" },
  { target: navigator, name: "clipboard" },
  { target: navigator, name: "userActivation" },
].map(({ target, name }) => ({
  target,
  name,
  descriptor: Object.getOwnPropertyDescriptor(target, name),
}));

const activation = { isActive: true };
const hasFocus = mock(() => true);
const writeText = mock<(text: string) => Promise<void>>();
const warn = mock<EndpointLogger["warn"]>();
const logger: EndpointLogger = {
  info: () => undefined,
  warn,
  error: () => undefined,
  vibe: () => undefined,
  debug: () => undefined,
  isDebugEnabled: false,
};

beforeEach(() => {
  activation.isActive = true;
  hasFocus.mockReset().mockReturnValue(true);
  writeText.mockReset().mockResolvedValue(undefined);
  warn.mockClear();
  Object.defineProperties(globalThis, {
    document: {
      configurable: true,
      value: { hasFocus, visibilityState: "visible" },
    },
    isSecureContext: { configurable: true, value: true },
  });
  Object.defineProperties(navigator, {
    clipboard: { configurable: true, value: { writeText } },
    userActivation: { configurable: true, value: activation },
  });
});

afterEach(() => {
  for (const { target, name, descriptor } of browserGlobals) {
    if (descriptor) {
      Object.defineProperty(target, name, descriptor);
    } else {
      Reflect.deleteProperty(target, name);
    }
  }
});

it("reports a missing clipboard write method without copying", async () => {
  Object.defineProperty(navigator, "clipboard", { value: undefined });

  expect(await copyToClipboard("fixture", logger)).toBe(false);
  expect(writeText).not.toHaveBeenCalled();
  expect(warn).toHaveBeenCalledTimes(1);
  expect(warn).toHaveBeenCalledWith(
    "Clipboard write failed",
    expect.objectContaining({
      operation: "copyToClipboard",
      isSecureContext: true,
      clipboardWriteTextAvailable: false,
      errorName: "NotSupportedError",
    }),
  );
});

it("reports a code write rejection using focus and activation at click time", async () => {
  const attempt = Promise.withResolvers<void>();
  writeText.mockReturnValueOnce(attempt.promise);
  const copying = copyToClipboard("fixture text", logger, "CodeBlock");
  hasFocus.mockReturnValue(false);
  activation.isActive = false;
  attempt.reject(new DOMException("fixture text", "NotAllowedError"));

  expect(await copying).toBe(false);
  expect(writeText).toHaveBeenCalledWith("fixture text");
  expect(warn.mock.calls).toEqual([
    [
      "Code block copy failed",
      {
        operation: "copyCode",
        component: "CodeBlock",
        isSecureContext: true,
        documentFocused: true,
        documentVisible: true,
        isEmbeddedDocument: null,
        userActivationActive: true,
        clipboardWriteTextAvailable: true,
        errorName: "NotAllowedError",
        refusalDetail: {
          focusedAtFailure: false,
          visibilityAtFailure: "visible",
          userActivationAtFailure: false,
          legacyCopyAvailable: false,
        },
      },
    ],
  ]);
});

it("reports success only when the browser completes the write", async () => {
  expect(await copyToClipboard("fixture", logger, "CodeSnippet")).toBe(true);
  expect(writeText).toHaveBeenCalledWith("fixture");
  expect(warn).not.toHaveBeenCalled();
});

it("recovers via execCommand copy when navigator.clipboard.writeText rejects", async () => {
  writeText.mockRejectedValueOnce(new DOMException("denied", "NotAllowedError"));
  const removed = mock(() => undefined);
  const fakeTextarea = {
    value: "",
    style: { position: "", top: "", left: "", opacity: "" },
    setAttribute: mock(() => undefined),
    focus: mock(() => undefined),
    select: mock(() => undefined),
    setSelectionRange: mock(() => undefined),
    remove: removed,
  };
  const execCommand = mock(() => true);
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: {
      hasFocus,
      visibilityState: "visible",
      activeElement: null,
      body: { appendChild: mock(() => undefined) },
      createElement: mock(() => fakeTextarea),
      execCommand,
    },
  });

  expect(
    await copyToClipboard("copied fallback", logger, {
      component: "CopyButton",
      operation: "copyMessageContent",
    }),
  ).toBe(true);
  expect(execCommand).toHaveBeenCalledWith("copy");
  expect(removed).toHaveBeenCalledTimes(1);
  expect(warn).not.toHaveBeenCalled();
});

it("logs a single attributed warning when caller passes component context and copy fails", async () => {
  writeText.mockRejectedValueOnce(new DOMException("denied", "NotAllowedError"));

  expect(
    await copyToClipboard("fixture", logger, {
      component: "CopyButton",
      operation: "copyMessageContent",
    }),
  ).toBe(false);
  expect(warn).toHaveBeenCalledTimes(1);
  expect(warn).toHaveBeenCalledWith(
    "Clipboard write failed",
    expect.objectContaining({
      component: "CopyButton",
      operation: "copyMessageContent",
      errorName: "NotAllowedError",
    }),
  );
});
