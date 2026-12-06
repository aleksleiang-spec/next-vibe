"use client";

import { Div } from "next-vibe/ui/components/div";
import { type JSX, Suspense } from "react";

import { RootWidgetSuspenseContext } from "../../_shared/widget-suspense";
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
  pickerMode,
  children,
}: EndpointTemplateProps): JSX.Element {
  const { t } = endpoint.scopedTranslation.scopedT(locale);
  const title = t(endpoint.title);
  const feedback = (
    <ToolPageStateView
      state={state}
      kind={ui.kind}
      locale={locale}
      title={title}
      actions={actions}
    />
  );
  if (state.kind === "unavailable") {
    return feedback;
  }
  const silentFallback =
    state.kind === "stale"
      ? state.empty
      : state.kind === "first-run" ||
          state.kind === "filtered-empty" ||
          state.kind === "queue-zero"
        ? state
        : undefined;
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
        <AdminSilentRead
          fallback={
            silentFallback && (
              <ToolPageStateView
                state={silentFallback}
                kind={ui.kind}
                locale={locale}
                title=""
                actions={actions}
              />
            )
          }
        >
          <Suspense
            fallback={
              hideWidget || pickerMode ? null : (
                <ToolPageStateView
                  state={{ kind: "loading" }}
                  kind={ui.kind}
                  locale={locale}
                  title={title}
                  actions={actions}
                />
              )
            }
          >
            <RootWidgetSuspenseContext.Provider value>
              {children}
            </RootWidgetSuspenseContext.Provider>
          </Suspense>
        </AdminSilentRead>
      </Div>
    </>
  );
}
