/**
 * Custom Widgets for Skill Edit and View
 */

"use client";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { Button, type ButtonMouseEvent } from "next-vibe/ui/components/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "next-vibe/ui/components/collapsible";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "next-vibe/ui/components/dialog";
import { Div } from "next-vibe/ui/components/div";
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "next-vibe/ui/components/form/form";
import { AlertCircle } from "next-vibe/ui/components/icons/AlertCircle";
import { AlertTriangle } from "next-vibe/ui/components/icons/AlertTriangle";
import { ArrowRight } from "next-vibe/ui/components/icons/ArrowRight";
import { Brain } from "next-vibe/ui/components/icons/Brain";
import { Check } from "next-vibe/ui/components/icons/Check";
import { CheckCircle2 } from "next-vibe/ui/components/icons/CheckCircle2";
import { ChevronDown } from "next-vibe/ui/components/icons/ChevronDown";
import { Copy } from "next-vibe/ui/components/icons/Copy";
import { DollarSign } from "next-vibe/ui/components/icons/DollarSign";
import { Download } from "next-vibe/ui/components/icons/Download";
import { ExternalLink } from "next-vibe/ui/components/icons/ExternalLink";
import { Eye } from "next-vibe/ui/components/icons/Eye";
import { Film } from "next-vibe/ui/components/icons/Film";
import { Loader2 } from "next-vibe/ui/components/icons/Loader2";
import { Maximize } from "next-vibe/ui/components/icons/Maximize";
import { Mic } from "next-vibe/ui/components/icons/Mic";
import { Minus } from "next-vibe/ui/components/icons/Minus";
import { Pencil } from "next-vibe/ui/components/icons/Pencil";
import { Plus } from "next-vibe/ui/components/icons/Plus";
import { Sparkles } from "next-vibe/ui/components/icons/Sparkles";
import { Star } from "next-vibe/ui/components/icons/Star";
import { ThumbsUp } from "next-vibe/ui/components/icons/ThumbsUp";
import { Trash2 } from "next-vibe/ui/components/icons/Trash2";
import { User } from "next-vibe/ui/components/icons/User";
import { Users } from "next-vibe/ui/components/icons/Users";
import { Volume2 } from "next-vibe/ui/components/icons/Volume2";
import { X } from "next-vibe/ui/components/icons/X";
import { Zap } from "next-vibe/ui/components/icons/Zap";
import { Image } from "next-vibe/ui/components/image";
import { Input } from "next-vibe/ui/components/input";
import { Link } from "next-vibe/ui/components/link";
import { Skeleton } from "next-vibe/ui/components/skeleton";
import { Span } from "next-vibe/ui/components/span";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "next-vibe/ui/components/tooltip";
import { copyToClipboard } from "next-vibe/ui/lib/clipboard";
import { openUrl } from "next-vibe/ui/lib/location";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import { withValue } from "next-vibe/unified-ui/_shared/field-helpers";
import {
  useWidgetContext,
  useWidgetForm,
  useWidgetLocale,
  useWidgetLogger,
  useWidgetNavigation,
  useWidgetTranslation,
  useWidgetUser,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { AlertWidget } from "next-vibe/unified-ui/widgets/display-only/alert/widget";
import { MarkdownWidget } from "next-vibe/unified-ui/widgets/display-only/markdown/widget";
import { BooleanFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/boolean-field/widget";
import { Icon } from "next-vibe/unified-ui/widgets/form-fields/icon-field/icon-component";
import { type IconKey } from "next-vibe/unified-ui/widgets/form-fields/icon-field/icons";
import { IconFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/icon-field/widget";
import { SelectFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/select-field/widget";
import { TextFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/text-field/widget";
import { TextareaFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/textarea-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { NavigateButtonWidget } from "next-vibe/unified-ui/widgets/interactive/navigate-button/widget";
import { SubmitButtonWidget } from "next-vibe/unified-ui/widgets/interactive/submit-button/widget";
import { useCallback, useMemo, useState } from "react";

import { LeadCaptureForm } from "@/lead-magnet/capture/widget";

import { DEFAULT_CHAT_MODEL_SELECTION } from "../../ai-stream/constants";
import {
  type ChatModelSelection,
  chatModelSelectionSchema,
  getBestChatModel,
} from "../../ai-stream/models";
import {
  audioVisionModelSelectionSchema,
  getBestAudioVisionModel,
  getBestImageVisionModel,
  getBestVideoVisionModel,
  imageVisionModelSelectionSchema,
  videoVisionModelSelectionSchema,
} from "../../ai-stream/vision-models";
import { CompactTriggerEdit } from "../../chat/settings/widget";
import { formatSkillId, parseSkillId } from "../../chat/slugify";
import { resolveMediaSrc } from "../../chat/storage/media-src";
import type { AgentEnvAvailability } from "../../env-availability";
import { useProviderAvailability } from "../../env-availability-store";
import {
  getBestImageGenModel,
  imageGenModelSelectionSchema,
} from "../../image-generation/models";
import { type AnyModelOptionWithVision } from "../../models/all-models";
import { modelProviders } from "../../models/models";
import { ModelCreditDisplay } from "../../models/widget/model-credit-display";
import {
  ModelSelector,
  ModelSelectorTrigger,
} from "../../models/widget/model-selector";
import {
  getBestMusicGenModel,
  musicGenModelSelectionSchema,
} from "../../music-generation/models";
import {
  getBestSttModel,
  sttModelSelectionSchema,
} from "../../speech-to-text/models";
import {
  getBestTtsModel,
  ttsModelOptions,
  voiceModelSelectionSchema,
} from "../../text-to-speech/models";
import { keepClonedVoice } from "../../text-to-speech/voices/selection";
import { ClonedVoiceSelectionPicker } from "../../text-to-speech/voices/widget";
import {
  ToolsConfigEdit,
  type ToolsConfigValue,
} from "../../tools/widget/tools-config-widget";
import {
  getBestVideoGenModel,
  videoGenModelSelectionSchema,
} from "../../video-generation/models";
import type { SkillVariantData } from "../db";
import {
  ModelSelectionType,
  SkillOwnershipType,
  type SkillOwnershipTypeValue,
} from "../enum";
import {
  type SkillDataForFavorite,
  useAddToFavorites,
  useFavoriteCreate,
} from "../favorites/create/hooks";
import type { FavoriteCard } from "../favorites/definition";
import { useChatFavorites } from "../favorites/hooks/hooks";
import { scopedTranslation as skillImportTranslation } from "../import/i18n";
import { pickSkillVariant } from "../pick-variant";
import type {
  default as definitionGet,
  default as definitionPatch,
  SkillGetResponseOutput,
} from "./definition";
import { scopedTranslation as skillExportTranslation } from "./export/i18n";
import { useSkill } from "./hooks";
import { ShareSkillDialog } from "./share-skill";
import {
  useVariantPlatformDefaults,
  type VariantPlatformDefaults,
} from "./variant-platform-defaults";

/**
 * Props for PATCH custom widget
 */
interface PatchWidgetProps {
  field: (typeof definitionPatch.PATCH)["fields"];
}

/**
 * Props for GET custom widget
 */
interface GetWidgetProps {
  field: (typeof definitionGet.GET)["fields"];
}

/**
 * Inline error display for model selection fields (mirrors form field error pattern).
 */
function ModelFieldError({
  error,
}: {
  error: string | undefined;
}): React.JSX.Element | null {
  if (!error) {
    return null;
  }
  return (
    <Div className="text-sm text-red-600 dark:text-red-400 flex items-center gap-2 mt-1">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
      <Span className="text-xs">{error}</Span>
    </Div>
  );
}

/**
 * Custom container widget for skill editing
 */
export function SkillEditContainer({
  field,
}: PatchWidgetProps): React.JSX.Element {
  const children = field.children;
  const navigation = useWidgetNavigation();
  const locale = useWidgetLocale();
  const user = useWidgetUser();
  const logger = useWidgetLogger();
  const t = useWidgetTranslation<typeof definitionPatch.PATCH>();
  const form = useWidgetForm<typeof definitionPatch.PATCH>();
  const editResult = useWidgetValue<typeof definitionPatch.PATCH>();
  const skillId = form.watch("id");
  const skillHook = useSkill(skillId, user, logger);
  const skillOwnership = skillHook.read?.data?.skillOwnership;

  const availability = useProviderAvailability();

  // Stable props
  const emptyField = useMemo(() => ({}), []);

  // Variant management
  const platformDefaults = useVariantPlatformDefaults(user, availability);
  const watchedVariants = form.watch("variants");
  const localVariants: SkillVariantData[] = useMemo(() => {
    if (watchedVariants && watchedVariants.length > 0) {
      return watchedVariants;
    }
    // Fallback: synthesize a single default variant
    return [
      {
        id: "default",
        isDefault: true,
        modelSelection: DEFAULT_CHAT_MODEL_SELECTION,
      },
    ];
  }, [watchedVariants]);

  const handleVariantsChange = useCallback(
    (newVariants: SkillVariantData[]): void => {
      form.setValue("variants", newVariants, { shouldDirty: true });
    },
    [form],
  );

  const watchedAllowedTools = form.watch("availableTools") ?? null;
  const watchedPinnedTools = form.watch("pinnedTools") ?? null;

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

  const handleDelete = async (): Promise<void> => {
    const skillIdToDelete = form.getValues("id");
    if (!skillIdToDelete) {
      return;
    }

    const deleteDefinition = await import("./definition");
    navigation.push(deleteDefinition.default.DELETE, {
      urlPathParams: { id: skillIdToDelete },
      renderInModal: true,
      popNavigationOnSuccess: 2,
    });
  };

  return (
    <Div className="flex flex-col gap-0">
      {/* Top Actions: Back, Delete, Submit */}
      <Div className="flex flex-row gap-2 px-4 pt-4 pb-4">
        <NavigateButtonWidget field={children.backButton} />

        {/* Delete Button - only show if user owns the skill */}
        {skillOwnership === SkillOwnershipType.USER && (
          <Button
            type="button"
            variant="destructive"
            size="icon"
            onClick={handleDelete}
            className="ml-auto"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}

        {/* Submit Button */}
        <SubmitButtonWidget<typeof definitionPatch.PATCH>
          field={{
            ...children.submitButton,
            className:
              skillOwnership !== SkillOwnershipType.USER
                ? "ml-auto"
                : undefined,
          }}
        />
      </Div>

      {/* Scrollable Form Container */}
      <Div className="group overflow-y-auto max-h-[min(800px,calc(100dvh-180px))] px-4 pb-4">
        {/* Form Alert */}
        <FormAlertWidget field={emptyField} />

        {/* Success message (response only) */}
        <AlertWidget
          fieldName="success"
          field={withValue(children.success, editResult?.success, null)}
        />

        <Div className="flex flex-col gap-4">
          {/* Skill Info Card */}
          <IconFieldWidget fieldName="icon" field={children.icon} />
          <TextFieldWidget fieldName="name" field={children.name} />
          <TextFieldWidget fieldName="tagline" field={children.tagline} />
          <TextFieldWidget
            fieldName="description"
            field={children.description}
          />

          {/* Additional Fields */}
          <SelectFieldWidget fieldName="category" field={children.category} />
          <BooleanFieldWidget fieldName="isPublic" field={children.isPublic} />
          {/* voiceModelSelection, imageGenModelSelection, musicGenModelSelection are JSONB fields managed via ModelSelector, not rendered as text inputs */}
          <TextareaFieldWidget
            fieldName="systemPrompt"
            field={children.systemPrompt}
          />

          {/* ── VARIANTS ── */}
          <FormField
            control={form.control}
            name="variants"
            render={({ fieldState }) => (
              <FormItem className="flex flex-col gap-2">
                <Span className="text-sm font-semibold">
                  {t("patch.variants.label")}
                </Span>
                <FormControl>
                  <VariantList
                    variants={localVariants}
                    onChange={handleVariantsChange}
                    platformDefaults={platformDefaults}
                    locale={locale}
                    user={user}
                    availability={availability}
                    t={t}
                  />
                </FormControl>
                {fieldState.error && (
                  <Div className="flex items-center gap-2 mt-1">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0 text-destructive" />
                    <FormMessage t={t} />
                  </Div>
                )}
              </FormItem>
            )}
          />

          {/* Context Memory Budget */}
          <FormField
            control={form.control}
            name="compactTrigger"
            render={({ fieldState }) => (
              <FormItem>
                <FormControl>
                  <CompactTriggerEdit
                    value={form.watch("compactTrigger") ?? null}
                    onChange={(v) =>
                      form.setValue("compactTrigger", v, { shouldDirty: true })
                    }
                    modelSelection={
                      localVariants.find((v) => v.isDefault)?.modelSelection ??
                      null
                    }
                    user={user}
                    locale={locale}
                  />
                </FormControl>
                {fieldState.error && (
                  <Div className="flex items-center gap-2 mt-1">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0 text-destructive" />
                    <FormMessage t={t} />
                  </Div>
                )}
              </FormItem>
            )}
          />

          {/* Tool configuration - per-skill override */}
          <FormField
            control={form.control}
            name="availableTools"
            render={({ fieldState }) => (
              <FormItem>
                <FormControl>
                  <ToolsConfigEdit
                    value={toolsValue}
                    onChange={handleToolsChange}
                    user={user}
                    logger={logger}
                    locale={locale}
                  />
                </FormControl>
                {fieldState.error && (
                  <Div className="flex items-center gap-2 mt-1">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0 text-destructive" />
                    <FormMessage t={t} />
                  </Div>
                )}
              </FormItem>
            )}
          />
        </Div>
      </Div>
    </Div>
  );
}

/** Compact read-only model card - slot label + provider icon + model name + credit cost */
function ModelCard({
  model,
  slot,
  locale,
  nameClassName,
}: {
  model: AnyModelOptionWithVision;
  slot: string;
  locale: CountryLanguage;
  nameClassName?: string;
}): React.JSX.Element {
  const provider = modelProviders[model.provider];
  const providerIcon = provider?.icon as IconKey | undefined;

  return (
    <Div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 12px",
        borderRadius: 10,
        border: "1px solid rgba(255,255,255,0.07)",
        background: "rgba(255,255,255,0.03)",
        minWidth: 0,
      }}
    >
      <Span style={{ flexShrink: 0, opacity: 0.6 }}>
        {providerIcon ? (
          <Icon icon={providerIcon} className="w-5 h-5" />
        ) : (
          <Sparkles className="w-5 h-5" />
        )}
      </Span>
      <Div style={{ flex: 1, minWidth: 0 }}>
        <Span
          style={{
            display: "block",
            fontSize: 10,
            fontWeight: 700,
            opacity: 0.4,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            lineHeight: 1.2,
            marginBottom: 2,
          }}
        >
          {slot}
        </Span>
        <Span
          className={`block text-[13px] font-semibold leading-snug overflow-hidden text-ellipsis whitespace-nowrap${nameClassName ? ` ${nameClassName}` : ""}`}
        >
          {model.name}
        </Span>
        <Div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            lineHeight: 1.3,
          }}
        >
          <Span style={{ fontSize: 11, opacity: 0.45, flexShrink: 0 }}>
            {provider?.name ?? model.provider}
          </Span>
          <Span
            aria-hidden
            style={{
              fontSize: 11,
              opacity: 0.25,
              flexShrink: 0,
              lineHeight: 1,
            }}
          >
            {
              // oxlint-disable-next-line i18n/no-literal-string
              "·"
            }
          </Span>
          <ModelCreditDisplay
            modelId={model.id}
            variant="text"
            className="text-[11px] opacity-45 leading-none"
            locale={locale}
          />
        </Div>
      </Div>
    </Div>
  );
}

/** Group of ModelCards/selectors with icon heading and responsive grid */
export function ModelGroup({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <Div className="flex flex-col gap-2">
      <Div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          opacity: 0.45,
        }}
      >
        <Span style={{ display: "flex", alignItems: "center" }}>{icon}</Span>
        <Span
          style={{
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          {label}
        </Span>
      </Div>
      <Div
        style={{
          display: "grid",
          gap: 8,
          gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
        }}
      >
        {children}
      </Div>
    </Div>
  );
}

export function SkillViewContainer({
  field,
}: GetWidgetProps): React.JSX.Element {
  const children = field.children;
  const [systemPromptOpen, setSystemPromptOpen] = useState(false);
  const [promptModalOpen, setPromptModalOpen] = useState(false);
  const [promptCopied, setPromptCopied] = useState(false);
  const navigation = useWidgetNavigation();
  const context = useWidgetContext();
  const { logger, user } = context;
  const locale = useWidgetLocale();
  const { t: tExport } = skillExportTranslation.scopedT(locale);
  const availability = useProviderAvailability();
  const viewDefaults = useVariantPlatformDefaults(user, availability);
  const t = useWidgetTranslation<typeof definitionGet.GET>();
  const skillData = useWidgetValue<typeof definitionGet.GET>();
  const variants = skillData?.variants;
  const skillOwnership = skillData?.skillOwnership;
  const form = useWidgetForm<typeof definitionGet.GET>();
  const skillId =
    (navigation?.current?.params?.urlPathParams?.id as string | undefined) ??
    (form?.getValues?.("id") as string | undefined) ??
    undefined;

  // Check if skill is in favorites by fetching favorites list
  const { favorites } = useChatFavorites(logger, {
    activeFavoriteId: null,
  });

  const handleDelete = async (): Promise<void> => {
    if (!skillId) {
      return;
    }

    const deleteDefinition = await import("./definition");
    navigation.push(deleteDefinition.default.DELETE, {
      urlPathParams: { id: skillId },
      renderInModal: true,
      popNavigationOnSuccess: 2,
    });
  };

  const isOwner = skillOwnership === SkillOwnershipType.USER;
  const isDefault = skillOwnership === SkillOwnershipType.SYSTEM;
  const isLoading = !skillData;

  const handleVote = useCallback(async (): Promise<void> => {
    if (!skillId) {
      return;
    }
    const voteDef = await import("./vote/definition");
    navigation.push(voteDef.default.POST, {
      urlPathParams: { id: skillId },
      renderInModal: true,
    });
  }, [skillId, navigation]);

  const handleExport = useCallback(async (): Promise<void> => {
    if (!skillId) {
      return;
    }
    const exportDef = await import("./export/definition");
    navigation.push(exportDef.default.GET, {
      urlPathParams: { id: skillId },
      renderInModal: true,
    });
  }, [skillId, navigation]);

  const handleReport = useCallback(async (): Promise<void> => {
    if (!skillId) {
      return;
    }
    const reportDef = await import("./report/definition");
    navigation.push(reportDef.default.POST, {
      urlPathParams: { id: skillId },
      renderInModal: true,
    });
  }, [skillId, navigation]);

  const handleOpenEdit = useCallback(async (): Promise<void> => {
    if (!skillId) {
      return;
    }
    const patchDef = await import("./definition");
    navigation.push(patchDef.default.PATCH, {
      urlPathParams: { id: skillId },
      popNavigationOnSuccess: 1,
      prefillFromGet: true,
      getEndpoint: patchDef.default.GET,
    });
  }, [skillId, navigation]);

  const handleCopyPrompt = useCallback((): void => {
    const prompt = skillData?.systemPrompt;
    if (!prompt) {
      return;
    }
    void copyToClipboard(prompt, logger).then((copiedOk) => {
      if (!copiedOk) {
        logger.warn("Clipboard write failed", {
          component: "SkillDetailWidget",
          operation: "copySystemPrompt",
          skillId,
          textLength: prompt.length,
          isSecureContext: globalThis.isSecureContext,
        });
      }
      setPromptCopied(true);
      setTimeout(() => setPromptCopied(false), 2000);
      return undefined;
    });
  }, [skillData?.systemPrompt, skillId, logger]);

  // System prompt collapsible section (shared across modes)
  const SystemPromptSection = (
    <>
      {(skillData?.systemPrompt || !skillData) && (
        <>
          <Dialog open={promptModalOpen} onOpenChange={setPromptModalOpen}>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center justify-between gap-3 pr-8">
                  <Span>{t("get.systemPrompt.label")}</Span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopyPrompt}
                    className="shrink-0"
                  >
                    {promptCopied ? (
                      <>
                        <Check className="h-3 w-3 mr-1" />
                        {t("get.systemPrompt.copied")}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 mr-1" />
                        {t("get.systemPrompt.copy")}
                      </>
                    )}
                  </Button>
                </DialogTitle>
                <DialogDescription className="sr-only">
                  {t("get.systemPrompt.view")}
                </DialogDescription>
              </DialogHeader>
              <Div className="mt-2">
                <MarkdownWidget
                  fieldName="systemPrompt"
                  field={withValue(
                    children.systemPrompt,
                    skillData?.systemPrompt,
                    null,
                  )}
                />
              </Div>
            </DialogContent>
          </Dialog>
          <Collapsible
            open={systemPromptOpen}
            onOpenChange={setSystemPromptOpen}
          >
            <Div className="rounded-lg border">
              <Div className="flex items-center gap-2 p-4">
                <CollapsibleTrigger asChild>
                  <Div className="flex-1 flex items-center justify-between cursor-pointer hover:text-foreground transition-colors">
                    <Div className="text-base font-bold">
                      {t("get.systemPrompt.label")}
                    </Div>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform",
                        systemPromptOpen && "rotate-180",
                      )}
                    />
                  </Div>
                </CollapsibleTrigger>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCopyPrompt}
                  title={t("get.systemPrompt.copy")}
                  className="shrink-0 h-7 w-7 p-0"
                >
                  {promptCopied ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setPromptModalOpen(true)}
                  title={t("get.systemPrompt.view")}
                  className="shrink-0 h-7 w-7 p-0"
                >
                  <Maximize className="h-3.5 w-3.5" />
                </Button>
              </Div>
              <CollapsibleContent>
                <Div className="px-4 pb-4">
                  <MarkdownWidget
                    fieldName="systemPrompt"
                    field={withValue(
                      children.systemPrompt,
                      skillData?.systemPrompt,
                      null,
                    )}
                  />
                </Div>
              </CollapsibleContent>
            </Div>
          </Collapsible>
        </>
      )}
    </>
  );

  // Variants to render - memoized so array identity is stable
  const variantsToRender = useMemo(() => variants ?? [], [variants]);

  const skillInternalId = skillData?.internalId;
  const skillReferenceIdsForFav = useMemo(
    () =>
      skillInternalId ? [skillId ?? "", skillInternalId] : [skillId ?? ""],
    [skillId, skillInternalId],
  );
  const allFavorited =
    skillId !== undefined &&
    variantsToRender.length > 0 &&
    variantsToRender.every((v) =>
      favorites.some(
        (fav) =>
          skillReferenceIdsForFav.includes(parseSkillId(fav.skillId).skillId) &&
          parseSkillId(fav.skillId).variantId === v.id,
      ),
    );

  const [isAddingAll, setIsAddingAll] = useState(false);
  const { addFavorite } = useFavoriteCreate(user, logger);

  const handleAddAllToFavorites = useCallback(async (): Promise<void> => {
    if (!skillId) {
      return;
    }
    setIsAddingAll(true);
    try {
      for (const v of variantsToRender) {
        const alreadyFaved = favorites.some(
          (fav) =>
            skillReferenceIdsForFav.includes(
              parseSkillId(fav.skillId).skillId,
            ) && parseSkillId(fav.skillId).variantId === v.id,
        );
        if (alreadyFaved) {
          continue;
        }
        await addFavorite({
          skillId: formatSkillId(skillId, v.id),
          icon: skillData?.icon ?? undefined,
          modelSelection: v.modelSelection,

          imageVisionModelSelection: v.imageVisionModelSelection,
          videoVisionModelSelection: v.videoVisionModelSelection,
          audioVisionModelSelection: v.audioVisionModelSelection,
        });
      }
    } finally {
      setIsAddingAll(false);
    }
  }, [
    skillId,
    variantsToRender,
    favorites,
    skillReferenceIdsForFav,
    skillData,
    addFavorite,
  ]);

  const creator = skillData?.creatorProfile ?? null;
  const accent = creator?.creatorAccentColor ?? "#8b5cf6";

  // ── PANEL MODE ────────────────────────────────
  return (
    <Div className="flex flex-col gap-0">
      <Div className="flex flex-row gap-2 px-4 pt-4 pb-2 items-center">
        <NavigateButtonWidget field={children.backButton} />
        <Div className="flex-1" />
        {skillId && (
          <Link
            href={`/${locale}/skill/${skillId}`}
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 w-10"
            title={t("get.openFullPage")}
          >
            <Maximize className="h-4 w-4" />
          </Link>
        )}
      </Div>

      <Div className="group flex flex-col">
        {/* ── HERO ── */}
        <Div
          style={{
            position: "relative",
            textAlign: "center",
            padding: "20px 24px 28px",
            overflow: "hidden",
            background: `radial-gradient(ellipse 70% 60% at 50% 40%, ${accent}18 0%, transparent 70%)`,
          }}
        >
          {/* creator row - above skill identity */}
          {creator && <CreatorRow creator={creator} />}

          {/* icon */}
          <Div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: creator ? 20 : 4,
              marginBottom: 16,
            }}
          >
            <Span
              style={{
                width: 72,
                height: 72,
                borderRadius: 20,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                background: `linear-gradient(135deg, ${accent}28, ${accent}0a)`,
                border: `1px solid ${accent}30`,
                boxShadow: `0 0 40px ${accent}20`,
              }}
            >
              {skillData?.importedFrom?.avatarUrl ? (
                <ImportedAvatar
                  src={skillData.importedFrom.avatarUrl}
                  alt={skillData.name ?? ""}
                />
              ) : skillData?.icon ? (
                <Span style={{ color: `${accent}cc` }}>
                  <Icon icon={skillData.icon as IconKey} className="w-9 h-9" />
                </Span>
              ) : (
                <Skeleton className="w-9 h-9 rounded-full" />
              )}
            </Span>
          </Div>

          {/* name */}
          {skillData?.name ? (
            <Span className="mb-2.5 block text-[clamp(32px,8vw,52px)] font-extrabold leading-[0.95] tracking-tight text-foreground">
              {skillData.name}
            </Span>
          ) : (
            <Skeleton className="h-12 w-48 mx-auto mb-3" />
          )}

          {/* tagline */}
          {skillData?.tagline ? (
            <Span
              style={{
                display: "block",
                fontSize: 14,
                opacity: 0.7,
                lineHeight: 1.5,
                marginBottom: skillData.description ? 16 : 4,
              }}
            >
              {skillData.tagline}
            </Span>
          ) : (
            <Skeleton className="h-4 w-40 mx-auto mb-2" />
          )}

          {/* credit for imported characters */}
          {skillData?.importedFrom && (
            <Div style={{ marginBottom: 12 }}>
              <ImportedFromCredit importedFrom={skillData.importedFrom} />
            </Div>
          )}

          {/* description */}
          {skillData?.description && (
            <Span
              style={{
                display: "block",
                fontSize: 13,
                opacity: 0.55,
                lineHeight: 1.6,
                maxWidth: 480,
                margin: "0 auto",
                textAlign: "center",
              }}
            >
              {skillData.description}
            </Span>
          )}
        </Div>

        {/* ── VARIANTS (with per-variant actions + model details) ── */}
        <Div className="px-4 pb-4 flex flex-col gap-4">
          {!isLoading && variantsToRender.length > 0 && (
            <Div className="flex flex-col gap-2">
              {/* Header row: variants label + add-all + delete + edit */}
              <Div className="@container flex flex-wrap items-center gap-x-2 gap-y-1">
                {variantsToRender.length > 1 && (
                  <Div className="shrink-0 whitespace-nowrap text-sm font-semibold opacity-60">
                    {t("get.variants.title")}
                  </Div>
                )}
                <Div className="ml-auto flex min-w-0 max-w-full flex-wrap items-center justify-end gap-1">
                  {!allFavorited && (
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="gap-1.5 h-7 text-xs text-muted-foreground hover:text-foreground"
                            onClick={handleAddAllToFavorites}
                            disabled={isAddingAll}
                          >
                            {isAddingAll ? (
                              <Loader2 className="h-3 w-3 animate-spin" />
                            ) : (
                              <Zap className="h-3 w-3" />
                            )}
                            <Span className="hidden @sm:inline">
                              {t("get.addAllToFavorites")}
                            </Span>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <Span>
                            {variantsToRender
                              .map((v) => v.displayName ?? v.id)
                              .join(", ")}
                          </Span>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  )}
                  {skillId && (
                    <ShareEarnButton
                      skillId={skillId}
                      skillName={skillData?.name ?? null}
                      locale={locale}
                      t={t}
                      className="h-7 border-0 px-2 text-xs"
                    />
                  )}
                  {skillId && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-7 px-1.5 @xl:px-2 @xl:gap-1 text-xs text-muted-foreground hover:text-foreground"
                      onClick={handleExport}
                      title={tExport("get.title")}
                    >
                      <Download className="h-3 w-3" />
                      <Span className="hidden @xl:inline">
                        {tExport("get.titleShort")}
                      </Span>
                    </Button>
                  )}
                  {isOwner && skillId && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-7 px-1.5 @xl:px-2 @xl:gap-1 text-xs text-destructive hover:bg-destructive/10"
                      onClick={handleDelete}
                    >
                      <Trash2 className="h-3 w-3" />
                      <Span className="hidden @xl:inline">
                        {t("get.delete")}
                      </Span>
                    </Button>
                  )}
                  {isOwner && skillId ? (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-7 px-1.5 @xl:px-2 @xl:gap-1 text-xs text-muted-foreground hover:text-foreground"
                      onClick={handleOpenEdit}
                    >
                      <Pencil className="h-3 w-3" />
                      <Span className="hidden @xl:inline">{t("get.edit")}</Span>
                    </Button>
                  ) : skillId ? (
                    <EditSkillButton
                      skillId={skillId}
                      navigation={navigation}
                      t={t}
                      isOwner={false}
                      variant="ghost"
                      size="sm"
                      className="h-7 px-1.5 @xl:px-2"
                      labelClassName="hidden @xl:inline"
                    />
                  ) : null}
                  {!isDefault && skillId && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-7 px-1.5 @xl:px-2 @xl:gap-1 text-xs text-muted-foreground hover:text-foreground"
                      onClick={handleVote}
                    >
                      <ThumbsUp className="h-3 w-3" />
                      <Span className="hidden @xl:inline">{t("get.vote")}</Span>
                    </Button>
                  )}
                  {!isDefault && skillId && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-7 px-1.5 @xl:px-2 @xl:gap-1 text-xs text-muted-foreground hover:text-destructive"
                      onClick={handleReport}
                    >
                      <AlertTriangle className="h-3 w-3" />
                      <Span className="hidden @xl:inline">
                        {t("get.report")}
                      </Span>
                    </Button>
                  )}
                </Div>
              </Div>

              {variantsToRender.map((v) => (
                <VariantCard
                  key={v.id}
                  variant={v}
                  skillId={skillId ?? ""}
                  skillData={skillData}
                  isDefault={v.isDefault ?? false}
                  logger={logger}
                  user={user}
                  locale={locale}
                  favorites={favorites}
                  t={t}
                  viewDefaults={viewDefaults}
                  isOwner={isOwner}
                  onEdit={handleOpenEdit}
                  defaultExpanded={false}
                  availability={availability}
                />
              ))}

              {/* Owner: Add Variant - styled like a variant card */}
              {isOwner && skillId && (
                <Div
                  className="rounded-lg border border-dashed border-muted-foreground/30 overflow-hidden transition-colors hover:border-primary/40 hover:bg-muted/20 cursor-pointer"
                  onClick={async () => {
                    const patchDef = await import("./definition");
                    navigation.push(patchDef.default.PATCH, {
                      urlPathParams: { id: skillId },
                      popNavigationOnSuccess: 1,
                      prefillFromGet: true,
                      getEndpoint: patchDef.default.GET,
                    });
                  }}
                >
                  <Div className="flex items-center gap-2 px-3 py-2.5">
                    <Plus className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <Div className="flex-1 min-w-0">
                      <Span className="text-sm text-muted-foreground">
                        {t("get.addVariant")}
                      </Span>
                      <Span className="text-xs text-muted-foreground/60 ml-2">
                        {t("get.addVariantHint")}
                      </Span>
                    </Div>
                  </Div>
                </Div>
              )}
            </Div>
          )}

          {/* ── SYSTEM PROMPT ── */}
          <Div className="flex flex-col gap-4">{SystemPromptSection}</Div>

          {/* ── LEAD CAPTURE (if creator has active config) ── */}
          {creator?.leadMagnetActive && skillId && (
            <LeadCaptureForm
              skillId={skillId}
              headline={creator.leadMagnetHeadline}
              buttonText={creator.leadMagnetButtonText}
            />
          )}
        </Div>
      </Div>
    </Div>
  );
}

