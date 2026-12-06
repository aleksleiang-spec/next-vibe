"use client";

import imageDefinitions from "next-vibe/agent/image-generation/definition";
import { ImageGenModelId } from "next-vibe/agent/image-generation/models";
import upscaleDefinitions from "next-vibe/agent/image-upscale/definition";
import { isUpscaleFactor } from "next-vibe/agent/image-upscale/models";
import { isUncensoredContent } from "next-vibe/agent/models/uncensored-consent/constants";
import musicDefinitions from "next-vibe/agent/music-generation/definition";
import { MusicDuration } from "next-vibe/agent/music-generation/enum";
import {
  getMusicGenModelById,
  MusicGenModelId,
} from "next-vibe/agent/music-generation/models";
import {
  sttLanguageSchema,
  ttsLanguageSchema,
} from "next-vibe/agent/shared/speech-language";
import soundDefinitions from "next-vibe/agent/sound-effects/definition";
import {
  DEFAULT_SOUND_EFFECT_MODEL,
  getSoundEffectModel,
  SoundEffectModelId,
} from "next-vibe/agent/sound-effects/models";
import sttDefinitions from "next-vibe/agent/speech-to-text/definition";
import { SttModelId } from "next-vibe/agent/speech-to-text/models";
import ttsDefinitions from "next-vibe/agent/text-to-speech/definition";
import { TtsModelId } from "next-vibe/agent/text-to-speech/models";
import videoDefinitions from "next-vibe/agent/video-generation/definition";
import { VideoGenModelId } from "next-vibe/agent/video-generation/models";
import { Div } from "next-vibe/ui/components/div";
import { useLogger } from "next-vibe/ui/hooks/use-logger";
import { useSearchParams } from "next-vibe/ui/hooks/use-navigation";
import { EndpointsPage } from "next-vibe/unified-ui/renderers/web/EndpointsPage";
import type { JSX } from "react";
import { z } from "zod";

import {
  defaultSttModel,
  StudioMusic,
  StudioSpeech,
  StudioTranscribe,
} from "../_shared/audio-forms";
import { CommercialUseOverview } from "../_shared/commercial-use-overview";
import { CreateAnswerSection } from "../_shared/create-answer";
import {
  CREATE_MODEL_PARAM,
  CREATE_SETTINGS_PARAM,
  IMAGE_MODE_PARAM,
  parseImageMode,
  parseSettingsParam,
} from "../_shared/create-kinds";
import { StudioSound } from "../_shared/sound-form";
import { refreshStudioHistory, StudioHistory } from "../_shared/studio-history";
import { StudioShell } from "../_shared/studio-shell";
import { StudioUpscale } from "../_shared/upscale-form";
import { StudioImage, StudioVideo } from "../_shared/visual-forms";
import { scopedTranslation } from "../i18n";
import type { CreatePageData } from "./page";

