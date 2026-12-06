"use client";
import type { DefaultFolderId } from "next-vibe/core/execution-context";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import { Div } from "next-vibe/ui/components/div";
import { GitBranch } from "next-vibe/ui/components/icons/GitBranch";
import { RotateCcw } from "next-vibe/ui/components/icons/RotateCcw";
import { Square } from "next-vibe/ui/components/icons/Square";
import { Trash2 } from "next-vibe/ui/components/icons/Trash2";
import { Volume2 } from "next-vibe/ui/components/icons/Volume2";
import { X } from "next-vibe/ui/components/icons/X";
import { useTouchDevice } from "next-vibe/ui/hooks/use-touch-device";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import { useWidgetNavigation } from "next-vibe/unified-ui/_shared/use-widget-context";
import type React from "react";

import { DEFAULT_TTS_VOICE_ID } from "../../../../../text-to-speech/constants";
import { useTTSAudio } from "../../../../../text-to-speech/hooks";
import { useReadAloudEstimate } from "../../../../../text-to-speech/voices/hooks";
import type { ChatMessage } from "../../../../db";
import { scopedTranslation } from "../i18n";
import { CopyButton } from "./copy-button";
import { useMessageGroupName } from "./embedded-context";
import { MessageActionButton } from "./message-action-button";

interface UserMessageActionsProps {
  message: ChatMessage;
  locale: CountryLanguage;
  logger: EndpointLogger;
  user: JwtPayloadType;
  onBranch?: (messageId: string) => void;
  onRetry?: (message: ChatMessage) => Promise<void>;
  rootFolderId?: DefaultFolderId;
  className?: string;
}

export function UserMessageActions({
  message,
  locale,
  logger,
  user,
  onBranch,
  onRetry,
  rootFolderId,
  className,
}: UserMessageActionsProps): React.JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const isTouch = useTouchDevice();
  const { groupHover } = useMessageGroupName();
  const { push: navigate } = useWidgetNavigation();

  const ttsText = message.content ?? "";
  // useTTSAudio below reads with the default voice (or the account's cloned
  // read-aloud voice): price it at that rate.
  const ttsCreditCost = useReadAloudEstimate(
    ttsText,
    DEFAULT_TTS_VOICE_ID,
    user,
    logger,
  );

  const {
    isLoading,
    isPlaying,
    playAudio,
    stopAudio,
    cancelLoading,
    currentChunk,
    totalChunks,
  } = useTTSAudio({
    text: ttsText,
    enabled: false,
    isStreaming: false,
    locale,
    user,
    logger,
    messageId: message.id,
  });

  const handleDelete = (): void => {
    void (async (): Promise<void> => {
      const messageIdDefs = await import("../[messageId]/definition");
      navigate(messageIdDefs.default.DELETE, {
        urlPathParams: { threadId: message.threadId, messageId: message.id },
        data: rootFolderId ? { rootFolderId } : undefined,
        renderInModal: true,
        popNavigationOnSuccess: 1,
      });
    })();
  };

  return (
    <Div
      className={cn(
        "flex items-center gap-1",
        "transition-opacity duration-150",
        // Touch devices: always visible but slightly transparent
        // Pointer devices: hidden until hover
        isTouch
          ? "opacity-70 active:opacity-100"
          : `opacity-0 ${groupHover} focus-within:opacity-100`,
        className,
      )}
    >
      <CopyButton
        content={message.content ?? undefined}
        locale={locale}
        logger={logger}
      />

      {/* TTS Play/Stop/Cancel Button */}
      {ttsText && (
        <MessageActionButton
          icon={isLoading ? X : isPlaying ? Square : Volume2}
          onClick={
            isLoading
              ? cancelLoading
              : isPlaying
                ? stopAudio
                : (): void => {
                    void playAudio();
                  }
          }
          title={
            isLoading
              ? totalChunks > 1
                ? `${t("widget.common.userMessageActions.cancelLoading")} (${currentChunk}/${totalChunks})`
                : t("widget.common.userMessageActions.cancelLoading")
              : isPlaying
                ? totalChunks > 1
                  ? `${t("widget.common.userMessageActions.stopAudio")} (${currentChunk}/${totalChunks})`
                  : t("widget.common.userMessageActions.stopAudio")
                : t("widget.common.userMessageActions.playAudio", {
                    cost: ttsCreditCost.toFixed(2),
                  })
          }
          className={cn(
            isLoading && "text-orange-400 hover:text-orange-300",
            isPlaying && "text-primary hover:text-primary/80",
          )}
        />
      )}

      {onBranch && (
        <MessageActionButton
          icon={GitBranch}
          onClick={() => onBranch(message.id)}
          title={t("widget.common.userMessageActions.branch")}
        />
      )}

      {onRetry && (
        <MessageActionButton
          icon={RotateCcw}
          onClick={(): void => {
            void onRetry(message);
          }}
          title={t("widget.common.userMessageActions.retry")}
        />
      )}

      <MessageActionButton
        icon={Trash2}
        onClick={handleDelete}
        title={t("widget.common.userMessageActions.deleteMessage")}
        variant="destructive"
      />
    </Div>
  );
}
