/**
 * Custom Widgets for Favorite Edit and View
 */

"use client";

import helpDefinitions from "next-vibe/help-tool/definition";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { AlertTriangle } from "next-vibe/ui/components/icons/AlertTriangle";
import { ArrowLeft } from "next-vibe/ui/components/icons/ArrowLeft";
import { Brain } from "next-vibe/ui/components/icons/Brain";
import { CheckCircle } from "next-vibe/ui/components/icons/CheckCircle";
import { ChevronDown } from "next-vibe/ui/components/icons/ChevronDown";
import { ChevronRight } from "next-vibe/ui/components/icons/ChevronRight";
import { Eye } from "next-vibe/ui/components/icons/Eye";
import { Film } from "next-vibe/ui/components/icons/Film";
import { Loader2 } from "next-vibe/ui/components/icons/Loader2";
import { LogIn } from "next-vibe/ui/components/icons/LogIn";
import { Mic } from "next-vibe/ui/components/icons/Mic";
import { Settings } from "next-vibe/ui/components/icons/Settings";
import { UserPlus } from "next-vibe/ui/components/icons/UserPlus";
import { X } from "next-vibe/ui/components/icons/X";
import { Zap } from "next-vibe/ui/components/icons/Zap";
import { Input } from "next-vibe/ui/components/input";
import { Label } from "next-vibe/ui/components/label";
import { Skeleton } from "next-vibe/ui/components/skeleton";
import { Span } from "next-vibe/ui/components/span";
import { Textarea } from "next-vibe/ui/components/textarea";
import { withValue } from "next-vibe/unified-ui/_shared/field-helpers";
import {
  useWidgetForm,
  useWidgetIsSubmitting,
  useWidgetLocale,
  useWidgetLogger,
  useWidgetNavigation,
  useWidgetTranslation,
  useWidgetUser,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { useEndpoint } from "next-vibe/unified-ui/hooks/use-endpoint";
import { AlertWidget } from "next-vibe/unified-ui/widgets/display-only/alert/widget";
import { IconFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/icon-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { NavigateButtonWidget } from "next-vibe/unified-ui/widgets/interactive/navigate-button/widget";
import { SubmitButtonWidget } from "next-vibe/unified-ui/widgets/interactive/submit-button/widget";
import type { JSX } from "react";
import { useCallback, useMemo, useState } from "react";

import {
  DEFAULT_AUDIO_VISION_MODEL_SELECTION,
  DEFAULT_CHAT_MODEL_SELECTION,
  DEFAULT_IMAGE_VISION_MODEL_SELECTION,
  DEFAULT_VIDEO_VISION_MODEL_SELECTION,
} from "../../../ai-stream/constants";
import {
  chatManualModelSelectionSchema,
  type ChatModelId,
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
import { ChatSettingsRepositoryClient } from "../../../chat/settings/repository-client";
import { CompactTriggerEdit } from "../../../chat/settings/widget";
import { parseSkillId } from "../../../chat/slugify";
import type { AgentEnvAvailability } from "../../../env-availability";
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
import {
  type ToolEntry,
  ToolsConfigEdit,
  type ToolsConfigValue,
} from "../../../tools/widget/tools-config-widget";
import { DEFAULT_VIDEO_GEN_MODEL_SELECTION } from "../../../video-generation/constants";
import {
  getBestVideoGenModel,
  type VideoGenModelSelection,
  videoGenModelSelectionSchema,
} from "../../../video-generation/models";
import { useSkill } from "../../[id]/hooks";
import { scopedTranslation as skillIdTranslation } from "../../[id]/i18n";
import { SkillVoteButtons } from "../../[id]/vote/vote-buttons";
import { ModelGroup } from "../../[id]/widget";
import { NO_SKILL_ID } from "../../constants";
import { ModelSelectionType, SkillOwnershipType } from "../../enum";
import { pickSkillVariant } from "../../pick-variant";
import definitionPatch, { getBestChatModelForFavorite } from "./definition";

/**
 * Props for PATCH custom widget
 */
interface PatchWidgetProps {
  field: (typeof definitionPatch.PATCH)["fields"];
}

/**
 * Custom container widget for favorite editing
 */
export function FavoriteEditContainer({
  field,
}: PatchWidgetProps): React.JSX.Element {
  const children = field.children;
  const form = useWidgetForm<typeof definitionPatch.PATCH>();
  const t = useWidgetTranslation<typeof definitionPatch.PATCH>();
  const user = useWidgetUser();
  const logger = useWidgetLogger();
  const locale = useWidgetLocale();
  const editResult = useWidgetValue<typeof definitionPatch.PATCH>();
  const { t: tId } = skillIdTranslation.scopedT(locale);

  const availability = useProviderAvailability();
  const navigation = useWidgetNavigation();
  const isSubmitting = useWidgetIsSubmitting();
  const [showSignupPrompt, setShowSignupPrompt] = useState(false);
  const skillId = form.watch("skillId");
  const isNoSkill = skillId === NO_SKILL_ID;
  const isPublic = user.isPublic;

  const favoriteModelSelection: ChatModelSelection | undefined =
    form.watch("modelSelection") ?? undefined;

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

  const voiceModelSelection = form.watch("voiceModelSelection");
  const imageGenModelSelection = form.watch("imageGenModelSelection");
  const musicGenModelSelection = form.watch("musicGenModelSelection");
  const videoGenModelSelection = form.watch("videoGenModelSelection");
  const sttModelSelection = form.watch("sttModelSelection");
  const imageVisionModelSelection = form.watch("imageVisionModelSelection");
  const videoVisionModelSelection = form.watch("videoVisionModelSelection");
  const audioVisionModelSelection = form.watch("audioVisionModelSelection");

  // characterModelSelection lives on the GET endpoint (not PATCH).
  // Use useEndpoint to read the cached GET response so we get the variant's selection.
  const favoriteId = form.watch("id");
  const favoriteGetEndpoint = useEndpoint(
    { GET: definitionPatch.GET },
    {
      read: {
        urlPathParams: { id: favoriteId ?? "" },
        queryOptions: { enabled: !!favoriteId, staleTime: 5 * 60 * 1000 },
      },
    },
    logger,
    user,
  );
  const favoriteCharacterModelSelection: ChatModelSelection | undefined =
    favoriteGetEndpoint.read?.data?.characterModelSelection ?? undefined;

  const { skillId: baseSkillId, variantId } = parseSkillId(skillId ?? "");
  const characterEndpoint = useSkill(baseSkillId, user, logger);
  const characterData = characterEndpoint.read?.data;
  const characterVariant = pickSkillVariant(characterData?.variants, variantId);
  const skillDefaults = pickSkillVariant(characterData?.variants, null);
  const characterModelSelection = characterVariant?.modelSelection;

  // Community/public skills can be voted on; built-in (SYSTEM) and the user's
  // own private skills cannot.
  const isVotableSkill =
    !isNoSkill && characterData?.skillOwnership === SkillOwnershipType.PUBLIC;

  // Get settings to check if this favorite is active
  const settingsOps = useChatSettings(user, logger);

  // Check if this favorite is currently active
  const isActiveFavorite =
    settingsOps.settings?.activeFavoriteId === favoriteId;

  // Stable props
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

  const watchedAllowedTools = form.watch("availableTools") ?? null;
  const watchedPinnedTools = form.watch("pinnedTools") ?? null;
  const watchedDeniedTools = form.watch("deniedTools") ?? null;
  const watchedPromptAppend = form.watch("promptAppend") ?? "";

  const toolsValue = useMemo(
    () => ({
      availableTools: watchedAllowedTools,
      pinnedTools: watchedPinnedTools,
    }),
    [watchedAllowedTools, watchedPinnedTools],
  );

  const handleToolsChange = useCallback(
    ({ availableTools, pinnedTools }: ToolsConfigValue) => {
      form.setValue("availableTools", availableTools, { shouldDirty: true });
      form.setValue("pinnedTools", pinnedTools, { shouldDirty: true });
    },
    [form],
  );

  const handleDeniedToolsChange = useCallback(
    (denied: ToolEntry[] | null) => {
      form.setValue("deniedTools", denied, { shouldDirty: true });
    },
    [form],
  );

  const handlePromptAppendChange = useCallback(
    (value: string) => {
      form.setValue("promptAppend", value || null, { shouldDirty: true });
    },
    [form],
  );

  const handleViewSkill = async (): Promise<void> => {
    if (!skillId || isNoSkill) {
      return;
    }

    const characterDefinitions = await import("../../[id]/definition");
    navigation.push(characterDefinitions.default.GET, {
      urlPathParams: { id: baseSkillId },
    });
  };

  const handleReport = async (): Promise<void> => {
    if (!baseSkillId || isNoSkill) {
      return;
    }
    const reportDef = await import("../../[id]/report/definition");
    navigation.push(reportDef.default.POST, {
      urlPathParams: { id: baseSkillId },
      renderInModal: true,
    });
  };

  const handleSignup = (): void => {
    void (async (): Promise<void> => {
      const def = await import("@/user/public/signup/definition");
      navigation.push(def.default.POST);
    })();
  };

  const handleLogin = (): void => {
    void (async (): Promise<void> => {
      const def = await import("@/user/public/login/definition");
      navigation.push(def.default.POST);
    })();
  };

  const handleUseThisFavorite = async (): Promise<void> => {
    // The navigation entry carries the id when the favorite was opened via
    // navigation.push; an inline render (EndpointsPage, chat-side panel) has
    // no such entry, so fall back to the id the form itself was loaded with.
    // Prod 2026-11-25: "Use this" did nothing 4x on a mobile chat page.
    const navigationFavoriteId = navigation.current?.params?.urlPathParams?.id;
    const activatingFavoriteId = navigationFavoriteId || favoriteId;

    if (!activatingFavoriteId) {
      logger.error("Cannot activate favorite - missing favorite ID", {
        hasNavigationEntry: navigation.current !== null,
        navigationHasUrlPathParams:
          navigation.current?.params?.urlPathParams !== undefined,
        formHasId: Boolean(favoriteId),
      });
      return;
    }

    // Get modelId from the favorites list
    // We need to fetch it from the favorites list GET endpoint
    const { apiClient } = await import("next-vibe/unified-ui/hooks/store");
    const favoritesDefinition = await import("../definition");

    const favoritesData = apiClient.getEndpointData(
      favoritesDefinition.default.GET,
      logger,
    );

    const favorite = favoritesData?.success
      ? favoritesData.data.favorites.find(
          (fav) => fav.id === activatingFavoriteId,
        )
      : undefined;

    const modelId = favorite?.modelId ?? null;
    const currentSkillId = favorite?.skillId ?? null;

    await ChatSettingsRepositoryClient.selectFavorite({
      favoriteId: activatingFavoriteId,
      modelId,
      skillId: currentSkillId,
      logger,
      locale,
      user,
    });
  };

  // Show signup prompt if public user clicked customize character
  if (isPublic && showSignupPrompt) {
    return (
      <Div className="flex flex-col gap-0">
        {/* Top Actions: Back */}
        <Div className="flex flex-row gap-2 px-4 pt-4 pb-4">
          <Button
            type="button"
            variant="outline"
            size="default"
            onClick={() => setShowSignupPrompt(false)}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            {t("patch.signupPrompt.backButton")}
          </Button>
        </Div>

        {/* Signup Prompt */}
        <Div className="overflow-y-auto max-h-[min(800px,calc(100dvh-180px))] px-4 pb-4">
          <Div className="max-w-md mx-auto flex flex-col gap-6 text-center">
            <Div className="text-xl font-semibold">
              {t("patch.signupPrompt.title")}
            </Div>
            <Div className="text-muted-foreground">
              {t("patch.signupPrompt.description")}
            </Div>

            {/* CTA Buttons */}
            <Div className="flex flex-col gap-3 mt-4">
              <Button
                type="button"
                variant="default"
                size="lg"
                onClick={handleSignup}
                className="gap-2"
              >
                <UserPlus className="h-4 w-4" />
                {t("patch.signupPrompt.signupButton")}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={handleLogin}
                className="gap-2"
              >
                <LogIn className="h-4 w-4" />
                {t("patch.signupPrompt.loginButton")}
              </Button>
            </Div>
          </Div>
        </Div>
      </Div>
    );
  }

  return (
    <Div className="flex flex-col gap-0">
      {/* Top Actions: Back, Delete, Submit */}
      <Div className="flex flex-row items-center gap-2 border-b border-border px-3 py-2">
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
        <Span className="min-w-0 self-center truncate text-base font-semibold tracking-tight">
          {t("patch.container.title")}
        </Span>
        <NavigateButtonWidget
          field={{
            ...children.deleteButton,
            label: undefined,
          }}
        />
        {isVotableSkill && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="gap-1.5 text-muted-foreground hover:text-destructive"
            onClick={() => void handleReport()}
          >
            <AlertTriangle className="h-4 w-4" />
            {t("patch.reportButton.label")}
          </Button>
        )}
        {(form.formState.isDirty || isSubmitting) && (
          <>
            <SubmitButtonWidget<typeof definitionPatch.PATCH>
              field={children.saveButton}
            />
            {!isActiveFavorite && (
              <SaveAndUseButton
                form={form}
                navigation={navigation}
                logger={logger}
                locale={locale}
                user={user}
                availability={availability}
                isSubmitting={isSubmitting}
                formFavoriteId={favoriteId}
                t={t}
              />
            )}
          </>
        )}
      </Div>

      {/* Scrollable Form Container */}
      <Div className="group overflow-y-auto max-h-[min(800px,calc(100dvh-180px))] px-4 pb-4">
        {activeSelector === "chat" && form ? (
          <ModelSelector
            modelSelection={favoriteModelSelection}
            onChange={(selection) => {
              const parsed = chatModelSelectionSchema
                .nullable()
                .safeParse(selection);
              form.setValue(
                "modelSelection",
                parsed.success ? parsed.data : null,
                { shouldDirty: true },
              );
            }}
            onSelect={(confirmed) => {
              const parsed = chatModelSelectionSchema
                .nullable()
                .safeParse(confirmed);
              const value = parsed.success ? parsed.data : null;
              const charSel = isNoSkill
                ? undefined
                : (favoriteCharacterModelSelection ?? characterModelSelection);
              const isMatchingSkill =
                value !== null &&
                value.selectionType === ModelSelectionType.MANUAL &&
                charSel !== null &&
                charSel !== undefined &&
                charSel.selectionType === ModelSelectionType.MANUAL &&
                charSel.manualModelId === value.manualModelId;
              form.setValue("modelSelection", isMatchingSkill ? null : value, {
                shouldDirty: true,
              });
              setActiveSelector(null);
            }}
            characterModelSelection={
              isNoSkill
                ? undefined
                : (favoriteCharacterModelSelection ?? characterModelSelection)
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
                { shouldDirty: true },
              );
            }}
            onSelect={(confirmed) => {
              const parsed = voiceModelSelectionSchema
                .nullable()
                .safeParse(confirmed);
              const value = parsed.success
                ? keepClonedVoice(parsed.data, voiceModelSelection)
                : null;
              form.setValue("voiceModelSelection", value, {
                shouldDirty: true,
              });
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
                { shouldDirty: true },
              );
            }}
            onSelect={(confirmed) => {
              const parsed = imageGenModelSelectionSchema
                .nullable()
                .safeParse(confirmed);
              const value = parsed.success ? parsed.data : null;
              form.setValue("imageGenModelSelection", value, {
                shouldDirty: true,
              });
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
                { shouldDirty: true },
              );
            }}
            onSelect={(confirmed) => {
              const parsed = musicGenModelSelectionSchema
                .nullable()
                .safeParse(confirmed);
              const value = parsed.success ? parsed.data : null;
              form.setValue("musicGenModelSelection", value, {
                shouldDirty: true,
              });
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
                { shouldDirty: true },
              );
            }}
            onSelect={(confirmed) => {
              const parsed = videoGenModelSelectionSchema
                .nullable()
                .safeParse(confirmed);
              const value = parsed.success ? parsed.data : null;
              form.setValue("videoGenModelSelection", value, {
                shouldDirty: true,
              });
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
                { shouldDirty: true },
              );
            }}
            onSelect={(confirmed) => {
              const parsed = sttModelSelectionSchema
                .nullable()
                .safeParse(confirmed);
              const value = parsed.success ? parsed.data : null;
              form.setValue("sttModelSelection", value, {
                shouldDirty: true,
              });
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
                { shouldDirty: true },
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
                { shouldDirty: true },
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
                { shouldDirty: true },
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
                { shouldDirty: true },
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
                { shouldDirty: true },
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
                { shouldDirty: true },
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
              field={withValue(children.success, editResult?.success, null)}
            />

            <Div className="flex flex-col gap-4">
              {/* Skill Info Card with Editable Icon integrated */}
              {!isNoSkill && (
                <Div className="flex flex-col gap-3">
                  <Div className="flex items-start gap-4 p-6 rounded-xl border bg-card transition-colors">
                    {/* Editable Icon Field in icon position */}
                    <Div className="flex-shrink-0">
                      <IconFieldWidget
                        fieldName="icon"
                        field={{
                          ...children.icon,
                          label: undefined,
                          description: undefined,
                        }}
                      />
                    </Div>

                    {/* Skill Content */}
                    <Div className="flex-1 min-w-0 space-y-2">
                      <Div className="flex items-baseline gap-2 flex-wrap">
                        <Span className="text-lg font-semibold text-foreground">
                          {characterData?.name ? (
                            characterData.name
                          ) : (
                            <Skeleton className="h-6 w-48" />
                          )}
                        </Span>
                        <Span className="text-sm text-muted-foreground">
                          {characterData?.tagline ? (
                            characterData.tagline
                          ) : (
                            <Skeleton className="h-4 w-64" />
                          )}
                        </Span>
                      </Div>
                      <Div className="text-sm text-foreground/80">
                        {characterData?.description ? (
                          characterData.description
                        ) : (
                          <>
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                          </>
                        )}
                      </Div>
                    </Div>
                  </Div>
                </Div>
              )}

              {/* Variant Name */}
              {!isNoSkill && form && (
                <Div className="flex flex-col gap-1">
                  <Label className="text-xs font-medium text-muted-foreground">
                    {t("patch.customVariantName.label")}
                  </Label>
                  <Input
                    value={form.watch("customVariantName") ?? ""}
                    onChange={(e) =>
                      form.setValue(
                        "customVariantName",
                        e.target.value || null,
                        { shouldDirty: true },
                      )
                    }
                    placeholder={characterVariant?.displayName ?? ""}
                    className="h-8 text-sm"
                  />
                </Div>
              )}

              {/* Skill actions — View Skill + Use This + vote, one line when
                  there's room, wrapping on narrow widths. */}
              <Div className="flex flex-wrap items-center gap-2">
                {!isNoSkill && (
                  <Button
                    type="button"
                    variant="outline"
                    size="default"
                    onClick={handleViewSkill}
                    className="gap-2 flex-1 min-w-[8rem]"
                  >
                    <Settings className="h-4 w-4" />
                    {t("patch.viewSkillButton.label")}
                  </Button>
                )}

                <Button
                  type="button"
                  variant={isActiveFavorite ? "outline" : "default"}
                  size="default"
                  onClick={handleUseThisFavorite}
                  disabled={isActiveFavorite}
                  className="gap-2 flex-1 min-w-[8rem]"
                >
                  <CheckCircle className="h-4 w-4" />
                  {isActiveFavorite
                    ? t("patch.currentlyActiveButton.label")
                    : isNoSkill
                      ? t("patch.useThisModelButton.label")
                      : t("patch.useThisSkillButton.label")}
                </Button>

                {isVotableSkill && baseSkillId && (
                  <SkillVoteButtons
                    skillId={baseSkillId}
                    initialUserVote={characterData?.userVote ?? null}
                    initialVoteCount={characterData?.voteCount ?? null}
                  />
                )}
              </Div>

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
                        isNoSkill
                          ? undefined
                          : (favoriteCharacterModelSelection ??
                            characterModelSelection)
                      }
                      defaultModelSelection={platformChatDefault}
                      placeholder={t("patch.chatModel.placeholder")}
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
                      placeholder={t("patch.imageVisionModel.placeholder")}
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
                      placeholder={t("patch.videoVisionModel.placeholder")}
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
                      placeholder={t("patch.sttModel.placeholder")}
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
                      placeholder={t("patch.voice.placeholder")}
                      onClick={() => setActiveSelector("voice")}
                      locale={locale}
                      user={user}
                    />
                    <ClonedVoiceSelectionPicker
                      selection={voiceModelSelection}
                      onChange={(selection) =>
                        form?.setValue("voiceModelSelection", selection, {
                          shouldDirty: true,
                        })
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
                      placeholder={t("patch.audioVisionModel.placeholder")}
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
                      placeholder={t("patch.imageGenModel.placeholder")}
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
                      placeholder={t("patch.musicGenModel.placeholder")}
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
                      placeholder={t("patch.videoGenModel.placeholder")}
                      onClick={() => setActiveSelector("videoGen")}
                      locale={locale}
                      user={user}
                    />
                  </Div>
                </ModelGroup>
              )}

              {/* Context Memory Budget - per-slot override */}
              {form && (
                <CompactTriggerEdit
                  value={form.watch("compactTrigger") ?? null}
                  onChange={(v) =>
                    form.setValue("compactTrigger", v, { shouldDirty: true })
                  }
                  modelSelection={favoriteModelSelection ?? null}
                  characterModelSelection={
                    favoriteCharacterModelSelection ??
                    characterModelSelection ??
                    null
                  }
                  label={t("patch.slotOverride.label")}
                  user={user}
                  locale={locale}
                />
              )}

              {/* Tool configuration - per-slot override */}
              {form && (
                <ToolsConfigEdit
                  value={toolsValue}
                  onChange={handleToolsChange}
                  user={user}
                  logger={logger}
                  locale={locale}
                  label={t("patch.slotOverride.label")}
                  skillAvailableTools={characterData?.availableTools ?? null}
                  skillPinnedTools={characterData?.pinnedTools ?? null}
                />
              )}

              {/* Denied tools - block specific tools for this slot */}
              {form && (
                <DeniedToolsEdit
                  value={watchedDeniedTools}
                  onChange={handleDeniedToolsChange}
                  user={user}
                  logger={logger}
                  label={t("patch.deniedTools.label")}
                  description={t("patch.deniedTools.description")}
                  t={t}
                />
              )}

              {/* Prompt append - extra instructions for this slot */}
              {form && (
                <Div className="flex flex-col gap-2">
                  <Label className="text-sm font-medium">
                    {t("patch.promptAppend.label")}
                  </Label>
                  <Span className="text-xs text-muted-foreground">
                    {t("patch.promptAppend.description")}
                  </Span>
                  <Textarea
                    value={watchedPromptAppend ?? ""}
                    onChange={(e) => handlePromptAppendChange(e.target.value)}
                    placeholder={t("patch.promptAppend.placeholder")}
                    minRows={3}
                    maxRows={10}
                  />
                </Div>
              )}
            </Div>
          </>
        )}
      </Div>
    </Div>
  );
}

