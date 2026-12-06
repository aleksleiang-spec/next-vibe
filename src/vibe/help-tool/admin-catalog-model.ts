import { pathSegmentsToToolName } from "../core/core-utils/path";
import type { EndpointMeta } from "../core/definition/endpoints-meta";
import type { CountryLanguage } from "../core/i18n/core/config";
import type { JwtPayloadType } from "../identity/auth/types";
import { getAdminToolRole } from "./admin-classification";
import type {
  AdminGroup,
  CategoryDefinitionSerialized,
} from "./category-types";
import { catalogJobMeta, countCatalogJobs, isSelfCatalogActor } from "./jobs";
import {
  isLibraryEntry,
  type LibraryCatalog,
  type LibraryCatalogEntry,
} from "./library/schema";
import { categoryLabel, localizedLabel } from "./localized-label";
import { getLegacyRecordPicker } from "./palette/record-targets";

/** Project the visible, already authorized web tools into their job workspaces. */
export function buildLibraryCatalog({
  visibleTools,
  categories,
  user,
  companyId,
  locale,
}: {
  visibleTools: readonly EndpointMeta[];
  categories: readonly CategoryDefinitionSerialized[];
  user: JwtPayloadType;
  companyId?: string;
  locale: CountryLanguage;
}): LibraryCatalog {
  const registry = new Map(
    categories.map((category) => [category.key, category]),
  );
  const direct = new Map<string, string>();
  const placements = new Map<string, LibraryCatalogEntry>();
  const priorities = new Map<string, number>();
  for (const tool of visibleTools) {
    const route = sidebarToolRoute(tool);
    const category = registry.get(tool.category);
    const legacy = getLegacyRecordPicker(route);
    const scopedTool =
      legacy && !tool.ui?.scope && tool.path.includes(`[${legacy.recordParam}]`)
        ? { ...tool, ui: { ...tool.ui, scope: legacy.scope } }
        : tool;
    const meta = catalogJobMeta(
      scopedTool,
      category,
      user,
      companyId !== undefined,
    );
    if (!meta) {
      continue;
    }
    const declaredDestinations = [
      category?.defaultEntryAlias,
      ...(category?.landing?.destinations ?? []),
      ...(category?.landing?.actions ?? []),
      ...(category?.createActions ?? []),
    ];
    const declaredIndex = declaredDestinations.findIndex(
      (alias) =>
        alias === tool.toolName ||
        (alias !== undefined && tool.aliases.includes(alias)),
    );
    const fallbackPriority = tool.method === "GET" ? 100 : 200;
    priorities.set(
      route,
      declaredIndex >= 0 ? declaredIndex : fallbackPriority,
    );
    if (
      tool.method === "GET" &&
      tool.path.every((part) => !part.startsWith("["))
    ) {
      for (const id of [route, tool.toolName, ...tool.aliases]) {
        direct.set(id, route);
      }
    }
    placements.set(route, {
      route,
      aliases: tool.aliases.length ? [...tool.aliases] : undefined,
      keywords: tool.tags.length ? [...tool.tags] : undefined,
      title: meta.webPage ? tool.title : tool.titleShort || tool.title,
      description: tool.description,
      categoryLabel: categoryLabel(tool.category, locale, category),
      kind: meta.kind,
      job: meta.job,
      scope: meta.scope,
      webPage: meta.webPage,
      space: meta.space,
      recordOf: meta.recordOf,
    });
  }

  const entries = new Map<string, LibraryCatalogEntry>();
  for (const tool of visibleTools) {
    const route = sidebarToolRoute(tool);
    const entry = placements.get(route);
    if (!entry || entries.has(route)) {
      continue;
    }
    const recordParams = tool.path.filter(
      (part) => part.startsWith("[") && part !== "[companyId]",
    );
    if (recordParams.length === 0) {
      entries.set(route, entry);
      continue;
    }
    const [parameter] = recordParams;
    if (
      (entry.kind !== "record" && entry.kind !== "action") ||
      recordParams.length !== 1 ||
      !parameter ||
      !/^\[[A-Za-z]\w*\]$/u.test(parameter)
    ) {
      continue;
    }
    const recordParam = parameter.slice(1, -1);
    const legacy = getLegacyRecordPicker(route);
    const declared = registry.get(tool.category)?.recordSearch;
    const adapter =
      legacy?.recordParam === recordParam && legacy.scope === entry.scope
        ? { route: legacy.route, field: legacy.field }
        : undefined;
    const target =
      adapter ??
      (declared && entry.recordOf
        ? { route: declared.alias, field: declared.field }
        : undefined);
    const pickerRoute = target && direct.get(target.route);
    const picker = pickerRoute && placements.get(pickerRoute);
    if (
      target &&
      picker &&
      picker.scope === entry.scope &&
      (adapter || picker.recordOf === entry.recordOf)
    ) {
      entries.set(route, {
        ...entry,
        picker: { route: picker.route, field: target.field, recordParam },
      });
    }
  }
  const catalogEntries = [...entries.values()].toSorted(
    (left, right) =>
      (priorities.get(left.route) ?? 0) - (priorities.get(right.route) ?? 0) ||
      left.title.localeCompare(right.title, locale),
  );
  const counts = countCatalogJobs(catalogEntries.filter(isLibraryEntry));
  return {
    companyId,
    selfOnly: isSelfCatalogActor(user),
    jobs: [...counts].flatMap(([id, count]) =>
      count > 0 ? [{ id, count }] : [],
    ),
    entries: catalogEntries,
  };
}

