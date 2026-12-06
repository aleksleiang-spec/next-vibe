"use client";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import helpDefinitions from "next-vibe/help-tool/definition";
import { Badge } from "next-vibe/ui/components/badge";
import { Button } from "next-vibe/ui/components/button";
import { Wrench } from "next-vibe/ui/components/icons/Wrench";
import { Span } from "next-vibe/ui/components/span";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import {
  useWidgetLogger,
  useWidgetUser,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { useEndpoint } from "next-vibe/unified-ui/hooks/use-endpoint";
import type { JSX } from "react";
import { useMemo, useSyncExternalStore } from "react";

import type { EnabledTool } from "../../../chat/hooks/store";
import { useToolsModalStore } from "../../../tools/store";
import { scopedTranslation as aiStreamScopedTranslation } from "../i18n";

const noopUnsubscribe = (): void => undefined;
const subscribeNever = (): (() => void) => noopUnsubscribe;

interface ToolsButtonProps {
  disabled?: boolean;
  locale: CountryLanguage;
  /** Pass enabledTools to show the actual count of available tools.
   *  When null/undefined, resolves from help endpoint. */
  enabledTools?: EnabledTool[] | null;
}

/**
 * Tools Button Component
 * Shows the number of available tools and opens the tool selector modal.
 *
 * Count shows total available tools for the user (role-filtered).
 * When enabledTools is passed: shows enabledTools.length
 * When not passed: reads AI availability from the shared catalog.
 */
export function ToolsButton({
  disabled = false,
  locale,
  enabledTools: enabledToolsProp,
}: ToolsButtonProps): JSX.Element {
  const user = useWidgetUser();
  const logger = useWidgetLogger();
  const openToolsModal = useToolsModalStore((state) => state.open);
  const hasLead = Boolean(user.leadId);

  // Public crawler documents render the button without a lead for the API read.
  const helpEndpoint = useEndpoint(
    helpDefinitions,
    useMemo(
      () => ({
        read: {
          queryOptions: {
            enabled: hasLead,
            staleTime: 5 * 60 * 1000,
            refetchOnWindowFocus: false,
          },
        },
      }),
      [hasLead],
    ),
    logger,
    user,
  );

  const catalog = helpEndpoint.read?.data;
  const totalToolCount =
    catalog?.aiAvailableToolIds?.length ?? catalog?.totalCount ?? 0;

  // The help count can already sit in the client cache while the server
  // rendered without it — render the count only after hydration so SSR and
  // the hydration pass agree (else React logs a mismatch on every load).
  const hydrated = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );
  const activeToolCount = useMemo(() => {
    if (!hydrated) {
      return 0;
    }
    if (enabledToolsProp) {
      return enabledToolsProp.length;
    }
    return totalToolCount;
  }, [hydrated, enabledToolsProp, totalToolCount]);

  const { t } = aiStreamScopedTranslation.scopedT(locale);

  return (
    <Button
      type="button"
      onClick={openToolsModal}
      disabled={disabled}
      variant="outline"
      size="sm"
      className={cn(
        "relative inline-flex items-center justify-center gap-1 sm:gap-1.5 md:gap-2 h-8 sm:h-9 px-1.5 sm:px-2 md:px-3",
        activeToolCount > 0 && "border-primary/50 bg-primary/5",
      )}
      title={t("toolsButton.title")}
    >
      <Wrench className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
      <Span className="hidden @2xl:inline text-xs">
        {t("toolsButton.tools")}
      </Span>
      {activeToolCount > 0 && (
        <Badge
          variant="default"
          className="h-4 min-w-4 sm:h-5 sm:min-w-5 px-1 sm:px-1.5 text-[10px] sm:text-xs font-medium bg-primary text-primary-foreground"
        >
          {activeToolCount}
        </Badge>
      )}
    </Button>
  );
}
