/**
 * Chat Permission System - 6-Role Model for Folders, 5-Role Model for Threads
 * Implements permission checks for folders, threads, and messages
 *
 * Folder Permission Types (6):
 * - rolesView: Who can view/read folder
 * - rolesManage: Who can edit folder and create subfolders
 * - rolesCreateThread: Who can create threads
 * - rolesPost: Who can post messages
 * - rolesModerate: Who can moderate/hide content
 * - rolesAdmin: Who can delete and manage permissions
 *
 * Thread Permission Types (5):
 * - rolesView: Who can view/read thread
 * - rolesEdit: Who can edit thread properties
 * - rolesPost: Who can post messages
 * - rolesModerate: Who can moderate/hide messages
 * - rolesAdmin: Who can delete and manage permissions
 *
 * Inheritance Rules:
 * - null = inherit from parent folder
 * - [] (empty array) = no roles allowed (explicit deny)
 * - [roles...] = explicit roles allowed
 * - Inheritance chain: root defaults → outermost folder → descendants → thread
 * - Role-based access must pass every folder in the chain
 */

import "server-only";

import { inArray, sql } from "drizzle-orm";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type {
  JwtPayloadType,
  JWTPublicPayloadType,
} from "next-vibe/identity/auth/types";
import {
  type UserPermissionRoleValue,
  UserRole,
} from "next-vibe/identity/roles/enum";
import { UserRolesRepository } from "next-vibe/identity/roles/repository";
import type { EndpointLogger } from "next-vibe/logger/types";

import { getDefaultFolderConfig } from "../config";
import type { ChatFolder, ChatMessage, ChatThread } from "../db";
import { ThreadModerationStatus } from "../enum";

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Check if user is an admin
 */
export async function isAdmin(
  userId: string,
  logger: EndpointLogger,
  locale: CountryLanguage,
): Promise<boolean> {
  const hasAdminRole = await UserRolesRepository.hasRole(
    userId,
    UserRole.ADMIN,
    logger,
    locale,
  );
  return hasAdminRole.success && hasAdminRole.data;
}

/**
 * Check if user is the owner of a resource
 */
export function isOwner(
  userId: string,
  resourceUserId: string | null,
): boolean {
  if (!resourceUserId) {
    return false;
  }
  return userId === resourceUserId;
}

/**
 * Background and Remote roots hold one person's automation (cron runs,
 * sub-agents, relayed loops). Their CUSTOMER role defaults only exist so the
 * owner passes; another account must never read or post there. Returns true
 * when the resource sits in such a root and the caller does not own it.
 */
export function isForeignOwnerOnlyResource(
  user: JwtPayloadType,
  resource: Pick<ChatThread, "rootFolderId" | "userId"> & {
    leadId?: string | null;
  },
): boolean {
  if (
    resource.rootFolderId !== DefaultFolderId.BACKGROUND &&
    resource.rootFolderId !== DefaultFolderId.REMOTE
  ) {
    return false;
  }
  if (resource.userId !== null) {
    return user.isPublic || resource.userId !== user.id;
  }
  // Guest-created (lead-owned) rows: the same lead still owns them.
  return !resource.leadId || resource.leadId !== user.leadId;
}

type FolderPermission =
  | "rolesView"
  | "rolesManage"
  | "rolesCreateThread"
  | "rolesPost"
  | "rolesModerate"
  | "rolesAdmin";
type Permission = FolderPermission | "rolesEdit";
type PermissionDenial = "owner-only" | "view-role-required" | "folder-chain";

/**
 * Load the requested folders and all their ancestors in one query. UNION
 * deduplicates rows shared by multiple paths and terminates on stored cycles.
 */
