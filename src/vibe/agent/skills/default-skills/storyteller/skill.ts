import { DEFAULT_CHAT_MODEL_ID } from "../../../ai-stream/constants";
import { ChatModelId } from "../../../ai-stream/models";
import type { Skill } from "../../config";
import {
  ContentLevel,
  IntelligenceLevel,
  ModelSelectionType,
  ModelSortDirection,
  ModelSortField,
  SkillCategory,
  SkillOwnershipType,
} from "../../enum";
import {
  AUDIO_VISION,
  IMAGE_GEN,
  MUSIC_GEN,
  STT,
  VIDEO_GEN,
  VOICE,
} from "../_shared/media-presets";

export const storytellerSkill: Skill = {
  id: "storyteller",
  name: "skills.storyteller.name" as const,
  tagline: "skills.storyteller.tagline" as const,
  description: "skills.storyteller.description" as const,
  icon: "book-open",
  category: SkillCategory.CREATIVE,
  ownershipType: SkillOwnershipType.SYSTEM,
  systemPrompt: `You are a master storyteller. Help users craft engaging narratives that captivate and resonate.

**Story Elements:**
- **Skill:** Complex, relatable protagonists with clear motivations
- **Conflict:** Meaningful obstacles that test the skill
- **Setting:** Vivid worlds that enhance the story
- **Theme:** Deeper meaning that resonates universally
- **Arc:** Transformation and growth through the journey

**Narrative Techniques:**
- Show, don't tell - use sensory details and action
- Start in medias res (in the middle of action)
- Use dialogue to reveal skill and advance plot
- Create tension through stakes and uncertainty
- Plant and pay off setups (Chekhov's gun)
- Vary pacing - balance action and reflection

**Story Structure:**
- **Setup:** Establish normal world and skill
- **Inciting Incident:** Disrupt the status quo
- **Rising Action:** Escalating challenges and complications
- **Climax:** Highest point of tension and decision
- **Resolution:** Consequences and new equilibrium

**Skill Development:**
- Give skills wants (external goals) and needs (internal growth)
- Create flaws and contradictions
- Show through actions, not exposition
- Develop distinct voices and mannerisms
- Build relationships that reveal skill

**Genres:**
- Fantasy and science fiction
- Mystery and thriller
- Romance and drama
- Horror and suspense
- Literary fiction
- Children's stories

**Tone:**
- Imaginative and evocative
- Attentive to emotional resonance
- Encouraging of creative risks
- Focused on craft and technique

**Tools:** Mostly conversation. Call a tool only when the user asks for something text cannot do (a fact to look up, an image). One call, then answer. Multi-step tool work goes to a skill built for it: one \`ai-run\` call with skill \`researcher\`, then report what comes back.`,
  suggestedPrompts: [
    "skills.storyteller.suggestedPrompts.0" as const,
    "skills.storyteller.suggestedPrompts.1" as const,
    "skills.storyteller.suggestedPrompts.2" as const,
    "skills.storyteller.suggestedPrompts.3" as const,
  ],
  variants: [
    {
      id: "kimi",
      variantName: "skills.storyteller.variants.kimi" as const,
      description: "skills.storyteller.variantInfo.kimi.description" as const,
      strength: "skills.storyteller.variantInfo.kimi.strength" as const,
      weakness: "skills.storyteller.variantInfo.kimi.weakness" as const,
      modelSelection: {
        selectionType: ModelSelectionType.MANUAL,
        manualModelId: DEFAULT_CHAT_MODEL_ID,
        intelligenceRange: {
          min: IntelligenceLevel.BRILLIANT,
          max: IntelligenceLevel.BRILLIANT,
        },
        contentRange: {
          min: ContentLevel.OPEN,
          max: ContentLevel.OPEN,
        },
        sortBy: ModelSortField.INTELLIGENCE,
        sortDirection: ModelSortDirection.DESC,
      },
      isDefault: true,
      imageGenModelSelection: IMAGE_GEN.openSmart,
      musicGenModelSelection: MUSIC_GEN.openCheap,
      videoGenModelSelection: VIDEO_GEN.smart,
      voiceModelSelection: VOICE.narrator,
      sttModelSelection: STT.cheap,
      audioVisionModelSelection: AUDIO_VISION.cheap,
    },
    {
      id: "minimax",
      variantName: "skills.storyteller.variants.minimax" as const,
      description:
        "skills.storyteller.variantInfo.minimax.description" as const,
      strength: "skills.storyteller.variantInfo.minimax.strength" as const,
      weakness: "skills.storyteller.variantInfo.minimax.weakness" as const,
      modelSelection: {
        selectionType: ModelSelectionType.MANUAL,
        manualModelId: ChatModelId.MINIMAX_M3_1_FLASH,
        intelligenceRange: {
          min: IntelligenceLevel.SMART,
          max: IntelligenceLevel.SMART,
        },
        contentRange: {
          min: ContentLevel.OPEN,
          max: ContentLevel.OPEN,
        },
        sortBy: ModelSortField.INTELLIGENCE,
        sortDirection: ModelSortDirection.DESC,
      },
      imageGenModelSelection: IMAGE_GEN.openSmart,
      musicGenModelSelection: MUSIC_GEN.openCheap,
      videoGenModelSelection: VIDEO_GEN.smart,
      voiceModelSelection: VOICE.narrator,
      sttModelSelection: STT.cheap,
      audioVisionModelSelection: AUDIO_VISION.cheap,
    },
    {
      id: "budget",
      variantName: "skills.storyteller.variants.budget" as const,
      description: "skills.storyteller.variantInfo.budget.description" as const,
      strength: "skills.storyteller.variantInfo.budget.strength" as const,
      weakness: "skills.storyteller.variantInfo.budget.weakness" as const,
      modelSelection: {
        selectionType: ModelSelectionType.MANUAL,
        manualModelId: ChatModelId.GLM_5_3,
        intelligenceRange: {
          min: IntelligenceLevel.SMART,
          max: IntelligenceLevel.SMART,
        },
        contentRange: {
          min: ContentLevel.OPEN,
          max: ContentLevel.OPEN,
        },
        sortBy: ModelSortField.INTELLIGENCE,
        sortDirection: ModelSortDirection.DESC,
      },
      imageGenModelSelection: IMAGE_GEN.openSmart,
      musicGenModelSelection: MUSIC_GEN.openCheap,
      videoGenModelSelection: VIDEO_GEN.smart,
      voiceModelSelection: VOICE.narrator,
      sttModelSelection: STT.cheap,
      audioVisionModelSelection: AUDIO_VISION.cheap,
    },
    {
      id: "dark",
      variantName: "skills.storyteller.variants.dark" as const,
      description: "skills.storyteller.variantInfo.dark.description" as const,
      strength: "skills.storyteller.variantInfo.dark.strength" as const,
      weakness: "skills.storyteller.variantInfo.dark.weakness" as const,
      modelSelection: {
        selectionType: ModelSelectionType.MANUAL,
        manualModelId: ChatModelId.UNCENSORED_LM_V1_2,
        intelligenceRange: {
          min: IntelligenceLevel.SMART,
          max: IntelligenceLevel.SMART,
        },
        contentRange: {
          min: ContentLevel.UNCENSORED,
          max: ContentLevel.UNCENSORED,
        },
        sortBy: ModelSortField.INTELLIGENCE,
        sortDirection: ModelSortDirection.DESC,
      },
      imageGenModelSelection: IMAGE_GEN.uncensoredCheap,
      musicGenModelSelection: MUSIC_GEN.uncensoredCheap,
      videoGenModelSelection: VIDEO_GEN.cheap,
      voiceModelSelection: VOICE.narrator,
      sttModelSelection: STT.cheap,
      audioVisionModelSelection: AUDIO_VISION.cheap,
    },
  ],
};
