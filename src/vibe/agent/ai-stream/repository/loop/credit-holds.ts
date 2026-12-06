/**
 * Per-request credit holds for the turn loop.
 *
 * A turn bills its model usage once, at the end. Before holds, each request
 * was bounded only by the balance at turn start minus this turn's own spend,
 * so requests running against one pool at the same time (parallel turns,
 * sub-agents, a second tab) each saw the whole balance and the later
 * settlement was capped: an under-charge (prod 2026-11-27, threads 9924860c
 * and bdf189b9 of one free pool settled 13 + 26 credits against 27.54).
 *
 * Every provider call of the turn now reserves its worst-case cost first
 * (CreditRepository.reserveModelRequest: pool-wide, under the pool's lock,
 * counting every live hold). A grant below the worst case caps that request's
 * output to what it got; a grant below the request's minimum refuses it (402
 * on the first request, end of the loop on a later one). The next request
 * settles the previous hold to that request's actual cost, the turn's model
 * charge deletes the turn's holds inside its debit (settlesTurnHolds), and
 * the loop releases whatever is left when it exits.
 */

import "server-only";

import type { TranslatedKeyType } from "next-vibe/core/i18n/core/scoped-translation";

import {
  CREDIT_HOLD_KEEPALIVE_MS,
  type CreditHoldHolder,
  CreditRepository,
} from "@/credits/repository";

import type { ChatModelOption } from "../../models";
import { worstCaseInputCredits } from "../core/input-cost-gate";
import {
  NATIVE_OVERHEAD_INPUT_TOKENS,
  type NativeRunMeter,
} from "../core/native-run-meter";
import {
  computeOutputCap,
  minAffordableOutputTokens,
  type OutputCap,
  worstCaseOutputCredits,
  worstCaseOutputTokenCost,
} from "../core/output-cost-cap";
import type { StreamLoopState } from "./state";
import { TokenAccumulator } from "./token-accumulator";

/** An output cap the request can run with. */
export type AffordableCap = Exclude<OutputCap, { kind: "unaffordable" }>;

/**
 * Streamed characters per output token when sizing a request's hold at its
 * tool phase: deliberately low (real text is ~4), so the estimate errs high.
 */
const CONSERVATIVE_CHARS_PER_TOKEN = 2;

/** Invoices round up to a tenth of a credit (see computeOutputCap). */
function ceilTenth(credits: number): number {
  return Math.ceil(credits * 10 - 1e-9) / 10;
}

/**
 * Credits one prepared request may cost: `desired` = worst case under its
 * output cap (the whole remaining context when uncapped), `minimum` = the
 * smallest output worth starting it with. 0 for a free model (no hold).
 */
export function requestHoldCredits(params: {
  model: ChatModelOption;
  modelCost: number;
  inputTokens: number;
  cap: AffordableCap;
}): { desired: number; minimum: number } {
  const { model, modelCost, inputTokens, cap } = params;
  if (modelCost === 0) {
    return { desired: 0, minimum: 0 };
  }
  if (typeof model.creditCost === "number") {
    // Flat-priced: every request costs the full fee, whatever its length.
    return { desired: modelCost, minimum: modelCost };
  }
  const inputCredits = worstCaseInputCredits(model, inputTokens);
  const outputPrice = worstCaseOutputTokenCost(model, inputTokens);
  if (outputPrice === null || outputPrice <= 0) {
    return { desired: inputCredits, minimum: inputCredits };
  }
  const maxOutput =
    cap.kind === "capped"
      ? cap.maxOutputTokens
      : Math.max(0, model.contextWindow - inputTokens);
  const minOutput = Math.min(minAffordableOutputTokens(model), maxOutput);
  return {
    desired: ceilTenth(
      inputCredits + worstCaseOutputCredits(model, maxOutput, inputTokens),
    ),
    minimum: ceilTenth(
      inputCredits + worstCaseOutputCredits(model, minOutput, inputTokens),
    ),
  };
}

export type RequestHoldOutcome =
  /** Reserved: run the request with this cap (tighter when held elsewhere). */
  | { kind: "granted"; cap: AffordableCap }
  /** Other requests of the pool hold the credits this one needs. */
  | {
      kind: "refused";
      reservationDecision: "no-hold" | "insufficient-grant-released";
      requiredCredits: number;
      availableCredits: number;
      spendable: number;
      reserved: number;
      /** Total live holds when the reservation returned a refusal. */
      activeHolderCount?: number;
      /** A bounded sample of the pool's live holds, largest first. */
      holders: CreditHoldHolder[];
    }
  /** The hold could not be read or written (fail closed). */
  | { kind: "failed"; message: TranslatedKeyType };