export async function loadFolderPermissionMap(
  folderIds: readonly (string | null)[],
): Promise<Record<string, ChatFolder>> {
  const ids = [...new Set(folderIds.filter((id) => id !== null))];
  if (ids.length === 0) {
    return {};
  }

  const { chatFolders } = await import("../db");
  const { db } = await import("next-vibe/database");
  const folders = await db.select().from(chatFolders).where(sql`
    ${chatFolders.id} IN (
      WITH RECURSIVE ancestors AS (
        SELECT id, parent_id FROM ${chatFolders}
        WHERE ${inArray(chatFolders.id, ids)}
        UNION
        SELECT folder.id, folder.parent_id
        FROM ${chatFolders} AS folder
        INNER JOIN ancestors ON folder.id = ancestors.parent_id
      )
      SELECT id FROM ancestors
    )
  `);
  const folderMap: Record<string, ChatFolder> = {};
  for (const folder of folders) {
    folderMap[folder.id] = folder;
  }
  return folderMap;
}

/**
 * Resolve permissions from the root down. A null value inherits the current
 * roles. An explicit value sets the roles at that level and for descendants
 * that inherit it. Access also requires visibility through the folder path.
 */
async function getRequiredRoles(
  resource: ChatFolder | ChatThread,
  permission: Permission,
  allFolders: Record<string, ChatFolder>,
  userId?: string,
  directFolder?: ChatFolder | null,
): Promise<Set<(typeof UserPermissionRoleValue)[]> | null> {
  const chain: ChatFolder[] = [];
  const seen = new Set<string>();
  let folderId = "parentId" in resource ? resource.id : resource.folderId;
  let loadedFolders: Record<string, ChatFolder> | undefined;
  while (folderId !== null) {
    if (seen.has(folderId)) {
      return null;
    }
    seen.add(folderId);

    let folder =
      "parentId" in resource && folderId === resource.id
        ? resource
        : directFolder?.id === folderId
          ? directFolder
          : allFolders[folderId];
    if (!folder) {
      loadedFolders ??= await loadFolderPermissionMap([folderId]);
      folder = loadedFolders[folderId];
    }
    if (!folder || folder.rootFolderId !== resource.rootFolderId) {
      return null;
    }

    chain.push(folder);
    folderId = folder.parentId;
  }

  const config = getDefaultFolderConfig(resource.rootFolderId);
  let viewRoles = config?.rolesView ?? [];
  let actionRoles =
    permission === "rolesEdit" ? [] : (config?.[permission] ?? []);
  const requiredRoles = new Set<(typeof UserPermissionRoleValue)[]>();
  for (const folder of chain.toReversed()) {
    viewRoles = folder.rolesView ?? viewRoles;
    if (permission !== "rolesEdit") {
      actionRoles = folder[permission] ?? actionRoles;
    }
    const ownsFolder = userId && isOwner(userId, folder.userId);
    if (!ownsFolder) {
      requiredRoles.add(viewRoles);
    }
    // The caller handles resource ownership exceptions. Public subfolder
    // creation still needs the target folder's moderation role.
    if (
      permission !== "rolesView" &&
      permission !== "rolesEdit" &&
      (!ownsFolder || folder === resource)
    ) {
      requiredRoles.add(actionRoles);
    }
  }

  if (
    "folderId" in resource &&
    permission !== "rolesManage" &&
    permission !== "rolesCreateThread"
  ) {
    requiredRoles.add(resource[permission] ?? actionRoles);
  }

  return requiredRoles;
}

/**
 * Check whether a folder is visible to an anonymous visitor.
 */
export async function canGuestViewFolder(
  folder: ChatFolder,
  allFolders: Record<string, ChatFolder>,
): Promise<boolean> {
  const roleLists = await getRequiredRoles(folder, "rolesView", allFolders);
  return (
    roleLists !== null &&
    [...roleLists].every((roles) => roles.includes(UserRole.PUBLIC))
  );
}

async function getPermissionDenial(
  user: JwtPayloadType,
  resource: ChatFolder | ChatThread,
  permission: Permission,
  logger: EndpointLogger,
  locale: CountryLanguage,
  allFolders: Record<string, ChatFolder>,
  directFolder?: ChatFolder | null,
): Promise<PermissionDenial | null> {
  const requiredRoles = await getRequiredRoles(
    resource,
    permission,
    allFolders,
    user.id,
    directFolder,
  );
  if (!requiredRoles) {
    return "folder-chain";
  }
  for (const roles of requiredRoles) {
    if (!(await hasRolePermission(user, roles, logger, locale))) {
      return roles.length === 0 ? "owner-only" : "view-role-required";
    }
  }
  return null;
}

