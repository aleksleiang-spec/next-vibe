import { getFullPath, getPreferredName } from "next-vibe/core/core-utils/path";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { CoreTool } from "next-vibe/platforms/ai/tools-loader";
import { loadTools } from "next-vibe/platforms/ai/tools-loader";

import type { ToolExecutionContext } from "../../../../core/execution-context";
import { getDefaultToolIdsForFolder } from "../../../chat/constants";
import type { ToolCall } from "../../../chat/db";
import { THREAD_MESSAGES_ALIAS } from "../../../chat/threads/[threadId]/messages/constants";
import { THREAD_RENAME_ALIAS } from "../../../chat/threads/rename/constants";
import {
  CORTEX_EDIT_ALIAS,
  CORTEX_READ_ALIAS,
  CORTEX_SEARCH_ALIAS,
  CORTEX_WRITE_ALIAS,
} from "../../../cortex/constants";
import { FETCH_URL_ALIAS } from "../../../fetch-url-content/constants";
import { IMAGE_GEN_ALIAS } from "../../../image-generation/constants";
import { MEDIA_HISTORY_ALIAS } from "../../../media-studio/history/constants";
import { ApiProvider } from "../../../models/models";
import { WEB_SEARCH_ALIAS } from "../../../web-search/constants";
import { ChatModelId, type ChatModelOption } from "../../models";

/**
 * Tool config item from the API request
 */
interface ToolConfigItem {
  toolId: string;
  requiresConfirmation?: boolean;
}

function resolveToolIdToPreferredName(toolId: string): string {
  return getPreferredName(toolId);
}