/**
 * A native run renews its grant in chunks of at least this many credits, so
 * a long agent turn takes a few pool locks instead of one per usage report.
 */
export const NATIVE_GRANT_CHUNK_CREDITS = 20;

/**
 * Smallest grant a native turn starts (or keeps running) with: ONE hidden
 * request at worst case: the prompt plus the CLI's own system prompt and
 * tools, uncached, and the model's minimum output.
 */
export function nativeRequestMinimumCredits(
  model: ChatModelOption,
  modelCost: number,
  inputTokens: number,
): number {
  if (modelCost === 0) {
    return 0;
  }
  const prompt = inputTokens + NATIVE_OVERHEAD_INPUT_TOKENS;
  return ceilTenth(
    worstCaseInputCredits(model, prompt) +
      worstCaseOutputCredits(model, minAffordableOutputTokens(model), prompt),
  );
}

/** Outcome of a native run grant check after a usage update. */
export type NativeGrantStop =
  /** The pool refused (or failed) the renewal the next request needs. */
  | { kind: "refused"; requiredCredits: number; availableCredits: number }
  /** The turn's own credit ceiling cannot pay another request. */
  | { kind: "ceiling"; requiredCredits: number; remainingCredits: number }
  /** Measured spend passed the ceiling: the CLI did not stop in time. */
  | { kind: "overrun"; spentCredits: number; ceilingCredits: number };

/** One reservation attempt of a native run grant. */
export type NativeChunkResult =
  | { kind: "granted"; granted: number }
  | {
      kind: "refused";
      outcome: Exclude<RequestHoldOutcome, { kind: "granted" }>;
    };

/** What the grant reads from the run's meter. */
export interface NativeGrantMeter {
  liveCredits(): number;
  onUpdate(listener: () => void): void;
  stop(): void;
}

/**
 * Turn-wide credit grant of a native agent run: a first chunk before the CLI
 * starts, renewed (pool lock, reserveModelRequest) as the meter reports
 * spend, never above `ceiling` (the turn budget). When no grant can pay the
 * next hidden request, the run stops: `meter.stop()` asks the provider to
 * interrupt the CLI and `onStop` records the budget stop. The turn's charge
 * settles every hold (settlesTurnHolds); releaseAll frees the rest.
 */
export class NativeRunGrant {
  /** Credits held by this run (sum of its grants). */
  private held = 0;
  private readonly chunk: number;
  private renewing: Promise<void> | null = null;
  private stopped = false;

  constructor(
    private readonly deps: {
      meter: NativeGrantMeter;
      ceiling: number;
      /** One hidden request at worst case. */
      minimum: number;
      reserve: (desired: number, minimum: number) => Promise<NativeChunkResult>;
      onStop: (stop: NativeGrantStop) => void;
    },
  ) {
    this.chunk = Math.max(NATIVE_GRANT_CHUNK_CREDITS, 4 * deps.minimum);
  }

  /** Reserve the first chunk; refused = the CLI never starts. */
  async start(): Promise<RequestHoldOutcome> {
    const { ceiling, minimum, meter } = this.deps;
    if (ceiling + 1e-9 < minimum) {
      return {
        kind: "refused",
        reservationDecision: "no-hold",
        requiredCredits: minimum,
        availableCredits: ceiling,
        spendable: ceiling,
        reserved: 0,
        holders: [],
      };
    }
    const first = await this.deps.reserve(
      Math.min(ceiling, this.chunk),
      minimum,
    );
    if (first.kind !== "granted") {
      return first.outcome;
    }
    this.held = first.granted;
    meter.onUpdate(() => this.check());
    return { kind: "granted", cap: { kind: "uncapped" } };
  }

  /** Credits currently held by the run. */
  heldCredits(): number {
    return this.held;
  }

  /** Wait for a renewal in flight; no renewal starts afterwards. */
  async close(): Promise<void> {
    this.stopped = true;
    await this.renewing;
  }

