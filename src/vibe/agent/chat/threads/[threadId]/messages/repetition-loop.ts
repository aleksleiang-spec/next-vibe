/**
 * Degenerate repetition loops in model output.
 *
 * A model can fall into a loop and emit the same short phrase thousands of
 * times ("Done. Done. Done. ..."; prod 2026-12-06: GLM 5.3 Flash Uncensored
 * wrote 4,173 "Done." into one answer before its own stop). The stream cuts
 * such a loop as it happens (findTrailingRepetitionLoop) and the chat
 * collapses loops already stored (collapseRepetitionLoops), keeping one
 * occurrence of the phrase so nothing the model actually said is lost.
 *
 * Conservative: a loop is a 3-40 char unit that contains a letter pair and a
 * space, repeated back to back at least 10 more times over 240+ chars. Code
 * blocks, table rows, hex/byte dumps and space-free runs (base64) never count.
 *
 * Long units loop line by line: a block of 1-6 lines (prod 2026-12-06: a
 * "---" rule plus a 184-char image link line, 70 times) repeated back to back
 * at least 5 times over 600+ chars counts too. The phrase check above never
 * saw it (unit over 40 chars, window of 600).
 */

/** A unit repeated back to back at least 10 more times, at the end. */
const TRAILING_LOOP_RE = /([\s\S]{3,40}?)\1{9,}$/u;
const LOOP_RE = /([\s\S]{3,40}?)\1{9,}/gu;
const MIN_RUN_CHARS = 240;
/** Tail of the answer the streaming check looks at. */
const WINDOW_CHARS = 600;
const HEX_UNIT_RE = /^(?:0x)?[0-9a-f]+[,;]?$/i;
const FENCE = "```";

/** Line-block loops: a block of up to 6 non-empty lines. */
const MAX_BLOCK_LINES = 6;
/** The block appears at least this often back to back. */
const MIN_BLOCK_REPEATS = 5;
const MIN_BLOCK_RUN_CHARS = 600;
/** Tail of the answer the streaming block check looks at. */
const BLOCK_WINDOW_CHARS = 12_000;

interface TextLine {
  /** Trimmed line text (compared between repeats). */
  readonly text: string;
  /** Offset of the line's first character in the full text. */
  readonly start: number;
  /** Offset just past the line's last character (before its newline). */
  readonly end: number;
}

/** The non-empty lines of `text`, with offsets shifted by `offset`. */
function nonEmptyLines(text: string, offset: number): TextLine[] {
  const lines: TextLine[] = [];
  let start = 0;
  while (start <= text.length) {
    const newline = text.indexOf("\n", start);
    const end = newline === -1 ? text.length : newline;
    const raw = text.slice(start, end);
    if (raw.trim()) {
      lines.push({
        text: raw.trim(),
        start: offset + start,
        end: offset + end,
      });
    }
    if (newline === -1) {
      break;
    }
    start = newline + 1;
  }
  return lines;
}

/** lines[a..a+size) equals lines[b..b+size) line by line. */
function sameBlock(
  lines: readonly TextLine[],
  a: number,
  b: number,
  size: number,
): boolean {
  for (let i = 0; i < size; i++) {
    if (lines[a + i]?.text !== lines[b + i]?.text) {
      return false;
    }
  }
  return true;
}

function isBlockUnit(block: readonly TextLine[]): boolean {
  return (
    !block.some((line) => line.text.startsWith(FENCE)) &&
    isLoopUnit(`${block.map((line) => line.text).join("\n")}\n`)
  );
}

interface BlockRun {
  /** Index of the first line of the run. */
  readonly first: number;
  /** Lines per block. */
  readonly size: number;
  readonly repeats: number;
}

/** The repeated block run that ENDS at the last line, if any. */
function trailingBlockRun(lines: readonly TextLine[]): BlockRun | null {
  const count = lines.length;
  for (let size = 1; size <= MAX_BLOCK_LINES; size++) {
    let repeats = 1;
    while (
      (repeats + 1) * size <= count &&
      sameBlock(lines, count - (repeats + 1) * size, count - size, size)
    ) {
      repeats++;
    }
    if (repeats >= MIN_BLOCK_REPEATS) {
      return { first: count - repeats * size, size, repeats };
    }
  }
  return null;
}

/** The repeated block run that STARTS at line `first`, if any. */
function blockRunAt(
  lines: readonly TextLine[],
  first: number,
): BlockRun | null {
  for (let size = 1; size <= MAX_BLOCK_LINES; size++) {
    let repeats = 1;
    while (
      first + (repeats + 1) * size <= lines.length &&
      sameBlock(lines, first, first + repeats * size, size)
    ) {
      repeats++;
    }
    if (repeats >= MIN_BLOCK_REPEATS) {
      return { first, size, repeats };
    }
  }
  return null;
}

function blockRunChars(lines: readonly TextLine[], run: BlockRun): number {
  const firstLine = lines[run.first];
  const lastLine = lines[run.first + run.repeats * run.size - 1];
  return firstLine && lastLine ? lastLine.end - firstLine.start : 0;
}

function isLoopUnit(unit: string): boolean {
  const trimmed = unit.trim().toLowerCase();
  const letters = new Set(trimmed.match(/\p{L}/gu) ?? []);
  return (
    trimmed.length >= 3 &&
    letters.size >= 2 &&
    /\s/u.test(unit) &&
    !unit.includes("|") &&
    !HEX_UNIT_RE.test(trimmed)
  );
}

