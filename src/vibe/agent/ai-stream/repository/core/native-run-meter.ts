/**
 * Live usage meter of one native agent turn (Claude Code, Codex, Antigravity).
 *
 * A native turn is ONE SDK request that hides many model requests: the CLI
 * runs its own tool loop. The loop's per-request credit holds and output caps
 * cannot bound it, and the SDK only sees usage at the turn's finish part,
 * which never arrives on a cancel or crash. The meter is the turn's billing
 * source instead (the loop takes it as its wire charge, like OpenUncensored's
 * attempts):
 *
 * - The provider forwards every NativeEvent (`observe`). `request` usage parts
 *   are kept one by one and priced one by one at the model's token price list
 *   (Q1: subscription-backed turns pay the price list), so a pricing tier
 *   applies to the request that crossed it, never to a summed turn total.
 * - A `turn` total (Claude Code's `result`) can only raise what was measured:
 *   the part above the summed requests is priced as one more request.
 * - A CLI that reports no usage at all is charged an explicit conservative
 *   estimate (flagged `estimated`): every request re-sends the seed plus the
 *   CLI's own system prompt and tools, output at 2 chars per token.
 * - Fixture replay has no native events: the step's finish usage arrives
 *   through `observeStepUsage` and counts as a turn total.
 *
 * The run grant (loop/credit-holds.ts) reads `liveCredits` after every usage
 * update (`onUpdate`) to renew its hold or stop the run through `signal`.
 */

import type { UsageRequestType } from "@/credits/db";

import type {
  NativeEvent,
  NativeUsage,
} from "../../../coding-agent/runtime/native-events";
import {
  ApiProvider,
  calculateTokenCostUsd,
  listedCostToCredits,
} from "../../../models/models";
import type { ChatModelOption } from "../../models";
import type { OpenUncensoredCharge } from "../../providers/openuncensored";
import { upstreamBudgetUsd } from "./output-cost-cap";

/**
 * Input tokens a native CLI adds to every model request on its own (system
 * prompt + built-in tool schemas). Measured: a fresh Claude Code 2.1.336
 * request carried 58,398 input tokens for a one-line prompt.
 */
export const NATIVE_OVERHEAD_INPUT_TOKENS = 60_000;

/** Characters per token for estimates: deliberately low, so they err high. */
const ESTIMATE_CHARS_PER_TOKEN = 2;

/** What the native agent provider needs from the loop's meter. */
export interface NativeRunMeterPort {
  /**
   * Spend cap in USD for CLIs with a budget flag (Claude `--max-budget-usd`),
   * read when the CLI launches (the grant is reserved by then). A backstop:
   * the meter and the grant are the live bound. null = no grant yet.
   */
  budgetUsd(): number | null;
  /**
   * Aborts when the turn's credits cannot pay another request. The provider
   * interrupts the CLI and ends the turn with its normal interrupted finish.
   */
  readonly signal: AbortSignal;
  /** Every event of the native run, synchronously, in order. */
  observe(event: NativeEvent): void;
  /** Characters sent to the CLI as prompt (seed + appended system prompt). */
  noteSeedChars(chars: number): void;
  liveTurnStarted?(): void;
  liveTurnSettled?(): void;
}

/** Token totals of a turn in the loop's billing shape (input = FULL input). */
export interface NativeMeteredTokens {
  inputTokens: number;
  outputTokens: number;
  cachedInputTokens: number;
  cacheWriteTokens: number;
  hourWriteTokens: number;
}

export interface NativeMeterReading extends NativeMeteredTokens {
  /** Listed token price of the measured usage, USD, no markup. */
  usd: number;
  /** Credits with markup (the turn's model charge). */
  credits: number;
  /** Priced model requests (estimates included). */
  requestCount: number;
  /** Some or all of the usage is an estimate (the CLI reported none). */
  estimated: boolean;
  /** Turn cost the CLI reported itself (evidence only, never billed). */
  cliCostUsd: number | null;
}

