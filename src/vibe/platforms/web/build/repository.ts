/**
 * Build the application Repository
 * Handles build the application operations
 */

import { buildPackageRunnerCommand, coreEnv } from "../../../core/env";
import { GenerateAllRepository } from "../../../core/generators/repository";
import type { CountryLanguage } from "../../../core/i18n/core/config";
import type { ResponseType } from "../../../core/route/response.schema";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "../../../core/route/response.schema";
import { parseError } from "../../../core/utils/parse-error";
import { databaseEnv, usesPglite } from "../../../database/env";
import { DatabaseMigrationRepository } from "../../../database/migrate/repository";
import { SeedRepository } from "../../../database/seed/repository";
import { scopedTranslation as dockerOperationsScopedTranslation } from "../../../database/utils/docker-operations/i18n";
import { scopedTranslation as dbUtilsScopedTranslation } from "../../../database/utils/i18n";
import { VibeMode } from "../../../env/env-util";
import type { JwtPayloadType } from "../../../identity/auth/types";
import type { EndpointLogger } from "../../../logger/types";
import { scopedTranslation as builderScopedTranslation } from "../../../tooling/builder/i18n";
import { withRuntimeEnvPlaceholders } from "../../cli/runtime/runtime-env-placeholders";
import { ServerFramework } from "../enum";
import { resolveBuildNodeOptions } from "../node-options";
import { readPidFilePort, VIBE_START_PID_FILE } from "../pid";
import { patchPublicUrlPort } from "../public-url";
import type { BuildRequestOutput, BuildResponseOutput } from "./definition";
import type { ServerBuildT } from "./i18n";

/**
 * Build Repository
 */
