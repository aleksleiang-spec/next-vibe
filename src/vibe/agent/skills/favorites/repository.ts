/**
 * Favorites Repository
 * Database operations for user favorites (skill + model settings combos)
 */

import "server-only";

import { and, asc, eq, inArray, or, sql } from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { RemoteEventHandlerProps } from "next-vibe/core/route/handler-realtime";
import type { ResponseType } from "next-vibe/core/route/response.schema";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type {
  JwtPayloadType,
  JwtPrivatePayloadType,
} from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { Platform } from "next-vibe/platforms/platforms";
import { isAgentPlatform } from "next-vibe/platforms/platforms";
import { createEndpointEmitter } from "next-vibe/realtime/core/emitter";

import { chatSettings } from "../../chat/settings/db";
import { scopedTranslation as settingsScopedTranslation } from "../../chat/settings/i18n";
import { ChatSettingsRepository } from "../../chat/settings/repository";
import {
  formatSkillId,
  isSkillVariantId,
  isUuid,
  parseSkillId,
} from "../../chat/slugify";
import {
  type AgentEnvAvailability,
  getEnvAvailability,
} from "../../env-availability";
import type { VoiceModelSelection } from "../../text-to-speech/models";
import { DEFAULT_SKILLS } from "../config";
import { NO_SKILL_ID } from "../constants";
import { scopedTranslation as charactersScopedTranslation } from "../i18n";
import { pickSkillVariant } from "../pick-variant";
import { SkillsRepository } from "../repository";
import {
  chatFavorites,
  FAVORITE_CONFIG_COLUMNS,
  type FavoriteConfig,
} from "./db";
import type { FavoriteCard, FavoritesListResponseOutput } from "./definition";
import type { FavoriteSummaryItem } from "./favorites-formatter";
import type { FavoritesT } from "./i18n";
import reorderDefinitions from "./reorder/definition";
import { ChatFavoritesRepositoryClient } from "./repository-client";
import {
  markCompanionsSubset,
  reconcileAllFlaggedCompanions,
} from "./variants-mode";

export function buildFavoriteConfig(
  overrides: Partial<FavoriteConfig> & Pick<FavoriteConfig, "id" | "skillId">,
): FavoriteConfig {
  return {
    variantId: null,
    modelSelection: null,
    voiceModelSelection: null,
    sttModelSelection: null,
    imageVisionModelSelection: null,
    videoVisionModelSelection: null,
    audioVisionModelSelection: null,
    imageGenModelSelection: null,
    musicGenModelSelection: null,
    videoGenModelSelection: null,
    availableTools: null,
    pinnedTools: null,
    deniedTools: null,
    compactTrigger: null,
    memoryLimit: null,
    promptAppend: null,
    ...overrides,
  };
}

export async function resolveFavoriteConfig(
  favoriteId: string | undefined,
  userId: string | undefined,
): Promise<FavoriteConfig | null> {
  if (!favoriteId || !userId) {
    return null;
  }

  let condition: ReturnType<typeof and>;
  if (isUuid(favoriteId)) {
    condition = and(
      eq(chatFavorites.id, favoriteId),
      eq(chatFavorites.userId, userId),
    );
  } else if (isSkillVariantId(favoriteId)) {
    // Merged "skillSlug__variantId" format - look up by skill identity
    const { skillId, variantId } = parseSkillId(favoriteId);
    condition = and(
      eq(chatFavorites.skillId, skillId),
      variantId !== null
        ? eq(chatFavorites.variantId, variantId)
        : sql`${chatFavorites.variantId} IS NULL`,
      eq(chatFavorites.userId, userId),
    );
  } else {
    condition = and(
      eq(chatFavorites.slug, favoriteId),
      eq(chatFavorites.userId, userId),
    );
  }

  const [row] = await db
    .select(FAVORITE_CONFIG_COLUMNS)
    .from(chatFavorites)
    .where(condition)
    .limit(1);
  return row ?? null;
}

