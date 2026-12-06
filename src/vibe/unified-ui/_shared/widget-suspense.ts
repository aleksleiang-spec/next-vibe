"use client";

import { createContext } from "react";

/** A tool template owns the loading boundary for its root widget. */
export const RootWidgetSuspenseContext = createContext(false);
