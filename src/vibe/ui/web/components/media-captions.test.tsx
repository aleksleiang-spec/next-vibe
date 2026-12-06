import { expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";

import { Audio } from "./audio";
import { Video } from "./video";

it.each([Audio, Video])("omits a caption element without a source", (Media) => {
  expect(renderToStaticMarkup(<Media controls />)).not.toContain("<track");
  expect(
    renderToStaticMarkup(<Media controls track={{ src: " " }} />),
  ).not.toContain("<track");
});

it.each([Audio, Video])("keeps configured captions and language", (Media) => {
  expect(
    renderToStaticMarkup(
      <Media
        controls
        track={{ src: "/captions.vtt", srcLang: "en", default: true }}
      />,
    ),
  ).toContain('<track kind="captions" src="/captions.vtt" srcLang="en" default=""');
});
