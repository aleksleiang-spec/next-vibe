"use client";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { toIntlLocale } from "next-vibe/core/i18n/core/language-utils";
import type {
  JwtPayloadType,
  JwtPrivatePayloadType,
} from "next-vibe/identity/auth/types";
import { Button } from "next-vibe/ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "next-vibe/ui/components/dialog";
import { Div, type DivKeyboardEvent } from "next-vibe/ui/components/div";
import { ArrowLeft } from "next-vibe/ui/components/icons/ArrowLeft";
import { ArrowRight } from "next-vibe/ui/components/icons/ArrowRight";
import { History } from "next-vibe/ui/components/icons/History";
import { Library } from "next-vibe/ui/components/icons/Library";
import { Search } from "next-vibe/ui/components/icons/Search";
import { Sparkles } from "next-vibe/ui/components/icons/Sparkles";
import { User } from "next-vibe/ui/components/icons/User";
import { Zap } from "next-vibe/ui/components/icons/Zap";
import { Input, type InputKeyboardEvent } from "next-vibe/ui/components/input";
import { Li } from "next-vibe/ui/components/li";
import { LoadingBlock } from "next-vibe/ui/components/loading-block";
import { Span } from "next-vibe/ui/components/span";
import { H3 } from "next-vibe/ui/components/typography";
import { Ul } from "next-vibe/ui/components/ul";
import { useRouter } from "next-vibe/ui/hooks/use-navigation";
import { getElementById, querySelector } from "next-vibe/ui/lib/dom";
import { type JSX, useEffect, useId, useMemo, useRef, useState } from "react";

import { catalogJobs } from "../jobs";
import {
  type LibraryCatalog,
  type LibraryCatalogEntry,
  libraryPageHref,
} from "../library/schema";
import { RecordSearchRow } from "../record-search";
import { scopedTranslation } from "./i18n";
import {
  matchesTerms,
  nextResultId,
  paletteQueryForRoute,
  parseSearch,
  prefixes,
  rankTools,
  textRank,
} from "./model";
import {
  readRecent,
  type RecentDestination,
  recentDestinationId,
  rememberRecent,
  viewerSearchKey,
} from "./recent";
import {
  bindRecord,
  entriesByRoute,
  getLegacyRecordPicker,
  paletteRoutes,
  recordDestination,
  type RecordKind,
  type RecordMatch,
  resolveRecordTargets,
  routeKey,
} from "./record-targets";
import { refundedPaymentsArgs, useRecordMatches } from "./use-record-matches";

export interface SearchPaletteProps {
  catalog: LibraryCatalog | undefined;
  locale: CountryLanguage;
  user: JwtPayloadType;
  open: boolean;
  query: string;
  onOpenChange: (open: boolean) => void;
  onQueryChange: (query: string) => void;
  onOpenTool: (route: string, args?: Record<string, string>) => void;
}

const resultGroups = ["answer", "do", "records", "library", "recent"] as const;
type ResultGroup = (typeof resultGroups)[number];
type Group = ResultGroup | "all";

const liveStatus = { "aria-live": "polite", "aria-atomic": true } as const;
const resultIcons = {
  answer: Sparkles,
  do: Zap,
  records: User,
  library: Library,
  recent: History,
};
const recordPlaceholders = {
  customer: "peoplePlaceholder",
  payment: "paymentPlaceholder",
  sale: "salePlaceholder",
  bill: "billPlaceholder",
  invoice: "invoicePlaceholder",
  apiKey: "apiKeyPlaceholder",
} as const satisfies Record<RecordKind, string>;

interface Selection {
  scope: string;
  query: string;
  id: string;
}

interface ActivePicker {
  scope: string;
  route: string;
  previousQuery: string;
}

interface PaletteResult {
  id: string;
  title: string;
  description?: string;
  details?: string;
  category?: string;
  destination?: RecentDestination;
  pickerRoute?: string;
  record?: RecordMatch;
}

type PaletteT = ReturnType<typeof scopedTranslation.scopedT>["t"];

