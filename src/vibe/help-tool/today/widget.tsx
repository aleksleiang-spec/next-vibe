"use client";

import { useQueryClient } from "@tanstack/react-query";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { toIntlLocale } from "next-vibe/core/i18n/core/language-utils";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import operationsDefinition from "next-vibe/logger/operations-summary/definition";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { Platform } from "next-vibe/platforms/platforms";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { Li } from "next-vibe/ui/components/li";
import { Link } from "next-vibe/ui/components/link";
import { LoadingBlock } from "next-vibe/ui/components/loading-block";
import { Span } from "next-vibe/ui/components/span";
import { H2, P } from "next-vibe/ui/components/typography";
import { Ul } from "next-vibe/ui/components/ul";
import { useEndpoint } from "next-vibe/unified-ui/hooks/use-endpoint";
import { type JSX, type ReactNode, useMemo } from "react";

import { scopedTranslation as notificationsTranslation } from "@/notifications/i18n";
import notificationsDefinition from "@/notifications/list/definition";

import type { HelpGetResponseOutput } from "../definition";
import { scopedTranslation } from "./i18n";
import {
  getAccountQueue,
  getOperationsQueue,
  getTodaySource,
  TODAY_NOTIFICATION_LIMIT,
} from "./model";

interface ToolsTodayProps {
  locale: CountryLanguage;
  logger: EndpointLogger;
  user: JwtPayloadType;
  platform: Platform;
  preview: boolean;
  destinations: HelpGetResponseOutput["adminCatalogDestinations"];
  onOpen: (alias: string, args?: Record<string, string>) => void;
}

type SourceProps = Pick<ToolsTodayProps, "locale" | "logger" | "user"> & {
  queryKey: string;
};

const actionClass = "min-h-11 h-auto max-w-full whitespace-normal text-start";

export function ToolsToday(props: ToolsTodayProps): JSX.Element | null {
  const { locale, user, platform, preview } = props;
  if (user.isPublic) {
    return null;
  }
  const source = getTodaySource(user, platform, preview);
  const queryKey = JSON.stringify([
    "tools-today",
    source,
    user.id,
    user.roles,
    locale,
  ]);
  if (source === "operations") {
    return <OperationsToday key={queryKey} {...props} queryKey={queryKey} />;
  }
  if (source === "account") {
    return <AccountToday key={queryKey} {...props} queryKey={queryKey} />;
  }
  const { t } = scopedTranslation.scopedT(locale);
  return (
    <TodayBriefing title={t("title")}>
      <P className="text-sm text-muted-foreground">
        {t(preview ? "preview" : "unavailable")}
      </P>
    </TodayBriefing>
  );
}

function TodayBriefing({
  title,
  scope,
  children,
}: {
  title: string;
  scope?: string;
  children: ReactNode;
}): JSX.Element {
  return (
    <Div className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 sm:p-5">
      <Div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <H2 className="border-0 pb-0 text-lg font-semibold">{title}</H2>
        {scope && <P className="text-xs text-muted-foreground">{scope}</P>}
      </Div>
      {children}
    </Div>
  );
}

function OperationsToday({
  locale,
  logger,
  user,
  queryKey,
  destinations,
  onOpen,
}: SourceProps &
  Pick<ToolsTodayProps, "destinations" | "onOpen">): JSX.Element {
  const options = useMemo(
    () => ({
      read: {
        formOptions: { persistenceKey: queryKey },
        queryOptions: { queryKey, staleTime: 0, refetchOnWindowFocus: true },
      },
    }),
    [queryKey],
  );
  const { read } = useEndpoint(operationsDefinition, options, logger, user);
  const { t } = scopedTranslation.scopedT(locale);
  const response = read.response;
  const summary = response?.success ? response.data.summary : undefined;
  const queue = summary && getOperationsQueue(summary);
  const numbers = new Intl.NumberFormat(toIntlLocale(locale));

  return (
    <TodayBriefing title={t("operations.title")} scope={t("operations.scope")}>
      <P className="text-sm text-muted-foreground">
        {t("operations.briefing")}
      </P>
      {queue ? (
        <>
          {queue.items.length > 0 && (
            <Ul className="m-0 list-none divide-y rounded-lg border p-0">
              {queue.items.map(({ label, count, drill }) => (
                <Li
                  key={label}
                  className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 px-3 py-1.5"
                >
                  <P className="flex min-w-0 items-baseline gap-2 text-sm">
                    <Span>{t(`operations.${label}`)}</Span>
                    <Span className="font-semibold tabular-nums">
                      {numbers.format(count)}
                    </Span>
                  </P>
                  {destinations && Object.hasOwn(destinations, drill.alias) && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className={actionClass}
                      onClick={() => onOpen(drill.alias, drill.args)}
                    >
                      {t(
                        label === "errorAlert"
                          ? "operations.reviewErrors"
                          : "operations.reviewTasks",
                      )}
                    </Button>
                  )}
                </Li>
              ))}
            </Ul>
          )}
          {queue.partial ? (
            <TodayReadState
              locale={locale}
              message={t("operations.partial")}
              pending={read.isFetching}
              onRetry={() => void read.refetch()}
            />
          ) : queue.items.length === 0 ? (
            <P className="text-sm">{t("operations.clear")}</P>
          ) : null}
          <TodayFreshness
            locale={locale}
            queryKey={queryKey}
            pending={read.isFetching}
          />
        </>
      ) : (
        <TodayReadState
          locale={locale}
          pending={read.status === "loading" || read.isFetching}
          onRetry={() => void read.refetch()}
        />
      )}
    </TodayBriefing>
  );
}

