"use client";

import type { JSX } from "react";

import { uiEndpointRefSchema } from "../../../core/definition/ui-binding";
import { LegacyTemplate } from "../states/legacy-template";
import type { EndpointTemplateProps } from "../types";
import { ActionPreviewContext } from "./preview-context";

export function ActionTemplate(props: EndpointTemplateProps): JSX.Element {
  const { endpoint, locale, ui } = props;
  const action = uiEndpointRefSchema.safeParse({
    method: endpoint.method,
    path: endpoint.path,
  });
  const preview = ui.preview && ui.eligibility && action.success
    ? {
        action: action.data,
        title: endpoint.scopedTranslation.scopedT(locale).t(ui.preview.title),
      }
    : null;

  return (
    <ActionPreviewContext.Provider value={preview}>
      <LegacyTemplate {...props} />
    </ActionPreviewContext.Provider>
  );
}