/** The reading of a run that never reached a model request. */
const EMPTY_READING: NativeMeterReading = {
  inputTokens: 0,
  outputTokens: 0,
  cachedInputTokens: 0,
  cacheWriteTokens: 0,
  hourWriteTokens: 0,
  usd: 0,
  credits: 0,
  requestCount: 0,
  estimated: false,
  cliCostUsd: null,
};

function addUsage(sum: NativeUsage, part: NativeUsage): NativeUsage {
  return {
    inputTokens: sum.inputTokens + part.inputTokens,
    outputTokens: sum.outputTokens + part.outputTokens,
    cacheReadTokens: sum.cacheReadTokens + part.cacheReadTokens,
    cacheWriteTokens: sum.cacheWriteTokens + part.cacheWriteTokens,
    cacheWrite1hTokens:
      (sum.cacheWrite1hTokens ?? 0) + (part.cacheWrite1hTokens ?? 0),
  };
}

const ZERO_USAGE: NativeUsage = {
  inputTokens: 0,
  outputTokens: 0,
  cacheReadTokens: 0,
  cacheWriteTokens: 0,
  cacheWrite1hTokens: 0,
};

function nonNegative(value: number | undefined): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0
    ? value
    : 0;
}

function sanitize(usage: NativeUsage): NativeUsage {
  return {
    inputTokens: nonNegative(usage.inputTokens),
    outputTokens: nonNegative(usage.outputTokens),
    cacheReadTokens: nonNegative(usage.cacheReadTokens),
    cacheWriteTokens: nonNegative(usage.cacheWriteTokens),
    cacheWrite1hTokens: Math.min(
      nonNegative(usage.cacheWrite1hTokens),
      nonNegative(usage.cacheWriteTokens),
    ),
  };
}

function hasTokens(usage: NativeUsage): boolean {
  return (
    usage.inputTokens +
      usage.outputTokens +
      usage.cacheReadTokens +
      usage.cacheWriteTokens >
    0
  );
}

/** Full prompt of one request: uncached + cache read + cache write. */
function fullInput(usage: NativeUsage): number {
  return usage.inputTokens + usage.cacheReadTokens + usage.cacheWriteTokens;
}

export class NativeRunMeter implements NativeRunMeterPort {
  private readonly controller = new AbortController();
  readonly signal = this.controller.signal;
  /** `request` parts, one per model request (additive). */
  private readonly requests: NativeUsage[] = [];
  /** Largest `turn` total seen (replaces the sum when larger). */
  private turnTotal: NativeUsage | null = null;
  private seedChars = 0;
  private streamedChars = 0;
  /** Tool results the agent received: each one starts another request. */
  private toolRounds = 0;
  /** Any event arrived: the CLI ran (and may have spent). */
  private ran = false;
  private cliCostUsd: number | null = null;
  private spendCapCredits: number | null = null;
  private readonly listeners: Array<() => void> = [];
  private taken = false;

  constructor(private readonly model: ChatModelOption) {}

  budgetUsd(): number | null {
    if (this.spendCapCredits === null) {
      return null;
    }
    return upstreamBudgetUsd(this.spendCapCredits);
  }

  private liveTurn?: PromiseWithResolvers<void>;

  liveTurnStarted(): void {
    this.liveTurn ??= Promise.withResolvers<void>();
  }

  liveTurnSettled(): void {
    this.liveTurn?.resolve();
  }

  async waitForLiveTurn(): Promise<void> {
    await this.liveTurn?.promise;
  }

  noteSeedChars(chars: number): void {
    this.seedChars = nonNegative(chars);
  }

