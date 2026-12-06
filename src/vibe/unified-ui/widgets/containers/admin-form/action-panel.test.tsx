import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";

import { Methods } from "../../../../core/definition/enums";
import type { UiActionRequest } from "../../../../core/definition/ui-action-result";
import { ActionFieldSource, ActionPanel } from "./action-panel";

const action = { method: Methods.POST, path: ["review"] } satisfies UiActionRequest["action"];
const noop = (): void => undefined;
const props = {
  action,
  locale: "en-US" as const,
  reviewLabel: "Review grant",
  confirmLabel: "Grant 25 credits",
  reviewDetails: <span>Reviewed recipient</span>,
  editFields: <input name="amount" defaultValue="25" />,
  errorLabel: (message: string): string => message,
  onReview: noop,
  onEdit: noop,
  onConfirm: noop,
  onRecover: noop,
};

test("preflight keeps the draft visible and prevents edits and repeat review", () => {
  const html = renderToStaticMarkup(<ActionPanel {...props} state={{ kind: "checking" }} />);
  expect(html).toContain('aria-label="Review grant"');
  expect(html).toContain('inert=""');
  expect(html).toContain('value="25"');
  expect(html).toContain('disabled=""');
  expect(html).toContain("Checking eligibility");
});

test("recovery keeps the editor out of the committed-action lookup", () => {
  const html = renderToStaticMarkup(
    <ActionPanel {...props} state={{ kind: "checking", recovering: true }} />,
  );
  expect(html).toContain("Checking eligibility");
  expect(html).not.toContain('name="amount"');
});

test("the confirmation status precedes the disabled action buttons", () => {
  const html = renderToStaticMarkup(
    <ActionPanel
      {...props}
      state={{
        kind: "confirming",
        input: {},
        review: {
          action,
          quoteId: "quote",
          selection: {
            scope: { kind: "platform", instanceId: "atlas" },
            records: [],
            requestRevision: "current",
          },
          effects: [],
        },
      }}
    />,
  );
  expect(html).toContain("Reviewed recipient");
  expect(html).toContain("Grant 25 credits");
  expect(html).toContain("Confirming");
  expect(html.indexOf("Confirming")).toBeLessThan(html.indexOf('disabled=""'));
});

test("only facts drawn from a record carry provenance", () => {
  expect(renderToStaticMarkup(<ActionFieldSource locale="en-US" source="entered" />)).toBe("");
  expect(renderToStaticMarkup(<ActionFieldSource locale="en-US" source="fromRecord" />)).toContain("From the record");
});

test("receipt heading reflects the reviewed operation title", () => {
  const html = renderToStaticMarkup(
    <ActionPanel
      {...props}
      reviewTitle="Grant credits"
      resultContent={<p>Granted</p>}
      state={{
        kind: "result",
        input: {},
        result: {
          version: 1,
          action,
          selection: {
            scope: { kind: "platform", instanceId: "atlas" },
            records: [],
            requestRevision: "current",
          },
          receipt: { recordOf: "credit-grant", id: "rcpt-1" },
          disposition: "committed",
          changedRecords: [],
          references: [],
          effects: [],
          remainingWork: [],
          nextDestination: {
            endpoint: { method: Methods.GET, path: ["review"] },
            scope: { kind: "platform", instanceId: "atlas" },
          },
        },
      }}
    />,
  );
  expect(html).toContain("Grant credits completed");
  expect(html).toContain("rcpt-1");
});