/**
 * Expandable variant card - shows variant name + chat model summary in collapsed state.
 * On expand: per-variant model groups (brain, eyes, ears & voice, media) + action buttons.
 */
function VariantCard({
  variant,
  skillId,
  skillData,
  isDefault,
  logger,
  user,
  locale,
  favorites,
  t,
  viewDefaults,
  isOwner,
  onEdit,
  defaultExpanded,
  availability,
}: {
  variant: SkillVariantData;
  skillId: string;
  skillData: SkillGetResponseOutput | null | undefined;
  isDefault: boolean;
  logger: ReturnType<typeof useWidgetContext>["logger"];
  user: ReturnType<typeof useWidgetContext>["user"];
  locale: CountryLanguage;
  favorites: FavoriteCard[];
  t: ReturnType<typeof useWidgetTranslation>;
  viewDefaults: VariantPlatformDefaults;
  isOwner: boolean;
  onEdit: () => void;
  defaultExpanded: boolean;
  availability: AgentEnvAvailability;
}): React.JSX.Element {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const skillDefaults = pickSkillVariant(skillData?.variants, null);

  // Resolve all models for THIS variant (with skill-level + platform fallbacks)
  const resolved = useMemo(() => {
    const chatSel = variant.modelSelection ?? viewDefaults.chat ?? null;
    const ttsSel =
      variant.voiceModelSelection ??
      skillDefaults?.voiceModelSelection ??
      viewDefaults.tts ??
      null;
    const sttSel =
      variant.sttModelSelection ??
      skillDefaults?.sttModelSelection ??
      viewDefaults.stt ??
      null;
    const imageVisionSel =
      variant.imageVisionModelSelection ?? viewDefaults.imageVision ?? null;
    const videoVisionSel =
      variant.videoVisionModelSelection ?? viewDefaults.videoVision ?? null;
    const audioVisionSel =
      variant.audioVisionModelSelection ?? viewDefaults.audioVision ?? null;
    const imageGenSel =
      variant.imageGenModelSelection ??
      skillDefaults?.imageGenModelSelection ??
      viewDefaults.imageGen ??
      null;
    const musicGenSel =
      variant.musicGenModelSelection ??
      skillDefaults?.musicGenModelSelection ??
      viewDefaults.musicGen ??
      null;
    const videoGenSel =
      variant.videoGenModelSelection ??
      skillDefaults?.videoGenModelSelection ??
      viewDefaults.videoGen ??
      null;
    return {
      chat: chatSel ? getBestChatModel(chatSel, user, availability) : null,
      tts: ttsSel ? getBestTtsModel(ttsSel, user, availability) : null,
      stt: sttSel ? getBestSttModel(sttSel, user, availability) : null,
      imageVision: imageVisionSel
        ? getBestImageVisionModel(imageVisionSel, user, availability)
        : null,
      videoVision: videoVisionSel
        ? getBestVideoVisionModel(videoVisionSel, user, availability)
        : null,
      audioVision: audioVisionSel
        ? getBestAudioVisionModel(audioVisionSel, user, availability)
        : null,
      imageGen: imageGenSel
        ? getBestImageGenModel(imageGenSel, user, availability)
        : null,
      musicGen: musicGenSel
        ? getBestMusicGenModel(musicGenSel, user, availability)
        : null,
      videoGen: videoGenSel
        ? getBestVideoGenModel(videoGenSel, user, availability)
        : null,
    };
  }, [variant, skillDefaults, viewDefaults, user, availability]);

  const provider = resolved.chat
    ? modelProviders[resolved.chat.provider]
    : null;
  const skillReferenceIds = skillData?.internalId
    ? [skillId, skillData.internalId]
    : [skillId];

  // Check if this specific variant is already in favorites
  const matchingFav = favorites.find(
    (fav) =>
      skillReferenceIds.includes(parseSkillId(fav.skillId).skillId) &&
      parseSkillId(fav.skillId).variantId === variant.id,
  );
  const isFavorited = matchingFav !== undefined;
  const isActive = matchingFav?.activeBadge === "active";

  const charData: SkillDataForFavorite | undefined = skillData
    ? {
        id: skillId,
        icon: skillData.icon ?? null,
        name: skillData.name ?? null,
        tagline: skillData.tagline ?? null,
        description: skillData.description ?? null,
        voiceModelSelection: variant.voiceModelSelection ?? null,
        modelSelection: variant.modelSelection ?? null,
      }
    : undefined;

  const { addToFavorites, isLoading } = useAddToFavorites({
    skillId: formatSkillId(skillId, variant.id),
    logger,
    user,
    locale,
    characterData: charData,
  });

  const [isActivating, setIsActivating] = useState(false);
  const handleUseNow = useCallback((): void => {
    void (async (): Promise<void> => {
      if (!matchingFav || !user) {
        return;
      }
      setIsActivating(true);
      const { ChatSettingsRepositoryClient } =
        await import("../../chat/settings/repository-client");
      await ChatSettingsRepositoryClient.selectFavorite({
        favoriteId: matchingFav.id,
        modelId: resolved.chat?.id ?? null,
        skillId,
        logger,
        locale,
        user,
      });
      setIsActivating(false);
    })();
  }, [matchingFav, user, resolved.chat, skillId, logger, locale]);

  const handleGoToChat = useCallback((): void => {
    openUrl(`/${locale}/threads`);
  }, [locale]);

  // displayName is pre-resolved server-side (system skills) or set by the user (custom skills)
  const variantDisplayName = variant.displayName ?? variant.id;

  return (
    <Div
      className={cn(
        "overflow-hidden rounded-xl border bg-card transition-colors",
        isActive
          ? "border-primary/50 ring-1 ring-primary/30"
          : isDefault
            ? "border-primary/30"
            : "border-border",
      )}
    >
      {/* Header - always visible, click to expand. Two lines so names never get crushed. */}
      <Div
        className="flex cursor-pointer items-start gap-2.5 px-3 py-2.5 transition-colors hover:bg-accent/40"
        onClick={() => setExpanded((p) => !p)}
      >
        <ChevronDown
          className={cn(
            "mt-1 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform",
            expanded && "rotate-180",
          )}
        />

        <Div className="flex min-w-0 flex-1 flex-col gap-0.5">
          {/* Line 1: variant name + default badge */}
          <Div className="flex min-w-0 items-center gap-2">
            <Span className="truncate text-sm font-semibold">
              {variantDisplayName}
            </Span>
            {isDefault && (
              <Span className="shrink-0 rounded-full bg-primary/10 px-1.5 py-0.5 text-[11px] font-medium text-primary">
                {t("patch.variants.defaultBadge")}
              </Span>
            )}
          </Div>
          {/* Line 2: model · provider · cost - wraps instead of truncating to nothing */}
          {resolved.chat && (
            <Div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-muted-foreground">
              <Span className="inline-flex min-w-0 items-center gap-1">
                {provider?.icon && (
                  <Icon icon={provider.icon} className="h-3 w-3 shrink-0" />
                )}
                <Span className="truncate">{resolved.chat.name}</Span>
              </Span>
              {/* Each separator dot travels with the item after it, so a wrap never strands a dot alone on a line */}
              {provider && (
                <Span className="inline-flex min-w-0 items-center gap-1.5">
                  <Span
                    aria-hidden
                    className="h-1 w-1 shrink-0 rounded-full bg-current opacity-40"
                  />
                  <Span className="truncate">{provider.name}</Span>
                </Span>
              )}
              <Span className="inline-flex min-w-0 items-center gap-1.5">
                <Span
                  aria-hidden
                  className="h-1 w-1 shrink-0 rounded-full bg-current opacity-40"
                />
                <ModelCreditDisplay
                  modelId={resolved.chat.id}
                  variant="text"
                  className="text-xs text-muted-foreground"
                  locale={locale}
                />
              </Span>
            </Div>
          )}
          {/* Line 3+: what this variant is for, one strength, one weakness */}
          {variant.description && (
            <Span className="mt-1 text-xs leading-snug text-foreground/80">
              {variant.description}
            </Span>
          )}
          {(variant.strength ?? variant.weakness) && (
            <Div className="mt-0.5 flex flex-col gap-0.5 text-xs leading-snug">
              {variant.strength && (
                <Span
                  className="inline-flex items-start gap-1.5 text-muted-foreground"
                  title={t("get.variants.strength")}
                >
                  <Plus className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <Span>{variant.strength}</Span>
                </Span>
              )}
              {variant.weakness && (
                <Span
                  className="inline-flex items-start gap-1.5 text-muted-foreground"
                  title={t("get.variants.weakness")}
                >
                  <Minus className="mt-0.5 h-3 w-3 shrink-0 text-amber-600 dark:text-amber-400" />
                  <Span>{variant.weakness}</Span>
                </Span>
              )}
            </Div>
          )}
        </Div>

        {/* Action - compact, outline so the page keeps one primary CTA */}
        <Div
          className="flex shrink-0 items-center"
          onClick={(e) => e.stopPropagation()}
        >
          {!isFavorited ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 gap-1 px-2.5 text-xs"
              onClick={addToFavorites}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Plus className="h-3.5 w-3.5" />
              )}
              {t("get.quickAdd")}
            </Button>
          ) : isActive ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 gap-1 px-2.5 text-xs text-primary hover:text-primary"
              onClick={handleGoToChat}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {t("get.goToChat")}
            </Button>
          ) : (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="h-8 gap-1 px-2.5 text-xs"
              onClick={handleUseNow}
              disabled={isActivating}
            >
              {isActivating ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <ArrowRight className="h-3.5 w-3.5" />
              )}
              {t("get.useNow")}
            </Button>
          )}
        </Div>
      </Div>

      {/* Expanded content */}
      {expanded && (
        <Div className="px-3 pb-3 flex flex-col gap-3 border-t pt-3">
          {/* ── BRAIN ── */}
          {resolved.chat && (
            <ModelGroup
              icon={<Brain className="w-3.5 h-3.5" />}
              label={t("get.models.brain")}
            >
              <ModelCard
                model={resolved.chat}
                slot={t("get.models.slots.chat")}
                locale={locale}
              />
            </ModelGroup>
          )}

          {/* ── EYES ── */}
          {(resolved.imageVision ?? resolved.videoVision) && (
            <ModelGroup
              icon={<Eye className="w-3.5 h-3.5" />}
              label={t("get.models.eyes")}
            >
              {resolved.imageVision && (
                <ModelCard
                  model={resolved.imageVision}
                  slot={t("get.models.slots.imageVision")}
                  locale={locale}
                />
              )}
              {resolved.videoVision && (
                <ModelCard
                  model={resolved.videoVision}
                  slot={t("get.models.slots.videoVision")}
                  locale={locale}
                />
              )}
            </ModelGroup>
          )}

          {/* ── EARS & VOICE ── */}
          {(resolved.stt ?? resolved.tts ?? resolved.audioVision) && (
            <ModelGroup
              icon={<Mic className="w-3.5 h-3.5" />}
              label={t("get.models.ears")}
            >
              {resolved.stt && (
                <ModelCard
                  model={resolved.stt}
                  slot={t("get.models.slots.stt")}
                  locale={locale}
                />
              )}
              {resolved.tts && (
                <ModelCard
                  model={resolved.tts}
                  slot={t("get.models.slots.tts")}
                  locale={locale}
                />
              )}
              {resolved.audioVision && (
                <ModelCard
                  model={resolved.audioVision}
                  slot={t("get.models.slots.audioVision")}
                  locale={locale}
                />
              )}
            </ModelGroup>
          )}

          {/* ── MEDIA ── */}
          {(resolved.imageGen ?? resolved.musicGen ?? resolved.videoGen) && (
            <ModelGroup
              icon={<Film className="w-3.5 h-3.5" />}
              label={t("get.models.media")}
            >
              {resolved.imageGen && (
                <ModelCard
                  model={resolved.imageGen}
                  slot={t("get.models.slots.imageGen")}
                  locale={locale}
                />
              )}
              {resolved.musicGen && (
                <ModelCard
                  model={resolved.musicGen}
                  slot={t("get.models.slots.musicGen")}
                  locale={locale}
                />
              )}
              {resolved.videoGen && (
                <ModelCard
                  model={resolved.videoGen}
                  slot={t("get.models.slots.videoGen")}
                  locale={locale}
                />
              )}
            </ModelGroup>
          )}

          {/* ── OWNER ACTIONS ── */}
          {isOwner && (
            <Div className="flex items-center gap-2 pt-1 border-t">
              <Button
                variant="ghost"
                size="sm"
                className="gap-1 text-muted-foreground hover:text-foreground ml-auto"
                onClick={onEdit}
              >
                <Pencil className="h-3.5 w-3.5" />
                {t("get.edit")}
              </Button>
            </Div>
          )}
        </Div>
      )}
    </Div>
  );
}

