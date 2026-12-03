"use client";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "next-vibe/ui/components/dropdown-menu";
import { Building } from "next-vibe/ui/components/icons/Building";
import { ChevronDown } from "next-vibe/ui/components/icons/ChevronDown";
import { CircleUserRound } from "next-vibe/ui/components/icons/CircleUserRound";
import { Inbox } from "next-vibe/ui/components/icons/Inbox";
import { Library } from "next-vibe/ui/components/icons/Library";
import { Search } from "next-vibe/ui/components/icons/Search";
import { Main } from "next-vibe/ui/components/main";
import { Nav } from "next-vibe/ui/components/nav";
import { Span } from "next-vibe/ui/components/span";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import type { JSX, ReactNode } from "react";

import { Logo } from "@/_pages/_components/logo";
import type { WorkspaceCompany } from "@/companies/_shared/workspace-company";

import { scopedTranslation } from "./i18n";

interface ToolsShellProps {
  locale: CountryLanguage;
  location: "today" | "library" | "tool";
  displayTitle?: string;
  hydrated: boolean;
  accountOnly: boolean;
  company?: WorkspaceCompany;
  companyLabel?: string;
  companyFixed?: boolean;
  searchOpen: boolean;
  onToday: () => void;
  onLibrary: () => void;
  onSearch: () => void;
  youMenu: ReactNode;
  children: ReactNode;
  overlay?: ReactNode;
}

function ToolsMenu({
  menu,
  trigger,
}: {
  menu: ReactNode;
  trigger: JSX.Element;
}): JSX.Element {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="max-h-[70dvh] w-64 max-w-[calc(100vw-2rem)] overflow-y-auto"
      >
        {menu}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function ToolsShell({
  locale,
  location,
  displayTitle,
  hydrated,
  accountOnly,
  company,
  companyLabel,
  companyFixed,
  searchOpen,
  onToday,
  onLibrary,
  onSearch,
  youMenu,
  children,
  overlay,
}: ToolsShellProps): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const title =
    displayTitle ??
    (location === "library"
      ? t("library")
      : t(accountOnly ? "account" : "today"));
  const places = {
    today: { label: t("today"), icon: Inbox, open: onToday },
    library: { label: t("library"), icon: Library, open: onLibrary },
  };
  const navButton = (
    place: keyof typeof places,
    compact: boolean,
  ): JSX.Element => {
    const { label, icon: Icon, open } = places[place];
    const current = location === place;
    return (
      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={!hydrated}
        aria-current={current ? "page" : undefined}
        onClick={open}
        className={cn(
          compact
            ? "h-auto min-h-13 min-w-0 flex-col gap-1 whitespace-normal rounded-none px-1 py-1 text-center text-xs"
            : "min-h-9 gap-2 whitespace-nowrap px-3",
          current
            ? "text-primary md:bg-accent md:text-accent-foreground"
            : "text-muted-foreground",
        )}
      >
        <Icon className="size-4 shrink-0" aria-hidden="true" />
        {label}
      </Button>
    );
  };
  const companyChip = company && (
    <>
      <Building
        className="size-4 shrink-0 text-muted-foreground"
        aria-hidden="true"
      />
      {companyLabel && <Span className="sr-only">{companyLabel}</Span>}
      <Span aria-hidden={!!companyLabel} className="min-w-0 truncate">
        {company.name}
      </Span>
      {company.currency && (
        <Span className="text-xs text-muted-foreground">
          {company.currency}
        </Span>
      )}
    </>
  );

  return (
    <Div className="relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-background">
      <Div
        id="admin-tools-toolbar"
        data-admin-ready={hydrated ? "true" : undefined}
        className="relative z-10 flex min-w-0 shrink-0 items-center gap-2 border-b bg-background px-4 py-1.5 md:min-h-14 md:gap-4 md:px-6"
      >
        <Logo
          locale={locale}
          size="h-7"
          disabled
          linkClassName="[&>span]:hidden md:[&>span]:inline"
        />
        <Span className="min-w-0 flex-1 truncate text-sm font-semibold md:hidden">
          {title}
        </Span>
        {companyChip && (
          <Span className="inline-flex min-w-0 max-w-[48%] items-center gap-1.5 rounded-md border px-2 py-1 text-xs md:hidden">
            {companyChip}
          </Span>
        )}
        <Nav
          aria-label={t("navigation")}
          className="hidden shrink-0 items-center gap-1 md:flex"
        >
          {navButton("today", false)}
          {navButton("library", false)}
        </Nav>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!hydrated}
          aria-label={t("search")}
          aria-haspopup="dialog"
          aria-expanded={searchOpen}
          onClick={onSearch}
          className="hidden h-9 min-w-32 max-w-[32.5rem] flex-1 justify-start gap-2 bg-card text-muted-foreground md:flex"
        >
          <Search className="size-4 shrink-0" aria-hidden="true" />
          <Span className="min-w-0 flex-1 truncate text-start">
            {t(accountOnly ? "accountSearch" : "workspaceSearch")}
          </Span>
          <Span
            aria-hidden="true"
            className="hidden shrink-0 rounded border bg-muted px-1.5 py-0.5 text-xs lg:inline"
          >
            {t("searchShortcut")}
          </Span>
        </Button>
        <Div className="ml-auto hidden min-w-0 items-center gap-2 md:flex">
          {companyChip &&
            (companyFixed ? (
              <Span className="inline-flex min-h-9 min-w-0 max-w-56 items-center gap-2 rounded-md border px-3 text-sm">
                {companyChip}
              </Span>
            ) : (
              <ToolsMenu
                menu={youMenu}
                trigger={
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={!hydrated}
                    className="min-h-9 min-w-0 max-w-56 gap-2"
                    aria-label={companyLabel ?? t("company")}
                  >
                    {companyChip}
                    <ChevronDown
                      className="size-3.5 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                  </Button>
                }
              />
            ))}
          <ToolsMenu
            menu={youMenu}
            trigger={
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={!hydrated}
                className="min-h-9 gap-2"
              >
                <CircleUserRound
                  className="size-5 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                {t("you")}
              </Button>
            }
          />
        </Div>
        <Div className="md:hidden">
          <ToolsMenu
            menu={youMenu}
            trigger={
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={!hydrated}
                aria-label={t("account")}
              >
                <CircleUserRound className="size-5" aria-hidden="true" />
              </Button>
            }
          />
        </Div>
      </Div>
      <Main className="relative flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto">
        {children}
      </Main>
      <Nav
        aria-label={t("navigation")}
        className="z-10 grid shrink-0 grid-cols-4 border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        {navButton("today", true)}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={!hydrated}
          aria-haspopup="dialog"
          aria-expanded={searchOpen}
          onClick={onSearch}
          className="h-auto min-h-13 min-w-0 flex-col gap-1 whitespace-normal rounded-none px-1 py-1 text-center text-xs text-muted-foreground"
        >
          <Search className="size-4 shrink-0" aria-hidden="true" />
          {t("search")}
        </Button>
        {navButton("library", true)}
        <ToolsMenu
          menu={youMenu}
          trigger={
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={!hydrated}
              className="h-auto min-h-13 min-w-0 flex-col gap-1 whitespace-normal rounded-none px-1 py-1 text-center text-xs text-muted-foreground"
            >
              <CircleUserRound className="size-4 shrink-0" aria-hidden="true" />
              {t("you")}
            </Button>
          }
        />
      </Nav>
      {overlay}
    </Div>
  );
}
