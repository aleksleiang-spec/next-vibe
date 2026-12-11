"use client";

import { type Context, createContext, useContext } from "react";

declare global {
  var __vibeRecordPageContext: Context<boolean> | undefined;
}

// The renderer and lazy widgets can load separate evaluations of the module.
export const RecordPageContext = (globalThis.__vibeRecordPageContext ??=
  createContext(false));

export function useRecordPage(): boolean {
  return useContext(RecordPageContext);
}
