"use client";

import { Div } from "next-vibe/ui/components/div";
import type { JSX } from "react";

import { AdminSilentRead } from "../../renderers/web/AdminSilentRead";
import type { EndpointTemplateProps } from "../types";
import { ToolPageStateView } from "./view";

/** Keeps the existing widget and its live form while a template is migrated. */
export function LegacyTemplate({
  endpoint,
  ui,
  locale,
  state,
  actions,
  children,
}: EndpointTemplateProps): JSX.Element {
  const { t } = endpoint.scopedTranslation.scopedT(locale);
  const feedback = (
    <ToolPageStateView
      state={state}
      kind={ui.kind}
      locale={locale}
      title={t(endpoint.titleShort ?? endpoint.title)}
      actions={actions}
    />
  );
  if (state.kind === "unavailable") {
    return feedback;
  }
  const silentFallback =
    state.kind === "first-run" ||
    state.kind === "filtered-empty" ||
    state.kind === "queue-zero";
  const hideWidget =
    state.kind === "loading" ||
    (state.kind === "failed" && !state.hasCachedData);
  const showFeedback =
    state.kind === "loading" ||
    state.kind === "failed" ||
    state.kind === "stale";

  return (
    <>
      {showFeedback && feedback}
      <Div className={hideWidget ? "hidden" : "contents"}>
        <AdminSilentRead fallback={silentFallback ? feedback : undefined}>
          {children}
        </AdminSilentRead>
      </Div>
    </>
  );
}
