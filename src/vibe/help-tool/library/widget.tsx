"use client";

import { Button } from "next-vibe/ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "next-vibe/ui/components/dialog";
import { Div, type DivKeyboardEvent } from "next-vibe/ui/components/div";
import { ChevronRight } from "next-vibe/ui/components/icons/ChevronRight";
import { Input } from "next-vibe/ui/components/input";
import { Link } from "next-vibe/ui/components/link";
import { Span } from "next-vibe/ui/components/span";
import { H1, H2, P } from "next-vibe/ui/components/typography";
import { useRouter } from "next-vibe/ui/hooks/use-navigation";
import { useWindowSize } from "next-vibe/ui/hooks/use-window-size";
import { getElementById } from "next-vibe/ui/lib/dom";
import { type JSX, useId, useState } from "react";

import type { UiJobId } from "../../core/definition/endpoints-meta";
import type { CountryLanguage } from "../../core/i18n/core/config";
import { cn } from "../../unified-ui/_shared/cn";
import { Icon } from "../../unified-ui/widgets/form-fields/icon-field/icon-component";
import { catalogJobs } from "../jobs";
import { textRank } from "../palette/model";
import { scopedTranslation } from "./i18n";
import {
  isLibraryEntry,
  type LibraryCatalog,
  type LibraryCatalogEntry,
  libraryPageHref,
} from "./schema";

export interface ToolsLibraryProps {
  catalog: LibraryCatalog;
  locale: CountryLanguage;
  job?: UiJobId;
  view?: string;
  onSelectJob: (job: UiJobId) => void;
  onSelectView: (view?: string) => void;
  onOpenTool: (route: string, args?: Record<string, string>) => void;
}

function openEntry(
  entry: LibraryCatalogEntry,
  catalog: LibraryCatalog,
  onOpenTool: ToolsLibraryProps["onOpenTool"],
): void {
  const companyId = entry.scope === "company" ? catalog.companyId : undefined;
  onOpenTool(
    entry.picker?.route ?? entry.route,
    companyId ? { companyId } : undefined,
  );
}

function ToolButton({
  entry,
  open,
  locale,
  id,
}: {
  entry: LibraryCatalogEntry;
  open: (entry: LibraryCatalogEntry) => void;
  locale: CountryLanguage;
  id?: string;
}): JSX.Element {
  const href = libraryPageHref(entry, locale);
  const className =
    "h-auto min-h-9 w-full min-w-0 justify-start gap-2 whitespace-normal rounded-none px-4 py-2 text-left font-normal";
  const content = (
    <>
      <Span className="min-w-0 flex-1 break-words">{entry.title}</Span>
      <ChevronRight
        className="size-4 shrink-0 text-muted-foreground"
        aria-hidden="true"
      />
    </>
  );
  if (href) {
    return (
      <Button asChild id={id} variant="ghost" className={className}>
        <Link href={href}>{content}</Link>
      </Button>
    );
  }
  return (
    <Button
      id={id}
      type="button"
      variant="ghost"
      className={className}
      onClick={() => open(entry)}
    >
      {content}
    </Button>
  );
}

