import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";

import { DashboardLayout } from "./layout";

test("the dashboard reads in answer, scope, measures and evidence order", () => {
  const title = "Collections";
  const answer = "Collected USD 100";
  const scope = "December 1 to 3, UTC";
  const measures = "Gross collections";
  const evidence = "Recorded transactions";
  const page = renderToStaticMarkup(
    <DashboardLayout
      title={title}
      answer={answer}
      scope={scope}
      measures={<span>{measures}</span>}
    >
      <span>{evidence}</span>
    </DashboardLayout>,
  );
  expect(page).toContain("<h1");
  const order = [title, answer, scope, measures, evidence].map((text) =>
    page.indexOf(text),
  );
  expect(order.every((index) => index >= 0)).toBe(true);
  expect(order).toEqual(order.toSorted((a, b) => a - b));
});

test("a missing answer never renders as a zero measurement", () => {
  const scope = "Your account";
  const page = renderToStaticMarkup(<DashboardLayout title="Subscriptions" scope={scope} />);
  expect(page).toContain(scope);
  expect(page).not.toContain("Collected");
});
