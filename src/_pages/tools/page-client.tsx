"use client";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type {
  HelpGetRequestInput,
  HelpGetResponseOutput,
} from "next-vibe/help-tool/definition";
import helpDefinitions from "next-vibe/help-tool/definition";
import { ToolsShellPageContext } from "next-vibe/help-tool/shell/page-context";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import type { Platform } from "next-vibe/platforms/platforms";
import { Div } from "next-vibe/ui/components/div";
import { useLogger } from "next-vibe/ui/hooks/use-logger";
import { useRouter, useSearchParams } from "next-vibe/ui/hooks/use-navigation";
import { ToolUnavailableState } from "next-vibe/unified-ui/_shared/tool-unavailable-state";
import { useEndpoint } from "next-vibe/unified-ui/hooks/use-endpoint";
import { EndpointsPage } from "next-vibe/unified-ui/renderers/web/EndpointsPage";
import type { JSX } from "react";

import type { WorkspaceCompany } from "@/companies/_shared/workspace-company";
import { WorkspaceCompanyProvider } from "@/companies/_shared/workspace-company-context";

import { scopedTranslation } from "./i18n";
import { parseToolsInitialState } from "./initial-state";

export function ToolsSignedOut({
  locale,
}: {
  locale: CountryLanguage;
}): JSX.Element {
  const router = useRouter();
  const { t } = scopedTranslation.scopedT(locale);
  return (
    <ToolUnavailableState
      reason="unknown"
      locale={locale}
      back={{
        label: t("loadError.signIn"),
        onClick: () => router.push(`/${locale}/user/login`),
      }}
    />
  );
}

export function ToolsPageClient({
  locale,
  user,
  platform,
  initialHelpData,
  workspaceCompanies,
  workspaceCompanyId,
  toolPath,
  serverState,
}: {
  locale: CountryLanguage;
  user: JwtPrivatePayloadType;
  platform: Platform;
  initialHelpData?: HelpGetResponseOutput | null;
  workspaceCompanies: readonly WorkspaceCompany[] | null;
  workspaceCompanyId?: string;
  toolPath?: string;
  serverState: Partial<HelpGetRequestInput>;
}): JSX.Element {
  const searchParams = useSearchParams();
  const logger = useLogger();

  const initialState = parseToolsInitialState(
    searchParams,
    user.roles.includes(UserPermissionRole.ADMIN),
  );
  if (
    workspaceCompanyId &&
    !initialState.viewAsRole &&
    !initialState.instanceId
  ) {
    initialState.catalogCompanyId = workspaceCompanyId;
  }
  const snapshotMatchesUrl =
    JSON.stringify(initialState) === JSON.stringify(serverState);
  const endpointOptions = {
    read: {
      initialState,
      initialData: snapshotMatchesUrl
        ? (initialHelpData ?? undefined)
        : undefined,
      formOptions: { persistForm: false, autoSubmit: false },
      queryOptions: {
        staleTime: 60 * 1000,
        refetchOnWindowFocus: false,
      },
    },
  };

  const endpointInstance = useEndpoint(
    helpDefinitions,
    endpointOptions,
    logger,
    user,
  );

  return (
    <Div className="flex flex-col h-dvh w-full min-w-0">
      <WorkspaceCompanyProvider
        key={user.id}
        userId={user.id}
        companies={workspaceCompanies}
        initialCompanyId={workspaceCompanyId}
      >
        <ToolsShellPageContext.Provider value={toolPath ?? ""}>
          <EndpointsPage
            logger={logger}
            endpoint={helpDefinitions}
            locale={locale}
            user={user}
            platform={platform}
            endpointInstance={endpointInstance}
            endpointOptions={endpointOptions}
            className="flex flex-col flex-1 min-h-0 w-full"
          />
        </ToolsShellPageContext.Provider>
      </WorkspaceCompanyProvider>
    </Div>
  );
}
