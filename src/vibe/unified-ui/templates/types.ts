import type { ReactNode } from "react";

import type { CreateApiEndpointAny } from "../../core/definition/endpoint-base";
import type { CountryLanguage } from "../../core/i18n/core/config";
import type { WidgetData } from "../../core/utils/json";
import type { ResolvedUiMeta } from "../../help-tool/ui-meta";
import type { ToolPageState } from "./states/model";
import type { ToolPageStateActions } from "./states/view";

export interface EndpointTemplateProps {
  endpoint: CreateApiEndpointAny;
  ui: ResolvedUiMeta;
  locale: CountryLanguage;
  pickerMode: boolean;
  state: ToolPageState;
  actions: ToolPageStateActions;
  data: WidgetData;
  children: ReactNode;
}
