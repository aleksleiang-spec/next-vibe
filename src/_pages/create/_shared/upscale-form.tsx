"use client";

import type upscaleDefinitions from "next-vibe/agent/image-upscale/definition";
import {
  DEFAULT_UPSCALE_FACTOR,
  upscaleCredits,
} from "next-vibe/agent/image-upscale/models";
import {
  UpscaleFactorPicker,
  UpscaleResult,
} from "next-vibe/agent/image-upscale/widget";
import {
  useWidgetForm,
  useWidgetLocale,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import type { JSX } from "react";
import { useWatch } from "react-hook-form";

import { scopedTranslation } from "../i18n";
import { ImageModeSwitch, SourceImageInput } from "./image-modes";
import { StudioForm } from "./studio-form";
import type { StudioModel } from "./studio-types";

const dirty = { shouldDirty: true };

export function StudioUpscale({
  upscaler,
}: {
  upscaler: StudioModel;
}): JSX.Element {
  const locale = useWidgetLocale();
  const { t } = scopedTranslation.scopedT(locale);
  const form = useWidgetForm<typeof upscaleDefinitions.POST>();
  const result = useWidgetValue<typeof upscaleDefinitions.POST>();
  const source = useWatch({ control: form?.control, name: "inputMediaUrl" });
  const scale =
    useWatch({ control: form?.control, name: "scale" }) ??
    DEFAULT_UPSCALE_FACTOR;
  return (
    <StudioForm
      kind="image"
      models={[upscaler]}
      model={upscaler}
      onModel={() => undefined}
      cost={upscaleCredits(scale)}
      ready={!!source}
      showModelPicker={false}
      leading={<ImageModeSwitch mode="upscale" />}
      submitLabel={t("submitUpscale")}
      result={
        result?.imageUrl ? (
          <UpscaleResult
            url={result.imageUrl}
            width={result.width}
            height={result.height}
          />
        ) : null
      }
    >
      <SourceImageInput
        label={t("upscaleSource")}
        value={source}
        onChange={(url) => form?.setValue("inputMediaUrl", url ?? "", dirty)}
      />
      <UpscaleFactorPicker />
    </StudioForm>
  );
}