const ownershipIcon = {
  [SkillOwnershipType.USER]: User,
  [SkillOwnershipType.SYSTEM]: Sparkles,
  [SkillOwnershipType.PUBLIC]: Users,
};

const CREATOR_SOCIALS = [
  { key: "twitterUrl", label: "X" },
  { key: "youtubeUrl", label: "YouTube" },
  { key: "instagramUrl", label: "Instagram" },
  { key: "tiktokUrl", label: "TikTok" },
  { key: "githubUrl", label: "GitHub" },
  { key: "discordUrl", label: "Discord" },
  { key: "websiteUrl", label: "Website" },
] as const;

type CreatorProfile = NonNullable<SkillGetResponseOutput["creatorProfile"]>;
type ImportedFrom = NonNullable<SkillGetResponseOutput["importedFrom"]>;

/** Character image copied in by a link import (fills the hero icon slot). */
function ImportedAvatar({
  src,
  alt,
}: {
  src: string;
  alt: string;
}): React.JSX.Element {
  return (
    <Image
      src={resolveMediaSrc(src)}
      alt={alt}
      width={72}
      height={72}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        borderRadius: 20,
      }}
    />
  );
}

/** "Originally by X on Character.AI", linking back to the source page; card imports get a plain "Card by X". */
function ImportedFromCredit({
  importedFrom,
}: {
  importedFrom: ImportedFrom;
}): React.JSX.Element {
  const locale = useWidgetLocale();
  const { t } = skillImportTranslation.scopedT(locale);
  const platform = t(importedFrom.platform);
  // Card imports have no page to link back to: plain credit line.
  if (!importedFrom.sourceUrl) {
    return (
      <Span className="text-xs text-muted-foreground">
        {importedFrom.creatorName
          ? t("post.result.cardCredit", { creator: importedFrom.creatorName })
          : t("post.result.cardCreditUnknown")}
      </Span>
    );
  }
  return (
    <Link
      href={importedFrom.sourceUrl}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className="inline-flex items-center gap-1 text-xs text-muted-foreground no-underline hover:text-foreground transition-colors"
    >
      {importedFrom.creatorName
        ? t("post.result.credit", {
            creator: importedFrom.creatorName,
            platform,
          })
        : t("post.result.creditUnknown", { platform })}
      <ExternalLink className="h-3 w-3" />
    </Link>
  );
}

