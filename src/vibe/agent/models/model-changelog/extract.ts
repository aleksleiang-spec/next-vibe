/**
 * Model Changelog - pure snapshot extraction + diff.
 *
 * Source of truth is the git history of the model registry files and the
 * price factor files (see ./generator.ts). Each commit's file text is parsed
 * into a snapshot (id, name, content tier, legacy flag, successor, cheapest
 * public USER price per metric) and consecutive snapshots are diffed into
 * dated events. The user price is the listed provider price times every
 * factor billing applies (standard markup, provider funding factor, token
 * settlement factor, route failed-job factor), so a markup or cost factor
 * edit shows up as a repricing exactly like a list price change.
 *
 * Text parsing, not module evaluation: historical commits cannot be imported,
 * and the registry files are prettier-formatted with a stable shape
 * (`  [XModelId.KEY]: {` blocks, provider objects, `ContentLevel.X`). No IO
 * here; unit-tested in extract.test.ts.
 */

import type {
  ModelChangelogContent,
  ModelChangelogEvent,
  ModelChangelogModelType,
  ModelChangelogPriceChange,
  ModelChangelogPriceMetric,
} from "./types";

/** One model as it stood at one commit. */
export interface ModelSnapshotEntry {
  id: string;
  type: ModelChangelogModelType;
  name: string;
  content: ModelChangelogContent;
  legacy: boolean;
  /** At least one provider route that is not admin-only. */
  isPublic: boolean;
  /**
   * Cheapest public user price per metric: the provider's listed price times
   * the price factors in force at that commit (markup included).
   */
  prices: Partial<Record<ModelChangelogPriceMetric, number>>;
}

/**
 * Multipliers billing applies on top of a listed provider price at one
 * commit. Provider keys are ApiProvider member names ("OPENROUTER").
 */
export interface PriceFactors {
  /** STANDARD_MARKUP_PERCENTAGE (0.6 = +60%) */
  markup: number;
  /** Funding factor per provider: every price path. */
  funding: Readonly<Record<string, number>>;
  /** Settlement factor per provider: token tariffs only. */
  settlement: Readonly<Record<string, number>>;
  /** Failed-job factor per provider, then providerModel prefix: media units. */
  failedJob: Readonly<Record<string, Readonly<Record<string, number>>>>;
}

/** No factors: snapshots then hold plain listed prices. */
export const IDENTITY_PRICE_FACTORS: PriceFactors = {
  markup: 0,
  funding: {},
  settlement: {},
  failedJob: {},
};

/** Text of the files that hold price factors, at one commit (absent = ""). */
export interface PriceFactorTexts {
  /** src/products/constants.ts */
  constants: string;
  /** src/vibe/agent/models/models.ts */
  models: string;
  /** src/vibe/agent/ai-stream/providers/openuncensored-pricing.ts */
  openUncensored: string;
  /** src/vibe/agent/video-generation/models.ts (pre-2026-12-06 failed-job table) */
  video: string;
}

export interface ModelSnapshot {
  models: Map<string, ModelSnapshotEntry>;
  /** legacy id → successor id */
  successors: Map<string, string>;
}

/** A registry file's text at one commit, tagged with the model type it holds. */
export interface RegistryFileText {
  type: ModelChangelogModelType;
  text: string;
}

/**
 * Price moves below this are rounding noise from the price updater. 0.5% so a
 * provider factor as small as Venice's 1.005 funding factor still shows.
 */
export const PRICE_CHANGE_MIN_PERCENT = 0.5;

/** Float tolerance: 1.005 / 1 - 1 computes as 0.4999999999999893%. */
const PERCENT_EPSILON = 1e-6;

const PRICE_FIELDS: ReadonlyArray<
  readonly [string, ModelChangelogPriceMetric]
> = [
  ["inputTokenCost", "input"],
  ["outputTokenCost", "output"],
  ["creditCostPerImage", "image"],
  ["creditCostPerSecond", "second"],
  ["creditCostPerClip", "clip"],
  ["creditCostPerCharacter", "character"],
  ["creditCost", "fixed"],
];

/** Metrics priced per token: the settlement factor applies to these only. */
const TOKEN_METRICS: ReadonlySet<ModelChangelogPriceMetric> = new Set([
  "input",
  "output",
]);

/** Media unit metrics: the failed-job factor applies to these only. */
const MEDIA_METRICS: ReadonlySet<ModelChangelogPriceMetric> = new Set([
  "image",
  "second",
  "clip",
]);