export class BuildRepository {
  static async execute(
    data: BuildRequestOutput,
    locale: CountryLanguage,
    logger: EndpointLogger,
    t: ServerBuildT,
    user: JwtPayloadType,
  ): Promise<ResponseType<BuildResponseOutput>> {
    type BuildResponseType = BuildResponseOutput;
    const startTime = Date.now();
    const output: string[] = [];
    const errors: string[] = [];
    const steps: Array<{ label: string; ok: boolean; skipped: boolean }> = [];

    // If a vibe start server is running on a non-standard port (due to collision),
    // patch NEXT_PUBLIC_APP_URL to match so the build bakes in the correct port.
    const runningPort = readPidFilePort(VIBE_START_PID_FILE);
    if (runningPort !== null) {
      patchPublicUrlPort(runningPort, { setIfMissing: false });
    }

    try {
      output.push(t("post.repository.messages.buildStart"));

      // Generate API endpoints first - the package build (vibe-runtime) resolves
      // generated/endpoints/{meta/en,endpoint} out of help-tool's widget and the
      // generated registries, so generated files must exist before it runs.
      // (Stale until the interactive help browser moved into help-tool/widget.cli.tsx:
      // this used to name repository/interactive.cli.tsx, a file nothing imported.)
      if (!data.generate) {
        output.push(t("post.repository.messages.skipGeneration"));
        steps.push({ label: "Generate", ok: true, skipped: true });
      } else {
        output.push(t("post.repository.messages.generatingEndpoints"));
        try {
          const generateResult = await GenerateAllRepository.generateAll(
            { force: false },
            logger,
            user,
          );

          if (generateResult.success) {
            output.push(t("post.repository.messages.generationSuccess"));
            steps.push({ label: "Generate", ok: true, skipped: false });
          } else {
            steps.push({ label: "Generate", ok: false, skipped: false });
            errors.push(t("post.repository.messages.generationFailed"));
            if (!data.force) {
              const response: BuildResponseType = {
                success: false,
                output: output.join("\n"),
                duration: Date.now() - startTime,
                errors,
                steps,
              };
              return success(response);
            }
          }
        } catch (generatorError) {
          // The non-throwing branch above reports generationFailed without a
          // cause, so the thrown-error variant needs its own key.
          const errorMsg = t(
            "post.repository.messages.generationFailedDetail",
            { error: parseError(generatorError).message },
          );
          steps.push({ label: "Generate", ok: false, skipped: false });
          errors.push(errorMsg);
          if (!data.force) {
            const response: BuildResponseType = {
              success: false,
              output: output.join("\n"),
              duration: Date.now() - startTime,
              errors,
              steps,
            };
            return success(response);
          }
        }
      }

      if (!data.nextBuild) {
        output.push(t("post.repository.messages.skipNextBuild"));
        steps.push({ label: "Next.js", ok: true, skipped: true });
        if (data.package) {
          // Still run the package build (CLI + browser files) when nextBuild is skipped
          output.push(t("post.repository.messages.packageBuildStart"));
          try {
            const { builderRepository } =
              await import("../../../tooling/builder/repository");
            const { t: builderT } = builderScopedTranslation.scopedT(locale);
            const builderResult = await builderRepository.execute(
              { configPath: "build.config.ts" },
              logger,
              builderT,
            );
            if (builderResult.success && builderResult.data) {
              output.push(builderResult.data.output);
              output.push(t("post.repository.messages.packageBuildSuccess"));
              steps.push({ label: "Package", ok: true, skipped: false });
            } else {
              steps.push({ label: "Package", ok: false, skipped: false });
              const builderReason =
                builderResult.message ??
                t("post.repository.messages.unknownError");
              errors.push(
                t("post.repository.messages.packageBuildFailed", {
                  error: builderReason,
                }),
              );
              if (!data.force) {
                const response: BuildResponseType = {
                  success: false,
                  output: output.join("\n"),
                  duration: Date.now() - startTime,
                  errors,
                  steps,
                };
                return success(response);
              }
            }
          } catch (buildError) {
            const parsedError = parseError(buildError);
            const failure = t("post.repository.messages.packageBuildFailed", {
              error: parsedError.message,
            });
            steps.push({ label: "Package", ok: false, skipped: false });
            errors.push(failure);
            if (!data.force) {
              return fail({
                message: failure,
                errorType: ErrorResponseTypes.INTERNAL_ERROR,
              });
            }
          }
        }
      } else if (data.framework === ServerFramework.TANSTACK) {
        // Build TanStack Start (SSR) via vibe builder (uses build.config.ts).
        // build.config.ts already includes both the CLI/browser files (package)
        // and tanstack-start, so a single run covers both - no separate package build needed.
        output.push(t("post.repository.messages.tanstackBuildStart"));
        try {
          const { builderRepository } =
            await import("../../../tooling/builder/repository");
          const { t: builderT } = builderScopedTranslation.scopedT(locale);
          const tanstackBuildResult = await builderRepository.execute(
            { configPath: "build.config.ts" },
            logger,
            builderT,
          );
          if (tanstackBuildResult.success && tanstackBuildResult.data) {
            output.push(tanstackBuildResult.data.output);
            output.push(t("post.repository.messages.tanstackBuildSuccess"));
            steps.push({ label: "TanStack", ok: true, skipped: false });
            if (data.package) {
              steps.push({ label: "Package", ok: true, skipped: false });
            }
          } else {
            steps.push({ label: "TanStack", ok: false, skipped: false });
            const failure = t("post.repository.messages.tanstackBuildFailed");
            errors.push(failure);
            if (!data.force) {
              return fail({
                message: failure,
                errorType: ErrorResponseTypes.INTERNAL_ERROR,
              });
            }
          }
        } catch (buildError) {
          const parsedError = parseError(buildError);
          // The builder can also fail without throwing, and that path reports
          // the cause-free key - so the thrown variant carries its own.
          const errorMsg = t(
            "post.repository.messages.tanstackBuildFailedDetail",
            { error: parsedError.message },
          );
          steps.push({ label: "TanStack", ok: false, skipped: false });
          errors.push(errorMsg);
          if (!data.force) {
            return fail({
              message: errorMsg,
              errorType: ErrorResponseTypes.INTERNAL_ERROR,
            });
          }
        }
      } else {
        // Build Next.js application with proper NODE_ENV
        output.push(t("post.repository.messages.buildingNextjs"));

        // Run Next.js build command (works in both dev and Docker)
        const { spawnSync } = await import("node:child_process");
        const buildArgs =
          data.webpack === true ? ["build", "--webpack"] : ["build"];
        const runner = buildPackageRunnerCommand(
          coreEnv.PACKAGE_MANAGER,
          "next",
          buildArgs,
        );
        const buildResult = spawnSync(runner.command, runner.args, {
          stdio: "inherit",
          cwd: process.cwd(),
          shell: runner.shell,
          // Docker placeholder build: sentinel every NEXT_PUBLIC_* the child
          // sees, including ones written after environment.ts ran.
          env: withRuntimeEnvPlaceholders({
            ...process.env,
            NODE_ENV: "production",
            NEXT_DIST_DIR: ".next-prod",
            // Caller's NODE_OPTIONS --max-old-space-size wins (e.g. Dockerfile);
            // otherwise derive a cgroup-aware default (capped at 16384 MB).
            NODE_OPTIONS: resolveBuildNodeOptions(process.env.NODE_OPTIONS),
            ...(data.vibeMode ? { NEXT_PUBLIC_VIBE_MODE: data.vibeMode } : {}),
          }),
        });
        if (buildResult.status === 0) {
          output.push(t("post.repository.messages.nextjsBuildSuccess"));
          steps.push({ label: "Next.js", ok: true, skipped: false });
        } else {
          const exitCode = buildResult.status ?? null;
          const exitSignal = buildResult.signal ?? null;
          const isOom =
            exitSignal === "SIGKILL" || exitCode === 137 || exitCode === 134;
          const detail = isOom
            ? t("post.repository.messages.nextjsBuildOom", {
                signal: String(exitSignal ?? exitCode ?? -1),
              })
            : t("post.repository.messages.nextjsBuildExitCode", {
                code: String(exitCode ?? -1),
              });
          const errorMsg = t("post.repository.messages.nextjsBuildFailed", {
            error: detail,
          });
          steps.push({ label: "Next.js", ok: false, skipped: false });
          errors.push(errorMsg);
          logger.error("Next.js build failed", {
            exitCode,
            exitSignal,
            isOom,
          });

          if (!data.force) {
            return fail({
              message: errorMsg,
              errorType: ErrorResponseTypes.INTERNAL_ERROR,
            });
          }
        }

        // Run package build (CLI + browser files) if requested
        if (data.package) {
          output.push(t("post.repository.messages.packageBuildStart"));
          try {
            const { builderRepository } =
              await import("../../../tooling/builder/repository");
            const { t: builderT } = builderScopedTranslation.scopedT(locale);
            const builderResult = await builderRepository.execute(
              { configPath: "build.config.ts" },
              logger,
              builderT,
            );
            if (builderResult.success && builderResult.data) {
              output.push(builderResult.data.output);
              output.push(t("post.repository.messages.packageBuildSuccess"));
              steps.push({ label: "Package", ok: true, skipped: false });
            } else {
              steps.push({ label: "Package", ok: false, skipped: false });
              const builderReason =
                builderResult.message ??
                t("post.repository.messages.unknownError");
              errors.push(
                t("post.repository.messages.packageBuildFailed", {
                  error: builderReason,
                }),
              );
              if (!data.force) {
                const response: BuildResponseType = {
                  success: false,
                  output: output.join("\n"),
                  duration: Date.now() - startTime,
                  errors,
                  steps,
                };
                return success(response);
              }
            }
          } catch (buildError) {
            const parsedError = parseError(buildError);
            const failure = t("post.repository.messages.packageBuildFailed", {
              error: parsedError.message,
            });
            steps.push({ label: "Package", ok: false, skipped: false });
            errors.push(failure);
            if (!data.force) {
              return fail({
                message: failure,
                errorType: ErrorResponseTypes.INTERNAL_ERROR,
              });
            }
          }
        }
      }

      // Ensure preview database is running when in local/preview mode
      // (environment.ts swaps DATABASE_URL port for build/start)
      if (
        (data.migrate || data.seed) &&
        coreEnv.NEXT_PUBLIC_VIBE_MODE !== VibeMode.CLOUD &&
        !usesPglite()
      ) {
        try {
          const { DbUtilsRepository } =
            await import("../../../database/utils/repository");
          const { t: dbUtilsT } = dbUtilsScopedTranslation.scopedT(locale);
          const dockerCheckResult = await DbUtilsRepository.isDockerAvailable(
            dbUtilsT,
            logger,
          );

          if (dockerCheckResult.success && dockerCheckResult.data) {
            output.push(t("post.repository.messages.prodDbStart"));
            output.push(
              "🐘 Starting preview PostgreSQL (docker-compose.preview.yml)...",
            );

            const { DockerOperationsRepository } =
              await import("../../../database/utils/docker-operations/repository");
            const { t: dockerOpsT } =
              dockerOperationsScopedTranslation.scopedT(locale);
            const dbStartResult =
              await DockerOperationsRepository.dockerComposeUp(
                logger,
                dockerOpsT,
                "docker-compose.preview.yml",
                60000,
                "vibe-preview",
              );

            if (dbStartResult.success) {
              output.push(
                `✅ Preview PostgreSQL started (port ${databaseEnv.PREVIEW_DB_PORT})`,
              );
            } else {
              output.push(
                "⚠️ Failed to start preview PostgreSQL, continuing anyway",
              );
              logger.warn("Failed to start preview postgres", {
                error: dbStartResult.message,
              });
            }

            // Wait for database to be ready
            await BuildRepository.waitForPreviewDb(logger);
          }
        } catch (error) {
          logger.warn("Preview DB setup failed, continuing anyway", {
            error: parseError(error).message,
          });
        }
      }

      // Run production database operations after successful build
      if (data.migrate || data.seed) {
        output.push(t("post.repository.messages.prodDbStart"));
        try {
          if (data.migrate) {
            const migrateResult =
              await DatabaseMigrationRepository.migrate(logger);

            if (!migrateResult.success) {
              steps.push({ label: "Migrate", ok: false, skipped: false });
              errors.push(t("post.repository.messages.failedProdMigrations"));
              if (!data.force) {
                return fail({
                  message: t("post.repository.messages.failedProdMigrations"),
                  errorType: ErrorResponseTypes.DATABASE_ERROR,
                  cause: migrateResult,
                });
              }
            } else {
              steps.push({ label: "Migrate", ok: true, skipped: false });
            }
          }

          if (data.seed) {
            await SeedRepository.seed("prod", logger);
            steps.push({ label: "Seed", ok: true, skipped: false });
          }

          output.push(t("post.repository.messages.prodDbSuccess"));
        } catch (dbError) {
          const parsedError = parseError(dbError);
          const isConnectionError =
            parsedError.message.includes("ECONNREFUSED") ||
            parsedError.message.includes("connect");
          // A refused connection gets its own key so the copy can name the
          // likely cause instead of just echoing the driver's text.
          const errorMsg = isConnectionError
            ? t("post.repository.messages.prodDbConnectionFailed", {
                error: parsedError.message,
              })
            : t("post.repository.messages.prodDbFailed", {
                error: parsedError.message,
              });

          steps.push({ label: "DB", ok: false, skipped: false });
          errors.push(errorMsg);
          if (!data.force) {
            return fail({
              message: errorMsg,
              errorType: ErrorResponseTypes.DATABASE_ERROR,
            });
          }
        }
      } else {
        output.push(t("post.repository.messages.skipProdDb"));
        if (data.migrate === false) {
          steps.push({ label: "Migrate", ok: true, skipped: true });
        }
        if (data.seed === false) {
          steps.push({ label: "Seed", ok: true, skipped: true });
        }
      }

      const duration = Date.now() - startTime;

      const response: BuildResponseType = {
        success: errors.length === 0,
        output: output.join("\n"),
        duration,
        errors: errors.length > 0 ? errors : undefined,
        steps,
      };

      return success(response);
    } catch (error) {
      const parsedError = parseError(error);
      const failure = t("post.repository.messages.buildFailed", {
        error: parsedError.message,
      });

      errors.push(failure);

      return fail({
        message: failure,
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Wait for preview database connection to be ready
   */
  private static async waitForPreviewDb(logger: EndpointLogger): Promise<void> {
    const maxAttempts = 60;
    const delayMs = 500;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, delayMs);
      });

      try {
        const { Pool } = await import("pg");
        const pool = new Pool({
          connectionString: databaseEnv.DATABASE_URL,
          application_name: "vibe-build-probe",
          connectionTimeoutMillis: 5000,
        });

        try {
          await pool.query("SELECT 1");
          await pool.end();
          logger.debug(
            `Preview DB ready after ${attempt} attempts (${(attempt * delayMs) / 1000}s)`,
          );
          return;
        } catch {
          // oxlint-disable-next-line no-empty-function
          await pool.end().catch(() => {});
          if (attempt % 10 === 0) {
            logger.debug(
              `Still waiting for preview DB... (${attempt}/${maxAttempts})`,
            );
          }
        }
      } catch {
        if (attempt === maxAttempts) {
          logger.warn("Preview DB connection timeout - continuing anyway");
        }
      }
    }
  }
}
