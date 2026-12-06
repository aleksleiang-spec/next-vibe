"use client";

/**
 * FolderContentsWidget - the real renderer for folder-contents endpoint.
 *
 * Renders a flat list of items (folders + threads) for the current level.
 * When a folder is expanded (activeFolderId === item.id), renders a child
 * EndpointsPage for that subfolder level beneath it.
 *
 * Ownership: this widget owns all item-level rendering.
 * FoldersListContainer (folders endpoint) owns only the shell:
 * root-folder tabs, new-chat button, search, and the top-level EndpointsPage call.
 */

import { DefaultFolderId } from "next-vibe/core/execution-context";
import { success } from "next-vibe/core/route/response.schema";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "next-vibe/ui/components/alert-dialog";
import { Button } from "next-vibe/ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "next-vibe/ui/components/dialog";
import { Div, type DivMouseEvent } from "next-vibe/ui/components/div";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "next-vibe/ui/components/dropdown-menu";
import { Archive } from "next-vibe/ui/components/icons/Archive";
import { ArchiveRestore } from "next-vibe/ui/components/icons/ArchiveRestore";
import { ChevronDown } from "next-vibe/ui/components/icons/ChevronDown";
import { ChevronRight } from "next-vibe/ui/components/icons/ChevronRight";
import { Edit } from "next-vibe/ui/components/icons/Edit";
import { FolderInput } from "next-vibe/ui/components/icons/FolderInput";
import { FolderOpen } from "next-vibe/ui/components/icons/FolderOpen";
import { FolderPlus } from "next-vibe/ui/components/icons/FolderPlus";
import { MessageSquarePlus } from "next-vibe/ui/components/icons/MessageSquarePlus";
import { MoreVertical } from "next-vibe/ui/components/icons/MoreVertical";
import { Pin } from "next-vibe/ui/components/icons/Pin";
import { PinOff } from "next-vibe/ui/components/icons/PinOff";
import { Plug } from "next-vibe/ui/components/icons/Plug";
import { Share2 } from "next-vibe/ui/components/icons/Share2";
import { Shield } from "next-vibe/ui/components/icons/Shield";
import { Trash2 } from "next-vibe/ui/components/icons/Trash2";
import { Input } from "next-vibe/ui/components/input";
import { Link } from "next-vibe/ui/components/link";
import { Span } from "next-vibe/ui/components/span";
import { useRouter, useSilentHistory } from "next-vibe/ui/hooks/use-navigation";
import { useTouchDevice } from "next-vibe/ui/hooks/use-touch-device";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import {
  useWidgetContext,
  useWidgetForm,
  useWidgetPlatform,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { apiClient } from "next-vibe/unified-ui/hooks/store";
import { useEndpoint } from "next-vibe/unified-ui/hooks/use-endpoint";
import { EndpointsPage } from "next-vibe/unified-ui/renderers/web/EndpointsPage";
import { Icon } from "next-vibe/unified-ui/widgets/form-fields/icon-field/icon-component";
import type { IconKey } from "next-vibe/unified-ui/widgets/form-fields/icon-field/icons";
import { NavigateButtonWidget } from "next-vibe/unified-ui/widgets/interactive/navigate-button/widget";
import { useMemo, useState } from "react";

import { chatColors, chatTransitions } from "@/_pages/chat/lib/design-tokens";
import {
  getFolderColor,
  getFolderDisplayName,
  getFolderIcon,
  isDefaultFolder,
} from "@/_pages/chat/lib/utils/folder-utils";
import { buildFolderUrl } from "@/_pages/chat/lib/utils/navigation";

import { isDefaultFolderId } from "../../config";
import { NEW_MESSAGE_ID, ThreadStreamingState } from "../../enum";
import createFolderDefinition from "../../folders/[rootFolderId]/create/definition";
import { scopedTranslation as createFolderTranslation } from "../../folders/[rootFolderId]/create/i18n";
import type { FolderListResponseOutput } from "../../folders/[rootFolderId]/definition";
import foldersDefinition from "../../folders/[rootFolderId]/definition";
import { scopedTranslation as foldersScopedTranslation } from "../../folders/[rootFolderId]/i18n";
import { FolderPermissionsDialog } from "../../folders/[rootFolderId]/widget/folder-permissions-dialog";
import { FolderProjectDialog } from "../../folders/[rootFolderId]/widget/folder-project-dialog";
import { supportsFolderProjects } from "../../folders/subfolders/[subFolderId]/project/project-roots";
import renameDefinitions from "../../folders/subfolders/[subFolderId]/rename/definition";
import { scopedTranslation as renameFolderTranslation } from "../../folders/subfolders/[subFolderId]/rename/i18n";
import { useBootSeed, useChatBootContext } from "../../hooks/context";
import { useChatNavigationStore } from "../../hooks/use-chat-navigation-store";
import {
  type ChatT,
  scopedTranslation as chatScopedTranslation,
} from "../../i18n";
import {
  SendThreadToSupportDialog,
  ThreadExportMenuItems,
} from "../../threads/[threadId]/export/widget";
import { ThreadShareDialog } from "../../threads/[threadId]/share-links/widget";
import { handleThreadDeleteError } from "../../threads/[threadId]/stale-delete";
import { scopedTranslation as threadsScopedTranslation } from "../../threads/i18n";
import type { FolderContentsItem } from "./definition";
import definitions from "./definition";
import { folderIdToChannelKind } from "./subscription";

type FolderFromList = FolderListResponseOutput["folders"][number];

// ---------------------------------------------------------------------------
// Folder name helper using scoped chat translation
// ---------------------------------------------------------------------------

function getFolderName(folderId: DefaultFolderId, tChat: ChatT): string {
  const folderNames: Record<DefaultFolderId, string> = {
    [DefaultFolderId.PRIVATE]: tChat("config.folders.private"),
    [DefaultFolderId.INCOGNITO]: tChat("config.folders.incognito"),
    [DefaultFolderId.SHARED]: tChat("config.folders.shared"),
    [DefaultFolderId.PUBLIC]: tChat("config.folders.public"),
    [DefaultFolderId.BACKGROUND]: tChat("config.folders.background"),
    [DefaultFolderId.REMOTE]: tChat("config.folders.remote"),
  };
  return folderNames[folderId];
}

// ---------------------------------------------------------------------------
// Color helpers (copied from folders widget)
// ---------------------------------------------------------------------------

/* eslint-disable i18next/no-literal-string */
function getFolderHoverClasses(color: string | null): {
  hover: string;
  active: string;
  border: string;
} {
  switch (color) {
    case "sky":
      return {
        hover: "hover:bg-sky-500/8",
        active: "bg-sky-500/12",
        border: "border-sky-400",
      };
    case "teal":
      return {
        hover: "hover:bg-teal-500/8",
        active: "bg-teal-500/12",
        border: "border-teal-400",
      };
    case "amber":
      return {
        hover: "hover:bg-amber-500/8",
        active: "bg-amber-500/12",
        border: "border-amber-400",
      };
    case "purple":
      return {
        hover: "hover:bg-purple-500/8",
        active: "bg-purple-500/12",
        border: "border-purple-400",
      };
    case "zinc":
      return {
        hover: "hover:bg-zinc-500/8",
        active: "bg-zinc-500/12",
        border: "border-zinc-400",
      };
    case "indigo":
      return {
        hover: "hover:bg-indigo-500/8",
        active: "bg-indigo-500/12",
        border: "border-indigo-400",
      };
    default:
      return {
        hover: "hover:bg-accent/50",
        active: "bg-accent",
        border: "border-primary",
      };
  }
}
/* eslint-enable i18next/no-literal-string */

// ---------------------------------------------------------------------------
// ThreadRow
// ---------------------------------------------------------------------------

function ThreadRow({
  item,
  allFolders,
}: {
  item: FolderContentsItem;
  allFolders: FolderFromList[];
}): React.JSX.Element {
  const { locale, logger, user } = useWidgetContext();
  const { t: tFolders } = foldersScopedTranslation.scopedT(locale);
  const { t } = threadsScopedTranslation.scopedT(locale);
  const { t: tChat } = chatScopedTranslation.scopedT(locale);
  const isTouch = useTouchDevice();
  const [isHovered, setIsHovered] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isTouched, setIsTouched] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [supportDialogOpen, setSupportDialogOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(item.title ?? "");
  const activeThreadId = useChatNavigationStore((s) => s.activeThreadId);
  const setNavigation = useChatNavigationStore((s) => s.setNavigation);
  const { pushState } = useSilentHistory();
  const isActive = activeThreadId === item.id;
  const isIncognito = item.rootFolderId === DefaultFolderId.INCOGNITO;

  const isThreadStreaming = item.streamingState !== ThreadStreamingState.IDLE;

  const handleThreadClick = (e: DivMouseEvent): void => {
    if (isEditing) {
      return;
    }
    if (e.target.closest?.("button") || e.target.closest?.("input")) {
      return;
    }
    setNavigation({
      activeThreadId: item.id,
      currentRootFolderId: item.rootFolderId,
      currentSubFolderId: item.folderId ?? null,
    });
    const url = item.folderId
      ? `/${locale}/threads/${item.rootFolderId}/${item.folderId}/${item.id}`
      : `/${locale}/threads/${item.rootFolderId}/${item.id}`;
    pushState(url);
  };

  const mutateThread = async (updates: {
    title?: string;
    pinned?: boolean;
    archived?: boolean;
    folderId?: string | null;
  }): Promise<void> => {
    const isFolderMove =
      "folderId" in updates && updates.folderId !== item.folderId;

    if (isFolderMove) {
      // Remove from current folder's cache
      apiClient.updateEndpointData(
        definitions.GET,
        logger,
        (old) => {
          if (!old?.success) {
            return old;
          }
          return success({
            ...old.data,
            items: old.data.items.filter((i) => i.id !== item.id),
          });
        },
        {
          urlPathParams: { rootFolderId: item.rootFolderId },
          requestData: { subFolderId: item.folderId ?? null, threadIds: null },
        },
      );
      // Add to target folder's cache
      const updatedItem: FolderContentsItem = {
        ...item,
        ...updates,
        folderId: updates.folderId ?? null,
        updatedAt: new Date(),
      };
      apiClient.updateEndpointData(
        definitions.GET,
        logger,
        (old) => {
          if (!old?.success) {
            return old;
          }
          return success({
            ...old.data,
            items: [updatedItem, ...old.data.items],
          });
        },
        {
          urlPathParams: { rootFolderId: item.rootFolderId },
          requestData: {
            subFolderId: updates.folderId ?? null,
            threadIds: null,
          },
        },
      );
    } else {
      apiClient.updateEndpointData(
        definitions.GET,
        logger,
        (old) => {
          if (!old?.success) {
            return old;
          }
          return success({
            ...old.data,
            items: old.data.items.map((i) =>
              i.id === item.id ? { ...i, ...updates } : i,
            ),
          });
        },
        {
          urlPathParams: { rootFolderId: item.rootFolderId },
          requestData: { subFolderId: item.folderId ?? null, threadIds: null },
        },
      );
    }
    if (isIncognito) {
      const { ChatThreadsRepositoryClient } =
        await import("../../threads/repository-client");
      await ChatThreadsRepositoryClient.updateThread(
        item.id,
        updates,
        logger,
        locale,
      );
    } else {
      const threadDef = await import("../../threads/[threadId]/definition");
      await apiClient.mutate(
        threadDef.default.PATCH,
        logger,
        user,
        { ...updates, rootFolderId: item.rootFolderId },
        { threadId: item.id },
        locale,
      );
    }
  };

  const handleSaveEdit = (): void => {
    if (editTitle.trim() && editTitle.trim() !== item.title) {
      void mutateThread({ title: editTitle.trim() });
    }
    setIsEditing(false);
  };

  const handleConfirmDelete = (): void => {
    void (async (): Promise<void> => {
      apiClient.updateEndpointData(
        definitions.GET,
        logger,
        (old) => {
          if (!old?.success) {
            return old;
          }
          return success({
            ...old.data,
            items: old.data.items.filter((i) => i.id !== item.id),
          });
        },
        {
          urlPathParams: { rootFolderId: item.rootFolderId },
          requestData: { subFolderId: item.folderId ?? null, threadIds: null },
        },
      );
      if (isActive) {
        setNavigation({
          activeThreadId: NEW_MESSAGE_ID,
          currentRootFolderId: item.rootFolderId,
          currentSubFolderId: null,
        });
        pushState(`/${locale}/threads/${item.rootFolderId}/${NEW_MESSAGE_ID}`);
      }
      if (isIncognito) {
        const { ChatThreadsRepositoryClient } =
          await import("../../threads/repository-client");
        await ChatThreadsRepositoryClient.deleteThread(item.id, logger, locale);
      } else {
        const threadDef = await import("../../threads/[threadId]/definition");
        const deletedRow = {
          threadId: item.id,
          rootFolderId: item.rootFolderId,
          folderId: item.folderId ?? null,
          list: "folder-contents" as const,
          createdAt: item.createdAt,
          updatedAt: item.updatedAt,
          ownerKnown: item.userId !== null,
          streamingState: item.streamingState ?? null,
          isActive,
        };
        await apiClient.mutate(
          threadDef.default.DELETE,
          logger,
          user,
          { rootFolderId: item.rootFolderId },
          { threadId: item.id },
          locale,
          {
            onSuccess: async () => {
              const { getAudioQueue } =
                await import("../../../ai-stream/stream/hooks/audio-queue");
              getAudioQueue(logger).discardThread(item.id);
            },
            onError: ({ error }) =>
              handleThreadDeleteError(error, deletedRow, logger, () =>
                apiClient.refetchEndpoint(definitions.GET, logger, {
                  urlPathParams: { rootFolderId: item.rootFolderId },
                  requestData: {
                    subFolderId: item.folderId ?? null,
                    threadIds: null,
                  },
                }),
              ),
          },
        );
      }
    })();
    setDeleteDialogOpen(false);
  };

  // Export and "Send to support" work for every thread the viewer can see,
  // so the menu is always available.

  return (
    <>
      <Div
        className={cn(
          "relative flex items-center gap-2 px-2 py-1.5 rounded-md min-h-9 cursor-pointer",
          chatTransitions.colors,
          isActive
            ? cn(chatColors.sidebar.active, "shadow-sm")
            : chatColors.sidebar.hover,
        )}
        onClick={handleThreadClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          if (!dropdownOpen) {
            setIsHovered(false);
          }
        }}
        onTouchStart={() => setIsTouched(true)}
        onTouchEnd={() => setTimeout(() => setIsTouched(false), 3000)}
      >
        {isEditing ? (
          <Div className="flex-1 min-w-0">
            <Input<"text">
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onBlur={handleSaveEdit}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSaveEdit();
                } else if (e.key === "Escape") {
                  setEditTitle(item.title ?? "");
                  setIsEditing(false);
                }
              }}
              className="w-full px-2 py-1 text-sm bg-background border border-border rounded"
            />
          </Div>
        ) : (
          <Div className="flex-1 min-w-0">
            <Div className="text-sm font-medium truncate">{item.title}</Div>
          </Div>
        )}

        {!isEditing && (isHovered || isTouched || isActive || isTouch) && (
          <Div onClick={(e) => e.stopPropagation()}>
            {/* Taps on the menu must never reach the row (it navigates) */}
            <DropdownMenu
              open={dropdownOpen}
              onOpenChange={(open) => {
                setDropdownOpen(open);
                if (!open) {
                  setIsHovered(false);
                  setIsTouched(false);
                }
              }}
            >
              <DropdownMenuTrigger asChild>
                <Button
                  aria-label={t("widget.actions.menu")}
                  title={t("widget.actions.menu")}
                  variant="ghost"
                  size="icon"
                  className="h-5 w-6"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDropdownOpen(true);
                  }}
                >
                  <MoreVertical className="h-3.5 w-3.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                onCloseAutoFocus={(e) => e?.preventDefault()}
                onClick={(e) => e.stopPropagation()}
              >
                {item.canEdit && (
                  <DropdownMenuItem
                    onSelect={() => {
                      setDropdownOpen(false);
                      void mutateThread({ pinned: !item.pinned });
                    }}
                    className="cursor-pointer"
                  >
                    {item.pinned ? (
                      <PinOff className="h-4 w-4 mr-2" />
                    ) : (
                      <Pin className="h-4 w-4 mr-2" />
                    )}
                    {item.pinned
                      ? tFolders("widget.folderList.unpin")
                      : tFolders("widget.folderList.pin")}
                  </DropdownMenuItem>
                )}
                {item.canEdit && (
                  <DropdownMenuItem
                    onSelect={() => {
                      setDropdownOpen(false);
                      setIsEditing(true);
                    }}
                    className="cursor-pointer"
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    {tFolders("widget.actions.rename")}
                  </DropdownMenuItem>
                )}
                {item.canEdit && (
                  <DropdownMenuItem
                    onSelect={() => {
                      setDropdownOpen(false);
                      void mutateThread({ archived: !item.archived });
                    }}
                    className="cursor-pointer"
                  >
                    {item.archived ? (
                      <ArchiveRestore className="h-4 w-4 mr-2" />
                    ) : (
                      <Archive className="h-4 w-4 mr-2" />
                    )}
                    {item.archived
                      ? t("widget.actions.unarchive")
                      : t("widget.actions.archive")}
                  </DropdownMenuItem>
                )}
                {item.canEdit &&
                  item.rootFolderId === DefaultFolderId.PRIVATE && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onSelect={() => {
                          setDropdownOpen(false);
                          void (async (): Promise<void> => {
                            // Remove from private folder cache
                            apiClient.updateEndpointData(
                              definitions.GET,
                              logger,
                              (old) => {
                                if (!old?.success) {
                                  return old;
                                }
                                return success({
                                  ...old.data,
                                  items: old.data.items.filter(
                                    (i) => i.id !== item.id,
                                  ),
                                });
                              },
                              {
                                urlPathParams: {
                                  rootFolderId: item.rootFolderId,
                                },
                                requestData: {
                                  subFolderId: item.folderId ?? null,
                                  threadIds: null,
                                },
                              },
                            );
                            const threadDef =
                              await import("../../threads/[threadId]/definition");
                            await apiClient.mutate(
                              threadDef.default.PATCH,
                              logger,
                              user,
                              {
                                rootFolderId: DefaultFolderId.SHARED,
                                folderId: null,
                              },
                              { threadId: item.id },
                              locale,
                            );
                          })();
                        }}
                        className="cursor-pointer"
                      >
                        <Share2 className="h-4 w-4 mr-2" />
                        {tFolders("widget.sharedThread.moveToShared")}
                      </DropdownMenuItem>
                    </>
                  )}
                {item.canEdit && allFolders.length > 0 && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger className="cursor-pointer">
                        <FolderInput className="h-4 w-4 mr-2" />
                        {t("widget.actions.moveToFolder")}
                      </DropdownMenuSubTrigger>
                      <DropdownMenuSubContent>
                        {item.folderId !== null && (
                          <DropdownMenuItem
                            onSelect={() => {
                              setDropdownOpen(false);
                              void mutateThread({ folderId: null });
                            }}
                            className="cursor-pointer"
                          >
                            <Icon icon="folder" className="h-4 w-4 mr-2" />
                            {getFolderName(item.rootFolderId, tChat)}
                          </DropdownMenuItem>
                        )}
                        {allFolders.map((folder) => (
                          <DropdownMenuItem
                            key={folder.id}
                            onSelect={() => {
                              setDropdownOpen(false);
                              void mutateThread({ folderId: folder.id });
                            }}
                            disabled={item.folderId === folder.id}
                            className="cursor-pointer"
                          >
                            <Icon
                              icon={folder.icon ?? "folder"}
                              className="h-4 w-4 mr-2"
                            />
                            {folder.name}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                  </>
                )}
                <DropdownMenuSeparator />
                <ThreadExportMenuItems
                  threadId={item.id}
                  rootFolderId={item.rootFolderId}
                  locale={locale}
                  logger={logger}
                  user={user}
                  onClose={() => setDropdownOpen(false)}
                  onSendToSupport={() => setSupportDialogOpen(true)}
                />
                {item.canDelete && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onSelect={() => {
                        setDropdownOpen(false);
                        setDeleteDialogOpen(true);
                      }}
                      className="text-destructive cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      {tFolders("widget.common.delete")}
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </Div>
        )}

        {isThreadStreaming && (
          /* eslint-disable i18next/no-literal-string */
          <Div className="flex items-center gap-0.5 shrink-0">
            <Div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0ms]" />
            <Div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:150ms]" />
            <Div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:300ms]" />
          </Div>
          /* eslint-enable i18next/no-literal-string */
        )}

        {item.pinned && (
          <Div className="absolute top-1 right-1 w-1.5 h-1.5 bg-primary rounded-full" />
        )}
      </Div>

      {supportDialogOpen && (
        <SendThreadToSupportDialog
          open={supportDialogOpen}
          onOpenChange={setSupportDialogOpen}
          threadId={item.id}
          rootFolderId={item.rootFolderId}
          threadTitle={item.title ?? ""}
          locale={locale}
          logger={logger}
          user={user}
        />
      )}

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {tFolders("widget.threadList.deleteDialog.title")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {tFolders("widget.threadList.deleteDialog.description", {
                title: item.title ?? "",
              })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              {tFolders("widget.common.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {tFolders("widget.common.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

// ---------------------------------------------------------------------------
// timeAgo helper
// ---------------------------------------------------------------------------

/* eslint-disable i18next/no-literal-string */
function timeAgo(date: Date | string): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (seconds < 60) {
    return `${seconds}s`;
  }
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) {
    return `${minutes}m`;
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours}h`;
  }
  const days = Math.floor(hours / 24);
  return `${days}d`;
}
/* eslint-enable i18next/no-literal-string */

// ---------------------------------------------------------------------------
// ThreadRowShared - 2-line variant for the SHARED root folder
// ---------------------------------------------------------------------------

function ThreadRowShared({
  item,
}: {
  item: FolderContentsItem;
}): React.JSX.Element {
  const { locale, logger, user } = useWidgetContext();
  const { t: tFolders } = foldersScopedTranslation.scopedT(locale);
  const { t } = threadsScopedTranslation.scopedT(locale);
  const isTouch = useTouchDevice();
  const [isHovered, setIsHovered] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isTouched, setIsTouched] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(item.title ?? "");
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [supportDialogOpen, setSupportDialogOpen] = useState(false);
  const activeThreadId = useChatNavigationStore((s) => s.activeThreadId);
  const setNavigation = useChatNavigationStore((s) => s.setNavigation);
  const { pushState } = useSilentHistory();
  const isActive = activeThreadId === item.id;
  const isThreadStreaming = item.streamingState !== ThreadStreamingState.IDLE;
  const activeShareCount = item.activeShareCount ?? 0;
  const lastSharedAt = item.lastSharedAt ?? null;

  const handleThreadClick = (e: DivMouseEvent): void => {
    if (isEditing) {
      return;
    }
    if (e.target.closest?.("button") || e.target.closest?.("input")) {
      return;
    }
    setNavigation({
      activeThreadId: item.id,
      currentRootFolderId: item.rootFolderId,
      currentSubFolderId: item.folderId ?? null,
    });
    const url = item.folderId
      ? `/${locale}/threads/${item.rootFolderId}/${item.folderId}/${item.id}`
      : `/${locale}/threads/${item.rootFolderId}/${item.id}`;
    pushState(url);
  };

  const mutateThread = async (updates: {
    title?: string;
    pinned?: boolean;
    archived?: boolean;
    folderId?: string | null;
  }): Promise<void> => {
    const isFolderMove =
      "folderId" in updates && updates.folderId !== item.folderId;
    if (isFolderMove) {
      apiClient.updateEndpointData(
        definitions.GET,
        logger,
        (old) => {
          if (!old?.success) {
            return old;
          }
          return success({
            ...old.data,
            items: old.data.items.filter((i) => i.id !== item.id),
          });
        },
        {
          urlPathParams: { rootFolderId: item.rootFolderId },
          requestData: { subFolderId: item.folderId ?? null, threadIds: null },
        },
      );
    } else {
      apiClient.updateEndpointData(
        definitions.GET,
        logger,
        (old) => {
          if (!old?.success) {
            return old;
          }
          return success({
            ...old.data,
            items: old.data.items.map((i) =>
              i.id === item.id ? { ...i, ...updates } : i,
            ),
          });
        },
        {
          urlPathParams: { rootFolderId: item.rootFolderId },
          requestData: { subFolderId: item.folderId ?? null, threadIds: null },
        },
      );
    }
    const threadDef = await import("../../threads/[threadId]/definition");
    await apiClient.mutate(
      threadDef.default.PATCH,
      logger,
      user,
      { ...updates, rootFolderId: item.rootFolderId },
      { threadId: item.id },
      locale,
    );
  };

  const handleSaveEdit = (): void => {
    if (editTitle.trim() && editTitle.trim() !== item.title) {
      void mutateThread({ title: editTitle.trim() });
    }
    setIsEditing(false);
  };

  const handleConfirmDelete = (): void => {
    void (async (): Promise<void> => {
      apiClient.updateEndpointData(
        definitions.GET,
        logger,
        (old) => {
          if (!old?.success) {
            return old;
          }
          return success({
            ...old.data,
            items: old.data.items.filter((i) => i.id !== item.id),
          });
        },
        {
          urlPathParams: { rootFolderId: item.rootFolderId },
          requestData: { subFolderId: item.folderId ?? null, threadIds: null },
        },
      );
      if (isActive) {
        setNavigation({
          activeThreadId: NEW_MESSAGE_ID,
          currentRootFolderId: item.rootFolderId,
          currentSubFolderId: null,
        });
        pushState(`/${locale}/threads/${item.rootFolderId}/${NEW_MESSAGE_ID}`);
      }
      const threadDef = await import("../../threads/[threadId]/definition");
      const deletedRow = {
        threadId: item.id,
        rootFolderId: item.rootFolderId,
        folderId: item.folderId ?? null,
        list: "folder-contents" as const,
        createdAt: item.createdAt,
        updatedAt: item.updatedAt,
        ownerKnown: item.userId !== null,
        streamingState: item.streamingState ?? null,
        isActive,
      };
      await apiClient.mutate(
        threadDef.default.DELETE,
        logger,
        user,
        { rootFolderId: item.rootFolderId },
        { threadId: item.id },
        locale,
        {
          onSuccess: async () => {
            const { getAudioQueue } =
              await import("../../../ai-stream/stream/hooks/audio-queue");
            getAudioQueue(logger).discardThread(item.id);
          },
          onError: ({ error }) =>
            handleThreadDeleteError(error, deletedRow, logger, () =>
              apiClient.refetchEndpoint(definitions.GET, logger, {
                urlPathParams: { rootFolderId: item.rootFolderId },
                requestData: {
                  subFolderId: item.folderId ?? null,
                  threadIds: null,
                },
              }),
            ),
        },
      );
    })();
    setDeleteDialogOpen(false);
  };

  /* eslint-disable i18next/no-literal-string */
  const shareStatusLine =
    activeShareCount > 0 ? (
      <Div
        className="flex items-center gap-1.5 text-xs text-teal-500 dark:text-teal-400 cursor-pointer hover:text-teal-400 dark:hover:text-teal-300 transition-colors"
        onClick={(e) => {
          e.stopPropagation();
          setShareDialogOpen(true);
        }}
      >
        <Share2 className="h-3 w-3 shrink-0" />
        <Span>
          {tFolders("widget.sharedThread.linkCount", {
            count: activeShareCount,
          })}
          {lastSharedAt ? ` · ${timeAgo(lastSharedAt)}` : ""}
        </Span>
      </Div>
    ) : (
      <Div
        className="flex items-center gap-1.5 text-xs text-muted-foreground/60 cursor-pointer hover:text-teal-400 dark:hover:text-teal-300 transition-colors"
        onClick={(e) => {
          e.stopPropagation();
          setShareDialogOpen(true);
        }}
      >
        <Share2 className="h-3 w-3 shrink-0" />
        <Span>{tFolders("widget.sharedThread.noLinks")}</Span>
      </Div>
    );
  /* eslint-enable i18next/no-literal-string */

  return (
    <>
      <Div
        className={cn(
          "relative flex flex-col gap-0.5 px-2 py-1.5 rounded-md cursor-pointer",
          chatTransitions.colors,
          isActive
            ? cn(chatColors.sidebar.active, "shadow-sm")
            : chatColors.sidebar.hover,
        )}
        onClick={handleThreadClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          if (!dropdownOpen) {
            setIsHovered(false);
          }
        }}
        onTouchStart={() => setIsTouched(true)}
        onTouchEnd={() => setTimeout(() => setIsTouched(false), 3000)}
      >
        {/* Line 1: title + actions */}
        <Div className="flex items-center gap-2 min-w-0">
          {isEditing ? (
            <Div className="flex-1 min-w-0">
              <Input<"text">
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onBlur={handleSaveEdit}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSaveEdit();
                  } else if (e.key === "Escape") {
                    setEditTitle(item.title ?? "");
                    setIsEditing(false);
                  }
                }}
                className="w-full px-2 py-1 text-sm bg-background border border-border rounded"
              />
            </Div>
          ) : (
            <Div className="text-sm font-medium truncate flex-1 min-w-0">
              {item.title}
            </Div>
          )}

          {!isEditing && (isHovered || isTouched || isActive || isTouch) && (
            <Div className="flex items-center gap-1 shrink-0">
              {
                <Div onClick={(e) => e.stopPropagation()}>
                  {/* Taps on the menu must never reach the row (it navigates) */}
                  <DropdownMenu
                    open={dropdownOpen}
                    onOpenChange={(open) => {
                      setDropdownOpen(open);
                      if (!open) {
                        setIsHovered(false);
                        setIsTouched(false);
                      }
                    }}
                  >
                    <DropdownMenuTrigger asChild>
                      <Button
                        aria-label={tFolders("widget.folderList.menu")}
                        title={tFolders("widget.folderList.menu")}
                        variant="ghost"
                        size="icon"
                        className="h-5 w-6"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDropdownOpen(true);
                        }}
                      >
                        <MoreVertical className="h-3.5 w-3.5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      onCloseAutoFocus={(e) => e?.preventDefault()}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {item.canEdit && (
                        <DropdownMenuItem
                          onSelect={() => {
                            setDropdownOpen(false);
                            void mutateThread({ pinned: !item.pinned });
                          }}
                          className="cursor-pointer"
                        >
                          {item.pinned ? (
                            <PinOff className="h-4 w-4 mr-2" />
                          ) : (
                            <Pin className="h-4 w-4 mr-2" />
                          )}
                          {item.pinned
                            ? tFolders("widget.folderList.unpin")
                            : tFolders("widget.folderList.pin")}
                        </DropdownMenuItem>
                      )}
                      {item.canEdit && (
                        <DropdownMenuItem
                          onSelect={() => {
                            setDropdownOpen(false);
                            setIsEditing(true);
                          }}
                          className="cursor-pointer"
                        >
                          <Edit className="h-4 w-4 mr-2" />
                          {tFolders("widget.actions.rename")}
                        </DropdownMenuItem>
                      )}
                      {item.canEdit && (
                        <DropdownMenuItem
                          onSelect={() => {
                            setDropdownOpen(false);
                            void mutateThread({ archived: !item.archived });
                          }}
                          className="cursor-pointer"
                        >
                          {item.archived ? (
                            <ArchiveRestore className="h-4 w-4 mr-2" />
                          ) : (
                            <Archive className="h-4 w-4 mr-2" />
                          )}
                          {item.archived
                            ? t("widget.actions.unarchive")
                            : t("widget.actions.archive")}
                        </DropdownMenuItem>
                      )}
                      {item.canEdit && (
                        <DropdownMenuItem
                          onSelect={() => {
                            setDropdownOpen(false);
                            setShareDialogOpen(true);
                          }}
                          className="cursor-pointer"
                        >
                          <Share2 className="h-4 w-4 mr-2" />
                          {tFolders("widget.sharedThread.shareAction")}
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuSeparator />
                      <ThreadExportMenuItems
                        threadId={item.id}
                        rootFolderId={item.rootFolderId}
                        locale={locale}
                        logger={logger}
                        user={user}
                        onClose={() => setDropdownOpen(false)}
                        onSendToSupport={() => setSupportDialogOpen(true)}
                      />
                      {item.canDelete && (
                        <>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onSelect={() => {
                              setDropdownOpen(false);
                              setDeleteDialogOpen(true);
                            }}
                            className="text-destructive cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            {tFolders("widget.common.delete")}
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </Div>
              }
            </Div>
          )}

          {isThreadStreaming && (
            <Div className="flex items-center gap-0.5 shrink-0">
              <Div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0ms]" />
              <Div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:150ms]" />
              <Div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:300ms]" />
            </Div>
          )}

          {item.pinned && (
            <Div className="absolute top-1 right-1 w-1.5 h-1.5 bg-primary rounded-full" />
          )}
        </Div>

        {/* Line 2: share status - always visible */}
        {!isEditing && shareStatusLine}
      </Div>

      {supportDialogOpen && (
        <SendThreadToSupportDialog
          open={supportDialogOpen}
          onOpenChange={setSupportDialogOpen}
          threadId={item.id}
          rootFolderId={item.rootFolderId}
          threadTitle={item.title ?? ""}
          locale={locale}
          logger={logger}
          user={user}
        />
      )}

      {/* Share dialog */}
      {shareDialogOpen && (
        <ThreadShareDialog
          open={shareDialogOpen}
          onOpenChange={setShareDialogOpen}
          threadId={item.id}
          threadTitle={item.title ?? ""}
          currentRootFolderId={item.rootFolderId}
          locale={locale}
          user={user}
          logger={logger}
        />
      )}

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {tFolders("widget.threadList.deleteDialog.title")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {tFolders("widget.threadList.deleteDialog.description", {
                title: item.title ?? "",
              })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              {tFolders("widget.common.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {tFolders("widget.common.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

// ---------------------------------------------------------------------------
// FolderRow
// ---------------------------------------------------------------------------

function FolderRow({
  item,
  activeRootFolderId,
  allFolders,
}: {
  item: FolderContentsItem;
  activeRootFolderId: DefaultFolderId;
  allFolders: FolderFromList[];
}): React.JSX.Element {
  const isTouch = useTouchDevice();
  const { locale, logger, user } = useWidgetContext();
  const platform = useWidgetPlatform();
  const { t } = foldersScopedTranslation.scopedT(locale);
  const { t: tChat } = chatScopedTranslation.scopedT(locale);
  const setNavigation = useChatNavigationStore((s) => s.setNavigation);
  const activeFolderId = useChatNavigationStore((s) => s.currentSubFolderId);
  const router = useRouter();
  const { pushState } = useSilentHistory();
  const { initialSubFolderContentsData, initialSubFolderId } =
    useChatBootContext();

  const [isHovered, setIsHovered] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [renameDialogOpen, setRenameDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [permissionsDialogOpen, setPermissionsDialogOpen] = useState(false);
  const [projectDialogOpen, setProjectDialogOpen] = useState(false);
  const [newSubfolderDialogOpen, setNewSubfolderDialogOpen] = useState(false);

  // isExpanded: true when active folder is this folder OR any descendant of it
  const isDescendantOrSelf = (
    folderId: string | null,
    ancestorId: string,
  ): boolean => {
    if (!folderId) {
      return false;
    }
    if (folderId === ancestorId) {
      return true;
    }
    const parent = allFolders.find((f) => f.id === folderId)?.parentId ?? null;
    return isDescendantOrSelf(parent, ancestorId);
  };
  const isExpanded = isDescendantOrSelf(activeFolderId, item.id);
  // SSR snapshot of this subfolder seeds its list once per page load only.
  const subFolderSeed = useBootSeed(
    isExpanded && initialSubFolderId === item.id
      ? initialSubFolderContentsData
      : null,
  );
  const isActive = activeFolderId === item.id;
  const isDefault = isDefaultFolder(item.id);
  const isIncognito = activeRootFolderId === DefaultFolderId.INCOGNITO;
  const canOpenProject =
    !isDefault && item.canManage && supportsFolderProjects(item.rootFolderId);
  const canCreateSubfolder =
    user !== undefined &&
    !user.isPublic &&
    !isIncognito &&
    item.canManage === true;

  // For display name + icons: pass name so scaffold mirrors ("private"/"background")
  // resolve the same icon/color/translation as their local root counterparts.
  const folderDisplayName = getFolderDisplayName(
    { id: item.id, name: item.name ?? "" },
    locale,
  );
  const folderIcon = getFolderIcon(item.id, item.icon, item.name);
  const rootFolderColor = getFolderColor(
    activeRootFolderId,
    item.color ?? undefined,
  );
  const colorClasses = getFolderHoverClasses(rootFolderColor);

  const handleToggleExpanded = (): void => {
    if (isExpanded) {
      // collapse - go up to parent or root, preserve active thread
      setNavigation({
        currentRootFolderId: activeRootFolderId,
        currentSubFolderId: item.parentId ?? null,
      });
      pushState(buildFolderUrl(locale, activeRootFolderId, item.parentId));
    } else {
      // expand - set subfolder and navigate to new thread in that folder
      setNavigation({
        currentRootFolderId: activeRootFolderId,
        currentSubFolderId: item.id,
        activeThreadId: NEW_MESSAGE_ID,
      });
      pushState(
        `${buildFolderUrl(locale, activeRootFolderId, item.id)}/${NEW_MESSAGE_ID}`,
      );
    }
  };

  const handleFolderClick = (e: DivMouseEvent): void => {
    const target = e.target;
    if ("closest" in target && (target as Element).closest?.("button")) {
      return;
    }
    if (isExpanded) {
      // Already in this folder — navigate to new thread without collapsing
      handleCreateThreadInFolder();
    } else {
      handleToggleExpanded();
    }
  };

  const handleCreateThreadInFolder = (): void => {
    setNavigation({
      activeThreadId: NEW_MESSAGE_ID,
      currentRootFolderId: activeRootFolderId,
      currentSubFolderId: item.id,
    });
    pushState(
      `${buildFolderUrl(locale, activeRootFolderId, item.id)}/${NEW_MESSAGE_ID}`,
    );
  };

  const mutateFolder = async (updates: {
    name?: string;
    icon?: IconKey | null;
    parentId?: string | null;
    sortOrder?: number;
    pinned?: boolean;
  }): Promise<void> => {
    const foldersDef = await import("../../folders/[rootFolderId]/definition");
    apiClient.updateEndpointData(
      foldersDef.default.GET,
      logger,
      (old) => {
        if (!old?.success) {
          return old;
        }
        return success({
          ...old.data,
          folders: old.data.folders.map((f) =>
            f.id === item.id ? { ...f, ...updates } : f,
          ),
        });
      },
      { urlPathParams: { rootFolderId: activeRootFolderId } },
    );

    const isParentMove =
      "parentId" in updates && updates.parentId !== item.parentId;

    if (isParentMove) {
      // Remove from old parent's folder-contents cache
      apiClient.updateEndpointData(
        definitions.GET,
        logger,
        (old) => {
          if (!old?.success) {
            return old;
          }
          return success({
            ...old.data,
            items: old.data.items.filter((i) => i.id !== item.id),
          });
        },
        {
          urlPathParams: { rootFolderId: activeRootFolderId },
          requestData: { subFolderId: item.parentId ?? null, threadIds: null },
        },
      );
      // Add to new parent's folder-contents cache
      const updatedItem: FolderContentsItem = {
        ...item,
        ...updates,
        parentId: updates.parentId ?? null,
      };
      apiClient.updateEndpointData(
        definitions.GET,
        logger,
        (old) => {
          if (!old?.success) {
            return old;
          }
          return success({
            ...old.data,
            items: [updatedItem, ...old.data.items],
          });
        },
        {
          urlPathParams: { rootFolderId: activeRootFolderId },
          requestData: {
            subFolderId: updates.parentId ?? null,
            threadIds: null,
          },
        },
      );
    } else {
      // In-place update at the same parent level
      apiClient.updateEndpointData(
        definitions.GET,
        logger,
        (old) => {
          if (!old?.success) {
            return old;
          }
          return success({
            ...old.data,
            items: old.data.items.map((i) =>
              i.id === item.id ? { ...i, ...updates } : i,
            ),
          });
        },
        {
          urlPathParams: { rootFolderId: activeRootFolderId },
          requestData: { subFolderId: item.parentId ?? null, threadIds: null },
        },
      );
    }

    if (isIncognito) {
      const { ChatFoldersRepositoryClient } =
        await import("../../folders/[rootFolderId]/repository-client");
      await ChatFoldersRepositoryClient.updateFolder(
        item.id,
        updates,
        logger,
        locale,
      );
    } else {
      const folderDef =
        await import("../../folders/subfolders/[subFolderId]/update/definition");
      await apiClient.mutate(
        folderDef.default.PATCH,
        logger,
        user,
        updates,
        { subFolderId: item.id },
        locale,
      );
    }
  };

  const handleConfirmDelete = (): void => {
    void (async (): Promise<void> => {
      const foldersDef =
        await import("../../folders/[rootFolderId]/definition");
      // Remove from folders list cache
      apiClient.updateEndpointData(
        foldersDef.default.GET,
        logger,
        (old) => {
          if (!old?.success) {
            return old;
          }
          return success({
            ...old.data,
            folders: old.data.folders.filter((f) => f.id !== item.id),
          });
        },
        { urlPathParams: { rootFolderId: activeRootFolderId } },
      );
      // Also remove from folder-contents cache at the parent level
      apiClient.updateEndpointData(
        definitions.GET,
        logger,
        (old) => {
          if (!old?.success) {
            return old;
          }
          return success({
            ...old.data,
            items: old.data.items.filter((i) => i.id !== item.id),
          });
        },
        {
          urlPathParams: { rootFolderId: activeRootFolderId },
          requestData: { subFolderId: item.parentId ?? null, threadIds: null },
        },
      );
      // Navigate away if currently inside the deleted folder
      if (activeFolderId === item.id) {
        setNavigation({
          activeThreadId: NEW_MESSAGE_ID,
          currentRootFolderId: activeRootFolderId,
          currentSubFolderId: null,
        });
        pushState(`/${locale}/threads/${activeRootFolderId}/${NEW_MESSAGE_ID}`);
      }
      // Navigate away if currently inside the deleted folder
      if (activeFolderId === item.id) {
        setNavigation({
          currentRootFolderId: activeRootFolderId,
          currentSubFolderId: null,
        });
        router.push(buildFolderUrl(locale, activeRootFolderId, null));
      }
      if (isIncognito) {
        const { ChatFoldersRepositoryClient } =
          await import("../../folders/[rootFolderId]/repository-client");
        await ChatFoldersRepositoryClient.deleteFolder(item.id, logger, locale);
      } else {
        const folderDef =
          await import("../../folders/subfolders/[subFolderId]/definition");
        await apiClient.mutate(
          folderDef.default.DELETE,
          logger,
          user,
          undefined,
          { subFolderId: item.id },
          locale,
        );
      }
    })();
    setDeleteDialogOpen(false);
  };

  const hasMenuItems =
    item.canManage ??
    item.canManagePermissions ??
    (!isDefault && item.canDelete);

  return (
    <Div>
      <Div
        className={cn(
          "flex items-center gap-2 px-2 py-1.5 rounded-md transition-colors min-h-9 cursor-pointer",
          colorClasses.hover,
          isActive &&
            `${colorClasses.active} border-l-2 ${colorClasses.border}`,
        )}
        onClick={handleFolderClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          if (!dropdownOpen) {
            setIsHovered(false);
          }
        }}
      >
        <Icon icon={folderIcon} className="h-4 w-4 shrink-0" />
        <Span className="text-sm font-medium truncate flex-1 min-w-0">
          {folderDisplayName}
        </Span>
        <Div
          style={{
            width: isHovered || isTouch ? "auto" : "0px",
            opacity: isHovered || isTouch ? 1 : 0,
            overflow: "hidden",
          }}
        >
          <Div className="flex items-center gap-1 shrink-0">
            {item.canCreateThread && (
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCreateThreadInFolder}
                className="h-6 w-6"
                title={t("widget.folderList.newChatInFolder")}
              >
                <MessageSquarePlus className="h-3.5 w-3.5" />
              </Button>
            )}
            {hasMenuItems && (
              <Div onClick={(e) => e.stopPropagation()}>
                {/* Taps on the menu must never reach the row (it navigates) */}
                <DropdownMenu
                  open={dropdownOpen}
                  onOpenChange={(open) => {
                    setDropdownOpen(open);
                    if (!open) {
                      setIsHovered(false);
                    }
                  }}
                >
                  <DropdownMenuTrigger asChild>
                    <Button
                      aria-label={t("widget.folderList.menu")}
                      title={t("widget.folderList.menu")}
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => setDropdownOpen(true)}
                    >
                      <MoreVertical className="h-3.5 w-3.5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    onCloseAutoFocus={(e) => e.preventDefault()}
                  >
                    {!isDefault && item.canManage && (
                      <DropdownMenuItem
                        onSelect={() => {
                          setDropdownOpen(false);
                          void mutateFolder({ pinned: !item.pinned });
                        }}
                        className="cursor-pointer"
                      >
                        {item.pinned ? (
                          <PinOff className="h-4 w-4 mr-2" />
                        ) : (
                          <Pin className="h-4 w-4 mr-2" />
                        )}
                        {item.pinned
                          ? t("widget.folderList.unpin")
                          : t("widget.folderList.pin")}
                      </DropdownMenuItem>
                    )}
                    {canCreateSubfolder && (
                      <DropdownMenuItem
                        onSelect={() => {
                          setDropdownOpen(false);
                          setNewSubfolderDialogOpen(true);
                        }}
                        className="cursor-pointer"
                      >
                        <FolderPlus className="h-4 w-4 mr-2" />
                        {t("widget.folderList.newSubfolder")}
                      </DropdownMenuItem>
                    )}
                    {item.canManagePermissions && (
                      <DropdownMenuItem
                        onSelect={() => {
                          setDropdownOpen(false);
                          setPermissionsDialogOpen(true);
                        }}
                        className="cursor-pointer"
                      >
                        <Shield className="h-4 w-4 mr-2" />
                        {t("widget.folderList.managePermissions")}
                      </DropdownMenuItem>
                    )}
                    {canOpenProject && (
                      <DropdownMenuItem
                        onSelect={() => {
                          setDropdownOpen(false);
                          setProjectDialogOpen(true);
                        }}
                        className="cursor-pointer"
                      >
                        <FolderOpen className="h-4 w-4 mr-2" />
                        {t("widget.folderList.projectSettings")}
                      </DropdownMenuItem>
                    )}
                    {!isDefault && item.canManage && (
                      <DropdownMenuItem
                        onSelect={() => {
                          setDropdownOpen(false);
                          setRenameDialogOpen(true);
                        }}
                        className="cursor-pointer"
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        {t("widget.folderList.renameFolder")}
                      </DropdownMenuItem>
                    )}
                    {!isDefault &&
                      item.canManage &&
                      (item.parentId !== null ||
                        allFolders.some((f) => f.id !== item.id)) && (
                        <DropdownMenuSub>
                          <DropdownMenuSubTrigger className="cursor-pointer">
                            <FolderInput className="h-4 w-4 mr-2" />
                            {t("widget.folderList.moveToFolder")}
                          </DropdownMenuSubTrigger>
                          <DropdownMenuSubContent>
                            {item.parentId !== null && (
                              <DropdownMenuItem
                                onSelect={() => {
                                  setDropdownOpen(false);
                                  void mutateFolder({ parentId: null });
                                }}
                                className="cursor-pointer"
                              >
                                <Icon icon="folder" className="h-4 w-4 mr-2" />
                                {getFolderName(activeRootFolderId, tChat)}
                              </DropdownMenuItem>
                            )}
                            {allFolders
                              .filter((f) => f.id !== item.id)
                              .map((folder) => (
                                <DropdownMenuItem
                                  key={folder.id}
                                  onSelect={() => {
                                    setDropdownOpen(false);
                                    void mutateFolder({ parentId: folder.id });
                                  }}
                                  disabled={item.parentId === folder.id}
                                  className="cursor-pointer"
                                >
                                  <Icon
                                    icon={folder.icon ?? "folder"}
                                    className="h-4 w-4 mr-2"
                                  />
                                  {folder.name}
                                </DropdownMenuItem>
                              ))}
                          </DropdownMenuSubContent>
                        </DropdownMenuSub>
                      )}
                    {!isDefault && item.canDelete && (
                      <DropdownMenuItem
                        onSelect={() => {
                          setDropdownOpen(false);
                          setDeleteDialogOpen(true);
                        }}
                        className="text-destructive cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        {t("widget.folderList.deleteFolder")}
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </Div>
            )}
          </Div>
        </Div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleToggleExpanded}
          className="h-4 w-4 p-0 hover:bg-transparent shrink-0"
        >
          {isExpanded ? (
            <ChevronDown className="h-3 w-3" />
          ) : (
            <ChevronRight className="h-3 w-3" />
          )}
        </Button>
      </Div>

      {/* Child level via EndpointsPage when expanded */}
      {isExpanded && (
        <Div className="pl-3">
          <EndpointsPage
            logger={logger}
            endpoint={definitions}
            locale={locale}
            user={user}
            platform={platform}
            endpointOptions={{
              read: {
                urlPathParams: { rootFolderId: activeRootFolderId },
                initialState: { subFolderId: item.id, threadIds: null },
                initialData: subFolderSeed,
                queryOptions: {
                  refetchOnWindowFocus: false,
                  staleTime: 30_000,
                },
              },
              subscribeToEvents:
                folderIdToChannelKind(user, activeRootFolderId) !== "deny",
            }}
          />
        </Div>
      )}

      {/* Dialogs */}
      <Dialog open={renameDialogOpen} onOpenChange={setRenameDialogOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>{t("widget.renameFolder.title")}</DialogTitle>
            <DialogDescription className="sr-only">
              {renameFolderTranslation.scopedT(locale).t("patch.description")}
            </DialogDescription>
          </DialogHeader>
          <EndpointsPage
            logger={logger}
            endpoint={renameDefinitions}
            locale={locale}
            user={user}
            platform={platform}
            endpointOptions={{
              update: {
                urlPathParams: { subFolderId: item.id },
                initialState: {
                  name: folderDisplayName,
                  icon: item.icon ?? "folder",
                },
                formOptions: { persistForm: false },
                mutationOptions: {
                  onSuccess: ({ requestData }) => {
                    setRenameDialogOpen(false);
                    void mutateFolder({
                      name: (requestData as { name?: string }).name,
                      icon: (requestData as { icon?: IconKey | null }).icon,
                    });
                  },
                },
              },
            }}
          />
        </DialogContent>
      </Dialog>

      <Dialog
        open={canCreateSubfolder && newSubfolderDialogOpen}
        onOpenChange={setNewSubfolderDialogOpen}
      >
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>{t("widget.folderList.newSubfolder")}</DialogTitle>
            <DialogDescription className="sr-only">
              {createFolderTranslation.scopedT(locale).t("description")}
            </DialogDescription>
          </DialogHeader>
          <EndpointsPage
            logger={logger}
            endpoint={{ POST: createFolderDefinition.POST }}
            locale={locale}
            user={user}
            platform={platform}
            endpointOptions={{
              create: {
                urlPathParams: { rootFolderId: item.rootFolderId },
                initialState: {
                  parentId: item.id,
                },
                formOptions: { persistForm: false },
                mutationOptions: {
                  onSuccess: () => {
                    setNewSubfolderDialogOpen(false);
                  },
                },
              },
            }}
          />
        </DialogContent>
      </Dialog>

      {canOpenProject && (
        <FolderProjectDialog
          user={user}
          open={projectDialogOpen}
          onOpenChange={setProjectDialogOpen}
          folderId={item.id}
          folderName={folderDisplayName}
          locale={locale}
          logger={logger}
        />
      )}

      <FolderPermissionsDialog
        user={user}
        open={permissionsDialogOpen}
        onOpenChange={setPermissionsDialogOpen}
        folderId={item.id}
        folderName={folderDisplayName}
        locale={locale}
        logger={logger}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("widget.folderList.deleteDialog.title")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("widget.folderList.deleteDialog.description", {
                folderName: folderDisplayName,
              })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("widget.common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {t("widget.common.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Div>
  );
}

// ---------------------------------------------------------------------------
// Time grouping helpers
// ---------------------------------------------------------------------------

const ITEMS_PER_SECTION = 20;

type TimeGroup = "pinned" | "today" | "lastWeek" | "lastMonth" | "older";

function getTimeGroup(updatedAt: Date | string): Exclude<TimeGroup, "pinned"> {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekAgo = new Date(todayStart.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthAgo = new Date(todayStart.getTime() - 30 * 24 * 60 * 60 * 1000);
  const updated = new Date(updatedAt);
  if (updated >= todayStart) {
    return "today";
  }
  if (updated >= weekAgo) {
    return "lastWeek";
  }
  if (updated >= monthAgo) {
    return "lastMonth";
  }
  return "older";
}

// ---------------------------------------------------------------------------
// ItemSection - renders a labeled group of items with show-more support
// ---------------------------------------------------------------------------

function ItemSection({
  label,
  items,
  activeRootFolderId,
  allFolders,
}: {
  label: string | undefined;
  items: FolderContentsItem[];
  activeRootFolderId: DefaultFolderId;
  allFolders: FolderFromList[];
}): React.JSX.Element | null {
  const [showAll, setShowAll] = useState(false);
  const { locale } = useWidgetContext();
  const { t } = foldersScopedTranslation.scopedT(locale);

  if (items.length === 0) {
    return null;
  }

  const visible = showAll ? items : items.slice(0, ITEMS_PER_SECTION);
  const hasMore = items.length > ITEMS_PER_SECTION && !showAll;

  return (
    /* eslint-disable i18next/no-literal-string */
    <Div className="mb-1">
      {label !== undefined && (
        <Span className="block py-1 px-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          {label}
        </Span>
      )}
      <Div className="flex flex-col gap-0.5 pl-2">
        {visible.map((item) => {
          if (item.type === "folder") {
            return (
              <FolderRow
                key={item.id}
                item={item}
                activeRootFolderId={activeRootFolderId}
                allFolders={allFolders}
              />
            );
          }
          if (activeRootFolderId === DefaultFolderId.SHARED) {
            return <ThreadRowShared key={item.id} item={item} />;
          }
          return (
            <ThreadRow key={item.id} item={item} allFolders={allFolders} />
          );
        })}
      </Div>
      {hasMore && (
        <Button
          variant="ghost"
          size="sm"
          className="w-full text-xs text-muted-foreground mt-0.5"
          onClick={() => setShowAll(true)}
        >
          {t("widget.folderList.showMore")} ({items.length - ITEMS_PER_SECTION})
        </Button>
      )}
    </Div>
    /* eslint-enable i18next/no-literal-string */
  );
}

// ---------------------------------------------------------------------------
// FolderContentsWidget - the real renderer
// ---------------------------------------------------------------------------

interface CustomWidgetProps {
  field: (typeof definitions.GET)["fields"];
}

export function FolderContentsWidget({
  field,
}: CustomWidgetProps): React.JSX.Element {
  const children = field.children;
  const folderContentsData = useWidgetValue<typeof definitions.GET>();
  // folderContentsData is undefined while loading, and { items: [] } when loaded with no results.
  // Never show an empty state while loading.
  const fieldItems = folderContentsData?.items;
  const isLoaded =
    folderContentsData !== undefined && folderContentsData !== null;
  const activeRootFolderId = useChatNavigationStore(
    (s) => s.currentRootFolderId,
  );
  const { locale, logger, user } = useWidgetContext();
  const { t } = foldersScopedTranslation.scopedT(locale);
  const { t: tThreads } = threadsScopedTranslation.scopedT(locale);

  const foldersEndpoint = useEndpoint(
    foldersDefinition,
    useMemo(
      () => ({
        read: {
          urlPathParams: { rootFolderId: activeRootFolderId },
          queryOptions: {
            enabled: isDefaultFolderId(activeRootFolderId),
            staleTime: 60_000,
            refetchOnWindowFocus: false,
          },
        },
      }),
      [activeRootFolderId],
    ),
    logger,
    user,
  );

  const foldersResponse = foldersEndpoint.read?.response;
  const allFolders = useMemo(
    (): FolderFromList[] =>
      foldersResponse?.success
        ? foldersResponse.data.folders.filter(
            (f) => f.rootFolderId === activeRootFolderId,
          )
        : [],
    [foldersResponse, activeRootFolderId],
  );

  // Use the widget's own subFolderId request param (not the global nav store),
  // so child instances rendered inside a folder correctly see themselves as non-root.
  const form = useWidgetForm<typeof definitions.GET>();
  const widgetSubFolderId = form.watch("subFolderId");
  const isPublicRootLevel =
    activeRootFolderId === DefaultFolderId.PUBLIC && !widgetSubFolderId;

  const grouped = useMemo(() => {
    // Filter out stub items that arrived via partial SSE merge (missing rootFolderId means
    // the item was upserted from a streaming-state-changed event before the full thread data
    // arrived - such items have no valid navigation target and must not render).
    const rawItems: FolderContentsItem[] = (fieldItems ?? []).filter(
      (item) => item.rootFolderId !== null && item.rootFolderId !== undefined,
    );

    if (isPublicRootLevel) {
      const sorted = [...rawItems].toSorted(
        (a, b) => a.sortOrder - b.sortOrder,
      );
      return {
        pinned: [],
        today: [],
        lastWeek: [],
        lastMonth: [],
        older: sorted,
      };
    }

    const pinned: FolderContentsItem[] = [];
    const today: FolderContentsItem[] = [];
    const lastWeek: FolderContentsItem[] = [];
    const lastMonth: FolderContentsItem[] = [];
    const older: FolderContentsItem[] = [];

    for (const item of rawItems) {
      if (item.pinned) {
        pinned.push(item);
        continue;
      }
      const group = getTimeGroup(item.updatedAt);
      if (group === "today") {
        today.push(item);
      } else if (group === "lastWeek") {
        lastWeek.push(item);
      } else if (group === "lastMonth") {
        lastMonth.push(item);
      } else {
        older.push(item);
      }
    }

    const byUpdatedAtDesc = (
      a: FolderContentsItem,
      b: FolderContentsItem,
    ): number =>
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();

    return {
      pinned: pinned.toSorted(byUpdatedAtDesc),
      today: today.toSorted(byUpdatedAtDesc),
      lastWeek: lastWeek.toSorted(byUpdatedAtDesc),
      lastMonth: lastMonth.toSorted(byUpdatedAtDesc),
      older: older.toSorted(byUpdatedAtDesc),
    };
  }, [fieldItems, isPublicRootLevel]);

  if (!isDefaultFolderId(activeRootFolderId)) {
    return <Div />;
  }

  const isEmpty =
    isLoaded &&
    grouped.pinned.length === 0 &&
    grouped.today.length === 0 &&
    grouped.lastWeek.length === 0 &&
    grouped.lastMonth.length === 0 &&
    grouped.older.length === 0;

  if (isEmpty) {
    if (activeRootFolderId === DefaultFolderId.REMOTE && !widgetSubFolderId) {
      return (
        /* eslint-disable i18next/no-literal-string */
        <Div
          data-testid="remote-folder-empty-state"
          className="mx-2 my-3 flex flex-col items-center gap-2.5 rounded-lg border border-dashed border-border bg-muted/30 px-3 py-5 text-center"
        >
          <Div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
            <Plug className="h-4 w-4" />
          </Div>
          <Div className="flex flex-col gap-1">
            <Span className="text-xs font-semibold text-foreground">
              {tThreads("widget.emptyState.remoteSidebar.title")}
            </Span>
            <Span className="text-xs leading-relaxed text-muted-foreground">
              {tThreads("widget.emptyState.remoteSidebar.description")}
            </Span>
          </Div>
          <Link
            href={`/${locale}/subscription/remote`}
            className="inline-flex h-8 items-center justify-center rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/90"
          >
            {tThreads("widget.emptyState.remoteSidebar.cta")}
          </Link>
        </Div>
        /* eslint-enable i18next/no-literal-string */
      );
    }
    return (
      /* eslint-disable i18next/no-literal-string */
      <Div className="px-3 py-4 text-xs text-muted-foreground text-center">
        {t("widget.common.noChatsFound")}
      </Div>
      /* eslint-enable i18next/no-literal-string */
    );
  }

  return (
    <Div>
      <NavigateButtonWidget field={children.backButton} />
      <ItemSection
        label={t("widget.folderList.pinned")}
        items={grouped.pinned}
        activeRootFolderId={activeRootFolderId}
        allFolders={allFolders}
      />
      {!isPublicRootLevel && (
        <>
          <ItemSection
            label={t("widget.folderList.today")}
            items={grouped.today}
            activeRootFolderId={activeRootFolderId}
            allFolders={allFolders}
          />
          <ItemSection
            label={t("widget.folderList.lastWeek")}
            items={grouped.lastWeek}
            activeRootFolderId={activeRootFolderId}
            allFolders={allFolders}
          />
          <ItemSection
            label={t("widget.folderList.lastMonth")}
            items={grouped.lastMonth}
            activeRootFolderId={activeRootFolderId}
            allFolders={allFolders}
          />
        </>
      )}
      <ItemSection
        label={isPublicRootLevel ? undefined : t("widget.folderList.older")}
        items={grouped.older}
        activeRootFolderId={activeRootFolderId}
        allFolders={allFolders}
      />
    </Div>
  );
}
