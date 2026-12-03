"use client";

import { type Context, createContext } from "react";

declare global {
  var __vibeToolsShellPageContext: Context<string | null> | undefined;
}

// Only the Tools page loaders set this context. Nested endpoint widgets keep
// their own navigation even when the browser is on a Tools URL.
export const ToolsShellPageContext = (globalThis.__vibeToolsShellPageContext ??=
  createContext<string | null>(null));