export function ToolsLibrary(props: ToolsLibraryProps): JSX.Element {
  const { catalog, locale, job, view, onSelectJob, onSelectView, onOpenTool } =
    props;
  const { t } = scopedTranslation.scopedT(locale);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [peekRoute, setPeekRoute] = useState<string>();
  const { width } = useWindowSize();
  const idPrefix = useId();
  const labels = catalogJobs(locale);
  const jobLabel = labels.find(({ id }) => id === job);
  const counts = new Map(catalog.jobs.map(({ id, count }) => [id, count]));
  const value = query.trim();
  const libraryEntries = catalog.entries.filter(isLibraryEntry);
  const matching = libraryEntries.filter((entry) => {
    const label = labels.find(({ id }) => id === entry.job)?.name ?? "";
    return (
      !value ||
      [
        entry.title,
        entry.description,
        entry.categoryLabel,
        label,
        ...(entry.keywords ?? []),
      ].some((field) => textRank(field, value) > 0)
    );
  });
  const inJob = matching.filter((entry) => entry.job === job);
  const toolsInJob = libraryEntries.filter((entry) => entry.job === job);
  const views = toolsInJob.filter(
    (entry) =>
      !entry.picker &&
      (entry.kind === "collection" ||
        entry.kind === "report" ||
        entry.kind === "dashboard"),
  );
  const currentView = views.find(({ route }) => route === view);
  const visible = currentView
    ? inJob.filter(({ route }) => route === view)
    : inJob;
  const grouped = Map.groupBy(visible, (entry) => entry.categoryLabel);
  const ordered = [...grouped.values()].flat();
  const indexes = new Map(ordered.map(({ route }, index) => [route, index]));
  const selected = visible.find(({ route }) => route === peekRoute);
  const dockedPeek = width >= 1024 && selected;
  const open = (entry: LibraryCatalogEntry): void => {
    const href = libraryPageHref(entry, locale);
    if (href) {
      router.push(href);
    } else {
      openEntry(entry, catalog, onOpenTool);
    }
  };

  const handleKeys = (event: DivKeyboardEvent): void => {
    if (event.altKey || event.metaKey || event.ctrlKey || !ordered.length) {
      return;
    }
    const focusedId = event.target.closest?.("button, a")?.id;
    const prefix = `${idPrefix}-tool-`;
    const currentIndex = focusedId?.startsWith(prefix)
      ? Number(focusedId.slice(prefix.length))
      : -1;
    const current = ordered[Math.max(0, currentIndex)];
    if (event.key === " " && current) {
      event.preventDefault();
      setPeekRoute((previous) =>
        previous === current.route ? undefined : current.route,
      );
      return;
    }
    if (event.key !== "j" && event.key !== "k") {
      return;
    }
    event.preventDefault();
    const nextIndex =
      currentIndex < 0
        ? 0
        : Math.max(
            0,
            Math.min(
              ordered.length - 1,
              currentIndex + (event.key === "j" ? 1 : -1),
            ),
          );
    getElementById(`${idPrefix}-tool-${nextIndex}`)?.focus();
  };

  const filter = (
    <Input
      aria-label={t("filter")}
      placeholder={t("filter")}
      value={query}
      onChange={(event) => {
        setQuery(event.target.value);
        setPeekRoute(undefined);
      }}
      className="w-full sm:max-w-sm"
    />
  );

  if (!jobLabel || !counts.has(jobLabel.id)) {
    return (
      <Div className="mx-auto w-full max-w-7xl space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <Div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <Div className="min-w-0">
            <H1 className="text-2xl font-semibold sm:text-3xl lg:text-3xl">
              {t(catalog.selfOnly ? "yourLibrary" : "library")}
            </H1>
            <P className="text-sm text-muted-foreground">
              {t("count", { count: matching.length })}
            </P>
          </Div>
          {filter}
        </Div>
        {catalog.selfOnly ? (
          <Div className="grid gap-4 md:grid-cols-2">
            {[...Map.groupBy(matching, (entry) => entry.categoryLabel)].map(
              ([label, entries]) => (
                <Div
                  key={label}
                  className="min-w-0 overflow-hidden rounded-xl border bg-card"
                >
                  <Div className="flex items-center justify-between gap-2 border-b px-4 py-3">
                    <H2 className="min-w-0 text-sm font-semibold">{label}</H2>
                    <Span className="text-xs text-muted-foreground">
                      {entries.length}
                    </Span>
                  </Div>
                  {entries.map((entry) => (
                    <ToolButton
                      key={entry.route}
                      entry={entry}
                      open={open}
                      locale={locale}
                    />
                  ))}
                </Div>
              ),
            )}
          </Div>
        ) : (
          <Div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {labels.map((label) => {
              const tools = matching.filter((entry) => entry.job === label.id);
              if (tools.length === 0) {
                return null;
              }
              const previews = new Map<string, LibraryCatalogEntry>();
              for (const entry of tools) {
                if (!previews.has(entry.title)) {
                  previews.set(entry.title, entry);
                }
                if (previews.size === 5) {
                  break;
                }
              }
              return (
                <Div
                  key={label.id}
                  className="flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card"
                >
                  <Button
                    type="button"
                    variant="ghost"
                    className="h-auto justify-start gap-2 rounded-none border-b p-4 text-left"
                    onClick={() => onSelectJob(label.id)}
                  >
                    <Icon
                      icon={label.icon}
                      className="size-4 shrink-0 text-muted-foreground"
                    />
                    <Span className="min-w-0 flex-1 whitespace-normal font-semibold">
                      {label.name}
                    </Span>
                    <Span className="shrink-0 text-xs text-muted-foreground">
                      {tools.length}
                    </Span>
                  </Button>
                  <Div className="flex-1 py-1">
                    {[...previews.values()].map((entry) => (
                      <ToolButton
                        key={entry.route}
                        entry={entry}
                        open={open}
                        locale={locale}
                      />
                    ))}
                  </Div>
                  <Button
                    type="button"
                    variant="ghost"
                    className="h-auto justify-start rounded-none border-t px-4 py-2 text-left text-xs text-primary"
                    onClick={() => onSelectJob(label.id)}
                  >
                    {t("allCount", { count: counts.get(label.id) ?? 0 })}
                  </Button>
                </Div>
              );
            })}
          </Div>
        )}
        {matching.length === 0 && (
          <P className="text-sm text-muted-foreground">{t("empty")}</P>
        )}
      </Div>
    );
  }

  return (
    <Div
      className={cn(
        "grid min-w-0 gap-4 md:grid-cols-[minmax(12rem,16rem)_minmax(0,1fr)]",
        dockedPeek &&
          "lg:grid-cols-[minmax(12rem,16rem)_minmax(0,1fr)_minmax(15rem,22rem)]",
      )}
    >
      <Div className="min-w-0 space-y-2 border-b p-4 md:border-r md:border-b-0">
        <H2 className="text-base font-semibold">{jobLabel.name}</H2>
        <Div className="flex min-w-0 gap-1 overflow-x-auto md:flex-col md:overflow-visible">
          {views.map((entry) => (
            <Button
              key={entry.route}
              type="button"
              variant={view === entry.route ? "secondary" : "ghost"}
              aria-current={view === entry.route ? "page" : undefined}
              className="justify-start md:h-auto md:whitespace-normal md:py-2 md:text-left"
              onClick={() => onSelectView(entry.route)}
            >
              {entry.title}
            </Button>
          ))}
          <Button
            type="button"
            variant={currentView ? "ghost" : "secondary"}
            aria-current={currentView ? undefined : "page"}
            className="justify-start"
            onClick={() => onSelectView()}
          >
            {t("allCount", { count: toolsInJob.length })}
          </Button>
        </Div>
      </Div>
      <Div className="w-full min-w-0 space-y-4 p-4 md:pe-8">
        <H1 className="text-2xl font-semibold lg:text-3xl">
          {currentView?.title ?? jobLabel.question}
        </H1>
        {currentView?.description && (
          <P className="text-sm text-muted-foreground">
            {currentView.description}
          </P>
        )}
        {filter}
        <Div className="space-y-4" onKeyDown={handleKeys}>
          {[...grouped].map(([label, entries]) => (
            <Div
              key={label}
              className="overflow-hidden rounded-xl border bg-card"
            >
              <H2 className="border-b px-4 py-2 text-sm font-medium">
                {label}
              </H2>
              {entries.map((entry) => (
                <ToolButton
                  locale={locale}
                  key={entry.route}
                  id={`${idPrefix}-tool-${indexes.get(entry.route) ?? 0}`}
                  entry={entry}
                  open={open}
                />
              ))}
            </Div>
          ))}
        </Div>
        {visible.length === 0 && (
          <P className="text-sm text-muted-foreground">{t("empty")}</P>
        )}
      </Div>
      {dockedPeek && (
        <Div className="min-w-0 space-y-3 border-l bg-card p-4">
          <Div className="flex items-center justify-between gap-2">
            <H2 className="min-w-0 text-base font-semibold">
              {dockedPeek.title}
            </H2>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setPeekRoute(undefined)}
            >
              {t("close")}
            </Button>
          </Div>
          <P className="text-sm text-muted-foreground">
            {dockedPeek.description}
          </P>
          <Button type="button" onClick={() => open(dockedPeek)}>
            {t("openTool")}
          </Button>
        </Div>
      )}
      <Dialog
        open={selected !== undefined && !dockedPeek}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            setPeekRoute(undefined);
          }
        }}
      >
        {selected && !dockedPeek && (
          <DialogContent>
            <DialogTitle>{selected.title}</DialogTitle>
            <DialogDescription>{selected.description}</DialogDescription>
            <Button type="button" onClick={() => open(selected)}>
              {t("openTool")}
            </Button>
          </DialogContent>
        )}
      </Dialog>
    </Div>
  );
}
