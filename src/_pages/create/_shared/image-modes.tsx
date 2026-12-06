"use client";

import { resolveMediaSrc } from "next-vibe/agent/chat/storage/media-src";
import { Div } from "next-vibe/ui/components/div";
import { Image as ImageIcon } from "next-vibe/ui/components/icons/Image";
import { Maximize } from "next-vibe/ui/components/icons/Maximize";
import { Pencil } from "next-vibe/ui/components/icons/Pencil";
import { Image } from "next-vibe/ui/components/image";
import { Input } from "next-vibe/ui/components/input";
import { Label } from "next-vibe/ui/components/label";
import { Link } from "next-vibe/ui/components/link";
import { Nav } from "next-vibe/ui/components/nav";
import { Span } from "next-vibe/ui/components/span";
import { P } from "next-vibe/ui/components/typography";
import {
  useWidgetIsSubmitting,
  useWidgetLocale,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { type JSX, useId, useState } from "react";

import { scopedTranslation } from "../i18n";
import { IMAGE_MODE_PARAM, IMAGE_MODES, type ImageMode } from "./create-kinds";

const MODE_ICONS = {
  generate: ImageIcon,
  edit: Pencil,
  upscale: Maximize,
};

/** Create / Edit / Upscale switch at the top of the image page. */
export function ImageModeSwitch({ mode }: { mode: ImageMode }): JSX.Element {
  const locale = useWidgetLocale();
  const { t } = scopedTranslation.scopedT(locale);
  return (
    <Nav
      aria-label={t("imageModes.label")}
      className="grid grid-cols-3 gap-1 rounded-xl border bg-muted/40 p-1"
    >
      {IMAGE_MODES.map((item) => {
        const Icon = MODE_ICONS[item];
        const active = item === mode;
        return (
          <Link
            key={item}
            href={
              item === "generate"
                ? `/${locale}/create/image`
                : `/${locale}/create/image?${IMAGE_MODE_PARAM}=${item}`
            }
            aria-current={active ? "page" : undefined}
            className={`flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-2 text-sm font-medium ${active ? "bg-background font-semibold text-foreground shadow-sm" : "text-muted-foreground hover:bg-background hover:text-foreground"}`}
          >
            <Icon className="size-4 shrink-0" />
            <Span className="truncate">{t(`imageModes.${item}`)}</Span>
          </Link>
        );
      })}
    </Nav>
  );
}

/** Link field for the picture to edit or upscale, with a preview once set. */
export function SourceImageInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string | undefined;
  onChange: (url: string | undefined) => void;
}): JSX.Element {
  const locale = useWidgetLocale();
  const submitting = useWidgetIsSubmitting();
  const { t } = scopedTranslation.scopedT(locale);
  const id = useId();
  const hintId = useId();
  // A broken link hides the preview instead of showing a broken image.
  const [failed, setFailed] = useState<string | null>(null);
  const src = value?.trim() ? resolveMediaSrc(value.trim()) : undefined;
  return (
    <Div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type="url"
        placeholder="https://"
        value={value ?? ""}
        onChangeText={(text) => onChange(text.trim() || undefined)}
        required
        disabled={!!submitting}
        aria-describedby={hintId}
        className="min-h-11"
      />
      <P
        id={hintId}
        className="m-0 text-xs leading-relaxed text-muted-foreground"
      >
        {t("sourceHint")}
      </P>
      {src && failed !== src && (
        <Div className="overflow-hidden rounded-lg border bg-muted/40">
          <Image
            src={src}
            alt={label}
            width={512}
            height={512}
            unoptimized
            onError={() => setFailed(src)}
            className="max-h-56 w-full object-contain"
          />
        </Div>
      )}
    </Div>
  );
}
