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
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { ChevronRight } from "next-vibe/ui/components/icons/ChevronRight";
import { Wrench } from "next-vibe/ui/components/icons/Wrench";
import { Link } from "next-vibe/ui/components/link";
import { H1, H2, P } from "next-vibe/ui/components/typography";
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

export interface ToolsPublicEntry {
  path: "models" | "threads/public" | "story/refusal-index";
  title: string;
}

export function ToolsSignedOut({
  locale,
  toolPath,
  publicEntries,
}: {
  locale: CountryLanguage;
  toolPath?: string;
  publicEntries?: readonly ToolsPublicEntry[];
}): JSX.Element {
  const router = useRouter();
  const { t } = scopedTranslation.scopedT(locale);
  const signInPath = `/${locale}/user/login`;

  if (toolPath) {
    return (
      <ToolUnavailableState
        reason="unknown"
        locale={locale}
        back={{
          label: t("loadError.signIn"),
          onClick: () => router.push(signInPath),
        }}
      />
    );
  }

  return (
    <Div className="min-h-dvh bg-background px-4 py-8 sm:px-8 sm:py-12">
      <Div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <Div className="flex flex-col items-start gap-4 rounded-xl border bg-card p-5 sm:p-8">
          <Div className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
            <Wrench className="size-5" aria-hidden="true" />
          </Div>
          <Div className="flex flex-col gap-2">
            <H1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t("widget.tools")}
            </H1>
            <P className="max-w-xl text-sm text-muted-foreground">
              {t("guest.description")}
            </P>
          </Div>
          <Button
            asChild
            className="h-auto min-h-11 max-w-full whitespace-normal py-2 text-left"
          >
            <Link
              href={`${signInPath}?callbackUrl=${encodeURIComponent(`/${locale}/tools`)}`}
            >
              {t("guest.signIn")}
            </Link>
          </Button>
        </Div>

        {publicEntries && publicEntries.length > 0 && (
          <Div className="flex flex-col gap-3">
            <H2 className="text-base font-semibold">
              {t("guest.publicTools")}
            </H2>
            <Div className="divide-y rounded-xl border bg-card">
              {publicEntries.map(({ path, title }) => (
                <Link
                  key={path}
                  href={`/${locale}/${path}`}
                  className="flex min-h-12 items-center justify-between gap-3 px-4 py-2.5 text-sm font-medium first:rounded-t-xl last:rounded-b-xl hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2"
                >
                  {title}
                  <ChevronRight
                    className="size-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </Div>
          </Div>
        )}
      </Div>
    </Div>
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
