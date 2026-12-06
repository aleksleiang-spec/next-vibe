/**
 * Turns paused by a step, credit or output limit, or by a repeated identical
 * tool call. Each pause offers the same Continue action (finalize.ts).
 */

import type { ToolExecutionContextImpl } from "../core/stream";

export type TurnPause =
  | { kind: "steps"; steps: number }
  | { kind: "output" }
  | { kind: "credits"; limit: number; used: number }
  | { kind: "repeat"; toolName: string; count: number };

/** The pause stopWhen recorded on this turn, most specific first. */
export function turnPause(
  ctx: Pick<
    ToolExecutionContextImpl,
    | "reachedRepeatedToolCall"
    | "reachedTurnCreditLimit"
    | "reachedTurnStepLimit"
  >,
): TurnPause | null {
  if (ctx.reachedRepeatedToolCall) {
    return { kind: "repeat", ...ctx.reachedRepeatedToolCall };
  }
  if (ctx.reachedTurnCreditLimit) {
    return { kind: "credits", ...ctx.reachedTurnCreditLimit };
  }
  if (ctx.reachedTurnStepLimit !== null) {
    return { kind: "steps", steps: ctx.reachedTurnStepLimit };
  }
  return null;
}

/** Credits spent by a turn, to one decimal (what the notice shows). */
export function roundTurnCredits(credits: number): number {
  return Math.round(credits * 10) / 10;
}

export function formatTurnCredits(credits: number): string {
  return roundTurnCredits(credits).toString();
}
