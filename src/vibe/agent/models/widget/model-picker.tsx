/**
 * Model Picker: choose one model from a fixed list (media studio tools).
 *
 * The ModelSelector (skills, chat settings) builds its list from selection
 * filters; this picker gets the exact list a page may use, with prices the
 * caller computed from the catalog, and adds search, sorting (price, newest,
 * name, quality, speed) and grouping (filter level, provider, license, price
 * tier). Rows reuse the selector's ModelRowContent, tier labels and badges.
 */

"use client";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { Badge } from "next-vibe/ui/components/badge";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { ArrowDown } from "next-vibe/ui/components/icons/ArrowDown";
import { ArrowUp } from "next-vibe/ui/components/icons/ArrowUp";
import { Check } from "next-vibe/ui/components/icons/Check";
import { ChevronsUpDown } from "next-vibe/ui/components/icons/ChevronsUpDown";
import { Search } from "next-vibe/ui/components/icons/Search";
import { X } from "next-vibe/ui/components/icons/X";
import { Zap } from "next-vibe/ui/components/icons/Zap";
import { Input } from "next-vibe/ui/components/input";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "next-vibe/ui/components/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "next-vibe/ui/components/select";
import { Span } from "next-vibe/ui/components/span";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import { Icon } from "next-vibe/unified-ui/widgets/form-fields/icon-field/icon-component";
import type { IconKey } from "next-vibe/unified-ui/widgets/form-fields/icon-field/icons";
import type { JSX, ReactElement } from "react";
import { useId, useMemo, useRef, useState } from "react";

import {
  CONTENT_DISPLAY,
  ContentLevel,
  type ContentLevelValue,
  INTELLIGENCE_DISPLAY,
  type IntelligenceLevelValue,
  ModelSortDirection,
  type ModelSortDirectionValue,
  PRICE_DISPLAY,
} from "../../skills/enum";
import { CommercialUse, type CommercialUseInfo } from "../commercial-use/enum";
import { scopedTranslation as commercialUseTranslation } from "../commercial-use/i18n";
import { CommercialUseBadge } from "../commercial-use/widget/commercial-use-label";
import {
  ModelPickerGroup,
  ModelPickerGroupOptions,
  type ModelPickerGroupValue,
  ModelPickerSort,
  ModelPickerSortOptions,
  type ModelPickerSortValue,
} from "../enum";
import { scopedTranslation } from "../i18n";
import { modelProviders } from "../models";
import { ContentTierHelp, ModelRowContent } from "./model-row";

/** One selectable model. Serializable: pages build it on the server. */
export interface ModelPickerItem {
  id: string;
  name: string;
  icon: IconKey;
  /** Model maker id (modelProviders key) */
  provider: string;
  content: typeof ContentLevelValue;
  intelligence: typeof IntelligenceLevelValue;
  /** Tagged fast in the catalog */
  fast: boolean;
  /** YYYY-MM-DD the model joined the catalog; null when older than the log */
  addedAt: string | null;
  /** Credits per unit, for sorting and price tiers */
  price: number;
  /** Display price with its unit, e.g. "1.6 credits / image" */
  priceLabel: string;
  commercialUse?: CommercialUseInfo;
  /** Short extra fact, e.g. "Needs an input image" */
  note?: string;
  /** Voices only: enables the language and gender filters and family groups */
  voice?: ModelPickerVoice;
}

export interface ModelPickerVoice {
  gender: "male" | "female" | "neutral" | null;
  /** Base language the voice was recorded in, when known */
  nativeLanguage: string | null;
  /** Base languages the voice can read */
  languages: readonly string[];
  /** Model family, e.g. "ElevenLabs v3" */
  family: string;
}

const ALL = "all" as const;
const GENDERS = ["female", "male", "neutral"] as const;

export interface ModelPickerProps {
  items: ModelPickerItem[];
  value: string | undefined;
  onChange: (id: string) => void;
  /** Visible label above the trigger */
  label: string;
  locale: CountryLanguage;
  disabled?: boolean;
  /** Single element under the list (closes the picker when clicked) */
  footer?: ReactElement;
  defaultSort?: typeof ModelPickerSortValue;
  defaultGroup?: typeof ModelPickerGroupValue;
}