function GenerationForm({
  locale,
  kind,
  models,
  successors,
  upscaler,
  platform,
  user,
}: CreatePageData): JSX.Element {
  const logger = useLogger();
  const search = useSearchParams();
  const rawSettings = parseSettingsParam(search.get(CREATE_SETTINGS_PARAM));
  const asked =
    search.get(CREATE_MODEL_PARAM[kind]) ??
    (typeof rawSettings?.[CREATE_MODEL_PARAM[kind]] === "string"
      ? String(rawSettings[CREATE_MODEL_PARAM[kind]])
      : null);
  // A legacy id (old link, "Run again" of an old item) opens its successor
  const requested = asked ? (successors[asked] ?? asked) : null;
  const settings =
    rawSettings && asked && requested !== asked
      ? { ...rawSettings, [CREATE_MODEL_PARAM[kind]]: requested }
      : rawSettings;
  const imageMode =
    kind === "image" ? parseImageMode(search.get(IMAGE_MODE_PARAM)) : undefined;
  // Edit mode offers only models that take an input image.
  const offered =
    imageMode === "edit" ? models.filter((m) => m.acceptsImage) : models;
  const model =
    offered.find((m) => m.id === requested) ??
    (kind === "sound"
      ? offered.find((m) => m.id === DEFAULT_SOUND_EFFECT_MODEL)
      : undefined) ??
    offered.find((m) => !m.requiresImage && !isUncensoredContent(m.content)) ??
    offered[0];
  const sourceImage =
    typeof settings?.inputMediaUrl === "string"
      ? settings.inputMediaUrl
      : undefined;
  const props = { logger, locale, platform, user };
  const refresh = (): void => {
    refreshStudioHistory(logger, kind);
    refreshStudioHistory(logger, undefined);
  };
  const mutationOptions = { onSuccess: refresh, onError: refresh };
  const unavailable = (
    <Div className="p-5">
      {scopedTranslation.scopedT(locale).t("unavailable")}
    </Div>
  );
  if (imageMode === "upscale") {
    if (!upscaler) {
      return unavailable;
    }
    const scale =
      typeof settings?.scale === "number" && isUpscaleFactor(settings.scale)
        ? settings.scale
        : undefined;
    return (
      <EndpointsPage
        {...props}
        endpoint={upscaleDefinitions}
        widget={<StudioUpscale upscaler={upscaler} />}
        endpointOptions={{
          create: {
            formOptions: { persistForm: false },
            initialState: {
              inputMediaUrl: sourceImage,
              scale,
              saveToStudio: true,
            },
            mutationOptions,
          },
        }}
      />
    );
  }
  if (!model) {
    return imageMode === "edit" ? (
      <Div className="p-5">
        {scopedTranslation.scopedT(locale).t("noEditModels")}
      </Div>
    ) : (
      unavailable
    );
  }
  const prompt =
    typeof settings?.prompt === "string" ? settings.prompt : undefined;
  /** Presets only count with a model this visitor can use. */
  const canUse = (id: string | undefined): boolean =>
    models.some((m) => m.id === id);
  switch (kind) {
    case "image": {
      const id = z.enum(ImageGenModelId).parse(model.id);
      const parsed = settings
        ? imageDefinitions.POST.requestSchema.safeParse({
            model: id,
            ...settings,
          })
        : undefined;
      const preset =
        parsed?.success && canUse(parsed.data.model) ? parsed.data : undefined;
      return (
        <EndpointsPage
          {...props}
          endpoint={imageDefinitions}
          widget={
            <StudioImage
              models={offered}
              mode={imageMode === "edit" ? "edit" : "generate"}
            />
          }
          endpointOptions={{
            create: {
              formOptions: { persistForm: false },
              initialState: preset
                ? { ...preset, saveToStudio: true }
                : {
                    model: id,
                    prompt,
                    inputMediaUrl: sourceImage,
                    saveToStudio: true,
                  },
              mutationOptions,
            },
          }}
        />
      );
    }
    case "video": {
      const id = z.enum(VideoGenModelId).parse(model.id);
      const parsed = settings
        ? videoDefinitions.POST.requestSchema.safeParse({
            model: id,
            ...settings,
          })
        : undefined;
      const preset =
        parsed?.success && canUse(parsed.data.model) ? parsed.data : undefined;
      return (
        <EndpointsPage
          {...props}
          endpoint={videoDefinitions}
          widget={<StudioVideo models={models} />}
          endpointOptions={{
            create: {
              formOptions: { persistForm: false },
              initialState: preset
                ? { ...preset, saveToStudio: true }
                : { model: id, prompt, saveToStudio: true },
              mutationOptions,
            },
          }}
        />
      );
    }
    case "music": {
      const id = z.enum(MusicGenModelId).parse(model.id);
      const route = getMusicGenModelById(id);
      const duration =
        Object.values(MusicDuration).find((v) =>
          route?.supportedDurations?.includes(v),
        ) ?? MusicDuration.SHORT;
      const parsed = settings
        ? musicDefinitions.POST.requestSchema.safeParse({
            model: id,
            duration,
            ...settings,
          })
        : undefined;
      const preset =
        parsed?.success && canUse(parsed.data.model) ? parsed.data : undefined;
      return (
        <EndpointsPage
          {...props}
          endpoint={musicDefinitions}
          widget={<StudioMusic models={models} />}
          endpointOptions={{
            create: {
              formOptions: { persistForm: false },
              initialState: preset
                ? { ...preset, saveToStudio: true }
                : { model: id, duration, prompt, saveToStudio: true },
              mutationOptions,
            },
          }}
        />
      );
    }
    case "sound": {
      const id = z.enum(SoundEffectModelId).parse(model.id);
      const parsed = settings
        ? soundDefinitions.POST.requestSchema.safeParse({
            model: id,
            ...settings,
          })
        : undefined;
      const preset =
        parsed?.success && canUse(parsed.data.model) ? parsed.data : undefined;
      return (
        <EndpointsPage
          {...props}
          endpoint={soundDefinitions}
          widget={<StudioSound models={models} />}
          endpointOptions={{
            create: {
              formOptions: { persistForm: false },
              initialState: preset
                ? { ...preset, saveToStudio: true }
                : {
                    model: id,
                    prompt,
                    durationSeconds: getSoundEffectModel(id).defaultSeconds,
                    saveToStudio: true,
                  },
              mutationOptions,
            },
          }}
        />
      );
    }
    case "speech": {
      const id = z.enum(TtsModelId).parse(model.id);
      const text =
        typeof settings?.text === "string" ? settings.text : undefined;
      const language = ttsLanguageSchema.safeParse(settings?.language).data;
      return (
        <EndpointsPage
          {...props}
          endpoint={ttsDefinitions}
          widget={<StudioSpeech models={models} />}
          endpointOptions={{
            create: {
              formOptions: { persistForm: false },
              initialState: { voiceId: id, text, language, saveToStudio: true },
              mutationOptions,
            },
          }}
        />
      );
    }
    case "transcribe": {
      const language = sttLanguageSchema.safeParse(settings?.language).data;
      const id = z
        .enum(SttModelId)
        .parse(
          (requested && models.some((m) => m.id === requested)
            ? model
            : (defaultSttModel(models, language) ?? model)
          ).id,
        );
      return (
        <EndpointsPage
          {...props}
          endpoint={sttDefinitions}
          widget={<StudioTranscribe models={models} />}
          endpointOptions={{
            create: {
              formOptions: { persistForm: false },
              initialState: { modelId: id, language, saveToStudio: true },
              mutationOptions,
            },
          }}
        />
      );
    }
  }
}