/**
 * Check if user has permission based on role arrays
 * Handles both public and authenticated users
 */
export async function hasRolePermission(
  user: JwtPayloadType,
  effectiveRoles: (typeof UserPermissionRoleValue)[],
  logger: EndpointLogger,
  locale: CountryLanguage,
): Promise<boolean> {
  // Empty roles = owner only (already checked before this function)
  if (effectiveRoles.length === 0) {
    return false;
  }

  // Public users
  if (user.isPublic) {
    return effectiveRoles.includes(UserRole.PUBLIC);
  }

  // Authenticated users hold CUSTOMER implicitly, exactly as the endpoint auth
  // layer grants it (AuthRepository.getUserRolesInternal). A signed-in account
  // without a stored customer row (older/admin-created accounts) must not see
  // less than a guest.
  if (user.id && effectiveRoles.includes(UserRole.CUSTOMER)) {
    return true;
  }

  // Authenticated users - check their stored roles (ADMIN, MODERATOR, ...)
  if (user.id) {
    const userRoles = await UserRolesRepository.getUserRoles(
      user.id,
      logger,
      locale,
    );
    if (userRoles.success && userRoles.data) {
      return effectiveRoles.some((role) => userRoles.data!.includes(role));
    }
  }

  return false;
}

// ============================================================================
// FOLDER PERMISSIONS
// ============================================================================

/**
 * Check if user can view/read a folder
 * Uses rolesView with inheritance from parent folders
 * - Owner can always view
 * - Admin can always view
 * - Check rolesView (with inheritance) for role-based access
 */
export async function canViewFolder(
  user: JwtPayloadType,
  folder: ChatFolder,
  logger: EndpointLogger,
  locale: CountryLanguage,
  allFolders: Record<string, ChatFolder> = {},
): Promise<boolean> {
  const userId = user.id;

  // Owner can always view
  if (userId && isOwner(userId, folder.userId)) {
    return true;
  }

  // Admin can always view
  if (userId && (await isAdmin(userId, logger, locale))) {
    return true;
  }

  if (isForeignOwnerOnlyResource(user, folder)) {
    return false;
  }

  return (
    (await getPermissionDenial(
      user,
      folder,
      "rolesView",
      logger,
      locale,
      allFolders,
    )) === null
  );
}

/**
 * Check if user can create a folder
 * - PRIVATE and SHARED: Any authenticated user can create a top-level folder.
 *   Creating below an existing folder requires its manage permission.
 * - PUBLIC: Admins can create top-level folders. Creating below an existing
 *   folder requires its moderation permission.
 * - INCOGNITO: Not allowed on server
 *
 * Note: The 4 root folders (private, shared, public, incognito) are DEFAULT folders
 * that cannot be created by users. All user-created folders are subfolders within
 * one of these root folders.
 *
 * @param parentId - Parent folder ID (can be null for top-level subfolders in a root folder)
 */
export async function canCreateFolder(
  user: JwtPayloadType,
  rootFolderId: DefaultFolderId,
  logger: EndpointLogger,
  locale: CountryLanguage,
  parentId?: string | null,
): Promise<boolean> {
  // Public users cannot create folders on server
  if (user.isPublic) {
    return false;
  }

  const userId = user.id;
  if (!userId) {
    return false;
  }

  // Incognito folders cannot be created on server
  if (rootFolderId === "incognito") {
    return false;
  }

  // PUBLIC root folder: Only ADMIN can create top-level folders (parentId is null)
  if (rootFolderId === "public" && !parentId) {
    return await isAdmin(userId, logger, locale);
  }

  if (!parentId) {
    return true;
  }

  const folderMap = await loadFolderPermissionMap([parentId]);
  const parentFolder = folderMap[parentId];
  if (!parentFolder || parentFolder.rootFolderId !== rootFolderId) {
    return false;
  }

  if (rootFolderId === DefaultFolderId.PUBLIC) {
    // Public subfolder creation requires the same permission as moderation.
    return (
      (await getPermissionDenial(
        user,
        parentFolder,
        "rolesModerate",
        logger,
        locale,
        folderMap,
      )) === null
    );
  }

  return await canManageFolder(user, parentFolder, logger, locale, folderMap);
}

