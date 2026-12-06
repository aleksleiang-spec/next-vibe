/**
 * Chat Settings Repository
 * Database operations for user chat settings
 */

import "server-only";

import { and, count, eq, isNull, sql } from "drizzle-orm";
import { getPreferredName } from "next-vibe/core/core-utils/path";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import type { ResponseType } from "next-vibe/core/route/response.schema";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import { cronTasks } from "next-vibe/tasks/cron/db";

import { resolveChatModelForUser } from "../../ai-stream/models";
import { getEnvAvailability } from "../../env-availability";
import { normalizeSelectedSkill } from "../../skills/constants";
import { getDefaultWebPinnedIdsForUser } from "../constants";
import { chatFolders, chatThreads } from "../db";
import { chatSettings } from "./db";
import type {
  ChatSettingsGetResponseOutput,
  ChatSettingsUpdateRequestOutput,
  ChatSettingsUpdateResponseOutput,
} from "./definition";
import type { SettingsT } from "./i18n";
import {
  AUTOPILOT_DEFAULT_SCHEDULE,
  DREAM_DEFAULT_SCHEDULE,
  ensureAutopilotTask,
  ensureDreamTask,
  ensureMamaTask,
  MAMA_DEFAULT_SCHEDULE,
} from "./pulse/repository";
import { ChatSettingsRepositoryClient } from "./repository-client";
import {
  mergeWebPins,
  normalizeToolPreferences,
  withToolPreference,
} from "./tool-preferences";

/**
 * Chat Settings Repository
 */