function useDebouncedRecordQuery(query: string): string {
  const [settled, setSettled] = useState(query);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(query), 180);
    return (): void => clearTimeout(timer);
  }, [query]);
  return settled === query ? settled : "";
}

function resultRowId(listId: string, id: string): string {
  return `${listId}-${encodeURIComponent(id)}`;
}

export function SearchPalette(props: SearchPaletteProps): JSX.Element | null {
  const { catalog, locale, user, open, onOpenChange } = props;
  const { t } = scopedTranslation.scopedT(locale);
  const inputId = useId();
  const previousFocus = useRef<HTMLElement | null>(null);
  const [selection, setSelection] = useState<Selection>();
  const [picker, setPicker] = useState<ActivePicker>();
  const [group, setGroup] = useState<Group>("all");
  if (user.isPublic) {
    return null;
  }
  const scope = catalog && viewerSearchKey(user, catalog);
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          setPicker(undefined);
          setGroup("all");
        }
        onOpenChange(next);
      }}
    >
      <DialogContent
        className="top-0 max-h-[100dvh] w-full max-w-[57.5rem] translate-y-0 gap-0 overflow-hidden rounded-none bg-popover p-0 text-popover-foreground sm:top-[min(8dvh,4.5rem)] sm:w-[calc(100%-2rem)] sm:rounded-xl"
        overlayClassName="bg-background/70 backdrop-blur-[1px]"
        onOpenAutoFocus={(event) => {
          previousFocus.current = querySelector<HTMLElement>(":focus");
          const input = getElementById(inputId);
          if (input) {
            event.preventDefault();
            input.focus();
            if (input instanceof HTMLInputElement) {
              input.setSelectionRange(input.value.length, input.value.length);
            }
          }
        }}
        onCloseAutoFocus={(event) => {
          if (previousFocus.current?.isConnected) {
            event.preventDefault();
            previousFocus.current.focus();
          }
        }}
      >
        <DialogTitle className="sr-only">{t("search")}</DialogTitle>
        <DialogDescription className="sr-only">
          {t("placeholder")}
        </DialogDescription>
        {open && catalog && scope ? (
          <PaletteContents
            {...props}
            catalog={catalog}
            user={user}
            t={t}
            scope={scope}
            inputId={inputId}
            group={group}
            setGroup={setGroup}
            selection={
              selection?.scope === scope && selection.query === props.query
                ? selection.id
                : undefined
            }
            setSelection={setSelection}
            picker={picker?.scope === scope ? picker : undefined}
            setPicker={setPicker}
          />
        ) : (
          <LoadingBlock announce size="sm" message={t("loading")} />
        )}
      </DialogContent>
    </Dialog>
  );
}

