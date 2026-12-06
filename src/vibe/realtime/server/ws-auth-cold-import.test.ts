import { describe, expect, it } from "bun:test";
import { readFileSync, statSync } from "node:fs";
import path from "node:path";

import { defaultLocale } from "../../core/i18n/core/config";
import { AuthRepository } from "../../identity/auth/repository";
import { UserPermissionRole } from "../../identity/roles/enum";
import { createEndpointLogger } from "../../logger/server";

const REPO_ROOT = path.resolve(import.meta.dir, "../../../..");
const transpiler = new Bun.Transpiler({ loader: "ts" });

function resolveLocalSpecifier(
  fromFile: string,
  specifier: string,
): string | null {
  let base: string | null = null;
  if (specifier.startsWith("@/")) {
    base = path.join(REPO_ROOT, "src", specifier.slice(2));
  } else if (specifier.startsWith("next-vibe/")) {
    base = path.join(REPO_ROOT, "src/vibe", specifier.slice(10));
  } else if (specifier.startsWith(".")) {
    base = path.resolve(path.dirname(fromFile), specifier);
  }
  if (!base) {
    return null;
  }
  const candidates = [
    base,
    `${base}.ts`,
    `${base}.tsx`,
    path.join(base, "index.ts"),
    path.join(base, "index.tsx"),
  ];
  for (const candidate of candidates) {
    try {
      if (!candidate.endsWith(".d.ts") && statSync(candidate).isFile()) {
        return candidate;
      }
    } catch {
      // Try next candidate path.
    }
  }
  return null;
}

function collectStaticImportGraph(entryFiles: readonly string[]): {
  localFiles: Set<string>;
  externalSpecifiers: Set<string>;
} {
  const localFiles = new Set<string>();
  const externalSpecifiers = new Set<string>();
  const queue = entryFiles.map((file) => path.resolve(REPO_ROOT, file));

  while (queue.length > 0) {
    const current = queue.pop();
    if (!current || localFiles.has(current)) {
      continue;
    }
    localFiles.add(current);
    const source = readFileSync(current, "utf8");
    const imports = transpiler.scanImports(source);
    for (const entry of imports) {
      if (entry.kind !== "import-statement") {
        continue;
      }
      const resolved = resolveLocalSpecifier(current, entry.path);
      if (resolved) {
        if (!localFiles.has(resolved)) {
          queue.push(resolved);
        }
      } else {
        externalSpecifiers.add(entry.path);
      }
    }
  }

  return { localFiles, externalSpecifiers };
}

describe("WebSocket auth cold-import isolation", () => {
  it("does not statically pull credit/geo schemas or the full jose barrel into WS auth", () => {
    const graph = collectStaticImportGraph([
      "src/vibe/realtime/server/ws-channel-auth.ts",
      "src/vibe/identity/auth/repository.ts",
      "src/vibe/identity/lead/middleware-ops.ts",
    ]);
    const relativeLocalFiles = new Set(
      [...graph.localFiles].map((file) =>
        path.relative(REPO_ROOT, file).replaceAll("\\", "/"),
      ),
    );

    expect(relativeLocalFiles.has("src/credits/anti-farming/db.ts")).toBe(
      false,
    );
    expect(relativeLocalFiles.has("src/credits/db.ts")).toBe(false);
    expect(
      relativeLocalFiles.has("src/credits/anti-farming/related-pool.ts"),
    ).toBe(false);
    expect(relativeLocalFiles.has("src/leads/geo/db.ts")).toBe(false);
    expect(graph.externalSpecifiers.has("jose")).toBe(false);
    expect(graph.externalSpecifiers.has("jose/jwt/verify")).toBe(true);
    expect(graph.externalSpecifiers.has("jose/jwt/sign")).toBe(true);
  });

  it("signs and verifies JWTs cleanly via jose jwt subpaths", async () => {
    const logger = createEndpointLogger(false, defaultLocale);
    const signed = await AuthRepository.signJwt(
      {
        isPublic: false,
        id: "00000000-0000-4000-8000-000000000001",
        leadId: "00000000-0000-4000-8000-000000000002",
        roles: [UserPermissionRole.CUSTOMER],
      },
      logger,
      defaultLocale,
    );
    expect(signed.success).toBe(true);
    if (!signed.success) {
      return;
    }

    const verified = await AuthRepository.verifyJwt(
      signed.data,
      logger,
      defaultLocale,
    );
    expect(verified.success).toBe(true);
    if (verified.success) {
      expect(verified.data).toEqual({
        isPublic: false,
        id: "00000000-0000-4000-8000-000000000001",
        leadId: "00000000-0000-4000-8000-000000000002",
        roles: [UserPermissionRole.CUSTOMER],
      });
    }
  });
});
