/**
 * Users List Widget
 * Admin user directory. Web: KPI strip, search, quick filters, sortable table.
 * CLI/MCP: one line per user plus a pagination hint.
 */

"use client";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { isCliPlatform, Platform } from "next-vibe/platforms/platforms";
import { KpiGrid, KpiTile } from "next-vibe/ui/components/analytics";
import { Avatar, AvatarFallback } from "next-vibe/ui/components/avatar";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { EmptyBlock } from "next-vibe/ui/components/empty-block";
import { ArrowDown } from "next-vibe/ui/components/icons/ArrowDown";
import { ArrowUp } from "next-vibe/ui/components/icons/ArrowUp";
import { BarChart3 } from "next-vibe/ui/components/icons/BarChart3";
import { ChevronLeft } from "next-vibe/ui/components/icons/ChevronLeft";
import { ChevronRight } from "next-vibe/ui/components/icons/ChevronRight";
import { Filter } from "next-vibe/ui/components/icons/Filter";
import { RefreshCw } from "next-vibe/ui/components/icons/RefreshCw";
import { UserPlus } from "next-vibe/ui/components/icons/UserPlus";
import { Users } from "next-vibe/ui/components/icons/Users";
import { X } from "next-vibe/ui/components/icons/X";
import { Input } from "next-vibe/ui/components/input";
import { Label } from "next-vibe/ui/components/label";
import { LoadingBlock } from "next-vibe/ui/components/loading-block";
import { Pre } from "next-vibe/ui/components/pre";
import { Span } from "next-vibe/ui/components/span";
import { StatusPill } from "next-vibe/ui/components/status-pill";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "next-vibe/ui/components/table";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import { usePickerCallback } from "next-vibe/unified-ui/_shared/picker-context";
import { useRelatedEntityNavigation } from "next-vibe/unified-ui/_shared/related-entities";
import {
  useWidgetContext,
  useWidgetForm,
  useWidgetLocale,
  useWidgetNavigation,
  useWidgetOnSubmit,
  useWidgetPlatform,
  useWidgetResponse,
  useWidgetResponseOnly,
  useWidgetTranslation,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { useDirectoryHistory } from "next-vibe/unified-ui/hooks/use-directory-history";
import { useCollectionPage } from "next-vibe/unified-ui/templates/collection";
import { scopedTranslation as collectionTranslation } from "next-vibe/unified-ui/templates/collection/i18n";
import { currentCollectionExport } from "next-vibe/unified-ui/templates/collection/model";
import { CollectionWorkspace } from "next-vibe/unified-ui/templates/collection/workspace";
import { BooleanFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/boolean-field/widget";
import { DateFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/date-field/widget";
import { MultiSelectFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/multiselect-field/widget";
import { NumberFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/number-field/widget";
import { SelectFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/select-field/widget";
import { TextFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/text-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { NavigateButtonWidget } from "next-vibe/unified-ui/widgets/interactive/navigate-button/widget";
import type React from "react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { ChannelType } from "@/leads/growth/enum";
import { scopedTranslation as growthTranslation } from "@/leads/growth/i18n";

import {
  cell,
  formatDay,
  formatNumber,
  formatRelative,
  formatUsd,
  roleLabel,
  subscriptionPlanLabel,
  subscriptionStatusLabel,
  subscriptionStatusVariant,
} from "../format";
import {
  userCollectionDestination,
  userCollectionRow,
  userCollectionScope,
  userCollectionSort,
} from "./collection";
import { FREE_BURN_MIN_CREDITS, USERS_LIST_ALIAS } from "./constants";
import type { UserListResponseOutput, UserListRow } from "./definition";
import definition from "./definition";
import {
  AccountStateFilter,
  LastActiveFilter,
  ListSortOrder,
  PayerFilter,
  UserListSortField,
  UsersAudience,
} from "./enum";

interface CustomWidgetProps {
  field: (typeof definition.GET)["fields"];
}

type ListT = ReturnType<typeof useWidgetTranslation<typeof definition.GET>>;
type SortFieldValue =
  (typeof UserListSortField)[keyof typeof UserListSortField];
type PayerValue = (typeof PayerFilter)[keyof typeof PayerFilter];
type LastActiveValue = (typeof LastActiveFilter)[keyof typeof LastActiveFilter];

const ADMIN_ROLE = "enums.userRole.admin";

/** One line of attribution: channel / campaign, plus the ref code once. */
function sourceText(
  user: UserListRow,
  t: ListT,
  locale: CountryLanguage,
): string {
  const code = user.referralCode ?? user.firstRefCode;
  if (!user.source && code) {
    return t("widget.refCode", { code });
  }
  const [channel, ...campaignParts] = user.source?.split(" / ") ?? [];
  const localizedSource =
    channel === "direct"
      ? [
          growthTranslation.scopedT(locale).t(ChannelType.DIRECT),
          ...campaignParts,
        ].join(" / ")
      : user.source;
  const source =
    localizedSource ??
    (user.referredByEmail
      ? t("widget.referredBy", { email: user.referredByEmail })
      : "");
  if (code && !source.toLowerCase().includes(code.toLowerCase())) {
    return [source, t("widget.refCode", { code })].filter(Boolean).join(" · ");
  }
  return source;
}

/** Shorten from the middle so the email domain stays visible. */
function middleTruncate(value: string, width: number): string {
  if (value.length <= width) {
    return value;
  }
  const keep = width - 1;
  const head = Math.ceil(keep / 2);
  return `${value.slice(0, head)}~${value.slice(value.length - (keep - head))}`;
}

/** Never paid but spent at least the free-burn threshold. */
function isFreeBurner(user: UserListRow): boolean {
  return (
    !user.roles.includes(ADMIN_ROLE) &&
    user.paymentsCount === 0 &&
    user.creditsSpent >= FREE_BURN_MIN_CREDITS
  );
}

function displayName(user: UserListRow): string {
  return user.privateName || user.publicName || user.email;
}

// ─── CLI / MCP text output ──────────────────────────────────────────────────

function renderText(
  data: UserListResponseOutput,
  t: ListT,
  locale: CountryLanguage,
): string {
  const { summary, users } = data;
  const lines: string[] = [];
  lines.push(
    t("widget.text.header", {
      total: summary.totalCount,
      paying: summary.payingCount,
      paid: formatUsd(summary.totalPaidUsd, locale),
    }),
  );
  lines.push(
    t("widget.text.subheader", {
      verified: summary.verifiedCount,
      active: summary.activeMonthCount,
      banned: summary.bannedCount,
      weekly: summary.signupsByWeek.join(" "),
    }),
  );
  if (users.length === 0) {
    lines.push(t("widget.empty.filtered"));
    return lines.join("\n");
  }
  lines.push("");
  lines.push(
    [
      cell(t("widget.columns.user"), 44),
      cell(t("widget.columns.flags"), 28),
      cell(t("widget.columns.joined"), 12),
      cell(t("widget.columns.lastActive"), 14),
      cell(t("widget.columns.credits"), 9),
      cell(t("widget.columns.spent"), 20),
      cell(t("widget.columns.paid"), 9),
      cell(t("widget.columns.subscription"), 10),
      cell(t("widget.columns.source"), 22),
      t("widget.columns.id"),
    ].join(" "),
  );
  for (const user of users) {
    const flags = [
      user.roles.includes(ADMIN_ROLE) ? t("widget.flags.admin") : "",
      user.isBanned ? t("widget.flags.banned") : "",
      user.emailVerified ? "" : t("widget.flags.unverified"),
      isFreeBurner(user) ? t("widget.flags.freeBurn") : "",
    ]
      .filter(Boolean)
      .join(",");
    lines.push(
      [
        cell(middleTruncate(user.email, 44), 44),
        cell(flags || "-", 28),
        cell(formatDay(user.createdAt, locale), 12),
        cell(
          user.lastActiveAt
            ? formatRelative(user.lastActiveAt, locale)
            : t("widget.never"),
          14,
        ),
        cell(formatNumber(user.creditBalance, locale), 9),
        cell(
          `${formatNumber(user.creditsSpent, locale)} (${formatNumber(user.creditsSpent30d, locale)} 30d)`,
          20,
        ),
        cell(
          user.totalPaidUsd > 0 ? formatUsd(user.totalPaidUsd, locale) : "-",
          9,
        ),
        cell(
          user.plan
            ? subscriptionPlanLabel(user.plan, locale)
            : user.subscriptionStatus
              ? subscriptionStatusLabel(user.subscriptionStatus, locale)
              : "-",
          10,
        ),
        cell(sourceText(user, t, locale) || t("widget.notTracked"), 22),
        user.id,
      ].join(" "),
    );
  }
  if (summary.pageCount > 1) {
    lines.push("");
    lines.push(
      t("widget.text.pageHint", {
        page: summary.page,
        pages: summary.pageCount,
        next: Math.min(summary.page + 1, summary.pageCount),
      }),
    );
  }
  lines.push(t("widget.text.detailHint"));
  return lines.join("\n");
}

// ─── Web pieces ─────────────────────────────────────────────────────────────

function SortHeader({
  label,
  field,
  activeField,
  order,
  onSort,
  className,
}: {
  label: string;
  field: SortFieldValue;
  activeField: SortFieldValue;
  order: (typeof ListSortOrder)[keyof typeof ListSortOrder];
  onSort: (field: SortFieldValue) => void;
  className?: string;
}): React.JSX.Element {
  const active = field === activeField;
  return (
    <TableHead
      className={className}
      aria-sort={
        active
          ? order === ListSortOrder.ASC
            ? "ascending"
            : "descending"
          : "none"
      }
    >
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => onSort(field)}
        className={cn(
          "h-7 px-1 -ml-1 gap-1 text-xs font-medium",
          active ? "text-foreground" : "text-muted-foreground",
        )}
      >
        {label}
        {active &&
          (order === ListSortOrder.ASC ? (
            <ArrowUp className="h-3 w-3" />
          ) : (
            <ArrowDown className="h-3 w-3" />
          ))}
      </Button>
    </TableHead>
  );
}

function UserCell({
  user,
  t,
  locale,
  picker,
}: {
  user: UserListRow;
  t: ListT;
  locale: CountryLanguage;
  picker: boolean;
}): React.JSX.Element {
  const name = displayName(user);
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  return (
    <Div className="flex min-w-0 flex-1 items-center gap-2">
      <Avatar className="size-8">
        <AvatarFallback className="bg-muted text-xs font-semibold">
          {initials}
        </AvatarFallback>
      </Avatar>
      <Div className="min-w-0 flex-1">
        <Div className="flex min-w-0 flex-wrap items-center gap-1.5">
          <Span
            className={cn(
              "max-w-full text-sm font-medium @3xl:max-w-[220px]",
              !picker && name === user.email
                ? "break-all @3xl:truncate"
                : "truncate",
            )}
          >
            {name}
          </Span>
          <Div
            className={cn(
              "flex flex-wrap gap-1",
              !picker && "hidden @3xl:flex",
            )}
          >
            {user.roles
              .filter((role) => role !== "enums.userRole.customer")
              .map((role) => (
                <StatusPill
                  key={role}
                  status={role}
                  label={roleLabel(role, locale)}
                  variant="muted"
                />
              ))}
            {picker && user.isBanned && (
              <StatusPill
                status="banned"
                label={t("widget.flags.banned")}
                variant="danger"
              />
            )}
            {isFreeBurner(user) && (
              <StatusPill
                status="free-burn"
                label={t("widget.flags.freeBurn")}
                variant="warning"
              />
            )}
            {!user.emailVerified && (
              <StatusPill
                status="unverified"
                label={t("widget.flags.unverified")}
                variant="warning"
              />
            )}
          </Div>
        </Div>
        {name !== user.email && (
          <Span className="block max-w-full break-all text-xs text-muted-foreground @3xl:max-w-[320px] @3xl:truncate">
            {user.email}
          </Span>
        )}
      </Div>
    </Div>
  );
}

function planLabel(
  user: UserListRow,
  t: ListT,
  locale: CountryLanguage,
): string {
  if (user.plan) {
    return subscriptionPlanLabel(user.plan, locale);
  }
  return user.paymentsCount > 0 ? t("widget.oneOff") : t("widget.planFree");
}

/** Phone card: identity, balance, email, then plan and status. */
function UserCard({
  user,
  t,
  locale,
  onOpen,
}: {
  user: UserListRow;
  t: ListT;
  locale: CountryLanguage;
  onOpen: () => void;
}): React.JSX.Element {
  const name = displayName(user);
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  return (
    <Button
      type="button"
      variant="ghost"
      className="h-auto min-h-16 w-full min-w-0 items-start justify-start gap-3 rounded-none px-3 py-3 text-start font-normal whitespace-normal"
      aria-label={t("widget.actions.openUser", { email: user.email })}
      onClick={onOpen}
    >
      <Avatar className="size-9 shrink-0">
        <AvatarFallback className="bg-muted text-xs font-semibold">
          {initials}
        </AvatarFallback>
      </Avatar>
      <Div className="flex min-w-0 flex-1 flex-col gap-1">
        <Div className="flex min-w-0 items-baseline gap-2">
          <Span className="min-w-0 flex-1 truncate text-sm font-medium">
            {name}
          </Span>
          <Span
            className={cn(
              "shrink-0 text-sm tabular-nums",
              user.creditBalance === 0
                ? "text-muted-foreground"
                : "font-medium",
            )}
          >
            {t("widget.creditAmount", {
              count: formatNumber(user.creditBalance, locale, 2),
            })}
          </Span>
        </Div>
        {name !== user.email && (
          <Span className="block min-w-0 truncate text-xs text-muted-foreground">
            {user.email}
          </Span>
        )}
        <Div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <Span className="text-muted-foreground">
            {planLabel(user, t, locale)}
          </Span>
          <AccountStatus user={user} t={t} locale={locale} />
          {user.roles
            .filter((role) => role !== "enums.userRole.customer")
            .map((role) => (
              <StatusPill
                key={role}
                status={role}
                label={roleLabel(role, locale)}
                variant="muted"
              />
            ))}
          {!user.emailVerified && (
            <StatusPill
              status="unverified"
              label={t("widget.flags.unverified")}
              variant="warning"
            />
          )}
        </Div>
      </Div>
      <ChevronRight
        aria-hidden="true"
        className="mt-0.5 size-4 shrink-0 text-muted-foreground"
      />
    </Button>
  );
}

function AccountStatus({
  user,
  t,
  locale,
}: {
  user: UserListRow;
  t: ListT;
  locale: CountryLanguage;
}): React.JSX.Element {
  if (user.isBanned) {
    return (
      <StatusPill
        status="banned"
        label={t("widget.flags.banned")}
        variant="danger"
      />
    );
  }
  if (!user.isActive) {
    return (
      <StatusPill
        status="inactive"
        label={t("widget.accountInactive")}
        variant="muted"
      />
    );
  }
  if (user.subscriptionStatus) {
    return (
      <StatusPill
        status={user.subscriptionStatus}
        label={subscriptionStatusLabel(user.subscriptionStatus, locale)}
        variant={subscriptionStatusVariant(user.subscriptionStatus)}
      />
    );
  }
  return (
    <StatusPill
      status="active"
      label={t("widget.accountActive")}
      variant="muted"
    />
  );
}

function QuickChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}): React.JSX.Element {
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "min-h-8 rounded-full border px-2.5 text-xs font-medium transition-colors",
        active
          ? "bg-primary text-primary-foreground border-primary hover:bg-primary/90"
          : "bg-background text-muted-foreground border-border hover:border-primary/50 hover:text-foreground",
      )}
    >
      {label}
    </Button>
  );
}

/** Active filter shown as a removable chip (drill-downs land with these set). */
function ActiveFilterChip({
  label,
  value,
  removeLabel,
  onRemove,
}: {
  label: string;
  value: string;
  removeLabel: string;
  onRemove: () => void;
}): React.JSX.Element {
  return (
    <Span className="inline-flex max-w-full items-center gap-1 rounded-full border border-primary/30 bg-primary/5 py-0.5 pe-1 ps-2.5 text-xs">
      <Span className="text-muted-foreground">{label}</Span>
      <Span className="truncate font-medium text-foreground">{value}</Span>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onRemove}
        aria-label={removeLabel}
        className="h-5 w-5 rounded-full p-0 text-muted-foreground hover:text-foreground"
      >
        <X className="h-3 w-3" />
      </Button>
    </Span>
  );
}