/**
 * Compact creator attribution row - shown at the top of skill view when skill is user-owned
 */
function CreatorRow({
  creator,
}: {
  creator: CreatorProfile;
}): React.JSX.Element {
  const accent = creator.creatorAccentColor ?? "#8b5cf6";
  const socialLinks = CREATOR_SOCIALS.flatMap(({ key, label }) => {
    const url = creator[key as keyof CreatorProfile];
    return typeof url === "string" && url ? [{ url, label }] : [];
  });

  return (
    <Div className="flex items-start gap-3 px-1 pb-1">
      {/* avatar */}
      <Span
        style={{
          flexShrink: 0,
          borderRadius: "50%",
          overflow: "hidden",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 36,
          height: 36,
          border: `1.5px solid ${accent}44`,
          background: `${accent}12`,
        }}
      >
        {creator.avatarUrl ? (
          <Image
            src={creator.avatarUrl}
            alt={creator.publicName}
            width={36}
            height={36}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <Span style={{ color: `${accent}88` }}>
            <User className="w-4 h-4" />
          </Span>
        )}
      </Span>
      {/* name + bio + socials */}
      <Div className="flex flex-col gap-0.5 min-w-0">
        <Span className="text-sm font-semibold leading-tight">
          {creator.publicName}
        </Span>
        {creator.bio && (
          <Span className="text-xs text-muted-foreground line-clamp-1 leading-snug">
            {creator.bio}
          </Span>
        )}
        {socialLinks.length > 0 && (
          <Div className="flex flex-wrap gap-1 mt-0.5">
            {socialLinks.map(({ url, label }) => (
              <Link
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline"
              >
                <Span className="inline-flex items-center gap-0.5 text-[10px] text-muted-foreground hover:text-foreground transition-colors opacity-65 rounded-full border border-current px-1.5 py-px">
                  {label}
                  <ExternalLink className="w-2 h-2" />
                </Span>
              </Link>
            ))}
          </Div>
        )}
      </Div>
    </Div>
  );
}

