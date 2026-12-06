import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";

import { Textarea } from "./textarea";

test("multiline input forwards linked help and validation to the native control", () => {
  const html = renderToStaticMarkup(
    <Textarea id="config" aria-describedby="config-help config-error" aria-invalid />,
  );

  expect(html).toContain('id="config"');
  expect(html).toContain('aria-describedby="config-help config-error"');
  expect(html).toContain('aria-invalid="true"');
});
