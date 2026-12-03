import type { ComponentType } from "react";

import type { UiKind } from "../../core/definition/ui-metadata";
import { ActionTemplate } from "./action";
import { CollectionTemplate } from "./collection";
import { DashboardTemplate } from "./dashboard";
import { RecordTemplate } from "./record";
import { ReportTemplate } from "./report";
import type { EndpointTemplateProps } from "./types";

export const endpointTemplates = {
  collection: CollectionTemplate,
  record: RecordTemplate,
  action: ActionTemplate,
  report: ReportTemplate,
  dashboard: DashboardTemplate,
} satisfies Record<UiKind, ComponentType<EndpointTemplateProps>>;