  /**
   * After every usage update: renew while the headroom is below one request
   * plus half a chunk; stop when nothing can pay the next request.
   * Synchronous (called from the CLI event sink); renewals run one at a time.
   */
  check(): void {
    if (this.stopped) {
      return;
    }
    const { ceiling, minimum } = this.deps;
    const spent = this.deps.meter.liveCredits();
    if (spent > ceiling + 1e-9) {
      this.stop({
        kind: "overrun",
        spentCredits: spent,
        ceilingCredits: ceiling,
      });
      return;
    }
    if (this.held - spent + 1e-9 >= minimum + this.chunk / 2) {
      return;
    }
    const roomToCeiling = ceiling - this.held;
    if (roomToCeiling <= 1e-9) {
      if (ceiling - spent + 1e-9 < minimum) {
        this.stop({
          kind: "ceiling",
          requiredCredits: minimum,
          remainingCredits: Math.max(0, ceiling - spent),
        });
      }
      return;
    }
    if (this.renewing) {
      return;
    }
    this.renewing = this.renew(spent, roomToCeiling).finally(() => {
      this.renewing = null;
      // Usage that arrived while the renewal ran (a refused optional renewal
      // retries on the next update, never in a loop).
      if (this.deps.meter.liveCredits() > spent + 1e-9) {
        this.check();
      }
    });
  }

  private async renew(spent: number, roomToCeiling: number): Promise<void> {
    // Without this much more, the run may not have room for its next request.
    const needed = Math.max(0, this.deps.minimum - (this.held - spent));
    const renewal = await this.deps.reserve(
      Math.min(roomToCeiling, this.chunk),
      // Never an empty hold: at least a tenth of a credit (invoice rounding).
      Math.min(roomToCeiling, Math.max(needed, 0.1)),
    );
    if (renewal.kind === "granted") {
      this.held += renewal.granted;
      return;
    }
    if (needed <= 1e-9 || this.stopped) {
      // The current grant still pays the next request: retry on the next update.
      return;
    }
    this.stop({
      kind: "refused",
      requiredCredits: needed,
      availableCredits:
        renewal.outcome.kind === "refused"
          ? renewal.outcome.availableCredits
          : 0,
    });
  }

  private stop(stop: NativeGrantStop): void {
    if (this.stopped) {
      return;
    }
    this.stopped = true;
    this.deps.meter.stop();
    this.deps.onStop(stop);
  }
}

/** The holds of one StreamLoop run (ids live on the turn's db writer). */
export class TurnCreditHolds {
  /** Hold of the request in flight, and the turn's model charge before it. */
  private current: {
    holdId: string;
    spentBefore: number;
    granted: number;
    inputTokens: number;
    /** Output characters streamed by this request so far. */
    streamedChars: number;
    /** Lowered once at the tool phase (toolPhaseStarted). */
    shrunk: boolean;
  } | null = null;
  /** In-flight tool-phase shrink: settled before the next reservation. */
  private pendingShrink: Promise<void> | null = null;
  /** Re-extends the turn's live holds while the loop runs (releaseAll stops it). */
  private keepAliveTimer: ReturnType<typeof setInterval> | null = null;
  /** Native run grant: one turn-wide reservation renewed as the meter climbs. */
  private native: NativeRunGrant | null = null;

  constructor(private readonly state: StreamLoopState) {}