/**
 * Optional numeric bound. Empty means "no bound": a stepper would force 0 and
 * silently filter out every user with credits.
 */
function CreditBoundInput({
  label,
  placeholder,
  value,
  onCommit,
}: {
  label: string;
  placeholder: string;
  value: number | undefined;
  onCommit: (next: number | undefined) => void;
}): React.JSX.Element {
  const [text, setText] = useState(value === undefined ? "" : String(value));
  const commit = (): void => {
    const trimmed = text.trim();
    const parsed = Number(trimmed);
    const next =
      trimmed === "" || !Number.isFinite(parsed) || parsed < 0
        ? undefined
        : parsed;
    if (next !== value) {
      onCommit(next);
    }
  };
  return (
    <Div className="flex flex-col gap-2">
      <Label className="text-sm font-medium">{label}</Label>
      <Input
        type="text"
        keyboardType="numeric"
        value={text}
        placeholder={placeholder}
        onChangeText={setText}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            commit();
          }
        }}
      />
    </Div>
  );
}

// ─── Container ──────────────────────────────────────────────────────────────

export function UsersListContainer({
  field,
}: CustomWidgetProps): React.JSX.Element {
  const children = field.children;
  const { endpointMutations } = useWidgetContext();
  const searchId = useId();
  const collectionPage = useCollectionPage();
  const locale = useWidgetLocale();
  const platform = useWidgetPlatform();
  const responseOnly = useWidgetResponseOnly();
  const { push: navigate } = useWidgetNavigation();
  const openRelated = useRelatedEntityNavigation();
  const t = useWidgetTranslation<typeof definition.GET>();
  const form = useWidgetForm<typeof definition.GET>();
  const collection = form.watch("collection");
  const preserveDirectory = useDirectoryHistory(USERS_LIST_ALIAS, () => {
    const values = form.getValues();
    return { ...values, collection: { columns: values.collection?.columns } };
  });
  const onSubmit = useWidgetOnSubmit();
  const onPick = usePickerCallback<UserListRow>();
  const isPickerMode = !!onPick;
  const data = useWidgetValue<typeof definition.GET>();
  const response = useWidgetResponse();
  const listError = response?.success === false ? response : undefined;
  const showRecovery =
    Boolean(listError) ||
    (!data && endpointMutations?.read?.isLoading === false);
  const [showFilters, setShowFilters] = useState(false);
  // Browsing defaults to real people; a search looks across every account.
  // "applied" = default on, "searching" = paused while a search runs,
  // "manual" = the admin chose the audience, so never touch it again.
  const [humansMode, setHumansMode] = useState<
    "applied" | "searching" | "manual"
  >(() =>
    isPickerMode || form.getValues("audience") !== undefined
      ? "manual"
      : (form.getValues("search") ?? "").trim()
        ? "searching"
        : "applied",
  );
  const humansRefetch = useRef(false);
  const humansSeeded = useRef(false);

  const sortBy: SortFieldValue =
    form.watch("sortBy") ?? UserListSortField.CREATED_AT;
  const sortOrder = form.watch("sortOrder") ?? ListSortOrder.DESC;
  const payer = form.watch("payer");
  const lastActive = form.watch("lastActive");

  const submit = useCallback((): void => {
    if (onSubmit) {
      onSubmit();
    }
  }, [onSubmit]);

  const resetPageAndSubmit = useCallback((): void => {
    form.setValue("page", 1, { shouldDirty: true });
    if (form.getValues("collection.export")) {
      form.setValue("collection.export", undefined, { shouldDirty: true });
    }
    submit();
  }, [form, submit]);

  const handleSort = useCallback(
    (fieldName: SortFieldValue): void => {
      if (fieldName === sortBy) {
        form.setValue(
          "sortOrder",
          sortOrder === ListSortOrder.DESC
            ? ListSortOrder.ASC
            : ListSortOrder.DESC,
          { shouldDirty: true },
        );
      } else {
        form.setValue("sortBy", fieldName, { shouldDirty: true });
        form.setValue("sortOrder", ListSortOrder.DESC, { shouldDirty: true });
      }
      resetPageAndSubmit();
    },
    [form, sortBy, sortOrder, resetPageAndSubmit],
  );

  const togglePayer = useCallback(
    (value: PayerValue): void => {
      const wasFreeBurn =
        payer === PayerFilter.FREE &&
        form.getValues("spentMin") === FREE_BURN_MIN_CREDITS;
      form.setValue(
        "payer",
        payer === value && !wasFreeBurn ? undefined : value,
        {
          shouldDirty: true,
        },
      );
      if (wasFreeBurn) {
        form.setValue("spentMin", undefined, { shouldDirty: true });
      }
      if (payer !== value && value === PayerFilter.PAID) {
        form.setValue("sortBy", UserListSortField.TOTAL_PAID, {
          shouldDirty: true,
        });
        form.setValue("sortOrder", ListSortOrder.DESC, { shouldDirty: true });
      }
      resetPageAndSubmit();
    },
    [form, payer, resetPageAndSubmit],
  );

  const toggleLastActive = useCallback(
    (value: LastActiveValue): void => {
      form.setValue("lastActive", lastActive === value ? undefined : value, {
        shouldDirty: true,
      });
      if (lastActive !== value) {
        form.setValue("sortBy", UserListSortField.LAST_ACTIVE, {
          shouldDirty: true,
        });
        form.setValue("sortOrder", ListSortOrder.DESC, { shouldDirty: true });
      }
      resetPageAndSubmit();
    },
    [form, lastActive, resetPageAndSubmit],
  );

  const handleClearFilters = useCallback((): void => {
    form.setValue("search", "", { shouldDirty: true });
    form.setValue("roles", [], { shouldDirty: true });
    form.setValue("accountState", [], { shouldDirty: true });
    form.setValue("requiredState", undefined, { shouldDirty: true });
    form.setValue("accountLocale", "", { shouldDirty: true });
    form.setValue("attributedRefCode", "", { shouldDirty: true });
    form.setValue("payer", undefined, { shouldDirty: true });
    form.setValue("subscription", undefined, { shouldDirty: true });
    form.setValue("lastActive", undefined, { shouldDirty: true });
    form.setValue("signupFrom", undefined, { shouldDirty: true });
    form.setValue("signupTo", undefined, { shouldDirty: true });
    form.setValue("creditsMin", undefined, { shouldDirty: true });
    form.setValue("creditsMax", undefined, { shouldDirty: true });
    form.setValue("source", "", { shouldDirty: true });
    form.setValue("referralActivity", undefined, { shouldDirty: true });
    form.setValue("audience", isPickerMode ? undefined : UsersAudience.ALL, {
      shouldDirty: true,
    });
    setHumansMode("manual");
    form.setValue("channel", "", { shouldDirty: true });
    form.setValue("channelType", undefined, { shouldDirty: true });
    form.setValue("refCode", "", { shouldDirty: true });
    form.setValue("plan", undefined, { shouldDirty: true });
    form.setValue("activeFrom", undefined, { shouldDirty: true });
    form.setValue("activeTo", undefined, { shouldDirty: true });
    form.setValue("spentMin", undefined, { shouldDirty: true });
    form.setValue("hasSpentCredits", undefined, { shouldDirty: true });
    form.setValue("paidFrom", undefined, { shouldDirty: true });
    form.setValue("paidTo", undefined, { shouldDirty: true });
    resetPageAndSubmit();
  }, [form, resetPageAndSubmit, isPickerMode]);

  const handlePageChange = useCallback(
    (page: number): void => {
      form.setValue("page", page, { shouldDirty: true });
      submit();
    },
    [form, submit],
  );

  const handleRowClick = (user: UserListRow): void => {
    if (onPick) {
      onPick(user);
      return;
    }
    preserveDirectory();
    openRelated(() => import("../view/definition").then((m) => m.GET), {
      data: userCollectionDestination(user),
    });
  };

  const handleCreate = useCallback((): void => {
    preserveDirectory();
    void (async (): Promise<void> => {
      const createDef = await import("../create/definition");
      navigate(createDef.default.POST);
    })();
  }, [navigate, preserveDirectory]);

  const handleRefresh = useCallback((): void => {
    endpointMutations?.read?.refetch?.();
  }, [endpointMutations]);

  const handleViewStats = useCallback((): void => {
    preserveDirectory();
    openRelated(
      () => import("../stats/definition").then((m) => m.default.GET),
      {
        data: {
          audience: form.getValues("audience"),
          channel: form.getValues("channel") || undefined,
          channelType: form.getValues("channelType"),
          refCode: form.getValues("refCode") || undefined,
          payer: form.getValues("payer"),
          plan: form.getValues("plan"),
          accountState: form.getValues("accountState"),
        },
      },
    );
  }, [openRelated, form, preserveDirectory]);

  const audience = form.watch("audience");
  const watchedAccountState = form.watch("accountState");
  const accountState = watchedAccountState ?? [];
  useEffect(() => {
    if (humansSeeded.current || humansMode !== "applied") {
      return;
    }
    humansSeeded.current = true;
    if (form.getValues("audience") === undefined) {
      humansRefetch.current = true;
      form.setValue("audience", UsersAudience.HUMANS, { shouldDirty: true });
    }
  }, [humansMode, form]);
  // The first read starts before the default lands; refetch once it settles.
  useEffect(() => {
    if (humansRefetch.current && data && onSubmit) {
      humansRefetch.current = false;
      onSubmit();
    }
  }, [data, onSubmit]);
  const syncHumansWithSearch = useCallback(
    (value: string): void => {
      const searching = value.trim().length > 0;
      if (humansMode === "applied" && searching) {
        setHumansMode("searching");
        form.setValue("audience", undefined, { shouldDirty: true });
      } else if (humansMode === "searching" && !searching) {
        setHumansMode("applied");
        form.setValue("audience", UsersAudience.HUMANS, { shouldDirty: true });
      }
    },
    [form, humansMode],
  );
  const toggleHumans = useCallback((): void => {
    setHumansMode("manual");
    form.setValue(
      "audience",
      audience === UsersAudience.HUMANS
        ? UsersAudience.ALL
        : UsersAudience.HUMANS,
      { shouldDirty: true },
    );
    resetPageAndSubmit();
  }, [form, audience, resetPageAndSubmit]);
  const toggleBanned = useCallback((): void => {
    const only =
      watchedAccountState?.length === 1 &&
      watchedAccountState[0] === AccountStateFilter.BANNED;
    form.setValue("accountState", only ? [] : [AccountStateFilter.BANNED], {
      shouldDirty: true,
    });
    resetPageAndSubmit();
  }, [form, watchedAccountState, resetPageAndSubmit]);
  const toggleFreeBurn = useCallback((): void => {
    const on =
      form.getValues("payer") === PayerFilter.FREE &&
      Number(form.getValues("spentMin")) === FREE_BURN_MIN_CREDITS;
    form.setValue("payer", on ? undefined : PayerFilter.FREE, {
      shouldDirty: true,
    });
    form.setValue("spentMin", on ? undefined : FREE_BURN_MIN_CREDITS, {
      shouldDirty: true,
    });
    if (!on) {
      form.setValue("audience", UsersAudience.HUMANS, { shouldDirty: true });
      form.setValue("sortBy", UserListSortField.CREDITS_SPENT, {
        shouldDirty: true,
      });
      form.setValue("sortOrder", ListSortOrder.DESC, { shouldDirty: true });
    }
    resetPageAndSubmit();
  }, [form, resetPageAndSubmit]);
  const toggleVerified = useCallback((): void => {
    const only =
      watchedAccountState?.length === 1 &&
      watchedAccountState[0] === AccountStateFilter.VERIFIED;
    form.setValue("accountState", only ? [] : [AccountStateFilter.VERIFIED], {
      shouldDirty: true,
    });
    resetPageAndSubmit();
  }, [form, watchedAccountState, resetPageAndSubmit]);

  // CLI / MCP: plain text table
  if (responseOnly && (isCliPlatform(platform) || platform === Platform.MCP)) {
    return data ? <Pre>{renderText(data, t, locale)}</Pre> : <Pre>{""}</Pre>;
  }

  const users = data?.users ?? [];
  const summary = data?.summary;
  const currentPage = summary?.page ?? 1;
  const totalPages = summary?.pageCount ?? 1;
  const totalCount = summary?.totalCount ?? 0;
  const rangeStart =
    totalCount === 0 ? 0 : (currentPage - 1) * (summary?.limit ?? 0) + 1;
  const rangeEnd = Math.min(currentPage * (summary?.limit ?? 0), totalCount);

  const search = form.watch("search") ?? "";
  const showingTopCustomers =
    payer === PayerFilter.PAID &&
    sortBy === UserListSortField.TOTAL_PAID &&
    sortOrder === ListSortOrder.DESC;
  const chips: Array<{
    key: string;
    label: string;
    value: string;
    clear: () => void;
  }> = [];
  const clearAnd = (apply: () => void) => (): void => {
    apply();
    resetPageAndSubmit();
  };
  if (payer && payer !== PayerFilter.ANY) {
    chips.push({
      key: "payer",
      label: t("get.fields.payer.label"),
      value: t(payer),
      clear: clearAnd(() =>
        form.setValue("payer", undefined, { shouldDirty: true }),
      ),
    });
  }
  if (lastActive && lastActive !== LastActiveFilter.ANY) {
    chips.push({
      key: "lastActive",
      label: t("get.fields.lastActive.label"),
      value: t(lastActive),
      clear: clearAnd(() =>
        form.setValue("lastActive", undefined, { shouldDirty: true }),
      ),
    });
  }
  const channel = form.watch("channel");
  if (channel) {
    chips.push({
      key: "channel",
      label: t("get.fields.channel.label"),
      value: channel,
      clear: clearAnd(() =>
        form.setValue("channel", "", { shouldDirty: true }),
      ),
    });
  }
  const channelType = form.watch("channelType");
  if (channelType) {
    chips.push({
      key: "channelType",
      label: t("get.fields.channelType.label"),
      value: t(channelType),
      clear: clearAnd(() =>
        form.setValue("channelType", undefined, { shouldDirty: true }),
      ),
    });
  }
  const refCode = form.watch("refCode");
  if (refCode) {
    chips.push({
      key: "refCode",
      label: t("get.fields.refCode.label"),
      value: refCode,
      clear: clearAnd(() =>
        form.setValue("refCode", "", { shouldDirty: true }),
      ),
    });
  }
  const plan = form.watch("plan");
  if (plan) {
    chips.push({
      key: "plan",
      label: t("get.fields.plan.label"),
      value: t(plan),
      clear: clearAnd(() =>
        form.setValue("plan", undefined, { shouldDirty: true }),
      ),
    });
  }
  const signupFrom = form.watch("signupFrom");
  const signupTo = form.watch("signupTo");
  if (signupFrom || signupTo) {
    chips.push({
      key: "signup",
      label: t("widget.chips.signedUp"),
      value: `${signupFrom ? formatDay(signupFrom, locale, true) : "…"} → ${signupTo ? formatDay(signupTo, locale, true) : "…"}`,
      clear: clearAnd(() => {
        form.setValue("signupFrom", undefined, { shouldDirty: true });
        form.setValue("signupTo", undefined, { shouldDirty: true });
      }),
    });
  }
  const activeFrom = form.watch("activeFrom");
  const activeTo = form.watch("activeTo");
  if (activeFrom || activeTo) {
    chips.push({
      key: "active",
      label: t("widget.chips.spentCredits"),
      value: `${activeFrom ? formatDay(activeFrom, locale, true) : "…"} → ${activeTo ? formatDay(activeTo, locale, true) : "…"}`,
      clear: clearAnd(() => {
        form.setValue("activeFrom", undefined, { shouldDirty: true });
        form.setValue("activeTo", undefined, { shouldDirty: true });
      }),
    });
  }
  const paidFrom = form.watch("paidFrom");
  const paidTo = form.watch("paidTo");
  if (paidFrom || paidTo) {
    chips.push({
      key: "paid",
      label: t("widget.chips.paid"),
      value: `${paidFrom ? formatDay(paidFrom, locale, true) : "…"} → ${paidTo ? formatDay(paidTo, locale, true) : "…"}`,
      clear: clearAnd(() => {
        form.setValue("paidFrom", undefined, { shouldDirty: true });
        form.setValue("paidTo", undefined, { shouldDirty: true });
      }),
    });
  }
  if (form.watch("hasSpentCredits")) {
    const label = t("get.fields.hasSpentCredits");
    chips.push({
      key: "hasSpentCredits",
      label,
      value: "",
      clear: clearAnd(() =>
        form.setValue("hasSpentCredits", undefined, { shouldDirty: true }),
      ),
    });
  }
  const spentMin = form.watch("spentMin");
  if (spentMin !== undefined) {
    chips.push({
      key: "spentMin",
      label: t("get.fields.spentMin.label"),
      value: formatNumber(spentMin, locale),
      clear: clearAnd(() =>
        form.setValue("spentMin", undefined, { shouldDirty: true }),
      ),
    });
  }
  const subscription = form.watch("subscription");
  if (subscription) {
    chips.push({
      key: "subscription",
      label: t("get.fields.subscription.label"),
      value: t(subscription),
      clear: clearAnd(() =>
        form.setValue("subscription", undefined, { shouldDirty: true }),
      ),
    });
  }
  if (accountState.length > 0) {
    chips.push({
      key: "accountState",
      label: t("get.fields.accountState.label"),
      value: accountState.map((state) => t(state)).join(", "),
      clear: clearAnd(() =>
        form.setValue("accountState", [], { shouldDirty: true }),
      ),
    });
  }
  const requiredState = form.watch("requiredState");
  if (requiredState) {
    chips.push({
      key: "requiredState",
      label: t("get.fields.requiredState.label"),
      value: t(requiredState),
      clear: clearAnd(() =>
        form.setValue("requiredState", undefined, { shouldDirty: true }),
      ),
    });
  }
  for (const key of ["accountLocale", "attributedRefCode"] as const) {
    const value = form.watch(key);
    if (value) {
      chips.push({
        key,
        label: t(`get.fields.${key}.label`),
        value,
        clear: clearAnd(() => form.setValue(key, "", { shouldDirty: true })),
      });
    }
  }
  const source = form.watch("source");
  if (source) {
    chips.push({
      key: "source",
      label: t("get.fields.source.label"),
      value: source,
      clear: clearAnd(() => form.setValue("source", "", { shouldDirty: true })),
    });
  }
  const referralActivity = form.watch("referralActivity");
  if (referralActivity) {
    chips.push({
      key: "referralActivity",
      label: t("get.fields.referralActivity.label"),
      value: t(referralActivity),
      clear: clearAnd(() =>
        form.setValue("referralActivity", undefined, { shouldDirty: true }),
      ),
    });
  }
  const hasActiveFilters = Boolean(
    search ||
    (form.watch("roles") ?? []).length > 0 ||
    (form.watch("accountState") ?? []).length > 0 ||
    payer ||
    form.watch("subscription") ||
    lastActive ||
    form.watch("signupFrom") ||
    form.watch("signupTo") ||
    form.watch("creditsMin") !== undefined ||
    form.watch("creditsMax") !== undefined ||
    chips.length > 0 ||
    (audience === UsersAudience.HUMANS && humansMode === "manual"),
  );

  const actions = !isPickerMode ? (
    <>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={handleViewStats}
        aria-label={t("widget.actions.stats")}
        className="min-h-11 gap-1.5 whitespace-normal @lg:min-h-8"
      >
        <BarChart3 className="h-4 w-4 shrink-0" />
        <Span className="text-xs">{t("widget.actions.stats")}</Span>
      </Button>
      {!showRecovery && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleRefresh}
          title={t("widget.actions.refresh")}
          aria-label={t("widget.actions.refresh")}
          className="min-h-11 gap-1.5 whitespace-normal @lg:min-h-8"
        >
          <RefreshCw className="h-4 w-4 shrink-0" />
          <Span className="text-xs">{t("widget.actions.refresh")}</Span>
        </Button>
      )}
      <Button
        type="button"
        variant="default"
        size="sm"
        onClick={handleCreate}
        className="min-h-11 gap-1.5 whitespace-normal @lg:min-h-8"
      >
        <UserPlus className="h-4 w-4 shrink-0" />
        {t("widget.actions.newUser")}
      </Button>
    </>
  ) : undefined;
  const filterGrid = (
    <Div className="grid grid-cols-1 @sm:grid-cols-2 @lg:grid-cols-4 gap-3 rounded-lg border p-3">
      <SelectFieldWidget fieldName="audience" field={children.audience} />
      <BooleanFieldWidget
        fieldName="hasSpentCredits"
        field={children.hasSpentCredits}
      />
      <TextFieldWidget fieldName="channel" field={children.channel} />
      <SelectFieldWidget fieldName="channelType" field={children.channelType} />
      <TextFieldWidget fieldName="refCode" field={children.refCode} />
      <TextFieldWidget
        fieldName="attributedRefCode"
        field={children.attributedRefCode}
      />
      <TextFieldWidget
        fieldName="accountLocale"
        field={children.accountLocale}
      />
      <SelectFieldWidget
        fieldName="requiredState"
        field={children.requiredState}
      />
      <SelectFieldWidget fieldName="plan" field={children.plan} />
      <MultiSelectFieldWidget fieldName="roles" field={children.roles} />
      <MultiSelectFieldWidget
        fieldName="accountState"
        field={children.accountState}
      />
      <SelectFieldWidget
        fieldName="subscription"
        field={children.subscription}
      />
      <SelectFieldWidget fieldName="lastActive" field={children.lastActive} />
      <DateFieldWidget fieldName="signupFrom" field={children.signupFrom} />
      <DateFieldWidget fieldName="signupTo" field={children.signupTo} />
      <DateFieldWidget fieldName="activeFrom" field={children.activeFrom} />
      <DateFieldWidget fieldName="activeTo" field={children.activeTo} />
      <DateFieldWidget fieldName="paidFrom" field={children.paidFrom} />
      <DateFieldWidget fieldName="paidTo" field={children.paidTo} />
      <CreditBoundInput
        label={t("get.fields.spentMin.label")}
        placeholder={t("widget.creditsAny")}
        value={form.watch("spentMin")}
        onCommit={(next) => {
          form.setValue("spentMin", next, { shouldDirty: true });
          resetPageAndSubmit();
        }}
      />
      <CreditBoundInput
        label={t("get.fields.creditsMin.label")}
        placeholder={t("widget.creditsAny")}
        value={form.watch("creditsMin")}
        onCommit={(next) => {
          form.setValue("creditsMin", next, { shouldDirty: true });
          resetPageAndSubmit();
        }}
      />
      <CreditBoundInput
        label={t("get.fields.creditsMax.label")}
        placeholder={t("widget.creditsAny")}
        value={form.watch("creditsMax")}
        onCommit={(next) => {
          form.setValue("creditsMax", next, { shouldDirty: true });
          resetPageAndSubmit();
        }}
      />
      <TextFieldWidget fieldName="source" field={children.source} />
      <SelectFieldWidget
        fieldName="referralActivity"
        field={children.referralActivity}
      />
      <SelectFieldWidget fieldName="payer" field={children.payer} />
      <SelectFieldWidget fieldName="sortBy" field={children.sortBy} />
      <SelectFieldWidget fieldName="sortOrder" field={children.sortOrder} />
      <NumberFieldWidget fieldName="limit" field={children.limit} />
    </Div>
  );
  const collectionFilters = (
    <Div className="flex min-w-0 flex-col gap-3">
      <Div className="flex min-w-0 flex-wrap items-center gap-2">
        <QuickChip
          label={t("widget.quick.humans")}
          active={audience === UsersAudience.HUMANS}
          onClick={toggleHumans}
        />
        <QuickChip
          label={t("widget.quick.free")}
          active={
            payer === PayerFilter.FREE && spentMin !== FREE_BURN_MIN_CREDITS
          }
          onClick={() => togglePayer(PayerFilter.FREE)}
        />
        <QuickChip
          label={t("widget.quick.freeBurn", {
            min: formatNumber(FREE_BURN_MIN_CREDITS, locale),
            count: formatNumber(summary?.freeBurnCount ?? 0, locale),
          })}
          active={
            payer === PayerFilter.FREE &&
            Number(form.watch("spentMin")) === FREE_BURN_MIN_CREDITS
          }
          onClick={toggleFreeBurn}
        />
        <QuickChip
          label={t("widget.quick.banned", {
            count: formatNumber(summary?.bannedCount ?? 0, locale),
          })}
          active={
            accountState.length === 1 &&
            accountState[0] === AccountStateFilter.BANNED
          }
          onClick={toggleBanned}
        />
        {hasActiveFilters && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 text-xs underline underline-offset-2"
            onClick={handleClearFilters}
          >
            {t("widget.actions.clearFilters")}
          </Button>
        )}
      </Div>
      {chips.length > 0 && (
        <Div className="flex flex-wrap items-center gap-1.5">
          {chips.map((chip) => (
            <ActiveFilterChip
              key={chip.key}
              label={chip.label}
              value={chip.value}
              removeLabel={t("widget.chips.remove", { label: chip.label })}
              onRemove={chip.clear}
            />
          ))}
        </Div>
      )}
      {filterGrid}
      <FormAlertWidget field={children.formAlert} />
    </Div>
  );
  const filters = (
    <>
      <Div className="flex min-w-0 flex-wrap items-center gap-2">
        <Div
          className={cn(
            "min-w-0 basis-full @lg:basis-80 @xl:basis-96",
            isPickerMode && "max-w-md",
          )}
        >
          <Input
            id={searchId}
            type="text"
            value={search}
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
            maxLength={200}
            aria-label={t("get.fields.search.label")}
            placeholder={t("get.fields.search.placeholder")}
            onChangeText={(value) => {
              form.setValue("page", 1, { shouldDirty: true });
              if (form.getValues("collection.export")) {
                form.setValue("collection.export", undefined, {
                  shouldDirty: true,
                });
              }
              syncHumansWithSearch(value);
              form.setValue("search", value, { shouldDirty: true });
            }}
          />
        </Div>
        {!isPickerMode && (
          <Div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
            <QuickChip
              label={t("widget.quick.humans")}
              active={audience === UsersAudience.HUMANS}
              onClick={toggleHumans}
            />
            <QuickChip
              label={t("widget.quick.free")}
              active={
                payer === PayerFilter.FREE && spentMin !== FREE_BURN_MIN_CREDITS
              }
              onClick={() => togglePayer(PayerFilter.FREE)}
            />
            <QuickChip
              label={t("widget.quick.freeBurn", {
                min: formatNumber(FREE_BURN_MIN_CREDITS, locale),
                count: formatNumber(summary?.freeBurnCount ?? 0, locale),
              })}
              active={
                payer === PayerFilter.FREE &&
                Number(form.watch("spentMin")) === FREE_BURN_MIN_CREDITS
              }
              onClick={toggleFreeBurn}
            />
            {hasActiveFilters && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-7 text-xs underline underline-offset-2"
                onClick={handleClearFilters}
              >
                {t("widget.actions.clearFilters")}
              </Button>
            )}
            <Div className="flex basis-full flex-wrap gap-2 @lg:ml-auto @lg:basis-auto">
              <QuickChip
                label={t("widget.quick.banned", {
                  count: formatNumber(summary?.bannedCount ?? 0, locale),
                })}
                active={
                  accountState.length === 1 &&
                  accountState[0] === AccountStateFilter.BANNED
                }
                onClick={toggleBanned}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowFilters((v) => !v)}
                className="gap-1 text-xs"
                aria-expanded={showFilters}
                aria-label={`${t("get.fields.sortBy.label")} ${t(sortBy)}`}
              >
                {sortOrder === ListSortOrder.ASC ? (
                  <ArrowUp className="size-3.5" />
                ) : (
                  <ArrowDown className="size-3.5" />
                )}
                {t(sortBy)}
              </Button>
              <Button
                type="button"
                variant={showFilters ? "secondary" : "outline"}
                size="sm"
                className="h-7 gap-1 text-xs"
                onClick={() => setShowFilters((v) => !v)}
                aria-expanded={showFilters}
              >
                <Filter className="h-3.5 w-3.5" />
                {t("widget.actions.moreFilters")}
              </Button>
            </Div>
          </Div>
        )}
      </Div>

      {/* Active filters (drill-downs from reports land here) */}
      {!isPickerMode && chips.length > 0 && (
        <Div className="flex flex-wrap items-center gap-1.5">
          {chips.map((chip) => (
            <ActiveFilterChip
              key={chip.key}
              label={chip.label}
              value={chip.value}
              removeLabel={t("widget.chips.remove", { label: chip.label })}
              onRemove={chip.clear}
            />
          ))}
        </Div>
      )}

      {/* Full filter panel */}
      {!isPickerMode && showFilters && filterGrid}

      {showRecovery ? (
        <Div role="alert">
          <EmptyBlock
            icon={<Users className="h-8 w-8" />}
            title={t("get.errors.server.title")}
            message={listError?.message}
            action={{
              label: t("widget.actions.refresh"),
              onClick: handleRefresh,
            }}
          />
        </Div>
      ) : (
        <FormAlertWidget field={children.formAlert} />
      )}
    </>
  );

  const input = definition.GET.requestSchema.safeParse(form.getValues());
  if (
    collectionPage &&
    !isPickerMode &&
    !responseOnly &&
    summary &&
    input.success &&
    !showRecovery
  ) {
    const { t: copy } = collectionTranslation.scopedT(locale);
    const scopeKey = userCollectionScope(input.data);
    const labels = [
      { id: "name", label: t("widget.columns.user") },
      { id: "email", label: t(UserListSortField.EMAIL) },
      { id: "joined", label: t("widget.columns.joined"), nowrap: true },
      { id: "active", label: t("widget.columns.lastActive"), nowrap: true },
      { id: "credits", label: t("widget.columns.credits"), numeric: true },
      {
        id: "spent",
        label: t("widget.columns.spent"),
        numeric: true,
        defaultHidden: true,
      },
      { id: "paid", label: t("widget.kpi.revenueHint"), numeric: true },
      {
        id: "plan",
        label: t("widget.columns.subscription"),
        sortable: false,
        defaultHidden: true,
      },
      {
        id: "source",
        label: t("widget.columns.source"),
        sortable: false,
        defaultHidden: true,
      },
      {
        id: "id",
        label: t("widget.columns.id"),
        sortable: false,
        defaultHidden: true,
      },
    ];
    return (
      <CollectionWorkspace
        viewId={USERS_LIST_ALIAS}
        scopeKey={scopeKey}
        locale={locale}
        question={copy("usersQuestion")}
        summary={copy("usersCount", {
          count: formatNumber(summary.totalCount, locale),
        })}
        scope={[
          copy("platformScope"),
          audience ? t(audience) : "",
          chips.length
            ? chips
                .map(({ label, value }) =>
                  [label, value].filter(Boolean).join(" "),
                )
                .join(" · ")
            : copy("allDates"),
        ]}
        totals={
          data?.collectionTotals && {
            label: t("widget.kpi.revenue"),
            values: data.collectionTotals,
          }
        }
        views={(definition.GET.ui?.savedViews ?? []).map((preset) => {
          const payerPreset = preset.id === "paid";
          const mode =
            preset.id === "humans" ? UsersAudience.HUMANS : UsersAudience.ALL;
          const active = payerPreset
            ? payer === PayerFilter.PAID
            : payer !== PayerFilter.PAID &&
              (audience ?? UsersAudience.ALL) === mode;
          return {
            id: preset.id,
            label: t(preset.title),
            active,
            count: active ? summary.totalCount : undefined,
            apply: () => {
              setHumansMode("manual");
              form.setValue("audience", mode, { shouldDirty: true });
              form.setValue(
                "payer",
                payerPreset ? PayerFilter.PAID : undefined,
                {
                  shouldDirty: true,
                },
              );
              if (payerPreset) {
                form.setValue("sortBy", UserListSortField.TOTAL_PAID, {
                  shouldDirty: true,
                });
                form.setValue("sortOrder", ListSortOrder.DESC, {
                  shouldDirty: true,
                });
              }
              resetPageAndSubmit();
            },
          };
        })}
        rows={users.map((row) => {
          const title = displayName(row);
          const table = userCollectionRow(row);
          const joined = formatDay(row.createdAt, locale);
          const active = row.lastActiveAt
            ? formatRelative(row.lastActiveAt, locale)
            : t("widget.never");
          const displayedPlan = row.plan
            ? subscriptionPlanLabel(row.plan, locale)
            : null;
          return {
            record: { recordOf: "customer", id: row.id },
            title,
            detail: row.email,
            table: {
              ...table,
              cells: {
                ...table.cells,
                joined,
                active,
                plan: displayedPlan,
                paid: formatUsd(row.totalPaidUsd, locale),
                source: sourceText(row, t, locale) || null,
              },
            },
            facts: [
              { label: t("widget.columns.id"), value: row.id },
              { label: t("widget.columns.joined"), value: joined },
              { label: t("widget.columns.lastActive"), value: active },
              {
                label: t("widget.columns.credits"),
                value: formatNumber(row.creditBalance, locale),
              },
              ...(displayedPlan
                ? [
                    {
                      label: t("widget.columns.subscription"),
                      value: displayedPlan,
                    },
                  ]
                : []),
            ],
            open: () => handleRowClick(row),
          };
        })}
        columns={labels}
        result={{
          total: summary.totalCount,
          ...currentCollectionExport(
            data?.collectionExport,
            collection,
            scopeKey,
          ),
        }}
        pageSize={summary.limit}
        query={{
          ...collection,
          search,
          sort: {
            column:
              userCollectionSort.find(
                ([, sortField]) => sortField === sortBy,
              )?.[0] ?? "joined",
            direction: sortOrder === ListSortOrder.ASC ? "asc" : "desc",
          },
          page: summary.page,
        }}
        onQueryChange={(next) => {
          const nextSearch = next.search ?? "";
          if (nextSearch !== search) {
            syncHumansWithSearch(nextSearch);
            form.setValue("search", nextSearch, { shouldDirty: true });
          }
          const sort = userCollectionSort.find(
            ([id]) => id === next.sort?.column,
          )?.[1];
          form.setValue("sortBy", sort ?? UserListSortField.CREATED_AT, {
            shouldDirty: true,
          });
          form.setValue(
            "sortOrder",
            next.sort?.direction === "asc"
              ? ListSortOrder.ASC
              : ListSortOrder.DESC,
            { shouldDirty: true },
          );
          form.setValue(
            "collection",
            { columns: next.columns, export: next.export },
            { shouldDirty: true },
          );
          form.setValue("page", next.page ?? 1, { shouldDirty: true });
          submit();
        }}
        searchField={{
          label: t("get.fields.search.label"),
          placeholder: t("get.fields.search.placeholder"),
          maxLength: 200,
        }}
        filters={collectionFilters}
        buttons={actions}
        loading={Boolean(
          endpointMutations?.read?.isFetching ||
          (data?.collectionScope && data.collectionScope !== scopeKey),
        )}
        selectionMode="multiple"
      />
    );
  }

  return (
    <WidgetShell layout={isPickerMode ? "compact" : "page"} className="min-w-0">
      <WidgetHeader
        size={isPickerMode ? "section" : "page"}
        title={
          summary
            ? t("widget.titleWithCount", {
                count: formatNumber(totalCount, locale),
              })
            : t("get.title")
        }
        subtitle={
          isPickerMode
            ? undefined
            : t(
                showingTopCustomers
                  ? "widget.rankingHint"
                  : "widget.directoryHint",
              )
        }
        backButton={<NavigateButtonWidget field={children.backButton} />}
        actions={actions}
      />
      {filters}
      {/* KPI strip for the current filter */}
      {!isPickerMode && summary && (
        <KpiGrid columns={5}>
          <KpiTile
            wrapLabel
            label={t("widget.kpi.matching")}
            value={summary.totalCount}
            locale={locale}
            onClick={handleViewStats}
          />
          <KpiTile
            wrapLabel
            label={t("widget.kpi.paying")}
            value={summary.payingCount}
            locale={locale}
            hint={
              summary.totalCount > 0
                ? t("widget.kpi.payingShare", {
                    percent: Math.round(
                      (summary.payingCount / summary.totalCount) * 100,
                    ),
                  })
                : undefined
            }
            onClick={() => togglePayer(PayerFilter.PAID)}
          />
          <KpiTile
            wrapLabel
            label={t("widget.kpi.verified")}
            value={
              summary.totalCount > 0
                ? summary.verifiedCount / summary.totalCount
                : null
            }
            format="percent"
            locale={locale}
            hint={t("widget.kpi.verifiedHint", {
              count: formatNumber(summary.verifiedCount, locale),
            })}
            onClick={toggleVerified}
          />
          <KpiTile
            wrapLabel
            label={t("widget.kpi.active")}
            value={summary.activeMonthCount}
            locale={locale}
            hint={t("widget.kpi.activeSpentHint", {
              credits: formatNumber(summary.creditsSpent30d, locale),
            })}
            onClick={() => toggleLastActive(LastActiveFilter.MONTH)}
          />
          <KpiTile
            wrapLabel
            className="col-span-full @md:col-span-2 @4xl:col-span-1"
            label={t("widget.kpi.revenue")}
            value={summary.totalPaidUsd}
            format="currency"
            currency="USD"
            locale={locale}
            hint={t("widget.kpi.revenueHint")}
            onClick={() => togglePayer(PayerFilter.PAID)}
          />
        </KpiGrid>
      )}

      {/* Table */}
      {!data ? (
        showRecovery ? null : (
          <LoadingBlock message={t("widget.loading")} />
        )
      ) : users.length === 0 ? (
        <EmptyBlock
          icon={<Users className="h-8 w-8" />}
          title={
            hasActiveFilters
              ? t("widget.empty.filtered")
              : t("widget.empty.none")
          }
          message={
            hasActiveFilters
              ? t("widget.empty.filteredHint")
              : t("widget.directoryHint")
          }
          action={
            hasActiveFilters
              ? {
                  label: t("widget.actions.clearFilters"),
                  onClick: handleClearFilters,
                }
              : undefined
          }
        />
      ) : (
        <>
          {!isPickerMode && (
            <Div className="flex min-w-0 flex-col divide-y overflow-hidden rounded-lg border bg-card @3xl:hidden">
              {users.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  t={t}
                  locale={locale}
                  onOpen={() => handleRowClick(user)}
                />
              ))}
            </Div>
          )}
          <Div
            className={cn(
              "rounded-lg border overflow-x-auto",
              !isPickerMode && "hidden @3xl:block",
            )}
          >
            <Table>
              <TableHeader
                className={
                  isPickerMode ? undefined : "hidden @3xl:table-header-group"
                }
              >
                <TableRow>
                  <SortHeader
                    label={t("widget.columns.user")}
                    field={UserListSortField.NAME}
                    activeField={sortBy}
                    order={sortOrder}
                    onSort={handleSort}
                  />
                  {!isPickerMode && (
                    <>
                      <SortHeader
                        label={t("widget.columns.joined")}
                        field={UserListSortField.CREATED_AT}
                        activeField={sortBy}
                        order={sortOrder}
                        onSort={handleSort}
                        className="hidden whitespace-nowrap @3xl:table-cell"
                      />
                      <SortHeader
                        label={t("widget.columns.lastActive")}
                        field={UserListSortField.LAST_ACTIVE}
                        activeField={sortBy}
                        order={sortOrder}
                        onSort={handleSort}
                        className="hidden whitespace-nowrap @3xl:table-cell"
                      />
                      <SortHeader
                        label={t("widget.columns.credits")}
                        field={UserListSortField.CREDITS}
                        activeField={sortBy}
                        order={sortOrder}
                        onSort={handleSort}
                        className="hidden text-right @3xl:table-cell"
                      />
                      <SortHeader
                        label={t("widget.columns.spent")}
                        field={UserListSortField.CREDITS_SPENT}
                        activeField={sortBy}
                        order={sortOrder}
                        onSort={handleSort}
                        className="hidden text-right @3xl:table-cell"
                      />
                      <SortHeader
                        label={t("widget.columns.paid")}
                        field={UserListSortField.TOTAL_PAID}
                        activeField={sortBy}
                        order={sortOrder}
                        onSort={handleSort}
                        className="hidden text-right @3xl:table-cell"
                      />
                      <TableHead className="hidden whitespace-nowrap text-xs @3xl:table-cell">
                        {t("widget.planStatus")}
                      </TableHead>
                      <TableHead className="hidden text-xs @3xl:table-cell">
                        {t("widget.columns.source")}
                      </TableHead>
                      <TableHead className="hidden w-10 @3xl:table-cell">
                        <Span className="sr-only">
                          {t("widget.actions.open")}
                        </Span>
                      </TableHead>
                    </>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow
                    key={user.id}
                    className="cursor-pointer hover:bg-accent/50"
                    onClick={() => handleRowClick(user)}
                  >
                    <TableCell className="whitespace-normal">
                      <Div className="flex flex-col items-start gap-2">
                        <Div className="flex w-full items-start justify-between gap-2">
                          <UserCell
                            user={user}
                            t={t}
                            locale={locale}
                            picker={isPickerMode}
                          />
                          {!isPickerMode && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="h-10 w-10 shrink-0 p-0 @3xl:hidden"
                              aria-label={t("widget.actions.openUser", {
                                email: user.email,
                              })}
                              onClick={(event) => {
                                event.stopPropagation();
                                handleRowClick(user);
                              }}
                            >
                              <ChevronRight className="h-5 w-5" />
                            </Button>
                          )}
                        </Div>
                        {!isPickerMode && (
                          <Div className="flex w-full min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-xs @3xl:hidden">
                            <Span className="min-w-0 truncate text-muted-foreground">
                              {planLabel(user, t, locale)}
                            </Span>
                            <AccountStatus user={user} t={t} locale={locale} />
                            <Span className="ml-auto shrink-0 font-medium tabular-nums">
                              {t("widget.creditAmount", {
                                count: formatNumber(
                                  user.creditBalance,
                                  locale,
                                  2,
                                ),
                              })}
                            </Span>
                          </Div>
                        )}
                        {isPickerMode && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="h-auto min-h-9 whitespace-normal"
                            aria-label={t("widget.actions.selectUser", {
                              email: user.email,
                            })}
                            onClick={(event) => {
                              event.stopPropagation();
                              handleRowClick(user);
                            }}
                          >
                            {t("widget.actions.select")}
                          </Button>
                        )}
                      </Div>
                    </TableCell>
                    {!isPickerMode && (
                      <>
                        <TableCell className="hidden text-xs text-muted-foreground whitespace-nowrap @3xl:table-cell">
                          {formatDay(user.createdAt, locale)}
                        </TableCell>
                        <TableCell className="hidden text-xs whitespace-nowrap @3xl:table-cell">
                          {user.lastActiveAt ? (
                            formatRelative(user.lastActiveAt, locale)
                          ) : (
                            <Span className="text-muted-foreground">
                              {t("widget.never")}
                            </Span>
                          )}
                        </TableCell>
                        <TableCell
                          className={cn(
                            "hidden whitespace-nowrap text-right tabular-nums text-sm @3xl:table-cell",
                            user.creditBalance === 0 && "text-muted-foreground",
                          )}
                        >
                          {t("widget.creditAmount", {
                            count: formatNumber(user.creditBalance, locale, 2),
                          })}
                        </TableCell>
                        <TableCell
                          className={cn(
                            "hidden whitespace-nowrap text-right tabular-nums text-sm @3xl:table-cell",
                            isFreeBurner(user)
                              ? "font-medium text-warning"
                              : "text-muted-foreground",
                          )}
                        >
                          <Span>
                            {t("widget.creditAmount", {
                              count: formatNumber(user.creditsSpent, locale, 2),
                            })}
                          </Span>
                          {user.creditsSpent30d > 0 && (
                            <Span className="block text-[11px] font-normal text-muted-foreground">
                              {t("widget.spent30d", {
                                count: formatNumber(
                                  user.creditsSpent30d,
                                  locale,
                                  2,
                                ),
                              })}
                            </Span>
                          )}
                        </TableCell>
                        <TableCell
                          className={cn(
                            "hidden whitespace-nowrap text-right tabular-nums text-sm @3xl:table-cell",
                            user.paymentsCount === 0 && "text-muted-foreground",
                          )}
                        >
                          {formatUsd(user.totalPaidUsd, locale)}
                        </TableCell>
                        <TableCell className="hidden @3xl:table-cell">
                          <Div className="flex flex-col items-start gap-1">
                            <Span className="whitespace-nowrap text-xs">
                              {planLabel(user, t, locale)}
                            </Span>
                            <AccountStatus user={user} t={t} locale={locale} />
                          </Div>
                        </TableCell>
                        <TableCell className="hidden text-xs text-muted-foreground max-w-[200px] @3xl:table-cell">
                          <Span className="block truncate">
                            {sourceText(user, t, locale) ||
                              t("widget.notTracked")}
                          </Span>
                        </TableCell>
                        <TableCell className="hidden w-10 @3xl:table-cell">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-muted-foreground"
                            aria-label={t("widget.actions.openUser", {
                              email: user.email,
                            })}
                            onClick={(event) => {
                              event.stopPropagation();
                              handleRowClick(user);
                            }}
                          >
                            <ChevronRight className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Div>
        </>
      )}

      {/* Pagination */}
      {summary && totalPages > 1 && (
        <Div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
          <Span>
            {t("widget.pagination.showing", {
              start: rangeStart,
              end: rangeEnd,
              total: totalCount,
            })}
          </Span>
          <Div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={currentPage <= 1}
              aria-label={t("widget.pagination.previous")}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Span className="tabular-nums text-xs">
              {currentPage} / {totalPages}
            </Span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={currentPage >= totalPages}
              aria-label={t("widget.pagination.next")}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </Div>
        </Div>
      )}
    </WidgetShell>
  );
}