function AccountToday({
  locale,
  logger,
  user,
  queryKey,
}: SourceProps): JSX.Element {
  const options = useMemo(
    () => ({
      read: {
        formOptions: { persistenceKey: queryKey },
        initialState: {
          paginationInfo: { page: 1, limit: TODAY_NOTIFICATION_LIMIT },
        },
        queryOptions: { queryKey, staleTime: 0, refetchOnWindowFocus: true },
      },
    }),
    [queryKey],
  );
  const { read } = useEndpoint(notificationsDefinition, options, logger, user);
  const { t } = scopedTranslation.scopedT(locale);
  const { t: notificationT } = notificationsTranslation.scopedT(locale);
  const response = read.response;
  const queue = response?.success ? getAccountQueue(response.data) : undefined;
  const intlLocale = toIntlLocale(locale);
  const numbers = new Intl.NumberFormat(intlLocale);
  const dates = new Intl.DateTimeFormat(intlLocale, { dateStyle: "medium" });

  return (
    <TodayBriefing title={t("account.title")}>
      {queue ? (
        <>
          <Div className="flex flex-wrap gap-x-2 text-sm" aria-live="polite">
            {queue.count === 0 ? (
              t("account.clear")
            ) : (
              <>
                <Span>{t("account.unread")}</Span>
                <Span className="font-semibold tabular-nums">
                  {numbers.format(queue.count)}
                </Span>
              </>
            )}
          </Div>
          {queue.items.length > 0 && (
            <Ul
              aria-label={t("account.latestUnread")}
              className="m-0 list-none divide-y rounded-lg border p-0"
            >
              {queue.items.map(({ id, type, createdAt }) => (
                <Li
                  key={id}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-3 py-2 text-sm"
                >
                  <Span>
                    {type ? notificationT(type) : t("account.notification")}
                  </Span>
                  <Span className="text-xs text-muted-foreground">
                    {dates.format(new Date(createdAt))}
                  </Span>
                </Li>
              ))}
            </Ul>
          )}
          {queue.count > queue.items.length && queue.items.length > 0 && (
            <P className="text-xs text-muted-foreground">
              {t("account.showingLatest", {
                shown: numbers.format(queue.items.length),
                total: numbers.format(queue.count),
              })}
            </P>
          )}
          <TodayFreshness
            locale={locale}
            queryKey={queryKey}
            pending={read.isFetching}
            localTime
          />
        </>
      ) : (
        <TodayReadState
          locale={locale}
          pending={read.status === "loading" || read.isFetching}
          onRetry={() => void read.refetch()}
        />
      )}
      <Div>
        <Button asChild variant="outline" size="sm" className={actionClass}>
          <Link href={`/${locale}/user/notifications`}>
            {t("account.open")}
          </Link>
        </Button>
      </Div>
    </TodayBriefing>
  );
}

function TodayFreshness({
  locale,
  queryKey,
  pending,
  localTime = false,
}: {
  locale: CountryLanguage;
  queryKey: string;
  pending: boolean;
  localTime?: boolean;
}): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const queryClient = useQueryClient();
  const readAt = queryClient.getQueryState([queryKey])?.dataUpdatedAt;
  const time = readAt
    ? new Intl.DateTimeFormat(
        toIntlLocale(locale),
        localTime
          ? {
              day: "numeric",
              month: "short",
              year: "numeric",
              hour: "numeric",
              minute: "2-digit",
              timeZoneName: "short",
            }
          : { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" },
      ).format(readAt)
    : undefined;

  return (
    <Div
      className="flex flex-wrap gap-x-3 text-xs text-muted-foreground"
      aria-live="polite"
    >
      {time && (
        <Span>{t(localTime ? "checkedAtLocal" : "checkedAt", { time })}</Span>
      )}
      {pending && <Span>{t("refreshing")}</Span>}
    </Div>
  );
}

function TodayReadState({
  locale,
  message,
  pending,
  onRetry,
}: {
  locale: CountryLanguage;
  message?: string;
  pending: boolean;
  onRetry: () => void;
}): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  return pending && !message ? (
    <LoadingBlock announce message={t("loading")} />
  ) : (
    <Div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <Div className="text-sm text-muted-foreground" aria-live="polite">
        {message ?? t("unavailable")}
      </Div>
      <Button
        type="button"
        size="sm"
        variant="outline"
        className={actionClass}
        disabled={pending}
        onClick={onRetry}
      >
        {t("retry")}
      </Button>
    </Div>
  );
}
