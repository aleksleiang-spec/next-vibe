export const dynamic = "force-dynamic";

import { coreEnv } from "next-vibe/core/env";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { NOINDEX_FOLLOW_ROBOTS } from "next-vibe/core/i18n/core/metadata";
import { permissionsRegistry } from "next-vibe/core/permissions/registry";
import { parseError } from "next-vibe/core/utils/parse-error";
import type { HelpGetResponseOutput } from "next-vibe/help-tool/definition";
import type { HelpGetRequestInput } from "next-vibe/help-tool/definition";
import { isSelfCatalogActor } from "next-vibe/help-tool/jobs";
import type {
  JwtPayloadType,
  JWTPublicPayloadType,
} from "next-vibe/identity/auth/types";
import { UserPermissionRole, UserRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";
import { Platform } from "next-vibe/platforms/platforms";
import { cookies } from "next-vibe/ui/lib/headers";
import type { JSX } from "react";

import {
  readWorkspaceCompanyCookie,
  resolveWorkspaceCompany,
  WORKSPACE_COMPANY_COOKIE,
  type WorkspaceCompany,
  workspaceCompanyCookieName,
} from "@/companies/_shared/workspace-company";
import { DEMO_COMPANY_NAME } from "@/companies/demo-company";

import { parseToolsInitialState } from "./initial-state";
import { ToolsLoadError } from "./load-error";
import {
  ToolsPageClient,
  type ToolsPublicEntry,
  ToolsSignedOut,
} from "./page-client";

// Feature the public pages people can use directly from the tools landing.
const PUBLIC_ENTRIES: readonly {
  alias: string;
  path: ToolsPublicEntry["path"];
}[] = [
  { alias: "models", path: "models" },
  { alias: "forum-threads", path: "threads/public" },
  { alias: "refusal-index-leaderboard", path: "story/refusal-index" },
];

async function loadPublicEntries(
  locale: CountryLanguage,
  user: JWTPublicPayloadType,
): Promise<ToolsPublicEntry[]> {
  const { getEndpoint } = await import("@/generated/endpoints/endpoint");
  const entries = await Promise.all(
    PUBLIC_ENTRIES.map(async ({ alias, path }) => {
      const endpoint = await getEndpoint(alias);
      if (
        !endpoint ||
        !permissionsRegistry.validateEndpointAccess(
          endpoint,
          user,
          Platform.NEXT_PAGE,
        ).allowed
      ) {
        return null;
      }

      const { t } = endpoint.scopedTranslation.scopedT(locale);
      return { path, title: t(endpoint.titleShort ?? endpoint.title) };
    }),
  );
  return entries.filter((entry) => entry !== null);
}

export function generateMetadata(): { robots: typeof NOINDEX_FOLLOW_ROBOTS } {
  return { robots: NOINDEX_FOLLOW_ROBOTS };
}

export interface ToolsPageProps {
  params: Promise<{ locale: CountryLanguage; toolPath?: string[] }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}

export interface ToolsPageData {
  locale: CountryLanguage;
  user: JwtPayloadType;
  platform: Platform;
  initialHelpData: HelpGetResponseOutput | null;
  workspaceCompanies: WorkspaceCompany[] | null;
  workspaceCompanyId?: string;
  toolPath?: string;
  publicEntries?: ToolsPublicEntry[];
  initialState: Partial<HelpGetRequestInput>;
  /** The session could not be resolved: render a recovery page, never raw JSON. */
  loadFailed?: boolean;
}

export async function tanstackLoader({
  params,
  searchParams,
}: ToolsPageProps): Promise<ToolsPageData> {
  const [{ locale, toolPath }, query] = await Promise.all([
    params,
    searchParams,
  ]);
  const search = {
    get: (name: string): string | null => {
      const value = query?.[name];
      const first = Array.isArray(value) ? value[0] : value;
      return first === undefined ? null : String(first);
    },
  };
  const logger = createEndpointLogger(false, locale);

  const { AuthRepository } = await import("next-vibe/identity/auth/repository");
  const auth = await AuthRepository.getAuthMinimalUser(
    [
      UserRole.PUBLIC,
      UserRole.CUSTOMER,
      UserRole.PARTNER_ADMIN,
      UserRole.PARTNER_EMPLOYEE,
      UserRole.ADMIN,
    ],
    { platform: Platform.NEXT_PAGE, locale },
    logger,
  ).then(
    (resolved) => ({ user: resolved, failed: false }),
    (error: Error) => {
      logger.error("Unable to resolve the tools page session", {
        error: parseError(error).message,
      });
      return { user: AuthRepository.anonymousPublicUser(), failed: true };
    },
  );
  const { user } = auth;
  const canPreview =
    !user.isPublic && user.roles.includes(UserPermissionRole.ADMIN);
  const initialState = parseToolsInitialState(search, canPreview);
  const resolvedToolPath = toolPath?.join("/");
  if (user.isPublic) {
    const publicEntries =
      auth.failed || resolvedToolPath
        ? undefined
        : await loadPublicEntries(locale, user).catch((error: Error) => {
            logger.warn("Unable to load public tools", {
              error: parseError(error).message,
            });
            return undefined;
          });
    return {
      locale,
      user,
      workspaceCompanies: null,
      toolPath: resolvedToolPath,
      publicEntries,
      platform: Platform.NEXT_PAGE,
      initialHelpData: null,
      initialState,
      loadFailed: auth.failed,
    };
  }

  const workspace = !isSelfCatalogActor(user)
    ? await Promise.all([
        import("@/companies/_shared/workspace-company.repository").then(
          ({ listWorkspaceCompanies }) => listWorkspaceCompanies(user.id),
        ),
        cookies().then(
          (store) =>
            store.get(workspaceCompanyCookieName(user.id))?.value ??
            readWorkspaceCompanyCookie(
              store.get(WORKSPACE_COMPANY_COOKIE)?.value,
              user.id,
            ),
        ),
      ]).catch((error: Error) => {
        logger.warn("Unable to load workspace companies", {
          error: parseError(error).message,
        });
        return null;
      })
    : null;

  const [workspaceCompanies, savedCompanyId] = workspace ?? [null, undefined];

  const preferredCompanyId =
    savedCompanyId ??
    (coreEnv.NODE_ENV === "development"
      ? workspaceCompanies?.find(({ name }) => name === DEMO_COMPANY_NAME)?.id
      : undefined);
  const workspaceCompanyId = resolveWorkspaceCompany(
    workspaceCompanies ?? [],
    preferredCompanyId,
  )?.id;
  if (
    workspaceCompanyId &&
    !initialState.viewAsRole &&
    !initialState.instanceId
  ) {
    initialState.catalogCompanyId = workspaceCompanyId;
  }
  const initialHelpData = await import("next-vibe/help-tool/repository")
    .then(({ HelpRepository }) =>
      HelpRepository.getTools(
        {
          ...initialState,
          page: initialState.page,
          pageSize: initialState.pageSize,
        },
        user,
        locale,
        Platform.NEXT_PAGE,
        logger,
      ),
    )
    .then((catalog) => (catalog.success ? catalog.data : null))
    .catch((error: Error) => {
      logger.error("Unable to load the tools catalog", parseError(error));
      return null;
    });
  return {
    locale,
    user,
    workspaceCompanies,
    workspaceCompanyId,
    toolPath: resolvedToolPath,
    platform: Platform.NEXT_PAGE,
    initialHelpData,
    initialState,
  };
}

export function TanstackPage({
  locale,
  user,
  platform,
  initialHelpData,
  workspaceCompanies,
  workspaceCompanyId,
  toolPath,
  publicEntries,
  initialState,
  loadFailed,
}: ToolsPageData): JSX.Element {
  if (loadFailed) {
    return <ToolsLoadError locale={locale} />;
  }
  if (user.isPublic) {
    return (
      <ToolsSignedOut
        locale={locale}
        toolPath={toolPath}
        publicEntries={publicEntries}
      />
    );
  }
  return (
    <ToolsPageClient
      locale={locale}
      user={user}
      platform={platform}
      initialHelpData={initialHelpData}
      workspaceCompanies={workspaceCompanies}
      workspaceCompanyId={workspaceCompanyId}
      toolPath={toolPath}
      serverState={initialState}
    />
  );
}

export default async function ToolsPage(
  props: ToolsPageProps,
): Promise<JSX.Element> {
  const data = await tanstackLoader(props);
  return <TanstackPage {...data} />;
}