export function CreatePageClient(data: CreatePageData): JSX.Element {
  // A new "Run again" preset remounts the form with those values.
  const search = useSearchParams();
  const preset = search.get(CREATE_SETTINGS_PARAM) ?? "";
  const mode = search.get(IMAGE_MODE_PARAM) ?? "";
  return (
    <StudioShell locale={data.locale} kind={data.kind}>
      {/* Desktop: the history panel takes the form card's height and
          scrolls on its own, so a long history never pushes the license
          table and the guide below out of reach. */}
      <Div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-6">
        <Div className="min-w-0 rounded-2xl border bg-card shadow-sm">
          <GenerationForm key={`${data.kind}:${mode}:${preset}`} {...data} />
        </Div>
        <Div className="relative min-w-0 overflow-hidden rounded-2xl border bg-card lg:min-h-[32rem]">
          <Div className="studio-history-panel max-h-[min(40rem,75svh)] overflow-y-auto px-4 pb-6 sm:px-6 lg:absolute lg:inset-0 lg:max-h-none lg:overscroll-contain">
            <StudioHistory
              locale={data.locale}
              user={data.user}
              platform={data.platform}
              kind={data.kind}
              initialData={data.history}
            />
          </Div>
          <Div
            aria-hidden={true}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 rounded-b-2xl bg-gradient-to-t from-card to-transparent"
          />
        </Div>
      </Div>
      <CommercialUseOverview
        locale={data.locale}
        rows={data.commercialUse}
        className="mt-8 scroll-mt-24 sm:mt-10"
      />
      <CreateAnswerSection
        locale={data.locale}
        kind={data.kind}
        models={data.models}
      />
    </StudioShell>
  );
}
