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
 */

/** A unit repeated back to back at least 10 more times, at the end. */
const TRAILING_LOOP_RE = /([\s\S]{3,40}?)\1{9,}$/u;
const LOOP_RE = /([\s\S]{3,40}?)\1{9,}/gu;
const MIN_RUN_CHARS = 240;
/** Tail of the answer the streaming check looks at. */
const WINDOW_CHARS = 600;
const HEX_UNIT_RE = /^(?:0x)?[0-9a-f]+[,;]?$/i;
const FENCE = "```";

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
    return null;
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
        : part.replace(LOOP_RE, (run: string, unit: string) =>
            run.length >= MIN_RUN_CHARS && isLoopUnit(unit) ? unit : run,
          ),
    )
    .join(FENCE);
}
