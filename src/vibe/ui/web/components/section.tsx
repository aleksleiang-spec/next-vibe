import type { ReactNode } from "react";

import type { StyleType } from "../utils/style-type";

export type SectionProps = {
  children?: ReactNode;
  id?: string;
  ariaLabel?: string;
  tabIndex?: number;
  inert?: boolean;
} & StyleType;

export function Section({
  ariaLabel,
  ...props
}: SectionProps): React.JSX.Element {
  return <section {...props} aria-label={ariaLabel} />;
}