function VoiceDisplayName({
  voiceModelSelection,
  t,
}: {
  voiceModelSelection: SkillVariantData["voiceModelSelection"];
  t: ReturnType<typeof useWidgetTranslation>;
}): React.JSX.Element {
  const resolved = useMemo(() => {
    if (!voiceModelSelection) {
      return null;
    }
    if ("manualModelId" in voiceModelSelection) {
      return (
        ttsModelOptions.find(
          (m) => m.id === voiceModelSelection.manualModelId,
        ) ?? null
      );
    }
    return null;
  }, [voiceModelSelection]);
  if (!voiceModelSelection) {
    return (
      <Span className="text-muted-foreground/60">
        {t("get.voiceModelSelection.systemDefault")}
      </Span>
    );
  }
  return (
    <Span>
      {resolved?.name ??
        ("manualModelId" in voiceModelSelection
          ? String(voiceModelSelection.manualModelId)
          : "Custom voice")}
    </Span>
  );
}

interface SkillCardProps {
  icon: IconKey | null;
  name: string | null;
  tagline: string | null;
  description: string | null;
  voiceModelSelection: SkillVariantData["voiceModelSelection"];
  skillOwnership: typeof SkillOwnershipTypeValue;
  locale: CountryLanguage;
  isLoading?: boolean;
  isAddedToFav?: boolean;
  addToFavorites: (e?: ButtonMouseEvent) => Promise<void>;
  skillId: string;
  field: { value: SkillGetResponseOutput | null | undefined };
  navigation: ReturnType<typeof useWidgetNavigation>;
  logger: ReturnType<typeof useWidgetContext>["logger"];
  user: ReturnType<typeof useWidgetContext>["user"];
  t: ReturnType<typeof useWidgetTranslation>;
}

/**
 * Default Skill Card - Standard layout with side icon
 * Used by: current, design A
 */
