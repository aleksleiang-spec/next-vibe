import type { LibraryCatalogEntry } from "../library/schema";
import { paletteRoutes, routeKey } from "./record-targets";

export type SearchMode = "all" | "people" | "records" | "actions";

export interface SearchQuery {
  mode: SearchMode;
  text: string;
}

export const prefixes: Record<Exclude<SearchMode, "all">, string> = {
  people: "@",
  records: "#",
  actions: ">",
};

export function paletteQueryForRoute(route: string): string | undefined {
  return routeKey(route) === routeKey(paletteRoutes.customerSearch)
    ? prefixes.people
    : undefined;
}

export function parseSearch(value: string): SearchQuery {
  const text = value.trim();
  if (text.startsWith(prefixes.people)) {
    return { mode: "people", text: text.slice(1).trim() };
  }
  if (text.startsWith(prefixes.records)) {
    return { mode: "records", text: text.slice(1).trim() };
  }
  if (text.startsWith(prefixes.actions)) {
    return { mode: "actions", text: text.slice(1).trim() };
  }
  return { mode: "all", text };
}

export function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .replaceAll("ß", "ss")
    .normalize("NFKD")
    .replaceAll(/\p{Diacritic}/gu, "")
    .replaceAll(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .trim();
}

export function textRank(value: string, search: string): number {
  const haystack = normalizeSearch(value);
  const needle = normalizeSearch(search);
  if (!needle) {
    return 0;
  }
  if (haystack === needle) {
    return 6;
  }
  if (haystack.startsWith(needle)) {
    return 5;
  }
  if (haystack.includes(` ${needle}`)) {
    return 4;
  }
  if (haystack.includes(needle)) {
    return 3;
  }
  if (
    needle.length > 3 &&
    needle.endsWith("s") &&
    !needle.includes(" ") &&
    haystack.split(" ").includes(needle.slice(0, -1))
  ) {
    return 2;
  }
  return needle.split(" ").every((word) => haystack.includes(word)) ? 2 : 0;
}

export function customerMatchRank(
  displayName: string,
  publicName: string,
  email: string,
  query: string,
): number {
  const name = Math.max(
    textRank(displayName, query),
    textRank(publicName, query),
  );
  const address = textRank(email, query);
  if (name === 6 || address === 6) {
    return 10;
  }
  if (name >= 4) {
    return 8;
  }
  return name ? 6 : address;
}

export interface SearchTerms {
  customer: string;
  refund: string;
  bookBill: string;
}

export function matchesTerms(query: string, terms: string): boolean {
  return terms.split("|").some((term) => textRank(term, query) >= 5);
}

export function rankTools(
  entries: Iterable<LibraryCatalogEntry>,
  query: SearchQuery,
  terms: SearchTerms,
  labels: ReadonlyMap<string, string>,
): LibraryCatalogEntry[] {
  if (query.mode === "people" || query.mode === "records") {
    return [];
  }
  const refund = matchesTerms(query.text, terms.refund);
  const bookBill = matchesTerms(query.text, terms.bookBill);
  const routes = [
    ...(refund
      ? [paletteRoutes.refund, paletteRoutes.saleRefund, paletteRoutes.payments]
      : []),
    ...(bookBill
      ? [
          paletteRoutes.billApproval,
          paletteRoutes.billInbox,
          paletteRoutes.bills,
        ]
      : []),
    ...(matchesTerms(query.text, terms.customer)
      ? [paletteRoutes.customerSearch]
      : []),
  ].map(routeKey);
  return [...entries]
    .filter(({ kind }) => query.mode !== "actions" || kind === "action")
    .map((entry) => {
      const route = routeKey(entry.route);
      const priority = routes.indexOf(route);
      const title = labels.get(route) ?? entry.title;
      const score = Math.max(
        textRank(title, query.text) * 12,
        textRank(entry.title, query.text) * 10,
        ...(entry.aliases ?? []).map(
          (alias) => textRank(alias, query.text) * 13,
        ),
        ...(entry.keywords ?? []).map(
          (keyword) => textRank(keyword, query.text) * 9,
        ),
        textRank(entry.description, query.text) * 4,
        textRank(entry.categoryLabel, query.text) * 3,
        textRank(entry.route, query.text) * 2,
      );
      return { entry, score: priority < 0 ? score : 120 - priority };
    })
    .filter(({ score }) => !query.text || score > 0)
    .toSorted((a, b) => b.score - a.score)
    .map(({ entry }) => entry);
}

export function nextResultId(
  ids: readonly string[],
  highlighted: string | undefined,
  key: "ArrowDown" | "ArrowUp" | "Home" | "End",
): string | undefined {
  if (key === "Home") {
    return ids[0];
  }
  if (key === "End") {
    return ids.at(-1);
  }
  const current = highlighted === undefined ? -1 : ids.indexOf(highlighted);
  if (current < 0) {
    return key === "ArrowDown" ? ids[0] : ids.at(-1);
  }
  return ids[
    Math.max(
      0,
      Math.min(ids.length - 1, current + (key === "ArrowDown" ? 1 : -1)),
    )
  ];
}