/**
 * The user asked for the repetition ("write 'I love you' 100 times"): their
 * message names the phrase and a count of at least 10.
 */
function userAskedForRepetition(unit: string, userText: string): boolean {
  const phrase = unit
    .trim()
    .toLowerCase()
    .replace(/[.!?,;:]+$/u, "");
  const lower = userText.toLowerCase();
  return (
    phrase.length > 0 &&
    lower.includes(phrase) &&
    /\b(?:[1-9]\d+|[1-9]\d{2,})\b/u.test(lower)
  );
}

export interface TrailingRepetitionLoop {
  /** Content length to keep: everything before the loop plus one unit. */
  readonly keepLength: number;
  readonly unitLength: number;
  readonly repeats: number;
}

/**
 * The answer currently ends in a repetition loop. `content` is the whole
 * assistant content so far; `userText` the latest user message.
 */
export function findTrailingRepetitionLoop(
  content: string,
  userText: string,
): TrailingRepetitionLoop | null {
  // Inside an open code block repetition is data.
  if (content.split(FENCE).length % 2 === 0) {
    return null;
  }
  const windowStart = Math.max(0, content.length - WINDOW_CHARS);
  const window = content.slice(windowStart);
  const match = TRAILING_LOOP_RE.exec(window);
  const unit = match?.[1];
  if (!match || unit === undefined || !isLoopUnit(unit)) {
    return findTrailingBlockLoop(content, userText);
  }
  // The loop can reach back before the window.
  let start = windowStart + match.index;
  while (
    start >= unit.length &&
    content.slice(start - unit.length, start) === unit
  ) {
    start -= unit.length;
  }
  const runChars = content.length - start;
  if (runChars < MIN_RUN_CHARS || userAskedForRepetition(unit, userText)) {
    return null;
  }
  return {
    keepLength: start + unit.length,
    unitLength: unit.length,
    repeats: Math.floor(runChars / unit.length),
  };
}

/**
 * A block of lines repeating at the end of the answer. Only complete lines
 * count: the cut keeps the run's first block and drops the rest, including
 * a repeat still streaming in.
 */
function findTrailingBlockLoop(
  content: string,
  userText: string,
): TrailingRepetitionLoop | null {
  const completeEnd = content.lastIndexOf("\n");
  if (completeEnd < MIN_BLOCK_RUN_CHARS) {
    return null;
  }
  const windowStart = Math.max(0, completeEnd - BLOCK_WINDOW_CHARS);
  const windowRun = trailingBlockRun(
    nonEmptyLines(content.slice(windowStart, completeEnd), windowStart),
  );
  if (!windowRun) {
    return null;
  }
  // The run can reach back before the window: measure it on every line.
  const lines = nonEmptyLines(content.slice(0, completeEnd), 0);
  const tailRun = trailingBlockRun(lines);
  if (!tailRun) {
    return null;
  }
  // Blocks are aligned to the end, so the kept copy may start mid-block
  // ("link, rule" instead of "rule, link"). Rotate the start back while the
  // line before it repeats the block's last line.
  let first = tailRun.first;
  while (
    first > 0 &&
    lines[first - 1]?.text === lines[first + tailRun.size - 1]?.text
  ) {
    first--;
  }
  const run: BlockRun = { ...tailRun, first };
  const block = lines.slice(run.first, run.first + run.size);
  const blockText = block.map((line) => line.text).join("\n");
  const lastOfFirstBlock = block.at(-1);
  if (
    !lastOfFirstBlock ||
    !isBlockUnit(block) ||
    blockRunChars(lines, run) < MIN_BLOCK_RUN_CHARS ||
    userAskedForRepetition(blockText, userText)
  ) {
    return null;
  }
  return {
    keepLength: lastOfFirstBlock.end,
    unitLength: blockText.length,
    repeats: run.repeats,
  };
}

/** Every line-block loop of `text` collapsed to its first block. */
function collapseBlockLoops(text: string): string {
  const lines = nonEmptyLines(text, 0);
  let out = "";
  let copiedUpTo = 0;
  let index = 0;
  while (index < lines.length) {
    const run = blockRunAt(lines, index);
    const block = run ? lines.slice(index, index + run.size) : [];
    const keepEnd = block.at(-1)?.end;
    const runEnd = run
      ? lines[index + run.repeats * run.size - 1]?.end
      : undefined;
    if (
      !run ||
      keepEnd === undefined ||
      runEnd === undefined ||
      !isBlockUnit(block) ||
      blockRunChars(lines, run) < MIN_BLOCK_RUN_CHARS
    ) {
      index++;
      continue;
    }
    out += text.slice(copiedUpTo, keepEnd);
    copiedUpTo = runEnd;
    index += run.repeats * run.size;
  }
  return copiedUpTo === 0 ? text : out + text.slice(copiedUpTo);
}

/** Every repetition loop outside code blocks collapsed to one occurrence. */
export function collapseRepetitionLoops(text: string): string {
  if (text.length < MIN_RUN_CHARS) {
    return text;
  }
  return text
    .split(FENCE)
    .map((part, index) =>
      index % 2 === 1
        ? part
        : collapseBlockLoops(
            part.replace(LOOP_RE, (run: string, unit: string) =>
              run.length >= MIN_RUN_CHARS && isLoopUnit(unit) ? unit : run,
            ),
          ),
    )
    .join(FENCE);
}
