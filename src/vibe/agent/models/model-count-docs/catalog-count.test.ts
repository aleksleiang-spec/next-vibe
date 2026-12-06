import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { getProjectRoot } from "@/env/paths";

import { formatModelCountClaim } from "../model-count-claim";
import { getCatalogChatModelCount } from "./catalog-count";
import {
  applyModelCountClaim,
  MODEL_COUNT_DOC_FILES,
  MODEL_COUNT_MARKER,
  renderModelCountMarker,
} from "./doc-markers";

describe("model count claim", () => {
  it("rounds down to the nearest ten, never above the live count", () => {
    expect(formatModelCountClaim(119)).toBe("110+");
    expect(formatModelCountClaim(120)).toBe("120+");
    expect(formatModelCountClaim(126)).toBe("120+");
    expect(formatModelCountClaim(129)).toBe("120+");
    expect(formatModelCountClaim(130)).toBe("130+");
  });

  it("rewrites every marker and leaves other text alone", () => {
    const text = `A ${renderModelCountMarker("110+")} b ${renderModelCountMarker("197")} c 197`;
    expect(applyModelCountClaim(text, "120+")).toBe(
      `A ${renderModelCountMarker("120+")} b ${renderModelCountMarker("120+")} c 197`,
    );
  });

  it("README and docs carry the current catalog claim (run vibe gen when this fails)", () => {
    const count = getCatalogChatModelCount();
    expect(count).toBeGreaterThan(0);
    const claim = formatModelCountClaim(count);
    for (const path of MODEL_COUNT_DOC_FILES) {
      const text = readFileSync(join(getProjectRoot(), path), "utf8");
      const markers = text.match(MODEL_COUNT_MARKER) ?? [];
      expect({ path, markers: markers.length > 0 }).toEqual({
        path,
        markers: true,
      });
      for (const marker of markers) {
        expect({ path, marker }).toEqual({
          path,
          marker: renderModelCountMarker(claim),
        });
      }
    }
  });
});
