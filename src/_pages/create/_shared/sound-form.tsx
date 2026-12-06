"use client";

import { StudioMedia } from "next-vibe/agent/media-studio/history/widget";
import soundDefinitions from "next-vibe/agent/sound-effects/definition";
import {
  getSoundEffectModel,
  resolveSoundEffectSeconds,
  soundEffectCredits,
} from "next-vibe/agent/sound-effects/models";
import {
  pickSoundEffectModel,
  SoundEffectOptions,
} from "next-vibe/agent/sound-effects/widget";
import {
  useWidgetForm,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { TextareaFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/textarea-field/widget";
import type { JSX } from "react";
import { useWatch } from "react-hook-form";

import { StudioForm } from "./studio-form";
import type { StudioModel } from "./studio-types";

export function StudioSound({
  models,
}: {
  models: StudioModel[];
}): JSX.Element {
  const form = useWidgetForm<typeof soundDefinitions.POST>();
  const result = useWidgetValue<typeof soundDefinitions.POST>();
  const id = useWatch({ control: form?.control, name: "model" });
  const requested = useWatch({
    control: form?.control,
    name: "durationSeconds",
  });
  const prompt = useWatch({ control: form?.control, name: "prompt" }) ?? "";
  const route = getSoundEffectModel(id);
  const model = models.find((m) => m.id === route.id);
  return (
    <StudioForm
      kind="sound"
      models={models}
      model={model}
      cost={soundEffectCredits(
        route,
        resolveSoundEffectSeconds(route, requested),
      )}
      ready={!!prompt.trim() && prompt.trim().length <= route.promptLimit}
      onModel={(value) => pickSoundEffectModel(form, value)}
      result={
        <StudioMedia
          kind="sound"
          url={result?.audioUrl}
          title={prompt}
          model={id}
        />
      }
    >
      <TextareaFieldWidget
        fieldName="prompt"
        field={{ ...soundDefinitions.POST.fields.children.prompt, rows: 3 }}
      />
      <SoundEffectOptions model={route} />
    </StudioForm>
  );
}
