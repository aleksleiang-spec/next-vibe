import "server-only";

import { parseError } from "next-vibe/core/utils/parse-error";

export async function fetchOpenAiAudioPrice(
  modelId: string,
  unit: "1M characters" | "minute",
): Promise<{ usd: number; source: string } | { error: string }> {
  const source = `https://developers.openai.com/api/docs/models/${encodeURIComponent(modelId)}`;
  try {
    // oxlint-disable-next-line restricted/no-raw-fetch -- external pricing documentation
    const response = await fetch(source, {
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      return { error: `${source} returned HTTP ${response.status}` };
    }

    const html = await response.text();
    const priceLabel = new RegExp(
      `<span\\b[^>]*>\\s*Cost / ${unit}\\s*</span>\\s*</div>\\s*<div\\b[^>]*>\\s*\\$([0-9]+(?:\\.[0-9]+)?)\\s*</div>`,
      "g",
    );
    // The model page embeds prices for other models in its page data, too.
    const [match, duplicate] = html.matchAll(priceLabel);
    const usd = Number(match?.[1]);
    if (duplicate || !Number.isFinite(usd) || usd <= 0) {
      return { error: `Could not verify USD per ${unit} on ${source}` };
    }
    return { usd, source };
  } catch (error) {
    return { error: `${source}: ${parseError(error).message}` };
  }
}