export async function resolveActiveFavoriteConfig(
  userId: string | undefined,
): Promise<FavoriteConfig | null> {
  if (!userId) {
    return null;
  }
  const [settings] = await db
    .select({ activeFavoriteId: chatSettings.activeFavoriteId })
    .from(chatSettings)
    .where(eq(chatSettings.userId, userId))
    .limit(1);

  return resolveFavoriteConfig(settings?.activeFavoriteId ?? undefined, userId);
}

/** Chat Favorites Repository */
export class ChatFavoritesRepository {
  /**
   * Get all favorites for the authenticated user
   */
  static async getFavorites(
    user: JwtPrivatePayloadType,
    logger: EndpointLogger,
    t: FavoritesT,
    locale: CountryLanguage,
    platform: Platform,
    targetUserId?: string,
    query?: string,
    page?: number,
    pageSize?: number,
    /** The calling stream's own favorite (id or slug); wins over chat_settings. */
    streamFavoriteId?: string,
  ): Promise<ResponseType<FavoritesListResponseOutput>> {
    const isAdmin = user.roles.includes(UserPermissionRole.ADMIN);
    const userId = targetUserId && isAdmin ? targetUserId : user.id;
    const { t: settingsT } = settingsScopedTranslation.scopedT(locale);
    const isCompact = platform ? isAgentPlatform(platform) : false;
    const COMPACT_PAGE_SIZE = 25;
    const effectivePageSize =
      pageSize ?? (isCompact ? COMPACT_PAGE_SIZE : undefined);
    const currentPage = page ?? 1;
    const normalizedQuery = query?.trim().toLowerCase();

    try {
      logger.debug("Fetching favorites", { userId });

      const availability = await getEnvAvailability();

      // Durable "all users get newly-introduced variants": for every companion
      // this user flagged ALL, back-add any variant introduced since their last
      // write and keep the flag consistent. Runs on read so it needs no per-deploy
      // migration. Best-effort — a failure here must never block the list.
      try {
        await reconcileAllFlaggedCompanions({
          userId,
          logger,
          variantIdsForSkill: (skillId) =>
            DEFAULT_SKILLS.find((s) => s.id === skillId)?.variants.map(
              (v) => v.id,
            ) ?? [],
        });
      } catch (reconcileError) {
        logger.error(
          "Variants-mode reconcile failed (continuing)",
          parseError(reconcileError),
        );
      }

      // Get active favorite ID from settings
      const settingsResult = await ChatSettingsRepository.getSettings(
        user,
        logger,
        settingsT,
      );
      // A stream reports the favorite it actually runs on as active (a
      // headless/override run can differ from the user's selected one).
      const targetsOwnFavorites = userId === user.id;
      const activeFavoriteId =
        (targetsOwnFavorites ? streamFavoriteId : undefined) ??
        (settingsResult.success ? settingsResult.data.activeFavoriteId : null);

      const favorites = await db
        .select()
        .from(chatFavorites)
        .where(eq(chatFavorites.userId, userId))
        .orderBy(asc(chatFavorites.position));

      // Compute display fields for all favorites
      const favoritesCards = await Promise.all(
        favorites.map((favorite) =>
          ChatFavoritesRepository.buildFavoriteCard({
            favorite,
            activeFavoriteId,
            user,
            logger,
            locale,
            availability,
          }),
        ),
      );

      // Apply search filter if query provided
      let filtered = favoritesCards;
      if (normalizedQuery) {
        filtered = favoritesCards.filter(
          (fav) =>
            fav.name.toLowerCase().includes(normalizedQuery) ||
            (fav.tagline ?? "").toLowerCase().includes(normalizedQuery) ||
            (fav.description ?? "").toLowerCase().includes(normalizedQuery) ||
            fav.skillId.toLowerCase().includes(normalizedQuery),
        );
      }

      const totalCount = filtered.length;

      // Apply pagination for compact (AI/MCP) callers
      if (isCompact && effectivePageSize) {
        const totalPages = Math.max(
          1,
          Math.ceil(totalCount / effectivePageSize),
        );
        const safePage = Math.min(currentPage, totalPages);
        const offset = (safePage - 1) * effectivePageSize;
        const pageFavorites = filtered.slice(
          offset,
          offset + effectivePageSize,
        );
        const hint =
          totalPages > 1
            ? `Page ${safePage}/${totalPages} (${totalCount} favorites). Use page param to navigate.`
            : `${totalCount} favorite${totalCount === 1 ? "" : "s"} found.`;

        return success({
          favorites: pageFavorites,
          totalCount,
          matchedCount: totalCount,
          currentPage: safePage,
          totalPages,
          hint,
        });
      }

      return success({
        favorites: filtered,
        totalCount: null,
        matchedCount: null,
        currentPage: null,
        totalPages: null,
        hint: null,
      });
    } catch (error) {
      logger.error("Failed to fetch favorites", parseError(error));
      return fail({
        message: t("get.errors.server.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * The list card for one stored favorite row: skill name/tagline/icon and the
   * resolved variant model. Single source for the list response and the
   * `favorite-created` event, so both always carry the same complete card.
   */
  static async buildFavoriteCard(params: {
    favorite: typeof chatFavorites.$inferSelect;
    activeFavoriteId: string | null;
    user: JwtPayloadType;
    logger: EndpointLogger;
    locale: CountryLanguage;
    availability: AgentEnvAvailability;
  }): Promise<FavoriteCard> {
    const { favorite, activeFavoriteId, user, logger, locale, availability } =
      params;
    let characterModelSelection = null;
    let characterIcon = null;
    let characterName = null;
    let characterTagline = null;
    let characterDescription = null;
    let characterVoice: VoiceModelSelection | null = null;
    let variantName: string | undefined;

    if (favorite.skillId && favorite.skillId.trim() !== "") {
      const skillResult = await SkillsRepository.getSkillById(
        { id: favorite.skillId },
        user,
        logger,
        locale,
        "favorite-list",
      );
      if (skillResult.success) {
        characterIcon = skillResult.data.icon;
        characterName = skillResult.data.name;
        characterTagline = skillResult.data.tagline;
        characterDescription = skillResult.data.description;
        // Resolve variant's model selections from the skill's variants list
        // If no variantId, use the default variant (mirrors headless.ts resolveFavorite logic)
        const variants = skillResult.data.variants;
        const variant = pickSkillVariant(variants, favorite.variantId);
        variantName = variant?.displayName;
        characterModelSelection = variant?.modelSelection ?? null;
        // Derive voice from the resolved variant; fall back to skill-level top field
        characterVoice = variant?.voiceModelSelection ?? null;
      }
    }

    // Normalize skillId to canonical slug (legacy rows may store UUIDs)
    const canonicalSkillId = await SkillsRepository.resolveCanonicalSkillId(
      favorite.skillId,
    );

    // Use slug as the external ID (fall back to UUID for backcompat)
    const card = ChatFavoritesRepositoryClient.computeFavoriteDisplayFields(
      {
        id: favorite.slug || favorite.id,
        skillId: formatSkillId(canonicalSkillId, favorite.variantId ?? null),
        customVariantName: favorite.customVariantName ?? null,
        customIcon: favorite.customIcon,
        voiceModelSelection: favorite.voiceModelSelection ?? null,
        modelSelection: favorite.modelSelection,
        position: favorite.position,
      },
      characterModelSelection,
      characterIcon,
      characterName,
      characterTagline,
      characterDescription,
      // Match activeFavoriteId against slug, UUID and "skill__variant"
      // (the id form a stream can carry for a skill-variant favorite)
      favorite.slug === activeFavoriteId ||
        favorite.id === activeFavoriteId ||
        (typeof activeFavoriteId === "string" &&
          isSkillVariantId(activeFavoriteId) &&
          parseSkillId(activeFavoriteId).skillId === favorite.skillId &&
          (parseSkillId(activeFavoriteId).variantId ?? null) ===
            (favorite.variantId ?? null))
        ? favorite.slug || favorite.id
        : null,
      characterVoice,
      locale,
      user,
      availability,
      variantName,
    );
    return { ...card, rowId: favorite.id };
  }

  /**
   * Complete list cards for every favorite row the user holds of one skill,
   * ordered by position. Used by the `favorite-created` event: a create can
   * also back-add sibling variants (variants-mode ALL), and all of them must
   * reach the client fully resolved.
   */
  static async getFavoriteCardsForSkill(params: {
    userId: string;
    skillId: string;
    user: JwtPayloadType;
    logger: EndpointLogger;
    locale: CountryLanguage;
  }): Promise<FavoriteCard[]> {
    const { userId, skillId, user, logger, locale } = params;
    const [availability, rows] = await Promise.all([
      getEnvAvailability(),
      db
        .select()
        .from(chatFavorites)
        .where(
          and(
            eq(chatFavorites.userId, userId),
            eq(chatFavorites.skillId, skillId),
          ),
        )
        .orderBy(asc(chatFavorites.position)),
    ]);
    return Promise.all(
      rows.map((favorite) =>
        ChatFavoritesRepository.buildFavoriteCard({
          favorite,
          // The client keeps each card's existing activeBadge on upsert; a
          // create never changes which favorite is active.
          activeFavoriteId: null,
          user,
          logger,
          locale,
          availability,
        }),
      ),
    );
  }

  /**
   * Load raw favorites items for system prompt (server-side).
   * Returns empty array when user has no favorites.
   */
  static async loadFavoritesItems(params: {
    userId: string;
    locale: CountryLanguage;
    logger: EndpointLogger;
  }): Promise<FavoriteSummaryItem[]> {
    const { userId, locale, logger } = params;

    const [settingsRow] = await db
      .select({ activeFavoriteId: chatSettings.activeFavoriteId })
      .from(chatSettings)
      .where(eq(chatSettings.userId, userId))
      .limit(1);

    const activeFavoriteId = settingsRow?.activeFavoriteId ?? null;

    const rows = await db
      .select()
      .from(chatFavorites)
      .where(eq(chatFavorites.userId, userId))
      .orderBy(asc(chatFavorites.position));

    if (rows.length === 0) {
      return [];
    }

    // Resolve localized skill names + build UUID→slug map for canonical IDs
    const { t: charT } = charactersScopedTranslation.scopedT(locale);
    const skillNameMap = new Map<string, string>();
    const skillSlugMap = new Map<string, string>();
    for (const char of DEFAULT_SKILLS) {
      skillNameMap.set(char.id, charT(char.name));
      skillSlugMap.set(char.id, char.id);
    }

    // Look up custom skill names for any non-default skillIds
    const customSkillIds = rows
      .map((r) => r.skillId)
      .filter((id) => id !== NO_SKILL_ID && !skillNameMap.has(id));
    if (customSkillIds.length > 0) {
      const { customSkills: customSkillsTable } = await import("../db");
      // Postgres UUID column rejects non-UUID strings - separate UUIDs from slugs
      const UUID_RE =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      const uuidIds = customSkillIds.filter((id) => UUID_RE.test(id));
      const slugIds = customSkillIds.filter((id) => !UUID_RE.test(id));
      const condition =
        uuidIds.length > 0 && slugIds.length > 0
          ? or(
              inArray(customSkillsTable.id, uuidIds),
              inArray(customSkillsTable.slug, slugIds),
            )
          : uuidIds.length > 0
            ? inArray(customSkillsTable.id, uuidIds)
            : inArray(customSkillsTable.slug, slugIds);
      const customSkillsList = await db
        .select({
          id: customSkillsTable.id,
          slug: customSkillsTable.slug,
          name: customSkillsTable.name,
        })
        .from(customSkillsTable)
        .where(condition);
      for (const s of customSkillsList) {
        skillNameMap.set(s.id, s.name);
        if (s.slug) {
          skillNameMap.set(s.slug, s.name);
          skillSlugMap.set(s.id, s.slug);
          skillSlugMap.set(s.slug, s.slug);
        }
      }
    }

    const items: FavoriteSummaryItem[] = rows.map((row) => {
      const baseName = skillNameMap.get(row.skillId) ?? row.skillId;
      let variantLabel: string | null = null;
      if (row.variantId) {
        const defaultSkill = DEFAULT_SKILLS.find((s) => s.id === row.skillId);
        const variant = pickSkillVariant(defaultSkill?.variants, row.variantId);
        if (variant?.variantName) {
          variantLabel = charT(variant.variantName);
        }
      }
      const characterName = variantLabel
        ? `${baseName} - ${variantLabel}`
        : baseName;
      // Resolve skillId to canonical slug (never expose UUIDs)
      const canonicalSkillId = skillSlugMap.get(row.skillId) ?? row.skillId;
      // Use slug as external ID; if slug is a UUID (legacy: same as skillId), prefer canonicalSkillId
      const UUID_RE_ITEM =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      const rawSlug = row.slug || row.id;
      const externalId =
        rawSlug && !UUID_RE_ITEM.test(rawSlug) ? rawSlug : canonicalSkillId;
      // Extract model from model_selection jsonb
      const sel = row.modelSelection as { manualModelId?: string } | null;
      const resolvedModelId = sel?.manualModelId ?? null;
      return {
        id: externalId,
        name: row.customVariantName ?? characterName,
        skillId: canonicalSkillId,
        characterName,
        modelId: resolvedModelId,
        modelInfo: "",
        isActive: row.slug === activeFavoriteId || row.id === activeFavoriteId,
        position: row.position,
        useCount: row.useCount,
        lastUsedAt: row.lastUsedAt,
      };
    });

    logger.debug("Loaded favorites items", {
      userId,
      count: items.length,
      activeFavoriteId,
    });

    return items;
  }

  /**
   * Apply a remote favorites-reordered relayed from a peer instance. Updates
   * position by id, scoped to userId. Called by route.ts onRemoteEvent.
   */
  static async applyRemoteFavoriteReorder({
    requestData,
    user,
    logger,
  }: RemoteEventHandlerProps<
    typeof reorderDefinitions.POST,
    "favorites-reordered"
  >): Promise<void> {
    const userId = user.id;
    try {
      for (const fav of requestData.positions) {
        await db
          .update(chatFavorites)
          .set({ position: fav.position, updatedAt: new Date() })
          .where(
            and(
              eq(chatFavorites.userId, userId),
              isUuid(fav.id)
                ? eq(chatFavorites.id, fav.id)
                : eq(chatFavorites.slug, fav.id),
            ),
          );
      }
      createEndpointEmitter(reorderDefinitions.POST, logger, user, {
        fanOut: false,
      })("favorites-reordered", {
        requestData: { positions: requestData.positions },
      });
    } catch (error) {
      logger.error(
        "Failed to apply remote favorite reorder",
        parseError(error),
      );
    }
  }

  /**
   * Apply a remote favorite-deleted relayed from a peer instance. The event's
   * `id` is the favorite's display id (slug, or UUID for slugless rows), which is
   * stable across instances (the full-row upsert preserves slug + id). Removes by
   * either, scoped to userId. Called by route.ts onRemoteEvent.
   */
  static async applyRemoteFavoriteDelete(
    favorites: { id: string }[],
    userId: string,
    logger: EndpointLogger,
  ): Promise<void> {
    try {
      const removedSkillIds: string[] = [];
      for (const fav of favorites) {
        const removed = await db
          .delete(chatFavorites)
          .where(
            and(
              eq(chatFavorites.userId, userId),
              eq(chatFavorites.slug, fav.id),
            ),
          )
          .returning({ skillId: chatFavorites.skillId });
        removedSkillIds.push(...removed.map((r) => r.skillId));
      }
      await markCompanionsSubset({ userId, skillIds: removedSkillIds });
    } catch (error) {
      logger.error("Failed to apply remote favorite delete", parseError(error));
    }
  }
}