export function buildAdminCatalogDestinations(
  webCatalog: readonly EndpointMeta[],
  visibleTools?: ReadonlySet<string>,
): Record<string, { category: string; subCategory?: string; title?: string }> {
  return Object.fromEntries(
    webCatalog.flatMap((tool) => {
      const canonical = sidebarToolRoute(tool);
      return [
        tool.toolName,
        ...tool.aliases,
        [...tool.path, tool.method].join("/"),
      ].map((route) => [
        route,
        {
          category: tool.category,
          subCategory: tool.subCategory || undefined,
          // Issue display metadata only for the canonical URL. Hidden tools remain available through authorized deep links.
          title:
            route === canonical &&
            (visibleTools?.has(tool.toolName) ?? !tool.admin?.hidden) &&
            !tool.path.some((segment) => segment.startsWith("["))
              ? tool.titleShort || tool.title
              : undefined,
        },
      ]);
    }),
  );
}

function isUnboundAdminMutation(tool: EndpointMeta): boolean {
  return (
    tool.method === "POST" &&
    tool.category !== "accountSettings" &&
    !tool.path.some((segment) => segment.startsWith("["))
  );
}

function isLandingCreation(tool: EndpointMeta): boolean {
  return isUnboundAdminMutation(tool) && getAdminToolRole(tool) === "create";
}

export function getAdminCategoryLandings(
  categories: readonly CategoryDefinitionSerialized[],
  webCatalog: readonly EndpointMeta[],
  locale: CountryLanguage = "en-US",
): Record<
  string,
  {
    description?: string;
    heading?: string;
    actions: { alias: string; title: string }[];
    contextualActions?: boolean;
    overview?: { alias: string; scope: "platform" | "company" };
    summary?: {
      alias: string;
      scope: "platform" | "company";
      args?: Record<string, string>;
      home?: boolean;
      homeArgs?: Record<string, string>;
      progressive?: boolean;
    };
    destinations: AdminLandingLink[];
    createActions: AdminLandingLink[];
    automations: AdminLandingLink[];
    automationCount: number;
    developerCount: number;
  }
