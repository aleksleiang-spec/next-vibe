/**
 * Shared model row: icon tile, name with badges, a subtitle line and a
 * trailing slot (price, check). The skill/chat ModelSelector cards and the
 * media ModelPicker both render it, so every model list looks the same.
 * Layout only: the caller wraps it in its own clickable element.
 */

import { Div } from "next-vibe/ui/components/div";
import { Span } from "next-vibe/ui/components/span";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import { Icon } from "next-vibe/unified-ui/widgets/form-fields/icon-field/icon-component";
import type { IconKey } from "next-vibe/unified-ui/widgets/form-fields/icon-field/icons";
import type { JSX, ReactNode } from "react";

import { CONTENT_DISPLAY } from "../../skills/enum";
import type { scopedTranslation } from "../i18n";

export function ModelRowContent({
  icon,
  name,
  nameSuffix,
  badges,
  subtitle,
  trailing,
  selected = false,
  nameClassName,
}: {
  icon: IconKey;
  name: string;
  /** Muted text right after the name, e.g. the API provider of a duplicate. */
  nameSuffix?: string | null;
  badges?: ReactNode;
  subtitle?: ReactNode;
  trailing?: ReactNode;
  selected?: boolean;
  nameClassName?: string;
}): JSX.Element {
  return (
    <>
      <Span
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
          selected ? "bg-primary text-primary-foreground" : "bg-muted",
        )}
      >
        <Icon icon={icon} className="h-4 w-4" />
      </Span>

      <Span className="flex min-w-0 flex-1 flex-col">
        <Span className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5">
          <Span
            className={cn(
              "max-w-full truncate text-sm font-medium",
              selected && "text-primary",
              nameClassName,
            )}
          >
            {name}
            {nameSuffix ? (
              <Span className="font-normal text-muted-foreground">{` (${nameSuffix})`}</Span>
            ) : null}
          </Span>
          {badges}
        </Span>
        {subtitle ? (
          <Span className="truncate text-[11px] text-muted-foreground">
            {subtitle}
          </Span>
        ) : null}
      </Span>

      {trailing ? (
        <Span className="flex shrink-0 items-center gap-1.5">{trailing}</Span>
      ) : null}
    </>
  );
}

/** One line per filter level: what mainstream, open and uncensored mean. */
export function ContentTierHelp({
  t,
  className,
}: {
  t: ReturnType<typeof scopedTranslation.scopedT>["t"];
  className?: string;
}): JSX.Element {
  return (
    <Div
      className={cn(
        "flex flex-col gap-1 rounded-md bg-muted/40 px-2.5 py-2",
        className,
      )}
    >
      {CONTENT_DISPLAY.map((tier) => (
        <Div key={tier.value} className="flex items-start gap-2 text-[11px]">
          <Icon
            icon={tier.icon}
            className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground"
          />
          <Span className="leading-snug text-muted-foreground">
            <Span className="font-semibold text-foreground">
              {t(tier.label)}
            </Span>
            {tier.help ? ` - ${t(tier.help)}` : null}
          </Span>
        </Div>
      ))}
    </Div>
  );
}