  /**
   * Reserve the next provider call before it is sent. Settles the previous
   * request's hold to its actual cost in the same transaction.
   */
  async reserve(params: {
    inputTokens: number;
    cap: AffordableCap;
  }): Promise<RequestHoldOutcome> {
    const { ctx, modelConfig, modelCost, model, user, locale, logger } =
      this.state.p;
    const { inputTokens } = params;
    const { desired, minimum } = requestHoldCredits({
      model: modelConfig,
      modelCost,
      inputTokens,
      cap: params.cap,
    });
    if (desired <= 0) {
      return { kind: "granted", cap: params.cap };
    }
    // A late shrink must never undercut the settled actual cost below.
    await this.pendingShrink;
    this.pendingShrink = null;
    const holds = ctx.dbWriter.creditHoldIds;
    const spentNow = TokenAccumulator.spentCredits(ctx, modelConfig);
    const previous = this.current;
    const result = await CreditRepository.reserveModelRequest(
      {
        user,
        model,
        desired,
        minimum,
        settle:
          previous && holds.includes(previous.holdId)
            ? {
                holdId: previous.holdId,
                amount: spentNow - previous.spentBefore,
              }
            : undefined,
        keepAlive: [...holds],
      },
      logger,
      ctx.dbWriter.deps.creditsT,
      locale,
    );
    if (!result.success) {
      return { kind: "failed", message: result.message };
    }
    const { holdId, granted, available, spendable, reserved } = result.data;
    const holders = result.data.holders ?? [];
    if (holdId === null) {
      return {
        kind: "refused",
        reservationDecision: "no-hold",
        requiredCredits: minimum,
        availableCredits: available,
        spendable,
        reserved,
        activeHolderCount: result.data.activeHolderCount,
        holders,
      };
    }
    holds.push(holdId);
    this.startKeepAlive();
    this.current = {
      holdId,
      spentBefore: spentNow,
      granted,
      inputTokens,
      streamedChars: 0,
      shrunk: false,
    };
    if (granted + 1e-9 >= desired) {
      return { kind: "granted", cap: params.cap };
    }
    // Other in-flight requests of the pool hold the rest: this request runs
    // inside its own grant, never on credits another request reserved.
    const cap = computeOutputCap({
      model: modelConfig,
      modelCost,
      remainingCredits: granted,
      inputTokens,
    });
    if (cap.kind === "unaffordable") {
      await this.release(holdId);
      return {
        kind: "refused",
        reservationDecision: "insufficient-grant-released",
        requiredCredits: cap.requiredCredits,
        availableCredits: available,
        spendable,
        reserved,
        holders,
      };
    }
    logger.debug("[AI Stream] Request output bounded by its credit hold", {
      model,
      desiredCredits: desired,
      grantedCredits: granted,
      maxOutputTokens: cap.kind === "capped" ? cap.maxOutputTokens : null,
    });
    return { kind: "granted", cap };
  }

  /**
   * Reserve a native agent turn (one SDK request with many hidden requests)
   * as a turn-wide grant: a first chunk now, renewed under the pool lock as
   * the meter reports spend, never above `ceilingCredits` (the turn budget).
   * A renewal the pool refuses, or a ceiling that cannot pay another request,
   * stops the run through `onStop` (the loop interrupts the CLI). Billing is
   * the meter's measured usage, settled by the turn charge (settlesTurnHolds).
   */
  async reserveNativeRun(params: {
    meter: NativeRunMeter;
    inputTokens: number;
    ceilingCredits: number;
    onStop: (stop: NativeGrantStop) => void;
  }): Promise<RequestHoldOutcome> {
    const { meter, inputTokens, onStop } = params;
    const { modelConfig, modelCost } = this.state.p;
    if (modelCost === 0) {
      return { kind: "granted", cap: { kind: "uncapped" } };
    }
    const ceiling = Math.max(0, params.ceilingCredits);
    meter.setSpendCap(ceiling);
    const grant = new NativeRunGrant({
      meter,
      ceiling,
      minimum: nativeRequestMinimumCredits(modelConfig, modelCost, inputTokens),
      reserve: (desired, minimum): Promise<NativeChunkResult> =>
        this.reserveNativeChunk(desired, minimum),
      onStop,
    });
    const outcome = await grant.start();
    if (outcome.kind === "granted") {
      this.native = grant;
    }
    return outcome;
  }

  private async reserveNativeChunk(
    desired: number,
    minimum: number,
  ): Promise<NativeChunkResult> {
    const { ctx, model, user, locale, logger } = this.state.p;
    const holds = ctx.dbWriter.creditHoldIds;
    const result = await CreditRepository.reserveModelRequest(
      { user, model, desired, minimum, keepAlive: [...holds] },
      logger,
      ctx.dbWriter.deps.creditsT,
      locale,
    );
    if (!result.success) {
      return {
        kind: "refused",
        outcome: { kind: "failed", message: result.message },
      };
    }
    const { holdId, granted, available, spendable, reserved } = result.data;
    if (holdId === null) {
      return {
        kind: "refused",
        outcome: {
          kind: "refused",
          reservationDecision: "no-hold",
          requiredCredits: minimum,
          availableCredits: available,
          spendable,
          reserved,
          activeHolderCount: result.data.activeHolderCount,
          holders: result.data.holders ?? [],
        },
      };
    }
    holds.push(holdId);
    this.startKeepAlive();
    logger.debug("[AI Stream] Native run credit grant", {
      model,
      desiredCredits: desired,
      grantedCredits: granted,
    });
    return { kind: "granted", granted };
  }