export class ToolsSetupHandler {
  /**
   * Set up tools for AI streaming.
   *
   * @param pinnedTools - Tools loaded into AI SDK context (visible to model). null = load all.
   * @param availableTools - Permission layer: tools the model is allowed to execute.
   *                      null = all tools allowed. When model calls a tool not in pinnedTools
   *                      but in availableTools, it's executed via fallback in tool-error-handler.
   */
  static async setupStreamingTools(params: {
    modelConfig: ChatModelOption;
    pinnedTools: ToolConfigItem[] | null | undefined;
    availableTools: ToolConfigItem[] | null | undefined;
    deniedToolIds?: ReadonlySet<string>;
    /**
     * Raw client-provided availableTools before cascade override.
     * requiresConfirmation values here always take precedence over the cascade,
     * so confirmation settings survive even when the cascade overrides availableTools.
     */
    confirmationOverrides: ToolConfigItem[] | null | undefined;
    /** Root folder ID - used to select folder-appropriate default tools in agent mode */
    rootFolderId: string;
    user: JwtPayloadType;
    locale: CountryLanguage;
    logger: EndpointLogger;
    systemPrompt: string;
    toolConfirmationResults: Array<{
      messageId: string;
      sequenceId: string;
      toolCall: ToolCall;
    }>;
    toolExecutionContext: ToolExecutionContext;
  }): Promise<{
    tools: Record<string, CoreTool> | undefined;
    toolsConfig: Map<
      string,
      { requiresConfirmation?: boolean; credits: number; label: string }
    >;
    /** Set of tool names (preferred) the model is allowed to execute. null = all allowed. */
    activeToolNames: Set<string> | null;
    systemPrompt: string;
  }> {
    const modelConfig = params.modelConfig;

    if (!modelConfig?.supportsTools) {
      return {
        tools: undefined,
        toolsConfig: new Map(),
        activeToolNames: null,
        systemPrompt: params.systemPrompt,
      };
    }

    // Build confirmed tools set for quick lookup (uses preferred names)
    const confirmedToolNames = new Set(
      params.toolConfirmationResults.map((r) => r.toolCall.toolName),
    );

    // Build client confirmation config from visible + active tools
    // Keyed by preferred tool name for consistent lookup.
    // confirmationOverrides (raw client availableTools pre-cascade) takes final precedence
    // so client-specified requiresConfirmation survives cascade overrides.
    const clientConfirmationConfig = new Map<string, boolean | undefined>();
    // A confirmed tool never re-prompts; otherwise its config value stands.
    const applyConfig = (toolConfig: ToolConfigItem): void => {
      const preferredName = resolveToolIdToPreferredName(toolConfig.toolId);
      clientConfirmationConfig.set(
        preferredName,
        confirmedToolNames.has(preferredName)
          ? false
          : toolConfig.requiresConfirmation,
      );
    };
    for (const toolConfig of params.pinnedTools ?? []) {
      applyConfig(toolConfig);
    }
    for (const toolConfig of params.availableTools ?? []) {
      applyConfig(toolConfig);
    }
    // Apply confirmation overrides last - always wins over cascade.
    for (const toolConfig of params.confirmationOverrides ?? []) {
      applyConfig(toolConfig);
    }

    // Also build a full-path keyed version for loadTools (which checks both preferred + internal names)
    const toolConfirmationConfig = new Map<string, boolean>();
    for (const [preferredName, value] of clientConfirmationConfig) {
      toolConfirmationConfig.set(preferredName, value ?? false);
      // Also add the full path key so loadTools can find it by internal name
      const fullPath = getFullPath(preferredName);
      if (fullPath && fullPath !== preferredName) {
        toolConfirmationConfig.set(fullPath, value ?? false);
      }
    }

    // Load only VISIBLE tools into the AI SDK to keep context compact.
    // AI can discover other tools via tool-help and execute them via fallback.
    const isAgentMode = !params.pinnedTools;

    // Build visible tool IDs from client request, or use defaults in agent mode.
    // Always inject await-task so AI can pause on background tasks regardless
    // of the user's saved tool list (it may predate the tool being added to defaults).
    const visibleToolIds = params.pinnedTools
      ? [
          ...new Set(
            params.pinnedTools.map((t) => getFullPath(t.toolId) ?? t.toolId),
          ),
        ]
      : [...getDefaultToolIdsForFolder(params.user, params.rootFolderId)]; // agent mode = folder+role-appropriate default tool set

    // Inject pinned remote tools (from availableTools) into visible set.
    // Remote tools use "instanceId__toolName" format and are only in availableTools
    // (permissions). They must also be in pinnedTools for the AI to see them.
    if (params.availableTools) {
      const visibleSet = new Set(visibleToolIds);
      for (const tool of params.availableTools) {
        if (tool.toolId.includes("__") && !visibleSet.has(tool.toolId)) {
          visibleToolIds.push(tool.toolId);
        }
      }
    }

    // Build activeToolNames set (permission layer for fallback execution)
    // Uses preferred names (matching what tool-error-handler receives as part.toolName)
    // null = all tools allowed (no restriction)
    let activeToolNames: Set<string> | null = null;
    if (params.availableTools) {
      activeToolNames = new Set<string>();
      for (const toolConfig of params.availableTools) {
        activeToolNames.add(resolveToolIdToPreferredName(toolConfig.toolId));
      }
    }

    let nativeCandidates: readonly string[] = [];
    if (modelConfig.apiProvider === ApiProvider.OPENUNCENSORED) {
      switch (modelConfig.providerModel) {
        case "glm-5.3-uncensored":
          nativeCandidates = [
            FETCH_URL_ALIAS,
            IMAGE_GEN_ALIAS,
            THREAD_RENAME_ALIAS,
            WEB_SEARCH_ALIAS,
          ];
          break;
        case "glm-5.3-flash-uncensored":
          nativeCandidates = [
            CORTEX_EDIT_ALIAS,
            CORTEX_READ_ALIAS,
            CORTEX_SEARCH_ALIAS,
            CORTEX_WRITE_ALIAS,
            MEDIA_HISTORY_ALIAS,
            THREAD_MESSAGES_ALIAS,
            THREAD_RENAME_ALIAS,
          ];
          break;
      }
    } else if (modelConfig.id === ChatModelId.UNCENSORED_LM_V1_2) {
      nativeCandidates = [IMAGE_GEN_ALIAS];
    }
    const nativeToolAliases = nativeCandidates.filter(
      (alias) => activeToolNames === null || activeToolNames.has(alias),
    );

    const toolsResult = await loadTools({
      requestedTools: visibleToolIds.filter(
        (id) => !params.deniedToolIds?.has(resolveToolIdToPreferredName(id)),
      ),
      user: params.user,
      locale: params.locale,
      logger: params.logger,
      systemPrompt: params.systemPrompt,
      nativeToolAliases,
      toolConfirmationConfig,
      toolExecutionContext: params.toolExecutionContext,
    });

    // Build toolsConfig from toolsMeta (which has credits + requiresConfirmation from the loaded endpoints)
    // Client config overrides endpoint definition; confirmed tools are never re-confirmed
    const toolsConfig = new Map<
      string,
      { requiresConfirmation?: boolean; credits: number; label: string }
    >();
    for (const [toolName, meta] of toolsResult.toolsMeta) {
      const { credits, label } = meta;
      if (confirmedToolNames.has(toolName)) {
        toolsConfig.set(toolName, {
          requiresConfirmation: false,
          credits,
          label,
        });
      } else {
        const clientConfig = clientConfirmationConfig.get(toolName);
        toolsConfig.set(toolName, {
          requiresConfirmation: clientConfig ?? meta.requiresConfirmation,
          credits,
          label,
        });
      }
    }

    // Also inject client confirmation config for tools NOT in pinnedTools (fallback tools).
    // When the model calls a tool via fallback, tool-error-handler looks up toolsConfig.
    // Without this, client-specified requiresConfirmation: true is silently ignored for
    // tools that aren't in the visible/loaded set.
    for (const [toolName, requiresConfirmation] of clientConfirmationConfig) {
      if (!toolsConfig.has(toolName) && !confirmedToolNames.has(toolName)) {
        toolsConfig.set(toolName, {
          requiresConfirmation,
          credits: 0,
          label: toolName,
        });
      }
    }

    params.logger.debug("[AI Stream] Tools loaded", {
      visibleToolCount: toolsResult.tools
        ? Object.keys(toolsResult.tools).length
        : 0,
      hasTools: !!toolsResult.tools,
      isAgentMode,
      toolsConfigSize: toolsConfig.size,
      availableToolsCount: activeToolNames?.size ?? "all",
    });

    return {
      tools: toolsResult.tools,
      toolsConfig,
      activeToolNames,
      systemPrompt: toolsResult.systemPrompt,
    };
  }
}
