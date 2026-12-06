/**
 * Coding Agent Widget
 *
 * Chat-style layout. Selector slot shows provider toggle (Claude Code / OpenCode /
 * Codex / Antigravity CLI), optional persistent agent name, and interactive mode toggle.
 */

"use client";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { ChevronDown } from "next-vibe/ui/components/icons/ChevronDown";
import { Mic } from "next-vibe/ui/components/icons/Mic";
import { Terminal } from "next-vibe/ui/components/icons/Terminal";
import { Input } from "next-vibe/ui/components/input";
import { Markdown } from "next-vibe/ui/components/markdown";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "next-vibe/ui/components/popover";
import { Span } from "next-vibe/ui/components/span";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "next-vibe/ui/components/tooltip";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import {
  useWidgetContext,
  useWidgetDisabled,
  useWidgetForm,
  useWidgetIsSubmitting,
  useWidgetLocale,
  useWidgetLogger,
  useWidgetOnSubmit,
  useWidgetResponse,
  useWidgetUser,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { NavigateButtonWidget } from "next-vibe/unified-ui/widgets/interactive/navigate-button/widget";
import { SubmitButtonWidget } from "next-vibe/unified-ui/widgets/interactive/submit-button/widget";
import type { JSX } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ChatModelId } from "../ai-stream/models";
import { RecordingInputArea } from "../ai-stream/stream/hooks/recording-input-area";
import { useVoiceRecording } from "../ai-stream/stream/hooks/use-voice-recording";
import { WidgetChatInput } from "../ai-stream/stream/widget/chat-input";
import type { ChatMessage } from "../chat/db";
import { ChatMessageRole } from "../chat/enum";
import { ChatNavigationProvider } from "../chat/hooks/chat-navigation-provider";
import type { ChatBootValue } from "../chat/hooks/context";
import { ChatBootContext } from "../chat/hooks/context";
import { GroupedAssistantMessage } from "../chat/threads/[threadId]/messages/widget/grouped-assistant-message";
import type { MessageGroup } from "../chat/threads/[threadId]/messages/widget/message-grouping";
import { StaticUserMessageBubble } from "../chat/threads/[threadId]/messages/widget/user-message-bubble";
import { NO_SKILL_ID } from "../skills/constants";
import type definition from "./definition";
import { CodingAgentProvider } from "./enum";
import { scopedTranslation } from "./i18n";
import type { CodingAgentProviderValue } from "./types";

interface WidgetProps {
  field: (typeof definition.POST)["fields"];
}

const FAKE_BOOT_VALUE: ChatBootValue = {
  initialCredits: {
    total: 0,
    expiring: 0,
    permanent: 0,
    earned: 0,
    free: 0,
    expiresAt: null,
    capacity: 20,
  },
  rootFolderPermissions: { canCreateThread: false, canCreateFolder: false },
  initialFoldersData: null,
  initialThreadsData: null,
  initialRootFolderId: DefaultFolderId.PRIVATE,
  initialMessagesData: null,
  initialPathData: null,
  initialSettingsData: null,
  initialSkillData: null,
  initialThreadId: null,
  initialPublicFeedData: null,
  initialFolderContentsData: null,
  initialSubFolderContentsData: null,
  initialSubFolderId: null,
};

let _msgCounter = 0;
function makeMsgId(): string {
  return `ca-widget-${++_msgCounter}-${Date.now()}`;
}

function makeUserMessage(content: string, id: string): ChatMessage {
  const now = new Date();
  return {
    id,
    threadId: "ca-widget-thread",
    role: ChatMessageRole.USER,
    content,
    parentId: null,
    sequenceId: null,
    authorId: null,
    authorName: null,
    isAI: false,
    model: null,
    skill: null,
    errorType: null,
    errorMessage: null,
    errorCode: null,
    metadata: {},
    upvotes: 0,
    downvotes: 0,
    createdAt: now,
    updatedAt: now,
  };
}

const PROVIDER_TO_MODEL: Record<CodingAgentProviderValue, ChatModelId> = {
  [CodingAgentProvider.CLAUDE_CODE]: ChatModelId.CLAUDE_SONNET_5_5,
  [CodingAgentProvider.OPEN_CODE]: ChatModelId.CLAUDE_SONNET_5_5,
  [CodingAgentProvider.CODEX]: ChatModelId.GPT_6_1_TERRA,
  [CodingAgentProvider.ANTIGRAVITY]: ChatModelId.GEMINI_4_ARGON,
};