const CONTENT_BY_KEY: Readonly<Record<string, ModelChangelogContent>> = {
  MAINSTREAM: "mainstream",
  OPEN: "open",
  UNCENSORED: "uncensored",
};

/** Drop `// ...` line comments so notes never read as fields. */
function stripLineComments(text: string): string {
  return text.replaceAll(/(^|[^:"'\\])\/\/[^\n]*/g, "$1");
}

/** `export enum XModelId { KEY = "value", ... }` → "XModelId.KEY" → "value". */
function parseEnums(text: string): Map<string, string> {
  const values = new Map<string, string>();
  for (const match of text.matchAll(/export enum (\w+) \{([\s\S]*?)\n\}/g)) {
    const enumName = match[1];
    for (const entry of match[2].matchAll(/(\w+)\s*=\s*"([^"]+)"/g)) {
      values.set(`${enumName}.${entry[1]}`, entry[2]);
    }
  }
  return values;
}

/** `export const NAME = 1.2;` numeric constants of one file. */
function numericConstants(text: string): Map<string, number> {
  const values = new Map<string, number>();
  for (const match of text.matchAll(
    /export const (\w+)\s*=\s*([0-9]+(?:\.[0-9]+)?)\s*;/g,
  )) {
    values.set(match[1], Number(match[2]));
  }
  return values;
}

/** Body of `const|export const NAME ... = {` / `= [` up to its closing line. */
function declarationBody(text: string, name: string): string | null {
  const start = new RegExp(
    `(?:export )?const ${name}\\b[^=]*=\\s*(?:new Map\\()?[[{]`,
  ).exec(text);
  if (start === null) {
    return null;
  }
  const rest = text.slice(start.index + start[0].length);
  const end = rest.search(/\n[}\]]\)?;/);
  return end === -1 ? rest : rest.slice(0, end);
}

/** `"prefix": 1.5` pairs of a failed-job table body. */
function prefixFactors(body: string): Record<string, number> {
  const factors: Record<string, number> = {};
  for (const match of body.matchAll(/"([^"]+)":\s*([0-9]+(?:\.[0-9]+)?)/g)) {
    factors[match[1]] = Number(match[2]);
  }
  return factors;
}

/**
 * Read the price factors in force at one commit from the factor files' text.
 * Understands every shape the factors have had since tracking started:
 * - markup: `export const STANDARD_MARKUP_PERCENTAGE = 0.6;`
 * - funding: `FUNDING_FACTOR_ENTRIES` tuples (12-06 on) or the single
 *   `apiProvider === ApiProvider.X ? 1.134 : 1` (12-04 to 12-06)
 * - settlement: `PROVIDER_SETTLEMENT_FACTORS` entries, values literal or a
 *   constant from openuncensored-pricing.ts
 * - failed jobs: `PROVIDER_FAILED_JOB_FACTORS` in models.ts or the earlier
 *   `OPENROUTER_VIDEO_FAILED_JOB_FACTORS` in the video registry
 */
export function parsePriceFactors(texts: PriceFactorTexts): PriceFactors {
  const constants = new Map([
    ...numericConstants(texts.openUncensored),
    ...numericConstants(stripLineComments(texts.models)),
    ...numericConstants(stripLineComments(texts.constants)),
  ]);
  const models = stripLineComments(texts.models);

  const funding: Record<string, number> = {};
  const entries = declarationBody(models, "FUNDING_FACTOR_ENTRIES");
  if (entries !== null) {
    for (const match of entries.matchAll(
      /\[ApiProvider\.(\w+),\s*([0-9]+(?:\.[0-9]+)?)\]/g,
    )) {
      funding[match[1]] = Number(match[2]);
    }
  }
  const fundingFn = /export function getProviderFundingFactor[\s\S]*?\n\}/.exec(
    models,
  );
  if (fundingFn !== null) {
    for (const match of fundingFn[0].matchAll(
      /ApiProvider\.(\w+)\s*\?\s*([0-9]+(?:\.[0-9]+)?)\s*:/g,
    )) {
      funding[match[1]] = Number(match[2]);
    }
  }

  const settlement: Record<string, number> = {};
  const settlementBody = declarationBody(models, "PROVIDER_SETTLEMENT_FACTORS");
  if (settlementBody !== null) {
    for (const match of settlementBody.matchAll(
      /\[ApiProvider\.(\w+)\]:\s*([\w.]+)/g,
    )) {
      const literal = Number(match[2]);
      const value = Number.isFinite(literal)
        ? literal
        : constants.get(match[2]);
      if (value !== undefined) {
        settlement[match[1]] = value;
      }
    }
  }

  const failedJob: Record<string, Record<string, number>> = {};
  const legacyTable = declarationBody(
    stripLineComments(texts.video),
    "OPENROUTER_VIDEO_FAILED_JOB_FACTORS",
  );
  if (legacyTable !== null) {
    failedJob.OPENROUTER = prefixFactors(legacyTable);
  }
  const table = declarationBody(models, "PROVIDER_FAILED_JOB_FACTORS");
  if (table !== null) {
    for (const match of table.matchAll(
      /\[ApiProvider\.(\w+)\]:\s*\{([^}]*)\}/g,
    )) {
      failedJob[match[1]] = prefixFactors(match[2]);
    }
  }

  return {
    markup: constants.get("STANDARD_MARKUP_PERCENTAGE") ?? 0,
    funding,
    settlement,
    failedJob,
  };
}