  observe(event: NativeEvent): void {
    this.ran = true;
    switch (event.type) {
      case "usage": {
        const usage = sanitize(event.usage);
        if (event.scope === "request") {
          if (hasTokens(usage)) {
            this.requests.push(usage);
          }
        } else {
          this.turnTotal = this.turnTotal
            ? maxUsage(this.turnTotal, usage)
            : usage;
        }
        this.notify();
        return;
      }
      case "text-delta":
      case "reasoning-delta":
        this.streamedChars += event.text.length;
        return;
      case "tool-start":
        this.streamedChars +=
          event.tool.length + JSON.stringify(event.input).length;
        return;
      case "tool-end":
        this.toolRounds += 1;
        // A CLI without usage reports is only visible through its output.
        if (!this.hasReportedUsage()) {
          this.notify();
        }
        return;
      case "turn-end":
        if (event.costUsd !== undefined && Number.isFinite(event.costUsd)) {
          this.cliCostUsd = Math.max(0, event.costUsd);
        }
        this.notify();
        return;
      case "session":
      case "text-end":
      case "reasoning-end":
        return;
    }
  }

  /**
   * The SDK step's finish usage (V4 usage: input total incl. cache). Live runs
   * already reported it through `observe`; fixture replay only has this.
   */
  observeStepUsage(usage: {
    inputTokens: number;
    outputTokens: number;
    cachedInputTokens: number;
    cacheWriteTokens: number;
    hourWriteTokens: number;
  }): void {
    if (this.hasReportedUsage()) {
      return;
    }
    const cacheRead = nonNegative(usage.cachedInputTokens);
    const cacheWrite = nonNegative(usage.cacheWriteTokens);
    const total = sanitize({
      inputTokens: Math.max(
        0,
        nonNegative(usage.inputTokens) - cacheRead - cacheWrite,
      ),
      outputTokens: usage.outputTokens,
      cacheReadTokens: cacheRead,
      cacheWriteTokens: cacheWrite,
      cacheWrite1hTokens: usage.hourWriteTokens,
    });
    if (!hasTokens(total)) {
      return;
    }
    this.ran = true;
    this.turnTotal = total;
    this.notify();
  }

  /** Called after every usage change (synchronously, from observe). */
  onUpdate(listener: () => void): void {
    this.listeners.push(listener);
  }

  /** The grant sets the turn's hard credit ceiling (Claude budget flag). */
  setSpendCap(credits: number): void {
    this.spendCapCredits = Math.max(0, credits);
  }

  /** Ask the provider to end the run (credits cannot pay another request). */
  stop(): void {
    if (!this.controller.signal.aborted) {
      this.controller.abort();
    }
  }

  /** Credits the run has spent so far (measured, or the estimate). */
  liveCredits(): number {
    return this.reading().credits;
  }

  /** The measured (or estimated) usage of the run, priced. */
  reading(): NativeMeterReading {
    const requests = this.pricedRequests();
    if (requests.length === 0) {
      return { ...EMPTY_READING, cliCostUsd: this.cliCostUsd };
    }
    const totals = requests.reduce(addUsage, ZERO_USAGE);
    const usd = requests.reduce(
      (sum, request) => sum + requestUsd(this.model, request),
      0,
    );
    return {
      inputTokens: fullInput(totals),
      outputTokens: totals.outputTokens,
      cachedInputTokens: totals.cacheReadTokens,
      cacheWriteTokens: totals.cacheWriteTokens,
      hourWriteTokens: totals.cacheWrite1hTokens ?? 0,
      usd,
      credits: listedCostToCredits(usd, this.model.apiProvider),
      requestCount: requests.length,
      estimated: !this.hasReportedUsage(),
      cliCostUsd: this.cliCostUsd,
    };
  }

  /** The turn's charge, once (later calls return null: never billed twice). */
  take(): NativeMeterReading | null {
    if (this.taken) {
      return null;
    }
    this.taken = true;
    return this.reading();
  }

  private hasReportedUsage(): boolean {
    return this.requests.length > 0 || this.turnTotal !== null;
  }