function makeAssistantMessage(
  content: string,
  id: string,
  isStreaming: boolean,
  model: ChatModelId | null,
): ChatMessage {
  const now = new Date();
  return {
    id,
    threadId: "ca-widget-thread",
    role: ChatMessageRole.ASSISTANT,
    content,
    parentId: null,
    sequenceId: null,
    authorId: null,
    authorName: null,
    isAI: true,
    model,
    skill: null,
    errorType: null,
    errorMessage: null,
    errorCode: null,
    metadata: { isStreaming },
    upvotes: 0,
    downvotes: 0,
    createdAt: now,
    updatedAt: now,
  };
}

const PROVIDERS: readonly {
  value: CodingAgentProviderValue;
  labelKey:
    | "codingAgent.run.post.fields.provider.options.claudeCode"
    | "codingAgent.run.post.fields.provider.options.openCode"
    | "codingAgent.run.post.fields.provider.options.codex"
    | "codingAgent.run.post.fields.provider.options.antigravity";
}[] = [
  {
    value: CodingAgentProvider.CLAUDE_CODE,
    labelKey: "codingAgent.run.post.fields.provider.options.claudeCode",
  },
  {
    value: CodingAgentProvider.OPEN_CODE,
    labelKey: "codingAgent.run.post.fields.provider.options.openCode",
  },
  {
    value: CodingAgentProvider.CODEX,
    labelKey: "codingAgent.run.post.fields.provider.options.codex",
  },
  {
    value: CodingAgentProvider.ANTIGRAVITY,
    labelKey: "codingAgent.run.post.fields.provider.options.antigravity",
  },
];

function ProviderSelector({
  provider,
  onProviderChange,
  disabled,
  labels,
}: {
  provider: CodingAgentProviderValue;
  onProviderChange: (p: CodingAgentProviderValue) => void;
  disabled?: boolean;
  labels: Record<CodingAgentProviderValue, string>;
}): JSX.Element {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={disabled}
          className={cn(
            "h-auto min-h-9 gap-1.5 px-2 py-1.5 hover:bg-accent text-sm font-normal touch-manipulation",
            disabled && "opacity-70 pointer-events-none",
          )}
        >
          <Span className="hidden @md:inline max-w-[110px] truncate text-muted-foreground">
            {labels[provider]}
          </Span>
          <ChevronDown className="h-4 w-4 opacity-50 shrink-0" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="p-1 w-44"
        align="start"
        side="top"
        sideOffset={8}
      >
        {PROVIDERS.map((p) => (
          <Button
            key={p.value}
            type="button"
            variant="ghost"
            size="sm"
            className={cn(
              "w-full justify-start h-9 px-2 text-sm",
              p.value === provider && "bg-accent",
            )}
            onClick={() => {
              onProviderChange(p.value);
              setOpen(false);
            }}
          >
            {labels[p.value]}
          </Button>
        ))}
      </PopoverContent>
    </Popover>
  );
}

