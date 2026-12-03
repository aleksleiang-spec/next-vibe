import type { EndpointMeta, UiJobId } from "../core/definition/endpoints-meta";
import type { CountryLanguage } from "../core/i18n/core/config";
import type { JwtPayloadType } from "../identity/auth/types";
import { UserPermissionRole } from "../identity/roles/enum";
import type { IconKey } from "../unified-ui/widgets/form-fields/icon-field/icons";
import type { CategoryDefinitionSerialized } from "./category-types";
import { scopedTranslation } from "./jobs/i18n";
import { type ResolvedUiMeta, resolveUiMeta } from "./ui-meta";

const jobIcons: Record<UiJobId, IconKey> = {
  "get-paid": "wallet",
  "pay-bills": "receipt",
  "close-month": "book-open",
  "help-customer": "users",
  grow: "trending-up",
  operations: "settings",
  "ai-media": "sparkles",
  "my-account": "user",
};

export function isCatalogJob(value: string): value is UiJobId {
  return Object.hasOwn(jobIcons, value);
}

export const CATALOG_JOB_IDS = Object.keys(jobIcons).filter(isCatalogJob);

export function catalogJobs(locale: CountryLanguage): {
  id: UiJobId;
  icon: IconKey;
  name: string;
  question: string;
}[] {
  const { t } = scopedTranslation.scopedT(locale);
  return CATALOG_JOB_IDS.map((id) => ({
    id,
    icon: jobIcons[id],
    name: t(`${id}.name`),
    question: t(`${id}.question`),
  }));
}

export function countCatalogJobs(
  entries: readonly { job?: UiJobId }[],
): ReadonlyMap<UiJobId, number> {
  const counts = new Map<UiJobId, number>(CATALOG_JOB_IDS.map((id) => [id, 0]));
  for (const { job } of entries) {
    if (job) {
      counts.set(job, (counts.get(job) ?? 0) + 1);
    }
  }
  return counts;
}

export function isSelfCatalogActor(user: JwtPayloadType): boolean {
  return (
    !user.isPublic &&
    !user.roles.includes(UserPermissionRole.ADMIN) &&
    !user.roles.includes(UserPermissionRole.PARTNER_ADMIN) &&
    !user.roles.includes(UserPermissionRole.PARTNER_EMPLOYEE)
  );
}

/** Scope the Tools page before applying its pinned, hidden and detail filters. */
export function scopeToolsPageCatalog(
  entries: EndpointMeta[],
  user: JwtPayloadType,
): EndpointMeta[] {
  if (user.isPublic || !user.id) {
    return [];
  }
  return isSelfCatalogActor(user)
    ? entries.filter((entry) => resolveUiMeta(entry).scope === "self")
    : entries;
}

/** Call on endpoints already authorized for the current web actor. */
export function catalogJobMeta(
  endpoint: EndpointMeta,
  category: Pick<CategoryDefinitionSerialized, "job" | "space"> | undefined,
  user: JwtPayloadType,
  hasAuthorizedCompany: boolean,
): ResolvedUiMeta | undefined {
  if (user.isPublic || !user.id) {
    return undefined;
  }
  const meta = resolveUiMeta(
    endpoint,
    category?.job ? { job: category.job, space: category.space } : undefined,
  );
  if (meta.scope === "company" && !hasAuthorizedCompany) {
    return undefined;
  }
  if (meta.scope === "self") {
    const job = meta.job === "ai-media" ? meta.job : "my-account";
    return { ...meta, job, space: undefined };
  }
  const placement: ResolvedUiMeta =
    meta.job === "my-account"
      ? { ...meta, job: "operations", space: undefined }
      : meta;
  if (user.roles.includes(UserPermissionRole.ADMIN)) {
    return placement;
  }
  if (
    meta.scope === "company" &&
    (user.roles.includes(UserPermissionRole.PARTNER_ADMIN) ||
      user.roles.includes(UserPermissionRole.PARTNER_EMPLOYEE))
  ) {
    return placement;
  }
  return undefined;
}
