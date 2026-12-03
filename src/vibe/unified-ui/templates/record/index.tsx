import type { JSX } from "react";

import { LegacyTemplate } from "../states/legacy-template";
import type { EndpointTemplateProps } from "../types";

export function RecordTemplate(props: EndpointTemplateProps): JSX.Element {
  return <LegacyTemplate {...props} />;
}
