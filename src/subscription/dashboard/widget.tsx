"use client";

import { UserRole } from "next-vibe/identity/roles/enum";
import { KpiGrid, KpiTile } from "next-vibe/ui/components/analytics";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { RefreshCw } from "next-vibe/ui/components/icons/RefreshCw";
import { LoadingBlock } from "next-vibe/ui/components/loading-block";
import { ResultBanner } from "next-vibe/ui/components/result-banner";
import { useRelatedEntityNavigation } from "next-vibe/unified-ui/_shared/related-entities";
import {
  useWidgetContext,
  useWidgetIsInteractive,
  useWidgetLocale,
  useWidgetNavigation,
  useWidgetResponse,
  useWidgetResponseOnly,
  useWidgetTranslation,
  useWidgetUser,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { formatAnalyticsValue } from "next-vibe/unified-ui/analytics/format";
import { DashboardLayout } from "next-vibe/unified-ui/templates/dashboard/layout";
import type { JSX } from "react";

import {
  SubscriptionStatusAdminFilter,
  type SubscriptionStatusAdminFilterValue,
} from "../admin/enum";
import type definition from "./definition";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function SubscriptionDashboardWidget(_props: {
  field: (typeof definition.GET)["fields"];
}): JSX.Element {
  const { endpointMutations } = useWidgetContext();
  const { push: navigate } = useWidgetNavigation();
  const t = useWidgetTranslation<typeof definition.GET>();
  const locale = useWidgetLocale();
  const data = useWidgetValue<typeof definition.GET>();
  const response = useWidgetResponse();
  const user = useWidgetUser();
  const responseOnly = useWidgetResponseOnly();
  const isInteractive = useWidgetIsInteractive() && !responseOnly;
  const isAdmin = !user.isPublic && user.roles.includes(UserRole.ADMIN);
  const openRelated = useRelatedEntityNavigation();
  const read = endpointMutations?.read;
  const refresh = (): void => void read?.refetch();
  const formatCount = (value: number): string =>
    formatAnalyticsValue(value, { format: "number", locale });

  const showSubscriptions = (
    status?: typeof SubscriptionStatusAdminFilterValue,
  ): void =>
    openRelated(
      () =>
        import("../admin/list/definition").then(
          ({ default: endpoint }) => endpoint.GET,
        ),
      { data: status ? { searchFilters: { status: [status] } } : undefined },
    );

  const showOwnSubscription = (): void => {
    void import("../definition").then(({ default: endpoint }) =>
      navigate(endpoint.GET),
    );
  };

  const manage = (): void => {
    void import("../update/definition").then(({ default: endpoint }) =>
      navigate(endpoint.PUT),
    );
  };

  return (
    <DashboardLayout
      title={t("get.title")}
      answer={
        data &&
        t("widget.answer", {
          active: formatCount(data.activeCount),
          total: formatCount(data.totalCount),
        })
      }
      scope={t(isAdmin ? "widget.platformScope" : "widget.selfScope")}
      actions={
        isInteractive &&
        read && (
          <Button type="button" variant="outline" size="sm" onClick={refresh}>
            <RefreshCw className="size-4" aria-hidden="true" />
            {t("widget.refresh")}
          </Button>
        )
      }
      measures={
        data && (
          <KpiGrid columns={4}>
            <KpiTile
              label={t("get.response.activeCount")}
              value={data.activeCount}
              tone="positive"
              locale={locale}
              onClick={
                isInteractive && isAdmin
                  ? () =>
                      showSubscriptions(SubscriptionStatusAdminFilter.ACTIVE)
                  : undefined
              }
            />
            <KpiTile
              label={t("get.response.cancelingCount")}
              value={data.cancelingCount}
              tone={data.cancelingCount > 0 ? "warning" : "default"}
              locale={locale}
              onClick={
                isInteractive && !isAdmin ? showOwnSubscription : undefined
              }
            />
            <KpiTile
              label={t("get.response.trialCount")}
              value={data.trialCount}
              locale={locale}
              onClick={
                isInteractive && isAdmin
                  ? () =>
                      showSubscriptions(SubscriptionStatusAdminFilter.TRIALING)
                  : undefined
              }
            />
            <KpiTile
              label={t("get.response.totalCount")}
              value={data.totalCount}
              locale={locale}
              onClick={
                isInteractive && isAdmin ? () => showSubscriptions() : undefined
              }
            />
          </KpiGrid>
        )
      }
    >
      {!data && read?.isFetching && (
        <LoadingBlock message={t("widget.loading")} />
      )}
      {!data && !read?.isFetching && response?.success === false && (
        <ResultBanner
          variant="warning"
          title={t("get.errors.server.title")}
          message={t("get.errors.server.description")}
        />
      )}
      {isInteractive && (
        <Div className="flex flex-wrap items-center gap-2">
          {isAdmin && (
            <Button
              type="button"
              variant="outline"
              onClick={() => showSubscriptions()}
            >
              {t("widget.renewalDiagnostics")}
            </Button>
          )}
          <Button type="button" variant="outline" onClick={showOwnSubscription}>
            {t("widget.mySubscription")}
          </Button>
          <Button type="button" variant="outline" onClick={manage}>
            {t("widget.manage")}
          </Button>
        </Div>
      )}
    </DashboardLayout>
  );
}