export function SkillCard({
  icon,
  name,
  tagline,
  description,
  voiceModelSelection,
  skillOwnership,
  locale,
  isLoading = false,
  isAddedToFav = false,
  addToFavorites,
  skillId,
  field,
  navigation,
  logger,
  user,
  t,
}: SkillCardProps): React.JSX.Element {
  const IconComponent =
    ownershipIcon[skillOwnership] ?? ownershipIcon[SkillOwnershipType.SYSTEM];

  return (
    <Div
      className={cn(
        "rounded-lg border bg-card p-5",
        isAddedToFav && "border-l-4 border-l-primary bg-primary/5",
      )}
    >
      <Div className="flex gap-4 mb-4">
        <Div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 via-primary/10 to-primary/5 flex items-center justify-center flex-shrink-0 shadow-sm">
          {icon ? (
            <Icon icon={icon} className="w-7 h-7 text-primary" />
          ) : (
            <Skeleton className="h-7 w-7 rounded-full" />
          )}
        </Div>
        <Div className="flex-1 min-w-0">
          <Div className="flex items-center gap-2 mb-1">
            <Span className="font-semibold text-lg">
              {name ? name : <Skeleton className="h-7 w-48" />}
            </Span>
            {isAddedToFav && (
              <Star className="h-4 w-4 fill-primary text-primary" />
            )}
          </Div>
          <Div className="text-sm text-muted-foreground mb-2">
            {tagline ? tagline : <Skeleton className="h-5 w-32" />}
          </Div>
          <Div className="text-sm text-muted-foreground/70 line-clamp-2">
            {description ? description : <Skeleton className="h-10 w-full" />}
          </Div>
        </Div>
      </Div>
      <Div className="flex items-center gap-3 pt-3 border-t">
        <Div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Volume2 className="w-3.5 h-3.5" />
          <VoiceDisplayName voiceModelSelection={voiceModelSelection} t={t} />
        </Div>
        {!isLoading && (
          <Div
            className={cn(
              "flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ml-auto",
              skillOwnership === SkillOwnershipType.USER
                ? "bg-primary/10 text-primary"
                : skillOwnership === SkillOwnershipType.SYSTEM
                  ? "bg-blue-500/10 text-info"
                  : "bg-purple-500/10 text-purple-600 dark:text-purple-400",
            )}
          >
            <IconComponent className="w-3 h-3" />
            <Span>{t(skillOwnership)}</Span>
          </Div>
        )}
      </Div>
      {!isLoading && (
        <Div className="mt-2 pt-2 border-t bg-muted/10 flex items-center gap-1 flex-wrap">
          {!isAddedToFav && (
            <Button
              type="button"
              variant="default"
              size="sm"
              className="gap-1"
              onClick={addToFavorites}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Zap className="h-4 w-4" />
              )}
              {t("get.quickAdd")}
            </Button>
          )}
          <CustomizeAndAddButton
            skillId={skillId}
            skillData={field.value}
            navigation={navigation}
            logger={logger}
            user={user}
            locale={locale}
            t={t}
            variant={isAddedToFav ? "default" : "outline"}
            size="sm"
          />
          <ShareEarnButton skillId={skillId} locale={locale} t={t} />
        </Div>
      )}
    </Div>
  );
}

/**
 * Share & Earn Button - generates referral-linked skill share URL
 * Fetches user's referral codes, lets them pick one (or create one inline),
 * then generates a trackable share link to the skill landing page.
 */
function ShareEarnButton({
  skillId,
  skillName,
  locale,
  t,
  className,
}: {
  skillId: string;
  skillName?: string | null;
  locale: CountryLanguage;
  t: ReturnType<typeof useWidgetTranslation>;
  className?: string;
}): React.JSX.Element {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        variant="outline"
        size="sm"
        className={cn(
          "gap-1.5 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 [.dark_&]:text-emerald-400 [.dark_&]:hover:bg-emerald-950/30 [.dark_&]:hover:text-emerald-300",
          className,
        )}
        onClick={() => setOpen(true)}
      >
        <DollarSign className="h-3.5 w-3.5" />
        {t("get.share.button")}
      </Button>
      <ShareSkillDialog
        skillId={skillId}
        skillName={skillName ?? null}
        locale={locale}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  );
}

/**
 * Customize & Add Button - navigates to create favorite form with skill data
 * Used for "Customize before add" - goes to create favorite for customization
 * Used by "current" design only
 */
