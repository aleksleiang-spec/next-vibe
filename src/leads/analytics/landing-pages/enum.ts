import { createEnumOptions } from "next-vibe/unified-ui/_shared/enum";

import { scopedTranslation } from "./i18n";

/** What the landing pages report groups signups and first purchases by. */
export const {
  enum: LandingPagesGroupBy,
  options: LandingPagesGroupByOptions,
  Value: LandingPagesGroupByValue,
} = createEnumOptions(scopedTranslation, {
  LANDING_PAGE: "enums.groupBy.landingPage",
  SIGNUP_PAGE: "enums.groupBy.signupPage",
  FIRST_MODEL: "enums.groupBy.firstModel",
});