/** Six significant digits: factor products carry float noise. */
function roundPrice(value: number): number {
  return Number(value.toPrecision(6));
}

/** User price of one listed provider price under the factors of its commit. */
function userPrice(
  listed: number,
  metric: ModelChangelogPriceMetric,
  apiProvider: string | undefined,
  providerModel: string | undefined,
  factors: PriceFactors,
): number {
  let price = listed * (1 + factors.markup);
  if (apiProvider !== undefined) {
    price *= factors.funding[apiProvider] ?? 1;
    if (TOKEN_METRICS.has(metric)) {
      price *= factors.settlement[apiProvider] ?? 1;
    }
    const failed = factors.failedJob[apiProvider];
    if (
      MEDIA_METRICS.has(metric) &&
      failed !== undefined &&
      providerModel !== undefined
    ) {
      const prefix = Object.keys(failed).find((key) =>
        providerModel.startsWith(key),
      );
      price *= prefix === undefined ? 1 : (failed[prefix] ?? 1);
    }
  }
  return roundPrice(price);
}

function parsePrices(
  block: string,
  factors: PriceFactors,
): Partial<Record<ModelChangelogPriceMetric, number>> {
  const prices: Partial<Record<ModelChangelogPriceMetric, number>> = {};
  // Provider objects open with `{` + `id: XModelId.KEY,` inside `providers: [`.
  const providerChunks = block.split(/\{\s*\n\s*id:\s*[\w.]+,/).slice(1);
  for (const chunk of providerChunks) {
    const body = chunk.split(/\n\s{4,6}\},?\s*\n/)[0] ?? chunk;
    if (/adminOnly:\s*true/.test(body)) {
      continue;
    }
    const apiProvider = /\n {8}apiProvider:\s*ApiProvider\.(\w+)/.exec(
      body,
    )?.[1];
    const providerModel = /\n {8}providerModel:\s*"([^"]+)"/.exec(body)?.[1];
    for (const [field, metric] of PRICE_FIELDS) {
      const match = new RegExp(
        `\\n {8}${field}:\\s*([0-9]+(?:\\.[0-9]+)?)\\b`,
      ).exec(body);
      if (match === null) {
        continue;
      }
      const value = userPrice(
        Number(match[1]),
        metric,
        apiProvider,
        providerModel,
        factors,
      );
      const current = prices[metric];
      if (current === undefined || value < current) {
        prices[metric] = value;
      }
    }
  }
  return prices;
}

function hasPublicProvider(block: string): boolean {
  const providerChunks = block.split(/\{\s*\n\s*id:\s*[\w.]+,/).slice(1);
  return providerChunks.some((chunk) => {
    const body = chunk.split(/\n\s{4,6}\},?\s*\n/)[0] ?? chunk;
    return !/adminOnly:\s*true/.test(body);
  });
}

