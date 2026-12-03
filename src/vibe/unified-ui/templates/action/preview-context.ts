"use client";

import { createContext } from "react";

import type { UiEndpointRef } from "../../../core/definition/ui-binding";

export const ActionPreviewContext = createContext<{
  action: UiEndpointRef;
  title: string;
} | null>(null);
