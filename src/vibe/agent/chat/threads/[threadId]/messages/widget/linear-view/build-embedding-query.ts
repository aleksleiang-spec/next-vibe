const MAX_MESSAGES = 8;
const PER_MSG_BUDGET = 600;

/**
 * Maximum URL-encoded byte length for `userMessage` on `system-prompt/debug/GET`.
 * Node's default HTTP header limit is 16 KiB across request-line + headers
 * (cookies, UA, referer, proxy headers). Capping the query parameter's encoded
 * size at 4 KiB leaves >12 KiB of headroom even for multi-byte Unicode chats.
 */
export const MAX_EMBEDDING_QUERY_ENCODED_BYTES = 4_096;

const ENCODED_NEWLINE_BYTES = encodeURIComponent("\n").length;

export interface EmbeddingQueryMessage {
  role: string;
  content: string | null;
}

function safeEncodedLength(text: string): number {
  try {
    return encodeURIComponent(text).length;
  } catch {
    return text.length * 9;
  }
}

function sliceByCodePoints(text: string, maxCodeUnits: number): string {
  if (text.length <= maxCodeUnits) {
    return text;
  }
  let result = "";
  for (const char of text) {
    if (result.length + char.length > maxCodeUnits) {
      break;
    }
    result += char;
  }
  return result;
}

function sliceToEncodedBudget(text: string, maxEncodedBytes: number): string {
  if (maxEncodedBytes <= 0) {
    return "";
  }
  if (safeEncodedLength(text) <= maxEncodedBytes) {
    return text;
  }
  let result = "";
  let usedBytes = 0;
  for (const char of text) {
    const charBytes = safeEncodedLength(char);
    if (usedBytes + charBytes > maxEncodedBytes) {
      break;
    }
    result += char;
    usedBytes += charBytes;
  }
  return result;
}

export function buildEmbeddingQuery(
  messages: readonly EmbeddingQueryMessage[],
  draft: string,
  maxEncodedBytes = MAX_EMBEDDING_QUERY_ENCODED_BYTES,
): string {
  if (maxEncodedBytes <= 0) {
    return "";
  }

  const candidates: string[] = [];
  for (const message of messages
    .filter((m) => m.role === "user" || m.role === "assistant")
    .slice(-MAX_MESSAGES)) {
    const text = sliceByCodePoints(message.content ?? "", PER_MSG_BUDGET);
    if (text) {
      const label = message.role === "user" ? "User" : "Assistant";
      candidates.push(`${label}: ${text}`);
    }
  }

  const trimmed = draft.trim();
  if (trimmed) {
    candidates.push(`User: ${sliceByCodePoints(trimmed, PER_MSG_BUDGET)}`);
  }

  // Keep the most recent turns + current draft first, staying strictly within
  // the URL-encoded byte budget for the GET request target.
  const kept: string[] = [];
  let remainingBytes = maxEncodedBytes;
  for (let index = candidates.length - 1; index >= 0; index -= 1) {
    const entry = candidates[index];
    if (!entry) {
      continue;
    }
    const separatorBytes = kept.length > 0 ? ENCODED_NEWLINE_BYTES : 0;
    const availableBytes = remainingBytes - separatorBytes;
    if (availableBytes <= 0) {
      break;
    }
    const entryBytes = safeEncodedLength(entry);
    if (entryBytes <= availableBytes) {
      kept.push(entry);
      remainingBytes -= separatorBytes + entryBytes;
    } else {
      const truncated = sliceToEncodedBudget(entry, availableBytes);
      if (truncated.length > 0 && kept.length === 0) {
        kept.push(truncated);
      }
      break;
    }
  }

  kept.reverse();
  return kept.join("\n");
}