/** Parse one registry file's text into model entries + successor pairs. */
export function parseRegistryFile(
  file: RegistryFileText,
  snapshot: ModelSnapshot,
  factors: PriceFactors = IDENTITY_PRICE_FACTORS,
): void {
  const text = stripLineComments(file.text);
  const enums = parseEnums(text);

  const defsStart = text.search(/export const \w+Definitions\b/);
  if (defsStart !== -1) {
    const defsText = text.slice(defsStart);
    const headerPattern = /^ {2}\[(\w+\.\w+)\]: \{$/gm;
    const headers = [...defsText.matchAll(headerPattern)];
    for (const [index, header] of headers.entries()) {
      const id = enums.get(header[1]);
      if (id === undefined) {
        continue;
      }
      const start = (header.index ?? 0) + header[0].length;
      const nextStart = headers[index + 1]?.index ?? defsText.length;
      const tail = defsText.slice(start, nextStart);
      const end = tail.search(/^ {2}\},?$/m);
      const block = end === -1 ? tail : tail.slice(0, end);
      const name = /\n {4}name:\s*"([^"]+)"/.exec(block)?.[1];
      const contentKey = /\n {4}content:\s*ContentLevel\.(\w+)/.exec(
        block,
      )?.[1];
      const content =
        contentKey === undefined ? undefined : CONTENT_BY_KEY[contentKey];
      if (name === undefined || content === undefined) {
        continue;
      }
      snapshot.models.set(`${file.type}:${id}`, {
        id,
        type: file.type,
        name,
        content,
        legacy: /ModelUtility\.LEGACY\b/.test(block),
        isPublic: hasPublicProvider(block),
        prices: parsePrices(block, factors),
      });
    }
  }

  for (const match of text.matchAll(
    /export const \w+Successors\b[^=]*=\s*\{([\s\S]*?)\n\};/g,
  )) {
    for (const pair of match[1].matchAll(/\[(\w+\.\w+)\]:\s*(\w+\.\w+)/g)) {
      const from = enums.get(pair[1]);
      const to = enums.get(pair[2]);
      if (from !== undefined && to !== undefined) {
        snapshot.successors.set(`${file.type}:${from}`, `${file.type}:${to}`);
      }
    }
  }
}

/** Build a snapshot from every registry file's text at one commit. */
export function buildSnapshot(
  files: readonly RegistryFileText[],
  factors: PriceFactors = IDENTITY_PRICE_FACTORS,
): ModelSnapshot {
  const snapshot: ModelSnapshot = { models: new Map(), successors: new Map() };
  for (const file of files) {
    parseRegistryFile(file, snapshot, factors);
  }
  return snapshot;
}

function percentChange(from: number, to: number): number {
  if (from === 0) {
    return to === 0 ? 0 : 100;
  }
  return ((to - from) / from) * 100;
}

function isPriceMove(from: number, to: number): boolean {
  return (
    Math.abs(percentChange(from, to)) >=
    PRICE_CHANGE_MIN_PERCENT - PERCENT_EPSILON
  );
}

function priceChanges(
  before: ModelSnapshotEntry,
  after: ModelSnapshotEntry,
): ModelChangelogPriceChange[] {
  const changes: ModelChangelogPriceChange[] = [];
  for (const [, metric] of PRICE_FIELDS) {
    const from = before.prices[metric];
    const to = after.prices[metric];
    if (from === undefined || to === undefined) {
      continue;
    }
    if (isPriceMove(from, to)) {
      changes.push({ metric, from, to });
    }
  }
  return changes;
}

function baseEvent(
  entry: ModelSnapshotEntry,
  date: string,
  commit: string,
): Pick<
  ModelChangelogEvent,
  "date" | "commit" | "modelId" | "modelType" | "name" | "content"
> {
  return {
    date,
    commit,
    modelId: entry.id,
    modelType: entry.type,
    name: entry.name,
    content: entry.content,
  };
}

/** Diff two consecutive snapshots into the events that commit introduced. */
export function diffSnapshots(
  before: ModelSnapshot,
  after: ModelSnapshot,
  date: string,
  commit: string,
): ModelChangelogEvent[] {
  const events: ModelChangelogEvent[] = [];
  for (const [key, next] of after.models) {
    const prev = before.models.get(key);
    const wasPublic = prev?.isPublic === true;
    if (!next.isPublic) {
      if (wasPublic && prev !== undefined && !prev.legacy) {
        events.push({ ...baseEvent(prev, date, commit), type: "removed" });
      }
      continue;
    }
    if (prev === undefined || !wasPublic) {
      if (!next.legacy) {
        events.push({ ...baseEvent(next, date, commit), type: "added" });
      }
      continue;
    }
    if (!prev.legacy && next.legacy) {
      const successorKey = after.successors.get(key);
      const successor =
        successorKey === undefined ? undefined : after.models.get(successorKey);
      events.push({
        ...baseEvent(next, date, commit),
        type: "legacy",
        ...(successor === undefined
          ? {}
          : { successorId: successor.id, successorName: successor.name }),
      });
      continue;
    }
    if (prev.legacy && !next.legacy) {
      events.push({ ...baseEvent(next, date, commit), type: "restored" });
    }
    if (prev.content !== next.content) {
      events.push({
        ...baseEvent(next, date, commit),
        type: "tier",
        fromContent: prev.content,
      });
    }
    if (!next.legacy) {
      const changes = priceChanges(prev, next);
      if (changes.length > 0) {
        events.push({
          ...baseEvent(next, date, commit),
          type: "repriced",
          priceChanges: changes,
        });
      }
    }
  }
  for (const [key, prev] of before.models) {
    if (prev.isPublic && !prev.legacy && !after.models.has(key)) {
      events.push({ ...baseEvent(prev, date, commit), type: "removed" });
    }
  }
  return events;
}

