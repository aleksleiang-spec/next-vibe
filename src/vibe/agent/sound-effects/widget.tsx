"use client";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { Audio } from "next-vibe/ui/components/audio";
import { Badge } from "next-vibe/ui/components/badge";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { Download } from "next-vibe/ui/components/icons/Download";
import { Loader2 } from "next-vibe/ui/components/icons/Loader2";
import { Volume2 } from "next-vibe/ui/components/icons/Volume2";
import { Label } from "next-vibe/ui/components/label";
import { ExternalLink } from "next-vibe/ui/components/link";
import { Span } from "next-vibe/ui/components/span";
import { Switch } from "next-vibe/ui/components/switch";
import { H3 } from "next-vibe/ui/components/typography";
import {
  useWidgetDisabled,
  useWidgetForm,
  useWidgetIsSubmitting,
  useWidgetLocale,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { TextareaFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/textarea-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { NavigateButtonWidget } from "next-vibe/unified-ui/widgets/interactive/navigate-button/widget";
import { SubmitButtonWidget } from "next-vibe/unified-ui/widgets/interactive/submit-button/widget";
import { type JSX, useId } from "react";
import { useWatch } from "react-hook-form";

import { formatCreditAmount } from "@/products/credit-money";

import { resolveMediaSrc } from "../chat/storage/media-src";
import {
  ModelPicker,
  type ModelPickerItem,
} from "../models/widget/model-picker";
import type definition from "./definition";
import { scopedTranslation } from "./i18n";
import {
  getSoundEffectModel,
  isSoundEffectModelId,
  resolveSoundEffectSeconds,
  soundEffectCredits,
  type SoundEffectModel,
  type SoundEffectModelId,
  soundEffectModels,
  soundEffectRatePerSecond,
} from "./models";

interface CustomWidgetProps {
  field: (typeof definition.POST)["fields"];
}

const dirty = { shouldDirty: true };

/** Length presets offered in every form; each model shows the ones it renders. */
export const SOUND_EFFECT_SECOND_PRESETS = [2, 5, 10, 15, 22, 30] as const;

/** Picker rows for the sound effect models (shared ModelPicker). */
export function soundEffectPickerItems(
  locale: CountryLanguage,
  models: readonly SoundEffectModel[] = Object.values(soundEffectModels),
): ModelPickerItem[] {
  const { t } = scopedTranslation.scopedT(locale);
  return models.map((model) => {
    const rate = soundEffectRatePerSecond(model);
    return {
      id: model.id,
      name: model.name,
      icon: "volume-2",
      provider: model.by,
      content: model.content,
      intelligence: model.intelligence,
      fast: false,
      addedAt: null,
      price: rate,
      priceLabel: t("widget.perSecond", {
        amount: formatCreditAmount(rate, locale),
      }),
      commercialUse: model.commercialUse,
      note: t("widget.range", { min: model.minSeconds, max: model.maxSeconds }),
    };
  });
}

/** Length chips plus the loop switch, bound to the sound effect form. */
export function SoundEffectOptions({
  model,
}: {
  model: SoundEffectModel;
}): JSX.Element {
  const locale = useWidgetLocale();
  const { t } = scopedTranslation.scopedT(locale);
  const form = useWidgetForm<typeof definition.POST>();
  const widgetDisabled = useWidgetDisabled();
  const submitting = useWidgetIsSubmitting();
  const disabled = widgetDisabled || submitting;
  const requested = useWatch({
    control: form?.control,
    name: "durationSeconds",
  });
  const loop = useWatch({ control: form?.control, name: "loop" }) === true;
  const seconds = resolveSoundEffectSeconds(model, requested);
  const loopId = useId();
  const presets = SOUND_EFFECT_SECOND_PRESETS.filter(
    (value) => value >= model.minSeconds && value <= model.maxSeconds,
  );
  return (
    <Div className="flex flex-col gap-4">
      <Div className="flex flex-col gap-2">
        <Span className="text-sm font-medium">
          {t("post.durationSeconds.label")}
        </Span>
        <Div className="flex flex-wrap gap-2">
          {presets.map((value) => (
            <Button
              key={value}
              type="button"
              size="sm"
              variant={value === seconds ? "default" : "outline"}
              aria-pressed={value === seconds}
              disabled={disabled}
              className="min-h-10 min-w-14 rounded-lg tabular-nums"
              onClick={() => form?.setValue("durationSeconds", value, dirty)}
            >
              {t("widget.seconds", { count: value })}
            </Button>
          ))}
        </Div>
      </Div>
      {model.supportsLoop && (
        <Div className="flex items-start gap-3">
          <Switch
            id={loopId}
            checked={loop}
            disabled={disabled}
            onCheckedChange={(checked) =>
              form?.setValue("loop", checked, dirty)
            }
          />
          <Div className="flex flex-col gap-0.5">
            <Label htmlFor={loopId}>{t("post.loop.label")}</Label>
            <Span className="text-xs leading-relaxed text-muted-foreground">
              {t("post.loop.description")}
            </Span>
          </Div>
        </Div>
      )}
    </Div>
  );
}

/** Model the form currently points at (default when empty). */
export function useSoundEffectModel(): SoundEffectModel {
  const form = useWidgetForm<typeof definition.POST>();
  const id = useWatch({ control: form?.control, name: "model" });
  return getSoundEffectModel(id);
}

/** Switch model and keep the length inside the new model's range. */
export function pickSoundEffectModel(
  form: ReturnType<typeof useWidgetForm<typeof definition.POST>>,
  value: string,
): void {
  if (!isSoundEffectModelId(value)) {
    return;
  }
  const next: SoundEffectModelId = value;
  const model = getSoundEffectModel(next);
  form?.setValue("model", next, dirty);
  form?.setValue(
    "durationSeconds",
    resolveSoundEffectSeconds(model, form.getValues("durationSeconds")),
    dirty,
  );
  if (!model.supportsLoop) {
    form?.setValue("loop", undefined, dirty);
  }
}

export function SoundEffectContainer({
  field,
}: CustomWidgetProps): JSX.Element {
  const locale = useWidgetLocale();
  const { t } = scopedTranslation.scopedT(locale);
  const form = useWidgetForm<typeof definition.POST>();
  const result = useWidgetValue<typeof definition.POST>();
  const isSubmitting = useWidgetIsSubmitting();
  const disabled = useWidgetDisabled();
  const model = useSoundEffectModel();
  const requested = useWatch({
    control: form?.control,
    name: "durationSeconds",
  });
  const cost = soundEffectCredits(
    model,
    resolveSoundEffectSeconds(model, requested),
  );
  const children = field.children;
  const src = result?.audioUrl ? resolveMediaSrc(result.audioUrl) : undefined;

  return (
    <Div className="flex flex-col gap-0">
      <Div className="flex items-center gap-2 px-4 pb-3 pt-4">
        <Div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10">
          <Volume2 className="h-3.5 w-3.5 text-primary" />
        </Div>
        <H3 className="text-sm font-semibold">{t("post.title")}</H3>
      </Div>

      <Div className="flex flex-col gap-4 px-4 pb-4">
        <FormAlertWidget field={{}} />
        {form && (
          <>
            <TextareaFieldWidget fieldName="prompt" field={children.prompt} />
            <ModelPicker
              label={t("post.model.label")}
              locale={locale}
              value={model.id}
              disabled={disabled || isSubmitting}
              onChange={(value) => pickSoundEffectModel(form, value)}
              items={soundEffectPickerItems(locale)}
            />
            <SoundEffectOptions model={model} />
            <Div className="flex items-center gap-2">
              <NavigateButtonWidget field={children.backButton} />
              <SubmitButtonWidget<typeof definition.POST>
                field={{
                  text: "post.submitButton.label",
                  loadingText: "post.submitButton.loadingText",
                  icon: "volume-2",
                  variant: "primary",
                }}
              />
              <Div className="ml-auto flex items-center gap-2 text-xs tabular-nums text-muted-foreground">
                <Span>
                  {t("widget.perSecond", {
                    amount: formatCreditAmount(
                      soundEffectRatePerSecond(model),
                      locale,
                    ),
                  })}
                </Span>
                <Span className="font-medium text-foreground">
                  {formatCreditAmount(cost, locale)}
                </Span>
              </Div>
            </Div>
          </>
        )}

        {isSubmitting && (
          <Div className="flex items-center gap-3 rounded-xl border bg-muted/30 p-4">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <Span className="text-sm text-muted-foreground">
              {t("widget.creating")}
            </Span>
          </Div>
        )}

        {!isSubmitting && src && result && (
          <Div className="flex flex-col gap-3 rounded-xl border bg-gradient-to-br from-primary/5 via-background to-muted/30 p-4">
            <Div className="flex items-center gap-3">
              <Div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15">
                <Volume2 className="h-5 w-5 text-primary" />
              </Div>
              <Div className="min-w-0 flex-1">
                <Span className="block truncate text-sm font-medium">
                  {form?.getValues("prompt") || model.name}
                </Span>
                <Span className="block text-[11px] text-muted-foreground">
                  {t("widget.seconds", { count: result.generatedSeconds })}
                </Span>
              </Div>
              <ExternalLink
                href={src}
                download={true}
                title={t("widget.download")}
                aria-label={t("widget.download")}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md hover:bg-muted"
              >
                <Download className="h-4 w-4" />
              </ExternalLink>
            </Div>
            <Audio controls src={src} className="h-10 w-full" />
            <Div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="text-[10px]">
                {model.name}
              </Badge>
              <Badge variant="outline" className="text-[10px]">
                {t("post.response.creditCost")}:{" "}
                {formatCreditAmount(result.creditCost, locale)}
              </Badge>
            </Div>
          </Div>
        )}
      </Div>
    </Div>
  );
}
