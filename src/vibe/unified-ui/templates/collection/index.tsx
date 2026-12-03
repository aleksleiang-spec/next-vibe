"use client";

import { createContext, type JSX, useContext } from "react";

import { LegacyTemplate } from "../states/legacy-template";
import type { EndpointTemplateProps } from "../types";

const CollectionPageContext = createContext(false);

export function useCollectionPage(): boolean {
  return useContext(CollectionPageContext);
}

export function CollectionTemplate(props: EndpointTemplateProps): JSX.Element {
  return (
    <CollectionPageContext.Provider value={!props.pickerMode}>
      <LegacyTemplate {...props} />
    </CollectionPageContext.Provider>
  );
}
