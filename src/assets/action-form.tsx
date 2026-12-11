"use client";

import { Button } from "next-vibe/ui/components/button";
import { EmptyBlock } from "next-vibe/ui/components/empty-block";
import { LoadingBlock } from "next-vibe/ui/components/loading-block";
import { ResultBanner } from "next-vibe/ui/components/result-banner";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import {
  useWidgetIsInteractive,
  useWidgetLogger,
  useWidgetNavigation,
  useWidgetResponseOnly,
  useWidgetTranslation,
  useWidgetUser,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { useEndpoint } from "next-vibe/unified-ui/hooks/use-endpoint";
import { EntityPickerFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/entity-picker-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { type JSX, type ReactNode, useEffect, useMemo, useRef } from "react";

import type { AssetDetailResponse } from "./[assetId]/definition";
import detail from "./[assetId]/definition";
import { assetCompanyField, assetIdField } from "./endpoint-fields";
import { assetIdSchema } from "./schema";

const assetReadDefinition = { GET: detail.GET };

type ActionTitle =
  | "create.title"
  | "edit.title"
  | "commission.title"
  | "retire.title";
type ActionDescription =
  | "create.description"
  | "edit.description"
  | "commission.description"
  | "retire.description";

export function AssetActionForm({
  title,
  description,
  companyId,
  savedId,
  children,
}: {
  title: ActionTitle;
  description: ActionDescription;
  companyId?: string;
  savedId?: string;
  children: ReactNode;
}): JSX.Element {
  const t = useWidgetTranslation<typeof detail.GET>();
  const navigation = useWidgetNavigation();
  const interactive = useWidgetIsInteractive();
  const responseOnly = useWidgetResponseOnly();
  const showActions = interactive && !responseOnly;
  return (
    <WidgetShell layout="page">
      <WidgetHeader size="page" title={t(title)} subtitle={t(description)} />
      <FormAlertWidget field={{}} />
      {savedId ? (
        <>
          <ResultBanner
            variant="success"
            title={t("feedback.done")}
            message={savedId}
          />
          {showActions && companyId && (
            <Button
              type="button"
              variant="outline"
              className="self-start"
              onClick={() =>
                navigation.push(detail.GET, {
                  data: { companyId },
                  urlPathParams: { assetId: savedId },
                })
              }
            >
              {t("detail.title")}
            </Button>
          )}
        </>
      ) : (
        showActions && children
      )}
    </WidgetShell>
  );
}

export function useAssetActionDetail(
  companyId: string | undefined,
  assetId: string | undefined,
): { detail: AssetDetailResponse | undefined; error: string | undefined } {
  const logger = useWidgetLogger();
  const user = useWidgetUser();
  const interactive = useWidgetIsInteractive();
  const responseOnly = useWidgetResponseOnly();
  const options = useMemo(
    () => ({
      read: {
        initialState: { companyId: companyId ?? "" },
        urlPathParams: { assetId: assetId ?? "" },
        queryOptions: {
          enabled:
            interactive && !responseOnly && Boolean(companyId && assetId),
        },
      },
    }),
    [assetId, companyId, interactive, responseOnly],
  );

  const response = useEndpoint(assetReadDefinition, options, logger, user).read
    ?.response;
  return {
    detail:
      response?.success &&
      response.data.id === assetId &&
      response.data.assetCompanyId === companyId
        ? response.data
        : undefined,
    error: response?.success === false ? response.message : undefined,
  };
}

const companyField = assetCompanyField(assetIdSchema);

export function AssetRecordPickers({
  companyId,
}: {
  companyId?: string;
}): JSX.Element {
  return (
    <>
      <EntityPickerFieldWidget fieldName="companyId" field={companyField} />
      {companyId && (
        <EntityPickerFieldWidget
          fieldName="assetId"
          field={assetIdField}
          listData={{ companyId }}
        />
      )}
    </>
  );
}

export function AssetActionAvailability({
  assetId,
  error,
  unavailable,
  stale,
  loading,
}: {
  assetId?: string;
  error?: string;
  unavailable?: boolean;
  stale?: boolean;
  loading?: boolean;
}): JSX.Element | null {
  const t = useWidgetTranslation<typeof detail.GET>();
  if (error || unavailable || stale) {
    return (
      <EmptyBlock
        title={error ?? t(stale ? "feedback.stale" : "feedback.state")}
      />
    );
  }
  return assetId && loading ? <LoadingBlock /> : null;
}

export function useAssetActionRevision(
  asset: AssetDetailResponse | undefined,
  revision: number | undefined,
  setRevision: (revision: number) => void,
): void {
  const initialized = useRef<string | undefined>(undefined);
  useEffect(() => {
    if (!asset) {
      return;
    }
    const key = `${asset.assetCompanyId}/${asset.id}`;
    if (initialized.current === key) {
      return;
    }
    const changedTarget = initialized.current !== undefined;
    initialized.current = key;
    if (changedTarget || !revision) {
      setRevision(asset.revision);
    }
  }, [asset, revision, setRevision]);
}