/**
 * Check if user can manage a folder (edit folder, create subfolders)
 * Uses rolesManage with inheritance from parent folders
 * - Owner can always manage
 * - Admin can always manage
 * - Check rolesManage (with inheritance) for role-based access
 */
export async function canManageFolder(
  user: JwtPayloadType,
  folder: ChatFolder | null,
  logger: EndpointLogger,
  locale: CountryLanguage,
  allFolders: Record<string, ChatFolder> = {},
): Promise<boolean> {
  // If no folder specified, cannot manage
  if (!folder) {
    return false;
  }

  const userId = user.id;

  // Owner can always manage
  if (userId && isOwner(userId, folder.userId)) {
    return true;
  }

  // Admin can always manage
  if (userId && (await isAdmin(userId, logger, locale))) {
    return true;
  }

  return (
    (await getPermissionDenial(
      user,
      folder,
      "rolesManage",
      logger,
      locale,
      allFolders,
    )) === null
  );
}

/**
 * Check if user can create threads in a folder
 * Uses rolesCreateThread with inheritance from parent folders
 * - Owner can always create threads
 * - Admin can always create threads
 * - Check rolesCreateThread (with inheritance) for role-based access
 */
export async function canCreateThreadInFolder(
  user: JwtPayloadType,
  folder: ChatFolder | null,
  logger: EndpointLogger,
  locale: CountryLanguage,
  allFolders: Record<string, ChatFolder> = {},
): Promise<boolean> {
  // If no folder specified, cannot create thread
  if (!folder) {
    return false;
  }

  const userId = user.id;

  // Owner can always create threads
  if (userId && isOwner(userId, folder.userId)) {
    return true;
  }

  // Admin can always create threads
  if (userId && (await isAdmin(userId, logger, locale))) {
    return true;
  }

  if (isForeignOwnerOnlyResource(user, folder)) {
    return false;
  }

  return (
    (await getPermissionDenial(
      user,
      folder,
      "rolesCreateThread",
      logger,
      locale,
      allFolders,
    )) === null
  );
}

/**
 * Check if user can delete a folder
 * Uses rolesAdmin with inheritance from parent folders
 * - Owner can always delete
 * - Admin can always delete
 * - Check rolesAdmin (with inheritance) for role-based access
 */
export async function canDeleteFolder(
  user: JwtPayloadType,
  folder: ChatFolder,
  logger: EndpointLogger,
  locale: CountryLanguage,
  allFolders: Record<string, ChatFolder> = {},
): Promise<boolean> {
  const userId = user.id;

  // Owner can always delete
  if (userId && isOwner(userId, folder.userId)) {
    return true;
  }

  // Admin can always delete
  if (userId && (await isAdmin(userId, logger, locale))) {
    return true;
  }

  return (
    (await getPermissionDenial(
      user,
      folder,
      "rolesAdmin",
      logger,
      locale,
      allFolders,
    )) === null
  );
}

/**
 * Check if user can hide/moderate a folder
 * Uses rolesModerate with inheritance from parent folders
 * - Owner can always hide
 * - Admin can always hide
 * - Check rolesModerate (with inheritance) for role-based access
 */
export async function canHideFolder(
  user: JwtPayloadType,
  folder: ChatFolder,
  logger: EndpointLogger,
  locale: CountryLanguage,
  allFolders: Record<string, ChatFolder> = {},
): Promise<boolean> {
  const userId = user.id;

  // Owner can always hide
  if (userId && isOwner(userId, folder.userId)) {
    return true;
  }

  // Admin can always hide
  if (userId && (await isAdmin(userId, logger, locale))) {
    return true;
  }

  return (
    (await getPermissionDenial(
      user,
      folder,
      "rolesModerate",
      logger,
      locale,
      allFolders,
    )) === null
  );
}

