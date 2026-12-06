import * as React from "react";
import { View } from "react-native";

import type { SectionProps } from "../../web/components/section";
import { applyStyleType } from "../../web/utils/style-type";
import { convertCSSToViewStyle, styledNative } from "../utils/style-converter";

// Type-safe View with className support (NativeWind)
const StyledView = styledNative(View);

/**
 * Platform-agnostic Section component for native
 * On native, this is a View component (semantic sections don't exist in RN)
 * Provides consistent API across platforms
 * Supports both className (via NativeWind) and style (via React.CSSProperties)
 */
export function Section({
  children,
  className,
  style,
  id,
  ariaLabel,
  inert,
}: SectionProps): React.JSX.Element {
  // Convert CSS style to React Native ViewStyle if provided
  const nativeStyle = style ? convertCSSToViewStyle(style) : undefined;

  return (
    <StyledView
      {...applyStyleType({
        nativeStyle,
        className,
      })}
      nativeID={id}
      accessibilityLabel={ariaLabel}
      pointerEvents={inert ? "none" : undefined}
      accessibilityElementsHidden={inert}
      importantForAccessibility={inert ? "no-hide-descendants" : undefined}
    >
      {children}
    </StyledView>
  );
}
