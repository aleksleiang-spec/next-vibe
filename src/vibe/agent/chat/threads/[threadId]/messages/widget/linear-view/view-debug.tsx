"use client";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import { Div } from "next-vibe/ui/components/div";
import { ErrorBoundary } from "next-vibe/ui/components/error-boundary";
import { Markdown } from "next-vibe/ui/components/markdown";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import { useEndpoint } from "next-vibe/unified-ui/hooks/use-endpoint";
import type { JSX } from "react";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { chatAnimations, chatShadows } from "@/_pages/chat/lib/design-tokens";

import { useChatInputStore } from "../../../../../../ai-stream/stream/hooks/input-store";
import debugDefinition from "../../../../../../ai-stream/system-prompt/debug/definition";
import type { ChatMessage } from "../../../../../db";
import { ChatMessageRole, NEW_MESSAGE_ID } from "../../../../../enum";
import { scopedTranslation } from "../../i18n";
import type { DebugSystemPromptParts } from "../debug-component";
import { DebugSystemPrompt, DebugTrailingContext } from "../debug-component";
import { MessageAuthorInfo } from "../message-author";
import { buildEmbeddingQuery } from "./build-embedding-query";
import type { LinearMessageViewProps } from "./view";
import { LinearMessageView } from "./view";

const EMPTY_PARTS: DebugSystemPromptParts = {
  systemPrompt: "",
  trailingSystemMessage: "",
  contextLine: "",
};

export const DebugLinearMessageView = React.memo(
  function DebugLinearMessageView(props: LinearMessageViewProps): JSX.Element {
    const {
      locale,
      rootFolderId,
      subFolderId,
      selectedSkill,
      selectedModel,
      user,
      logger,
      editingMessageId,
      retryingMessageId,
      messages,
      threadId,
    } = props;
    const { t } = scopedTranslation.scopedT(locale);

    const chatInput = useChatInputStore((s) => s.input);
    const rawUserMessage = useMemo(
      () => buildEmbeddingQuery(messages, chatInput),
      [messages, chatInput],
    );

    const [userMessage, setUserMessage] = useState(rawUserMessage);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    useEffect((): (() => void) => {
      if (debounceRef.current !== null) {
        clearTimeout(debounceRef.current);
      }
      debounceRef.current = setTimeout(() => {
        setUserMessage(rawUserMessage);
      }, 800);
      return (): void => {
        if (debounceRef.current !== null) {
          clearTimeout(debounceRef.current);
        }
      };
    }, [rawUserMessage]);

    // Only scope the preview to a thread the server actually has. Incognito
    // threads live client-side only, "new" is the composer placeholder, and a
    // freshly created thread is client-side until its first turn persists
    // (an assistant message only exists once the server wrote the thread).
    // Sending any of those ids made the debug endpoint 404 on every refetch;
    // thread-less is the correct preview for them anyway. The assistant
    // message must belong to THIS thread: right after navigating, `messages`
    // can still hold the previous thread's list while `threadId` already
    // points at the next one (e.g. a background sub-agent thread opened from
    // its parent before its first turn persisted), which also 404'd. The
    // optimistic assistant placeholder added on send does not count: it
    // appears before the server has inserted the thread (prod 404s at
    // 2026-11-25 03:41 and 04:32 fired ~0.5 s before the thread row existed).
    const hasServerThread =
      threadId !== null &&
      threadId !== NEW_MESSAGE_ID &&
      rootFolderId !== DefaultFolderId.INCOGNITO &&
      messages.some(
        (m) =>
          m.role === ChatMessageRole.ASSISTANT &&
          m.threadId === threadId &&
          !m.metadata?.isOptimistic,
      );
    const debugThreadId = hasServerThread ? threadId : undefined;

    const debugOptions = useMemo(
      () => ({
        read: {
          queryOptions: {
            enabled: true,
            staleTime: 10_000,
          },
          initialState: {
            rootFolderId,
            userMessage: userMessage || undefined,
            subFolderId: subFolderId ?? undefined,
            skillId: selectedSkill ?? undefined,
            threadId: debugThreadId,
          },
        },
      }),
      [rootFolderId, userMessage, subFolderId, selectedSkill, debugThreadId],
    );

    const debugEndpoint = useEndpoint(
      debugDefinition,
      debugOptions,
      logger,
      user,
    );

    const debugParts = useMemo((): DebugSystemPromptParts => {
      const data = debugEndpoint.read.data;
      if (!data) {
        return EMPTY_PARTS;
      }
      return {
        systemPrompt: data.systemPrompt,
        trailingSystemMessage: data.trailingSystemMessage,
        contextLine: `[Context: ID:<msg-id> | Model:${selectedModel ?? "<model>"} | Skill:${selectedSkill ?? "<none>"} | Posted:<timestamp>]`,
      };
    }, [debugEndpoint.read.data, selectedModel, selectedSkill]);

    const messageContextLines = debugEndpoint.read.data?.messageContextLines;

    const debugLeading = (
      <ErrorBoundary locale={locale}>
        <DebugSystemPrompt locale={locale} parts={debugParts} />
      </ErrorBoundary>
    );

    const renderDebugBeforeMessage = useCallback(
      (
        message: ChatMessage,
        isEditing: boolean,
        isRetrying: boolean,
      ): JSX.Element | null => (
        <>
          {(message.role === ChatMessageRole.USER ||
            message.role === ChatMessageRole.ASSISTANT) && (
            <Div className={cn(chatAnimations.slideIn, "mb-2")}>
              <Div
                className={cn(
                  "rounded-lg px-3 py-2 text-xs font-mono",
                  "bg-blue-500/10 border border-blue-500/20",
                  "text-blue-300",
                  chatShadows.sm,
                )}
              >
                {messageContextLines?.[message.id] ??
                  `[Context: ID:${message.id.slice(-8)}]`}
              </Div>
            </Div>
          )}
          {(isEditing || isRetrying) && (
            <ErrorBoundary locale={locale}>
              <DebugTrailingContext parts={debugParts} locale={locale} />
            </ErrorBoundary>
          )}
          {message.role === ChatMessageRole.SYSTEM && (
            <Div className="flex items-start gap-3">
              <Div className="flex-1 max-w-full">
                <Div className="mb-2">
                  <MessageAuthorInfo
                    authorName={t("widget.debugView.systemMessageHint")}
                    authorId={null}
                    currentUserId={undefined}
                    isAI={true}
                    model={message.model}
                    timestamp={message.createdAt}
                    edited={false}
                    character={null}
                    locale={locale}
                    rootFolderId={rootFolderId}
                    compact
                  />
                </Div>
                <Div
                  className={cn(
                    "pl-2 py-2.5 sm:py-3",
                    "border border-blue-500/30 bg-blue-500/5 rounded-md",
                  )}
                >
                  <Markdown content={message.content ?? ""} />
                </Div>
                <Div className="mt-1 text-xs text-muted-foreground pl-2">
                  {t("widget.debugView.systemMessageHint")}
                </Div>
              </Div>
            </Div>
          )}
        </>
      ),
      [debugParts, locale, rootFolderId, messageContextLines, t],
    );

    const debugTrailing =
      !editingMessageId && !retryingMessageId ? (
        <ErrorBoundary locale={locale}>
          <DebugTrailingContext parts={debugParts} locale={locale} />
        </ErrorBoundary>
      ) : undefined;

    return (
      <LinearMessageView
        {...props}
        debugLeading={debugLeading}
        renderDebugBeforeMessage={renderDebugBeforeMessage}
        debugTrailing={debugTrailing}
      />
    );
  },
);