export function CodingAgentWidget({ field }: WidgetProps): JSX.Element {
  const form = useWidgetForm<typeof definition.POST>();
  const locale = useWidgetLocale();
  const { t } = scopedTranslation.scopedT(locale);
  const user = useWidgetUser();
  const logger = useWidgetLogger();
  const onSubmit = useWidgetOnSubmit();
  const isSubmitting = useWidgetIsSubmitting() ?? false;
  const isDisabled = useWidgetDisabled();
  useWidgetContext();

  const children = field.children;
  const result = useWidgetValue<typeof definition.POST>();
  const rawResponse = useWidgetResponse();
  const promptValue = form.watch("prompt") ?? "";
  const nameValue = form.watch("name") ?? "";
  const providerValue: CodingAgentProviderValue =
    form.watch("provider") ??
    (nameValue ? CodingAgentProvider.CODEX : CodingAgentProvider.CLAUDE_CODE);
  const interactiveMode = form.watch("interactiveMode") ?? false;

  const providerLabels: Record<CodingAgentProviderValue, string> = useMemo(
    () => ({
      [CodingAgentProvider.CLAUDE_CODE]: t(
        "codingAgent.run.post.fields.provider.options.claudeCode",
      ),
      [CodingAgentProvider.OPEN_CODE]: t(
        "codingAgent.run.post.fields.provider.options.openCode",
      ),
      [CodingAgentProvider.CODEX]: t(
        "codingAgent.run.post.fields.provider.options.codex",
      ),
      [CodingAgentProvider.ANTIGRAVITY]: t(
        "codingAgent.run.post.fields.provider.options.antigravity",
      ),
    }),
    [t],
  );

  const effectiveResult = useMemo(() => {
    if (result) {
      return result;
    }
    if (rawResponse?.success && rawResponse.data) {
      const d: Record<string, string | number | boolean | null | undefined> =
        rawResponse.data;
      if (typeof d["output"] === "string") {
        return {
          output: d["output"],
          durationMs: typeof d["durationMs"] === "number" ? d["durationMs"] : 0,
          nameOut: typeof d["nameOut"] === "string" ? d["nameOut"] : undefined,
          threadId:
            typeof d["threadId"] === "string" ? d["threadId"] : undefined,
          status:
            d["status"] === "completed" || d["status"] === "interrupted"
              ? d["status"]
              : undefined,
          taskId: typeof d["taskId"] === "string" ? d["taskId"] : undefined,
          hint: typeof d["hint"] === "string" ? d["hint"] : undefined,
          terminalPending:
            typeof d["terminalPending"] === "boolean"
              ? d["terminalPending"]
              : undefined,
        };
      }
    }
    if (!isDisabled) {
      return undefined;
    }
    const vals: Record<string, string | number | boolean | null | undefined> =
      form.getValues();
    const output = vals["output"];
    if (typeof output !== "string") {
      return undefined;
    }
    const durationMs = vals["durationMs"];
    const taskId = vals["taskId"];
    return {
      output,
      durationMs: typeof durationMs === "number" ? durationMs : 0,
      taskId: typeof taskId === "string" ? taskId : undefined,
    };
  }, [result, rawResponse, isDisabled, form]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (effectiveResult !== undefined || isSubmitting) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [effectiveResult, isSubmitting]);

  const [msgIds, setMsgIds] = useState(() => ({
    prompt: promptValue,
    user: makeMsgId(),
    assistant: makeMsgId(),
  }));
  if (promptValue !== msgIds.prompt && !result && !isSubmitting) {
    setMsgIds({
      prompt: promptValue,
      user: makeMsgId(),
      assistant: makeMsgId(),
    });
  }
  const userMsgId = msgIds.user;
  const assistantMsgId = msgIds.assistant;

  const handleContentChange = useCallback(
    (val: string) => form.setValue("prompt", val, { shouldDirty: true }),
    [form],
  );

  const handleSubmit = useCallback(() => {
    if (onSubmit) {
      onSubmit();
    }
  }, [onSubmit]);

  const handleInteractiveToggle = useCallback(() => {
    form.setValue("interactiveMode", !interactiveMode, { shouldDirty: true });
  }, [form, interactiveMode]);

  const handleProviderChange = useCallback(
    (p: CodingAgentProviderValue) => {
      form.setValue("provider", p, { shouldDirty: true });
    },
    [form],
  );

  const handleNameChange = useCallback(
    (val: string) => {
      form.setValue("name", val || undefined, { shouldDirty: true });
    },
    [form],
  );

  const {
    isRecording,
    isPaused,
    isProcessing,
    stream,
    hasExistingInput,
    error: voiceError,
    hasSavedAudio,
    startRecording,
    transcribeToInput,
    cancelRecording,
    togglePause,
    retryTranscription,
    downloadSavedAudio,
  } = useVoiceRecording({
    currentValue: promptValue,
    onValueChange: handleContentChange,
    user,
    logger,
    locale,
  });

  const userMessage = useMemo(
    () => makeUserMessage(promptValue, userMsgId),
    [promptValue, userMsgId],
  );

  const assistantContent = useMemo(() => {
    if (!effectiveResult) {
      return "";
    }
    const escalated = !!effectiveResult.taskId && !effectiveResult.output;
    const interactiveLaunched =
      !!effectiveResult.taskId &&
      effectiveResult.durationMs === 0 &&
      !!effectiveResult.output;
    if (escalated) {
      return `⟳ ${t("codingAgent.run.post.widget.escalated")}\n\n${t("codingAgent.run.post.widget.taskIdLabel")}: \`${effectiveResult.taskId}\`${effectiveResult.hint ? `\n\n${effectiveResult.hint}` : ""}`;
    }
    if (interactiveLaunched) {
      return `◆ ${t("codingAgent.run.post.widget.interactiveSessionLaunched")}\n\n${t("codingAgent.run.post.widget.taskIdLabel")}: \`${effectiveResult.taskId}\`${effectiveResult.output ? `\n\n${effectiveResult.output}` : ""}`;
    }
    if (effectiveResult.threadId || effectiveResult.status) {
      const statusLabel =
        effectiveResult.status === "completed"
          ? t("completed")
          : effectiveResult.status === "interrupted"
            ? t("interrupted")
            : undefined;
      const header = [
        effectiveResult.nameOut ? `**${effectiveResult.nameOut}**` : undefined,
        statusLabel,
        effectiveResult.threadId
          ? `\`${effectiveResult.threadId}\``
          : undefined,
      ]
        .filter(Boolean)
        .join(" · ");
      return header
        ? `${header}\n\n${effectiveResult.output ?? ""}`
        : (effectiveResult.output ?? "");
    }
    return effectiveResult.output ?? "";
  }, [effectiveResult, t]);

  const isAssistantLoading = (isSubmitting || isDisabled) && !effectiveResult;

  const assistantMessage = useMemo(
    () =>
      makeAssistantMessage(
        assistantContent,
        assistantMsgId,
        isAssistantLoading,
        PROVIDER_TO_MODEL[providerValue] ?? ChatModelId.CLAUDE_SONNET_5_5,
      ),
    [assistantContent, assistantMsgId, isAssistantLoading, providerValue],
  );

  const assistantGroup = useMemo(
    (): MessageGroup => ({
      primary: assistantMessage,
      continuations: [],
      sequenceId: null,
    }),
    [assistantMessage],
  );

  const selectorSlot = useMemo(
    () => (
      <>
        <ProviderSelector
          provider={providerValue}
          onProviderChange={handleProviderChange}
          disabled={isDisabled}
          labels={providerLabels}
        />
        {!isDisabled && (
          <Input
            type="text"
            value={nameValue}
            onChange={(event) => handleNameChange(event.target.value)}
            placeholder={t("codingAgent.run.post.widget.agentNamePlaceholder")}
            className="h-8 w-36 text-xs"
          />
        )}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Div
                className={cn(
                  "inline-flex items-center gap-1.5 px-2 @md:px-3 h-8 @sm:h-9 rounded-md text-xs font-normal",
                  "hover:bg-accent transition-colors cursor-pointer",
                  isDisabled && "opacity-50 pointer-events-none",
                )}
                onClick={isDisabled ? undefined : handleInteractiveToggle}
              >
                <Terminal className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <Span className="hidden @md:inline text-muted-foreground">
                  {t("codingAgent.run.post.widget.interactive")}
                </Span>
                <Span
                  className={cn(
                    "inline-flex items-center shrink-0 rounded-full border-2 border-transparent transition-colors",
                    "h-[18px] w-[32px]",
                    interactiveMode ? "bg-primary" : "bg-input",
                  )}
                >
                  <Span
                    className={cn(
                      "block rounded-full bg-background shadow transition-transform",
                      "h-[14px] w-[14px]",
                      interactiveMode ? "translate-x-[14px]" : "translate-x-0",
                    )}
                  />
                </Span>
              </Div>
            </TooltipTrigger>
            <TooltipContent>
              {t("codingAgent.run.post.fields.interactiveMode.description")}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </>
    ),
    [
      providerValue,
      handleProviderChange,
      providerLabels,
      nameValue,
      handleNameChange,
      interactiveMode,
      handleInteractiveToggle,
      isDisabled,
      t,
    ],
  );

  const micSlot = useMemo(
    () => (
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-8 w-8 @sm:h-9 @sm:w-9"
        onClick={() => {
          void startRecording();
        }}
        disabled={isDisabled}
      >
        <Mic className="h-4 w-4" />
      </Button>
    ),
    [startRecording, isDisabled],
  );

  const hasSentMessage = isSubmitting || !!effectiveResult || isDisabled;

  return (
    <ChatNavigationProvider
      activeThreadId={null}
      currentRootFolderId={DefaultFolderId.PRIVATE}
      currentSubFolderId={null}
      leafMessageId={null}
      isEmbedded={true}
    >
      <ChatBootContext.Provider value={FAKE_BOOT_VALUE}>
        <Div
          className={
            isDisabled
              ? "flex flex-col"
              : "flex flex-col h-[520px] min-h-[320px]"
          }
        >
          {!isDisabled && (
            <Div className="flex items-center gap-2 px-2 pt-2">
              <NavigateButtonWidget field={children.backButton} />
              <SubmitButtonWidget<typeof definition.POST>
                field={children.submitButton}
              />
            </Div>
          )}
          <Div
            className={
              isDisabled
                ? "flex flex-col gap-1"
                : "flex-1 overflow-y-auto min-h-0 py-2"
            }
          >
            {hasSentMessage && promptValue && (
              <StaticUserMessageBubble
                message={userMessage}
                locale={locale}
                logger={logger}
                user={user}
                rootFolderId={DefaultFolderId.PRIVATE}
              />
            )}

            {hasSentMessage && isDisabled && assistantContent ? (
              <Div
                className={cn(
                  "prose prose-sm dark:prose-invert max-w-none prose-headings:text-slate-900 dark:prose-headings:text-slate-100 prose-p:text-slate-700 dark:prose-p:text-slate-300 prose-code:text-blue-600 dark:prose-code:text-blue-400",
                  "pl-2 py-2.5 sm:py-3",
                )}
              >
                <Markdown content={assistantContent} />
              </Div>
            ) : hasSentMessage && !isDisabled ? (
              <GroupedAssistantMessage
                group={assistantGroup}
                locale={locale}
                onAnswerAsModel={null}
                showAuthor={true}
                logger={logger}
                readOnly={false}
                platformOverride={null}
                collapseState={null}
                rootFolderId={DefaultFolderId.PRIVATE}
                user={user}
                sendMessage={null}
                ttsAutoplay={false}
                voiceId={undefined}
                onVote={null}
                userVote={null}
                voteScore={0}
              />
            ) : null}

            {!hasSentMessage && !isDisabled && (
              <Div className="flex items-center justify-center h-full">
                <Span className="text-sm text-muted-foreground/50 select-none">
                  {t("codingAgent.run.post.widget.emptyPromptHint")}
                </Span>
              </Div>
            )}

            <Div ref={messagesEndRef} />
          </Div>

          {!isDisabled && isRecording && (
            <RecordingInputArea
              isRecording={isRecording}
              isPaused={isPaused}
              isProcessing={isProcessing}
              stream={stream}
              hasExistingInput={hasExistingInput}
              error={voiceError}
              hasSavedAudio={hasSavedAudio}
              onCancel={cancelRecording}
              onTogglePause={togglePause}
              onTranscribeToInput={transcribeToInput}
              onSendVoice={() => undefined}
              onRetry={() => void retryTranscription()}
              onDownloadAudio={downloadSavedAudio}
              locale={locale}
            />
          )}

          {!isDisabled && (
            <WidgetChatInput
              content={promptValue}
              onContentChange={handleContentChange}
              modelId={
                PROVIDER_TO_MODEL[providerValue] ??
                ChatModelId.CLAUDE_SONNET_5_5
              }
              skillId={NO_SKILL_ID}
              onModelChange={() => undefined}
              onSkillChange={() => undefined}
              locale={locale}
              user={user}
              logger={logger}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
              disabled={isDisabled}
              enabledTools={[]}
              hideTools={true}
              hideInputWhenSubmitting={hasSentMessage}
              selectorSlot={selectorSlot}
              micSlot={micSlot}
              className="rounded-b-lg"
            />
          )}
        </Div>
      </ChatBootContext.Provider>
    </ChatNavigationProvider>
  );
}