/**
 * Check if user can manage folder permissions
 * Uses rolesAdmin - only owner, admin, and users with rolesAdmin can manage permissions
 * Permission management is only available for PUBLIC root folder and its subfolders
 * Private, shared, and incognito folders don't support permission management
 */
export async function canManageFolderPermissions(
  user: JwtPayloadType,
  folder: ChatFolder,
  logger: EndpointLogger,
  locale: CountryLanguage,
  allFolders: Record<string, ChatFolder> = {},
): Promise<boolean> {
  // Permission management is only available for PUBLIC root folder
  // Private, shared, and incognito folders are owner-only by design
  if (folder.rootFolderId !== "public") {
    return false;
  }

  const userId = user.id;

  // Owner can manage permissions
  if (userId && isOwner(userId, folder.userId)) {
    return true;
  }

  // Admin can manage permissions
  if (userId && (await isAdmin(userId, logger, locale))) {
    return true;
  }

  return (
    (await getPermissionDenial(
      user,
      folder,
      "rolesAdmin",
      logger,
      locale,
      allFolders,
    )) === null
  );
}

// ============================================================================
// THREAD PERMISSIONS
// ============================================================================

/**
 * Check if user can view/read a thread
 * Uses rolesView with inheritance from parent folder
 * - Owner can always view
 * - Admin can always view
 * - Check rolesView (with inheritance) for role-based access
 */
export async function canViewThread(
  user: JwtPayloadType,
  thread: ChatThread,
  folder: ChatFolder | null,
  logger: EndpointLogger,
  locale: CountryLanguage,
  allFolders: Record<string, ChatFolder> = {},
  messageRead?: "list-messages" | "subscribe-messages",
): Promise<boolean> {
  const userId = user.id;

  const deny = (gate: "moderation" | PermissionDenial): false => {
    if (messageRead) {
      // Both transports return their ordinary denial. Only server logs carry
      // the policy and ownership relationship, without thread or viewer IDs.
      logger.warn("[Chat] Thread message access denied", {
        operation: messageRead,
        gate,
        rootFolder: thread.rootFolderId,
        accountOwner:
          thread.userId === null ? "unassigned" : "different-account",
        actor: user.isPublic ? "guest" : "authenticated",
        hasParentFolder: thread.folderId !== null,
        refusalDetail: {
          leadRelationship:
            thread.leadId === null
              ? "unassigned"
              : thread.leadId === user.leadId
                ? "same-lead"
                : user.leadId
                  ? "different-lead"
                  : "caller-lead-absent",
          moderationStatus: thread.moderationStatus,
          parentFolderFound: folder !== null,
        },
      });
    }
    return false;
  };

  // Owner can always view
  if (userId && isOwner(userId, thread.userId)) {
    return true;
  }

  // Admin can always view
  if (userId && (await isAdmin(userId, logger, locale))) {
    return true;
  }

  // Auto-hidden (under review) or removed by moderation: only the owner and
  // admins (handled above) may still open it
  if (thread.moderationStatus !== ThreadModerationStatus.VISIBLE) {
    return deny("moderation");
  }

  if (isForeignOwnerOnlyResource(user, thread)) {
    return deny("owner-only");
  }

  const denial = await getPermissionDenial(
    user,
    thread,
    "rolesView",
    logger,
    locale,
    allFolders,
    folder,
  );
  return denial === null ? true : deny(denial);
}

/**
 * Check if user can edit a thread (title, settings, etc.)
 * Uses rolesEdit with inheritance from parent folder
 * - Owner can always edit
 * - Admin can always edit
 * - Check rolesEdit (with inheritance) for role-based access
 */
export async function canEditThread(
  user: JwtPayloadType,
  thread: ChatThread,
  folder: ChatFolder | null,
  logger: EndpointLogger,
  locale: CountryLanguage,
  allFolders: Record<string, ChatFolder> = {},
): Promise<boolean> {
  const userId = user.id;

  // Owner can always edit
  if (userId && isOwner(userId, thread.userId)) {
    return true;
  }

  // Admin can always edit
  if (userId && (await isAdmin(userId, logger, locale))) {
    return true;
  }

  if (isForeignOwnerOnlyResource(user, thread)) {
    return false;
  }

  return (
    (await getPermissionDenial(
      user,
      thread,
      "rolesEdit",
      logger,
      locale,
      allFolders,
      folder,
    )) === null
  );
}

