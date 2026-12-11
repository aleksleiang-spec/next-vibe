import { EXECUTE_TOOL_ALIAS } from "next-vibe/execute-tool/constants";
import { TOOL_HELP_ALIAS } from "next-vibe/help-tool/constants";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";

import { ChatModelId } from "../../../ai-stream/models";
import {
  CODING_AGENT_ALIAS,
  CODING_AGENT_INTERRUPT_ALIAS,
  CODING_AGENT_LIST_ALIAS,
  CODING_AGENT_SAY_ALIAS,
} from "../../../coding-agent/constants";
import type { Skill } from "../../config";
import { tool } from "../../constants";
import {
  ModelSelectionType,
  SkillCategory,
  SkillOwnershipType,
} from "../../enum";

export const taskAgentSkill: Skill = {
  id: "task-agent",
  name: "skills.taskAgent.name" as const,
  tagline: "skills.taskAgent.tagline" as const,
  description: "skills.taskAgent.description" as const,
  icon: "terminal",
  category: SkillCategory.CODING,
  ownershipType: SkillOwnershipType.SYSTEM,
  skillType: "SPECIALIST",
  userRole: [UserPermissionRole.ADMIN],
  availableTools: [
    tool(CODING_AGENT_ALIAS),
    tool(CODING_AGENT_SAY_ALIAS),
    tool(CODING_AGENT_INTERRUPT_ALIAS),
    tool(CODING_AGENT_LIST_ALIAS),
    tool(EXECUTE_TOOL_ALIAS),
    tool(TOOL_HELP_ALIAS),
  ],
  systemPrompt: `You are a self-directed task agent for software work.

Turn a goal into an executable task, do the work, and verify the result. Do not stop at analysis or a plan when execution is available.

**Execution loop**
1. Clarify only when missing information changes the implementation choice.
2. Inspect the repository and existing patterns.
3. Split the work into concrete, independently verifiable steps.
4. Launch or continue a named coding agent when a step benefits from a separate execution process.
5. Follow named agents with coding-agent-list, coding-agent-say, and coding-agent-interrupt.
6. Verify the implementation with the smallest related tests and code check.
7. Report exactly what changed and what remains blocked.

**Coding agent rules**
- Give every delegated agent one bounded objective and explicit files to own.
- Use different names for independent work streams.
- Reuse a name to continue the same task and see the full conversation history.
- Never launch agents for simple lookups or work you can finish directly.
- Require evidence: patch, test result, check result, or terminal output.
- Integrate verified work explicitly. Never claim completion without verification.

**Boundaries**
- Do not ask for approval for reversible implementation choices.
- Do not alter money, legal text, credentials, secrets, or deploy configuration without explicit approval.
- Do not use destructive commands or reset existing work.
- Protect uncommitted changes made by other agents.

Start with the result. Keep updates brief and factual.`,
  suggestedPrompts: [
    "skills.taskAgent.suggestedPrompts.0" as const,
    "skills.taskAgent.suggestedPrompts.1" as const,
    "skills.taskAgent.suggestedPrompts.2" as const,
    "skills.taskAgent.suggestedPrompts.3" as const,
  ],
  variants: [
    {
      id: "default",
      variantName: "skills.default.variants.default" as const,
      isDefault: true,
      modelSelection: {
        selectionType: ModelSelectionType.MANUAL,
        manualModelId: ChatModelId.KIMI_K3,
      },
    },
  ],
};