  private pricedRequests(): NativeUsage[] {
    if (!this.hasReportedUsage()) {
      return this.ran ? this.estimatedRequests() : [];
    }
    const requests = [...this.requests];
    if (this.turnTotal) {
      const summed = requests.reduce(addUsage, ZERO_USAGE);
      const rest = sanitize({
        inputTokens: this.turnTotal.inputTokens - summed.inputTokens,
        outputTokens: this.turnTotal.outputTokens - summed.outputTokens,
        cacheReadTokens:
          this.turnTotal.cacheReadTokens - summed.cacheReadTokens,
        cacheWriteTokens:
          this.turnTotal.cacheWriteTokens - summed.cacheWriteTokens,
        cacheWrite1hTokens:
          (this.turnTotal.cacheWrite1hTokens ?? 0) -
          (summed.cacheWrite1hTokens ?? 0),
      });
      if (hasTokens(rest)) {
        requests.push(rest);
      }
    }
    return requests;
  }

  /**
   * No usage reported: every request (the first + one per tool round) re-sends
   * the seed and the CLI's overhead uncached; output = everything streamed.
   */
  private estimatedRequests(): NativeUsage[] {
    const prompt =
      Math.ceil(this.seedChars / ESTIMATE_CHARS_PER_TOKEN) +
      NATIVE_OVERHEAD_INPUT_TOKENS;
    const output = Math.ceil(this.streamedChars / ESTIMATE_CHARS_PER_TOKEN);
    const requests: NativeUsage[] = [];
    for (let index = 0; index <= this.toolRounds; index += 1) {
      requests.push({
        ...ZERO_USAGE,
        inputTokens: prompt,
        outputTokens: index === 0 ? output : 0,
      });
    }
    return requests;
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }
}

function maxUsage(left: NativeUsage, right: NativeUsage): NativeUsage {
  return {
    inputTokens: Math.max(left.inputTokens, right.inputTokens),
    outputTokens: Math.max(left.outputTokens, right.outputTokens),
    cacheReadTokens: Math.max(left.cacheReadTokens, right.cacheReadTokens),
    cacheWriteTokens: Math.max(left.cacheWriteTokens, right.cacheWriteTokens),
    cacheWrite1hTokens: Math.max(
      left.cacheWrite1hTokens ?? 0,
      right.cacheWrite1hTokens ?? 0,
    ),
  };
}

/** Listed USD of ONE model request (its own prompt selects the tier). */
function requestUsd(model: ChatModelOption, usage: NativeUsage): number {
  return calculateTokenCostUsd(
    model,
    fullInput(usage),
    usage.outputTokens,
    usage.cacheReadTokens,
    usage.cacheWriteTokens,
    0,
    usage.cacheWrite1hTokens ?? 0,
  );
}

/** A meter for a native agent model, null for every other model. */
export function createNativeRunMeter(
  model: ChatModelOption,
): NativeRunMeter | null {
  return model.apiProvider === ApiProvider.NATIVE_AGENT ||
    model.apiProvider === ApiProvider.CLAUDE_CODE
    ? new NativeRunMeter(model)
    : null;
}

/**
 * The turn's model charge from the meter, in the loop's wire-charge shape:
 * billed on finish, cancel, crash and budget stop alike, once.
 * null = already taken.
 */
export function takeNativeWireCharge(
  meter: NativeRunMeter,
  requestType: UsageRequestType,
): OpenUncensoredCharge | null {
  const reading = meter.take();
  if (!reading) {
    return null;
  }
  return {
    credits: reading.credits,
    upstreamCost: {
      upstreamCostUsd: 0,
      fallbackCostUsd: reading.usd,
      upstreamProvider: null,
      billingBasis: "token_price",
      requestType,
    },
    tokenUsage: {
      cachedInputTokens: reading.cachedInputTokens,
      cacheWriteTokens: reading.cacheWriteTokens,
    },
    providerJob: {},
    requestCount: reading.requestCount,
  };
}
