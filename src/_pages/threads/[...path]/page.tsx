/**
 * Catch-all route for threads with nested folder support
 * Handles:
 * - /threads/[rootId] - Root folder view
 * - /threads/[rootId]/[sub1]/[sub2]/... - Nested folder view
 * - /threads/[rootId]/[sub1]/.../[threadId] - Thread view
 *
 * Sets up ChatNavigationProvider + ChatBootProvider with server-prefetched data,
 * then delegates all UI to the ai-stream widget via EndpointsPage.
 */

export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { isDefaultFolderId } from "next-vibe/agent/chat/config";
import { NEW_MESSAGE_ID } from "next-vibe/agent/chat/enum";
import type { FolderContentsResponseOutput } from "next-vibe/agent/chat/folder-contents/[rootFolderId]/definition";
import { scopedTranslation as folderContentsScopedTranslation } from "next-vibe/agent/chat/folder-contents/[rootFolderId]/i18n";
import { FolderContentsRepository } from "next-vibe/agent/chat/folder-contents/[rootFolderId]/repository";
import type { FolderListResponseOutput } from "next-vibe/agent/chat/folders/[rootFolderId]/definition";
import { scopedTranslation as foldersScopedTranslation } from "next-vibe/agent/chat/folders/[rootFolderId]/i18n";
import { ChatFoldersRepository } from "next-vibe/agent/chat/folders/[rootFolderId]/repository";
import { RootFolderPermissionsRepository } from "next-vibe/agent/chat/folders/[rootFolderId]/root-permissions/repository";
import { FolderRepository } from "next-vibe/agent/chat/folders/subfolders/[subFolderId]/repository";
import type { RootFolderPermissions } from "next-vibe/agent/chat/hooks/context";
import type { PublicFeedGetResponseOutput } from "next-vibe/agent/chat/public-feed/definition";
import { FeedSortMode } from "next-vibe/agent/chat/public-feed/definition";
import { scopedTranslation as publicFeedScopedTranslation } from "next-vibe/agent/chat/public-feed/i18n";
import { PublicFeedRepository } from "next-vibe/agent/chat/public-feed/repository";
import type { ChatSettingsGetResponseOutput } from "next-vibe/agent/chat/settings/definition";
import { scopedTranslation as settingsScopedTranslation } from "next-vibe/agent/chat/settings/i18n";
import { ChatSettingsRepository } from "next-vibe/agent/chat/settings/repository";
import type { MessageListResponseOutput } from "next-vibe/agent/chat/threads/[threadId]/messages/definition";
import { scopedTranslation as messagesScopedTranslation } from "next-vibe/agent/chat/threads/[threadId]/messages/i18n";
import type { PathGetResponseOutput } from "next-vibe/agent/chat/threads/[threadId]/messages/path/definition";
import { scopedTranslation as pathScopedTranslation } from "next-vibe/agent/chat/threads/[threadId]/messages/path/i18n";
import { pathRepository } from "next-vibe/agent/chat/threads/[threadId]/messages/path/repository";
import { MessagesRepository } from "next-vibe/agent/chat/threads/[threadId]/messages/repository";
import { ThreadByIdRepository } from "next-vibe/agent/chat/threads/[threadId]/repository";
import type { ThreadListResponseOutput } from "next-vibe/agent/chat/threads/definition";
import { scopedTranslation as threadsScopedTranslation } from "next-vibe/agent/chat/threads/i18n";
import { ThreadsRepository } from "next-vibe/agent/chat/threads/repository";
import type { SkillGetResponseOutput } from "next-vibe/agent/skills/[id]/definition";
import { SkillsRepository } from "next-vibe/agent/skills/repository";
import { coreEnv } from "next-vibe/core/env";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  canonicalPageUrl,
  NOINDEX_FOLLOW_ROBOTS,
} from "next-vibe/core/i18n/core/metadata";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import { VibeMode } from "next-vibe/env/env-util";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { UserRole } from "next-vibe/identity/roles/enum";
import { UserDetailLevel } from "next-vibe/identity/user/enum";
import { scopedTranslation as userScopedTranslation } from "next-vibe/identity/user/i18n";
import { UserRepository } from "next-vibe/identity/user/repository";
import { createEndpointLogger } from "next-vibe/logger/server";
import { Platform } from "next-vibe/platforms/platforms";
import { Div } from "next-vibe/ui/components/div";
import { headers } from "next-vibe/ui/lib/headers";
import { notFound } from "next-vibe/ui/lib/not-found";
import { redirect } from "next-vibe/ui/lib/redirect";
import type { JSX } from "react";