> {
  const workspaceTools = webCatalog.filter(
    (tool) => tool.navigation?.web ?? !tool.admin?.hidden,
  );
  const destinations = new Map(
    workspaceTools.flatMap((tool) =>
      [tool.toolName, ...tool.aliases].map((alias) => [alias, tool] as const),
    ),
  );
  const visibleCategories = new Set(
    workspaceTools.map(({ category }) => category),
  );
  const links = (
    aliases: readonly string[],
    landing?: CategoryDefinitionSerialized["landing"],
  ): AdminLandingLink[] => {
    const seenTools = new Set<EndpointMeta>();
    const seenTitles = new Set<string>();
    return aliases.flatMap((alias) => {
      const tool = destinations.get(alias);
      const title = tool?.titleShort || tool?.title;
      if (!tool || !title || seenTools.has(tool) || seenTitles.has(title)) {
        return [];
      }
      seenTools.add(tool);
      seenTitles.add(title);
      const labels = landing?.destinationDescriptions?.[alias];
      const description = labels && localizedLabel(labels, locale);
      return [description ? { alias, title, description } : { alias, title }];
    });
  };
  const byCategory = new Map(
    categories.map((category) => [category.key, category]),
  );
  function allowedReport<T extends { alias: string }>(
    request: T | undefined,
  ): T | undefined {
    const tool = request && destinations.get(request.alias);
    return tool?.method === "GET" &&
      !tool.path.some((segment) => segment.startsWith("["))
      ? request
      : undefined;
  }
  return Object.fromEntries(
    [...visibleCategories].map((key) => {
      const { landing, descriptions, createActions, defaultEntryAlias } =
        byCategory.get(key) ?? {};
      const categoryTools = workspaceTools.filter(
        ({ category }) => category === key,
      );
      const roleLinks = (role: ReturnType<typeof getAdminToolRole>): string[] =>
        categoryTools
          .filter((tool) => getAdminToolRole(tool) === role)
          .map(({ toolName }) => toolName);
      const overview = allowedReport(landing?.overview);
      const summary = allowedReport(landing?.summary);
      const contextualActions = landing?.contextualActions;
      const ownedCreations = links(
        (createActions ?? []).filter((alias) => {
          const tool = destinations.get(alias);
          return !!tool && tool.category === key && isLandingCreation(tool);
        }),
      );
      const actionLinks = links(
        (landing?.actions ?? []).filter((alias) => {
          const tool = destinations.get(alias);
          return (
            !!tool &&
            (isLandingCreation(tool) ||
              (contextualActions &&
                tool.category === key &&
                isUnboundAdminMutation(tool) &&
                getAdminToolRole(tool) === "record"))
          );
        }),
      );
      const actions = contextualActions
        ? actionLinks
        : actionLinks.length
          ? actionLinks.slice(0, 3)
          : ownedCreations.slice(0, 1);
      const embeddedSummary = summary && destinations.get(summary.alias);
      const description = descriptions && localizedLabel(descriptions, locale);
      const reportLinks =
        summary && overview && summary.alias !== overview.alias
          ? [overview.alias]
          : [];
      const isDestination = (alias: string): boolean => {
        const tool = destinations.get(alias);
        return (
          !!tool &&
          tool !== embeddedSummary &&
          tool.method === "GET" &&
          getAdminToolRole(tool) === "destination"
        );
      };
      const declaredDestinations = [
        ...reportLinks,
        ...(landing?.destinations ?? []),
        ...(landing?.actions ?? []),
      ].filter(isDestination);
      // A curated landing shows exactly its declared shortcuts. Undeclared
      // categories fall back to their first six destination tools.
      const scopedDestinations = landing?.destinations?.length
        ? links(declaredDestinations, landing)
        : links(
            [
              ...declaredDestinations,
              ...(defaultEntryAlias && isDestination(defaultEntryAlias)
                ? [defaultEntryAlias]
                : []),
              ...roleLinks("destination").filter(isDestination),
            ],
            landing,
          ).slice(0, 6);
      const automations = roleLinks("automation");
      return [
        key,
        {
          actions,
          contextualActions,
          overview,
          summary,
          description,
          heading: landing?.heading && localizedLabel(landing.heading, locale),
          destinations: scopedDestinations,
          createActions: ownedCreations,
          automations: links(automations.slice(0, 12)),
          automationCount: automations.length,
          developerCount: roleLinks("developer").length,
        },
      ];
    }),
  );
}

interface AdminLandingLink {
  alias: string;
  title: string;
  description?: string;
}

export interface SidebarTool {
  route: string;
  title: string;
  category: string;
  subCategory?: string;
}

export function sidebarToolRoute(tool: EndpointMeta): string {
  // Generated metadata stores the preferred alias in toolName and the rest in aliases.
  return tool.toolName === pathSegmentsToToolName(tool.path, tool.method)
    ? [...tool.path, tool.method].join("/")
    : tool.toolName;
}

