"use client";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { ChevronRight } from "next-vibe/ui/components/icons/ChevronRight";
import { Home } from "next-vibe/ui/components/icons/Home";
import { Nav } from "next-vibe/ui/components/nav";
import { Section } from "next-vibe/ui/components/section";
import { Span } from "next-vibe/ui/components/span";
import type { JSX, ReactNode } from "react";
import { createContext } from "react";

import { ADMIN_GROUPS } from "@/generated/categories/registry";

import { cn } from "../unified-ui/_shared/cn";
import { Icon } from "../unified-ui/widgets/form-fields/icon-field/icon-component";
import type { SidebarTool } from "./admin-catalog-model";
import type { CategoryDefinitionSerialized } from "./category-types";
import type { HelpGetResponseOutput } from "./definition";
import type { HelpT } from "./i18n";
import {
  buildToolNavigation,
  type ToolNavigationLink,
} from "./tool-navigation-model";

export const ChatToolNavigationContext = createContext(false);

/** Category navigation for the chat tool picker. Tools pages mount ToolsShell. */
export function ToolNavigation({
  t,
  locale,
  registry,
  summaries,
  activeCategory,
  activeSubCategory,
  homeActive,
  onHome,
  onSelectCategory,
  controls,
  shortcuts,
  selectedTool,
  onOpenTool,
  instances,
  id,
}: {
  t: HelpT;
  locale: CountryLanguage;
  registry: ReadonlyMap<string, CategoryDefinitionSerialized>;
  summaries: NonNullable<HelpGetResponseOutput["webCategories"]>;
  activeCategory?: string;
  activeSubCategory?: string;
  homeActive: boolean;
  onHome: () => void;
  onSelectCategory: (category: string, subCategory?: string) => void;
  controls?: ReactNode;
  shortcuts?: readonly SidebarTool[];
  selectedTool?: string;
  onOpenTool?: (route: string) => void;
  instances?: ReactNode;
  id: string;
}): JSX.Element {
  const groups = buildToolNavigation({
    summaries,
    registry,
    groupOrder: ADMIN_GROUPS,
    locale,
    t,
    shortcuts,
    activeCategory,
    activeSubCategory,
    selectedTool,
  });
  return (
    <Nav
      id={id}
      aria-label={t("catalog.navigation")}
      className="flex h-full min-h-0 flex-col bg-card"
    >
      <Div className="flex shrink-0 flex-col gap-2 border-b px-3 py-3">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className={cn(
            "min-h-10 justify-start gap-2",
            homeActive && "bg-accent font-semibold text-primary",
          )}
          aria-current={homeActive ? "page" : undefined}
          onClick={onHome}
        >
          <Home className="size-4 shrink-0" aria-hidden="true" />
          {t("erp.home")}
        </Button>
        {controls}
      </Div>
      <Div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-3">
        {groups.map(({ group, categories }) => (
          <Div key={group ?? "other"} className="flex min-w-0 flex-col gap-0.5">
            <Span className="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {group ? t(`groups.${group}`) : t("uncategorized")}
            </Span>
            {categories.map(
              ({
                name,
                label,
                icon,
                current,
                containsActive,
                sections,
                tools,
              }) => {
                const expanded = current || containsActive;
                return (
                  <Div key={name} className="min-w-0">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-current={current ? "page" : undefined}
                      data-contains-active={containsActive || undefined}
                      className={cn(
                        "h-auto min-h-10 w-full min-w-0 justify-start gap-2 whitespace-normal px-2 text-start font-normal",
                        current && "bg-accent font-semibold text-primary",
                        containsActive && "font-semibold text-foreground",
                      )}
                      onClick={() => onSelectCategory(name)}
                    >
                      {icon && (
                        <Icon
                          icon={icon}
                          className="size-4 shrink-0 text-muted-foreground"
                        />
                      )}
                      <Span className="min-w-0 flex-1 break-words">
                        {label}
                      </Span>
                      {expanded &&
                        (sections.length > 0 || tools.length > 0) && (
                          <ChevronRight
                            className="size-3.5 shrink-0 rotate-90 text-muted-foreground"
                            aria-hidden="true"
                          />
                        )}
                    </Button>
                    {expanded && (sections.length > 0 || tools.length > 0) && (
                      <Div className="mb-2 ml-4 mt-1 flex min-w-0 flex-col gap-1 border-l pl-2">
                        {onOpenTool && (
                          <ToolShortcuts
                            tools={tools}
                            onOpenTool={onOpenTool}
                          />
                        )}
                        {sections.map((section) => (
                          <Section
                            key={section.name}
                            aria-label={section.label}
                          >
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              aria-current={
                                section.current ? "page" : undefined
                              }
                              data-contains-active={
                                section.containsActive || undefined
                              }
                              className={cn(
                                "h-auto min-h-9 w-full min-w-0 justify-start gap-1.5 whitespace-normal px-2 text-start text-xs font-medium",
                                section.current &&
                                  "bg-accent font-semibold text-primary",
                                section.containsActive &&
                                  "font-semibold text-foreground",
                              )}
                              onClick={() =>
                                onSelectCategory(name, section.name)
                              }
                            >
                              {section.icon && (
                                <Icon
                                  icon={section.icon}
                                  className="size-3.5 shrink-0 text-muted-foreground"
                                />
                              )}
                              <Span className="min-w-0 flex-1 break-words">
                                {section.label}
                              </Span>
                            </Button>
                            {onOpenTool && section.tools.length > 0 && (
                              <Div className="ml-3 border-l pl-2">
                                <ToolShortcuts
                                  tools={section.tools}
                                  onOpenTool={onOpenTool}
                                />
                              </Div>
                            )}
                          </Section>
                        ))}
                      </Div>
                    )}
                  </Div>
                );
              },
            )}
          </Div>
        ))}
      </Div>
      {instances && (
        <Div className="shrink-0 border-t px-3 py-2">{instances}</Div>
      )}
    </Nav>
  );
}

function ToolShortcuts({
  tools,
  onOpenTool,
}: {
  tools: readonly ToolNavigationLink[];
  onOpenTool: (route: string) => void;
}): JSX.Element {
  return (
    <>
      {tools.map(({ route, label, current }) => (
        <Button
          key={route}
          type="button"
          variant="ghost"
          size="sm"
          aria-current={current ? "page" : undefined}
          data-tool-route={route}
          className={cn(
            "h-auto min-h-9 w-full min-w-0 justify-start whitespace-normal px-2 text-start text-xs font-normal",
            current && "bg-accent font-semibold text-primary",
          )}
          onClick={() => onOpenTool(route)}
        >
          <Span className="min-w-0 break-words">{label}</Span>
        </Button>
      ))}
    </>
  );
}