function PaletteContents({
  catalog,
  locale,
  user,
  query,
  onQueryChange,
  onOpenTool,
  onOpenChange,
  scope,
  t,
  inputId,
  selection,
  setSelection,
  picker,
  setPicker,
  group: selectedGroup,
  setGroup,
}: {
  catalog: LibraryCatalog;
  locale: CountryLanguage;
  user: JwtPrivatePayloadType;
  query: string;
  onQueryChange: SearchPaletteProps["onQueryChange"];
  onOpenTool: SearchPaletteProps["onOpenTool"];
  onOpenChange: SearchPaletteProps["onOpenChange"];
  scope: string;
  t: PaletteT;
  inputId: string;
  selection?: string;
  setSelection: (selection?: Selection) => void;
  picker?: ActivePicker;
  setPicker: (picker?: ActivePicker) => void;
  group: Group;
  setGroup: (group: Group) => void;
}): JSX.Element {
  const router = useRouter();
  const listId = useId();
  const keyboardHintsId = useId();
  const restoreSelection = useRef(selection);
  const composing = useRef(false);
  useEffect((): (() => void) | undefined => {
    const input = getElementById(inputId);
    if (!input) {
      return undefined;
    }
    const focused = querySelector(":focus");
    if (focused && input.closest('[role="dialog"]')?.contains(focused)) {
      input.focus();
    }
    const startComposition = (): void => {
      composing.current = true;
    };
    const endComposition = (): void => {
      composing.current = false;
    };
    input.addEventListener("compositionstart", startComposition);
    input.addEventListener("compositionend", endComposition);
    return (): void => {
      input.removeEventListener("compositionstart", startComposition);
      input.removeEventListener("compositionend", endComposition);
    };
  }, [inputId]);
  const parsed = parseSearch(query);
  const group = parsed.mode === "all" ? selectedGroup : "all";
  const lookup = useDebouncedRecordQuery(parsed.text);
  const entries = useMemo(() => entriesByRoute(catalog), [catalog]);
  const targets = useMemo(() => resolveRecordTargets(catalog), [catalog]);
  const target = picker && targets.get(routeKey(picker.route));
  const terms = {
    customer: t("terms.customer"),
    refund: t("terms.refund"),
    bookBill: t("terms.bookBill"),
  };
  const labels = new Map([
    [routeKey(paletteRoutes.customerSearch), t("findCustomer")],
    [routeKey(paletteRoutes.refund), t("refundPayment")],
    [routeKey(paletteRoutes.saleRefund), t("refundSale")],
    [routeKey(paletteRoutes.billApproval), t("bookBill")],
  ]);
  const jobNames = new Map(
    catalogJobs(locale).map(({ id, name }) => [id, name]),
  );
  const paymentEntry = entries.get(routeKey(paletteRoutes.payments));
  const showRefunds =
    !target &&
    (group === "all" || group === "answer" || group === "records") &&
    parsed.mode === "all" &&
    matchesTerms(parsed.text, terms.refund) &&
    paymentEntry?.scope === "platform";
  const kinds = [
    ...new Set([...targets.values()].map(({ kind }) => kind)),
  ].filter((kind) => {
    if (target) {
      return kind === target.kind;
    }
    if (group !== "all" && group !== "records") {
      return false;
    }
    if (parsed.mode === "records") {
      return kind !== "customer";
    }
    if (group === "records") {
      return !showRefunds || kind === "payment";
    }
    if (parsed.mode === "people") {
      return kind === "customer";
    }
    return (
      parsed.mode === "all" &&
      kind === "customer" &&
      !showRefunds &&
      !matchesTerms(parsed.text, terms.bookBill)
    );
  });
  const records = useRecordMatches({
    kinds,
    query: lookup,
    companyId: catalog.companyId,
    user,
    locale,
    showRefunds,
    onlyEligible: target?.entry.kind === "action" ? target.kind : undefined,
  });
  const toolResult = (entry: LibraryCatalogEntry): PaletteResult => {
    const route = routeKey(entry.route);
    const pickerTarget =
      route === routeKey(paletteRoutes.payments)
        ? undefined
        : targets.get(route);
    return {
      id: `tool:${route}`,
      title: labels.get(route) ?? entry.title,
      description: entry.description,
      category: jobNames.get(entry.job),
      pickerRoute: pickerTarget?.entry.route,
      destination: pickerTarget
        ? undefined
        : {
            route: entry.route,
            args:
              entry.scope === "company" && catalog.companyId
                ? { companyId: catalog.companyId }
                : undefined,
          },
    };
  };

  const ranked = target
    ? []
    : rankTools(entries.values(), parsed, terms, labels).filter(
        (entry) =>
          (entry.scope !== "company" || catalog.companyId) &&
          ((!entry.picker && !getLegacyRecordPicker(entry.route)) ||
            targets.has(routeKey(entry.route))),
      );
  const answer: PaletteResult[] =
    showRefunds && paymentEntry && records.refundCount !== undefined
      ? [
          {
            id: "answer:refunds",
            title: t("refundAnswer"),
            description: t("refundNumber", {
              count: new Intl.NumberFormat(toIntlLocale(locale)).format(
                records.refundCount,
              ),
            }),
            category: t("refundDescription"),
            destination: {
              route: paymentEntry.route,
              args: refundedPaymentsArgs,
            },
          },
        ]
      : [];
  const recordResults = records.matches.flatMap((record): PaletteResult[] => {
    const args = target && bindRecord(target, record);
    const destination = target
      ? args && { route: target.entry.route, args }
      : recordDestination(targets, record);
    return destination
      ? [
          {
            id: `record:${record.kind}:${record.id}`,
            title: record.title,
            description: record.description,
            details: record.details,
            destination: {
              ...destination,
              recordTitle: record.title,
              recordKind: record.kind,
            },
            record,
          },
        ]
      : [];
  });
  const recent =
    !target && (parsed.mode === "all" || parsed.mode === "people")
      ? readRecent(scope, catalog).flatMap((item): PaletteResult[] => {
          if (parsed.mode === "people" && item.recordKind !== "customer") {
            return [];
          }
          const title =
            item.recordTitle ??
            labels.get(routeKey(item.route)) ??
            item.entry.title;
          return !parsed.text ||
            textRank(`${title} ${item.entry.title}`, parsed.text)
            ? [
                {
                  id: `recent:${recentDestinationId(item)}`,
                  title,
                  description:
                    item.entry.title === title
                      ? jobNames.get(item.entry.job)
                      : item.entry.title,
                  destination: {
                    route: item.entry.route,
                    args: item.args,
                    recordTitle: item.recordTitle,
                    recordKind: item.recordKind,
                  },
                },
              ]
            : [];
        })
      : [];
  const browseTools = Boolean(
    parsed.text ||
    parsed.mode === "actions" ||
    group === "do" ||
    group === "library",
  );
  const grouped: Record<ResultGroup, PaletteResult[]> = {
    answer,
    do: browseTools
      ? ranked
          .filter(({ kind }) => kind === "action")
          .slice(0, 8)
          .map(toolResult)
      : [],
    records: recordResults,
    library: browseTools
      ? ranked
          .filter(({ kind }) => kind !== "action")
          .slice(0, 8)
          .map(toolResult)
      : [],
    recent,
  };
  const orderedGroups: readonly ResultGroup[] = recordResults.some(
    ({ record }) => record?.kind === "customer",
  )
    ? ["answer", "records", "do", "library", "recent"]
    : resultGroups;
  const visibleGroups = orderedGroups.filter((key) =>
    target ? key === "records" : group === "all" || key === group,
  );
  const visible = visibleGroups.flatMap((key) => grouped[key]);
  const selected =
    visible.find(({ id }) => id === selection) ??
    (showRefunds && group === "all" ? grouped.do[0] : undefined) ??
    visible[0];
  const selectedId = selected?.id;
  useEffect(() => {
    if (selectedId && restoreSelection.current === selectedId) {
      getElementById(resultRowId(listId, selectedId))?.scrollIntoView({
        block: "nearest",
      });
      restoreSelection.current = undefined;
    }
  }, [listId, selectedId]);
  const rememberSelection = (id: string): void =>
    setSelection({ scope, query, id });
  const openDestination = (destination: RecentDestination): void => {
    rememberRecent(scope, destination);
    const entry = entries.get(routeKey(destination.route));
    const href = entry && libraryPageHref(entry, locale);
    if (href) {
      onOpenChange(false);
      router.push(href);
      return;
    }
    onOpenTool(destination.route, destination.args);
  };
  const openResult = (result: PaletteResult): void => {
    rememberSelection(result.id);
    if (result.destination) {
      openDestination(result.destination);
    } else if (result.pickerRoute) {
      const directory = paletteQueryForRoute(result.pickerRoute);
      setGroup("all");
      if (!directory) {
        setPicker({ scope, route: result.pickerRoute, previousQuery: query });
      }
      onQueryChange(directory ?? "");
      getElementById(inputId)?.focus();
    }
  };
  const goBack = (): void => {
    setPicker(undefined);
    onQueryChange(picker?.previousQuery ?? "");
    getElementById(inputId)?.focus();
  };
  const moveSelection = (
    key: "ArrowDown" | "ArrowUp",
    focus: boolean,
  ): void => {
    const next = nextResultId(
      visible.map(({ id }) => id),
      selectedId,
      key,
    );
    if (next) {
      rememberSelection(next);
      const row = getElementById(resultRowId(listId, next));
      if (focus) {
        row?.focus();
      }
      row?.scrollIntoView({ block: "nearest" });
    }
  };
  const handleInputKeys = (event: InputKeyboardEvent<"text">): void => {
    if (composing.current || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }
    const { key } = event;
    if (key === "Enter" && selected) {
      event.preventDefault();
      openResult(selected);
    }
    if (key === "ArrowDown" || key === "ArrowUp") {
      event.preventDefault();
      moveSelection(key, false);
    }
  };
  const handleResultKeys = (event: DivKeyboardEvent): void => {
    if (event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      moveSelection(event.key, true);
    }
  };
  const previewActions =
    !target && selected?.record
      ? [...targets.values()].flatMap((action) => {
          const args =
            selected.record && action.entry.kind === "action"
              ? bindRecord(action, selected.record)
              : undefined;
          return args ? [{ entry: action.entry, args }] : [];
        })
      : [];
  const placeholder = target
    ? t(recordPlaceholders[target.kind])
    : parsed.mode === "people"
      ? t("peoplePlaceholder")
      : parsed.mode === "records"
        ? t("recordPlaceholder")
        : t("placeholder");
  const peoplePicker = parsed.mode === "people" && kinds.includes("customer");
  const targetTitle = target
    ? (labels.get(routeKey(target.entry.route)) ?? target.entry.title)
    : peoplePicker
      ? t("findCustomer")
      : undefined;
  const waitForLookup =
    records.pending || Boolean(kinds.length && parsed.text && !lookup);
  const emptyLabel = waitForLookup
    ? t("loading")
    : records.failed
      ? t("lookupFailed")
      : !parsed.text &&
          (target || parsed.mode === "people" || parsed.mode === "records")
        ? placeholder
        : !parsed.text && (group === "recent" || group === "all")
          ? t("emptyRecent")
          : t("empty");

  return (
    <Div className="flex min-h-0 min-w-0 flex-col overflow-hidden">
      <Div className="flex items-center gap-2 border-b px-3 py-1 pr-12 sm:px-4 sm:pr-14">
        {targetTitle ? (
          <Button
            type="button"
            size="icon"
            variant="ghost"
            onClick={goBack}
            aria-label={t("backToSearch")}
          >
            <ArrowLeft className="size-4" />
          </Button>
        ) : (
          <Search
            className="size-5 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
        )}
        <Input
          id={inputId}
          className="min-h-12 min-w-0 flex-1 border-0 bg-transparent px-0 text-base shadow-none placeholder:text-muted-foreground"
          type="text"
          aria-label={
            target || parsed.mode !== "all" ? placeholder : t("search")
          }
          aria-describedby={keyboardHintsId}
          autoComplete="off"
          spellCheck={false}
          maxLength={200}
          placeholder={placeholder}
          value={query}
          onChange={(event) => {
            onQueryChange(event.target.value);
            setSelection(undefined);
          }}
          onKeyDown={handleInputKeys}
        />
        {!targetTitle && (
          <Div className="hidden items-center gap-2 text-xs text-muted-foreground lg:flex">
            <Span>
              {prefixes.people} {t("people")}
            </Span>
            <Span>
              {prefixes.records} {t("records")}
            </Span>
            <Span>
              {prefixes.actions} {t("actions")}
            </Span>
          </Div>
        )}
      </Div>
      <Span {...liveStatus} className="sr-only">
        {selected?.title}
      </Span>
      {targetTitle ? (
        <Div className="border-b px-4 py-2">
          <Div className="text-sm font-semibold">{targetTitle}</Div>
          <Div className="text-xs text-muted-foreground">
            {t("chooseRecord")}
          </Div>
        </Div>
      ) : (
        <Div className="flex shrink-0 items-center gap-1 overflow-x-auto border-b px-3 py-1 sm:px-4">
          {(["all", ...resultGroups] as const).map((key) => (
            <Button
              key={key}
              type="button"
              variant={group === key ? "secondary" : "ghost"}
              size="sm"
              className="shrink-0 text-xs"
              aria-pressed={group === key}
              onClick={() => {
                setGroup(key);
                if (parsed.mode !== "all") {
                  onQueryChange(parsed.text);
                }
              }}
            >
              {t(key)}
            </Button>
          ))}
        </Div>
      )}
      <Div className="grid min-h-0 min-w-0 sm:min-h-56 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <Div
          className="max-h-[min(70dvh,32rem)] min-w-0 overflow-y-auto p-2 lg:border-r"
          onKeyDown={handleResultKeys}
        >
          {visibleGroups.map((key) => {
            const Icon = resultIcons[key];
            const results = grouped[key];
            if (!results.length) {
              return null;
            }
            return (
              <Div key={key} className="mb-1 last:mb-0">
                <H3
                  id={`${listId}-${key}`}
                  className="px-2 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  {t(key)}
                </H3>
                <Ul
                  aria-labelledby={`${listId}-${key}`}
                  className="m-0 list-disc p-0 marker:text-transparent"
                >
                  {results.map((result) => (
                    <Li key={result.id}>
                      <Button
                        id={resultRowId(listId, result.id)}
                        type="button"
                        variant="ghost"
                        tabIndex={result.id === selectedId ? 0 : -1}
                        aria-current={
                          result.id === selectedId ? "true" : undefined
                        }
                        className={`h-auto min-h-11 w-full justify-start gap-3 whitespace-normal rounded-md px-2 py-2 hover:bg-accent aria-[current=true]:bg-accent aria-[current=true]:text-accent-foreground ${
                          key === "answer"
                            ? "border border-primary/30 bg-primary/5 p-3"
                            : ""
                        }`}
                        onMouseEnter={() => {
                          if (result.id !== selectedId) {
                            rememberSelection(result.id);
                          }
                        }}
                        onClick={() => openResult(result)}
                      >
                        <Icon
                          className="size-4 shrink-0 self-start text-muted-foreground"
                          aria-hidden="true"
                        />
                        <RecordSearchRow
                          title={result.title}
                          description={result.description}
                          details={result.details}
                        />
                        <ArrowRight
                          className="size-4 shrink-0 self-start text-muted-foreground"
                          aria-hidden="true"
                        />
                      </Button>
                    </Li>
                  ))}
                </Ul>
              </Div>
            );
          })}
          <Div
            {...liveStatus}
            className={
              visible.length
                ? "sr-only"
                : "px-3 py-5 text-sm text-muted-foreground"
            }
          >
            {visible.length ? undefined : emptyLabel}
          </Div>
        </Div>
        {selected && (
          <Div
            className={`min-w-0 overflow-y-auto p-4 lg:max-h-[min(70dvh,32rem)] ${previewActions.length ? "border-t lg:border-t-0" : "hidden lg:block"}`}
          >
            <Div className="hidden text-xs font-medium text-muted-foreground lg:block">
              {t("preview")}
            </Div>
            <Div className="mt-2 hidden lg:block">
              <RecordSearchRow
                title={selected.title}
                description={selected.description}
                details={selected.details}
              />
              {selected.category && (
                <Div className="mt-2 text-xs text-muted-foreground">
                  {selected.category}
                </Div>
              )}
            </Div>
            {previewActions.length > 0 && (
              <Div className="flex flex-wrap gap-2 lg:mt-4">
                {previewActions.map(({ entry, args }) => (
                  <Button
                    key={entry.route}
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-auto whitespace-normal"
                    onClick={() => {
                      rememberSelection(selected.id);
                      openDestination({
                        route: entry.route,
                        args,
                        recordTitle: selected.title,
                        recordKind: selected.record?.kind,
                      });
                    }}
                  >
                    {labels.get(routeKey(entry.route)) ?? entry.title}
                  </Button>
                ))}
              </Div>
            )}
          </Div>
        )}
      </Div>
      {visible.length > 0 && records.failed && (
        <Div
          {...liveStatus}
          className="border-t px-4 py-2 text-xs text-muted-foreground"
        >
          {t("lookupFailed")}
        </Div>
      )}
      <Div
        id={keyboardHintsId}
        className="hidden shrink-0 border-t px-4 py-2 text-xs text-muted-foreground lg:block"
      >
        {t("keys")}
      </Div>
    </Div>
  );
}