export class ChatSettingsRepository {
  /**
   * Get user's chat settings
   */
  static async getSettings(
    user: JwtPrivatePayloadType,
    logger: EndpointLogger,
    t: SettingsT,
  ): Promise<ResponseType<ChatSettingsGetResponseOutput>> {
    const userId = user.id;

    try {
      logger.debug("Fetching settings", { userId });

      const settings = await db
        .select()
        .from(chatSettings)
        .where(eq(chatSettings.userId, userId));

      // Query pulse subfolders, thread counts, and task IDs in parallel
      const [
        dreamerFolderRow,
        autopilotFolderRow,
        dreamerTaskRow,
        autopilotTaskRow,
      ] = await Promise.all([
        db
          .select({ id: chatFolders.id })
          .from(chatFolders)
          .where(
            and(
              eq(chatFolders.userId, userId),
              eq(chatFolders.rootFolderId, DefaultFolderId.BACKGROUND),
              eq(chatFolders.name, "Dreams"),
              isNull(chatFolders.parentId),
            ),
          )
          .limit(1),
        db
          .select({ id: chatFolders.id })
          .from(chatFolders)
          .where(
            and(
              eq(chatFolders.userId, userId),
              eq(chatFolders.rootFolderId, DefaultFolderId.BACKGROUND),
              eq(chatFolders.name, "Autopilot"),
              isNull(chatFolders.parentId),
            ),
          )
          .limit(1),
        db
          .select({ id: cronTasks.id })
          .from(cronTasks)
          .where(
            and(
              eq(cronTasks.userId, userId),
              sql`lower(${cronTasks.displayName}) = 'dreaming'`,
            ),
          )
          .limit(1),
        db
          .select({ id: cronTasks.id })
          .from(cronTasks)
          .where(
            and(
              eq(cronTasks.userId, userId),
              sql`lower(${cronTasks.displayName}) = 'autopilot'`,
            ),
          )
          .limit(1),
      ]);

      const dreamerSubFolderId = dreamerFolderRow[0]?.id ?? null;
      const autopilotSubFolderId = autopilotFolderRow[0]?.id ?? null;
      const dreamerTaskId = dreamerTaskRow[0]?.id ?? null;
      const autopilotTaskId = autopilotTaskRow[0]?.id ?? null;

      const [dreamerCountRow, autopilotCountRow] = await Promise.all([
        dreamerSubFolderId
          ? db
              .select({ n: count() })
              .from(chatThreads)
              .where(
                and(
                  eq(chatThreads.userId, userId),
                  eq(chatThreads.folderId, dreamerSubFolderId),
                ),
              )
          : Promise.resolve([{ n: 0 }]),
        autopilotSubFolderId
          ? db
              .select({ n: count() })
              .from(chatThreads)
              .where(
                and(
                  eq(chatThreads.userId, userId),
                  eq(chatThreads.folderId, autopilotSubFolderId),
                ),
              )
          : Promise.resolve([{ n: 0 }]),
      ]);

      const dreamerThreadCount = dreamerCountRow[0]?.n ?? 0;
      const autopilotThreadCount = autopilotCountRow[0]?.n ?? 0;

      if (settings.length === 0) {
        logger.debug("No settings found for user, returning defaults");
        const defaults = ChatSettingsRepositoryClient.getDefaults(
          user,
          await getEnvAvailability(),
        );
        return success({
          ...defaults,
          dreamerPrompt:
            t("post.dreaming.prompt.defaultPrompt") ?? defaults.dreamerPrompt,
          autopilotPrompt:
            t("post.autopilot.prompt.defaultPrompt") ??
            defaults.autopilotPrompt,
          dreamerSubFolderId,
          dreamerThreadCount,
          autopilotSubFolderId,
          autopilotThreadCount,
          dreamerTaskId,
          autopilotTaskId,
        });
      }

      const setting = settings[0];
      const availability = await getEnvAvailability();
      const defaults = ChatSettingsRepositoryClient.getDefaults(
        user,
        availability,
      );
      const toolPreferences = setting.toolPreferences
        ? normalizeToolPreferences(setting.toolPreferences)
        : undefined;
      const webPinnedTools = toolPreferences?.webPins
        ? mergeWebPins(
            setting.webPinnedTools ?? getDefaultWebPinnedIdsForUser(user),
            toolPreferences.webPins,
          )
        : (setting.webPinnedTools ?? null);
      const result: ChatSettingsGetResponseOutput = {
        // Stored legacy model ids resolve to their successor at read time.
        selectedModel: setting.selectedModel
          ? resolveChatModelForUser(setting.selectedModel, user, availability)
          : defaults.selectedModel,
        selectedSkill: normalizeSelectedSkill(
          setting.selectedSkill ?? defaults.selectedSkill,
        ),
        activeFavoriteId: setting.activeFavoriteId ?? defaults.activeFavoriteId,
        ttsAutoplay: setting.ttsAutoplay ?? defaults.ttsAutoplay,
        ttsLanguage: setting.ttsLanguage ?? undefined,
        sttLanguage: setting.sttLanguage ?? undefined,
        viewMode: setting.viewMode ?? defaults.viewMode,
        detailsDisplay: setting.detailsDisplay ?? defaults.detailsDisplay,
        searchProvider: setting.searchProvider ?? defaults.searchProvider,
        codingAgent: setting.codingAgent ?? defaults.codingAgent,
        turnStepLimit: setting.turnStepLimit ?? defaults.turnStepLimit,
        turnCreditLimit: setting.turnCreditLimit ?? defaults.turnCreditLimit,
        dreamerEnabled: setting.dreamerEnabled ?? false,
        dreamerFavoriteId: setting.dreamerFavoriteId ?? null,
        dreamerSchedule: setting.dreamerSchedule ?? DREAM_DEFAULT_SCHEDULE,
        dreamerPrompt:
          setting.dreamerPrompt ??
          t("post.dreaming.prompt.defaultPrompt") ??
          null,
        autopilotEnabled: setting.autopilotEnabled ?? false,
        autopilotFavoriteId: setting.autopilotFavoriteId ?? null,
        autopilotSchedule:
          setting.autopilotSchedule ?? AUTOPILOT_DEFAULT_SCHEDULE,
        autopilotPrompt:
          setting.autopilotPrompt ??
          t("post.autopilot.prompt.defaultPrompt") ??
          null,
        mamaEnabled: setting.mamaEnabled ?? false,
        mamaSchedule: setting.mamaSchedule ?? MAMA_DEFAULT_SCHEDULE,
        mamaPrompt: setting.mamaPrompt ?? null,
        webPinnedTools,
        toolPreferences,
        dreamerSubFolderId,
        dreamerThreadCount,
        autopilotSubFolderId,
        autopilotThreadCount,
        dreamerTaskId,
        autopilotTaskId,
      };

      return success(result);
    } catch (error) {
      logger.error("Failed to fetch settings", parseError(error), {
        userId,
        // The message is truncated (long SQL first); keep the driver cause.
        dbCause:
          error instanceof Error && error.cause instanceof Error
            ? error.cause.message
            : undefined,
      });
      return fail({
        message: t("get.errors.server.title") ?? "get.errors.server.title",
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Create or update user's chat settings
   */
  static async upsertSettings(
    data: Partial<ChatSettingsUpdateRequestOutput>,
    user: JwtPrivatePayloadType,
    logger: EndpointLogger,
    t: SettingsT,
    /** Internal: set on the re-run after losing a first-insert race. */
    lostInsertRace = false,
  ): Promise<ResponseType<ChatSettingsUpdateResponseOutput>> {
    const userId = user.id;

    try {
      logger.debug("Upserting settings", { userId });

      // Get existing settings
      const existing = await db
        .select()
        .from(chatSettings)
        .where(eq(chatSettings.userId, userId));

      const defaults = ChatSettingsRepositoryClient.getDefaults(
        user,
        await getEnvAvailability(),
      );

      const patch = data.toolPreference;
      // PostgreSQL applies this expression to the row held by UPDATE, so
      // simultaneous changes for different tools do not overwrite each other.
      const preferencesBase =
        data.webPinnedTools === undefined
          ? sql`coalesce(${chatSettings.toolPreferences}, '{}'::jsonb)`
          : sql`coalesce(${chatSettings.toolPreferences}, '{}'::jsonb) - 'webPins'`;
      const nextPreferences = patch
        ? sql`jsonb_set(
            (${preferencesBase}),
            array[${patch.key}]::text[],
            coalesce((${preferencesBase})->${patch.key}::text, '{}'::jsonb)
              || jsonb_build_object(${getPreferredName(patch.toolId)}::text, ${patch.value}::boolean),
            true
          )`
        : data.webPinnedTools !== undefined
          ? preferencesBase
          : undefined;

      let result: typeof existing;

      if (existing.length > 0) {
        // Update existing - only store values that differ from defaults
        result = await db
          .update(chatSettings)
          .set({
            updatedAt: new Date(),
            selectedModel:
              data.selectedModel &&
              data.selectedModel !== defaults.selectedModel
                ? data.selectedModel
                : data.selectedModel === defaults.selectedModel
                  ? null
                  : undefined,
            selectedSkill:
              data.selectedSkill &&
              data.selectedSkill !== defaults.selectedSkill
                ? data.selectedSkill
                : data.selectedSkill === defaults.selectedSkill
                  ? null
                  : undefined,
            activeFavoriteId:
              data.activeFavoriteId !== undefined &&
              data.activeFavoriteId !== defaults.activeFavoriteId
                ? data.activeFavoriteId
                : data.activeFavoriteId === defaults.activeFavoriteId
                  ? null
                  : undefined,
            ttsAutoplay:
              data.ttsAutoplay !== undefined &&
              data.ttsAutoplay !== defaults.ttsAutoplay
                ? data.ttsAutoplay
                : data.ttsAutoplay === defaults.ttsAutoplay
                  ? null
                  : undefined,
            ttsLanguage: data.ttsLanguage,
            sttLanguage: data.sttLanguage,
            viewMode:
              data.viewMode && data.viewMode !== defaults.viewMode
                ? data.viewMode
                : data.viewMode === defaults.viewMode
                  ? null
                  : undefined,
            detailsDisplay:
              data.detailsDisplay === undefined
                ? undefined
                : data.detailsDisplay === defaults.detailsDisplay
                  ? null
                  : data.detailsDisplay,
            searchProvider:
              data.searchProvider !== undefined
                ? data.searchProvider
                : undefined,
            codingAgent:
              data.codingAgent !== undefined ? data.codingAgent : undefined,
            turnStepLimit: data.turnStepLimit,
            turnCreditLimit: data.turnCreditLimit,
            dreamerEnabled:
              data.dreamerEnabled !== undefined
                ? data.dreamerEnabled
                : undefined,
            dreamerFavoriteId:
              data.dreamerFavoriteId !== undefined
                ? data.dreamerFavoriteId
                : undefined,
            dreamerSchedule:
              data.dreamerSchedule !== undefined
                ? data.dreamerSchedule
                : undefined,
            dreamerPrompt:
              data.dreamerPrompt !== undefined
                ? data.dreamerPrompt === null ||
                  data.dreamerPrompt === t("post.dreaming.prompt.defaultPrompt")
                  ? null
                  : data.dreamerPrompt
                : undefined,
            autopilotEnabled:
              data.autopilotEnabled !== undefined
                ? data.autopilotEnabled
                : undefined,
            autopilotFavoriteId:
              data.autopilotFavoriteId !== undefined
                ? data.autopilotFavoriteId
                : undefined,
            autopilotSchedule:
              data.autopilotSchedule !== undefined
                ? data.autopilotSchedule
                : undefined,
            autopilotPrompt:
              data.autopilotPrompt !== undefined
                ? data.autopilotPrompt === null ||
                  data.autopilotPrompt ===
                    t("post.autopilot.prompt.defaultPrompt")
                  ? null
                  : data.autopilotPrompt
                : undefined,
            mamaEnabled:
              data.mamaEnabled !== undefined ? data.mamaEnabled : undefined,
            mamaSchedule:
              data.mamaSchedule !== undefined ? data.mamaSchedule : undefined,
            mamaPrompt:
              data.mamaPrompt !== undefined ? data.mamaPrompt : undefined,
            webPinnedTools: data.webPinnedTools,
            toolPreferences: nextPreferences,
          })
          .where(eq(chatSettings.userId, userId))
          .returning();
      } else {
        // Create new - only store values that differ from defaults
        result = await db
          .insert(chatSettings)
          .values({
            userId,
            selectedModel:
              data.selectedModel &&
              data.selectedModel !== defaults.selectedModel
                ? data.selectedModel
                : null,
            selectedSkill:
              data.selectedSkill &&
              data.selectedSkill !== defaults.selectedSkill
                ? data.selectedSkill
                : null,
            activeFavoriteId:
              data.activeFavoriteId !== undefined &&
              data.activeFavoriteId !== defaults.activeFavoriteId
                ? data.activeFavoriteId
                : null,
            ttsAutoplay:
              data.ttsAutoplay !== undefined &&
              data.ttsAutoplay !== defaults.ttsAutoplay
                ? data.ttsAutoplay
                : null,
            ttsLanguage: data.ttsLanguage,
            sttLanguage: data.sttLanguage,
            viewMode:
              data.viewMode && data.viewMode !== defaults.viewMode
                ? data.viewMode
                : null,
            detailsDisplay:
              data.detailsDisplay &&
              data.detailsDisplay !== defaults.detailsDisplay
                ? data.detailsDisplay
                : null,
            searchProvider:
              data.searchProvider !== undefined ? data.searchProvider : null,
            codingAgent:
              data.codingAgent !== undefined ? data.codingAgent : null,
            turnStepLimit: data.turnStepLimit ?? null,
            turnCreditLimit: data.turnCreditLimit ?? null,
            dreamerEnabled:
              data.dreamerEnabled !== undefined ? data.dreamerEnabled : null,
            dreamerFavoriteId:
              data.dreamerFavoriteId !== undefined
                ? data.dreamerFavoriteId
                : null,
            dreamerSchedule:
              data.dreamerSchedule !== undefined ? data.dreamerSchedule : null,
            dreamerPrompt:
              data.dreamerPrompt !== undefined
                ? data.dreamerPrompt === null ||
                  data.dreamerPrompt === t("post.dreaming.prompt.defaultPrompt")
                  ? null
                  : data.dreamerPrompt
                : null,
            autopilotEnabled:
              data.autopilotEnabled !== undefined
                ? data.autopilotEnabled
                : null,
            autopilotFavoriteId:
              data.autopilotFavoriteId !== undefined
                ? data.autopilotFavoriteId
                : null,
            autopilotSchedule:
              data.autopilotSchedule !== undefined
                ? data.autopilotSchedule
                : null,
            autopilotPrompt:
              data.autopilotPrompt !== undefined
                ? data.autopilotPrompt === null ||
                  data.autopilotPrompt ===
                    t("post.autopilot.prompt.defaultPrompt")
                  ? null
                  : data.autopilotPrompt
                : null,
            mamaEnabled:
              data.mamaEnabled !== undefined ? data.mamaEnabled : null,
            mamaSchedule:
              data.mamaSchedule !== undefined ? data.mamaSchedule : null,
            mamaPrompt: data.mamaPrompt !== undefined ? data.mamaPrompt : null,
            webPinnedTools: data.webPinnedTools,
            toolPreferences: patch ? withToolPreference({}, patch) : undefined,
          })
          // Two saves of a brand-new user race (2026-11-17: both read "no
          // row", the second insert hit the user_id unique key -> 500). The
          // loser re-runs as an update on the row the winner created.
          .onConflictDoNothing({ target: chatSettings.userId })
          .returning();
        if (result.length === 0 && !lostInsertRace) {
          return await ChatSettingsRepository.upsertSettings(
            data,
            user,
            logger,
            t,
            true,
          );
        }
      }

      if (!result || result.length === 0) {
        return fail({
          message: t("post.errors.server.title") ?? "post.errors.server.title",
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }

      // Side-effects: sync pulse tasks when dreamer/autopilot settings change
      const savedRow = result[0];
      if (
        savedRow &&
        (data.dreamerEnabled !== undefined ||
          data.dreamerFavoriteId !== undefined ||
          data.dreamerSchedule !== undefined ||
          data.dreamerPrompt !== undefined)
      ) {
        // Awaited so two quick saves (on, then off) sync the task in order;
        // a failed sync is logged, never fails the settings save.
        await ensureDreamTask(userId, {
          dreamerEnabled: savedRow.dreamerEnabled ?? false,
          dreamerFavoriteId: savedRow.dreamerFavoriteId ?? null,
          dreamerSchedule: savedRow.dreamerSchedule ?? undefined,
          dreamerPrompt: savedRow.dreamerPrompt ?? null,
        }).catch((syncError: Error) => {
          logger.error("Failed to sync dreaming task", parseError(syncError), {
            userId,
          });
        });
      }
      if (
        savedRow &&
        (data.autopilotEnabled !== undefined ||
          data.autopilotFavoriteId !== undefined ||
          data.autopilotSchedule !== undefined ||
          data.autopilotPrompt !== undefined)
      ) {
        // Awaited so two quick saves (on, then off) sync the task in order;
        // a failed sync is logged, never fails the settings save.
        await ensureAutopilotTask(userId, {
          autopilotEnabled: savedRow.autopilotEnabled ?? false,
          autopilotFavoriteId: savedRow.autopilotFavoriteId ?? null,
          autopilotSchedule: savedRow.autopilotSchedule ?? undefined,
          autopilotPrompt: savedRow.autopilotPrompt ?? null,
        }).catch((syncError: Error) => {
          logger.error("Failed to sync autopilot task", parseError(syncError), {
            userId,
          });
        });
      }
      if (
        savedRow &&
        (data.mamaEnabled !== undefined ||
          data.mamaSchedule !== undefined ||
          data.mamaPrompt !== undefined)
      ) {
        // Awaited so two quick saves (on, then off) sync the task in order;
        // a failed sync is logged, never fails the settings save.
        await ensureMamaTask(userId, {
          mamaEnabled: savedRow.mamaEnabled ?? false,
          mamaSchedule: savedRow.mamaSchedule ?? undefined,
          mamaPrompt: savedRow.mamaPrompt ?? null,
        }).catch((syncError: Error) => {
          logger.error("Failed to sync mama task", parseError(syncError), {
            userId,
          });
        });
      }

      return success();
    } catch (error) {
      logger.error("Failed to upsert settings", parseError(error), {
        userId,
        // The message is truncated (long SQL first); keep the driver cause.
        dbCause:
          error instanceof Error && error.cause instanceof Error
            ? error.cause.message
            : undefined,
      });
      return fail({
        message: t("post.errors.server.title") ?? "post.errors.server.title",
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
