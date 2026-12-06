"use client";

import { Badge } from "next-vibe/ui/components/badge";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { ArrowLeft } from "next-vibe/ui/components/icons/ArrowLeft";
import { Download } from "next-vibe/ui/components/icons/Download";
import { Sparkles } from "next-vibe/ui/components/icons/Sparkles";
import { Image } from "next-vibe/ui/components/image";
import { ExternalLink } from "next-vibe/ui/components/link";
import { Span } from "next-vibe/ui/components/span";
import { H3 } from "next-vibe/ui/components/typography";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { AdminRecordContext } from "next-vibe/unified-ui/_shared/admin-record-context";
import { usePickerCallback } from "next-vibe/unified-ui/_shared/picker-context";
import {
  useWidgetDisabled,
  useWidgetForm,
  useWidgetIsSubmitting,
  useWidgetLocale,
  useWidgetUser,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { scopedTranslation as actionTranslation } from "next-vibe/unified-ui/templates/action/i18n";
import {
  RunWorkspace,
  useLastCompletedRun,
} from "next-vibe/unified-ui/templates/action/run-workspace";
import { TextareaFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/textarea-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { NavigateButtonWidget } from "next-vibe/unified-ui/widgets/interactive/navigate-button/widget";
import { SubmitButtonWidget } from "next-vibe/unified-ui/widgets/interactive/submit-button/widget";
import type { JSX } from "react";
import { useContext, useMemo, useState } from "react";

import { resolveMediaSrc } from "../chat/storage/media-src";
import { useProviderAvailability } from "../env-availability-store";
import type { AnyRoleModelSelection } from "../models/selection";
import { ModelCreditDisplay } from "../models/widget/model-credit-display";
import {
  ModelSelector,
  ModelSelectorTrigger,
} from "../models/widget/model-selector";
import { ModelSelectionType } from "../skills/enum";
import { describeAspectRatio, isImageAspectRatio } from "./aspect-ratio";
import { DEFAULT_IMAGE_GEN_MODEL_SELECTION } from "./constants";
import type definition from "./definition";
import { ImageSize } from "./enum";
import { scopedTranslation } from "./i18n";
import type { ImageGenModelSelection } from "./models";
import {
  getBestImageGenModel,
  getImageGenModelById,
  ImageGenModelId,
} from "./models";

interface CustomWidgetProps {
  field: (typeof definition.POST)["fields"];
}

const SIZE_PRESETS = [
  {
    label: "Square",
    value: ImageSize.SQUARE_1024,
    aspect: "aspect-square",
    w: 1024,
    h: 1024,
  },
  {
    label: "Landscape",
    value: ImageSize.LANDSCAPE_1792,
    aspect: "aspect-video",
    w: 1792,
    h: 1024,
  },
  {
    label: "Portrait",
    value: ImageSize.PORTRAIT_1792,
    aspect: "aspect-[9/16]",
    w: 1024,
    h: 1792,
  },
] as const;

const QUALITY_OPTIONS = [
  { label: "Standard", value: "post.quality.standard" as const },
  { label: "HD", value: "post.quality.hd" as const },
] as const;

export function ImageGenerationContainer({
  field,
}: CustomWidgetProps): JSX.Element {
  const isSubmitting = useWidgetIsSubmitting();
  const isDisabled = useWidgetDisabled();
  const form = useWidgetForm<typeof definition.POST>();
  const result = useWidgetValue<typeof definition.POST>();
  const picker = usePickerCallback();
  const fullPage =
    useContext(AdminRecordContext) !== null && picker === undefined;
  const children = field.children;
  const user = useWidgetUser();
  const locale = useWidgetLocale();
  const { t } = scopedTranslation.scopedT(locale);
  const { t: actionT } = actionTranslation.scopedT(locale);
  const [showModelSelector, setShowModelSelector] = useState(false);
  const [workingSelection, setWorkingSelection] = useState<
    AnyRoleModelSelection | undefined
  >(undefined);
  const availability = useProviderAvailability();

  const currentModelId = form?.watch("model");
  const currentSize = form?.watch("size") ?? ImageSize.SQUARE_1024;
  const currentQuality = form?.watch("quality") ?? "post.quality.standard";
  const currentAspectRatio = form?.watch("aspectRatio");
  const { result: latest, previous } = useLastCompletedRun(
    result?.imageUrl ? result : undefined,
    isSubmitting === true,
    JSON.stringify([
      form?.watch("prompt"),
      currentModelId,
      currentSize,
      currentQuality,
      currentAspectRatio,
      form?.watch("inputMediaUrl"),
      form?.watch("saveToStudio"),
    ]),
  );
  const resultTitle = actionT(previous ? "previousResult" : "latestResult");

  const modelSelection = useMemo((): ImageGenModelSelection | undefined => {
    // model is resolved via serverDefault on the field definition
    if (!currentModelId) {
      return undefined;
    }
    return {
      selectionType: ModelSelectionType.MANUAL,
      manualModelId: currentModelId,
    };
  }, [currentModelId]);

  const defaultModelSelection = useMemo(():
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
    return { selectionType: ModelSelectionType.MANUAL, manualModelId: m.id };
  }, [user, availability]);

  const resolvedModelId =
    currentModelId ??
    (defaultModelSelection?.selectionType === ModelSelectionType.MANUAL
      ? defaultModelSelection.manualModelId
      : undefined);
  const resolvedModel = resolvedModelId
    ? getImageGenModelById(resolvedModelId)
    : undefined;

  // Determine which options the selected model supports
  const supportedSizes =
    resolvedModel && "supportedSizes" in resolvedModel
      ? resolvedModel.supportedSizes
      : undefined;
  const supportedQualities =
    resolvedModel && "supportedQualities" in resolvedModel
      ? resolvedModel.supportedQualities
      : undefined;
  const supportedAspectRatios =
    resolvedModel && "supportedAspectRatios" in resolvedModel
      ? resolvedModel.supportedAspectRatios?.filter(isImageAspectRatio)
      : undefined;

  const showSizeOptions =
    supportedSizes === undefined || supportedSizes.length > 0;
  const showQualityOptions =
    supportedQualities !== undefined && supportedQualities.length > 0;
  const showAspectRatioOptions =
    supportedAspectRatios !== undefined && supportedAspectRatios.length > 1;

  // Filter size presets to only show supported sizes
  const availableSizePresets = showSizeOptions
    ? SIZE_PRESETS.filter(
        (p) => supportedSizes === undefined || supportedSizes.includes(p.value),
      )
    : [];

  // Filter quality options to only show supported qualities
  const availableQualityOptions = showQualityOptions
    ? QUALITY_OPTIONS.filter(
        (q) =>
          supportedQualities === undefined ||
          supportedQualities.includes(q.value),
      )
    : [];

  // The delivered file's real size wins over what was requested: providers
  // snap ratios, and a 16:9 request must not show the "Square" default.
  const resultWidth = latest?.width;
  const resultHeight = latest?.height;
  const realSize =
    resultWidth !== undefined &&
    resultHeight !== undefined &&
    resultWidth > 0 &&
    resultHeight > 0
      ? { w: resultWidth, h: resultHeight }
      : undefined;
  const resultSizeLabel = realSize
    ? `${latest?.outputAspectRatio ?? describeAspectRatio(realSize.w, realSize.h)} · ${String(realSize.w)}×${String(realSize.h)}`
    : latest?.outputAspectRatio;

  if (showModelSelector) {
    return (
      <Div className="flex flex-col gap-4 p-4">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => {
            setShowModelSelector(false);
            setWorkingSelection(undefined);
          }}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <ModelSelector
          allowedRoles={["image-gen"]}
          modelSelection={workingSelection ?? modelSelection}
          onChange={(sel) => setWorkingSelection(sel ?? undefined)}
          onSelect={(sel) => {
            if (sel !== null) {
              // A filter pick ("cheapest uncensored", ...) used to be dropped
              // silently, so the default model generated instead of the one
              // the selector showed. Resolve it to the concrete model now.
              const pickedId =
                sel.selectionType === ModelSelectionType.MANUAL
                  ? sel.manualModelId
                  : getBestImageGenModel(sel, user, availability)?.id;
              const selectedId = Object.values(ImageGenModelId).find(
                (id) => id === pickedId,
              );
              if (selectedId !== undefined) {
                form?.setValue("model", selectedId);
              }
            }
            setShowModelSelector(false);
            setWorkingSelection(undefined);
          }}
          locale={locale}
          user={user}
        />
      </Div>
    );
  }

  return (
    <Div className="min-w-0 pt-4">
      <RunWorkspace
        split={fullPage}
        resultTitle={resultTitle}
        resultStatus={
          !isSubmitting && result?.imageUrl ? actionT("resultReady") : undefined
        }
        pendingLabel={
          isSubmitting ? t("post.submitButton.loadingText") : undefined
        }
        editor={
          <Div className="flex min-w-0 flex-col gap-4">
            {fullPage ? (
              <WidgetHeader
                size="page"
                border={false}
                title={t("post.title")}
              />
            ) : (
              <Div className="flex items-center gap-2">
                <Div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Sparkles className="size-3.5 text-primary" />
                </Div>
                <H3 className="text-sm font-semibold">{t("post.title")}</H3>
              </Div>
            )}
            <FormAlertWidget field={{}} />

            {/* Prompt */}
            <TextareaFieldWidget fieldName="prompt" field={children.prompt} />

            {/* Size presets - hidden when model doesn't support size selection */}
            {availableSizePresets.length > 0 && (
              <Div className="flex flex-col gap-1.5">
                <Span className="text-xs font-medium text-muted-foreground">
                  {t("post.size.label")}
                </Span>
                <Div className="flex gap-2">
                  {availableSizePresets.map((preset) => (
                    <Button
                      key={preset.value}
                      type="button"
                      variant={
                        currentSize === preset.value ? "default" : "outline"
                      }
                      size="sm"
                      className="flex-1 h-auto py-2 flex flex-col gap-1"
                      disabled={isDisabled}
                      onClick={() => form?.setValue("size", preset.value)}
                    >
                      <Div
                        className={`w-6 border-2 rounded-sm ${currentSize === preset.value ? "border-primary-foreground/70" : "border-current opacity-60"} ${preset.aspect}`}
                      />
                      <Span className="text-[10px]">{preset.label}</Span>
                      <Span className="text-[9px] opacity-60">
                        {preset.w}
                        {t("post.dimensionSeparator")}
                        {preset.h}
                      </Span>
                    </Button>
                  ))}
                </Div>
              </Div>
            )}

            {/* Quality - only shown when model supports quality selection (e.g. OpenAI) */}
            {availableQualityOptions.length > 0 && (
              <Div className="flex gap-3">
                <Div className="flex flex-col gap-1.5 flex-1">
                  <Span className="text-xs font-medium text-muted-foreground">
                    {t("post.quality.label")}
                  </Span>
                  <Div className="flex gap-1.5">
                    {availableQualityOptions.map((q) => (
                      <Button
                        key={q.value}
                        type="button"
                        variant={
                          currentQuality === q.value ? "default" : "outline"
                        }
                        size="sm"
                        className="flex-1 h-8 text-xs"
                        disabled={isDisabled}
                        onClick={() => form?.setValue("quality", q.value)}
                      >
                        {q.label}
                      </Button>
                    ))}
                  </Div>
                </Div>
              </Div>
            )}

            {/* Aspect ratio - only shown when model supports multiple ratios */}
            {showAspectRatioOptions && supportedAspectRatios && (
              <Div className="flex flex-col gap-1.5">
                <Span className="text-xs font-medium text-muted-foreground">
                  {t("post.aspectRatio.label")}
                </Span>
                <Div className="flex flex-wrap gap-1.5">
                  {supportedAspectRatios.map((ratio) => (
                    <Button
                      key={ratio}
                      type="button"
                      variant={
                        currentAspectRatio === ratio ? "default" : "outline"
                      }
                      size="sm"
                      className="h-7 px-3 text-xs"
                      disabled={isDisabled}
                      onClick={() => form?.setValue("aspectRatio", ratio)}
                    >
                      {ratio}
                    </Button>
                  ))}
                </Div>
              </Div>
            )}

            {/* Model selector */}
            <Div className="flex flex-col gap-1.5">
              <Div className="flex items-center justify-between">
                <Span className="text-xs font-medium text-muted-foreground">
                  {t("post.model.label")}
                </Span>
                {resolvedModelId && (
                  <ModelCreditDisplay
                    modelId={resolvedModelId}
                    variant="badge"
                    badgeVariant="secondary"
                    className="text-[10px] h-5"
                    locale={locale}
                  />
                )}
              </Div>
              <ModelSelectorTrigger
                modelSelection={modelSelection ?? null}
                allowedRoles={["image-gen"]}
                defaultModelSelection={defaultModelSelection}
                placeholder={t("post.model.label")}
                onClick={
                  isDisabled ? undefined : () => setShowModelSelector(true)
                }
                locale={locale}
                user={user}
              />
            </Div>

            {/* Generate button */}
            <Div className="flex gap-2">
              <NavigateButtonWidget field={children.backButton} />
              <SubmitButtonWidget<typeof definition.POST>
                field={{
                  text: "post.submitButton.text",
                  loadingText: "post.submitButton.loadingText",
                  icon: "sparkles",
                  variant: "primary",
                }}
              />
            </Div>

            {!isSubmitting && result?.refusal && (
              <Div role="alert" className="text-sm text-destructive">
                {result.refusal.message}
              </Div>
            )}
          </Div>
        }
        result={
          latest?.imageUrl && (
            <Div className="flex flex-col gap-3">
              <Div className="overflow-hidden rounded-lg border bg-muted/20">
                <Image
                  src={resolveMediaSrc(latest.imageUrl)}
                  alt={resultTitle}
                  unoptimized
                  width={realSize?.w ?? 1024}
                  height={realSize?.h ?? 1024}
                  className="w-full object-contain"
                />
              </Div>
              <Div className="flex flex-wrap items-center gap-2">
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="min-h-11"
                >
                  <ExternalLink
                    href={resolveMediaSrc(latest.imageUrl)}
                    download="generated-image.png"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Download className="size-4" aria-hidden="true" />
                    {t("post.download")}
                  </ExternalLink>
                </Button>
                {resultSizeLabel && (
                  <Badge variant="outline">{resultSizeLabel}</Badge>
                )}
                {latest.creditCost !== undefined && (
                  <Badge variant="outline">
                    {t("post.response.creditCost")}:{" "}
                    {latest.creditCost.toLocaleString(locale, {
                      maximumFractionDigits: 20,
                    })}
                  </Badge>
                )}
              </Div>
            </Div>
          )
        }
      />
    </Div>
  );
}