import {
  getThreadIdForServerPrefetch,
  isUUID,
  parseChatUrl,
} from "@/_pages/chat/lib/url-parser";
import type { CreditsGetResponseOutput } from "@/credits/definition";
import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";
import { CreditRepository } from "@/credits/repository";
import { REQUEST_ID_HEADER_NAME } from "@/env/constants";

import { ThreadsPageClient } from "./page-client";

interface ThreadsPathPageProps {
  params: Promise<{
    locale: CountryLanguage;
    path: string[];
  }>;
  searchParams: Promise<{
    message?: string;
    /** Composer prefill + model (see use-query-prefill) - kept across redirects. */
    q?: string;
    model?: string;
    /** Skill to start the chat with (skill landing page "Try it now"). */
    skill?: string;
    /** Referral code carried from a creator or skill link. */
    ref?: string;
  }>;
}

/**
 * Chat app pages (every root folder, thread and new-chat URL, including the
 * public feed) are crawlable but never indexed. Public pages link here from
 * every nav bar and model page, so blocking them in robots.txt only produced
 * "Indexed, though blocked by robots.txt".
 */
export async function generateMetadata({
  params,
}: ThreadsPathPageProps): Promise<Metadata> {
  const { locale, path } = await params;
  const canonicalPath =
    path[0] === DefaultFolderId.PUBLIC
      ? "threads/public"
      : "threads/incognito/new";
  return {
    robots: NOINDEX_FOLLOW_ROBOTS,
    alternates: { canonical: canonicalPageUrl(locale, canonicalPath) },
  };
}

export interface ThreadsPathPageData {
  locale: CountryLanguage;
  user: JwtPayloadType | null;
  platform: Platform;
  /** undefined = balance load failed server-side (client retries; never a fake 0) */
  creditsToUse: CreditsGetResponseOutput | undefined;
  initialRootFolderId: DefaultFolderId;
  initialSubFolderId: string | null;
  initialThreadId: string | null;
  rootFolderPermissions: RootFolderPermissions;
  leafMessageId: string | null;
  initialFoldersData: FolderListResponseOutput | null;
  initialThreadsData: ThreadListResponseOutput | null;
  initialMessagesData: MessageListResponseOutput | null;
  initialPathData: PathGetResponseOutput | null;
  initialSettingsData: ChatSettingsGetResponseOutput | null;
  initialSkillData: SkillGetResponseOutput | null;
  initialPublicFeedData: PublicFeedGetResponseOutput | null;
  initialFolderContentsData: FolderContentsResponseOutput | null;
  initialSubFolderContentsData: FolderContentsResponseOutput | null;
}

