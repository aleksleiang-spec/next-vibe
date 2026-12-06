import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";

import apiKeys from "@/api-keys/definition";
import { endpointsMeta } from "@/generated/endpoints/meta/en";

import type { UiKind } from "../../core/definition/ui-metadata";
import { resolveUiMeta } from "../../help-tool/ui-meta";
import { lazyWidget } from "../_shared/lazy-widget";
import { endpointTemplates } from "./registry";
import type { ToolPageState } from "./states/model";
import { ToolPageStateView } from "./states/view";

const actions = {
  back: { label: "Browse", onClick: (): void => undefined },
  retry: (): void => undefined,
};
const legacyControlLabel = "Existing widget control";
const pickerLabel = "Choose a record";

const kinds: readonly UiKind[] = [
  "collection",
  "record",
  "action",
  "report",
  "dashboard",
];

test("every generated endpoint method resolves to one of five distinct templates", () => {
  expect(new Set(Object.keys(endpointTemplates))).toEqual(new Set(kinds));
  expect(new Set(Object.values(endpointTemplates)).size).toBe(kinds.length);
  expect(endpointsMeta.length).toBeGreaterThan(0);
  for (const endpoint of endpointsMeta) {
    expect(endpointTemplates[resolveUiMeta(endpoint).kind]).toBeDefined();
  }
});

test("every template preserves the legacy widget in its ready state", () => {
  for (const kind of kinds) {
    const Template = endpointTemplates[kind];
    const html = renderToStaticMarkup(
      <Template
        endpoint={apiKeys.GET}
        ui={{ ...resolveUiMeta(apiKeys.GET), kind }}
        locale="en-US"
        state={{ kind: "ready" }}
        actions={actions}
        data={undefined}
        pickerMode={false}
      >
        <button type="button">{legacyControlLabel}</button>
      </Template>,
    );
    expect(html).toContain(`>${legacyControlLabel}</button>`);
  }
});

test("a lazy widget displays the shared loading state in the full page", () => {
  const pending = new Promise<{ default: () => null }>(() => undefined);
  const WaitingWidget = lazyWidget(() => pending);
  for (const kind of kinds) {
    const Template = endpointTemplates[kind];
    const render = (pickerMode: boolean, fieldName: string): string => renderToStaticMarkup(
      <Template
        endpoint={apiKeys.GET}
        ui={{ ...resolveUiMeta(apiKeys.GET), kind }}
        locale="en-US"
        state={{ kind: "ready" }}
        actions={actions}
        data={undefined}
        pickerMode={pickerMode}
      >
        <WaitingWidget fieldName={fieldName} />
      </Template>,
    );
    expect(render(false, "")).toContain("Loading");
    expect(render(true, "")).not.toContain("Loading");
    expect(render(false, "nested.field")).not.toContain("Loading");
  }
});

test("the common states render for every kind, with one unavailable shape", () => {
  const cases: ReadonlyArray<{ state: ToolPageState; text: string }> = [
    { state: { kind: "loading" }, text: "Loading" },
    { state: { kind: "first-run" }, text: "No records yet" },
    {
      state: { kind: "filtered-empty" },
      text: "No records match these filters",
    },
    { state: { kind: "failed", hasCachedData: false }, text: "Try again" },
    {
      state: { kind: "stale", sources: [{ id: "source-a", state: "stale" }] },
      text: "This source is behind",
    },
    { state: { kind: "missing-argument" }, text: pickerLabel },
    { state: { kind: "queue-zero" }, text: "Nothing needs your attention" },
  ];
  const unavailable = new Set<string>();
  for (const kind of kinds) {
    for (const { state, text } of cases) {
      expect(
        renderToStaticMarkup(
          <ToolPageStateView
            kind={kind}
            locale="en-US"
            title="Example tool"
            state={state}
            actions={actions}
            picker={<button type="button">{pickerLabel}</button>}
          />,
        ),
      ).toContain(text);
    }
    unavailable.add(
      renderToStaticMarkup(
        <ToolPageStateView
          kind={kind}
          locale="en-US"
          title={kind}
          state={{ kind: "unavailable" }}
          actions={actions}
        />,
      ),
    );
  }
  expect(unavailable.size).toBe(1);
});

test("a failed refresh shows cached-data feedback without a second page title", () => {
  const html = renderToStaticMarkup(
    <ToolPageStateView
      kind="dashboard"
      locale="en-US"
      title="Existing dashboard"
      state={{ kind: "failed", hasCachedData: true }}
      actions={actions}
    />,
  );
  expect(html).toContain("Showing saved data");
  expect(html).toContain("Try again");
  expect(html).not.toContain("Existing dashboard");
});