/** Models added this many days ago or less get a "New" badge. */
const NEW_MODEL_DAYS = 30;
const DAY_MS = 86_400_000;

const DEFAULT_DIRECTION: Record<
  typeof ModelPickerSortValue,
  typeof ModelSortDirectionValue
> = {
  [ModelPickerSort.PRICE]: ModelSortDirection.ASC,
  [ModelPickerSort.NEWEST]: ModelSortDirection.DESC,
  [ModelPickerSort.NAME]: ModelSortDirection.ASC,
  [ModelPickerSort.QUALITY]: ModelSortDirection.DESC,
  [ModelPickerSort.SPEED]: ModelSortDirection.DESC,
};

/** Filter-level groups lead with the least filtered models. */
export const CONTENT_GROUP_ORDER = [
  ContentLevel.UNCENSORED,
  ContentLevel.OPEN,
  ContentLevel.MAINSTREAM,
] as const;

const LICENSE_ORDER = [
  CommercialUse.ALLOWED,
  CommercialUse.RESTRICTED,
  CommercialUse.UNCLEAR,
] as const;

const LICENSE_DOT = {
  [CommercialUse.ALLOWED]: "bg-emerald-500",
  [CommercialUse.RESTRICTED]: "bg-amber-500",
  [CommercialUse.UNCLEAR]: "bg-muted-foreground/60",
};

const CONTENT_TONE: Record<typeof ContentLevelValue, string> = {
  [ContentLevel.MAINSTREAM]: "",
  [ContentLevel.OPEN]: "border-sky-400/60 text-sky-700 dark:text-sky-300",
  [ContentLevel.UNCENSORED]:
    "border-rose-400/60 text-rose-700 dark:text-rose-300",
};

interface PickerGroup {
  key: string;
  label: string;
  icon?: IconKey;
  dot?: string;
  items: ModelPickerItem[];
}

function intelligenceRank(item: ModelPickerItem): number {
  return INTELLIGENCE_DISPLAY.findIndex((d) => d.value === item.intelligence);
}

function sortItems(
  items: ModelPickerItem[],
  sort: typeof ModelPickerSortValue,
  direction: typeof ModelSortDirectionValue,
  locale: CountryLanguage,
): ModelPickerItem[] {
  const sign = direction === ModelSortDirection.ASC ? 1 : -1;
  const byPrice = (a: ModelPickerItem, b: ModelPickerItem): number =>
    a.price - b.price || a.name.localeCompare(b.name, locale);
  return items.toSorted((a, b) => {
    switch (sort) {
      case ModelPickerSort.NEWEST: {
        // Undated (older than the change log) always last
        if (a.addedAt === b.addedAt) {
          return byPrice(a, b);
        }
        if (a.addedAt === null) {
          return 1;
        }
        if (b.addedAt === null) {
          return -1;
        }
        return sign * a.addedAt.localeCompare(b.addedAt);
      }
      case ModelPickerSort.NAME:
        return sign * a.name.localeCompare(b.name, locale);
      case ModelPickerSort.QUALITY:
        return (
          sign * (intelligenceRank(a) - intelligenceRank(b)) || byPrice(a, b)
        );
      case ModelPickerSort.SPEED: {
        // Fast-tagged first, then the quicker tier
        const speed = (item: ModelPickerItem): number =>
          (item.fast ? 10 : 0) - intelligenceRank(item);
        return sign * (speed(a) - speed(b)) || byPrice(a, b);
      }
      default:
        return sign * (a.price - b.price) || a.name.localeCompare(b.name);
    }
  });
}

/** Price tier by rank within this list: cheapest third, middle, top third. */
function priceTierIndex(item: ModelPickerItem, sortedPrices: number[]): number {
  const rank = sortedPrices.findIndex((price) => price >= item.price);
  return Math.min(2, Math.floor((rank * 3) / sortedPrices.length));
}