export async function tanstackLoader({
  params,
  searchParams,
}: ThreadsPathPageProps): Promise<ThreadsPathPageData> {
  const { locale, path } = await params;
  const [root, ...segments] = path;
  if (
    !root ||
    !isDefaultFolderId(root) ||
    segments.some(
      (segment, index) =>
        !isUUID(segment) &&
        !(segment === NEW_MESSAGE_ID && index === segments.length - 1),
    )
  ) {
    notFound();
  }
  const resolvedSearchParams = await searchParams;
  const requestId = (await headers()).get(REQUEST_ID_HEADER_NAME);
  const logger = createEndpointLogger(
    false,
    locale,
    requestId && /^[a-z0-9_-]{8,64}$/i.test(requestId)
      ? { requestId }
      : undefined,
  );
  const { t: creditsT } = creditsScopedTranslation.scopedT(locale);

  // Get authenticated user
  const userResponse = await UserRepository.getUserByAuth(
    {
      detailLevel: UserDetailLevel.MINIMAL,
      roles: [UserRole.PUBLIC, UserRole.CUSTOMER, UserRole.ADMIN],
    },
    locale,
    logger,
  );

  const user = userResponse.success ? userResponse.data : undefined;

  // Determine root folder early so we can redirect unauthenticated users
  // away from private/incognito folders before doing any DB work
  const {
    initialRootFolderId: earlyRootFolderId,
    initialThreadId: earlyThreadId,
  } = parseChatUrl(path);
  // A guest following a link to a real thread gets the sign-in gate (rendered
  // by the chat widget); only bare/new private routes redirect to incognito.
  const earlyHasRealThread =
    earlyThreadId !== null && earlyThreadId !== NEW_MESSAGE_ID;

  // Redirects must not drop a ?q= composer prefill
  const prefillParams = new URLSearchParams();
  if (resolvedSearchParams.q) {
    prefillParams.set("q", resolvedSearchParams.q);
  }
  if (resolvedSearchParams.model) {
    prefillParams.set("model", resolvedSearchParams.model);
  }
  if (resolvedSearchParams.skill) {
    prefillParams.set("skill", resolvedSearchParams.skill);
  }
  if (resolvedSearchParams.ref) {
    prefillParams.set("ref", resolvedSearchParams.ref);
  }
  const prefillQuery =
    prefillParams.size > 0 ? `?${prefillParams.toString()}` : "";
  const incognitoTarget = `/${locale}/threads/incognito/${NEW_MESSAGE_ID}${prefillQuery}`;

  if (
    user?.isPublic &&
    earlyRootFolderId === DefaultFolderId.PRIVATE &&
    !earlyHasRealThread
  ) {
    redirect(incognitoTarget);
  }

  if (!user) {
    return {
      locale,
      user: null,
      platform: Platform.NEXT_PAGE,
      // Unknown, never a fake 0 (a seeded 0 renders the out-of-credits card)
      creditsToUse: undefined,
      initialRootFolderId: DefaultFolderId.PRIVATE,
      initialSubFolderId: null,
      initialThreadId: null,
      rootFolderPermissions: { canCreateThread: false, canCreateFolder: false },
      leafMessageId: null,
      initialFoldersData: null,
      initialThreadsData: null,
      initialMessagesData: null,
      initialPathData: null,
      initialSettingsData: null,
      initialSkillData: null,
      initialPublicFeedData: null,
      initialFolderContentsData: null,
      initialSubFolderContentsData: null,
    };
  }

  if (
    coreEnv.NEXT_PUBLIC_VIBE_MODE === VibeMode.AGENT &&
    user.isPublic &&
    earlyRootFolderId !== DefaultFolderId.INCOGNITO
  ) {
    redirect(incognitoTarget);
  }

  const creditsResponse = user.leadId
    ? await CreditRepository.getCreditBalanceForUser(
        user,
        locale,
        logger,
        creditsT,
      )
    : null;
  const initialCredits = creditsResponse?.success ? creditsResponse.data : null;

  // Parse URL server-side to get navigation state
  // This prevents hydration mismatch - URL is the single source of truth
  let { initialRootFolderId, initialSubFolderId, initialThreadId } =
    parseChatUrl(path);

  // Disambiguate between thread IDs and folder IDs
  // Both are UUIDs, so we need to check the database to determine which one it is
  // This happens when URL is /threads/[rootId]/[uuid] - could be either a thread or a folder
  // SKIP for incognito mode - everything is localStorage-only, no server calls
  if (
    initialThreadId &&
    !initialSubFolderId &&
    isUUID(initialThreadId) &&
    user &&
    initialRootFolderId !== DefaultFolderId.INCOGNITO
  ) {
    // Check if it's a thread first
    const threadResponse = await ThreadByIdRepository.getThreadById(
      initialThreadId,
      user,
      locale,
      logger,
    );

    if (!threadResponse.success) {
      // Not a thread, check if it's a folder
      const folderResponse = await FolderRepository.getFolder(
        user,
        { id: initialThreadId },
        logger,
        locale,
      );

      if (folderResponse.success) {
        // It's a folder! Correct the parsed values
        logger.debug("URL disambiguation: UUID is a folder, not a thread", {
          folderId: initialThreadId,
        });
        initialSubFolderId = initialThreadId;
        initialThreadId = null;
      }
    }
  }

  // A failed load stays unknown (undefined) - seeding zeros here made the
  // composer claim "No credits left" whenever GET credits errored.
  const creditsToUse = initialCredits ?? undefined;

  // Compute root folder permissions server-side
  // This is stateless and based on user role + folder config
  let rootFolderPermissions: RootFolderPermissions = {
    canCreateThread: false,
    canCreateFolder: false,
  };
  if (user) {
    const permissionsResult =
      await RootFolderPermissionsRepository.getRootFolderPermissions(
        { rootFolderId: initialRootFolderId },
        user,
        locale,
        logger,
      );
    if (permissionsResult.success) {
      rootFolderPermissions = permissionsResult.data;
    }
  }

  // Handle redirects based on root folder type
  // For private/shared/incognito: redirect from root to /new
  // For public: redirect from /new to root
  if (
    (initialRootFolderId === DefaultFolderId.PRIVATE ||
      initialRootFolderId === DefaultFolderId.SHARED ||
      initialRootFolderId === DefaultFolderId.INCOGNITO) &&
    !initialThreadId &&
    !initialSubFolderId
  ) {
    redirect(
      `/${locale}/threads/${initialRootFolderId}/${NEW_MESSAGE_ID}${prefillQuery}`,
    );
  }

  // Prefetch initial sidebar + thread data server-side to avoid client-side fetch on mount.
  // Skip for incognito (localStorage-only).
  // This data is passed as initialData so pages render immediately without a fetch.
  const leafMessageId = resolvedSearchParams.message ?? null;

  let initialFoldersData: FolderListResponseOutput | null = null;
  let initialThreadsData: ThreadListResponseOutput | null = null;
  let initialMessagesData: MessageListResponseOutput | null = null;
  let initialPathData: PathGetResponseOutput | null = null;
  let initialSettingsData: ChatSettingsGetResponseOutput | null = null;
  let initialSkillData: SkillGetResponseOutput | null = null;
  let initialPublicFeedData: PublicFeedGetResponseOutput | null = null;
  let initialFolderContentsData: FolderContentsResponseOutput | null = null;
  let initialSubFolderContentsData: FolderContentsResponseOutput | null = null;

  if (initialRootFolderId !== DefaultFolderId.INCOGNITO && user) {
    const { t: foldersT } = foldersScopedTranslation.scopedT(locale);
    const { t: threadsT } = threadsScopedTranslation.scopedT(locale);
    const { t: messagesT } = messagesScopedTranslation.scopedT(locale);
    const { t: settingsT } = settingsScopedTranslation.scopedT(locale);
    const { t: pathT } = pathScopedTranslation.scopedT(locale);
    const { t: folderContentsT } =
      folderContentsScopedTranslation.scopedT(locale);

    const activeThreadIdForFetch = getThreadIdForServerPrefetch(
      initialRootFolderId,
      initialThreadId,
      user.isPublic,
    );

    // Fetch folders, threads, messages, settings in parallel (settings needed to know the character)
    const [foldersResult, threadsResult, messagesResult, settingsResult] =
      await Promise.all([
        ChatFoldersRepository.getFolders(
          { rootFolderId: initialRootFolderId },
          user,
          foldersT,
          logger,
          locale,
        ),
        ThreadsRepository.listThreads(
          {
            rootFolderId: initialRootFolderId,
            subFolderId: initialSubFolderId ?? null,
            page: 1,
            limit: 50,
          },
          user,
          threadsT,
          logger,
          locale,
        ),
        activeThreadIdForFetch
          ? MessagesRepository.listMessages(
              {
                threadId: activeThreadIdForFetch,
                rootFolderId: initialRootFolderId,
              },
              user,
              messagesT,
              logger,
              locale,
            )
          : Promise.resolve(null),
        user.isPublic
          ? Promise.resolve(null)
          : ChatSettingsRepository.getSettings(user, logger, settingsT),
      ]);

    if (foldersResult.success) {
      initialFoldersData = foldersResult.data;
    }
    if (threadsResult.success) {
      initialThreadsData = threadsResult.data;
    }
    if (
      messagesResult &&
      !messagesResult.success &&
      messagesResult.errorType === ErrorResponseTypes.NOT_FOUND
    ) {
      notFound();
    }
    if (messagesResult && messagesResult.success) {
      initialMessagesData = messagesResult.data;
    }
    if (settingsResult && settingsResult.success) {
      initialSettingsData = settingsResult.data;
    }

    // Fetch path + character in parallel (character depends on settings, path depends on thread)
    const selectedSkill = initialSettingsData?.selectedSkill ?? null;

    const [pathResult, characterResult] = await Promise.all([
      activeThreadIdForFetch
        ? pathRepository.getPath(
            { threadId: activeThreadIdForFetch },
            {
              rootFolderId: initialRootFolderId,
              leafMessageId: leafMessageId ?? undefined,
            },
            user,
            pathT,
            logger,
            locale,
          )
        : Promise.resolve(null),
      selectedSkill
        ? SkillsRepository.getSkillById(
            { id: selectedSkill },
            user,
            logger,
            locale,
            "chat-selected-skill",
          )
        : Promise.resolve(null),
    ]);

    if (pathResult && pathResult.success) {
      initialPathData = pathResult.data;
    }
    if (characterResult && characterResult.success) {
      initialSkillData = characterResult.data;
    }

    // Fetch public feed data server-side when on the public folder with no active thread
    if (
      initialRootFolderId === DefaultFolderId.PUBLIC &&
      !activeThreadIdForFetch
    ) {
      const { t: publicFeedT } = publicFeedScopedTranslation.scopedT(locale);
      const publicFeedResult = await PublicFeedRepository.getFeed(
        { sortMode: FeedSortMode.HOT, page: 1, limit: 20 },
        user,
        publicFeedT,
        logger,
        locale,
      );
      if (publicFeedResult.success) {
        initialPublicFeedData = publicFeedResult.data;
      }
    }

    // Prefetch folder contents for the sidebar (avoids loading flash on mount).
    // When in a subfolder, fetch BOTH root-level (subFolderId: null) AND the
    // subfolder's contents in parallel - root seeds the top-level EndpointsPage,
    // subfolder seeds the expanded FolderRow's child EndpointsPage.
    const folderContentsPromises: [
      ReturnType<typeof FolderContentsRepository.getFolderContents>,
      ReturnType<typeof FolderContentsRepository.getFolderContents> | null,
    ] = [
      FolderContentsRepository.getFolderContents(
        { rootFolderId: initialRootFolderId },
        { subFolderId: undefined }, // always fetch root level
        user,
        folderContentsT,
        logger,
        locale,
      ),
      initialSubFolderId
        ? FolderContentsRepository.getFolderContents(
            { rootFolderId: initialRootFolderId },
            { subFolderId: initialSubFolderId },
            user,
            folderContentsT,
            logger,
            locale,
          )
        : null,
    ];
    const [rootContentsResult, subFolderContentsResult] = await Promise.all(
      folderContentsPromises,
    );
    if (rootContentsResult.success) {
      initialFolderContentsData = rootContentsResult.data;
    }
    if (subFolderContentsResult && subFolderContentsResult.success) {
      initialSubFolderContentsData = subFolderContentsResult.data;
    }
  }

  // For incognito routes, settings and skill are not fetched above (localStorage-only).
  // But we still need the default skill data so SSR and client render the same
  // Selector button structure - otherwise React hydration fails and causes a blank flash.
  if (initialSkillData === null && user) {
    const defaultSkillResult = await SkillsRepository.getSkillById(
      { id: "thea" },
      user,
      logger,
      locale,
      "chat-default-skill",
    );
    if (defaultSkillResult.success) {
      initialSkillData = defaultSkillResult.data;
    }
  }

  return {
    locale,
    user,
    platform: Platform.NEXT_PAGE,
    creditsToUse,
    initialRootFolderId,
    initialSubFolderId,
    initialThreadId,
    rootFolderPermissions,
    leafMessageId,
    initialFoldersData,
    initialThreadsData,
    initialMessagesData,
    initialPathData,
    initialSettingsData,
    initialSkillData,
    initialPublicFeedData,
    initialFolderContentsData,
    initialSubFolderContentsData,
  };
}

export function TanstackPage(data: ThreadsPathPageData): JSX.Element {
  const { t: userT } = userScopedTranslation.scopedT(data.locale);

  if (!data.user) {
    return <Div>{userT("auth.errors.unknownError")}</Div>;
  }

  return <ThreadsPageClient {...data} user={data.user} />;
}

export default async function ThreadsPathPage({
  params,
  searchParams,
}: ThreadsPathPageProps): Promise<JSX.Element> {
  const data = await tanstackLoader({ params, searchParams });
  return <TanstackPage {...data} />;
}