/**
 * A repricing undone within this many days is a mistake, not a price change
 * (2026-12-03: Hailuo 2.3 Fast was priced from a wrong wallet aggregate,
 * 3.8 -> 24 credits/s, and put back hours later). Both moves are dropped.
 */
export const PRICE_REVERT_WINDOW_DAYS = 3;

const DAY_MS = 86_400_000;

function daysBetween(from: string, to: string): number {
  return (
    (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY_MS
  );
}

/**
 * Drop per-metric moves that a later move of the same model reverses within
 * PRICE_REVERT_WINDOW_DAYS (the later `to` lands back on the earlier `from`).
 * Every move in between goes too: the price never really left. `events` is in
 * commit order (oldest first); repriced events left without moves are removed.
 */
function dropRevertedMoves(events: ModelChangelogEvent[]): void {
  const moves = new Map<
    string,
    { event: ModelChangelogEvent; change: ModelChangelogPriceChange }[]
  >();
  for (const event of events) {
    if (event.type !== "repriced" || event.priceChanges === undefined) {
      continue;
    }
    for (const change of event.priceChanges) {
      const key = `${event.modelType}:${event.modelId}:${change.metric}`;
      const list = moves.get(key) ?? [];
      list.push({ event, change });
      moves.set(key, list);
    }
  }
  const dropped = new Set<ModelChangelogPriceChange>();
  for (const list of moves.values()) {
    for (let i = 0; i < list.length; i++) {
      const start = list[i];
      if (start === undefined || dropped.has(start.change)) {
        continue;
      }
      for (let j = i + 1; j < list.length; j++) {
        const end = list[j];
        if (
          end === undefined ||
          daysBetween(start.event.date, end.event.date) >
            PRICE_REVERT_WINDOW_DAYS
        ) {
          break;
        }
        if (!isPriceMove(start.change.from, end.change.to)) {
          for (const entry of list.slice(i, j + 1)) {
            dropped.add(entry.change);
          }
          i = j;
          break;
        }
      }
    }
  }
  for (const event of events) {
    if (event.priceChanges !== undefined) {
      event.priceChanges = event.priceChanges.filter((c) => !dropped.has(c));
    }
  }
}

/**
 * Collapse same-day repricings of one model into a single event (first `from`
 * to last `to`), drop moves reverted within PRICE_REVERT_WINDOW_DAYS and moves
 * that net out, and sort newest first.
 */
export function finalizeEvents(
  events: readonly ModelChangelogEvent[],
): ModelChangelogEvent[] {
  const result: ModelChangelogEvent[] = [];
  const repricedByDay = new Map<string, ModelChangelogEvent>();
  for (const event of events) {
    if (event.type !== "repriced" || event.priceChanges === undefined) {
      result.push(event);
      continue;
    }
    const key = `${event.date}|${event.modelType}:${event.modelId}`;
    const existing = repricedByDay.get(key);
    if (existing?.priceChanges === undefined) {
      const copy: ModelChangelogEvent = {
        ...event,
        priceChanges: [...event.priceChanges],
      };
      repricedByDay.set(key, copy);
      result.push(copy);
      continue;
    }
    const merged = [...existing.priceChanges];
    for (const change of event.priceChanges) {
      const index = merged.findIndex((m) => m.metric === change.metric);
      if (index === -1) {
        merged.push(change);
      } else {
        merged[index] = { ...merged[index], to: change.to };
      }
    }
    existing.priceChanges = merged;
    existing.commit = event.commit;
  }
  dropRevertedMoves(result);
  return result
    .map((event) =>
      event.priceChanges === undefined
        ? event
        : {
            ...event,
            priceChanges: event.priceChanges.filter((c) =>
              isPriceMove(c.from, c.to),
            ),
          },
    )
    .filter(
      (event) =>
        event.type !== "repriced" || (event.priceChanges?.length ?? 0) > 0,
    )
    .map((event, order) => ({ event, order }))
    .toSorted((a, b) =>
      a.event.date === b.event.date
        ? b.order - a.order
        : b.event.date.localeCompare(a.event.date),
    )
    .map(({ event }) => event);
}
