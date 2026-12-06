/**
 * Public generation pages: /[locale]/create/<kind>.
 * One page per media job, full control over model and options. Every
 * user-facing "generate with X" link points here (never at /tools/*).
 *
 * Client-safe: no server-only imports.
 */

import {
  type StudioSettings,
  studioSettingsSchema,
} from "next-vibe/agent/media-studio/settings";

/** URL segment of each create page. */
export const CREATE_KINDS = [
  "image",
  "video",
  "music",
  "sound",
  "speech",
  "transcribe",
] as const;

export type CreateKind = (typeof CREATE_KINDS)[number];

export function isCreateKind(value: string): value is CreateKind {
  return CREATE_KINDS.some((kind) => kind === value);
}

/** Form field that holds the model/voice selection on each page. */
export const CREATE_MODEL_PARAM: Record<CreateKind, string> = {
  image: "model",
  video: "model",
  music: "model",
  sound: "model",
  speech: "voiceId",
  transcribe: "modelId",
};

/** Link to a create page, optionally with a model/voice preselected. */
export function createHref(
  locale: string,
  kind: CreateKind,
  modelId?: string,
): string {
  const base = `/${locale}/create/${kind}`;
  if (modelId === undefined) {
    return base;
  }
  return `${base}?${CREATE_MODEL_PARAM[kind]}=${encodeURIComponent(modelId)}`;
}

/** Query param carrying the JSON form values to run again. */
export const CREATE_SETTINGS_PARAM = "settings";

/** What the image page does: create from a prompt, edit a picture, or upscale it. */
export const IMAGE_MODES = ["generate", "edit", "upscale"] as const;

export type ImageMode = (typeof IMAGE_MODES)[number];

/** Query param selecting the image page mode. */
export const IMAGE_MODE_PARAM = "mode";

export function parseImageMode(raw: string | null): ImageMode {
  return IMAGE_MODES.find((mode) => mode === raw) ?? "generate";
}

/** Link to a create page with the form prefilled from an earlier run. */
export function rerunHref(
  locale: string,
  kind: CreateKind,
  settings: StudioSettings,
  mode?: ImageMode,
): string {
  const modeParam =
    kind === "image" && mode && mode !== "generate"
      ? `${IMAGE_MODE_PARAM}=${mode}&`
      : "";
  return `/${locale}/create/${kind}?${modeParam}${CREATE_SETTINGS_PARAM}=${encodeURIComponent(JSON.stringify(settings))}`;
}

/** Image page in edit or upscale mode with `imageUrl` as the source picture. */
export function imageToolHref(
  locale: string,
  mode: Exclude<ImageMode, "generate">,
  imageUrl: string,
): string {
  return rerunHref(locale, "image", { inputMediaUrl: imageUrl }, mode);
}

/** Reads a "Run again" preset from the URL; null for missing or broken JSON. */
export function parseSettingsParam(raw: string | null): StudioSettings | null {
  if (!raw) {
    return null;
  }
  try {
    const parsed = studioSettingsSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
