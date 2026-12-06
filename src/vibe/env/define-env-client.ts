/**
 * Client Environment Definition
 * Enforces explicit process.env references for Next.js bundler
 */

import type { z } from "zod";
import { z as zod } from "zod";

import { isRuntimeEnvPlaceholder } from "../platforms/cli/runtime/runtime-env-placeholders";

declare global {
  /** Client env keys whose runtime-env sentinel was never patched (module:key). */
  var __vibeEnvPlaceholderLeaks: string[] | undefined;
}

export function takeClientEnvPlaceholderLeaks(): string[] | undefined {
  const leaks = globalThis.__vibeEnvPlaceholderLeaks;
  if (leaks?.length) {
    globalThis.__vibeEnvPlaceholderLeaks = [];
  }
  return leaks;
}

interface FieldDef<T extends z.ZodTypeAny = z.ZodTypeAny> {
  schema: T;
  value: z.input<T>; // Must pass explicit process.env.VAR_NAME
  example: string | false;
  comment?: string;
  /** When true, the key is commented out in .env.example (still present but inactive) */
  commented?: boolean;
  /** When true, the value is masked in admin settings views. Falls back to name-pattern heuristic if not set. */
  sensitive?: boolean;
  /** Grouping within a module (e.g. "auth", "database"). Used by the settings UI. */
  category?: string;
  /** When true, the onboarding flow highlights this field as must-configure. */
  onboardingRequired?: boolean;
  /**
   * Called when value is missing/undefined to produce a default.
   * Result is used for validation but NOT written to .env (client env is bundled at build time).
   */
  generate?: () => string;
}

type Fields = Record<string, FieldDef>;

type InferEnv<T extends Fields> = {
  [K in keyof T]: z.infer<T[K]["schema"]>;
};

export interface EnvExample {
  key: string;
  example: string | false;
  comment?: string;
  commented?: boolean;
  sensitive?: boolean;
  category?: string;
  onboardingRequired?: boolean;
}

/**
 * Define client environment with explicit process.env references
 *
 * @example
 * export const { env } = defineEnvClient({
 *   NEXT_PUBLIC_APP_URL: {
 *     schema: z.string().url(),
 *     value: process.env.NEXT_PUBLIC_APP_URL,  // Required for bundler
 *     example: "http://localhost:3000"
 *   },
 * });
 */
export function defineEnvClient<T extends Fields>(
  fields: T,
  options?: {
    /** Which client env module this is, for the placeholder-leak report. */
    name?: string;
  },
): {
  envClient: InferEnv<T>;
  schema: z.ZodObject<{ [K in keyof T]: T[K]["schema"] }>;
  examples: EnvExample[];
} {
  const schemaShape = Object.fromEntries(
    Object.entries(fields).map(([key, def]) => [key, def.schema]),
  );
  const schema = zod.object(schemaShape) as z.ZodObject<{
    [K in keyof T]: T[K]["schema"];
  }>;

  const values = Object.fromEntries(
    Object.entries(fields).map(([key, def]) => {
      const v = def.value;
      if ((v === undefined || v === "") && def.generate) {
        return [key, def.generate()];
      }
      return [key, v];
    }),
  );

  // Treat empty strings as undefined so .default()/.optional() apply - Docker
  // sets ENV KEY= (empty) for build args that weren't passed, and Zod's
  // .default() only kicks in for undefined, never "". Also neutralizes
  // Docker-prod-build runtime-env sentinels (VIBE_BUILD_PLACEHOLDER_ENV=true -
  // see environment.ts): NEXT_PUBLIC_* values are runtime-patch placeholders
  // at this point, which fail format-constrained schemas (.url(), .email()) -
  // treat exactly those sentinel-valued keys as unset too, the same way
  // env-util.ts's validateEnv does for the server-side equivalent.
  const valuesForParse = Object.fromEntries(
    Object.entries(values).map(([k, v]) => {
      if (v === "") {
        return [k, undefined];
      }
      if (typeof v !== "string" || !isRuntimeEnvPlaceholder(v)) {
        return [k, v];
      }
      if (process.env["VIBE_BUILD_PLACEHOLDER_ENV"] === "true") {
        return [k, undefined];
      }
      // A sentinel the start-time patch never replaced reached a runtime that
      // reads it. Failing its schema here would throw at module load and
      // take down every page with Next's bare "This page couldn't load"
      // (prod 2026-11-25/26: the HA edge cached the unpatched image copy of
      // the env chunk). Fall back to the schema default and record the key;
      // installGlobalErrorListeners reports it once a logger exists.
      const field = fields[k];
      if (!field || field.schema.safeParse(v).success) {
        return [k, v];
      }
      if (typeof window !== "undefined") {
        const leaks = (globalThis.__vibeEnvPlaceholderLeaks ??= []);
        leaks.push(`${options?.name ?? "client"}:${k}`);
      }
      return [k, undefined];
    }),
  );
  const envClient = schema.parse(valuesForParse) as InferEnv<T>;

  const examples: EnvExample[] = Object.entries(fields).map(([key, def]) => ({
    key,
    example: def.example,
    comment: def.comment,
    commented: def.commented,
    sensitive: def.sensitive,
    category: def.category,
    onboardingRequired: def.onboardingRequired,
  }));

  return { envClient, schema, examples };
}