// ─── Denied Tools Edit ────────────────────────────────────────────────────────

function DeniedToolsEdit({
  value,
  onChange,
  user,
  logger,
  label,
  description,
  t,
}: {
  value: ToolEntry[] | null;
  onChange: (denied: ToolEntry[] | null) => void;
  user: ReturnType<typeof useWidgetUser>;
  logger: ReturnType<typeof useWidgetLogger>;
  t: ReturnType<typeof useWidgetTranslation>;
  label: string;
  description: string;
}): JSX.Element {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const helpEndpoint = useEndpoint(
    helpDefinitions,
    {
      read: {
        queryOptions: {
          staleTime: 5 * 60 * 1000,
          refetchOnWindowFocus: false,
        },
      },
    },
    logger,
    user,
  );

  const availableTools = useMemo(
    () => helpEndpoint.read?.data?.tools ?? [],
    [helpEndpoint.read?.data],
  );

  const deniedSet = useMemo(
    () => new Set((value ?? []).map((entry) => entry.toolId)),
    [value],
  );

  const filteredTools = useMemo(() => {
    if (!searchQuery) {
      return availableTools;
    }
    const q = searchQuery.toLowerCase();
    return availableTools.filter(
      (tool) =>
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.aliases?.some((a) => a.toLowerCase().includes(q)),
    );
  }, [availableTools, searchQuery]);

  const handleToggle = (toolId: string): void => {
    if (deniedSet.has(toolId)) {
      const next = (value ?? []).filter((entry) => entry.toolId !== toolId);
      onChange(next.length === 0 ? null : next);
    } else {
      onChange([...(value ?? []), { toolId, requiresConfirmation: false }]);
    }
  };

  const handleReset = (): void => {
    onChange(null);
  };

  const deniedCount = value?.length ?? 0;

  return (
    <Div className="rounded-xl border bg-card flex flex-col">
      <Div
        className="flex items-center gap-3 p-4 cursor-pointer hover:bg-accent/30 transition-colors rounded-xl"
        onClick={() => setIsExpanded((v) => !v)}
      >
        <X className="h-4 w-4 text-destructive flex-shrink-0" />
        <Div className="flex-1 flex flex-col gap-0.5">
          <Span className="text-sm font-semibold">{label}</Span>
          {!isExpanded && (
            <Span className="text-xs text-muted-foreground">{description}</Span>
          )}
        </Div>
        {deniedCount > 0 && (
          <Span className="text-xs text-destructive font-medium">
            {deniedCount} blocked
          </Span>
        )}
        {isExpanded ? (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        )}
      </Div>

      {isExpanded && (
        <Div className="border-t flex flex-col gap-3 p-4">
          <Div className="flex gap-2">
            <Input
              type="text"
              placeholder={t("patch.deniedTools.searchPlaceholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            {deniedCount > 0 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleReset}
              >
                {t("patch.deniedTools.clearAll")}
              </Button>
            )}
          </Div>

          <Div className="flex flex-col divide-y border rounded-lg overflow-y-auto max-h-[30dvh]">
            {filteredTools.length === 0 ? (
              <Div className="px-3 py-4 text-sm text-muted-foreground text-center">
                {t("patch.deniedTools.noToolsFound")}
              </Div>
            ) : (
              filteredTools.map((tool) => {
                const toolId = tool.id ?? "";
                const isDenied = deniedSet.has(toolId);
                return (
                  <Div
                    key={toolId}
                    className="flex items-center gap-3 px-3 py-2 hover:bg-accent/20 cursor-pointer transition-colors"
                    onClick={() => handleToggle(toolId)}
                  >
                    <Div className="flex-1 min-w-0">
                      <Span className="text-xs font-medium block truncate">
                        {tool.title || tool.aliases?.[0] || tool.id}
                      </Span>
                      <Span className="text-[10px] text-muted-foreground block truncate">
                        {tool.description}
                      </Span>
                    </Div>
                    {isDenied && (
                      <Span className="text-[10px] text-destructive font-medium shrink-0">
                        {t("patch.deniedTools.blocked")}
                      </Span>
                    )}
                  </Div>
                );
              })
            )}
          </Div>

          <Span className="text-[10px] text-muted-foreground">
            {t("patch.deniedTools.blockedNote")}
          </Span>
        </Div>
      )}
    </Div>
  );
}
/* eslint-enable i18n/no-literal-string */