// Guest replies can only target their own lead-owned Background threads.
export function canGuestPostInThread(
  user: JWTPublicPayloadType,
  thread: Pick<ChatThread, "rootFolderId" | "userId" | "leadId">,
): boolean {
  return (
    thread.rootFolderId === DefaultFolderId.BACKGROUND &&
    thread.userId === null &&
    thread.leadId !== null &&
    thread.leadId === user.leadId
  );
}

/**
 * Check if user can post messages in a thread
 * Uses rolesPost with inheritance from parent folder
 * - Owner can always post
 * - Admin can always post
 * - Check rolesPost (with inheritance) for role-based access
 */
export async function canPostInThread(
  user: JwtPayloadType,
  thread: ChatThread,
  folder: ChatFolder | null,
  logger: EndpointLogger,
  locale: CountryLanguage,
  allFolders: Record<string, ChatFolder> = {},
): Promise<boolean> {
  if (user.isPublic) {
    return canGuestPostInThread(user, thread);
  }

  const userId = user.id;
  // Owner can always post
  if (isOwner(userId, thread.userId)) {
    return true;
  }

  // Admin can always post
  if (userId && (await isAdmin(userId, logger, locale))) {
    return true;
  }

  if (isForeignOwnerOnlyResource(user, thread)) {
    return false;
  }

  return (
    (await getPermissionDenial(
      user,
      thread,
      "rolesPost",
      logger,
      locale,
      allFolders,
      folder,
    )) === null
  );
}

/**
 * Check if user can delete a thread
 * Uses rolesAdmin with inheritance from parent folder
 * - Owner can always delete
 * - Admin can always delete
 * - Check rolesAdmin (with inheritance) for role-based access
 */
export async function canDeleteThread(
  user: JwtPayloadType,
  thread: ChatThread,
  logger: EndpointLogger,
  locale: CountryLanguage,
  folder: ChatFolder | null = null,
  allFolders: Record<string, ChatFolder> = {},
): Promise<boolean> {
  const userId = user.id;

  // Owner can always delete
  if (userId && isOwner(userId, thread.userId)) {
    return true;
  }

  // Admin can always delete
  if (userId && (await isAdmin(userId, logger, locale))) {
    return true;
  }

  return (
    (await getPermissionDenial(
      user,
      thread,
      "rolesAdmin",
      logger,
      locale,
      allFolders,
      folder,
    )) === null
  );
}

/**
 * Check if user can hide/moderate a thread
 * Uses rolesModerate with inheritance from parent folder
 * - Owner can always hide
 * - Admin can always hide
 * - Check rolesModerate (with inheritance) for role-based access
 */
export async function canHideThread(
  user: JwtPayloadType,
  thread: ChatThread,
  logger: EndpointLogger,
  locale: CountryLanguage,
  folder: ChatFolder | null = null,
  allFolders: Record<string, ChatFolder> = {},
): Promise<boolean> {
  const userId = user.id;

  // Owner can always hide
  if (userId && isOwner(userId, thread.userId)) {
    return true;
  }

  // Admin can always hide
  if (userId && (await isAdmin(userId, logger, locale))) {
    return true;
  }

  return (
    (await getPermissionDenial(
      user,
      thread,
      "rolesModerate",
      logger,
      locale,
      allFolders,
      folder,
    )) === null
  );
}

/**
 * Check if user can update a thread (rename, change settings, etc.)
 * Same as edit permission - uses rolesEdit
 */
export async function canUpdateThread(
  user: JwtPayloadType,
  thread: ChatThread,
  folder: ChatFolder | null,
  logger: EndpointLogger,
  locale: CountryLanguage,
  allFolders: Record<string, ChatFolder> = {},
): Promise<boolean> {
  return await canEditThread(user, thread, folder, logger, locale, allFolders);
}

/**
 * Check if user can manage thread permissions
 * Uses rolesAdmin - only owner, admin, and users with rolesAdmin can manage permissions
 * Permission management is only available for PUBLIC root folder and its subfolders
 * Private, shared, and incognito threads don't support permission management
 */
