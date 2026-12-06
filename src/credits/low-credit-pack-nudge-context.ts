"use client";

import { createContext } from "react";

import type { LowCreditPackNudgeData } from "./low-credit-pack-nudge-threshold";

export const LowCreditPackNudgeContext =
  createContext<LowCreditPackNudgeData | null>(null);