/**
 * Save & Use Button Component
 * Saves the form and then activates the favorite
 */
function SaveAndUseButton({
  form,
  navigation,
  logger,
  locale,
  user,
  availability,
  isSubmitting,
  formFavoriteId,
  t,
}: {
  form: ReturnType<typeof useWidgetForm>;
  navigation: ReturnType<typeof useWidgetNavigation>;
  logger: ReturnType<typeof useWidgetLogger>;
  locale: ReturnType<typeof useWidgetLocale>;
  user: ReturnType<typeof useWidgetUser>;
  availability: AgentEnvAvailability;
  isSubmitting: boolean | undefined;
  /** The id the edit form was loaded with (fallback for inline renders). */
  formFavoriteId: string | undefined;
  t: ReturnType<typeof useWidgetTranslation<typeof definitionPatch.PATCH>>;
}): JSX.Element {
  const [isActivating, setIsActivating] = useState(false);

  const handleSaveAndUse = async (): Promise<void> => {
    if (!form) {
      return;
    }

    // Trigger form validation
    const isValid = await form.trigger();
    if (!isValid) {
      return;
    }

    // Submit the form
    await form.handleSubmit(async () => {
      // After successful save, activate the favorite
      setIsActivating(true);
      try {
        // Same fallback as "Use this": an inline render (EndpointsPage,
        // chat-side panel) has no navigation entry carrying the id.
        const favoriteId =
          navigation?.current?.params?.urlPathParams?.id || formFavoriteId;
        if (!favoriteId) {
          logger.error(
            "Cannot save and activate favorite - missing favorite ID",
            {
              hasNavigationEntry: navigation?.current !== null,
              formHasId: Boolean(formFavoriteId),
            },
          );
          return;
        }

        // Get the saved favorite data
        const favoriteData = form.getValues();
        if (!favoriteData) {
          return;
        }

        // Determine the model to use
        let modelId: ChatModelId | null = null;
        if (favoriteData.modelSelection) {
          const bestModel = getBestChatModelForFavorite(
            favoriteData.modelSelection,
            undefined,
            user,
            availability,
          );
          const parsed = chatManualModelSelectionSchema.safeParse({
            selectionType: ModelSelectionType.MANUAL,
            manualModelId: bestModel?.id,
          });
          modelId = parsed.success ? parsed.data.manualModelId : null;
        }

        // Activate this favorite
        await ChatSettingsRepositoryClient.selectFavorite({
          favoriteId,
          modelId,
          skillId: favoriteData.skillId || null,
          logger,
          locale,
          user,
        });

        // Pop navigation like the regular save button does
        const popCount = navigation?.current?.popNavigationOnSuccess ?? 0;
        for (let i = 0; i < popCount; i++) {
          navigation.pop();
        }
      } catch (error) {
        logger.error("Failed to activate favorite", {
          error: error instanceof Error ? error.message : String(error),
        });
      } finally {
        setIsActivating(false);
      }
    })();
  };

  return (
    <Button
      type="button"
      variant="default"
      size="default"
      className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
      onClick={handleSaveAndUse}
      disabled={isSubmitting || isActivating}
    >
      {isSubmitting || isActivating ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          {t("patch.saveAndUseButton.loadingText")}
        </>
      ) : (
        <>
          <Zap className="h-4 w-4" />
          {t("patch.saveAndUseButton.label")}
        </>
      )}
    </Button>
  );
}