function CustomizeAndAddButton({
  skillId,
  skillData,
  navigation,
  logger,
  user,
  locale,
  t,
  variant = "outline",
  className = "",
  size = "sm",
  iconOnly = false,
}: {
  skillId: string;
  skillData: SkillGetResponseOutput | null | undefined;
  navigation: ReturnType<typeof useWidgetNavigation>;
  logger: ReturnType<typeof useWidgetContext>["logger"];
  user: ReturnType<typeof useWidgetContext>["user"];
  locale: CountryLanguage;
  t: ReturnType<typeof useWidgetTranslation>;
  variant?: "outline" | "default" | "ghost";
  className?: string;
  size?: "sm" | "lg" | "default" | "icon";
  iconOnly?: boolean;
}): React.JSX.Element {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async (e: ButtonMouseEvent): Promise<void> => {
    e.stopPropagation();
    setIsLoading(true);

    try {
      const { apiClient } = await import("next-vibe/unified-ui/hooks/store");
      const skillSingleDefinitions = await import("./definition");
      const createFavoriteDefinitions =
        await import("../favorites/create/definition");
      const editFavoriteDefinitions =
        await import("../favorites/[id]/definition");

      // Use skillData if available, otherwise fetch
      let fullChar = skillData;

      if (!fullChar) {
        const cachedData = apiClient.getEndpointData(
          skillSingleDefinitions.default.GET,
          logger,
          { urlPathParams: { id: skillId } },
        );
        if (cachedData?.success) {
          fullChar = cachedData.data;
        } else {
          const skillResponse = await apiClient.fetch(
            skillSingleDefinitions.default.GET,
            logger,
            user,
            undefined,
            { id: skillId },
            locale,
          );
          if (!skillResponse.success) {
            return;
          }
          fullChar = skillResponse.data;
        }
      }

      navigation.push(createFavoriteDefinitions.default.POST, {
        data: {
          skillId: skillId,
          icon: fullChar.icon ?? undefined,
          voiceModelSelection: undefined,
          modelSelection: null,
        },
        replaceOnSuccess: {
          endpoint: editFavoriteDefinitions.default.PATCH,
          getUrlPathParams: (responseData) => ({ id: responseData.id }),
          prefillFromGet: true,
          getEndpoint: editFavoriteDefinitions.default.GET,
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  const iconSize = size === "lg" ? "h-5 w-5" : "h-3.5 w-3.5";

  return (
    <Button
      variant={variant}
      size={iconOnly ? "icon" : size}
      onClick={handleClick}
      disabled={isLoading}
      className={cn(
        !iconOnly && "gap-1.5",
        size === "sm" && !iconOnly && "h-8 text-xs",
        iconOnly && "h-9 w-9",
        className,
      )}
    >
      {isLoading ? (
        <Loader2 className={cn(iconSize, "animate-spin")} />
      ) : (
        <Plus className={iconSize} />
      )}
      {!iconOnly && t("get.tweakAndAdd")}
    </Button>
  );
}

/**
 * Edit Skill Button - navigates to skill edit form (owner only)
 */
function EditSkillButton({
  skillId,
  navigation,
  t,
  isOwner = true,
  variant = "outline",
  className = "",
  size = "sm",
  iconOnly = false,
  labelClassName,
}: {
  skillId: string;
  navigation: ReturnType<typeof useWidgetNavigation>;
  t: ReturnType<typeof useWidgetTranslation>;
  isOwner?: boolean;
  variant?: "outline" | "default" | "ghost";
  className?: string;
  size?: "sm" | "lg" | "default" | "icon";
  iconOnly?: boolean;
  /** Lets a caller hide the label responsively (icon stays visible). */
  labelClassName?: string;
}): React.JSX.Element {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async (e: ButtonMouseEvent): Promise<void> => {
    e.stopPropagation();
    setIsLoading(true);

    try {
      const patchDefinition = await import("./definition");
      navigation.push(patchDefinition.default.PATCH, {
        urlPathParams: { id: skillId },
        popNavigationOnSuccess: 1,
        prefillFromGet: true,
        getEndpoint: patchDefinition.default.GET,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const iconSize = size === "lg" ? "h-5 w-5" : "h-3.5 w-3.5";

  return (
    <Button
      variant={variant}
      size={iconOnly ? "icon" : size}
      onClick={handleClick}
      disabled={isLoading}
      title={t(isOwner ? "get.edit" : "get.copyAndCustomize")}
      className={cn(
        !iconOnly && "gap-1.5",
        size === "sm" && !iconOnly && "h-8 text-xs",
        iconOnly && "h-9 w-9",
        className,
      )}
    >
      {isLoading ? (
        <Loader2 className={cn(iconSize, "animate-spin")} />
      ) : (
        <Pencil className={iconSize} />
      )}
      {!iconOnly && (
        <Span className={labelClassName}>
          {t(isOwner ? "get.edit" : "get.copyAndCustomize")}
        </Span>
      )}
    </Button>
  );
}

// ── VARIANT EDITOR ────────────────────────────────────────────────────────────

type VariantActiveSelector =
  | "chat"
  | "voice"
  | "imageGen"
  | "musicGen"
  | "videoGen"
  | "stt"
  | "imageVision"
  | "videoVision"
  | "audioVision"
  | null;

/**
 * Editor for a single SkillVariantData. Renders all 9 model selectors + displayName field.
 * Has its own activeSelector state so expanding one variant's selector doesn't affect others.
 */
export function VariantEditorPanel({
  variant,
  variantIndex,
  onChange,
  platformDefaults,
  locale,
  user,
  t,
}: {
  variant: SkillVariantData;
  variantIndex: number;
  onChange: (updated: SkillVariantData) => void;
  platformDefaults: VariantPlatformDefaults;
  locale: CountryLanguage;
  user: ReturnType<typeof useWidgetUser>;
  t: ReturnType<typeof useWidgetTranslation>;
}): React.JSX.Element {
  const [activeSelector, setActiveSelector] =
    useState<VariantActiveSelector>(null);
  const form = useWidgetForm<typeof definitionPatch.PATCH>();

  const update = useCallback(
    (patch: Partial<SkillVariantData>): void => {
      onChange({ ...variant, ...patch });
    },
    [variant, onChange],
  );

  if (activeSelector === "chat") {
    return (
      <ModelSelector
        modelSelection={variant.modelSelection ?? undefined}
        onChange={(sel) => {
          const parsed = chatModelSelectionSchema.nullable().safeParse(sel);
          if (parsed.success && parsed.data) {
            update({ modelSelection: parsed.data });
          }
        }}
        onSelect={(confirmed) => {
          const parsed = chatModelSelectionSchema
            .nullable()
            .safeParse(confirmed);
          if (parsed.success && parsed.data) {
            update({ modelSelection: parsed.data });
          }
          setActiveSelector(null);
        }}
        locale={locale}
        user={user}
        chatOnly
      />
    );
  }

  if (activeSelector === "voice") {
    return (
      <ModelSelector
        allowedRoles={["tts"]}
        modelSelection={variant.voiceModelSelection ?? undefined}
        characterModelSelection={platformDefaults.tts}
        onChange={(sel) => {
          const parsed = voiceModelSelectionSchema.nullable().safeParse(sel);
          update({
            voiceModelSelection: parsed.success
              ? (keepClonedVoice(parsed.data, variant.voiceModelSelection) ??
                undefined)
              : undefined,
          });
        }}
        onSelect={(confirmed) => {
          const parsed = voiceModelSelectionSchema
            .nullable()
            .safeParse(confirmed);
          const value = parsed.success
            ? keepClonedVoice(parsed.data, variant.voiceModelSelection)
            : null;
          update({ voiceModelSelection: value ?? undefined });
          setActiveSelector(null);
        }}
        locale={locale}
        user={user}
      />
    );
  }

  if (activeSelector === "imageGen") {
    return (
      <ModelSelector
        allowedRoles={["image-gen"]}
        modelSelection={variant.imageGenModelSelection ?? undefined}
        characterModelSelection={platformDefaults.imageGen}
        onChange={(sel) => {
          const parsed = imageGenModelSelectionSchema.nullable().safeParse(sel);
          update({
            imageGenModelSelection: parsed.success
              ? (parsed.data ?? undefined)
              : undefined,
          });
        }}
        onSelect={(confirmed) => {
          const parsed = imageGenModelSelectionSchema
            .nullable()
            .safeParse(confirmed);
          const value = parsed.success ? parsed.data : null;
          update({ imageGenModelSelection: value ?? undefined });
          setActiveSelector(null);
        }}
        locale={locale}
        user={user}
      />
    );
  }

  if (activeSelector === "musicGen") {
    return (
      <ModelSelector
        allowedRoles={["audio-gen"]}
        modelSelection={variant.musicGenModelSelection ?? undefined}
        characterModelSelection={platformDefaults.musicGen}
        onChange={(sel) => {
          const parsed = musicGenModelSelectionSchema.nullable().safeParse(sel);
          update({
            musicGenModelSelection: parsed.success
              ? (parsed.data ?? undefined)
              : undefined,
          });
        }}
        onSelect={(confirmed) => {
          const parsed = musicGenModelSelectionSchema
            .nullable()
            .safeParse(confirmed);
          const value = parsed.success ? parsed.data : null;
          update({ musicGenModelSelection: value ?? undefined });
          setActiveSelector(null);
        }}
        locale={locale}
        user={user}
      />
    );
  }

  if (activeSelector === "videoGen") {
    return (
      <ModelSelector
        allowedRoles={["video-gen"]}
        modelSelection={variant.videoGenModelSelection ?? undefined}
        characterModelSelection={platformDefaults.videoGen}
        onChange={(sel) => {
          const parsed = videoGenModelSelectionSchema.nullable().safeParse(sel);
          update({
            videoGenModelSelection: parsed.success
              ? (parsed.data ?? undefined)
              : undefined,
          });
        }}
        onSelect={(confirmed) => {
          const parsed = videoGenModelSelectionSchema
            .nullable()
            .safeParse(confirmed);
          const value = parsed.success ? parsed.data : null;
          update({ videoGenModelSelection: value ?? undefined });
          setActiveSelector(null);
        }}
        locale={locale}
        user={user}
      />
    );
  }

  if (activeSelector === "stt") {
    return (
      <ModelSelector
        allowedRoles={["stt"]}
        modelSelection={variant.sttModelSelection ?? undefined}
        characterModelSelection={platformDefaults.stt}
        onChange={(sel) => {
          const parsed = sttModelSelectionSchema.nullable().safeParse(sel);
          update({
            sttModelSelection: parsed.success
              ? (parsed.data ?? undefined)
              : undefined,
          });
        }}
        onSelect={(confirmed) => {
          const parsed = sttModelSelectionSchema
            .nullable()
            .safeParse(confirmed);
          const value = parsed.success ? parsed.data : null;
          update({ sttModelSelection: value ?? undefined });
          setActiveSelector(null);
        }}
        locale={locale}
        user={user}
      />
    );
  }

  if (activeSelector === "imageVision") {
    return (
      <ModelSelector
        allowedRoles={["image-vision"]}
        modelSelection={variant.imageVisionModelSelection ?? undefined}
        onChange={(sel) => {
          const parsed = imageVisionModelSelectionSchema
            .nullable()
            .safeParse(sel);
          update({
            imageVisionModelSelection: parsed.success
              ? (parsed.data ?? undefined)
              : undefined,
          });
        }}
        onSelect={(confirmed) => {
          const parsed = imageVisionModelSelectionSchema
            .nullable()
            .safeParse(confirmed);
          const value = parsed.success ? parsed.data : null;
          const isDefault =
            value !== null &&
            "manualModelId" in value &&
            platformDefaults.imageVision !== undefined &&
            "manualModelId" in platformDefaults.imageVision &&
            platformDefaults.imageVision.manualModelId === value.manualModelId;
          update({
            imageVisionModelSelection: isDefault
              ? undefined
              : (value ?? undefined),
          });
          setActiveSelector(null);
        }}
        locale={locale}
        user={user}
      />
    );
  }

  if (activeSelector === "videoVision") {
    return (
      <ModelSelector
        allowedRoles={["video-vision"]}
        modelSelection={variant.videoVisionModelSelection ?? undefined}
        onChange={(sel) => {
          const parsed = videoVisionModelSelectionSchema
            .nullable()
            .safeParse(sel);
          update({
            videoVisionModelSelection: parsed.success
              ? (parsed.data ?? undefined)
              : undefined,
          });
        }}
        onSelect={(confirmed) => {
          const parsed = videoVisionModelSelectionSchema
            .nullable()
            .safeParse(confirmed);
          const value = parsed.success ? parsed.data : null;
          const isDefault =
            value !== null &&
            "manualModelId" in value &&
            platformDefaults.videoVision !== undefined &&
            "manualModelId" in platformDefaults.videoVision &&
            platformDefaults.videoVision.manualModelId === value.manualModelId;
          update({
            videoVisionModelSelection: isDefault
              ? undefined
              : (value ?? undefined),
          });
          setActiveSelector(null);
        }}
        locale={locale}
        user={user}
      />
    );
  }

  if (activeSelector === "audioVision") {
    return (
      <ModelSelector
        allowedRoles={["audio-vision"]}
        modelSelection={variant.audioVisionModelSelection ?? undefined}
        onChange={(sel) => {
          const parsed = audioVisionModelSelectionSchema
            .nullable()
            .safeParse(sel);
          update({
            audioVisionModelSelection: parsed.success
              ? (parsed.data ?? undefined)
              : undefined,
          });
        }}
        onSelect={(confirmed) => {
          const parsed = audioVisionModelSelectionSchema
            .nullable()
            .safeParse(confirmed);
          const value = parsed.success ? parsed.data : null;
          const isDefault =
            value !== null &&
            "manualModelId" in value &&
            platformDefaults.audioVision !== undefined &&
            "manualModelId" in platformDefaults.audioVision &&
            platformDefaults.audioVision.manualModelId === value.manualModelId;
          update({
            audioVisionModelSelection: isDefault
              ? undefined
              : (value ?? undefined),
          });
          setActiveSelector(null);
        }}
        locale={locale}
        user={user}
      />
    );
  }

  return (
    <Div className="flex flex-col gap-3">
      {/* Back button when a selector was open and user navigated back */}

      {/* Display name */}
      <Div className="flex flex-col gap-1">
        <Span className="text-xs font-medium opacity-60">
          {t("patch.variants.namePlaceholder")}
        </Span>
        <Input
          value={variant.displayName ?? ""}
          onChange={(e) => {
            const val = e.target.value.slice(0, 50);
            update({ displayName: val || undefined });
          }}
          placeholder={t("patch.variants.namePlaceholder")}
          className="h-8 text-sm"
        />
      </Div>

      {/* ── BRAIN ── */}
      <ModelGroup
        icon={<Brain className="w-3.5 h-3.5" />}
        label={t("get.models.brain")}
      >
        <FormField
          control={form.control}
          name={`variants.${variantIndex}.modelSelection`}
          render={({ fieldState }) => (
            <Div className="flex flex-col gap-1">
              <ModelSelectorTrigger
                modelSelection={variant.modelSelection ?? undefined}
                defaultModelSelection={platformDefaults.chat}
                placeholder={t("patch.chatModel.placeholder")}
                onClick={() => setActiveSelector("chat")}
                locale={locale}
                user={user}
              />
              {fieldState.error && (
                <ModelFieldError error={fieldState.error.message} />
              )}
            </Div>
          )}
        />
      </ModelGroup>

      {/* ── EYES ── */}
      <ModelGroup
        icon={<Eye className="w-3.5 h-3.5" />}
        label={t("get.models.eyes")}
      >
        <FormField
          control={form.control}
          name={`variants.${variantIndex}.imageVisionModelSelection`}
          render={({ fieldState }) => (
            <Div className="flex flex-col gap-1">
              <Span className="text-xs opacity-40">
                {t("get.models.slots.imageVision")}
              </Span>
              <ModelSelectorTrigger
                modelSelection={variant.imageVisionModelSelection ?? undefined}
                allowedRoles={["image-vision"]}
                defaultModelSelection={platformDefaults.imageVision}
                placeholder={t("patch.imageVisionModel.placeholder")}
                onClick={() => setActiveSelector("imageVision")}
                locale={locale}
                user={user}
              />
              {fieldState.error && (
                <ModelFieldError error={fieldState.error.message} />
              )}
            </Div>
          )}
        />
        <FormField
          control={form.control}
          name={`variants.${variantIndex}.videoVisionModelSelection`}
          render={({ fieldState }) => (
            <Div className="flex flex-col gap-1">
              <Span className="text-xs opacity-40">
                {t("get.models.slots.videoVision")}
              </Span>
              <ModelSelectorTrigger
                modelSelection={variant.videoVisionModelSelection ?? undefined}
                allowedRoles={["video-vision"]}
                defaultModelSelection={platformDefaults.videoVision}
                placeholder={t("patch.videoVisionModel.placeholder")}
                onClick={() => setActiveSelector("videoVision")}
                locale={locale}
                user={user}
              />
              {fieldState.error && (
                <ModelFieldError error={fieldState.error.message} />
              )}
            </Div>
          )}
        />
      </ModelGroup>

      {/* ── EARS & VOICE ── */}
      <ModelGroup
        icon={<Mic className="w-3.5 h-3.5" />}
        label={t("get.models.ears")}
      >
        <FormField
          control={form.control}
          name={`variants.${variantIndex}.sttModelSelection`}
          render={({ fieldState }) => (
            <Div className="flex flex-col gap-1">
              <Span className="text-xs opacity-40">
                {t("get.models.slots.stt")}
              </Span>
              <ModelSelectorTrigger
                modelSelection={variant.sttModelSelection ?? undefined}
                allowedRoles={["stt"]}
                defaultModelSelection={platformDefaults.stt}
                placeholder={t("patch.sttModel.placeholder")}
                onClick={() => setActiveSelector("stt")}
                locale={locale}
                user={user}
              />
              {fieldState.error && (
                <ModelFieldError error={fieldState.error.message} />
              )}
            </Div>
          )}
        />
        <FormField
          control={form.control}
          name={`variants.${variantIndex}.voiceModelSelection`}
          render={({ fieldState }) => (
            <Div className="flex flex-col gap-1">
              <Span className="text-xs opacity-40">
                {t("get.models.slots.tts")}
              </Span>
              <ModelSelectorTrigger
                modelSelection={variant.voiceModelSelection ?? undefined}
                allowedRoles={["tts"]}
                defaultModelSelection={platformDefaults.tts}
                placeholder={t("patch.voice.placeholder")}
                onClick={() => setActiveSelector("voice")}
                locale={locale}
                user={user}
              />
              <ClonedVoiceSelectionPicker
                selection={variant.voiceModelSelection}
                onChange={(voiceModelSelection) =>
                  update({ voiceModelSelection })
                }
              />
              {fieldState.error && (
                <ModelFieldError error={fieldState.error.message} />
              )}
            </Div>
          )}
        />
        <FormField
          control={form.control}
          name={`variants.${variantIndex}.audioVisionModelSelection`}
          render={({ fieldState }) => (
            <Div className="flex flex-col gap-1">
              <Span className="text-xs opacity-40">
                {t("get.models.slots.audioVision")}
              </Span>
              <ModelSelectorTrigger
                modelSelection={variant.audioVisionModelSelection ?? undefined}
                allowedRoles={["audio-vision"]}
                defaultModelSelection={platformDefaults.audioVision}
                placeholder={t("patch.audioVisionModel.placeholder")}
                onClick={() => setActiveSelector("audioVision")}
                locale={locale}
                user={user}
              />
              {fieldState.error && (
                <ModelFieldError error={fieldState.error.message} />
              )}
            </Div>
          )}
        />
      </ModelGroup>

      {/* ── MEDIA ── */}
      <ModelGroup
        icon={<Film className="w-3.5 h-3.5" />}
        label={t("get.models.media")}
      >
        <FormField
          control={form.control}
          name={`variants.${variantIndex}.imageGenModelSelection`}
          render={({ fieldState }) => (
            <Div className="flex flex-col gap-1">
              <Span className="text-xs opacity-40">
                {t("get.models.slots.imageGen")}
              </Span>
              <ModelSelectorTrigger
                modelSelection={variant.imageGenModelSelection ?? undefined}
                allowedRoles={["image-gen"]}
                defaultModelSelection={platformDefaults.imageGen}
                placeholder={t("patch.imageGenModel.placeholder")}
                onClick={() => setActiveSelector("imageGen")}
                locale={locale}
                user={user}
              />
              {fieldState.error && (
                <ModelFieldError error={fieldState.error.message} />
              )}
            </Div>
          )}
        />
        <FormField
          control={form.control}
          name={`variants.${variantIndex}.musicGenModelSelection`}
          render={({ fieldState }) => (
            <Div className="flex flex-col gap-1">
              <Span className="text-xs opacity-40">
                {t("get.models.slots.musicGen")}
              </Span>
              <ModelSelectorTrigger
                modelSelection={variant.musicGenModelSelection ?? undefined}
                allowedRoles={["audio-gen"]}
                defaultModelSelection={platformDefaults.musicGen}
                placeholder={t("patch.musicGenModel.placeholder")}
                onClick={() => setActiveSelector("musicGen")}
                locale={locale}
                user={user}
              />
              {fieldState.error && (
                <ModelFieldError error={fieldState.error.message} />
              )}
            </Div>
          )}
        />
        <FormField
          control={form.control}
          name={`variants.${variantIndex}.videoGenModelSelection`}
          render={({ fieldState }) => (
            <Div className="flex flex-col gap-1">
              <Span className="text-xs opacity-40">
                {t("get.models.slots.videoGen")}
              </Span>
              <ModelSelectorTrigger
                modelSelection={variant.videoGenModelSelection ?? undefined}
                allowedRoles={["video-gen"]}
                defaultModelSelection={platformDefaults.videoGen}
                placeholder={t("patch.videoGenModel.placeholder")}
                onClick={() => setActiveSelector("videoGen")}
                locale={locale}
                user={user}
              />
              {fieldState.error && (
                <ModelFieldError error={fieldState.error.message} />
              )}
            </Div>
          )}
        />
      </ModelGroup>
    </Div>
  );
}

/**
 * Manages the full variants array: add, remove, set-default, edit each variant.
 * Uses VariantEditorPanel for each variant's model selectors.
 */
export function VariantList({
  variants,
  onChange,
  platformDefaults,
  locale,
  user,
  availability,
  t,
}: {
  variants: SkillVariantData[];
  onChange: (variants: SkillVariantData[]) => void;
  platformDefaults: VariantPlatformDefaults;
  locale: CountryLanguage;
  user: ReturnType<typeof useWidgetUser>;
  availability: AgentEnvAvailability;
  t: ReturnType<typeof useWidgetTranslation>;
}): React.JSX.Element {
  const skillDefaults = pickSkillVariant(variants, null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleUpdate = useCallback(
    (updated: SkillVariantData): void => {
      onChange(variants.map((v) => (v.id === updated.id ? updated : v)));
    },
    [variants, onChange],
  );

  const handleSetDefault = useCallback(
    (id: string): void => {
      onChange(
        variants.map((v) => ({
          ...v,
          isDefault: v.id === id,
        })),
      );
    },
    [variants, onChange],
  );

  const handleRemove = useCallback(
    (id: string): void => {
      const next = variants.filter((v) => v.id !== id);
      // If we removed the default, promote the first remaining variant
      if (!next.some((v) => v.isDefault) && next.length > 0) {
        next[0] = { ...next[0], isDefault: true };
      }
      onChange(next);
      if (expandedId === id) {
        setExpandedId(next[0]?.id ?? null);
      }
    },
    [variants, onChange, expandedId],
  );

  const handleAddVariant = useCallback((): void => {
    const defaultVariant = variants.find((v) => v.isDefault) ?? variants[0];
    const fallbackModel = getBestChatModel(
      DEFAULT_CHAT_MODEL_SELECTION,
      user,
      availability,
    );
    const fallbackModelSelection: ChatModelSelection | undefined = fallbackModel
      ? chatModelSelectionSchema.safeParse({
          selectionType: ModelSelectionType.MANUAL,
          manualModelId: fallbackModel.id,
        }).data
      : undefined;
    const newVariant: SkillVariantData = {
      id: crypto.randomUUID(),
      isDefault: false,
      modelSelection:
        defaultVariant?.modelSelection ??
        fallbackModelSelection ??
        DEFAULT_CHAT_MODEL_SELECTION,
    };
    const next = [...variants, newVariant];
    onChange(next);
    setExpandedId(newVariant.id);
  }, [variants, onChange, user, availability]);

  return (
    <Div className="flex flex-col gap-2">
      {variants.map((variant, variantIndex) => {
        const isExpanded = expandedId === variant.id;
        const isDefault = variant.isDefault ?? false;
        const canRemove = variants.length > 1;

        return (
          <Div
            key={variant.id}
            className={cn(
              "rounded-lg border overflow-hidden transition-colors",
              isDefault && "border-primary/30",
            )}
          >
            {/* Header row - always visible */}
            <Div className="flex items-center gap-2 px-3 py-2.5">
              {/* Expand toggle */}
              <Div
                className="flex items-center gap-2 flex-1 min-w-0 cursor-pointer hover:bg-muted/20 -mx-1 px-1 rounded transition-colors"
                onClick={() => setExpandedId(isExpanded ? null : variant.id)}
              >
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform",
                    isExpanded && "rotate-180",
                  )}
                />
                <Span className="text-sm font-medium truncate">
                  {variant.displayName ?? variant.id}
                </Span>
              </Div>

              {/* Badges + actions - always in header */}
              <Div className="flex items-center gap-1.5 shrink-0">
                {isDefault ? (
                  <Span className="text-xs px-1.5 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                    {t("patch.variants.defaultBadge")}
                  </Span>
                ) : (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 text-muted-foreground hover:text-primary"
                    title={t("patch.variants.setDefault")}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSetDefault(variant.id);
                    }}
                  >
                    <Star className="h-3.5 w-3.5" />
                  </Button>
                )}
                {canRemove && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                    title={t("patch.variants.remove")}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemove(variant.id);
                    }}
                  >
                    <X className="h-3.5 w-3.5" />
                  </Button>
                )}
              </Div>
            </Div>

            {/* Expanded editor */}
            {isExpanded && (
              <Div className="px-3 pb-3 border-t pt-3">
                <VariantEditorPanel
                  variant={variant}
                  variantIndex={variantIndex}
                  onChange={handleUpdate}
                  platformDefaults={
                    variant === skillDefaults
                      ? platformDefaults
                      : {
                          ...platformDefaults,
                          tts:
                            skillDefaults?.voiceModelSelection ??
                            platformDefaults.tts,
                          stt:
                            skillDefaults?.sttModelSelection ??
                            platformDefaults.stt,
                          imageGen:
                            skillDefaults?.imageGenModelSelection ??
                            platformDefaults.imageGen,
                          musicGen:
                            skillDefaults?.musicGenModelSelection ??
                            platformDefaults.musicGen,
                          videoGen:
                            skillDefaults?.videoGenModelSelection ??
                            platformDefaults.videoGen,
                        }
                  }
                  locale={locale}
                  user={user}
                  t={t}
                />
              </Div>
            )}
          </Div>
        );
      })}

      {/* Add Variant button */}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="gap-1.5 w-full border-dashed h-9"
        onClick={handleAddVariant}
      >
        <Plus className="h-3.5 w-3.5" />
        {t("patch.variants.addButton")}
      </Button>
    </Div>
  );
}