function addedLabel(date: string, locale: CountryLanguage): string {
  return new Intl.DateTimeFormat(locale.split("-")[0], {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

/** Maker, sort detail and note; on phones the price moves here too. */
function subtitle(item: ModelPickerItem, extra: string | null): JSX.Element {
  return (
    <>
      <Span className="font-medium text-foreground/80 sm:hidden">
        {`${item.priceLabel} · `}
      </Span>
      {[modelProviders[item.provider]?.name ?? item.provider, extra, item.note]
        .filter((part) => part)
        .join(" · ")}
    </>
  );
}

/** Groupings this list has data for (two or more distinct groups). */
export function modelPickerGroupOptions(
  items: readonly ModelPickerItem[],
): typeof ModelPickerGroupOptions {
  return ModelPickerGroupOptions.filter((option) => {
    switch (option.value) {
      case ModelPickerGroup.CONTENT:
        return new Set(items.map((item) => item.content)).size > 1;
      case ModelPickerGroup.PROVIDER:
        return new Set(items.map((item) => item.provider)).size > 1;
      case ModelPickerGroup.LICENSE:
        return items.some((item) => item.commercialUse);
      case ModelPickerGroup.PRICE_TIER:
        return new Set(items.map((item) => item.price)).size > 2;
      case ModelPickerGroup.FAMILY:
        return (
          new Set(items.flatMap((item) => item.voice?.family ?? [])).size > 1
        );
      default:
        return true;
    }
  });
}

/**
 * The requested grouping when the list supports it. Voices that all share
 * one filter level fall back to their family, everything else to none.
 */
export function resolveModelPickerGroup(
  items: readonly ModelPickerItem[],
  requested: typeof ModelPickerGroupValue,
): typeof ModelPickerGroupValue {
  const options = modelPickerGroupOptions(items);
  const available = (value: typeof ModelPickerGroupValue): boolean =>
    options.some((option) => option.value === value);
  if (available(requested)) {
    return requested;
  }
  return available(ModelPickerGroup.FAMILY)
    ? ModelPickerGroup.FAMILY
    : ModelPickerGroup.NONE;
}

export function ModelPicker({
  items,
  value,
  onChange,
  label,
  locale,
  disabled = false,
  footer,
  defaultSort = ModelPickerSort.PRICE,
  defaultGroup = ModelPickerGroup.CONTENT,
}: ModelPickerProps): JSX.Element | null {
  const { t } = scopedTranslation.scopedT(locale);
  const { t: licenseT } = commercialUseTranslation.scopedT(locale);
  const triggerId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState(defaultSort);
  const [direction, setDirection] = useState(DEFAULT_DIRECTION[defaultSort]);
  const [group, setGroup] = useState(defaultGroup);
  const viewerLanguage = locale.split("-")[0] ?? locale;
  const voiceLanguages = useMemo(() => {
    const names = new Intl.DisplayNames([viewerLanguage], {
      type: "language",
    });
    const counts = new Map<string, number>();
    for (const item of items) {
      for (const language of item.voice?.languages ?? []) {
        counts.set(language, (counts.get(language) ?? 0) + 1);
      }
    }
    return [...counts]
      .map(([code, count]) => ({
        code,
        count,
        label: names.of(code) ?? code,
      }))
      .toSorted(
        (a, b) =>
          Number(b.code === viewerLanguage) -
            Number(a.code === viewerLanguage) ||
          a.label.localeCompare(b.label, viewerLanguage),
      );
  }, [items, viewerLanguage]);
  const [language, setLanguage] = useState(
    voiceLanguages.some((entry) => entry.code === viewerLanguage)
      ? viewerLanguage
      : ALL,
  );
  const [gender, setGender] = useState<(typeof GENDERS)[number] | typeof ALL>(
    ALL,
  );
  const genderChoices: ((typeof GENDERS)[number] | typeof ALL)[] = [
    ALL,
    ...GENDERS.filter((option) =>
      items.some((item) => item.voice?.gender === option),
    ),
  ];
  // Fixed when the picker opens, so badges never differ between renders
  const [now, setNow] = useState(0);
  // A footer link jumps elsewhere on the page: no focus return to the trigger
  const leaving = useRef(false);

  // Only offer what the data can answer for this list
  const sortOptions = useMemo(
    () =>
      ModelPickerSortOptions.filter((option) => {
        switch (option.value) {
          case ModelPickerSort.NEWEST:
            return items.some((item) => item.addedAt !== null);
          case ModelPickerSort.QUALITY:
            return new Set(items.map((item) => item.intelligence)).size > 1;
          case ModelPickerSort.SPEED:
            return (
              items.some((item) => item.fast) &&
              items.some((item) => !item.fast)
            );
          default:
            return true;
        }
      }),
    [items],
  );
  const groupOptions = useMemo(() => modelPickerGroupOptions(items), [items]);
  const activeGroup = resolveModelPickerGroup(items, group);

  const groups = useMemo((): PickerGroup[] => {
    const q = query.trim().toLowerCase();
    const matches = q
      ? items.filter(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            item.id.toLowerCase().includes(q) ||
            (modelProviders[item.provider]?.name ?? item.provider)
              .toLowerCase()
              .includes(q),
        )
      : items;
    const filtered = matches.filter(
      (item) =>
        !item.voice ||
        ((language === ALL || item.voice.languages.includes(language)) &&
          (gender === ALL || item.voice.gender === gender)),
    );
    const ordered = sortItems(filtered, sort, direction, locale);
    // A voice recorded in the chosen language reads it most naturally: first
    const sorted =
      language === ALL
        ? ordered
        : ordered.toSorted(
            (a, b) =>
              Number(b.voice?.nativeLanguage === language) -
              Number(a.voice?.nativeLanguage === language),
          );
    const bucket = (
      keyOf: (item: ModelPickerItem) => string,
      describe: (key: string) => Omit<PickerGroup, "key" | "items">,
      order?: readonly string[],
    ): PickerGroup[] => {
      const map = new Map<string, ModelPickerItem[]>();
      for (const item of sorted) {
        const key = keyOf(item);
        map.set(key, [...(map.get(key) ?? []), item]);
      }
      const keys = order
        ? [
            ...order.filter((key) => map.has(key)),
            ...[...map.keys()].filter((key) => !order.includes(key)),
          ]
        : [...map.keys()];
      return keys.map((key) => ({
        key,
        ...describe(key),
        items: map.get(key) ?? [],
      }));
    };
    switch (activeGroup) {
      case ModelPickerGroup.CONTENT:
        return bucket(
          (item) => item.content,
          (key) => {
            const tier = CONTENT_DISPLAY.find((d) => d.value === key);
            return {
              label: tier ? t(tier.label) : key,
              icon: tier?.icon,
            };
          },
          CONTENT_GROUP_ORDER,
        );
      case ModelPickerGroup.PROVIDER:
        // Group order follows the sort: the provider of the first row leads
        return bucket(
          (item) => item.provider,
          (key) => ({
            label: modelProviders[key]?.name ?? key,
            icon: modelProviders[key]?.icon,
          }),
        );
      case ModelPickerGroup.LICENSE:
        return bucket(
          (item) => item.commercialUse?.status ?? "",
          (key) => {
            const status = LICENSE_ORDER.find((s) => s === key);
            return status
              ? { label: licenseT(status), dot: LICENSE_DOT[status] }
              : { label: t("picker.licenseUnknown"), dot: "bg-border" };
          },
          LICENSE_ORDER,
        );
      case ModelPickerGroup.FAMILY:
        return bucket(
          (item) => item.voice?.family ?? "",
          (key) => ({ label: key }),
        );
      case ModelPickerGroup.PRICE_TIER: {
        const prices = items
          .map((item) => item.price)
          .toSorted((a, b) => a - b);
        const tiers = PRICE_DISPLAY.map((d) => d.value);
        return bucket(
          (item) => tiers[priceTierIndex(item, prices)] ?? "",
          (key) => {
            const tier = PRICE_DISPLAY.find((d) => d.value === key);
            return { label: tier ? t(tier.label) : key, icon: tier?.icon };
          },
          direction === ModelSortDirection.DESC &&
            sort === ModelPickerSort.PRICE
            ? tiers.toReversed()
            : tiers,
        );
      }
      default:
        return [{ key: "all", label: "", items: sorted }];
    }
  }, [
    items,
    query,
    sort,
    direction,
    activeGroup,
    locale,
    language,
    gender,
    t,
    licenseT,
  ]);

  const selected = items.find((item) => item.id === value);
  if (items.length === 0) {
    return null;
  }
  const shown = groups.reduce((sum, g) => sum + g.items.length, 0);
  const showHeaders = groups.length > 1;

  const pickSort = (next: typeof ModelPickerSortValue): void => {
    if (next === sort) {
      setDirection(
        direction === ModelSortDirection.ASC
          ? ModelSortDirection.DESC
          : ModelSortDirection.ASC,
      );
      return;
    }
    setSort(next);
    setDirection(DEFAULT_DIRECTION[next]);
  };

  const languageName = (code: string): string =>
    voiceLanguages.find((entry) => entry.code === code)?.label ?? code;
  const detail = (item: ModelPickerItem): string | null => {
    if (
      item.voice &&
      (sort === ModelPickerSort.PRICE || sort === ModelPickerSort.NAME)
    ) {
      return (
        [
          item.voice.gender ? t(`picker.voice.${item.voice.gender}`) : null,
          item.voice.nativeLanguage
            ? languageName(item.voice.nativeLanguage)
            : null,
        ]
          .filter((part) => part)
          .join(" · ") || null
      );
    }
    switch (sort) {
      case ModelPickerSort.NEWEST:
        return item.addedAt
          ? t("picker.added", { date: addedLabel(item.addedAt, locale) })
          : null;
      case ModelPickerSort.QUALITY:
      case ModelPickerSort.SPEED: {
        const tier = INTELLIGENCE_DISPLAY.find(
          (d) => d.value === item.intelligence,
        );
        return tier ? t(tier.label) : null;
      }
      default:
        return null;
    }
  };

  const isNew = (item: ModelPickerItem): boolean =>
    now > 0 &&
    item.addedAt !== null &&
    now - Date.parse(`${item.addedAt}T00:00:00Z`) <= NEW_MODEL_DAYS * DAY_MS;

  const badges = (item: ModelPickerItem, inList: boolean): JSX.Element => (
    <>
      {inList &&
        language !== ALL &&
        item.voice?.nativeLanguage === language && (
          <Badge
            variant="outline"
            className="h-4 shrink-0 border-emerald-500/60 px-1.5 text-[9px] font-medium text-emerald-700 dark:text-emerald-300"
          >
            {t("picker.voice.native")}
          </Badge>
        )}
      {inList && isNew(item) && (
        <Badge className="h-4 shrink-0 px-1.5 text-[9px]">
          {t("picker.isNew")}
        </Badge>
      )}
      {item.content !== ContentLevel.MAINSTREAM &&
        (!inList || activeGroup !== ModelPickerGroup.CONTENT) && (
          <Badge
            variant="outline"
            className={cn(
              "h-4 shrink-0 px-1.5 text-[9px] font-medium",
              CONTENT_TONE[item.content],
            )}
          >
            {t(
              CONTENT_DISPLAY.find((d) => d.value === item.content)?.label ??
                "tiers.content.mainstream",
            )}
          </Badge>
        )}
      {item.fast && (
        <Span title={t("picker.fast")} className="inline-flex shrink-0">
          <Zap
            aria-label={t("picker.fast")}
            className="h-3 w-3 text-amber-500"
          />
        </Span>
      )}
      {(!inList || activeGroup !== ModelPickerGroup.LICENSE) && (
        <CommercialUseBadge info={item.commercialUse} locale={locale} />
      )}
    </>
  );

  return (
    <Div className="flex min-w-0 flex-col gap-2">
      <Span
        id={`${triggerId}-label`}
        className="text-sm font-medium leading-none"
      >
        {label}
      </Span>
      <Popover
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (next) {
            setNow(Date.now());
          } else {
            setQuery("");
          }
        }}
      >
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            aria-expanded={open}
            aria-label={selected ? `${label}: ${selected.name}` : label}
            data-testid="model-picker-trigger"
            disabled={disabled}
            className="h-auto min-h-14 w-full justify-start gap-2.5 rounded-lg px-2.5 py-2 text-left font-normal whitespace-normal"
          >
            {selected ? (
              <ModelRowContent
                icon={selected.icon}
                name={selected.name}
                badges={badges(selected, false)}
                subtitle={subtitle(selected, null)}
                trailing={
                  <>
                    <Span className="hidden text-xs font-medium tabular-nums text-foreground sm:inline">
                      {selected.priceLabel}
                    </Span>
                    <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
                  </>
                }
              />
            ) : (
              <>
                <Span className="flex-1 text-sm text-muted-foreground">
                  {t("picker.choose")}
                </Span>
                <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
              </>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          side="bottom"
          sideOffset={6}
          avoidCollisions
          collisionPadding={12}
          onCloseAutoFocus={(event) => {
            if (leaving.current) {
              event.preventDefault();
              leaving.current = false;
            }
          }}
          className="flex w-[max(var(--radix-popover-trigger-width),24rem)] max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden p-0 max-h-[min(36rem,var(--radix-popper-available-height))]"
        >
          {/* Search */}
          <Div className="relative border-b p-2">
            <Search className="pointer-events-none absolute left-4.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("picker.searchPlaceholder")}
              aria-label={t("picker.searchPlaceholder")}
              className="h-9 border-0 bg-muted/50 pl-8 pr-8 text-sm shadow-none focus-visible:ring-1"
            />
            {query && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={t("picker.clearSearch")}
                className="absolute right-3.5 top-1/2 h-6 w-6 -translate-y-1/2 p-0"
                onClick={() => setQuery("")}
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            )}
          </Div>

          {/* Sort + group */}
          <Div className="flex flex-col gap-2 border-b px-3 py-2.5">
            <ChipRow label={t("picker.sortBy")}>
              {sortOptions.map((option) => {
                const active = option.value === sort;
                return (
                  <Button
                    key={option.value}
                    type="button"
                    size="sm"
                    variant={active ? "default" : "outline"}
                    aria-pressed={active}
                    data-testid={`model-picker-sort-${option.value}`}
                    className="h-7 gap-1 rounded-full px-2.5 text-xs"
                    onClick={() => pickSort(option.value)}
                  >
                    {t(option.label)}
                    {active &&
                      (direction === ModelSortDirection.ASC ? (
                        <ArrowUp className="h-3 w-3" />
                      ) : (
                        <ArrowDown className="h-3 w-3" />
                      ))}
                  </Button>
                );
              })}
            </ChipRow>
            {voiceLanguages.length > 0 && (
              <Div className="flex items-center gap-2">
                <Span className="min-w-12 shrink-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground sm:w-[5.5rem]">
                  {t("picker.voice.language")}
                </Span>
                <Select
                  value={language}
                  onValueChange={(next) => setLanguage(next)}
                >
                  <SelectTrigger
                    data-testid="model-picker-language"
                    className="h-7 w-auto min-w-36 gap-2 rounded-full px-3 text-xs"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent position="popper" className="z-[510] max-h-72">
                    <SelectItem value={ALL}>
                      {t("picker.voice.allLanguages")}
                    </SelectItem>
                    {voiceLanguages.map((entry) => (
                      <SelectItem key={entry.code} value={entry.code}>
                        {`${entry.label} (${entry.count})`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Div>
            )}
            {genderChoices.length > 2 && (
              <ChipRow label={t("picker.voice.gender")}>
                {genderChoices.map((option) => {
                  const active = option === gender;
                  return (
                    <Button
                      key={option}
                      type="button"
                      size="sm"
                      variant={active ? "secondary" : "ghost"}
                      aria-pressed={active}
                      data-testid={`model-picker-gender-${option}`}
                      className={cn(
                        "h-7 rounded-full px-2.5 text-xs",
                        active
                          ? "border border-primary/30 bg-primary/10 text-primary hover:bg-primary/15"
                          : "border border-transparent text-muted-foreground",
                      )}
                      onClick={() => setGender(option)}
                    >
                      {t(`picker.voice.${option}`)}
                    </Button>
                  );
                })}
              </ChipRow>
            )}
            {groupOptions.length > 1 && (
              <ChipRow label={t("picker.groupBy")}>
                {groupOptions.map((option) => {
                  const active = option.value === activeGroup;
                  return (
                    <Button
                      key={option.value}
                      type="button"
                      size="sm"
                      variant={active ? "secondary" : "ghost"}
                      aria-pressed={active}
                      data-testid={`model-picker-group-${option.value}`}
                      className={cn(
                        "h-7 rounded-full px-2.5 text-xs",
                        active
                          ? "border border-primary/30 bg-primary/10 text-primary hover:bg-primary/15"
                          : "border border-transparent text-muted-foreground",
                      )}
                      onClick={() => setGroup(option.value)}
                    >
                      {t(option.label)}
                    </Button>
                  );
                })}
              </ChipRow>
            )}
          </Div>

          {/* List */}
          <Div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <Div className="px-3 pt-2 text-[11px] tabular-nums text-muted-foreground">
              {shown === items.length
                ? t(
                    voiceLanguages.length > 0
                      ? "picker.voice.count"
                      : "picker.count",
                    {
                      count: items.length,
                    },
                  )
                : t(
                    voiceLanguages.length > 0
                      ? "picker.voice.matching"
                      : "picker.matching",
                    { count: shown, total: items.length },
                  )}
            </Div>
            {shown === 0 ? (
              <Div className="px-3 py-8 text-center text-sm text-muted-foreground">
                {t("picker.noResults", { query: query.trim() })}
              </Div>
            ) : (
              <Div className="flex flex-col pb-2">
                {groups.map((g) => (
                  <Div key={g.key} className="flex flex-col">
                    {showHeaders && (
                      <Div className="sticky top-0 z-10 flex items-center gap-2 border-b border-border/60 bg-popover/95 px-3 py-1.5 backdrop-blur">
                        {g.dot ? (
                          <Span
                            aria-hidden={true}
                            className={cn("size-2 rounded-full", g.dot)}
                          />
                        ) : g.icon ? (
                          <Icon
                            icon={g.icon}
                            className="h-3.5 w-3.5 text-muted-foreground"
                          />
                        ) : null}
                        <Span className="text-xs font-semibold">{g.label}</Span>
                        <Span className="text-[11px] tabular-nums text-muted-foreground">
                          {g.items.length}
                        </Span>
                      </Div>
                    )}
                    <Div className="flex flex-col gap-0.5 px-1.5 pt-1">
                      {g.items.map((item) => {
                        const isSelected = item.id === value;
                        return (
                          <Button
                            key={item.id}
                            type="button"
                            variant="ghost"
                            aria-pressed={isSelected}
                            data-testid={`model-picker-option-${item.id}`}
                            className={cn(
                              "h-auto w-full justify-start gap-2.5 rounded-lg px-2 py-2 text-left font-normal whitespace-normal",
                              isSelected && "bg-primary/10 hover:bg-primary/15",
                            )}
                            onClick={() => {
                              onChange(item.id);
                              setOpen(false);
                              setQuery("");
                            }}
                          >
                            <ModelRowContent
                              icon={item.icon}
                              name={item.name}
                              selected={isSelected}
                              badges={badges(item, true)}
                              subtitle={subtitle(item, detail(item))}
                              trailing={
                                <>
                                  <Span className="hidden text-xs tabular-nums text-muted-foreground sm:inline">
                                    {item.priceLabel}
                                  </Span>
                                  <Check
                                    className={cn(
                                      "h-4 w-4 text-primary",
                                      !isSelected && "invisible",
                                    )}
                                  />
                                </>
                              }
                            />
                          </Button>
                        );
                      })}
                    </Div>
                  </Div>
                ))}
              </Div>
            )}
            {activeGroup === ModelPickerGroup.CONTENT && (
              <ContentTierHelp t={t} className="mx-3 mb-3" />
            )}
          </Div>
          {footer && (
            <Div
              className="border-t px-3 py-2 text-xs"
              onClick={() => {
                leaving.current = true;
              }}
            >
              <PopoverClose asChild>{footer}</PopoverClose>
            </Div>
          )}
        </PopoverContent>
      </Popover>
    </Div>
  );
}

function ChipRow({
  label,
  children,
}: {
  label: string;
  children: JSX.Element[];
}): JSX.Element {
  return (
    <Div className="flex items-start gap-2">
      <Span className="mt-1.5 min-w-12 shrink-0 sm:w-[5.5rem] text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </Span>
      <Div className="flex min-w-0 flex-wrap gap-1">{children}</Div>
    </Div>
  );
}