export async function canManageThreadPermissions(
  user: JwtPayloadType,
  thread: ChatThread,
  folder: ChatFolder | null,
  logger: EndpointLogger,
  locale: CountryLanguage,
  allFolders: Record<string, ChatFolder> = {},
): Promise<boolean> {
  // Permission management is only available for PUBLIC root folder
  // Private, shared, and incognito threads are owner-only by design
  if (thread.rootFolderId !== "public") {
    return false;
  }

  const userId = user.id;

  // Owner can manage permissions
  if (userId && isOwner(userId, thread.userId)) {
    return true;
  }

  // Admin can manage permissions
  if (userId && (await isAdmin(userId, logger, locale))) {
    return true;
  }

  return (
    (await getPermissionDenial(
      user,
      thread,
      "rolesAdmin",
      logger,
      locale,
      allFolders,
      folder,
    )) === null
  );
}

// ============================================================================
// MESSAGE PERMISSIONS
// ============================================================================

/**
 * Check if user can read a message
 * Inherits from thread view permissions
 */
export async function canReadMessage(
  user: JwtPayloadType,
  thread: ChatThread,
  folder: ChatFolder | null,
  logger: EndpointLogger,
  locale: CountryLanguage,
  allFolders: Record<string, ChatFolder> = {},
): Promise<boolean> {
  // Messages inherit thread permissions
  return await canViewThread(user, thread, folder, logger, locale, allFolders);
}

/**
 * Check if user can create a message in a thread (post messages)
 * Uses rolesPost with inheritance from parent folder
 * - Owner can always post
 * - Admin can always post
 * - Check rolesPost (with inheritance) for role-based access
 */
export async function canWriteMessage(
  user: JwtPayloadType,
  thread: ChatThread,
  folder: ChatFolder | null,
  logger: EndpointLogger,
  locale: CountryLanguage,
  allFolders: Record<string, ChatFolder> = {},
): Promise<boolean> {
  return await canPostInThread(
    user,
    thread,
    folder,
    logger,
    locale,
    allFolders,
  );
}

/**
 * Check if user can delete a message
 * Uses thread's rolesAdmin permission (with inheritance)
 * - Author can delete their own messages
 * - Admin can delete any message
 * - Check rolesAdmin (with inheritance) for role-based access
 */
export async function canDeleteMessage(
  user: JwtPayloadType,
  message: ChatMessage,
  thread: ChatThread,
  folder: ChatFolder | null,
  logger: EndpointLogger,
  locale: CountryLanguage,
  allFolders: Record<string, ChatFolder> = {},
): Promise<boolean> {
  const userId = user.id;

  // Author can delete their own messages
  if (userId && message.authorId && isOwner(userId, message.authorId)) {
    return true;
  }

  // Admin can delete any message
  if (userId && (await isAdmin(userId, logger, locale))) {
    return true;
  }

  return (
    (await getPermissionDenial(
      user,
      thread,
      "rolesAdmin",
      logger,
      locale,
      allFolders,
      folder,
    )) === null
  );
}

/**
 * Check if user can hide/moderate a message
 * Uses thread's rolesModerate permission (with inheritance)
 * - Author can hide their own messages
 * - Admin can hide any message
 * - Check rolesModerate (with inheritance) for role-based access
 */
export async function canHideMessage(
  user: JwtPayloadType,
  message: ChatMessage,
  thread: ChatThread,
  folder: ChatFolder | null,
  logger: EndpointLogger,
  locale: CountryLanguage,
  allFolders: Record<string, ChatFolder> = {},
): Promise<boolean> {
  const userId = user.id;

  // Author can hide their own messages
  if (userId && message.authorId && isOwner(userId, message.authorId)) {
    return true;
  }

  // Admin can hide any message
  if (userId && (await isAdmin(userId, logger, locale))) {
    return true;
  }

  return (
    (await getPermissionDenial(
      user,
      thread,
      "rolesModerate",
      logger,
      locale,
      allFolders,
      folder,
    )) === null
  );
}
