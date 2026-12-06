"use client";

import { useProviderAvailability } from "next-vibe/agent/env-availability-store";
import { getAvailableChatModelCount } from "next-vibe/agent/models/all-models";
import { useUncensoredConsent } from "next-vibe/agent/models/uncensored-consent/hooks";
import { UserRole } from "next-vibe/identity/roles/enum";
import { isCliPlatform } from "next-vibe/platforms/platforms";
import { Alert, AlertDescription } from "next-vibe/ui/components/alert";
import { Button } from "next-vibe/ui/components/button";
import { Checkbox } from "next-vibe/ui/components/checkbox";
import { Div } from "next-vibe/ui/components/div";
import { EmptyBlock } from "next-vibe/ui/components/empty-block";
import { Check } from "next-vibe/ui/components/icons/Check";
import { ChevronLeft } from "next-vibe/ui/components/icons/ChevronLeft";
import { Copy } from "next-vibe/ui/components/icons/Copy";
import { Key } from "next-vibe/ui/components/icons/Key";
import { Input } from "next-vibe/ui/components/input";
import { Label } from "next-vibe/ui/components/label";
import { Link } from "next-vibe/ui/components/link";
import { LoadingBlock } from "next-vibe/ui/components/loading-block";
import { CodeSnippet } from "next-vibe/ui/components/markdown";
import { Progress } from "next-vibe/ui/components/progress";
import { Span } from "next-vibe/ui/components/span";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "next-vibe/ui/components/tabs";
import { P } from "next-vibe/ui/components/typography";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import { copyToClipboard } from "next-vibe/ui/lib/clipboard";
import { AdminRecordContext } from "next-vibe/unified-ui/_shared/admin-record-context";
import {
  useWidgetContext,
  useWidgetForm,
  useWidgetLocale,
  useWidgetLogger,
  useWidgetNavigation,
  useWidgetPlatform,
  useWidgetResponse,
  useWidgetResponseOnly,
  useWidgetTranslation,
  useWidgetUser,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { apiClient } from "next-vibe/unified-ui/hooks/store";
import { EndpointsPage } from "next-vibe/unified-ui/renderers/web/EndpointsPage";
import { scopedTranslation as actionTranslation } from "next-vibe/unified-ui/templates/action/i18n";
import type { JSX } from "react";
import { useContext, useState } from "react";
import { z } from "zod";

import {
  formatCreditAmount,
  formatCreditsAsMoney,
} from "@/products/credit-money";

import revokeEndpoints from "./[id]/definition";
import { API_UNLOCK_PATH, getApiAccessPrices } from "./access";
import { ApiKeyCreationAction, ApiKeyRevocationAction } from "./action-widget";
import {
  API_KEY_PLACEHOLDER,
  buildCodingToolSnippets,
  CODING_TOOL_EXAMPLE_MODELS,
  CODING_TOOL_IDS,
  CODING_TOOL_MODEL,
  type SnippetBlock,
} from "./coding-tools";
import {
  API_DOCS_PATH,
  API_KEY_SPEND_LIMIT_MAX,
  API_KEY_SPEND_LIMIT_MIN,
} from "./constants";
import apiKeysEndpoints from "./definition";
import type reviewDefinitions from "./review/definition";
import apiUnlockEndpoints from "./unlock/definition";

const COPIED_RESET_MS = 2000;

/** Monospace block with a copy action. */
function CopyBlock({
  text,
  copyLabel,
  copiedLabel,
}: {
  text: string;
  copyLabel: string;
  copiedLabel: string;
}): JSX.Element {
  const [copied, setCopied] = useState(false);
  const logger = useWidgetLogger();
  return (
    <Div className="flex items-start gap-2 rounded-lg border bg-muted/40 p-3">
      <Span className="min-w-0 flex-1 whitespace-pre-wrap break-all font-mono text-xs">
        {text}
      </Span>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="h-9 shrink-0 gap-1.5"
        onClick={(): void => {
          void (async (): Promise<void> => {
            setCopied(await copyToClipboard(text, logger));
          })();
        }}
      >
        <Copy className="h-4 w-4" />
        {copied ? copiedLabel : copyLabel}
      </Button>
    </Div>
  );
}

/** One setup block: caption, file name, highlighted code, labelled copy button. */
function SnippetCard({
  block,
  caption,
  copyLabel,
  copiedLabel,
}: {
  block: SnippetBlock;
  caption: string;
  copyLabel: string;
  copiedLabel: string;
}): JSX.Element {
  const [copied, setCopied] = useState(false);
  const logger = useWidgetLogger();
  return (
    <Div className="flex min-w-0 flex-col gap-1.5">
      <Span className="text-xs font-semibold text-foreground">{caption}</Span>
      <Div className="min-w-0 overflow-hidden rounded-lg border border-border/60 bg-slate-950">
        <Div className="flex items-center justify-between gap-2 border-b border-white/10 bg-slate-900/70 py-1 pr-1 pl-3">
          <Span className="min-w-0 truncate font-mono text-[11px] text-slate-400">
            {block.filename}
          </Span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-9 shrink-0 gap-1.5 text-slate-200 hover:bg-white/10 hover:text-white"
            onClick={(): void => {
              void (async (): Promise<void> => {
                const ok = await copyToClipboard(block.code, logger);
                setCopied(ok);
                if (ok) {
                  setTimeout(() => setCopied(false), COPIED_RESET_MS);
                }
              })();
            }}
          >
            {copied ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            {copied ? copiedLabel : copyLabel}
          </Button>
        </Div>
        <CodeSnippet
          code={block.code}
          language={block.language}
          variant="bare"
          noCopy
        />
      </Div>
    </Div>
  );
}

function ApiKeysIntroduction(): JSX.Element {
  const t = useWidgetTranslation<typeof apiKeysEndpoints.GET>();
  const user = useWidgetUser();
  const availability = useProviderAvailability();
  const isAdmin = !user.isPublic && user.roles.includes(UserRole.ADMIN);
  const modelCount = getAvailableChatModelCount(isAdmin, availability);

  return (
    <P className="m-0 px-1 text-sm text-muted-foreground">
      {t("widget.intro", { modelCount })}
    </P>
  );
}

function ApiKeysConsent({
  onError,
}: {
  onError: (message: string | null) => void;
}): JSX.Element {
  const user = useWidgetUser();
  const logger = useWidgetLogger();
  const t = useWidgetTranslation<typeof apiKeysEndpoints.GET>();
  const consent = useUncensoredConsent(user, logger);

  const handleChange = (allow: boolean): void => {
    onError(null);
    void (async (): Promise<void> => {
      const result = allow ? await consent.agree() : await consent.withdraw();
      if (!result.success) {
        onError(result.message ?? t("widget.uncensoredFailed"));
      }
    })();
  };

  return (
    <Div className="mt-1 flex items-start gap-3 rounded-lg border border-warning/30 bg-warning/5 p-3">
      <Checkbox
        id="api-keys-uncensored-consent"
        className="mt-0.5"
        checked={consent.consented === true}
        disabled={consent.consented === null || consent.isSaving}
        onCheckedChange={handleChange}
      />
      <Div className="flex min-w-0 flex-col gap-1">
        <Label
          htmlFor="api-keys-uncensored-consent"
          className="cursor-pointer text-sm font-semibold leading-snug"
        >
          {t("widget.uncensoredLabel")}
        </Label>
        <Span className="text-xs leading-relaxed text-muted-foreground">
          {t("widget.uncensoredHint")}
        </Span>
      </Div>
    </Div>
  );
}

type ApiKeyRow = NonNullable<
  ReturnType<typeof useWidgetValue<typeof apiKeysEndpoints.GET>>
>["keys"][number];

/** Parses a cap input: "" = no cap, a number in range, or undefined (invalid). */
function parseCapInput(raw: string): number | null | undefined {
  const trimmed = raw.trim().replace(",", ".");
  if (trimmed === "") {
    return null;
  }
  const value = Number(trimmed);
  if (
    !Number.isFinite(value) ||
    value < API_KEY_SPEND_LIMIT_MIN ||
    value > API_KEY_SPEND_LIMIT_MAX
  ) {
    return undefined;
  }
  return value;
}

/** This month's spend of one key, its cap and an inline cap editor. */
function KeySpend({
  apiKey,
  resetsAt,
  onSaved,
  onError,
}: {
  apiKey: ApiKeyRow;
  resetsAt: Date;
  onSaved: () => void;
  onError: (message: string | null) => void;
}): JSX.Element {
  const t = useWidgetTranslation<typeof apiKeysEndpoints.GET>();
  const locale = useWidgetLocale();
  const user = useWidgetUser();
  const logger = useWidgetLogger();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [draft, setDraft] = useState("");
  const limit = apiKey.monthlySpendLimit;
  const spent = apiKey.spentThisMonth;
  const date = new Date(resetsAt).toLocaleDateString(locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  });
  const reached = limit !== null && spent >= limit;
  const parsed = parseCapInput(draft);
  const draftMoney =
    typeof parsed === "number" ? formatCreditsAsMoney(parsed, locale) : null;

  const save = (value: number | null): void => {
    setSaving(true);
    onError(null);
    void (async (): Promise<void> => {
      const result = await apiClient.mutate(
        revokeEndpoints.PATCH,
        logger,
        user,
        { monthlySpendLimit: value },
        { id: apiKey.id },
        locale,
      );
      setSaving(false);
      if (!result.success) {
        onError(result.message ?? t("widget.limitFailed"));
        return;
      }
      setEditing(false);
      onSaved();
    })();
  };

  return (
    <Div className="mt-1.5 flex flex-col gap-1.5">
      <Div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
        <Span
          className={
            reached ? "font-medium text-destructive" : "text-foreground"
          }
        >
          {limit === null
            ? t("widget.spendUncapped", {
                spent: formatCreditAmount(spent, locale),
              })
            : t("widget.spendCapped", {
                spent: formatCreditAmount(spent, locale),
                limit: formatCreditAmount(limit, locale),
              })}
        </Span>
        {limit !== null && !reached ? (
          <Span className="text-muted-foreground">
            {t("widget.spendResets", { date })}
          </Span>
        ) : undefined}
        <Span className="text-muted-foreground">
          {t("widget.spendTotal", {
            total: formatCreditAmount(apiKey.spentTotal, locale),
          })}
        </Span>
      </Div>
      {limit === null ? undefined : (
        <Progress
          value={Math.min(100, limit > 0 ? (spent / limit) * 100 : 100)}
          className="h-1.5 max-w-xs"
          aria-label={t("widget.limitNamed", { name: apiKey.name })}
        />
      )}
      {reached ? (
        <Span className="text-xs text-destructive">
          {t("widget.spendCapReached", { date })}
        </Span>
      ) : undefined}
      {editing ? (
        <Div className="flex flex-col gap-1.5 rounded-lg border bg-muted/30 p-2">
          <Label
            htmlFor={`api-key-cap-${apiKey.id}`}
            className="text-xs font-medium"
          >
            {t("widget.limitNamed", { name: apiKey.name })}
          </Label>
          <Div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <Input
              id={`api-key-cap-${apiKey.id}`}
              name="monthlySpendLimit"
              keyboardType="decimal-pad"
              value={draft}
              onChange={(e): void => setDraft(e.target.value)}
              onKeyDown={(e): void => {
                if (e.key === "Enter" && parsed !== undefined) {
                  e.preventDefault();
                  save(parsed);
                }
              }}
              placeholder={t("widget.limitPlaceholder")}
              aria-label={t("widget.limitLabel")}
              aria-invalid={parsed === undefined}
              disabled={saving}
              className="h-10 sm:w-40"
            />
            <Div className="flex flex-wrap gap-2">
              <Button
                type="button"
                className="h-10"
                disabled={saving || parsed === undefined}
                onClick={(): void => save(parsed ?? null)}
              >
                {saving ? t("widget.limitSaving") : t("widget.limitSave")}
              </Button>
              {limit === null ? undefined : (
                <Button
                  type="button"
                  variant="outline"
                  className="h-10"
                  disabled={saving}
                  onClick={(): void => save(null)}
                >
                  {t("widget.limitRemove")}
                </Button>
              )}
              <Button
                type="button"
                variant="ghost"
                className="h-10"
                disabled={saving}
                onClick={(): void => setEditing(false)}
              >
                {t("widget.cancel")}
              </Button>
            </Div>
          </Div>
          <Span className="text-xs text-muted-foreground">
            {draftMoney
              ? `${t("widget.limitMoney", { money: draftMoney })}. `
              : ""}
            {t("widget.limitHint")}
          </Span>
        </Div>
      ) : (
        <Button
          type="button"
          variant="link"
          className="h-9 self-start px-0 text-xs"
          aria-label={t("widget.limitNamed", { name: apiKey.name })}
          onClick={(): void => {
            setDraft(limit === null ? "" : String(limit));
            setEditing(true);
          }}
        >
          {limit === null ? t("widget.limitSet") : t("widget.limitEdit")}
        </Button>
      )}
    </Div>
  );
}

export function ApiKeysContainer(): JSX.Element {
  const data = useWidgetValue<typeof apiKeysEndpoints.GET>();
  const response = useWidgetResponse();
  const admin = useContext(AdminRecordContext);
  const { pop, canGoBack } = useWidgetNavigation();
  const { endpointMutations } = useWidgetContext();
  const t = useWidgetTranslation<typeof apiKeysEndpoints.GET>();
  const locale = useWidgetLocale();
  const logger = useWidgetLogger();
  const user = useWidgetUser();
  const platform = useWidgetPlatform();
  const [selectedKeyId, setSelectedKeyId] = useState<string>();
  const [error, setError] = useState<string | null>(null);
  const refreshList = (): void => {
    void endpointMutations?.read?.refetch?.();
    void apiClient.refetchEndpoint(apiKeysEndpoints.GET, logger);
  };

  if (response?.success === false) {
    return (
      <WidgetShell layout="page">
        <WidgetHeader title={t("list.title")} />
        <EmptyBlock
          title={t("widget.loadFailed")}
          icon={<Key />}
          action={
            endpointMutations?.read
              ? {
                  label: t("widget.retry"),
                  onClick: () => void endpointMutations.read?.refetch(),
                }
              : undefined
          }
        />
      </WidgetShell>
    );
  }

  if (!data) {
    return (
      <WidgetShell layout="page">
        <WidgetHeader title={t("list.title")} />
        <LoadingBlock message={t("widget.loading")} />
      </WidgetShell>
    );
  }

  const prices = getApiAccessPrices(locale);
  const snippets = admin
    ? undefined
    : buildCodingToolSnippets({
        baseUrl: data.baseUrl,
        apiKey: null,
      });

  return (
    <WidgetShell layout={admin ? "page" : undefined} className="gap-4">
      <WidgetHeader
        title={t("list.title")}
        backButton={
          canGoBack ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={(): void => {
                pop();
              }}
              className="gap-1.5 -ml-1"
            >
              <ChevronLeft className="h-4 w-4" />
              {t("widget.back")}
            </Button>
          ) : undefined
        }
      />

      {admin ? (
        <P className="m-0 text-sm text-muted-foreground">
          {t("widget.adminOverview")}
        </P>
      ) : (
        <ApiKeysIntroduction />
      )}

      {error ? (
        <Alert variant="destructive" className="mx-1">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : undefined}

      {data.isPaid ? undefined : (
        <Div
          data-testid="api-keys-paid-notice"
          className="flex flex-col gap-2 rounded-xl border border-primary/40 bg-primary/5 p-4"
        >
          <Span className="text-sm font-semibold">
            {t("widget.upgradeTitle", { subPrice: prices.subPrice })}
          </Span>
          <P className="m-0 text-xs text-muted-foreground">
            {t("widget.upgradeBody")}
          </P>
          <Link
            href={`/${locale}/${API_UNLOCK_PATH}`}
            className="inline-flex h-10 items-center self-start rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            {t("widget.upgradeCta")}
          </Link>
        </Div>
      )}

      {data.isPaid && !data.apiUnlock.unlocked && !admin ? (
        // Card-funded account inside the waiting period: the unlock
        // endpoint owns the explanation, the daily allowance and the ID check.
        <EndpointsPage
          logger={logger}
          endpoint={apiUnlockEndpoints}
          forceMethod="GET"
          locale={locale}
          user={user}
          platform={platform}
        />
      ) : undefined}

      <Div className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm">
        <ApiKeyCreationAction canReview={data.isPaid} onChanged={refreshList} />
        {!data.isPaid && (
          <P className="m-0 text-xs text-muted-foreground">
            {t("widget.createInactiveHint")}
          </P>
        )}
        {!admin && <ApiKeysConsent onError={setError} />}
      </Div>

      {selectedKeyId && (
        <ApiKeyRevocationAction
          id={selectedKeyId}
          onChanged={refreshList}
          onClose={() => setSelectedKeyId(undefined)}
        />
      )}

      <Span className="px-1 text-sm font-semibold">
        {t("widget.keysTitle")}
      </Span>
      {data.keys.length === 0 ? (
        <EmptyBlock
          icon={<Key />}
          title={t("widget.empty")}
          message={t("widget.emptyHint")}
        />
      ) : (
        <Div className="flex flex-col divide-y divide-border overflow-hidden rounded-xl border bg-card shadow-sm">
          {data.keys.map((k) => (
            <Div
              key={k.id}
              className="flex min-h-16 items-start gap-3 px-4 py-3"
            >
              <Span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <Key className="h-4 w-4" />
              </Span>
              <Div className="min-w-0 flex-1">
                <Span className="block truncate text-sm font-medium">
                  {k.name}
                </Span>
                <Span className="block truncate font-mono text-xs text-muted-foreground">
                  {t("widget.maskedKey", { prefix: k.keyPrefix })}
                </Span>
                <Span className="block text-xs text-muted-foreground">
                  {t("widget.meta", {
                    lastUsed: k.lastUsedAt
                      ? `${t("widget.lastUsed")} ${new Date(k.lastUsedAt).toLocaleString(locale)}`
                      : t("widget.neverUsed"),
                    created: new Date(k.createdAt).toLocaleDateString(locale),
                  })}
                </Span>
                <KeySpend
                  apiKey={k}
                  resetsAt={data.spendResetsAt}
                  onSaved={(): void => {
                    endpointMutations?.read?.refetch?.();
                  }}
                  onError={setError}
                />
              </Div>
              <Button
                type="button"
                variant="outline"
                disabled={selectedKeyId !== undefined}
                className="h-11 shrink-0 border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
                aria-label={t("widget.revokeNamed", { name: k.name })}
                onClick={() => setSelectedKeyId(k.id)}
              >
                {t("widget.revoke")}
              </Button>
            </Div>
          ))}
        </Div>
      )}

      {snippets ? (
        <Div className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm">
          <Div className="grid min-w-0 gap-3 @lg:grid-cols-2">
            <Div className="flex min-w-0 flex-col gap-1.5">
              <Span className="text-sm font-semibold">
                {t("widget.baseUrlTitle")}
              </Span>
              <CopyBlock
                text={snippets.baseUrl}
                copyLabel={t("widget.copy")}
                copiedLabel={t("widget.copied")}
              />
              <P className="m-0 text-xs text-muted-foreground">
                {t("widget.baseUrlHint")}
              </P>
            </Div>
            <Div className="flex min-w-0 flex-col gap-1.5">
              <Span className="text-sm font-semibold">
                {t("widget.anthropicBaseUrlTitle")}
              </Span>
              <CopyBlock
                text={snippets.anthropicBaseUrl}
                copyLabel={t("widget.copy")}
                copiedLabel={t("widget.copied")}
              />
              <P className="m-0 text-xs text-muted-foreground">
                {t("widget.anthropicBaseUrlHint")}
              </P>
            </Div>
          </Div>

          <Span className="mt-2 text-sm font-semibold">
            {t("widget.setupTitle")}
          </Span>
          <P
            className={
              snippets.hasRealKey
                ? "m-0 rounded-lg bg-primary/10 px-3 py-2 text-xs font-medium text-foreground"
                : "m-0 text-xs text-muted-foreground"
            }
          >
            {snippets.hasRealKey
              ? t("widget.setupKeyFilled")
              : t("widget.setupKeyMissing", {
                  placeholder: API_KEY_PLACEHOLDER,
                })}
          </P>
          <Tabs defaultValue={snippets.tools.codex.name} className="min-w-0">
            <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1">
              {CODING_TOOL_IDS.map((id) => (
                <TabsTrigger
                  key={id}
                  value={snippets.tools[id].name}
                  className="h-9 px-3"
                >
                  {snippets.tools[id].name}
                </TabsTrigger>
              ))}
            </TabsList>
            {CODING_TOOL_IDS.map((id) => {
              const tool = snippets.tools[id];
              return (
                <TabsContent
                  key={id}
                  value={tool.name}
                  className="mt-3 min-w-0"
                >
                  <Div className="flex min-w-0 flex-col gap-3">
                    <P className="m-0 text-sm text-muted-foreground">
                      {t(`codingTools.tools.${id}.hint`)}
                    </P>
                    {tool.blocks.map((block) => (
                      <SnippetCard
                        key={`${id}-${block.kind}`}
                        block={block}
                        caption={t(`codingTools.blocks.${block.kind}`)}
                        copyLabel={t("widget.copy")}
                        copiedLabel={t("widget.copied")}
                      />
                    ))}
                    <P className="m-0 text-xs text-muted-foreground">
                      {tool.tested
                        ? `${t("codingTools.tested", {
                            name: tool.name,
                            version: tool.tested.version,
                          })}. `
                        : ""}
                      {t("codingTools.anyModel", {
                        model: CODING_TOOL_MODEL,
                        examples: CODING_TOOL_EXAMPLE_MODELS.join(", "),
                      })}
                    </P>
                  </Div>
                </TabsContent>
              );
            })}
          </Tabs>
          <P className="m-0 text-xs text-muted-foreground">
            {t("widget.billingNote")} {t("widget.capNote")}
          </P>
          <Link
            href={`/${locale}/${API_DOCS_PATH}`}
            className="text-sm font-medium text-primary hover:underline"
          >
            {t("widget.docsLink")}
          </Link>
        </Div>
      ) : (
        <Link
          href={`/${locale}/${API_DOCS_PATH}`}
          className="self-start text-sm font-medium text-primary hover:underline"
        >
          {t("widget.docsLink")}
        </Link>
      )}
    </WidgetShell>
  );
}

export function ApiKeyCreateWidget(): JSX.Element | null {
  const logger = useWidgetLogger();
  const responseOnly = useWidgetResponseOnly();
  const platform = useWidgetPlatform();
  const value = useWidgetValue<typeof apiKeysEndpoints.POST>();
  const t = useWidgetTranslation<typeof apiKeysEndpoints.POST>();
  if (responseOnly) {
    return value?.id ? (
      <WidgetShell>
        <Alert variant="success">{t("create.success.title")}</Alert>
        <Span>{value.id}</Span>
        {isCliPlatform(platform) && value.key && (
          <Div className="flex flex-col gap-1">
            <Span>{t("create.response.key")}</Span>
            <Span className="break-all font-mono">{value.key}</Span>
          </Div>
        )}
      </WidgetShell>
    ) : null;
  }
  return (
    <WidgetShell layout="page">
      <WidgetHeader title={t("create.title")} />
      <ApiKeyCreationAction
        onChanged={() =>
          void apiClient.refetchEndpoint(apiKeysEndpoints.GET, logger)
        }
      />
    </WidgetShell>
  );
}

export function ApiKeyRevokeWidget(): JSX.Element | null {
  const logger = useWidgetLogger();
  const form = useWidgetForm<typeof revokeEndpoints.DELETE>();
  const responseOnly = useWidgetResponseOnly();
  const value = useWidgetValue<typeof revokeEndpoints.DELETE>();
  const t = useWidgetTranslation<typeof revokeEndpoints.DELETE>();
  const selected = z.uuid().safeParse(form?.watch("id"));
  if (responseOnly) {
    return value?.message ? (
      <Alert variant="success">{value.message}</Alert>
    ) : null;
  }
  return (
    <WidgetShell layout="page">
      <WidgetHeader title={t("revoke.title")} />
      {selected.success && (
        <ApiKeyRevocationAction
          id={selected.data}
          onChanged={() =>
            void apiClient.refetchEndpoint(apiKeysEndpoints.GET, logger)
          }
        />
      )}
    </WidgetShell>
  );
}

export function ApiKeyReviewWidget(): JSX.Element | null {
  const locale = useWidgetLocale();
  const value = useWidgetValue<typeof reviewDefinitions.GET>();
  const { t } = actionTranslation.scopedT(locale);
  if (!value) {
    return null;
  }
  const { outcome } = value.evaluation;
  return (
    <WidgetShell>
      {value.key && (
        <Span className="font-medium">
          {t("keyTarget", {
            name: value.key.name,
            prefix: value.key.keyPrefix,
          })}
        </Span>
      )}
      {outcome.status === "ineligible" && (
        <Alert variant="destructive">{t("unavailable")}</Alert>
      )}
      {outcome.status === "consumed" && (
        <Div className="flex flex-wrap gap-2">
          <Span>{t("reference")}</Span>
          <Span>{outcome.result.receipt.id}</Span>
        </Div>
      )}
    </WidgetShell>
  );
}
