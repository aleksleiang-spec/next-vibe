"use client";

import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { Button, type ButtonMouseEvent } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { Building } from "next-vibe/ui/components/icons/Building";
import { ChevronLeft } from "next-vibe/ui/components/icons/ChevronLeft";
import { ChevronRight } from "next-vibe/ui/components/icons/ChevronRight";
import { Loader2 } from "next-vibe/ui/components/icons/Loader2";
import { Plus } from "next-vibe/ui/components/icons/Plus";
import { Input } from "next-vibe/ui/components/input";
import { Span } from "next-vibe/ui/components/span";
import { StatusPill } from "next-vibe/ui/components/status-pill";
import { P } from "next-vibe/ui/components/typography";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import { usePickerCallback } from "next-vibe/unified-ui/_shared/picker-context";
import {
  useWidgetForm,
  useWidgetIsInteractive,
  useWidgetLocale,
  useWidgetNavigation,
  useWidgetTranslation,
  useWidgetUser,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { type JSX, useEffect, useMemo, useState } from "react";

import { useWorkspaceCompany } from "../_shared/workspace-company-context";
import { scopedTranslation as companiesScopedTranslation } from "../i18n";
import type definition from "./definition";
import type { CompanyListGetResponseOutput } from "./definition";

type CompanyItem = NonNullable<
  CompanyListGetResponseOutput["companies"]
>[number];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function CompanyListContainer(_props: {
  field: (typeof definition.GET)["fields"];
}): JSX.Element {
  const data = useWidgetValue<typeof definition.GET>();
  const { push: navigate, pop, canGoBack } = useWidgetNavigation();
  const t = useWidgetTranslation<typeof definition.GET>();
  const locale = useWidgetLocale();
  const { t: tCompanies } = companiesScopedTranslation.scopedT(locale);
  const workspace = useWorkspaceCompany();
  const onPick = usePickerCallback<{ id: string; name: string }>();
  const isPickerMode = !!onPick;
  const user = useWidgetUser();
  const isAdmin =
    !user.isPublic && user.roles.includes(UserPermissionRole.ADMIN);
  const interactive = useWidgetIsInteractive();
  const form = useWidgetForm<typeof definition.GET>();
  const page = form?.watch("page") ?? 1;
  const pageSize = form?.watch("pageSize") ?? 20;
  const committedSearch = form?.watch("search") ?? "";
  const includeAll = interactive && isAdmin && !isPickerMode;
  const [searchInput, setSearchInput] = useState(committedSearch);

  useEffect(() => {
    if (includeAll && form && form.getValues("includeAll") === undefined) {
      form.setValue("includeAll", true);
    }
  }, [form, includeAll]);

  useEffect(() => {
    if (!interactive || !form) {
      return;
    }
    const trimmed = searchInput.trim();
    const current = (form.getValues("search") ?? "").trim();
    if (trimmed === current) {
      return;
    }
    const timer = setTimeout(() => {
      form.setValue("search", trimmed || undefined, { shouldDirty: false });
      form.setValue("page", 1, { shouldDirty: false });
    }, 200);
    return (): void => clearTimeout(timer);
  }, [form, interactive, searchInput]);

  const companies = useMemo(() => data?.companies ?? [], [data?.companies]);
  const total = data?.total ?? 0;
  const hasActiveSearch = Boolean(searchInput.trim() || committedSearch.trim());

  const handleOpen =
    (company: CompanyItem) =>
    (e: ButtonMouseEvent): void => {
      e.stopPropagation();
      if (isPickerMode) {
        onPick({ id: company.id, name: company.name });
        return;
      }
      void (async (): Promise<void> => {
        const def = await import("../[companyId]/get/definition");
        navigate(def.default.GET, {
          urlPathParams: { companyId: company.id },
        });
      })();
    };

  const handleCreate = (e: ButtonMouseEvent): void => {
    e.stopPropagation();
    void (async (): Promise<void> => {
      const [createDef, getDef] = await Promise.all([
        import("../create/definition"),
        import("../[companyId]/get/definition"),
      ]);
      navigate(createDef.default.POST, {
        renderInModal: true,
        replaceOnSuccess: {
          endpoint: getDef.default.GET,
          getUrlPathParams: (responseData) => ({
            companyId: responseData.result.id,
          }),
        },
      });
    })();
  };

  if (!data) {
    return (
      <WidgetShell
        layout={isPickerMode ? "compact" : "page"}
        className={isPickerMode ? "max-w-2xl" : undefined}
      >
        {canGoBack && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => pop()}
            className="self-start gap-1.5"
          >
            <ChevronLeft className="h-4 w-4" />
            {t("get.widget.back")}
          </Button>
        )}
        <Div className="flex items-center justify-center py-16 text-muted-foreground gap-2">
          <Loader2 className="h-5 w-5 animate-spin" />
          <Span className="text-sm">{t("get.widget.loading")}</Span>
        </Div>
      </WidgetShell>
    );
  }

  return (
    <WidgetShell
      layout={isPickerMode ? "compact" : "page"}
      className={isPickerMode ? "max-w-2xl" : undefined}
    >
      {!isPickerMode && (
        <WidgetHeader
          size="page"
          title={t("get.widget.title")}
          subtitle={`${total.toLocaleString(locale)} ${t(total === 1 ? "get.widget.totalSingular" : "get.widget.total")}`}
          backButton={
            canGoBack ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => pop()}
                className="gap-1.5"
              >
                <ChevronLeft className="h-4 w-4" />
                {t("get.widget.back")}
              </Button>
            ) : undefined
          }
          actions={
            interactive && isAdmin ? (
              <Button
                type="button"
                size="sm"
                onClick={handleCreate}
                className="shrink-0 gap-1.5"
              >
                <Plus className="h-3.5 w-3.5" />
                {t("get.widget.create")}
              </Button>
            ) : undefined
          }
        />
      )}

      {interactive && (total > 3 || hasActiveSearch) && (
        <Div className="max-w-sm">
          <Input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(String(e.target.value))}
            placeholder={t("get.widget.searchPlaceholder")}
            aria-label={t("get.widget.searchPlaceholder")}
          />
        </Div>
      )}

      {companies.length === 0 && !hasActiveSearch && (
        <Div className="flex flex-col items-center justify-center py-16 gap-5">
          <Div className="h-14 w-14 rounded-2xl bg-muted flex items-center justify-center">
            <Building className="h-7 w-7 text-muted-foreground" />
          </Div>
          <Div className="flex flex-col items-center gap-1.5 text-center">
            <Span className="text-sm font-medium">
              {t("get.widget.empty.title")}
            </Span>
            <P className="text-xs text-muted-foreground max-w-xs leading-relaxed">
              {t("get.widget.empty.hint")}
            </P>
          </Div>
          {!isPickerMode && interactive && isAdmin && (
            <Button
              type="button"
              size="sm"
              onClick={handleCreate}
              className="gap-1.5"
            >
              <Plus className="h-3.5 w-3.5" />
              {t("get.widget.empty.cta")}
            </Button>
          )}
        </Div>
      )}

      {companies.length === 0 && hasActiveSearch && (
        <Div className="rounded-lg border bg-card px-4 py-8 text-center text-sm text-muted-foreground">
          {t("get.errors.notFound.description")}
        </Div>
      )}

      {companies.length > 0 && (
        <Div className="flex flex-col rounded-lg border overflow-hidden divide-y divide-border">
          {companies.map((company) => {
            const inactive = !company.isActive;
            const isSelected = workspace?.active?.id === company.id;
            return (
              <Button
                key={company.id}
                type="button"
                size="unset"
                variant="ghost"
                className={`group h-auto w-full justify-start gap-3 whitespace-normal rounded-none bg-card px-4 py-3 text-start hover:bg-muted/50 ${inactive ? "opacity-60" : ""}`}
                onClick={handleOpen(company)}
              >
                <Div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10">
                  <Building className="h-4 w-4 text-primary" />
                </Div>
                <Div className="flex-1 min-w-0 flex flex-col gap-0.5">
                  <Div className="flex flex-wrap items-center gap-2">
                    <Span
                      className={`text-sm font-medium truncate ${inactive ? "line-through text-muted-foreground" : ""}`}
                    >
                      {company.name}
                    </Span>
                    {isSelected && (
                      <StatusPill
                        status="active-workspace"
                        label={t("get.widget.selectedWorkspace")}
                        variant="info"
                      />
                    )}
                    {inactive && (
                      <StatusPill
                        status="inactive"
                        label={t("get.widget.inactive")}
                        variant="muted"
                      />
                    )}
                  </Div>
                  <Span className="text-xs text-muted-foreground">
                    {[
                      company.role
                        ? tCompanies(company.role)
                        : t("get.widget.noMembership"),
                      tCompanies(company.type),
                      company.country,
                      company.currency,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </Span>
                </Div>
                <ChevronRight
                  className="h-4 w-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
              </Button>
            );
          })}
        </Div>
      )}
      {interactive && total > pageSize && (
        <Div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => form.setValue("page", page - 1)}
          >
            {t("get.widget.previous")}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={page * pageSize >= total}
            onClick={() => form.setValue("page", page + 1)}
          >
            {t("get.widget.next")}
          </Button>
        </Div>
      )}
    </WidgetShell>
  );
}
