/**
 * Custom Widget for Favorite Create
 */

"use client";

import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { ArrowLeft } from "next-vibe/ui/components/icons/ArrowLeft";
import { Brain } from "next-vibe/ui/components/icons/Brain";
import { Eye } from "next-vibe/ui/components/icons/Eye";
import { Film } from "next-vibe/ui/components/icons/Film";
import { Mic } from "next-vibe/ui/components/icons/Mic";
import { Input } from "next-vibe/ui/components/input";
import { Label } from "next-vibe/ui/components/label";
import { Span } from "next-vibe/ui/components/span";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import { withValue } from "next-vibe/unified-ui/_shared/field-helpers";
import {
  useWidgetForm,
  useWidgetLocale,
  useWidgetLogger,
  useWidgetNavigation,
  useWidgetTranslation,
  useWidgetUser,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { AlertWidget } from "next-vibe/unified-ui/widgets/display-only/alert/widget";
import { IconFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/icon-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { NavigateButtonWidget } from "next-vibe/unified-ui/widgets/interactive/navigate-button/widget";
import { SubmitButtonWidget } from "next-vibe/unified-ui/widgets/interactive/submit-button/widget";
import { useMemo, useState } from "react";

import {
  DEFAULT_AUDIO_VISION_MODEL_SELECTION,
  DEFAULT_CHAT_MODEL_SELECTION,
  DEFAULT_IMAGE_VISION_MODEL_SELECTION,
  DEFAULT_VIDEO_VISION_MODEL_SELECTION,
} from "../../../ai-stream/constants";
import type { ChatModelId } from "../../../ai-stream/models";
import {
  chatManualModelSelectionSchema,
  type ChatModelSelection,
  chatModelSelectionSchema,
  getBestChatModel,
} from "../../../ai-stream/models";
import {
  type AudioVisionModelSelection,
  audioVisionModelSelectionSchema,
  getBestAudioVisionModel,
  getBestImageVisionModel,
  getBestVideoVisionModel,
  type ImageVisionModelSelection,
  imageVisionModelSelectionSchema,
  type VideoVisionModelSelection,
  videoVisionModelSelectionSchema,
} from "../../../ai-stream/vision-models";
import { useChatSettings } from "../../../chat/settings/hooks";
import { parseSkillId } from "../../../chat/slugify";
import { useProviderAvailability } from "../../../env-availability-store";
import { DEFAULT_IMAGE_GEN_MODEL_SELECTION } from "../../../image-generation/constants";
import {
  getBestImageGenModel,
  type ImageGenModelSelection,
  imageGenModelSelectionSchema,
} from "../../../image-generation/models";
import {
  ModelSelector,
  ModelSelectorTrigger,
} from "../../../models/widget/model-selector";
import { DEFAULT_MUSIC_GEN_MODEL_SELECTION } from "../../../music-generation/constants";
import {
  getBestMusicGenModel,
  type MusicGenModelSelection,
  musicGenModelSelectionSchema,
} from "../../../music-generation/models";
import { DEFAULT_STT_MODEL_SELECTION } from "../../../speech-to-text/constants";
import {
  getBestSttModel,
  type SttModelSelection,
  sttModelSelectionSchema,
} from "../../../speech-to-text/models";
import { DEFAULT_TTS_MODEL_SELECTION } from "../../../text-to-speech/constants";
import {
  getBestTtsModel,
  type VoiceModelSelection,
  voiceModelSelectionSchema,
} from "../../../text-to-speech/models";
import { keepClonedVoice } from "../../../text-to-speech/voices/selection";
import { ClonedVoiceSelectionPicker } from "../../../text-to-speech/voices/widget";
import { DEFAULT_VIDEO_GEN_MODEL_SELECTION } from "../../../video-generation/constants";
import {
  getBestVideoGenModel,
  type VideoGenModelSelection,
  videoGenModelSelectionSchema,
} from "../../../video-generation/models";
import { useSkill } from "../../[id]/hooks";
import { scopedTranslation as skillIdTranslation } from "../../[id]/i18n";
import { ModelGroup } from "../../[id]/widget";
import { DEFAULT_SKILLS } from "../../config";
import { NO_SKILL_ID } from "../../constants";
import { ModelSelectionType } from "../../enum";
import { scopedTranslation as skillsScopedTranslation } from "../../i18n";
import { pickSkillVariant } from "../../pick-variant";
import { useIsAddMode } from "./add-mode-context";
import type definition from "./definition";

/**
 * Props for custom widget
 */
interface CustomWidgetProps {
  field: (typeof definition.POST)["fields"];
}

/**
 * Custom container widget for favorite creation
 */
export function FavoriteCreateContainer({
  field,
}: CustomWidgetProps): React.JSX.Element {
  const children = field.children;
  const form = useWidgetForm<typeof definition.POST>();
  const t = useWidgetTranslation<typeof definition.POST>();
  const locale = useWidgetLocale();
  const { t: tId } = skillIdTranslation.scopedT(locale);
  const user = useWidgetUser();
  const logger = useWidgetLogger();
  const availability = useProviderAvailability();
  const navigate = useWidgetNavigation();
  const createResult = useWidgetValue<typeof definition.POST>();
  const [isApplying, setIsApplying] = useState(false);
  const isAddMode = useIsAddMode();
  const [activeSelector, setActiveSelector] = useState<
    | "chat"
    | "voice"
    | "imageGen"
    | "musicGen"
    | "videoGen"
    | "stt"
    | "imageVision"
    | "videoVision"
    | "audioVision"
    | null
  >(null);

  const emptyField = useMemo(() => ({}), []);

  // Platform-level default model selections (env-aware)
  const platformChatDefault = useMemo((): ChatModelSelection | undefined => {
    const m = getBestChatModel(
      DEFAULT_CHAT_MODEL_SELECTION,
      user,
      availability,
    );
    if (!m) {
      return undefined;
    }
    const parsed = chatModelSelectionSchema.safeParse({
      selectionType: ModelSelectionType.MANUAL,
      manualModelId: m.id,
    });
    return parsed.success ? parsed.data : undefined;
  }, [user, availability]);

  const platformTtsDefault = useMemo((): VoiceModelSelection | undefined => {
    const m = getBestTtsModel(DEFAULT_TTS_MODEL_SELECTION, user, availability);
    if (!m) {
      return undefined;
    }
    const parsed = voiceModelSelectionSchema.safeParse({
      selectionType: ModelSelectionType.MANUAL,
      manualModelId: m.id,
    });
    return parsed.success ? parsed.data : undefined;
  }, [user, availability]);

  const platformImageGenDefault = useMemo(():
    | ImageGenModelSelection
    | undefined => {
    const m = getBestImageGenModel(
      DEFAULT_IMAGE_GEN_MODEL_SELECTION,
      user,
      availability,
    );
    if (!m) {
      return undefined;
    }
    const parsed = imageGenModelSelectionSchema.safeParse({
      selectionType: ModelSelectionType.MANUAL,
      manualModelId: m.id,
    });
    return parsed.success ? parsed.data : undefined;
  }, [user, availability]);

  const platformMusicGenDefault = useMemo(():
    | MusicGenModelSelection
    | undefined => {
    const m = getBestMusicGenModel(
      DEFAULT_MUSIC_GEN_MODEL_SELECTION,
      user,
      availability,
    );
    if (!m) {
      return undefined;
    }
    const parsed = musicGenModelSelectionSchema.safeParse({
      selectionType: ModelSelectionType.MANUAL,
      manualModelId: m.id,
    });
    return parsed.success ? parsed.data : undefined;
  }, [user, availability]);

  const platformVideoGenDefault = useMemo(():
    | VideoGenModelSelection
    | undefined => {
    const m = getBestVideoGenModel(
      DEFAULT_VIDEO_GEN_MODEL_SELECTION,
      user,
      availability,
    );
    if (!m) {
      return undefined;
    }
    const parsed = videoGenModelSelectionSchema.safeParse({
      selectionType: ModelSelectionType.MANUAL,
      manualModelId: m.id,
    });
    return parsed.success ? parsed.data : undefined;
  }, [user, availability]);

  const platformSttDefault = useMemo((): SttModelSelection | undefined => {
    const m = getBestSttModel(DEFAULT_STT_MODEL_SELECTION, user, availability);
    if (!m) {
      return undefined;
    }
    const parsed = sttModelSelectionSchema.safeParse({
      selectionType: ModelSelectionType.MANUAL,
      manualModelId: m.id,
    });
    return parsed.success ? parsed.data : undefined;
  }, [user, availability]);

  const platformImageVisionDefault = useMemo(():
    | ImageVisionModelSelection
    | undefined => {
    const m = getBestImageVisionModel(
      DEFAULT_IMAGE_VISION_MODEL_SELECTION,
      user,
      availability,
    );
    if (!m) {
      return undefined;
    }
    const parsed = imageVisionModelSelectionSchema.safeParse({
      selectionType: ModelSelectionType.MANUAL,
      manualModelId: m.id,
    });
    return parsed.success ? parsed.data : undefined;
  }, [user, availability]);

  const platformVideoVisionDefault = useMemo(():
    | VideoVisionModelSelection
    | undefined => {
    const m = getBestVideoVisionModel(
      DEFAULT_VIDEO_VISION_MODEL_SELECTION,
      user,
      availability,
    );
    if (!m) {
      return undefined;
    }
    const parsed = videoVisionModelSelectionSchema.safeParse({
      selectionType: ModelSelectionType.MANUAL,
      manualModelId: m.id,
    });
    return parsed.success ? parsed.data : undefined;
  }, [user, availability]);

  const platformAudioVisionDefault = useMemo(():
    | AudioVisionModelSelection
    | undefined => {
    const m = getBestAudioVisionModel(
      DEFAULT_AUDIO_VISION_MODEL_SELECTION,
      user,
      availability,
    );
    if (!m) {
      return undefined;
    }
    const parsed = audioVisionModelSelectionSchema.safeParse({
      selectionType: ModelSelectionType.MANUAL,
      manualModelId: m.id,
    });
    return parsed.success ? parsed.data : undefined;
  }, [user, availability]);

  const skillId = form.watch("skillId");
  const voiceModelSelection = form.watch("voiceModelSelection");
  const imageGenModelSelection = form.watch("imageGenModelSelection");
  const musicGenModelSelection = form.watch("musicGenModelSelection");
  const videoGenModelSelection = form.watch("videoGenModelSelection");
  const sttModelSelection = form.watch("sttModelSelection");
  const imageVisionModelSelection = form.watch("imageVisionModelSelection");
  const videoVisionModelSelection = form.watch("videoVisionModelSelection");
  const audioVisionModelSelection = form.watch("audioVisionModelSelection");
  const isNoSkill = skillId === NO_SKILL_ID;

  const favoriteModelSelection: ChatModelSelection | undefined =
    form.watch("modelSelection") ?? undefined;
  const { skillId: plainSkillId, variantId } = parseSkillId(skillId ?? "");

  const characterEndpoint = useSkill(plainSkillId, user, logger);
  const characterData = characterEndpoint.read?.data;
  const characterVariant = pickSkillVariant(characterData?.variants, variantId);
  const skillDefaults = pickSkillVariant(characterData?.variants, null);
  const characterModelSelection = characterVariant?.modelSelection;

  const { updateSettings } = useChatSettings(user, logger);

  const handleUseWithoutSaving = async (): Promise<void> => {
    if (!form || !skillId) {
      return;
    }

    setIsApplying(true);
    try {
      // Resolve the model to use
      const modelSelection =
        favoriteModelSelection ?? characterModelSelection ?? null;

      let selectedModel: ChatModelId | undefined = undefined;

      if (modelSelection) {
        // Resolve model selection to actual ModelId
        const bestModel = getBestChatModel(modelSelection, user, availability);
        const parsed = chatManualModelSelectionSchema.safeParse({
          selectionType: ModelSelectionType.MANUAL,
          manualModelId: bestModel?.id,
        });
        selectedModel = parsed.success ? parsed.data.manualModelId : undefined;
      }

      // Apply settings without creating a favorite (activeFavoriteId = null)
      await updateSettings({
        activeFavoriteId: null,
        selectedSkill: skillId,
        selectedModel,
      });

      // Navigate back
      navigate.pop(1);
    } catch (error) {
      logger.error("Failed to apply settings without saving", {
        error: error instanceof Error ? error.message : String(error),
      });
    } finally {
      setIsApplying(false);
    }
  };

  return (
    <Div className="flex flex-col gap-0">
      {/* Top Actions: Back + Use Without Saving + Save */}
      <Div
        className={cn(
          "flex flex-row gap-2 px-4 pt-4 pb-4",
          // Embedded: the host scrolls, so the actions stay in reach
          isAddMode && "sticky top-0 z-10 bg-background",
        )}
      >
        {activeSelector !== null ? (
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setActiveSelector(null)}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
        ) : (
          <NavigateButtonWidget field={children.backButton} />
        )}
        <Button
          variant="outline"
          size="sm"
          onClick={handleUseWithoutSaving}
          disabled={isApplying || !skillId}
          className="ml-auto h-8 text-xs"
        >
          {isApplying
            ? t("post.useWithoutSavingButton.loadingText")
            : t("post.useWithoutSavingButton.label")}
        </Button>
        <SubmitButtonWidget<typeof definition.POST>
          field={{
            ...children.submitButton,
            ...(isAddMode
              ? { loadingText: "post.addModeButton.loadingText" as const }
              : {}),
            size: "sm",
            className: "h-8 text-xs",
          }}
          label={isAddMode ? t("post.addModeButton.label") : undefined}
        />
      </Div>
      {/* Scrollable Form Container */}
      <Div
        className={cn(
          "group px-4 pb-4",
          !isAddMode && "overflow-y-auto max-h-[min(800px,calc(100dvh-180px))]",
        )}
      >
        {activeSelector === "chat" && form ? (
          <ModelSelector
            modelSelection={favoriteModelSelection}
            onChange={(sel) => {
              const parsed = chatModelSelectionSchema.nullable().safeParse(sel);
              form.setValue(
                "modelSelection",
                parsed.success ? parsed.data : null,
              );
            }}
            onSelect={(confirmed) => {
              const parsed = chatModelSelectionSchema
                .nullable()
                .safeParse(confirmed);
              const value = parsed.success ? parsed.data : null;
              const charSel = isNoSkill ? undefined : characterModelSelection;
              const isMatchingSkill =
                value !== null &&
                value.selectionType === ModelSelectionType.MANUAL &&
                charSel !== null &&
                charSel !== undefined &&
                charSel.selectionType === ModelSelectionType.MANUAL &&
                charSel.manualModelId === value.manualModelId;
              form.setValue("modelSelection", isMatchingSkill ? null : value);
              setActiveSelector(null);
            }}
            characterModelSelection={
              isNoSkill ? undefined : characterModelSelection
            }
            locale={locale}
            user={user}
            chatOnly
          />
        ) : activeSelector === "voice" && form ? (
          <ModelSelector
            allowedRoles={["tts"]}
            modelSelection={voiceModelSelection ?? undefined}
            characterModelSelection={
              characterVariant?.voiceModelSelection ??
              skillDefaults?.voiceModelSelection ??
              platformTtsDefault
            }
            onChange={(sel) => {
              const parsed = voiceModelSelectionSchema
                .nullable()
                .safeParse(sel);
              form.setValue(
                "voiceModelSelection",
                parsed.success
                  ? keepClonedVoice(parsed.data, voiceModelSelection)
                  : null,
              );
            }}
            onSelect={(confirmed) => {
              const parsed = voiceModelSelectionSchema
                .nullable()
                .safeParse(confirmed);
              const value = parsed.success
                ? keepClonedVoice(parsed.data, voiceModelSelection)
                : null;
              form.setValue("voiceModelSelection", value);
              setActiveSelector(null);
            }}
            locale={locale}
            user={user}
          />
        ) : activeSelector === "imageGen" && form ? (
          <ModelSelector
            allowedRoles={["image-gen"]}
            modelSelection={imageGenModelSelection ?? undefined}
            characterModelSelection={
              characterVariant?.imageGenModelSelection ??
              skillDefaults?.imageGenModelSelection ??
              platformImageGenDefault
            }
            onChange={(sel) => {
              const parsed = imageGenModelSelectionSchema
                .nullable()
                .safeParse(sel);
              form.setValue(
                "imageGenModelSelection",
                parsed.success ? parsed.data : null,
              );
            }}
            onSelect={(confirmed) => {
              const parsed = imageGenModelSelectionSchema
                .nullable()
                .safeParse(confirmed);
              const value = parsed.success ? parsed.data : null;
              form.setValue("imageGenModelSelection", value);
              setActiveSelector(null);
            }}
            locale={locale}
            user={user}
          />
        ) : activeSelector === "musicGen" && form ? (
          <ModelSelector
            allowedRoles={["audio-gen"]}
            modelSelection={musicGenModelSelection ?? undefined}
            characterModelSelection={
              characterVariant?.musicGenModelSelection ??
              skillDefaults?.musicGenModelSelection ??
              platformMusicGenDefault
            }
            onChange={(sel) => {
              const parsed = musicGenModelSelectionSchema
                .nullable()
                .safeParse(sel);
              form.setValue(
                "musicGenModelSelection",
                parsed.success ? parsed.data : null,
              );
            }}
            onSelect={(confirmed) => {
              const parsed = musicGenModelSelectionSchema
                .nullable()
                .safeParse(confirmed);
              const value = parsed.success ? parsed.data : null;
              form.setValue("musicGenModelSelection", value);
              setActiveSelector(null);
            }}
            locale={locale}
            user={user}
          />
        ) : activeSelector === "videoGen" && form ? (
          <ModelSelector
            allowedRoles={["video-gen"]}
            modelSelection={videoGenModelSelection ?? undefined}
            characterModelSelection={
              characterVariant?.videoGenModelSelection ??
              skillDefaults?.videoGenModelSelection ??
              platformVideoGenDefault
            }
            onChange={(sel) => {
              const parsed = videoGenModelSelectionSchema
                .nullable()
                .safeParse(sel);
              form.setValue(
                "videoGenModelSelection",
                parsed.success ? parsed.data : null,
              );
            }}
            onSelect={(confirmed) => {
              const parsed = videoGenModelSelectionSchema
                .nullable()
                .safeParse(confirmed);
              const value = parsed.success ? parsed.data : null;
              form.setValue("videoGenModelSelection", value);
              setActiveSelector(null);
            }}
            locale={locale}
            user={user}
          />
        ) : activeSelector === "stt" && form ? (
          <ModelSelector
            allowedRoles={["stt"]}
            modelSelection={sttModelSelection ?? undefined}
            characterModelSelection={
              characterVariant?.sttModelSelection ??
              skillDefaults?.sttModelSelection ??
              platformSttDefault
            }
            onChange={(sel) => {
              const parsed = sttModelSelectionSchema.nullable().safeParse(sel);
              form.setValue(
                "sttModelSelection",
                parsed.success ? parsed.data : null,
              );
            }}
            onSelect={(confirmed) => {
              const parsed = sttModelSelectionSchema
                .nullable()
                .safeParse(confirmed);
              const value = parsed.success ? parsed.data : null;
              form.setValue("sttModelSelection", value);
              setActiveSelector(null);
            }}
            locale={locale}
            user={user}
          />
        ) : activeSelector === "imageVision" && form ? (
          <ModelSelector
            allowedRoles={["image-vision"]}
            modelSelection={imageVisionModelSelection ?? undefined}
            characterModelSelection={
              characterVariant?.imageVisionModelSelection ??
              platformImageVisionDefault
            }
            onChange={(sel) => {
              const parsed = imageVisionModelSelectionSchema
                .nullable()
                .safeParse(sel);
              form.setValue(
                "imageVisionModelSelection",
                parsed.success ? parsed.data : null,
              );
            }}
            onSelect={(confirmed) => {
              const parsed = imageVisionModelSelectionSchema
                .nullable()
                .safeParse(confirmed);
              const value = parsed.success ? parsed.data : null;
              const isDefault =
                value !== null &&
                "manualModelId" in value &&
                platformImageVisionDefault !== undefined &&
                "manualModelId" in platformImageVisionDefault &&
                platformImageVisionDefault.manualModelId ===
                  value.manualModelId;
              form.setValue(
                "imageVisionModelSelection",
                isDefault ? null : value,
              );
              setActiveSelector(null);
            }}
            locale={locale}
            user={user}
          />
        ) : activeSelector === "videoVision" && form ? (
          <ModelSelector
            allowedRoles={["video-vision"]}
            modelSelection={videoVisionModelSelection ?? undefined}
            characterModelSelection={
              characterVariant?.videoVisionModelSelection ??
              platformVideoVisionDefault
            }
            onChange={(sel) => {
              const parsed = videoVisionModelSelectionSchema
                .nullable()
                .safeParse(sel);
              form.setValue(
                "videoVisionModelSelection",
                parsed.success ? parsed.data : null,
              );
            }}
            onSelect={(confirmed) => {
              const parsed = videoVisionModelSelectionSchema
                .nullable()
                .safeParse(confirmed);
              const value = parsed.success ? parsed.data : null;
              const isDefault =
                value !== null &&
                "manualModelId" in value &&
                platformVideoVisionDefault !== undefined &&
                "manualModelId" in platformVideoVisionDefault &&
                platformVideoVisionDefault.manualModelId ===
                  value.manualModelId;
              form.setValue(
                "videoVisionModelSelection",
                isDefault ? null : value,
              );
              setActiveSelector(null);
            }}
            locale={locale}
            user={user}
          />
        ) : activeSelector === "audioVision" && form ? (
          <ModelSelector
            allowedRoles={["audio-vision"]}
            modelSelection={audioVisionModelSelection ?? undefined}
            characterModelSelection={
              characterVariant?.audioVisionModelSelection ??
              platformAudioVisionDefault
            }
            onChange={(sel) => {
              const parsed = audioVisionModelSelectionSchema
                .nullable()
                .safeParse(sel);
              form.setValue(
                "audioVisionModelSelection",
                parsed.success ? parsed.data : null,
              );
            }}
            onSelect={(confirmed) => {
              const parsed = audioVisionModelSelectionSchema
                .nullable()
                .safeParse(confirmed);
              const value = parsed.success ? parsed.data : null;
              const isDefault =
                value !== null &&
                "manualModelId" in value &&
                platformAudioVisionDefault !== undefined &&
                "manualModelId" in platformAudioVisionDefault &&
                platformAudioVisionDefault.manualModelId ===
                  value.manualModelId;
              form.setValue(
                "audioVisionModelSelection",
                isDefault ? null : value,
              );
              setActiveSelector(null);
            }}
            locale={locale}
            user={user}
          />
        ) : (
          <>
            <FormAlertWidget field={emptyField} />

            <AlertWidget
              fieldName="success"
              field={withValue(children.success, createResult?.success, null)}
            />

            <Div className="flex flex-col gap-4">
              {/* Skill Info Card (hidden for default character) */}
              {!isNoSkill && (
                <Div className="flex items-start gap-4 p-4 rounded-lg border">
                  <IconFieldWidget fieldName="icon" field={children.icon} />
                  <Div className="flex-1 flex flex-col gap-2">
                    <Div className="flex flex-col gap-1">
                      {characterData?.name && (
                        <Span className="font-medium">
                          {characterData.name}
                        </Span>
                      )}
                      {characterData?.tagline && (
                        <Span className="text-sm text-muted-foreground">
                          {characterData.tagline}
                        </Span>
                      )}
                    </Div>
                    {characterData?.description && (
                      <Span className="text-sm">
                        {characterData.description}
                      </Span>
                    )}
                  </Div>
                </Div>
              )}

              {/* Variant Name */}
              {!isNoSkill && form && (
                <Div className="flex flex-col gap-1">
                  <Label className="text-xs font-medium text-muted-foreground">
                    {t("post.customVariantName.label")}
                  </Label>
                  <Input
                    value={form.watch("customVariantName") ?? ""}
                    onChange={(e) =>
                      form.setValue(
                        "customVariantName",
                        e.target.value || null,
                        {
                          shouldDirty: true,
                        },
                      )
                    }
                    placeholder={
                      variantId
                        ? (() => {
                            const skill = DEFAULT_SKILLS.find(
                              (s) => s.id === plainSkillId,
                            );
                            const variant = skill?.variants?.find(
                              (v) => v.id === variantId,
                            );
                            if (variant?.variantName) {
                              return skillsScopedTranslation
                                .scopedT(locale)
                                .t(variant.variantName);
                            }
                            return "";
                          })()
                        : ""
                    }
                    className="h-8 text-sm"
                  />
                </Div>
              )}

              {/* Brain - Chat */}
              {form && (
                <ModelGroup
                  icon={<Brain className="h-4 w-4" />}
                  label={tId("get.models.brain")}
                >
                  <Div className="flex flex-col gap-1">
                    <Span className="text-xs opacity-40">
                      {tId("get.models.slots.chat")}
                    </Span>
                    <ModelSelectorTrigger
                      modelSelection={favoriteModelSelection ?? null}
                      characterModelSelection={
                        isNoSkill ? undefined : characterModelSelection
                      }
                      defaultModelSelection={platformChatDefault}
                      placeholder={t("post.chatModel.placeholder")}
                      onClick={() => setActiveSelector("chat")}
                      locale={locale}
                      user={user}
                    />
                  </Div>
                </ModelGroup>
              )}

              {/* Eyes - Vision */}
              {form && (
                <ModelGroup
                  icon={<Eye className="h-4 w-4" />}
                  label={tId("get.models.eyes")}
                >
                  <Div className="flex flex-col gap-1">
                    <Span className="text-xs opacity-40">
                      {tId("get.models.slots.imageVision")}
                    </Span>
                    <ModelSelectorTrigger
                      modelSelection={imageVisionModelSelection ?? null}
                      characterModelSelection={
                        characterVariant?.imageVisionModelSelection ??
                        platformImageVisionDefault
                      }
                      allowedRoles={["image-vision"]}
                      defaultModelSelection={platformImageVisionDefault}
                      placeholder={t("post.imageVisionModel.placeholder")}
                      onClick={() => setActiveSelector("imageVision")}
                      locale={locale}
                      user={user}
                    />
                  </Div>
                  <Div className="flex flex-col gap-1">
                    <Span className="text-xs opacity-40">
                      {tId("get.models.slots.videoVision")}
                    </Span>
                    <ModelSelectorTrigger
                      modelSelection={videoVisionModelSelection ?? null}
                      characterModelSelection={
                        characterVariant?.videoVisionModelSelection ??
                        platformVideoVisionDefault
                      }
                      allowedRoles={["video-vision"]}
                      defaultModelSelection={platformVideoVisionDefault}
                      placeholder={t("post.videoVisionModel.placeholder")}
                      onClick={() => setActiveSelector("videoVision")}
                      locale={locale}
                      user={user}
                    />
                  </Div>
                </ModelGroup>
              )}

              {/* Ears & Voice */}
              {form && (
                <ModelGroup
                  icon={<Mic className="h-4 w-4" />}
                  label={tId("get.models.ears")}
                >
                  <Div className="flex flex-col gap-1">
                    <Span className="text-xs opacity-40">
                      {tId("get.models.slots.stt")}
                    </Span>
                    <ModelSelectorTrigger
                      modelSelection={sttModelSelection ?? null}
                      characterModelSelection={
                        characterVariant?.sttModelSelection ??
                        skillDefaults?.sttModelSelection ??
                        platformSttDefault
                      }
                      allowedRoles={["stt"]}
                      defaultModelSelection={platformSttDefault}
                      placeholder={t("post.sttModel.placeholder")}
                      onClick={() => setActiveSelector("stt")}
                      locale={locale}
                      user={user}
                    />
                  </Div>
                  <Div className="flex flex-col gap-1">
                    <Span className="text-xs opacity-40">
                      {tId("get.models.slots.tts")}
                    </Span>
                    <ModelSelectorTrigger
                      modelSelection={voiceModelSelection ?? null}
                      characterModelSelection={
                        characterVariant?.voiceModelSelection ??
                        skillDefaults?.voiceModelSelection ??
                        platformTtsDefault
                      }
                      allowedRoles={["tts"]}
                      defaultModelSelection={platformTtsDefault}
                      placeholder={t("post.voice.placeholder")}
                      onClick={() => setActiveSelector("voice")}
                      locale={locale}
                      user={user}
                    />
                    <ClonedVoiceSelectionPicker
                      selection={voiceModelSelection}
                      onChange={(selection) =>
                        form?.setValue("voiceModelSelection", selection)
                      }
                    />
                  </Div>
                  <Div className="flex flex-col gap-1">
                    <Span className="text-xs opacity-40">
                      {tId("get.models.slots.audioVision")}
                    </Span>
                    <ModelSelectorTrigger
                      modelSelection={audioVisionModelSelection ?? null}
                      characterModelSelection={
                        characterVariant?.audioVisionModelSelection ??
                        platformAudioVisionDefault
                      }
                      allowedRoles={["audio-vision"]}
                      defaultModelSelection={platformAudioVisionDefault}
                      placeholder={t("post.audioVisionModel.placeholder")}
                      onClick={() => setActiveSelector("audioVision")}
                      locale={locale}
                      user={user}
                    />
                  </Div>
                </ModelGroup>
              )}

              {/* Media - Generation */}
              {form && (
                <ModelGroup
                  icon={<Film className="h-4 w-4" />}
                  label={tId("get.models.media")}
                >
                  <Div className="flex flex-col gap-1">
                    <Span className="text-xs opacity-40">
                      {tId("get.models.slots.imageGen")}
                    </Span>
                    <ModelSelectorTrigger
                      modelSelection={imageGenModelSelection ?? null}
                      characterModelSelection={
                        characterVariant?.imageGenModelSelection ??
                        skillDefaults?.imageGenModelSelection ??
                        platformImageGenDefault
                      }
                      allowedRoles={["image-gen"]}
                      defaultModelSelection={platformImageGenDefault}
                      placeholder={t("post.imageGenModel.placeholder")}
                      onClick={() => setActiveSelector("imageGen")}
                      locale={locale}
                      user={user}
                    />
                  </Div>
                  <Div className="flex flex-col gap-1">
                    <Span className="text-xs opacity-40">
                      {tId("get.models.slots.musicGen")}
                    </Span>
                    <ModelSelectorTrigger
                      modelSelection={musicGenModelSelection ?? null}
                      characterModelSelection={
                        characterVariant?.musicGenModelSelection ??
                        skillDefaults?.musicGenModelSelection ??
                        platformMusicGenDefault
                      }
                      allowedRoles={["audio-gen"]}
                      defaultModelSelection={platformMusicGenDefault}
                      placeholder={t("post.musicGenModel.placeholder")}
                      onClick={() => setActiveSelector("musicGen")}
                      locale={locale}
                      user={user}
                    />
                  </Div>
                  <Div className="flex flex-col gap-1">
                    <Span className="text-xs opacity-40">
                      {tId("get.models.slots.videoGen")}
                    </Span>
                    <ModelSelectorTrigger
                      modelSelection={videoGenModelSelection ?? null}
                      characterModelSelection={
                        characterVariant?.videoGenModelSelection ??
                        skillDefaults?.videoGenModelSelection ??
                        platformVideoGenDefault
                      }
                      allowedRoles={["video-gen"]}
                      defaultModelSelection={platformVideoGenDefault}
                      placeholder={t("post.videoGenModel.placeholder")}
                      onClick={() => setActiveSelector("videoGen")}
                      locale={locale}
                      user={user}
                    />
                  </Div>
                </ModelGroup>
              )}
            </Div>
          </>
        )}
      </Div>
    </Div>
  );
}
