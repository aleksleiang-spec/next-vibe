"use client";

import type { CreateApiEndpointAny } from "next-vibe/core/definition/endpoint-base";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { Platform } from "next-vibe/platforms/platforms";
import { Container } from "next-vibe/ui/components/container";
import { useLogger } from "next-vibe/ui/hooks/use-logger";
import { useRouter } from "next-vibe/ui/hooks/use-navigation";
import type { UseNavigationStackReturn } from "next-vibe/unified-ui/hooks/use-navigation-stack";
import { EndpointsPage } from "next-vibe/unified-ui/renderers/web/EndpointsPage";
import type { JSX } from "react";
import { useMemo } from "react";

import creditsHistoryDefinition from "@/credits/history/definition";
import { LowCreditPackNudgeContext } from "@/credits/low-credit-pack-nudge-context";
import type { LowCreditPackNudgeData } from "@/credits/low-credit-pack-nudge-threshold";

interface Props {
  locale: CountryLanguage;
  user: JwtPayloadType;
  packNudge: LowCreditPackNudgeData | null;
  platform: Platform;
}

const PATH_TO_TAB: Record<string, string> = {
  "subscription/create": "buy",
  "remote-connection/list": "remote",
};

export function HistoryPageClient({
  locale,
  user,
  packNudge,
  platform,
}: Props): JSX.Element {
  const logger = useLogger();
  const router = useRouter();

  const navigationOverride = useMemo(
    () => ({
      push: <TEndpoint extends CreateApiEndpointAny>(
        endpoint: TEndpoint,
        options?: Parameters<UseNavigationStackReturn["push"]>[1],
        nativePush?: UseNavigationStackReturn["push"],
      ): void => {
        const tab = PATH_TO_TAB[endpoint.path.slice(0, 2).join("/")];
        if (tab) {
          router.push(`/${locale}/subscription/${tab}`);
        } else if (nativePush) {
          nativePush(endpoint, options);
        }
      },
      pop: (): void => {
        router.push(`/${locale}/subscription/overview`);
      },
      canGoBack: false,
    }),
    [locale, router],
  );

  return (
    <Container className="max-w-6xl px-0 py-4 sm:px-2 sm:py-8 lg:px-2">
      <LowCreditPackNudgeContext.Provider value={packNudge}>
        <EndpointsPage
          urlNavigation
          logger={logger}
          endpoint={creditsHistoryDefinition}
          user={user}
          locale={locale}
          platform={platform}
          endpointOptions={{
            read: {
              initialState: {
                targetUserId: undefined,
                targetLeadId: undefined,
                target: undefined,
                packId: undefined,
                typeFilter: undefined,
                from: undefined,
                to: undefined,
                paginationInfo: { page: 1, limit: 20 },
              },
              queryOptions: { staleTime: 0 },
            },
          }}
          navigationOverride={navigationOverride}
        />
      </LowCreditPackNudgeContext.Provider>
    </Container>
  );
}