  /** Output characters (text, reasoning, tool input) of the request in flight. */
  noteOutput(chars: number): void {
    if (this.current) {
      this.current.streamedChars += chars;
    }
  }

  /**
   * Free unused output capacity before handing control to tools. A nested
   * model call can need the same pool while this turn is waiting for it.
   * Keep the original minimum and price the completed output conservatively
   * when the provider did not report usage. The next request settles the
   * hold to the real cost.
   */
  toolPhaseStarted(usage?: {
    inputTokens?: number;
    outputTokens?: number;
    outputChars: number;
  }): Promise<void> | undefined {
    const current = this.current;
    if (!current || current.shrunk) {
      return this.pendingShrink ?? undefined;
    }
    current.shrunk = true;
    const { modelConfig, modelCost, logger } = this.state.p;
    const { minimum } = requestHoldCredits({
      model: modelConfig,
      modelCost,
      inputTokens: current.inputTokens,
      cap: { kind: "uncapped" },
    });
    if (minimum + 1e-9 >= current.granted) {
      return;
    }
    const inputTokens = Math.max(current.inputTokens, usage?.inputTokens ?? 0);
    const outputChars = Math.max(
      current.streamedChars,
      usage?.outputChars ?? 0,
    );
    const outputTokens =
      usage?.outputTokens && usage.outputTokens > 0
        ? usage.outputTokens
        : Math.ceil(outputChars / CONSERVATIVE_CHARS_PER_TOKEN) +
          minAffordableOutputTokens(modelConfig);
    const estimate = Math.max(
      minimum,
      ceilTenth(
        worstCaseInputCredits(modelConfig, inputTokens) +
          worstCaseOutputCredits(modelConfig, outputTokens, inputTokens),
      ),
    );
    if (estimate + 1e-9 >= current.granted) {
      return;
    }
    this.pendingShrink = CreditRepository.shrinkCreditHold(
      current.holdId,
      estimate,
      logger,
    );
    return this.pendingShrink;
  }

  /** Free every hold the turn did not settle (the loop is exiting). */
  async releaseAll(): Promise<void> {
    const { ctx, logger } = this.state.p;
    this.stopKeepAlive();
    await this.pendingShrink;
    this.pendingShrink = null;
    this.current = null;
    if (this.native) {
      // A renewal still in flight must not leave a hold behind.
      await this.native.close();
      this.native = null;
    }
    await CreditRepository.releaseCreditHolds(
      ctx.dbWriter.creditHoldIds.splice(0),
      logger,
    );
  }

  /**
   * Holds expire after a short TTL so a killed process cannot block its pool
   * for long; a live turn (long reasoning, slow tools, a sub-agent) keeps its
   * holds by re-extending them on a timer until releaseAll.
   */
  private startKeepAlive(): void {
    if (this.keepAliveTimer) {
      return;
    }
    const { ctx, logger } = this.state.p;
    this.keepAliveTimer = setInterval(() => {
      void CreditRepository.extendCreditHolds(
        [...ctx.dbWriter.creditHoldIds],
        logger,
      );
    }, CREDIT_HOLD_KEEPALIVE_MS);
    // Never keeps the process alive on its own (shutdown drain).
    unrefTimer(this.keepAliveTimer);
  }

  private stopKeepAlive(): void {
    if (this.keepAliveTimer) {
      clearInterval(this.keepAliveTimer);
      this.keepAliveTimer = null;
    }
  }

  private async release(holdId: string): Promise<void> {
    const { ctx, logger } = this.state.p;
    const holds = ctx.dbWriter.creditHoldIds;
    const index = holds.indexOf(holdId);
    if (index >= 0) {
      holds.splice(index, 1);
    }
    if (this.current?.holdId === holdId) {
      this.current = null;
    }
    await CreditRepository.releaseCreditHolds([holdId], logger);
  }
}

/**
 * Node/Bun timers are objects with unref(). Taken as a parameter so the union
 * survives (a typed const narrows to whichever setInterval overload the active
 * lib picked).
 */
function unrefTimer(handle: number | { unref?: () => void }): void {
  if (typeof handle === "object") {
    handle.unref?.();
  }
}
