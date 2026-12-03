"use client";

import { createContext, type JSX, useContext } from "react";

import { LegacyTemplate } from "../states/legacy-template";
import type { EndpointTemplateProps } from "../types";

const ReportTemplateContext = createContext(false);

export function useReportTemplate(): boolean {
  return useContext(ReportTemplateContext);
}

export function ReportTemplate(props: EndpointTemplateProps): JSX.Element {
  return (
    <ReportTemplateContext.Provider value={!props.pickerMode}>
      <LegacyTemplate {...props} />
    </ReportTemplateContext.Provider>
  );
}
