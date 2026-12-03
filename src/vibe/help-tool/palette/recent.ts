import type { JwtPayloadType } from "../../identity/auth/types";
import type { LibraryCatalog, LibraryCatalogEntry } from "../library/schema";
import { entriesByRoute, type RecordKind, routeKey } from "./record-targets";

export interface RecentDestination {
  route: string;
  args?: Record<string, string>;
  recordTitle?: string;
  recordKind?: RecordKind;
}

// Keep invalidated record labels out of persistent storage. The authenticated
// browser can keep its own recents across navigation for the life of this tab.
const browserRecents = new Map<string, readonly RecentDestination[]>();

export function viewerSearchKey(user: JwtPayloadType, catalog: LibraryCatalog): string | undefined {
  return user.isPublic
    ? undefined
    : JSON.stringify([user.id, user.roles.toSorted(), catalog.selfOnly, catalog.companyId]);
}

export function recentDestinationId({ route, args }: RecentDestination): string {
  return JSON.stringify([
    routeKey(route),
    Object.entries(args ?? {}).toSorted(([a], [b]) => a.localeCompare(b)),
  ]);
}

export function addRecent(
  current: readonly RecentDestination[],
  destination: RecentDestination,
): RecentDestination[] {
  const id = recentDestinationId(destination);
  return [destination, ...current.filter((item) => recentDestinationId(item) !== id)].slice(0, 8);
}

export function rememberRecent(key: string, destination: RecentDestination): void {
  if (typeof document !== "undefined") {
    browserRecents.set(key, addRecent(browserRecents.get(key) ?? [], destination));
  }
}

export function permittedRecent(
  current: readonly RecentDestination[],
  catalog: LibraryCatalog,
): (RecentDestination & { entry: LibraryCatalogEntry })[] {
  const entries = entriesByRoute(catalog);
  return current.flatMap((item) => {
    const entry = entries.get(routeKey(item.route));
    return entry && (!item.args?.companyId || item.args.companyId === catalog.companyId)
      ? [{ ...item, entry }]
      : [];
  });
}

export function readRecent(
  key: string,
  catalog: LibraryCatalog,
): ReturnType<typeof permittedRecent> {
  return typeof document === "undefined"
    ? []
    : permittedRecent(browserRecents.get(key) ?? [], catalog);
}
