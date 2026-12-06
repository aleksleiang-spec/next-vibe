/**
 * Model count docs generator (`vibe gen`).
 *
 * Rewrites every `<!-- model-count -->…<!-- /model-count -->` marker in the
 * README and docs using the production catalog and the shared rounding rule.
 */

import "server-only";

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import type {
  GeneratorDefinition,
  GeneratorResult,
} from "next-vibe/core/generators/shared/shared-inputs";
import { writeFileIfChanged } from "next-vibe/core/generators/shared/utils";

import { getProjectRoot } from "@/env/paths";

import { MODEL_REGISTRY_FILES } from "../model-changelog/git-history";
import { formatModelCountClaim } from "../model-count-claim";
import { applyModelCountClaim, MODEL_COUNT_DOC_FILES } from "./doc-markers";

export const generator: GeneratorDefinition = {
  key: "model-count-docs",
  phase: "default",
  needs: {},
  dependsOn: ["ai-stream-enums"],
  cacheKey: "model-count-docs",
  findInputs() {
    const root = getProjectRoot();
    const ownDir = join(root, "src/vibe/agent/models/model-count-docs");
    return [
      join(ownDir, "generator.ts"),
      join(ownDir, "catalog-count.ts"),
      join(ownDir, "doc-markers.ts"),
      join(ownDir, "../model-count-claim.ts"),
      join(root, "src/vibe/agent/models/all-models.ts"),
      ...MODEL_REGISTRY_FILES.map(([path]) => join(root, path)),
      ...MODEL_COUNT_DOC_FILES.map((path) => join(root, path)),
    ];
  },
  async generate(ctx): Promise<GeneratorResult> {
    // Loaded lazily: the model registry is heavy and only this generator needs it.
    const { getCatalogChatModelCount } = await import("./catalog-count");
    const root = getProjectRoot();
    const count = getCatalogChatModelCount();
    const claim = formatModelCountClaim(count);
    let updated = 0;
    for (const path of MODEL_COUNT_DOC_FILES) {
      const file = join(root, path);
      if (!existsSync(file)) {
        continue;
      }
      const text = readFileSync(file, "utf8");
      if (writeFileIfChanged(file, applyModelCountClaim(text, claim))) {
        updated++;
      }
    }
    ctx.logger.debug("model-count-docs", { count, claim, updated });
    return {
      summary: `model count docs (${claim}, ${updated} updated)`,
      counts: { models: count, updated },
    };
  },
};