/** Place curated shortcuts using the same classified endpoint metadata as the directory. */
export function buildSidebarTools(
  landings: Readonly<
    Record<string, { destinations: readonly AdminLandingLink[] }>
  >,
  visibleTools: readonly EndpointMeta[],
): SidebarTool[] {
  const byAlias = new Map<string, EndpointMeta>();
  for (const tool of visibleTools) {
    for (const alias of [tool.toolName, ...tool.aliases]) {
      byAlias.set(alias, tool);
    }
  }
  const owned: SidebarTool[] = [];
  const crossListed: SidebarTool[] = [];
  for (const [category, { destinations }] of Object.entries(landings)) {
    for (const { alias, title } of destinations) {
      const tool = byAlias.get(alias);
      if (!tool || tool.path.some((segment) => segment.startsWith("["))) {
        continue;
      }
      const links = category === tool.category ? owned : crossListed;
      links.push({
        route: sidebarToolRoute(tool),
        title,
        category: tool.category,
        subCategory: tool.subCategory || undefined,
      });
    }
  }
  const routes = new Set<string>();
  return [...owned, ...crossListed].filter(({ route }) => {
    if (routes.has(route)) {
      return false;
    }
    routes.add(route);
    return true;
  });
}

export function humanCategoryName(value: string): string {
  const label = value
    .replaceAll(/([a-z\d])([A-Z])/g, "$1 $2")
    .replaceAll(/[-_]+/g, " ")
    .trim();
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function groupVisibleCategories(
  summaries: readonly { name: string; count: number }[],
  registry: ReadonlyMap<string, CategoryDefinitionSerialized>,
  order: readonly AdminGroup[],
  locale: CountryLanguage,
): {
  group: AdminGroup | undefined;
  categories: {
    name: string;
    label: string;
    count: number;
    metadata: CategoryDefinitionSerialized | undefined;
  }[];
}[] {
  const groups = new Map<
    AdminGroup | undefined,
    {
      name: string;
      label: string;
      count: number;
      metadata: CategoryDefinitionSerialized | undefined;
    }[]
  >();
  for (const { name, count } of summaries) {
    if (count <= 0) {
      continue;
    }
    const metadata = registry.get(name);
    const label = metadata
      ? (localizedLabel(metadata.labels, locale) ?? metadata.label)
      : humanCategoryName(name);
    const group =
      metadata?.group === "comms"
        ? "analytics"
        : metadata?.group === "platform"
          ? "system"
          : metadata?.group;
    const categories = groups.get(group) ?? [];
    categories.push({ name, label, count, metadata });
    groups.set(group, categories);
  }
  return [...new Set([...order, ...groups.keys()])].flatMap((group) => {
    const categories = groups.get(group);
    if (!categories?.length) {
      return [];
    }
    return [
      {
        group,
        categories: categories.toSorted(
          (a, b) =>
            (a.metadata?.order ?? Infinity) - (b.metadata?.order ?? Infinity) ||
            a.label.localeCompare(b.label, locale),
        ),
      },
    ];
  });
}

export function recentToolIds(
  current: readonly string[],
  opened: string,
): string[] {
  return [opened, ...current.filter((id) => id !== opened)].slice(0, 8);
}

export function orderSubcategories(
  subcategories: readonly { name: string; count: number }[],
  metadata: CategoryDefinitionSerialized | undefined,
  locale: CountryLanguage,
): { name: string; count: number; label: string }[] {
  return subcategories
    .filter(({ name, count }) => name.trim() && count > 0)
    .map((entry) => {
      const section = metadata?.subcategories?.[entry.name];
      return {
        ...entry,
        label: section
          ? (localizedLabel(section.labels, locale) ?? section.label)
          : humanCategoryName(entry.name),
      };
    })
    .toSorted(
      (a, b) =>
        (metadata?.subcategories?.[a.name]?.order ?? Infinity) -
          (metadata?.subcategories?.[b.name]?.order ?? Infinity) ||
        a.label.localeCompare(b.label, locale),
    );
}
